"""Verify the browser's committed geographic packages."""
import json
import math
from collections import defaultdict
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
REGIONS = json.loads((ROOT / "src/regions.json").read_text())
WORLD = ROOT / "public" / "world"
assert {path.stem for path in WORLD.glob("*.json")} == set(REGIONS)
for region, settings in REGIONS.items():
    lon, lat = settings["origin"]
    path = ROOT / "public" / "world" / (region + ".json")
    data = json.loads(path.read_text())
    assert data["id"] == region and data["version"] == 1, path
    assert data["origin"] == settings["origin"] and data["bbox"] == settings["bounds"], region
    west, south, east, north = data["bbox"]
    assert west < lon < east and south < lat < north, region
    xmin, zmin, xmax, zmax = data["bounds"]
    assert xmin < data["spawn"][0] < xmax and zmin < data["spawn"][1] < zmax, region
    nx, nz, elevations = data["terrain"]
    assert len(elevations) == nx * nz and min(elevations) < max(elevations), region
    assert data["elevation"]["source"] == "서울시 등고선·표고점 OA-22241", region
    assert data["elevation"]["points"] > 5000, region
    assert any(p[0] == 1 for p in data["points"]), region
    stats = data["stats"]
    assert stats["buildings"] == len(data["buildings"]) == stats["osm"] + stats["overture"] + stats.get("referenceFootprints", 0)
    assert stats["buildings"] == stats["height"] + stats["floors"] + stats["estimated"]
    assert stats["register"] == sum(b[3] in (3,4) for b in data["buildings"])
    assert 0 <= stats.get("registerSpatial", 0) <= stats["register"]
    assert stats["landmarkHeights"] == sum(b[3] == 5 for b in data["buildings"])
    assert len(data["roads"]) == stats["roads"] and len(data["areas"]) == stats["areas"]
    for kind, key in ((4, "surveyTrees"), (5, "surveyCrossings")):
        observed = [p for p in data["points"] if p[0] == kind]
        assert len(observed) == stats[key] > 30
        assert all(xmin-.1 <= p[1] <= xmax+.1 and zmin-.1 <= p[2] <= zmax+.1 for p in observed)
    assert stats.get("registerRoofMaterials",0) == sum(len(b) == 11 for b in data["buildings"])
    assert stats.get("registerRoofProfiles",0) == sum(b[7] == "registered-ridge" for b in data["buildings"])
    for top, floors, style, grade, name, polygon, bottom, roof, roof_height, *roof_details in data["buildings"]:
        assert math.isfinite(top) and top > bottom >= 0 and floors >= 1, (region, name)
        assert style in range(15) and grade in range(6)
        assert style != 14 or floors == 1
        if roof_details:
            bearing = roof_details[0]
            assert bearing is None or (roof in ("skillion","registered-ridge") and 0 <= bearing < 360)
            if len(roof_details) == 2:
                assert roof_details[1] in (1,2,3,4) and style < 13 and bottom == 0
            else:
                assert len(roof_details) == 1 and bearing is not None
        if roof == "registered-ridge":
            assert len(roof_details) == 2 and roof_details[0] is not None and .55 <= roof_height < top*.42
        assert polygon and all(len(ring) >= 6 and len(ring) % 2 == 0 for ring in polygon)
    if region == "korea-university":
        sources = data["roadSources"]
        assert len(sources) == len(data["roads"])
        for i, road in enumerate(data["roads"]):
            way_id, tags = sources[str(i)]
            assert way_id.isdigit() and tags["highway"]
            if tags["highway"] == "steps":
                assert road[0] == 6
        by_id = dict(sources.values())
        assert by_id["792411485"]["name"] == "다람쥐길"
        assert by_id["875533627"]["surface"] == "wood"
        assert by_id["875533627"]["handrail"] == "yes"
        assert by_id["875533628"]["handrail"] == "no"
    for road in data["roads"]:
        assert road[0] in range(8) and road[1] > 0 and len(road[6]) >= 4 and len(road[6]) % 2 == 0
    markings = data.get("markings", {})
    def in_bounds(x, z):
        return xmin-.1 <= x <= xmax+.1 and zmin-.1 <= z <= zmax+.1

    shops = data["storefronts"]
    assert len(shops) == stats["storefronts"]
    if region == "nakseongdae":
        assert len(shops) > 200
    for x,z,fx,fz,width,storey,palette,name in shops:
        assert in_bounds(x,z) and math.isclose(math.hypot(fx,fz),1,abs_tol=.00002)
        assert 3 <= width <= 7.6 and 3 <= storey <= 4.45 and palette in range(5)
        assert name.strip() == name and 2 <= len(name) <= 27
    if region == "nakseongdae":
        assert {"남부순환로", "낙성대로"} <= {road[5] for road in data["roads"]}
        assert any(b[:2] == [43.56,9] and b[3:5] == [5,"관악구청"] for b in data["buildings"])
        frontages = {b[4]: (b[0],b[1],b[3]) for b in data["buildings"]}
        assert frontages["홍빌딩"] == (35.7,10,3) and frontages["WD빌딩"] == (63.9,14,3)
        assert frontages["관악로 171"] == (11.9,3,3) and frontages["관악로 173"] == (12.2,3,3)
        assert frontages["남부순환로 1932"] == (7.1,2,3)
        assert frontages["남부순환로 1943"] == (14.4,4,3) and frontages["남부순환로 1945"] == (24.2,7,3)
        assert frontages["소크라테스빌딩"] == (19.9,6,3)
        assert frontages["두성오피스텔"] == (19,7,3) and frontages["월드오피스텔"] == (17.4,6,3)
        assert frontages["남부순환로 1942"] == (16.5,5,3) and frontages["선우빌딩"] == (14.9,5,3)
        assert frontages["관악하나님의교회"] == (37.7,7,3)
        assert frontages["해오름교회"] == (21.7,4,3) and frontages["제창그로힐아파트"] == (18.4,6,3)
        assert frontages["미래아파트"] == (17.1,6,3) and frontages["한국전기기술인협회"] == (23.4,7,3)
        assert frontages["에덴오피스텔"] == (31.8,9,3) and frontages["금강빌딩"] == (16.1,5,2)
        assert not any(-251 < shop[0] < -219 and -105 < shop[1] < -83 for shop in shops)
        assert all(shop[-1] != "삼성웰약국" or math.hypot(shop[0],shop[1]) >= 40 for shop in shops)
        assert {("에그옐로우",10), ("파스텔시티",11)} <= {(b[4],b[2]) for b in data["buildings"]}

    for key, count in (("lines","mappedMarkings"), ("crossings","mappedCrossings"),
                       ("roadEdges","markingWidths"), ("signals","mappedSignals"), ("arrows","mappedArrows"),
                       ("stopBoxes","mappedStopBoxes")):
        assert len(markings.get(key, [])) == stats.get(count, 0), (region,key)
    for ink, pattern, coords in markings.get("lines", []):
        assert ink in range(4) and pattern in range(6) and len(coords) >= 4 and len(coords) % 2 == 0
        assert all(in_bounds(x,z) for x,z in zip(coords[::2],coords[1::2]))
    for ring in markings.get("stopBoxes", []):
        assert len(ring) == 8 and len(set(zip(ring[::2],ring[1::2]))) == 4
        assert all(in_bounds(x,z) for x,z in zip(ring[::2],ring[1::2]))
    for dx,dz,p,*gap in markings.get("crossings", []):
        assert abs(math.hypot(dx,dz)-1) < .0001
        assert p and all(len(ring) >= 6 and len(ring) % 2 == 0 for ring in p)
        assert all(in_bounds(x,z) for ring in p for x,z in zip(ring[::2],ring[1::2]))
        assert not gap or len(gap) == 1 and .25 <= gap[0] <= 1.1
    for index, pairs in markings.get("paintedRanges", []):
        assert index in range(len(data["roads"])) and not data["roads"][index][3]
        pts = list(zip(data["roads"][index][6][::2],data["roads"][index][6][1::2]))
        distance = sum(math.dist(a,b) for a,b in zip(pts,pts[1:]))
        assert pairs and len(pairs) % 2 == 0 and pairs[-1] <= distance+.015
        assert 0 <= pairs[0] and all(a < b for a,b in zip(pairs,pairs[1:]))
    for index, left, right in markings.get("roadEdges", []):
        assert index in range(len(data["roads"])) and left < 0 < right
        assert not data["roads"][index][3] and abs(right-left-data["roads"][index][1]) <= .02
    for x,z,dx,dz,head,*profile in markings.get("signals", []):
        assert in_bounds(x,z) and math.hypot(dx,dz) <= 15.1
        assert head in (2,3,4,5,6,7,9,10,21)
        assert not profile or profile == ["ganggamchan"]
    for x,z,dx,dz,length,kind in markings.get("arrows", []):
        assert in_bounds(x,z) and abs(math.hypot(dx,dz)-1) < .0001 and 2 <= length <= 12
        assert kind in (5,6,7,8,9,10,11,13,14,15,20)
    for key,kinds in (("replacedPoints",(3,5)),("replacedSignals",(2,))):
        assert all(i in range(len(data["points"])) and data["points"][i][0] in kinds
                   for i in markings.get(key,[]))
    if region == "nakseongdae":
        assert {9,10} <= {b[2] for b in data["buildings"]}
        for station, count in {"서울대입구": 8, "낙성대": 8, "사당": 14}.items():
            exits = [p for p in data["points"] if p[0] == 1 and p[3].startswith(station+"|")]
            assert len(exits) == count and all(len(p) >= 7 and p[4] > 2 for p in exits)
            assert {int(p[3].split("|")[1]) for p in exits} == set(range(1,count+1))
        exit8_corner = next(b for b in data["buildings"] if b[4] == "남부순환로 1941")
        assert exit8_corner[:2] == [15.8,5] and exit8_corner[5][0][:2] == [127.3,35.4]
        assert data["stats"]["surveyEntrances"] == 30
        fixtures = json.loads((ROOT / "src/assets/traffic/fixtures.json").read_text())
        assert any(len(crossing) == 4 and crossing[2][0][:2] == [12.27,19.65]
                   for crossing in markings["crossings"])
        solbat_crossings = [ring for _, _, [ring, *_], *gap in markings["crossings"]
                            if all(-105 < x < -85 and -74 < z < -59 for x,z in zip(ring[::2],ring[1::2]))]
        assert len(solbat_crossings) == 1
        # Stripe ends must stay within the road's 3.5 m half-width.
        assert all(abs(.881 * (x + 94) + .474 * (z + 66)) <= 3.5
                   for x,z in zip(solbat_crossings[0][::2],solbat_crossings[0][1::2]))
        solbat_signals = {tuple(pole["position"]): pole["heads"] for pole in fixtures["signals"]}
        west = solbat_signals[(-96.32,-73.31)][0]
        east = solbat_signals[(-86.22,-68.37)][0]
        vehicle = solbat_signals[(-104,-68)][0]
        assert west[4] == east[4] == 7 and west[2:4] == [-v for v in east[2:4]]
        assert vehicle[4] == 2 and vehicle[0] > 7 and vehicle[3] < -.8
        corner_signals = [pole for pole in fixtures["signals"] if pole["position"] == [4.28,18.79]]
        assert len(corner_signals) == 1 and any(head[4] == 5 for head in corner_signals[0]["heads"])
        confirmed = {item["surveyId"]:item for item in fixtures["guides"] if "surveyId" in item}
        for guide_id in ("naks-westbound-preview","snu-northbound","snu-eastbound","snu-westbound",
                         "snu-westbound-lanes","bongcheon-east-approach","bongcheon-westbound",
                         "sadang-eastbound","sadang-southbound","sadang-northbound"):
            sign = confirmed[guide_id]
            boards = sign["panels"][:2] if guide_id == "sadang-eastbound" else sign["panels"][:1]
            assert abs(sum(board[0] for board in boards)) < .05
            assert sign["mount"]["height"] > 5.5
            assert len(sign["mount"]["posts"]) == 1 and abs(sign["mount"]["posts"][0]) > 3
            # The board sits over the road while the support has a separate
            # foot position. This catches using the pole as the face center.
            x,z = sign["position"]
            distances = []
            for kind,_,_,elevated,_,_,coords in data["roads"]:
                if kind != 1 or elevated:
                    continue
                points = list(zip(coords[::2],coords[1::2]))
                for (ax,az),(bx,bz) in zip(points,points[1:]):
                    dx,dz = bx-ax,bz-az
                    length2 = dx*dx+dz*dz
                    if length2:
                        t = min(1,max(0,((x-ax)*dx+(z-az)*dz)/length2))
                        distances.append(math.hypot(x-ax-t*dx,z-az-t*dz))
            assert min(distances) < 3.25, (guide_id,min(distances))
        for forward_id,reverse_id in (("naks-junction-westbound","naks-junction-eastbound"),
                                      ("bongcheon-east-approach","bongcheon-east-approach-reverse")):
            forward,reverse = confirmed[forward_id],confirmed[reverse_id]
            assert forward["position"] == reverse["position"]
            assert forward["front"] == [-n for n in reverse["front"]]
            assert forward["mount"]["posts"] and not reverse["mount"]["posts"]
        # The three station surveys cover signs and signals. The engineering
        # college crossing is a separate, signal-only survey.
        *station_areas, crossing_area = fixtures["surveyAreas"]
        assert len(station_areas) == 3
        for cx,cz,radius in station_areas:
            def surveyed(items):
                return [item for item in items if math.dist(item["position"],(cx,cz)) <= radius]

            assert len(surveyed(list(confirmed.values()))) >= 3
            assert len(surveyed(fixtures["safety"])) >= 90
            poles = surveyed(fixtures["signals"])
            assert len(poles) >= 20
            assert any(any(head[4] == 7 for head in pole["heads"]) and
                       any(head[4] != 7 for head in pole["heads"]) for pole in poles)
            for pole in poles:
                for ax,az,fx,fz,kind,quantity,back,back_quantity in pole["heads"]:
                    assert math.hypot(ax,az) <= 21.01 and math.isclose(math.hypot(fx,fz),1,abs_tol=.002)
                    assert 1 <= kind <= 24 and 1 <= quantity <= 5
                    assert 0 <= back <= 24 and (1 <= back_quantity <= 5 if back else back_quantity == 0)
        cx,cz,radius = crossing_area
        crossing_poles = [pole for pole in fixtures["signals"]
                          if math.dist(pole["position"], (cx,cz)) <= radius]
        assert len(crossing_poles) == 4
        assert {head[4] == 7 for pole in crossing_poles for head in pole["heads"]} == {False, True}
        for item in fixtures["guides"] + fixtures["safety"]:
            assert in_bounds(*item["position"]) and math.isclose(math.hypot(*item["front"]),1,abs_tol=.00002)
            for _,center,width,height,cell in item["panels"]:
                assert center > height/2 and width > 0 and height > 0 and 0 <= cell < fixtures["atlasRows"]*8
        assert {p[3] for p in data["points"] if len(p) == 8} == {"사당|3", "사당|9", "사당|10"}
        graph = defaultdict(set)
        for kind, _, _, _, oneway, _, coords in data["roads"]:
            if kind > 5:
                continue
            chain = list(zip(coords[::2],coords[1::2]))
            for a,b in zip(chain,chain[1:]):
                graph[a].add(b)
                if not oneway:
                    graph[b].add(a)
        # A route in each direction must pass near all three station centers.
        centers = {
            station: [p for p in data["points"] if p[0] == 1 and p[3].startswith(station+"|")]
            for station in ("서울대입구", "낙성대", "사당")
        }
        nearby = {
            station: {node for node in graph
                      if any(math.dist(node,(p[1],p[2])) < 24 for p in exits)}
            for station,exits in centers.items()
        }
        for station, starts in nearby.items():
            seen = set()
            frontier = list(starts)
            while frontier:
                node = frontier.pop()
                if node in seen:
                    continue
                seen.add(node)
                frontier.extend(neighbor for neighbor in graph.get(node,()) if neighbor not in seen)
            assert all(seen & destinations for destinations in nearby.values()), station
    if region == "korea-university":
        assert {"개운사길", "고려대로24길", "고려대로26길", "고려대학교 기숙사언덕"} <= {
            road[5] for road in data["roads"]
        }
        buildings = {b[4]: b for b in data["buildings"]}
        assert buildings["안암학사 프런티어관"][1] == 7
        assert buildings["화정체육관"][1] == 3
        assert buildings["안암학사 정문 경비실"][1] == 1
        corner_house = buildings["개운사길 90"]
        assert corner_house[:2] == [9.8, 2] and corner_house[6] > 2.2  # Two enclosed levels above the open ground storey.

        assert {"OLIVE YOUNG", "오리날닭"} <= {s[-1] for s in shops}
        assert buildings["개운사길 22-3"][1] == 3
        assert buildings["개운사길 30"][:2] == [11.8, 4]
        assert buildings["개운사길 32"][:2] == [13.6, 5]
        assert buildings["개운사길 34"][:2] == [11.8, 4]
        assert buildings["개운사길 36"][:2] == [13.9, 5]
        assert buildings["개운사길 31"][1] == 5
        assert buildings["개운사길 38"][:2] == [11.8, 4]
        assert buildings["고려대로26길 45-4"][:2] == [14, 4]
        assert buildings["고려대로24길 3-42"][:2] == [12.4, 4]
        assert buildings["개운사길 21-4"][:2] == [12.0, 4]
        assert buildings["개운사1길 29"][:2] == [5.0, 1]
        bakery_branch = next(road for road in data["roads"] if road[5] == "개운사길" and road[6][-2:] == [-599.3, 258.3])
        assert [-586.2, 258.6] in [bakery_branch[6][i:i+2] for i in range(0, len(bakery_branch[6]), 2)]
        assert buildings["개운사길 45"][:2] == [15.8, 5]
        assert buildings["개운사길 42-3"][:2] == [12.9, 4]
        for name, floor_count in (("안암로 71", 4), ("안암로 73", 3), ("안암로 73-3", 3), ("안암로 73-5", 4), ("안암로 73 뒤편", 2)):
            assert buildings[name][1] == floor_count, name
        for name, levels in (("고려대로26길 9", 5), ("고려대로26길 12", 4), ("고려대로26길 14", 7), ("고려대로26길 15", 5)):
            assert buildings[name][1] == levels, name
        for address, floors in (("고려대로 96", 2), ("고려대로26길 1", 1), ("고려대로26길 3", 2)):
            assert buildings[address][1] == floors, address
        assert buildings["고려대로 94"][:2] == [15.2, 5]
        assert buildings["고려대로 98"][:2] == [12.6, 4]
        laundry_path = next(road for road in data["roads"] if road[6][:2] == [-495.0, 398.8])
        assert laundry_path[:3] == [6, 1.2, 1]
        assert buildings["고려대로26길 5"][:2] == [3.5, 1]
        assert buildings["고려대로26길 7"][:2] == [3, 1]
        assert buildings["고려대로26길 8"][1] == 4
        assert buildings["고려대로24길 3-44"][:2] == [12.4, 4]
        assert buildings["개운사길 기숙사 언덕 맞은편"][1] == 4
        for station, count in (("안암", 4), ("고려대", 6)):
            assert {p[3]: p[6] for p in data["points"] if p[0] == 1 and p[3].startswith(station+"|")} == {
                f"{station}|{exit_number}": 6 for exit_number in range(1, count + 1)
            }

        graph = defaultdict(set)
        for _, _, _, layer, _, _, coords in data["roads"]:
            if layer:
                continue
            chain = list(zip(coords[::2], coords[1::2]))
            for a, b in zip(chain, chain[1:]):
                graph[a].add(b)
                graph[b].add(a)
        start = min(graph, key=lambda node: math.dist(node, data["spawn"][:2]))
        reachable = {start}
        frontier = [start]
        while frontier:
            for neighbor in graph[frontier.pop()]:
                if neighbor not in reachable:
                    reachable.add(neighbor)
                    frontier.append(neighbor)
        assert any(z > 900 and -610 < x < -470 for x, z in reachable), "안암오거리 남쪽 도로"
        for name, point in {
            "안암학사": (-508, -149.4),
            "화정체육관": (-833.0, -252.6),
            "참살이길 안암오거리": (-532.9, 780.6),
            "옆살이길": (-497.4, 405.3),
        }.items():
            assert min(math.dist(node, point) for node in reachable) < 3, name
    print(region, stats, f"{path.stat().st_size:,} bytes")
