"""Identify missing building addresses from public, geocoded business records."""
import csv
import re
from collections import defaultdict
from functools import lru_cache

from pyproj import Transformer
from shapely.geometry import Point
from shapely.strtree import STRtree

from building_register import address

ROAD_ADDRESS = re.compile(r"^서울(?:특별시)?\s+(\S+구)\s+(\S+)\s+(\d+(?:-\d+)?)(?:[,\s]|$)")


@lru_cache(maxsize=1)
def address_points(cache):
    shops = cache / "seoul-store-addresses.csv"
    points = {(key, lon, lat) for key, lon, lat, _, _ in store_rows(shops)}
    permits = cache / "seoul-restaurant-permits.csv"
    if permits.is_file():
        points.update(permit_points(permits))
    return points


@lru_cache(maxsize=1)
def store_rows(path):
    result = []
    if not path.is_file():
        return result
    with path.open(encoding="utf-8-sig", newline="") as source:
        for row in csv.DictReader(source):
            try:
                lon, lat = float(row["경도"]), float(row["위도"])
            except ValueError:
                continue
            if not (126.90 <= lon <= 127.045 and 37.45 <= lat <= 37.60):
                continue
            road = ROAD_ADDRESS.match(row["도로명주소"].strip())
            key = address(*road.groups()) if road else None
            if key:
                name = " ".join(row["상호명"].split())
                kind = row["상권업종대분류명"]
                floor = row["층정보"].replace(" ", "")
                public_shop = kind in ("음식", "소매", "수리·개인", "보건의료")
                if not (public_shop and floor in ("1", "01", "1층", "지상1층") and 2 <= len(name) <= 27):
                    name = ""
                detail = row["상권업종소분류명"]
                tone = (0 if kind == "음식" and "커피" not in detail else
                        1 if kind == "음식" else
                        2 if kind == "보건의료" or "약국" in detail else
                        3 if kind == "소매" else 4)
                result.append((key, round(lon, 7), round(lat, 7), name, tone))
    return result


def permit_points(path):
    # The Seoul Data Hub specifies EPSG:5174 for the permit X/Y fields.
    to_lon_lat = Transformer.from_crs(5174, 4326, always_xy=True)
    with path.open(encoding="cp949", errors="replace", newline="") as source:
        for row in csv.DictReader(source):
            road = ROAD_ADDRESS.match(row["도로명주소"].strip())
            if not road or row["영업상태코드"] != "01":
                continue
            key = address(*road.groups())
            if not key:
                continue
            try:
                lon, lat = to_lon_lat.transform(float(row["좌표정보(X)"]), float(row["좌표정보(Y)"]))
            except ValueError:
                continue
            if 126.90 <= lon <= 127.045 and 37.45 <= lat <= 37.60:
                yield key, round(lon, 7), round(lat, 7)


def spatial_addresses(coords, footprints, bounds, local):
    """Return a key only where one address identifies one unambiguous footprint."""
    if not coords:
        return {}
    west, south, east, north = bounds
    index = STRtree(footprints)
    footprints_by_address = defaultdict(set)
    addresses_by_footprint = defaultdict(set)
    for key, lon, lat in coords:
        if not (west < lon < east and south < lat < north):
            continue
        point = Point(*local(lon, lat))
        for i in index.query(point, predicate="within"):
            # Points near shared walls and imprecise curb geocodes are unreliable.
            if footprints[i].boundary.distance(point) < .75:
                continue
            footprints_by_address[key].add(i)
            addresses_by_footprint[i].add(key)
    matches = {}
    for i, keys in addresses_by_footprint.items():
        if len(keys) == 1:
            key = next(iter(keys))
            if len(footprints_by_address[key]) == 1:
                matches[i] = key
    return matches
