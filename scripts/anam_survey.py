"""Visible frontages reviewed in the September 2026 Naver panorama.

Reference: map.naver.com/p?p=3OnRq8CS9oIayTcBw_f5-Q,48,10,80,Float
Coordinates use the Korea University world origin. Dimensions are estimates
from the street view and neighboring footprints.
"""

from shapely.geometry import Point, Polygon
from shapely.strtree import STRtree

OLIVE_YOUNG_ADDRESS = (127.029323170682, 37.5842026759293)
ORINALDAK = "고려대로24길 47"
OOZY_BUILDING = "개운사길 22-3"
OOZY_ADDRESS = (127.029460323388, 37.5874822561675)
DORM_HILL_BRICK_BUILDING = "개운사길 기숙사 언덕 맞은편"
ORINALDAK_FOOTPRINT = [(-529.0, 618.0), (-519.2, 617.8), (-519.0, 630.1), (-528.7, 630.4)]


# Roof divisions and street edges read together from the Naver aerial map
# and the July/September street views. Dimensions are in the world grid.
ANAM_SOUTH_BUILDINGS = (
    # Anam-dong 5-ga 104-126, 249.86 m². Corner estimated from the road-name map.
    ("고려대로26길 45-4", 4, "14", [(-453.7,579.1),(-466.8,598.6),(-458.0,604.5),(-444.9,585.0)]),
    ("안암로 73", 3, "10.1", [(-576.9,741.5),(-569.1,745.3),(-567.9,744.0),(-559.7,739.1),(-559.5,738.3),(-568.8,730.9)]),
    ("안암로 73-3", 3, "7.9", [(-586.2,752.2),(-579.6,756.9),(-574.6,750.4),(-569.1,745.3),(-576.9,741.5),(-577.7,742.5),(-578.3,741.9)]),
    ("안암로 71", 4, "11.9", [(-598.7,747.4),(-590.4,750.9),(-583.8,755.1),(-586.8,762.4),(-603.2,756.6)]),
    ("안암로 73-5", 4, "12.4", [(-588.2,730.3),(-578.7,736.9),(-573.8,731.1),(-575.9,729.5),(-574.6,727.9),(-583.1,722.5)]),
    ("안암로 73 뒤편", 2, "6.8", [(-595.5,741.7),(-594.6,742.4),(-594.9,743.5),(-584.7,749.3),(-581.8,745.4),
        (-583.7,744.1),(-583.0,743.0),(-586.4,740.9),(-584.8,738.2),(-587.2,736.8),(-585.4,734.3),(-590.1,731.9)]),
)


# Road-name building outlines aligned to the 공개 주소점 and roof boundaries
# visible on the Naver map. Outdoor wall materials come from the 2026 views.
YEOPSARI_BUILDINGS = (
    ("고려대로26길 15", 5, "15.6", (-483.8,458.2),
     [(-492.6,453.5),(-491.9,469),(-483.8,468.7),(-484.5,453.9),(-488,454.1),(-488,453.4)]),
    ("고려대로26길 12", 4, "12.1", (-504.8,446.0),
     [(-510.7,441.2),(-510.2,449.9),(-499.9,449.3),(-500.1,440.7)]),
    ("고려대로26길 14", 7, "23.9", (-505.8,465.0),
     [(-510.1,454.1),(-511,477),(-500.3,476.6),(-501,453.9)]),
    ("고려대로26길 9", 5, "14.8", (-485.8,434.0),
     [(-492.8,428.7),(-492.6,442.5),(-491.3,443.9),(-483.5,443.5),(-483.5,442.9),(-480.9,442.6),
      (-481,439.6),(-478.9,439.3),(-479.6,431.4),(-480.5,428.7)]),
)


# Roof edges at the bend between Chamsari-gil and Yeopsari-gil. The photo
# booth is a one-storey brick building beside the taller background roofs.
YEOPSARI_CONNECTOR_BUILDINGS = (
    ("고려대로 94", 5, "15.2", (-506.5,396.0),
     [(-513.9,391.8),(-505.2,391.4),(-504.1,391.5),(-503.3,392.0),(-502.7,392.9),
      (-502.4,394.1),(-502.6,395.2),(-503.2,396.5),(-502.5,404.3),(-513.5,404.7)]),
    ("고려대로 98", 4, "12.6", None,
     [(-480.6,390.7),(-470.2,390.6),(-469.1,392.1),(-477.9,400.0),(-482.7,393.5)]),

    ("고려대로 96", 2, "5.4", None,
     [(-491.0,391.2),(-486.3,390.6),(-484.5,391.5),(-484.4,394.8),(-490.4,397.1)]),
    ("고려대로26길 1", 1, "3.4", None,
     [(-491.5,399.3),(-483.0,395.7),(-479.7,401.5),(-489.1,406.2)]),
    ("고려대로26길 3", 2, "5.6", None,
     [(-494.7,400.4),(-492.0,399.2),(-490.1,408.9),(-494.5,410.7)]),
    ("고려대로26길 5", 1, "3.5", None,
     [(-493.4,411.1),(-487.5,409.3),(-486.3,417.3),(-489.2,417.7),(-489.6,415.9),
      (-491.9,416.1),(-491.9,416.7),(-492.9,416.9)]),
    ("고려대로26길 7", 1, "3.0", None,
     [(-492.9,417.8),(-487.9,417.5),(-485.2,417.3),(-483.2,420.5),(-484.2,422.2),
      (-481.9,425.4),(-486.3,428.5),(-491.1,425.7),(-490.1,423.3),(-491.1,420.8),(-492.65,420.5)]),
    ("고려대로26길 8", 4, "12.7", (-504.1,430.6),
     [(-510.05,428.5),(-503.9,428.1),(-501.8,429.6),(-500.6,429.3),(-500.3,437.2),(-510.0,437.8)]),
    ("고려대로24길 3-44", 4, "12.4", (-504.5,416.1),
     [(-510.8,411.8),(-502.8,411.5),(-502.2,411.8),(-501.6,420.5),(-502.0,421.4),
      (-505.5,421.5),(-505.5,420.8),(-509.8,420.8),(-509.8,420.1),(-510.9,420.1)]),
)


# The pedestrian entrance begins at the sidewalk and runs between the shops.
YEOPSARI_LAUNDRY_PATH = [(-495.0,398.8),(-492.6,398.4),(-489.2,397.5),(-485.1,395.9),
                         (-483.3,395.1),(-483.9,391.4),(-482.6,388.8)]


def match_anam_frontages(pending, local):
    point = Point(*local(*OLIVE_YOUNG_ADDRESS))
    footprints = STRtree([row[0] for row in pending])
    matches = footprints.query(point, predicate="within")
    if len(matches) == 1:
        i = int(matches[0])
        polygon, tags, _, source, properties = pending[i]
        pending[i] = polygon, {**tags, "building:levels": "5"}, "고려대로24길 44", source, properties
    matches = footprints.query(Point(*local(*OOZY_ADDRESS)), predicate="within")
    if len(matches) == 1:
        i = int(matches[0])
        building, tags, _, source, properties = pending[i]
        pending[i] = building, {**tags, "building:levels": "3", "frontage:modeled": "yes"}, OOZY_BUILDING, source, properties
    # The old squid-shop shape was rotated across the adjoining address.
    # Use street-aligned footprints and match the surveyed parcels to the ledger.
    for name, levels, height, point, outline in YEOPSARI_BUILDINGS:
        i = int(footprints.nearest(Point(*point)))
        old, _, _, _, _ = pending[i]
        new = Polygon(outline)
        street, house_number = name.split()
        tags = {"building": "commercial", "height": height, "building:levels": str(levels),
            "addr:district": "성북구", "addr:street": street, "addr:housenumber": house_number, "frontage:modeled": "yes"}
        if old.distance(Point(*point)) < 2 and old.intersection(new).area > old.area * .19:
            pending[i] = new, tags, name, "referenceFootprints", None
    for name, levels, height, former_center, outline in YEOPSARI_CONNECTOR_BUILDINGS:
        building = Polygon(outline[::-1])
        street, number = name.split()
        tags = {"building": "commercial", "height": height, "building:levels": str(levels),
            "addr:district": "성북구", "addr:street": street, "addr:housenumber": number, "frontage:modeled": "yes"}
        if former_center is None:
            if not any(building.intersection(existing).area > 2 for existing, *_ in pending):
                pending.append((building, tags, name, "referenceFootprints", None))
            continue
        index = int(footprints.nearest(Point(*former_center)))
        if pending[index][0].intersection(building).area > building.area * .35:
            pending[index] = building, tags, name, "referenceFootprints", None
    # Existing mapped roofs above the red crossing match the registry extents.
    for address, point in (("개운사길 30", (-539.4, 226.1)), ("개운사길 32", (-539.5, 215.2))):
        matches = footprints.query(Point(*point), predicate="within")
        if len(matches) != 1:
            continue
        i = int(matches[0])
        building, tags, _, source, properties = pending[i]
        street, number = address.split()
        pending[i] = building, {
            **tags, "addr:district": "성북구", "addr:street": street, "addr:housenumber": number,
            "frontage:modeled": "yes",
        }, address, source, properties
    # Roof lines and the enclosed ground-floor wall of the recessed cafe.
    for address, point, height, levels, outline in (
        ("개운사길 31", (-569.5,214.1), "15.0", "5",
         [(-579.9,208.5),(-560.75,207.3),(-560.2,217.5),(-579.9,217.9)]),
        ("개운사길 38", (-538.8,180.2), "11.78", "4",
         [(-547.75,176.0),(-531.7,175.35),(-531.6,182.0),(-547.60,182.35)]),
        ("개운사길 34", (-537.3,203.4), "11.8", "4",
         [(-547.5,201.1),(-531.0,200.4),(-530.8,207.0),(-547.1,207.4)]),
        ("개운사길 36", (-538.1,192.3), "13.9", "5",
         [(-544.8,190.0),(-542.5,187.9),(-531.5,187.9),(-531.2,195.2),(-544.65,195.55)]),
    ):
        matches = footprints.query(Point(*point), predicate="within")
        if len(matches) != 1:
            continue
        i = int(matches[0])
        former, tags, _, _, _ = pending[i]
        building = Polygon(outline[::-1])
        if former.intersection(building).area < former.area * .65:
            continue
        street, number = address.split()
        pending[i] = building, {
            **tags, "height": height, "building:levels": levels,
            "addr:district": "성북구", "addr:street": street, "addr:housenumber": number,
            "frontage:modeled": "yes",
        }, address, "referenceFootprints", None
    # Use the visible five-floor corner and adjoining four-floor commercial wing.
    for address, point, height, levels, outline in (
        ("개운사길 45", (-574.7,148.9), "15.8", "5",
         [(-564.55,154.04),(-564.5,146.65),(-568.9,146.56),(-568.9,144.0),
          (-575.5,144.0),(-575.45,140.2),(-582.15,140.1),(-582.25,156.0),
          (-566.7,156.16),(-565.75,155.89),(-564.96,155.19)]),
        ("개운사길 42-3", (-540.5,145.8), "12.91", "4", None),
    ):
        matches = footprints.query(Point(*point), predicate="within")
        if len(matches) != 1:
            continue
        i = int(matches[0])
        building, tags, _, source, properties = pending[i]
        if outline:
            building, source, properties = Polygon(outline), "referenceFootprints", None
        street, number = address.split()
        pending[i] = building, {
            **tags, "height": height, "building:levels": levels, "addr:district": "성북구",
            "addr:street": street, "addr:housenumber": number, "frontage:modeled": "yes",
        }, address, source, properties
    # The light-stone corner shares an address with both the pub and the
    # upstairs restaurant. The roof outline comes from the road-name map.
    matches = footprints.query(Point(-518.4,417.2), predicate="within")
    if len(matches) == 1:
        corner_shop = Polygon([(-512.45,412.34),(-521.46,412.30),(-522.15,412.83),
            (-521.78,422.44),(-512.33,422.29)])
        pending[int(matches[0])] = corner_shop, {
            "building": "commercial", "height": "12.4", "building:levels": "4",
            "addr:district": "성북구", "addr:street": "고려대로24길", "addr:housenumber": "3-42",
            "frontage:modeled": "yes",
        }, "고려대로24길 3-42", "referenceFootprints", None
    # Replace the narrow mapped portion under the north building's full roof.
    noodles = Polygon([(-580.3,252.8),(-580.3,244.4),(-598.8,244.2),
        (-598.9,250.7),(-597.2,253.0)])
    points = footprints.query(Point(-589.2,249), predicate="within")
    if len(points) == 1:
        pending[int(points[0])] = noodles, {
            "building": "commercial", "height": "12", "building:levels": "4",
            "addr:district": "성북구", "addr:street": "개운사길", "addr:housenumber": "21-4",
            "frontage:modeled": "yes",
        }, "개운사길 21-4", "referenceFootprints", None

    bakery = Polygon([(-599.9,272.45),(-601.35,258.40),(-610.45,259.98),(-609.8,269.7),(-608.8,273.7)])
    if not any(bakery.intersection(existing).area > 2 for existing, *_ in pending):
        pending.append((bakery, {
            "building": "commercial", "height": "4.95", "building:levels": "1",
            "addr:district": "성북구", "addr:street": "개운사1길", "addr:housenumber": "29",
            "frontage:modeled": "yes",
        }, "개운사1길 29", "referenceFootprints", None))
    # The rounded brick corner facing the uphill branch in Kakao 1212653419.
    matches = footprints.query(Point(-561.5,-67.2), predicate="within")
    if len(matches) == 1:
        i = int(matches[0])
        building, tags, _, source, properties = pending[i]
        pending[i] = building, {**tags, "building:levels": "4"}, DORM_HILL_BRICK_BUILDING, source, properties
    # The small mapped building is the security booth beside the road bend.
    matches = footprints.query(Point(-550.1, -84.7), predicate="within")
    if len(matches) == 1:
        i = int(matches[0])
        building, tags, _, source, properties = pending[i]
        pending[i] = building, {**tags, "height": "2.75", "building:levels": "1"}, "안암학사 정문 경비실", source, properties

    # This narrow three-storey house fronts the gate, south of the booth.
    # The Naver building outline is anchored to the published address point.
    corner = Polygon([(-552.3,-72.5),(-550.1,-75.8),(-548.3,-78.7),(-543,-75.6),
        (-544.3,-72.6),(-545.6,-73.5),(-548,-68.4),(-551.7,-70.3),(-550.8,-71.7)])
    if not any(corner.intersection(existing).area > corner.area * .25 for existing, *_ in pending):
        corner_tags = {"building": "residential", "height": "9.8", "building:levels": "3", "min_height": "2.35",
            "addr:district": "성북구", "addr:street": "개운사길", "addr:housenumber": "90", "frontage:modeled": "yes"}
        pending.append((corner, corner_tags, "개운사길 90", "referenceFootprints", None))
    # Side and street views show this footprint absent between the two arms of Jongam-ro 5-gil.
    # Its street edge and rounded corner are estimated from the April and September 2026 panoramas.
    junction_house = Polygon([(-174.9,-216.55),(-173.82,-215.97),(-161.40,-220.33),
        (-165.85,-232.77),(-178.05,-228.38),(-175.33,-217.68)])
    if not any(junction_house.intersection(existing).area > 2 for existing, *_ in pending):
        pending.append((junction_house, {"building": "residential", "height": "10.16",
            "building:levels": "3"}, "종암로5길 갈림길 주택", "referenceFootprints", None))
    polygon = Polygon(ORINALDAK_FOOTPRINT)
    if not any(polygon.intersection(footprint).area > 4 for footprint, *_ in pending):
        pending.append((polygon, {"building:levels": "3"}, ORINALDAK, "referenceFootprints", None))
    for name, floors, height, outline in ANAM_SOUTH_BUILDINGS:
        building = Polygon(outline)
        if any(building.intersection(existing).area > building.area * .15 for existing, *_ in pending):
            continue
        tags = {"building": "commercial", "building:levels": str(floors), "height": height}
        if name in ("고려대로26길 45-4", "안암로 73", "안암로 73-3", "안암로 71"):
            tags["frontage:modeled"] = "yes"
        pending.append((building, tags, name, "referenceFootprints", None))



def surveyed_anam_shops(shops, buildings):
    names = {building[4] for building in buildings}
    facades = [
        ("고려대로24길 44", [-543.68, 611.1, .99955, -.02984, 7.6, 4.35, 4, "OLIVE YOUNG"]),
        (ORINALDAK, [-528.85, 624.2, -.99971, .02419, 7.6, 3.2, 0, "오리날닭"]),
    ]
    for address, facade in facades:
        if address in names:
            shops = [shop for shop in shops if abs(shop[0]-facade[0]) > .6 or abs(shop[1]-facade[1]) > 5.5]
            shops.append(facade)
    # The July frontage photo shows the pork restaurant at 개운사길 21-3.
    return [[*shop[:-1], "금쪽삼겹"] if shop[-1] == "민티" and
            -590 < shop[0] < -578 and 262 < shop[1] < 266 else shop for shop in shops]
