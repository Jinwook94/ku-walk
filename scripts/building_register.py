"""Match parcels to the published Seoul building ledger without exporting addresses."""
import csv
import json
import re
from collections import defaultdict
from dataclasses import dataclass, field, replace
from functools import lru_cache
from pathlib import Path

REGIONS = json.loads((Path(__file__).resolve().parents[1] / "src/regions.json").read_text())
REGISTER_DISTRICTS = {district for region in REGIONS.values() for district in region["registerDistricts"]}
HOUSE = re.compile(r"^0*(\d+)(?:-0*(\d+))?$")
GWANAK_LANDMARK_ADDRESSES = {
    "에그옐로우": (("관악구", "남부순환로", 1820, 0), (.80, 1.22)),
    "Q타워": (("관악구", "남부순환로", 1817, 0), (.80, 1.22)),
    "BS타워": (("관악구", "관악로", 158, 0), (.80, 1.22)),
    "남부순환로 1922": (("관악구", "남부순환로", 1922, 0), (.88, 1.20)),
    # The mapped 1924 outline is the tower, not the full podium coverage.
    "남부순환로 1924": (("관악구", "남부순환로", 1924, 0), (1.36, 1.58)),
    "경동제약빌딩": (("관악구", "남부순환로", 1926, 0), (.91, 1.09)),
    # The full plaza-and-podium outline is wider than the register's building area.
    "파스텔시티": (("서초구", "방배천로", 11, 0), (.68, .77)),
}


@dataclass(frozen=True)
class Entry:
    name: str
    area: float
    floors: int
    height: float
    roof_material: int = field(default=0, compare=False)
    pitched_roof: bool = field(default=False, compare=False)


def roof_attributes(code, description):
    detail = description.replace(" ", "")
    if any(token in detail for token in ("함석", "금속", "강판", "철판", "징크", "도단", "판넬", "패널")):
        material = 3
    elif code == "기와" or any(token in detail for token in ("기와", "와즙")):
        material = 2
    elif code == "슬레이트" or any(token in detail for token in ("슬레이트", "스레트", "스레이트")):
        material = 4
    elif code == "(철근)콘크리트":
        material = 1
    else:
        return 0, False
    pitched = any(token in detail for token in ("경사", "박공", "맞배", "우진각", "팔작"))
    return material, pitched


def address(district, street, number):
    district = district.strip().split()[-1] if district.strip() else ""
    found = HOUSE.fullmatch(number.strip())
    if district not in REGISTER_DISTRICTS or not street or not found:
        return None
    return district, street.replace(" ", "").strip(), int(found[1]), int(found[2] or 0)


def normalized_name(name):
    name = re.sub(r"\s+", "", name)
    return name[:-1] if name.endswith("동") and name[:-1].isdigit() else name


@lru_cache(maxsize=1)
def load_register(path):
    index = defaultdict(list)
    with path.open(encoding="cp949", errors="replace", newline="") as source:
        for row in csv.DictReader(source):
            if row.get("주부속구분코드명") != "주건축물":
                continue
            district = row["시군구코드명"]
            street = row["새주소도로코드명"]
            main = row["새주소주지번"]
            sub = row["새주소부지번"]
            key = address(district, street, main + ("-" + sub if sub.strip("0 ") else ""))
            if not key:
                continue
            try:
                h = float(row["높이"] or 0)
                floors = int(float(row["지상층수"] or 0))
                area = float(row["건축면적"] or 0)
            except ValueError:
                continue
            material, pitched = roof_attributes(row["지붕코드명"].strip(), row["기타지붕명"])
            index[key].append(Entry(normalized_name(row["동명"]),area,floors,h,material,pitched))
    return dict(index)


def match_building(index, area, tags, name):
    key = address(tags.get("addr:district", ""),tags.get("addr:street", ""),tags.get("addr:housenumber", ""))
    if not key:
        return None
    names = (name, tags.get("addr:housename", ""), tags.get("addr:unit", ""))
    return match_record(index, key, area, names=names)


def match_landmark(index, area, name):
    landmark = GWANAK_LANDMARK_ADDRESSES.get(name)
    if landmark is None:
        return None
    key, area_ratio = landmark
    return match_record(index, key, area, names=(name,), area_ratio=area_ratio)


def match_record(index, key, area, *, names=(), area_ratio=(.64, 1.42)):
    if area < 14:
        return None
    records = index.get(key, ())
    if not records:
        return None
    known_names = {normalized_name(value) for value in names if value}
    matches = [record for record in records if record.name and record.name in known_names]
    if matches:
        records = matches
    if len(set(records)) != 1:
        return None
    record = records[0]
    # Address collisions and stale parcels must not assign the same elevation to
    # unrelated wings of a complex. Require the ledger's plan area to agree.
    if not area_ratio[0] * area <= record.area <= area_ratio[1] * area:
        return None
    if record.height and not (2.3 <= record.height <= 360):
        return None
    if record.floors and record.height and not 1.9 <= record.height / record.floors < 10:
        return None
    if not record.height and not record.floors:
        return None
    roof_fields = {(item.roof_material, item.pitched_roof) for item in records}
    return record if len(roof_fields) == 1 else replace(record, roof_material=0, pitched_roof=False)
