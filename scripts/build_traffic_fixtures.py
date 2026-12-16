"""Bake the surveyed street fixtures for KU Walk."""
import argparse
import csv
import json
from io import BytesIO
from math import atan2, cos, degrees, hypot, radians, sin
from pathlib import Path
import re
import subprocess
from urllib.parse import quote
from zipfile import ZipFile

import numpy as np
from openpyxl import load_workbook
from PIL import Image, ImageDraw, ImageFont, ImageOps
import shapefile
from shapely.geometry import LineString, Point, box
from shapely.strtree import STRtree

from road_markings import NAKSEONGDAE_SIGNAL, TO_GRID, TO_LONLAT, shapes, vector
from traffic_guide_art import artwork

ROOT = Path(__file__).resolve().parents[1]
ASSETS = ROOT / "src/assets/traffic"
STATIONS = ((0, 0, 290), (-955, -456, 240), (1608, 54, 250))
# 06-0000044853, the main-road crossing at the mouth of Nambusunhwan-ro 260-gil.
ENGINEERING_SIGNAL_AREA = (857.09, 122.82, 29)
# The published attachment IDs have blank elevation codes. July 2026 roadview
# confirms that both double heads are on street-level cantilevers.
ENGINEERING_VEHICLE_MOUNTS = {"03-0000074899", "03-0000074895"}
# Junction extents used to reconcile the mount inventory with the mapped crossings.
KU_SIGNAL_AREAS = (
    (74, -165, 35),        # 고려대역 교차로
    (-72, 165, 28),        # 고려대 정문 앞 안암로
    (-238, 364, 47),       # 고대앞사거리
    (-551, 382, 43),       # 안암역 사거리
    (-533, 780, 59),       # 안암오거리 및 북쪽 접근로
)
SUPPORTED_HEADS = {1, 2, 3, 4, 5, 6, 7, 9, 10, 19, 20, 21, 22, 23, 24}


def within_stations(x, z):
    return any(hypot(x-cx, z-cz) <= radius for cx, cz, radius in STATIONS)


def at_engineering_crossing(x, z):
    cx, cz, radius = ENGINEERING_SIGNAL_AREA
    return hypot(x-cx, z-cz) <= radius


def read_shp(path, stem):
    with ZipFile(path) as archive:
        streams = {ext: BytesIO(archive.read(stem + "." + ext)) for ext in ("shp", "shx", "dbf")}
    return shapefile.Reader(**streams, encoding="cp949", encodingErrors="replace")


class Roads:
    def __init__(self, roads):
        self.roads = [road for road in roads if road[0] <= 5 and not road[3]]
        self.lines = STRtree([LineString(zip(r[6][::2], r[6][1::2])) for r in self.roads])

    def direction(self, x, z, arm=None):
        point = Point(x, z)
        candidates = self.lines.query(point, predicate="dwithin", distance=24)
        best = None
        for i in candidates:
            line = self.lines.geometries[i]
            along = line.project(point)
            center = line.interpolate(along)
            dx, dz = vector(line, along, 4)
            if not (dx or dz):
                continue
            road = self.roads[i]
            distance = point.distance(center)
            alignment = abs(dx*arm[0]+dz*arm[1]) if arm else 0
            score = distance + road[0]*1.3 + alignment*17
            if best is None or score < best[0]:
                best = score, dx, dz, center, road
        if best is None:
            return 0, 1
        _, dx, dz, center, road = best
        # Use the mapped traffic direction on split carriageways and the curb
        # side on two-way roads. Incoming vehicles see the face of the sign.
        if not road[4] and dx*(z-center.y)-dz*(x-center.x) < 0:
            dx, dz = -dx, -dz
        return -dx, -dz


class Plates:
    def __init__(self):
        self.tiles = []

    def add(self, image):
        self.tiles.append(image)
        return len(self.tiles)-1

    def save(self, output):
        cols, width, height, pad = 8, 256, 128, 4
        rows = (len(self.tiles)+cols-1)//cols
        canvas = Image.new("RGBA", (cols*width, rows*height))
        for index, image in enumerate(self.tiles):
            image = image.convert("RGBA").resize((width-2*pad, height-2*pad), Image.Resampling.LANCZOS)
            x, y = index%cols*width, index//cols*height
            canvas.paste(image, (x+pad, y+pad))
            for edge, destination, dimensions in [
                ((0,0,1,image.height),(x,y+pad),(pad,image.height)),
                ((image.width-1,0,image.width,image.height),(x+width-pad,y+pad),(pad,image.height)),
                ((0,0,image.width,1),(x+pad,y),(image.width,pad)),
                ((0,image.height-1,image.width,image.height),(x+pad,y+height-pad),(image.width,pad)),
            ]:
                canvas.paste(image.crop(edge).resize(dimensions),destination)
        canvas.save(output, quality=89, method=6)
        return rows


def rectify(image, corners):
    points = [(u*image.width,v*image.height) for u,v in corners]
    tl,tr,br,bl = [np.array(p) for p in points]
    width = (np.linalg.norm(tr-tl)+np.linalg.norm(br-bl))*.5
    height = (np.linalg.norm(bl-tl)+np.linalg.norm(br-tr))*.5
    aspect = width/height
    size = (520, round(520/aspect)) if aspect > 1 else (round(520*aspect), 520)
    matrix, dst = [], []
    for (u,v), (x,y) in zip(((0,0),(size[0],0),size,(0,size[1])), points):
        matrix += [[u,v,1,0,0,0,-x*u,-x*v],[0,0,0,u,v,1,-y*u,-y*v]]
        dst += [x,y]
    perspective = np.linalg.solve(matrix,dst).tolist()
    face = image.transform(size,Image.Transform.PERSPECTIVE,perspective,Image.Resampling.BICUBIC)
    return face, aspect


def guide_panels(cache, local, plates):
    with (cache / "installation.csv").open(encoding="cp949", newline="") as source:
        inventory = {(row["표지일련번호"], row["근거리사진1"]): row for row in csv.DictReader(source)}
    guides = json.loads((ROOT / "scripts/traffic-guide-panels.json").read_text())
    survey = json.loads((ROOT / "scripts/traffic-guide-survey.json").read_text())
    retired = set(survey["retired"])
    result = []
    for index, guide in enumerate(guides):
        if guide["source"] in retired:
            continue
        row = inventory[guide["source"], guide["photo"]]
        x,z = local(float(row["경도"]), float(row["위도"]))
        path = cache / "photos" / f"{index:02}-close.jpg"
        if not path.is_file():
            path.parent.mkdir(parents=True,exist_ok=True)
            url = "https://www.korearoadsign.go.kr/signimage_original"+quote(guide["photo"])
            subprocess.run(["curl","-fsSL","--max-time","30",url,"-o",str(path)],check=True)
        with Image.open(path) as photo:
            image = ImageOps.exif_transpose(photo).convert("RGB")
        face,aspect = rectify(image,guide["corners"])
        width = guide["width"]
        height = min(width/aspect,width*.84) if width > 1.2 else width/aspect
        angle = radians(guide["travel"])
        panels = [[guide["offset"],guide["centerHeight"],width,round(height,2),plates.add(face)]]
        if "header" in guide:
            header = guide["header"]
            face,aspect = rectify(image,header["corners"])
            header_height = min(header["width"]/aspect, .64)
            center = guide["centerHeight"]+height*.5+.31+header_height*.5
            panels.append([guide["offset"]+header["offset"],round(center,2),header["width"],
                           round(header_height,2),plates.add(face)])
        result.append({"position": [round(x,2),round(z,2)], "front": [round(-cos(angle),5),round(-sin(angle),5)],
                       "panels": panels})
    for entry in survey["sites"]:
        angle = radians(entry["travel"])
        panels = []
        for spec in entry["panels"]:
            across, height, width, depth = spec["size"]
            panels.append([across,height,width,depth,plates.add(artwork(spec,width,depth))])
        result.append({
            "position":entry["position"], "front":[round(-cos(angle),5),round(-sin(angle),5)],
            "panels":panels, "mount":entry["mount"], "surveyId":entry["id"],
        })
    return result


def font(size):
    for path in ("/System/Library/Fonts/AppleSDGothicNeo.ttc",
                 "/usr/share/fonts/opentype/noto/NotoSansCJK-Bold.ttc"):
        if Path(path).exists():
            return ImageFont.truetype(path,size,index=0)
    raise FileNotFoundError("Install Noto Sans CJK or use macOS to bake the Korean sign lettering")


def safety_plate(code, detail):
    blue, red, white, ink, yellow = "#235184", "#bc322d", "#f0f0e8", "#292a2a", "#f5c753"
    image = Image.new("RGBA",(240,240))
    pen = ImageDraw.Draw(image)
    def caption(text, y, size, fill):
        pen.text((120,y),text,fill=fill,font=font(size),anchor="mm",stroke_width=1)
    def arrow(points, color=white, size=16):
        pen.line(points,fill=color,width=size,joint="curve")
        (x,z),(px,pz) = points[-1],points[-2]
        length=hypot(x-px,z-pz)
        dx,dz=(x-px)/length,(z-pz)/length
        pen.polygon([(x+dx*4,z+dz*4),(x-dx*29-dz*23,z-dz*29+dx*23),
                     (x-dx*29+dz*23,z-dz*29-dx*23)],fill=color)

    if code in {"218","219"}:
        pen.ellipse((3,3,237,237),fill=red)
        pen.ellipse((22,22,218,218),fill=blue)
        pen.line((48,48,192,192),fill=red,width=15)
        if code == "218":
            pen.line((48,192,192,48),fill=red,width=15)
        caption("주정차금지" if code == "218" else "주차금지",124,31,white)
        return image,1
    if code in {"204","211","212","213","214","216","224"}:
        pen.ellipse((3,3,237,237),fill=red)
        pen.ellipse((24,24,216,216),fill=white)
        if code == "204":
            pen.rounded_rectangle((47,83,192,154),radius=10,fill=ink)
            for x in (58,90,122,154):
                pen.rectangle((x,92,x+24,115),fill=white)
            for x in (77,166):
                pen.ellipse((x-13,136,x+13,162),fill=ink,outline=white,width=3)
            pen.line((43,45,195,195),fill=red,width=17)
        elif code == "224":
            caption(detail,120,96,ink)
        elif code == "211":
            pen.ellipse((23,23,217,217),fill=red)
            pen.rounded_rectangle((54,102,186,138),radius=6,fill=white)
        else:
            routes = {
                "212": [(120,175),(120,60)], "213": [(99,178),(99,107),(178,107)],
                "214": [(141,178),(141,107),(62,107)],
                "216": [(151,174),(151,95),(136,74),(105,74),(89,95),(89,155)],
            }
            arrow(routes[code],ink,18)
            pen.line((43,45,195,195),fill=red,width=17)
        return image,1
    if code in {"129","132","133","226","227","228"}:
        if code == "227":
            ring = [(70,3),(168,3),(236,72),(236,168),(168,237),(72,237),(3,168),(3,72)]
            pen.polygon(ring,fill=red)
            caption("정지",95,56,white)
            caption("STOP",163,39,white)
            return image,1
        if code in {"226","228"}:
            pen.polygon([(3,10),(237,10),(120,225)],fill=red)
            pen.polygon([(26,24),(214,24),(120,195)],fill=white)
            caption("천천히" if code == "226" else "양보",69,42,ink)
            caption("SLOW" if code == "226" else "YIELD",111,30,ink)
        else:
            pen.polygon([(120,12),(237,222),(3,222)],fill=red)
            pen.polygon([(120,43),(208,205),(32,205)],fill=yellow)
            if code == "129":
                pen.polygon([(53,174),(72,172),(95,149),(111,141),(132,141),(150,152),(170,172),(190,174),
                             (190,185),(53,185)],fill=ink)
            elif code == "133":
                for x,y,scale in [(101,109,1),(149,128,.77)]:
                    pen.ellipse((x-9*scale,y-9*scale,x+9*scale,y+9*scale),fill=ink)
                    for a,b,c,d in [(0,11,0,42),(-16,28,0,13),(0,13,19,28),(0,39,-14,66),(0,39,14,66)]:
                        pen.line((x+a*scale,y+b*scale,x+c*scale,y+d*scale),fill=ink,width=round(8*scale))
            else:
                pen.ellipse((110,88,128,106),fill=ink)
                pen.line([(140,129),(120,112),(101,137)],fill=ink,width=9)
                pen.line([(121,114),(116,145),(140,176)],fill=ink,width=10)
                pen.line([(116,145),(96,172)],fill=ink,width=10)
                for x in range(66,173,27):
                    pen.rectangle((x,181,x+17,193),fill=ink)
        return image,.88
    if code == "428":
        pen.rounded_rectangle((4,20,236,220),radius=7,fill=white,outline=ink,width=5)
        caption("견인지역",73,40,ink)
        pen.line([(23,163),(101,163),(102,179),(25,179),(23,163),(57,138),(83,138),(101,163)],
                 fill=ink,width=6,joint="curve")
        pen.line([(78,163),(136,110),(155,150),(172,160)],fill=ink,width=6)
        pen.polygon([(148,164),(177,156),(199,163),(219,185),(154,185)],fill=ink)
        for x in (45,86,167,207):
            pen.ellipse((x-9,175,x+9,193),fill=ink)
        return image,1.10
    pen.rounded_rectangle((4,4,236,236),radius=11,fill=blue,outline=white,width=5)
    if code in {"326","327","328"}:
        routes = {"326":[(55,71),(187,71)],"327":[(185,71),(53,71)],"328":[(120,118),(120,29)]}
        arrow(routes[code])
        caption("일방통행",171,40,white)
        return image,1.40
    if code == "322":
        pen.polygon([(120,26),(199,88),(199,182),(41,182),(41,88)],fill=white)
        pen.ellipse((111,71,129,89),fill=blue)
        pen.line([(142,116),(120,95),(97,121)],fill=blue,width=10)
        pen.line([(121,97),(117,128),(141,155)],fill=blue,width=10)
        pen.line([(117,128),(98,152)],fill=blue,width=10)
        for x in range(63,174,29):
            pen.rectangle((x,163,x+19,173),fill=blue)
        caption("횡단보도",208,27,white)
        return image,1
    circle = Image.new("L",image.size)
    ImageDraw.Draw(circle).ellipse((3,3,237,237),fill=255)
    image = Image.new("RGBA",(240,240),blue)
    image.putalpha(circle)
    pen = ImageDraw.Draw(image)
    if code == "303":
        for x in (50,99):
            pen.ellipse((x-23,137,x+23,183),outline=white,width=5)
        pen.line([(50,159),(68,127),(99,159),(62,159),(68,127),(60,121)],fill=white,width=5)
        pen.line((99,159,86,115,101,115),fill=white,width=5)
        pen.line((120,43,120,193),fill=white,width=3)
        pen.ellipse((163,63,185,85),fill=white)
        pen.line([(149,125),(173,92),(197,123)],fill=white,width=9)
        pen.line([(173,92),(171,135),(153,168)],fill=white,width=11)
        pen.line([(171,135),(190,167)],fill=white,width=10)
    else:
        routes = {
            "308": [(120,186),(120,55)],"311": [(159,184),(159,97),(146,67),(119,54),(92,67),(79,97),(79,152)],
            "313": [(104,175),(166,79)],"315": [(120,175),(120,53)],
        }
        arrow(routes[code])
        if code == "308": arrow([(120,142),(120,114),(175,114)])
        if code == "315":
            arrow([(120,151),(120,109),(57,109)])
            arrow([(120,151),(120,109),(183,109)])
    return image,1


def safety_panels(path, local, plates, roads, korea_university=False):
    # A064 records put attached signs on an existing support. Use the support
    # key to stack their plates and leave unidentified signs out of the bake.
    allowed = set("129 132 133 211 212 213 214 216 218 219 224 226 227 228 303 308 311 313 315 322 326 327 328 428".split())
    groups = {}
    if korea_university:
        allowed.add("204")
        # A064 support IDs for the gate approaches. Sign bearings and mount
        # heights are estimates based on the carriageways and panorama.
        gate_supports = {
            "02-0000185069": (0.94, 0.34),
            "02-0000185070": (0.71, 0.70),
            "02-0000185072": (0.72, 0.69),
            "02-0000185073": (-0.74, -0.67),
            "02-0000185075": (-0.67, 0.74),
            "02-0000185076": (-0.72, -0.69),
        }
        left,bottom = TO_GRID.transform(127.032,37.587)
        right,top = TO_GRID.transform(127.035,37.590)
    else:
        left,bottom = TO_GRID.transform(126.949,37.468)
        right,top = TO_GRID.transform(126.988,37.485)
    with read_shp(path,"A064_P") as reader:
        for entry in reader.iterShapeRecords(bbox=(left,bottom,right,top)):
            row = entry.record.as_dict()
            code = row["MRK_NUM"]
            if code not in allowed or row["VIEW_CDE"] != "002" or row["FRM_CDE"] == "003":
                continue
            if not entry.shape.points:
                continue
            x,z = local(*TO_LONLAT.transform(*entry.shape.points[0]))
            support = row["A062_MGRNU"] or row["MGRNU"]
            if korea_university:
                if support not in gate_supports:
                    continue
            elif not within_stations(x,z) or hypot(x+29,z+31)<4:
                continue
            detail = row["RMK"].strip()
            if code == "224" and not re.fullmatch(r"[1-8]0",detail):
                continue
            items = groups.setdefault(support, {})
            items.setdefault((code,detail if code == "224" else ""),(x,z,row["MRK_MET_CD"]))

    tiles, result = {},[]
    for support,items in groups.items():
        panels = []
        (x,z,mount) = next(iter(items.values()))
        main = [key for key in items if key[0] != "428"]
        keys = main+([("428","")] if ("428","") in items else [])
        heading = gate_supports[support] if korea_university else roads.direction(x,z)
        standard_height = 2.04 if korea_university else max(2.51,1.25+(len(keys)-1)*.56)
        top = 5.15 if mount == "004" else standard_height
        for code,detail in keys:
            if (code,detail) not in tiles:
                face,shape = safety_plate(code,detail)
                tiles[code,detail] = plates.add(face),shape
            tile,aspect = tiles[code,detail]
            width = .60 if code != "428" else .49
            height = width/aspect
            center = top-sum(panel[3]*.5+.036 for panel in panels)-len(panels)*(height*.5+.030)
            panels.append([0,round(center,2),width,round(height,2),tile])
        if panels:
            result.append({"position":[round(x,2),round(z,2)],"front":[round(v,5) for v in heading],
                           "panels":panels})
    return result


def signal_poles(cache, world, local, roads):
    campus = world["id"] == "korea-university"

    def covered(x, z):
        if campus:
            return any(hypot(x-cx, z-cz) <= radius for cx, cz, radius in KU_SIGNAL_AREAS)
        return within_stations(x,z) or at_engineering_crossing(x,z)
    crossing_book = load_workbook(cache / "intersections.xlsx", read_only=True, data_only=True)
    crossings = []
    for row in crossing_book.active.iter_rows(min_row=2, values_only=True):
        if row[5] != "유" or not all(isinstance(value,(int,float)) for value in row[-2:]):
            continue
        x,z = local(*TO_LONLAT.transform(*row[-2:]))
        if covered(x,z):
            crossings.append(Point(x,z))
    crossing_book.close()
    index = STRtree(crossings)

    def opposing_endpoint(x,z,heading=None):
        point = Point(x,z)
        available = []
        for i in index.query(point,predicate="dwithin",distance=36):
            cross = crossings[i]
            dx,dz = cross.x-x,cross.y-z
            distance = hypot(dx,dz)
            if distance < 1:
                continue
            ux,uz = dx/distance,dz/distance
            deviation = 1-(ux*heading[0]+uz*heading[1]) if heading else 0
            available.append((distance+deviation*11,ux,uz))
        if not available:
            return heading or roads.direction(x,z)
        return min(available)[1:]

    def find_pole(x,z):
        for pole in poles:
            if hypot(x-pole["position"][0],z-pole["position"][1])<.74:
                return pole
        pole = {"position":[round(x,2),round(z,2)],"heads":[]}
        poles.append(pole)
        return pole

    def append_head(pole, arm, front, kind, count, back, back_count):
        head = [*[round(v,3) for v in (*arm,*front)],kind,count,back,back_count]
        if head not in pole["heads"]:
            pole["heads"].append(head)

    poles = []
    with read_shp(cache / "mounts.zip","A057_L") as reader:
        for point,row in shapes(reader,world["bbox"],local,box(*world["bounds"]),
                                verified_surface_mounts=ENGINEERING_VEHICLE_MOUNTS):
            x,z = point.x,point.y
            kind = row["SNLP_KND_C"]
            engineering_mount = row["MGRNU"] in ENGINEERING_VEHICLE_MOUNTS
            in_area = covered(x,z) if campus else within_stations(x,z) or engineering_mount
            if not in_area or kind not in SUPPORTED_HEADS or row["A057_KND_C"] not in (1,2,3,4,5):
                continue
            if row["MGRNU"] == NAKSEONGDAE_SIGNAL or row["FRM_CDE"] == 3:
                continue
            near = index.query(point,predicate="dwithin",distance=42)
            if not len(near) and kind in (1,19,20):
                continue
            endpoint_x = row.get("field_33")
            match = re.match(r"^-?\d+(?:\.\d+)?", row.get("field_34") or "")
            arm = (0,0)
            azimuth = radians(row.get("field_35") or 0)
            heading = cos(azimuth),-sin(azimuth)
            if row["A057_KND_C"] in (1,3,5):
                if endpoint_x and match:
                    tx,tz = local(*TO_LONLAT.transform(endpoint_x,float(match[0])))
                    if .85 <= hypot(tx-x,tz-z) <= 21:
                        arm = tx-x,tz-z
                if arm == (0,0) and 1 <= (row["ASN_LENX_C"] or 0) <= 15:
                    arm = tuple(v*row["ASN_LENX_C"] for v in heading)
            if kind == 7:
                front = opposing_endpoint(x,z,heading)
            elif arm != (0,0):
                length = hypot(*arm)
                front = roads.direction(x+arm[0]*.86,z+arm[1]*.86,(arm[0]/length,arm[1]/length))
            else:
                front = roads.direction(x,z)
            back = row["BSNLP_KND_"] if row["BSNLP_KND_"] in SUPPORTED_HEADS else 0
            pole = find_pole(x,z)
            if engineering_mount:
                pole["height"] = 5.8
                if z > ENGINEERING_SIGNAL_AREA[1]:
                    pole["sleeve"] = 1.52
            append_head(pole,arm,front,kind,min(5,max(1,row.get("field_36") or 1)),
                        back,min(5,max(1,row.get("field_37") or 1)) if back else 0)

    pedestrian_book = load_workbook(cache / "pedestrians.xlsx", read_only=True, data_only=True)
    for _,kind,lon,lat,_ in pedestrian_book.active.iter_rows(min_row=2,values_only=True):
        if kind != "보행등" or not all(isinstance(v,(int,float)) for v in (lon,lat)):
            continue
        x,z = local(lon,lat)
        if not covered(x,z):
            continue
        if not len(index.query(Point(x,z),predicate="dwithin",distance=32)):
            continue
        existing = any(hypot(x-pole["position"][0],z-pole["position"][1])<1.8 and
                       any(head[4]==7 for head in pole["heads"]) for pole in poles)
        if not existing:
            append_head(find_pole(x,z),(0,0),opposing_endpoint(x,z),7,1,0,0)
    pedestrian_book.close()
    if campus:
        return poles
    # The 2026 crossing list marks Solbat-ro 06-0000004110 as unsignalized,
    # but the June/July roadview and the city's pedestrian-light inventory show both heads.
    solbat_west = (-96.32, -73.31)
    solbat_east = (-86.22, -68.37)
    direction = (solbat_east[0] - solbat_west[0], solbat_east[1] - solbat_west[1])
    span = hypot(*direction)
    for (x, z), side in ((solbat_west, 1), (solbat_east, -1)):
        pole = find_pole(x, z)
        pole["height"] = 4.18
        pole["sleeve"] = 1.62
        append_head(pole, (0, 0), tuple(side * v/span for v in direction), 7, 1, 0, 0)
    # The west corner cantilever faces traffic approaching along Solbat-ro.
    solbat_arm = find_pole(-104.0, -68.0)
    solbat_arm["height"] = 5.8
    solbat_arm["sleeve"] = True
    append_head(solbat_arm, (7.8, 4.6), (.474, -.881), 2, 1, 0, 0)
    # July 2026 roadview shows the vertical head on the blue shared-path
    # sign's support at the southeast corner of Nam Busunhwan-ro 244-gil.
    corner = find_pole(4.28, 18.79)
    corner["height"] = 5.62
    corner["sleeve"] = True
    append_head(corner, (0, 0), (-.4491, .8935), 5, 1, 0, 0)
    return poles


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--input", type=Path, default=ROOT / ".cache/traffic-fixtures")
    parser.add_argument("--ku-signals", action="store_true", help="Regenerate the KU signal poles without rebaking Nakseongdae.")
    args = parser.parse_args()
    if args.ku_signals:
        world = json.loads((ROOT / "public/world/korea-university.json").read_text())
        origin_lon,origin_lat = world["origin"]
        lon_scale = 111319.49*cos(radians(origin_lat))

        def ku_position(lon,lat):
            return (lon-origin_lon)*lon_scale,(origin_lat-lat)*110987

        poles = signal_poles(args.input,world,ku_position,Roads(world["roads"]))
        (ASSETS / "ku-signals.json").write_text(json.dumps(poles,separators=(",",":"))+"\n")
        print(f"{len(poles)} Korea University signal supports")
        return
    world = json.loads((ROOT / "public/world/nakseongdae.json").read_text())
    lon0,lat0 = world["origin"]
    mx = 111319.49*cos(radians(lat0))

    def local(lon,lat):
        return (lon-lon0)*mx,(lat0-lat)*110987

    plates = Plates()
    roads = Roads(world["roads"])
    guides = guide_panels(args.input,local,plates)
    safety = safety_panels(args.input / "safety.zip",local,plates,roads)
    signals = signal_poles(args.input,world,local,roads)
    # The 50 km/h enforcement boom by Exit 3 has a visible amber support in
    # the July 2026 panorama. The published camera coordinate locates the site.
    camera_face, _ = safety_plate("224","50")
    camera_tile = plates.add(camera_face)
    camera_position = [round(v,2) for v in local(126.9632371,37.4770535)]
    ku_lon,ku_lat = json.loads((ROOT / "public/world/korea-university.json").read_text())["origin"]
    ku_mx = 111319.49*cos(radians(ku_lat))

    def ku_local(lon,lat):
        return (lon-ku_lon)*ku_mx,(ku_lat-lat)*110987

    ku_safety = safety_panels(args.input / "safety.zip",ku_local,plates,None,korea_university=True)
    rows = plates.save(ASSETS / "plates.webp")
    data = {"atlasRows":rows,"surveyAreas":[*STATIONS,ENGINEERING_SIGNAL_AREA],"guides":guides,"safety":safety,"signals":signals,
            "kuSafety":ku_safety,"naksCamera":{"position":camera_position,"plate":camera_tile}}
    (ASSETS / "fixtures.json").write_text(json.dumps(data,ensure_ascii=False,separators=(",",":"))+"\n")
    print(f"{len(guides)} guide faces, {sum(len(s['panels']) for s in safety)} safety plates, {len(signals)} signal supports")
    for cx,cz,r in STATIONS:
        local_signals=[s for s in signals if hypot(s["position"][0]-cx,s["position"][1]-cz)<=r]
        print((cx,cz), len(local_signals), sum(h[5]+h[7] for s in local_signals for h in s["heads"]))


if __name__ == "__main__":
    main()
