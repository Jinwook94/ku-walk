"""Bake self-contained browser maps from open vector and elevation data."""
import argparse
import json
import math
import re
import urllib.parse
import urllib.request
import xml.etree.ElementTree as ET
from functools import lru_cache
from pathlib import Path

from PIL import Image
from shapely import make_valid
from shapely.geometry import LineString, Polygon, box, shape
from shapely.ops import linemerge, unary_union
from shapely.strtree import STRtree

from anam_survey import YEOPSARI_LAUNDRY_PATH, match_anam_frontages, surveyed_anam_shops
from building_addresses import address_points, spatial_addresses
from building_register import address, load_register, match_building, match_landmark, match_record
from gwanak_frontages import match_frontages
from road_markings import build_markings
from street_survey import align_naks_exit8_trees, exit_canopies, merge_surveys
from storefronts import build_storefronts

ROOT = Path(__file__).resolve().parents[1]
CACHE = ROOT / ".cache"
OUTPUT = ROOT / "public" / "world"
RELEASE = "2026-11-18.0"
REGIONS = json.loads((ROOT / "src/regions.json").read_text())
# The first six categories are available to cars. Paths are available on foot.
ROAD_TYPES = {
    "motorway": (0, 11), "motorway_link": (0, 6),
    "trunk": (0, 11), "trunk_link": (0, 6),
    "primary": (1, 10), "primary_link": (1, 6),
    "secondary": (2, 8), "secondary_link": (2, 5),
    "tertiary": (3, 7), "tertiary_link": (3, 5),
    "residential": (4, 5.5), "unclassified": (4, 5.5), "living_street": (4, 4.4),
    "service": (5, 3.5), "track": (5, 3.2),
    "pedestrian": (6, 4), "footway": (6, 1.7), "path": (6, 1.5),
    "steps": (6, 1.7), "cycleway": (7, 2.4),
}
# OSM maps the canopies of these exits as buildings tied to the entrance nodes.
METRO_CANOPY_WAYS = {
    "1495774865": "3403175991",  # Sadang Exit 3
    "1495774880": "3403175982",  # Sadang Exit 9
    "1495774883": "3403175980",  # Sadang Exit 10
}
LANDMARK_IDS = {
    "1172675859": "남부순환로 1922", "1172675861": "남부순환로 1924",
    "1172675862": "경동제약빌딩", "1173194150": "서울시립 남서울미술관",
    "1172675856": "락성주유소 캐노피", "1172675857": "락성주유소 사무동",
    "1172675858": "락성주유소 후면동", "778418078": "낙성대역길 8",
    "778418077": "낙성대역길 서편 상가",
}
# Heerim's published specification gives the completed office's highest point.
GWANAK_OFFICE_SPEC = (43.56, 9)
WATER = 0
PARK = 1
FOREST = 2
PAVING = 3
PITCH = 4

def fetch(url, path):
    if path.exists() and path.stat().st_size > 0:
        return path
    request = urllib.request.Request(url, headers={"User-Agent": "KUWalk/0.1 (offline map authoring)"})
    with urllib.request.urlopen(request, timeout=60) as response:
        body = response.read()
    temp = path.with_suffix(path.suffix + ".tmp")
    temp.write_bytes(body)
    temp.replace(path)
    return path

def tags(el):
    return {t.get("k"): t.get("v") for t in el.findall("tag")}

def read_osm(region, osm_dir, bounds):
    osm_file = osm_dir / f"{region}.osm"
    if osm_file.is_file():
        return ET.parse(osm_file).getroot()

    def request(box, path):
        query = urllib.parse.urlencode({"bbox": ",".join(map(str,box))})
        return ET.parse(fetch(f"https://api.openstreetmap.org/api/0.6/map?{query}",path)).getroot()

    return request(bounds,osm_file)


def numeric(value):
    if value is None:
        return None
    match = re.fullmatch(r"\s*(-?\d+(?:[.,]\d+)?)\s*(?:m|meters?)?\s*", str(value))
    return float(match[1].replace(",", ".")) if match else None

def flat(points):
    return [round(value, 1) for pair in points for value in pair]

def polygons(geom):
    if geom.is_empty:
        return
    if geom.geom_type == "Polygon":
        if geom.area >= 3:
            yield geom
    elif geom.geom_type in ("MultiPolygon", "GeometryCollection"):
        for item in geom.geoms:
            yield from polygons(item)

def polygon_coordinates(poly):
    return [flat(list(poly.exterior.coords)[:-1]), *[flat(list(r.coords)[:-1]) for r in poly.interiors]]

def lines(geom):
    if geom.is_empty:
        return
    if geom.geom_type == "LineString":
        if geom.length >= 1:
            yield geom
    elif geom.geom_type in ("MultiLineString", "GeometryCollection"):
        for item in geom.geoms:
            yield from lines(item)

def area_type(t):
    if t.get("natural") == "water" or t.get("waterway") == "riverbank":
        return WATER
    if t.get("leisure") in ("park", "garden", "golf_course") or t.get("landuse") in ("grass", "meadow", "recreation_ground"):
        return PARK
    if t.get("landuse") == "forest" or t.get("natural") in ("wood", "scrub"):
        return FOREST
    if t.get("amenity") == "parking" or t.get("area:highway") or t.get("highway") == "pedestrian":
        return PAVING
    if t.get("leisure") in ("pitch", "track"):
        return PITCH
    return None

def restroom(t, name):
    return t.get("amenity") == "toilets" and (not name or "화장실" in name)


def building_style(t, name, floors):
    if name == "파스텔시티":
        return 11
    if name in ("경동제약빌딩", "남부순환로 1924"):
        return 1
    if name == "에그옐로우":
        return 10
    if t.get("addr:street") == "남부순환로" and t.get("addr:housenumber") == "1922":
        return 9
    if restroom(t, name) and floors == 1:
        return 14
    if t.get("building") in ("apartments", "dormitory"):
        return 2
    if t.get("building") in ("office", "commercial", "retail", "hotel") or floors >= 14:
        return 1
    if t.get("building") in ("roof", "shed", "garage", "industrial", "warehouse"):
        return 3
    return 0

@lru_cache(maxsize=24)
def dem_image(x, y):
    path = fetch(
        f"https://s3.amazonaws.com/elevation-tiles-prod/terrarium/14/{x}/{y}.png",
        CACHE / f"dem-14-{x}-{y}.png",
    )
    with Image.open(path) as image:
        return image.convert("RGB")

def height_sample(lon, lat):
    pixels = (2 ** 14) * 256
    x = (lon + 180) / 360 * pixels - .5
    y = (1 - math.asinh(math.tan(math.radians(lat))) / math.pi) / 2 * pixels - .5
    left, top = math.floor(x), math.floor(y)
    def pixel(px, py):
        r, g, b = dem_image(px // 256, py // 256).getpixel((px % 256, py % 256))
        return r * 256 + g + b / 256 - 32768
    dx, dy = x - left, y - top
    return ((1 - dx) * pixel(left, top) + dx * pixel(left + 1, top)) * (1 - dy) + (
        (1 - dx) * pixel(left, top + 1) + dx * pixel(left + 1, top + 1)
    ) * dy

def overture_features(region, kind):
    path = CACHE / f"{region}-{kind}.geojsonseq"
    if path.exists():
        with path.open() as file:
            for line in file:
                if line.strip():
                    yield json.loads(line.removeprefix("\x1e"))

def build(region, osm_dir):
    setup = REGIONS[region]
    west, south, east, north = setup["bounds"]
    lon0, lat0 = setup["origin"]
    mx = 111319.49 * math.cos(math.radians(lat0))
    mz = 110987.0
    def local(lon, lat):
        return (lon - lon0) * mx, (lat0 - lat) * mz
    xmin, zmin = local(west, north)
    xmax, zmax = local(east, south)
    bounds = [round(v, 1) for v in (xmin, zmin, xmax, zmax)]
    clip = box(*bounds)

    xml = read_osm(region,osm_dir,setup["bounds"])
    nodes = {n.get("id"): local(float(n.get("lon")), float(n.get("lat"))) for n in xml.findall("node")}
    ways = {}
    for el in xml.findall("way"):
        points = [nodes.get(x.get("ref")) for x in el.findall("nd")]
        if len(points) >= 2 and all(point is not None for point in points):
            ways[el.get("id")] = points, tags(el)

    roads, areas, points = [], [], []
    road_sources = {}
    explicit_widths = set()
    buildings = []
    osm_buildings = []
    recorded_parts = []
    for way_id, (coords, t) in ways.items():
        if way_id in METRO_CANOPY_WAYS:
            continue
        highway = t.get("highway")
        if highway in ROAD_TYPES and t.get("area") != "yes" and t.get("tunnel") not in ("yes", "building_passage", "culvert"):
            kind, assumed_width = ROAD_TYPES[highway]
            lane_count = numeric(t.get("lanes"))
            recorded_width = numeric(t.get("width"))
            width = recorded_width or (lane_count * (3.2 if kind < 4 else 2.9) if lane_count else assumed_width)
            lanes = max(1, min(12, round(lane_count or width / 3.25)))
            bridge = t.get("bridge") not in (None, "no")
            layer = max(1, numeric(t.get("layer")) or 1) if bridge else 0
            oneway = t.get("oneway") in ("yes", "1", "-1") or highway.startswith("motorway")
            if region == "korea-university" and way_id == "183895344":
                # The pedestrian-priority street has one lane with painted edge lines.
                width = 3.8
            if region == "nakseongdae" and way_id == "156290609":
                # The centerline runs through two building footprints in the base map.
                # The aerial view shows a driveway on the western edge of the open parking lot.
                kind, width, lanes = 4, 4.8, 1
                coords = [(1359.55, 13.1), (1359.58, 23.7), (1359.61, 30.96), (1359.7, 36.4)]
            road_coords = coords
            if region == "korea-university" and way_id == "337111077":
                # The west junction meets the bakery corner about five metres
                # north of the OSM endpoint in the September panorama and aerial map.
                road_coords = coords[:-1] + [(-574.0,260.0),(-586.2,258.6),(-594.9,258.0),(-599.3,258.3)]
            if region == "korea-university" and way_id == "337111082":
                road_coords = YEOPSARI_LAUNDRY_PATH
                kind, width, lanes = 6, 1.2, 1
            road_geometry = LineString(road_coords)
            for line in lines(road_geometry.intersection(clip)):
                vertices = list(line.coords)
                if t.get("oneway") == "-1":
                    vertices.reverse()
                if recorded_width:
                    explicit_widths.add(len(roads))
                record = [kind, round(min(36, max(width, 1.1)), 1), lanes, round(layer, 1), int(oneway), t.get("name", ""), flat(vertices)]
                if region == "korea-university":
                    # Preserve raw way tags alongside each clipped fragment.
                    road_sources[len(roads)] = [way_id, t]
                roads.append(record)
        if len(coords) < 4 or coords[0] != coords[-1]:
            continue
        a_type = area_type(t)
        is_part = t.get("building:part") not in (None, "no") and bool(numeric(t.get("height")))
        if t.get("building") not in (None, "no") or a_type is not None or is_part:
            geometry = make_valid(Polygon(coords)).intersection(clip)
            for poly in polygons(geometry):
                if t.get("building") not in (None, "no"):
                    osm_buildings.append((poly, t, LANDMARK_IDS.get(way_id, t.get("name", ""))))
                if a_type is not None:
                    areas.append([a_type, polygon_coordinates(poly)])
                if is_part:
                    recorded_parts.append((poly,t))
    for el in xml.findall("relation"):
        t = tags(el)
        a_type = area_type(t)
        is_building = t.get("building") not in (None, "no")
        if t.get("type") != "multipolygon" or (a_type is None and not is_building):
            continue
        members = [(m.get("role"), ways.get(m.get("ref"))) for m in el.findall("member") if m.get("type") == "way"]
        if not members or any(item is None for _, item in members):
            continue
        def rings(role):
            sources = [LineString(item[0]) for member_role, item in members if member_role == role]
            return [list(line.coords) for line in lines(linemerge(sources)) if line.is_ring] if sources else []
        inner = [(ring, Polygon(ring).representative_point()) for ring in rings("inner")]
        for outer in [*rings("outer"), *rings("")]:
            container = Polygon(outer)
            shape_with_holes = Polygon(outer, [ring for ring, point in inner if container.covers(point)])
            for poly in polygons(make_valid(shape_with_holes).intersection(clip)):
                if a_type is not None:
                    areas.append([a_type, polygon_coordinates(poly)])
                if is_building:
                    osm_buildings.append((poly, t, t.get("name", "")))

    def overture_polygons(kind):
        for item in overture_features(region, kind):
            geom = item.get("geometry", {})
            raw_polys = [geom["coordinates"]] if geom.get("type") == "Polygon" else geom.get("coordinates", []) if geom.get("type") == "MultiPolygon" else []
            for rings in raw_polys:
                if not rings:
                    continue
                projected = [[local(*point[:2]) for point in ring] for ring in rings]
                poly = Polygon(projected[0], projected[1:])
                for part in polygons(make_valid(poly).intersection(clip)):
                    yield part, item.get("properties", {})

    # Use official Overture water polygons when present, preserving banks and islands.
    river_polys = [p for p, t in overture_polygons("water") if p.area > 2500]
    if river_polys:
        areas = [entry for entry in areas if entry[0] != WATER] + [
            [WATER, polygon_coordinates(poly)] for poly in river_polys
        ]
    supplementary = list(overture_polygons("building"))
    imported = STRtree([p for p, _ in supplementary])
    osm_index = STRtree([p for p, _, _ in osm_buildings])
    part_index = STRtree([p for p, _ in recorded_parts])
    assigned_parts = set()
    ledger_path = CACHE / "seoul-building-register.csv"
    ledger = load_register(ledger_path) if ledger_path.is_file() else {}
    shops_path = CACHE / "seoul-store-addresses.csv"
    pending_buildings = []
    counts = {"osm": 0, "overture": 0, "referenceFootprints": 0, "height": 0, "floors": 0, "estimated": 0,
              "buildingParts": 0, "register": 0, "registerSpatial": 0, "landmarkHeights": 0,
              "registerRoofMaterials": 0, "registerRoofProfiles": 0}
    def append_building(poly, t, name, source, supplementary_properties, spatial_key):
        overture = supplementary_properties or {}
        h = numeric(t.get("height")) or numeric(overture.get("height"))
        floors = numeric(t.get("building:levels")) or numeric(overture.get("num_floors"))
        spec = GWANAK_OFFICE_SPEC if region == "nakseongdae" and name == "관악구청" else None
        if spec:
            h, floors = spec
            counts["landmarkHeights"] += 1
        record_height = False
        record_floors = False
        spatial_match = False
        landmark_record = match_landmark(ledger, poly.area, name) if region == "nakseongdae" and not spec else None
        if landmark_record and landmark_record.height:
            h = landmark_record.height
            floors = landmark_record.floors or floors
            record_height = True
        ledger_record = landmark_record
        if not spec and t.get("building:part") in (None, "no"):
            matched_spatially = False
            record = match_building(ledger,poly.area,t,name)
            if record is None and spatial_key:
                known_key = address(t.get("addr:district", ""), t.get("addr:street", ""), t.get("addr:housenumber", ""))
                if not known_key or known_key == spatial_key:
                    record = match_record(ledger, spatial_key, poly.area, area_ratio=(.76, 1.30))
                    matched_spatially = record is not None
            ledger_record = ledger_record or record
            if record and (not h or t.get('frontage:modeled')):
                spatial_match = matched_spatially
                if record.height:
                    h = record.height
                    record_height = True
                if record.floors and (not floors or record_height):
                    floors = record.floors
                    record_floors = not record_height
        if region == "korea-university" and name == "4.18기념관":
            # The university's 2022 property register records a third storey added above ground.
            # https://www.korea.edu/bbs/ko/49/42450/download.do#page=5
            floors = 3
        original_height = bool(h and h > 1)
        original_floors = bool(floors and floors > 0)
        if record_height or record_floors:
            counts["register"] += 1
            counts["registerSpatial"] += spatial_match
        if original_height:
            counts["height"] += 1
        elif original_floors:
            h = floors * (3.7 if t.get("building") in ("commercial", "office") else 3.05) + 1.4
            counts["floors"] += 1
        else:
            # A stored estimate for unsurveyed heights, using footprint size and known use.
            if name == "서울시립 남서울미술관":
                floors, h = 2, 17.25
            elif restroom(t, name):
                floors, h = 1, 3.4
            else:
                floors = 1 if poly.area < 32 or t.get("building") in ("roof", "shed", "garage") else 3 if poly.area < 170 else 4 if poly.area < 500 else 6
                h = floors * 3.1 + 0.9
            counts["estimated"] += 1
        h = numeric(t.get("frontage:estimated_height")) or h
        bottom = min(h - .4, max(0, numeric(t.get("min_height")) or (numeric(t.get("building:min_level")) or 0) * 3.1))
        # The street forecourt has an open canopy. The register lists an 8.8 m, two-storey main building.
        if name == "락성주유소 캐노피":
            h, floors, bottom = 5.7, 1, 4.88
        elif name == "락성주유소 사무동":
            h, floors = 8.8, 2
        elif name == "락성주유소 후면동":
            h, floors = 3.65, 1
        levels = int(max(1, round(floors or (h-bottom) / 3.4)))
        if bottom and floors:
            levels = int(max(1,round(floors-(numeric(t.get("building:min_level")) or bottom/3.4))))
        style = building_style(t, name, levels)
        counts[source] += 1
        roof = t.get("roof:shape", "")
        roof_height = numeric(t.get("roof:height")) or (h-bottom if roof == "dome" and bottom else 0)
        bearing = numeric(t.get("roof:direction"))
        roof_material = ledger_record.roof_material if ledger_record and style < 13 and not bottom else 0
        if roof_material:
            counts["registerRoofMaterials"] += 1
            pitched = ledger_record.pitched_roof or roof == "gabled"
            if pitched and roof in ("", "gabled") and not poly.interiors and levels <= 6 and 24 < poly.area < 480:
                rectangle = poly.minimum_rotated_rectangle
                if poly.area >= rectangle.area * .90:
                    corners = list(rectangle.exterior.coords)
                    edges = [(x2-x1, z2-z1) for (x1, z1), (x2, z2) in zip(corners, corners[1:])]
                    across_x, across_z = min(edges, key=lambda edge: math.hypot(*edge))
                    span = math.hypot(across_x, across_z)
                    model_rise = min(2.6, span * .19, h * .32)
                    if span >= 4 and model_rise >= .75:
                        roof = "registered-ridge"
                        roof_height = roof_height if .55 <= roof_height < h * .42 else model_rise
                        bearing = math.degrees(math.atan2(across_x, -across_z)) % 360
                        counts["registerRoofProfiles"] += 1
        if t.get("building:part") not in (None,"no"):
            counts["buildingParts"] += 1
        evidence = 5 if spec else 3 if record_height else 4 if record_floors else 2 if original_height else 1 if original_floors else 0
        record = [round(h, 2 if spec else 1), levels, style, evidence, name, polygon_coordinates(poly), round(bottom,1), roof, round(roof_height,1)]
        if roof in ("skillion", "registered-ridge") and bearing is not None and 0 <= bearing < 360:
            record.append(round(bearing, 2))
        if roof_material:
            if len(record) < 10:
                record.append(None)
            record.append(roof_material)
        buildings.append(record)

    for poly, t, name in osm_buildings:
        eligible = [i for i in part_index.query(poly) if i not in assigned_parts
                    and recorded_parts[i][0].intersection(poly).area >= .52*recorded_parts[i][0].area]
        if len(eligible) >= 2:
            geometry = unary_union([recorded_parts[i][0] for i in eligible])
            expected = numeric(t.get("height"))
            top = max(numeric(recorded_parts[i][1].get("height")) or 0 for i in eligible)
            if poly.intersection(geometry).area >= poly.area*.86 and (not expected or top >= expected*.86):
                for i in eligible:
                    part, fields = recorded_parts[i]
                    pending_buildings.append((part, {**t, **fields, "building:levels": fields.get("building:levels")}, name, "osm", None))
                assigned_parts.update(eligible)
                continue
        related = None
        if not t.get("height") and not t.get("building:levels"):
            matches = [(candidate, prop) for i in imported.query(poly) for candidate, prop in [supplementary[i]]
                       if poly.intersection(candidate).area > .75 * max(poly.area, candidate.area)]
            if matches:
                related = min(matches, key=lambda match: abs(match[0].area - poly.area))[1]
        pending_buildings.append((poly, t, name, "osm", related))
    for poly, prop in supplementary:
        sources = prop.get("sources") or []
        if any((source.get("record_id") or "").split("@")[0].removeprefix("w") in METRO_CANOPY_WAYS
               for source in sources):
            continue
        overlaps = (poly.intersection(osm_buildings[i][0]).area for i in osm_index.query(poly))
        if sum(overlaps) >= poly.area * .44:
            continue
        category = prop.get("class") or prop.get("subtype") or "yes"
        names = prop.get("names") or {}
        pending_buildings.append((poly, {"building": category}, names.get("primary") or "", "overture", prop))

    if region == 'nakseongdae':
        match_frontages(pending_buildings)
    elif region == "korea-university":
        match_anam_frontages(pending_buildings, local)
    if region == "korea-university":
        rear_alley = json.loads((ROOT / "src/ku-rear-alley.json").read_text())
        reference_sites = [rear_alley["flowerShop"], rear_alley["printHouse"], rear_alley["darlingHouse"], *rear_alley["cornerBuildings"]]
        for site_name in ("mammothHouse", "marniHouse"):
            site = rear_alley[site_name]
            outline = Polygon(site["footprint"])
            # Keep the mapped outline and update its surveyed identity and dimensions.
            matches = [(i, entry, overlap) for i, entry in enumerate(pending_buildings)
                       if (overlap := outline.intersection(entry[0]).area) >= outline.area * .80]
            if not matches:
                reference_sites.append(site)
                continue
            i, (poly, tags, _, source, supplementary_properties), _ = max(matches, key=lambda match: match[2])
            height_tag = "height" if site_name == "mammothHouse" else "frontage:estimated_height"
            pending_buildings[i] = (poly, {**tags, height_tag: str(site["height"]),
                "building:levels": str(site["storeys"])}, site["building"], source, supplementary_properties)
        for site in reference_sites:
            outline = Polygon(site["footprint"])
            if any(outline.intersection(entry[0]).area >= outline.area * .18 for entry in pending_buildings):
                continue
            height_tag = "frontage:estimated_height" if site is rear_alley["marniHouse"] else "height"
            fields = {
                "building": "commercial", "frontage:modeled": True,
                height_tag: str(site["height"]), "building:levels": str(site["storeys"]),
            }
            if "street" in site:
                fields.update({"addr:district": "성북구", "addr:street": site["street"], "addr:housenumber": site["number"]})
            pending_buildings.append((outline, fields, site["building"], "referenceFootprints", None))
    inferred_addresses = spatial_addresses(
        address_points(CACHE), [entry[0] for entry in pending_buildings], setup["bounds"], local,
    ) if ledger or shops_path.is_file() else {}
    for i, entry in enumerate(pending_buildings):
        append_building(*entry, inferred_addresses.get(i))

    measured_canopies = {}
    for way_id,node_id in METRO_CANOPY_WAYS.items():
        if way_id not in ways or node_id not in nodes:
            continue
        coords,_ = ways[way_id]
        x,z = nodes[node_id]
        center = Polygon(coords).centroid
        distance = math.hypot(x-center.x,z-center.y)
        if distance > .25:
            fx,fz = (x-center.x)/distance,(z-center.y)/distance
            depth = max((x-px)*fx+(z-pz)*fz for px,pz in coords)
            measured_canopies[node_id] = [round(fx,4),round(fz,4),round(depth,1)]

    canopies = exit_canopies(CACHE / "seoul-exit-canopies.csv")
    for el in xml.findall("node"):
        t = tags(el)
        fixture = ()
        if t.get("natural") == "tree":
            code, label = 0, ""
        elif t.get("railway") == "subway_entrance":
            number = t.get("ref", "")
            station = re.match(r"^(낙성대|서울대입구|사당|안암|고려대)역", t.get("description", ""))
            label = f"{station[1]}|{number}" if station and number else number
            if station and number:
                fixture = canopies.get((station[1], number), ())
                surveyed = measured_canopies.get(el.get("id"))
                if fixture and surveyed:
                    fixture = (*fixture,surveyed)
            code = 1
        elif t.get("highway") == "traffic_signals":
            code, label = 2, ""
        elif t.get("highway") == "crossing" and t.get("crossing") != "unmarked":
            code, label = 3, ""
        else:
            continue
        x, z = nodes[el.get("id")]
        if xmin <= x <= xmax and zmin <= z <= zmax:
            points.append([code, round(x, 1), round(z, 1), label, *fixture])

    points, street_counts = merge_surveys(CACHE, setup["bounds"], local, points)
    if region == "nakseongdae":
        align_naks_exit8_trees(points)
        # Entrance mouth visible in the current aerial imagery, cross-checked
        # against Naver place 21405526. The old OSM point sits in the roadway.
        entrance = next((p for p in points if p[0] == 1 and p[3] == "낙성대|6"), None)
        if entrance:
            entrance[1:3] = [round(v, 1) for v in local(126.9634734,37.4772778)]
    markings, marking_counts = build_markings(CACHE, setup["bounds"], local, bounds, roads, explicit_widths, points)

    storefronts = build_storefronts(shops_path, setup["bounds"], local, pending_buildings, buildings,
                                   inferred_addresses, roads) if shops_path.is_file() else []

    if region == "korea-university":
        storefronts = surveyed_anam_shops(storefronts, buildings)

    # Geometry samples use recorded terrain. Interpolation is performed in the renderer.
    nx, nz = math.ceil((xmax - xmin) / 14) + 1, math.ceil((zmax - zmin) / 14) + 1
    locations = [
        (lon0 + (xmin + ix * (xmax - xmin) / (nx - 1)) / mx,
         lat0 - (zmin + iz * (zmax - zmin) / (nz - 1)) / mz)
        for iz in range(nz) for ix in range(nx)
    ]
    survey = CACHE / "seoul-contours.zip"
    if survey.is_file():
        from elevation import survey_grid
        inferred, source_points, outside_hull = survey_grid(survey, locations, height_sample)
        terrain = [round(float(height) * 10) for height in inferred]
        elevation_source = {"source": "서울시 등고선·표고점 OA-22241", "points": source_points, "outsideHull": outside_hull}
    else:
        terrain = [round(height_sample(lon, lat) * 10) for lon, lat in locations]
        elevation_source = {"source": "Mapzen Terrain Tiles"}
    spawns = [*local(*setup["spawn"]), setup["heading"]]
    stats = {"surveyEntrances": sum(len(p) >= 7 and p[0] == 1 and tuple(p[3].split("|")) in canopies for p in points), "roads": len(roads), "buildings": len(buildings),
             "areas": len(areas), "storefronts": len(storefronts), **counts, **street_counts, **marking_counts}
    manifest = {
        "version": 1, "id": region, "bbox": setup["bounds"], "origin": setup["origin"], "bounds": bounds,
        "spawn": [round(v, 3) for v in spawns], "terrain": [nx, nz, terrain], "roads": roads,
        "areas": areas, "points": points, "buildings": buildings, "markings": markings, "storefronts": storefronts,
        "stats": stats, "elevation": elevation_source, "overture": RELEASE if supplementary else None,
        "osm": {"bbox": setup["bounds"], "last_edit": max((el.get("timestamp") or "" for el in xml), default="")},
    }
    if road_sources:
        manifest["roadSources"] = road_sources
    dest = OUTPUT / (region + ".json")
    temp = dest.with_suffix(".tmp")
    temp.write_text(json.dumps(manifest, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
    temp.replace(dest)
    print(region, stats, f"{dest.stat().st_size:,} bytes", flush=True)

if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("--osm-dir", type=Path, default=CACHE)
    parser.add_argument("region", nargs="*", choices=[*REGIONS, "all"], default=["all"])
    args = parser.parse_args()
    for directory in (CACHE, OUTPUT, args.osm_dir):
        directory.mkdir(parents=True, exist_ok=True)
    for region in REGIONS if "all" in args.region else args.region:
        build(region, args.osm_dir)
