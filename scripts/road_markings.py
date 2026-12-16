"""Place the archived Seoul road paintings against the current drivable network."""
from io import BytesIO
from math import ceil, cos, hypot, radians, sin
import re
from statistics import median
from zipfile import ZipFile

import shapefile
from pyproj import Transformer
from shapely import make_valid
from shapely.affinity import translate
from shapely.geometry import LineString, Point, Polygon, box, shape
from shapely.ops import transform, unary_union
from shapely.prepared import prep
from shapely.strtree import STRtree

TO_GRID = Transformer.from_crs(4326, 5186, always_xy=True)
TO_LONLAT = Transformer.from_crs(5186, 4326, always_xy=True)
NAKSEONGDAE_STOP_BOX = "11-0000350414"
NAKSEONGDAE_SIGNAL = "03-0000046956"
NAKSEONGDAE_STOP_LINE = "11-0000282894"
NAKSEONGDAE_244_CROSSING = "06-0000044503"
NAKSEONGDAE_SOLBAT_CROSSING = "06-0000004110"


def shapes(reader, bbox, local, clip, *, verified_surface_mounts=()):
    def to_local(x, y):
        return local(*TO_LONLAT.transform(x, y))

    west, south, east, north = bbox
    corners = [TO_GRID.transform(lon, lat) for lon in (west, east) for lat in (south, north)]
    xs, ys = zip(*corners)
    bounds = (min(xs), min(ys), max(xs), max(ys))
    for feature in reader.iterShapeRecords(bbox=bounds):
        props = feature.record.as_dict()
        surface = props["EVE_CDE"] in (1, "001")
        if props["EVE_CDE"] is None and props.get("MGRNU") in verified_surface_mounts:
            surface = props.get("STAT_CDE") in (1, "001")
        if not surface or props["VIEW_CDE"] not in (2, "002") or not feature.shape.points:
            continue
        geometry = transform(to_local, shape(feature.shape.__geo_interface__))
        geometry = make_valid(geometry).intersection(clip)
        if not geometry.is_empty:
            yield geometry, props


def parts(geometry, kind, minimum):
    if geometry.geom_type == kind:
        if (geometry.length if kind == "LineString" else geometry.area) >= minimum:
            yield geometry
    elif hasattr(geometry, "geoms"):
        for child in geometry.geoms:
            yield from parts(child, kind, minimum)


def encode(coords):
    return [round(value, 2) for pair in coords for value in pair]


def vector(line, t, radius=2):
    a, b = line.interpolate(max(0, t-radius)), line.interpolate(min(line.length, t+radius))
    dx, dz = b.x-a.x, b.y-a.y
    length = hypot(dx, dz)
    return (dx/length, dz/length) if length else (0, 0)


# A058_L class and subclass codes. Patterns are solid, dashed, double solid,
# double dashed, then the two orders of solid/dashed double lines.
def paint_style(kind, style):
    if kind == 1:
        return (1, {1:0, 2:1, 3:2, 4:4, 5:5}.get(style, 0))
    if kind == 2:
        return (1, 3 if style == 2 else 2)
    if kind in (5, 13, 17, 18):
        return (2, {1:0, 2:1, 3:2, 4:3}.get(style, 0))
    if kind == 4:
        return (3, 0)
    if kind == 8:
        return (0, {1:0, 2:4, 3:5}.get(style, 0))
    if kind in (9, 10, 16):
        return (1 if kind != 16 or style == 1 else 0, 1 if kind == 9 else 0)
    return (0, int(kind in (3, 11, 12) or (kind == 6 and style == 2)))


def close_parallel(tree, line, distance, radius):
    center = line.interpolate(distance)
    dx, dz = vector(line, distance)
    for i in tree.query(center, predicate="dwithin", distance=radius):
        candidate = tree.geometries[i]
        along = candidate.project(center)
        cx, cz = vector(candidate, along)
        if abs(dx*cx+dz*cz) >= .84:
            yield center, (dx, dz), candidate.interpolate(along)


def surveyed_edges(network, survey, explicit):
    edges = STRtree([line for line, kind, _ in survey if kind == 7 and line.length >= 5])
    result = {}
    for index, road, line in network:
        if index in explicit or road[0] > 4 or line.length < 16:
            continue
        width = road[1]
        previous = width*.5
        negatives, positives = [], []
        for f in (.18, .34, .50, .66, .82):
            sides = []
            for center, (dx, dz), point in close_parallel(edges, line, f*line.length, width*.5+3.2):
                x, z = point.x-center.x, point.y-center.y
                side = dx*z-dz*x
                if abs(dx*x+dz*z) < 1.6 and abs(side) >= max(1.3, width*.24):
                    sides.append(side)
            near_left = min((-side for side in sides if side < 0), default=0)
            near_right = min((side for side in sides if side > 0), default=0)
            if near_left:
                negatives.append(near_left)
            if near_right:
                positives.append(near_right)
        distances = []
        for offsets in (negatives,positives):
            evidence = len(offsets) >= 4 and max(offsets)-min(offsets) < 1.05
            value = median(offsets)+.19 if evidence else previous
            distances.append(value if abs(value-previous) < min(2.8,width*.30) else previous)
        left, right = distances
        if max(abs(left-previous),abs(right-previous)) < .37 or not 3.2 <= left+right <= 36:
            continue
        result[index] = [round(-left,2),round(right,2)]
    return result


def painted_ranges(network, survey):
    # Longitudinal paint is evidence for replacing synthesized markings; stop
    # bars and turn guides alone are too sparse to establish corridor coverage.
    longitudinal = STRtree([line for line, kind, _ in survey
                             if kind in (1, 2, 5, 6, 8, 17) and line.length >= 4])
    by_road = []
    for index, road, line in network:
        if road[0] > 3 or road[2] < 2 or line.length < 4:
            continue
        steps = ceil(line.length/7)
        spacing = line.length/steps
        ranges = []
        run_start = None
        for step in range(steps):
            d = (step+.5)*spacing
            supported = any(close_parallel(longitudinal,line,d,road[1]*.52+.6))
            if supported and run_start is None:
                run_start = step
            if run_start is not None and (not supported or step == steps-1):
                end = spacing*(step+(1 if supported else 0))
                start = spacing*run_start
                if end-start >= min(9,line.length*.80):
                    ranges.extend((round(start, 2), round(end, 2)))
                run_start = None
        if ranges:
            by_road.append([index, ranges])
    return by_road


def solbat_crossing_pavement(polygon, network):
    """End the Exit 5 zebra at the curbs of the two-lane Solbat-ro."""
    center = polygon.centroid
    candidates = [(road[1], line) for _, road, line in network
                  if road[5] == "솔밭로" and road[0] == 3]
    width, line = min(candidates, key=lambda entry: entry[1].distance(center))
    return polygon.intersection(line.buffer(width * .5 - .08, cap_style="flat", join_style="mitre"))


def crossing_axes(poly, roads):
    # The four edges of the surveyed outline set the stripe angle. On nearly
    # square crossings, choose the axis across the intersecting carriageway.
    corners = list(poly.minimum_rotated_rectangle.exterior.coords)
    axes = [(b[0]-a[0], b[1]-a[1]) for a, b in zip(corners, corners[1:3])]
    axes.sort(key=lambda axis: hypot(*axis), reverse=True)
    axis = axes[0]
    if hypot(*axis) < 1.5*hypot(*axes[1]) and len(roads.geometries):
        center = poly.centroid
        line = roads.geometries[roads.nearest(center)]
        dx, dz = vector(line,line.project(center))
        axis = min(axes,key=lambda a:abs(dx*a[0]+dz*a[1])/hypot(*a))
    length = hypot(*axis)
    return [round(v/length,5) for v in axis]


def attachment_layer(archive, prefix):
    inner = next(n for n in archive.namelist() if n.startswith(prefix) and n.endswith(".zip"))
    with ZipFile(BytesIO(archive.read(inner))) as layer:
        stem = next(n.removesuffix(".shp") for n in layer.namelist() if n.endswith(".shp"))
        streams = {ext:BytesIO(layer.read(f"{stem}.{ext}")) for ext in ("shp","shx","dbf")}
    return shapefile.Reader(**streams, encoding="euc_kr", encodingErrors="replace")


def signals_at_crossings(archive,bbox,local,clip,points):
    active = [(i, Point(x,z),kind) for i,(kind,x,z,*_) in enumerate(points) if kind in (2,3,5)]
    anchors = STRtree([p for _,p,_ in active])
    poles = []
    with attachment_layer(archive,"A057") as reader:
        for point, fields in shapes(reader,bbox,local,clip):
            head = fields["SNLP_KND_C"]
            mount = fields["A057_KND_C"]
            ganggamchan = fields.get("MGRNU") == NAKSEONGDAE_SIGNAL
            if head not in (2,3,4,5,6,7,9,10,21) or mount not in (1,2,3,4,5):
                continue
            near = anchors.query(point,predicate="dwithin",distance=12)
            if not len(near) and not ganggamchan:
                continue
            x,z = point.x,point.y
            arm_x,arm_z = 0,0
            # In the public export the second endpoint of the mount line is
            # stored in two DBF fields after the first XY pair.
            endpoint_x = fields.get("field_33")
            endpoint_z = re.match(r"^-?\d+(?:\.\d+)?",fields.get("field_34") or "")
            if mount in (1,3,5) and endpoint_x and endpoint_z:
                end_x,end_z = local(*TO_LONLAT.transform(endpoint_x,float(endpoint_z[0])))
                if .9 <= hypot(end_x-x,end_z-z) <= 15:
                    arm_x,arm_z = end_x-x,end_z-z
            if not arm_x and not arm_z and head != 7 and len(near):
                i = min(near,key=lambda index:point.distance(anchors.geometries[index]))
                cross = anchors.geometries[i]
                if point.distance(cross) > .7:
                    arm_x,arm_z = (cross.x-x)/point.distance(cross)*.45,(cross.y-z)/point.distance(cross)*.45
            pole = [round(x,2),round(z,2),round(arm_x,2),round(arm_z,2),head]
            if ganggamchan and hypot(arm_x,arm_z) >= .9:
                pole.append("ganggamchan")
            poles.append(pole)
    unique = []
    for pole in sorted(set(map(tuple,poles)), key=lambda p:(len(p) == 5, p[4] == 7, -hypot(*p[2:4]),p[0],p[1])):
        if not any(hypot(pole[0]-other[0],pole[1]-other[1])<.85 for other in unique):
            unique.append(pole)
    pole_index = STRtree([Point(x,z) for x,z,*_ in unique])
    return unique,[i for i, point, kind in active if kind == 2
                   and len(pole_index.query(point,predicate="dwithin",distance=12))]


def traffic_arrows(path,bbox,local,clip,network,pavement):
    with ZipFile(path) as arc:
        streams = {ext:BytesIO(arc.read(next(n for n in arc.namelist() if n.endswith(f".{ext}"))))
                   for ext in ("shp","shx","dbf")}
    road_lines = STRtree([line for _,_,line in network])
    on_pavement = prep(pavement)
    arrows = []
    with shapefile.Reader(**streams,encoding="euc_kr",encodingErrors="replace") as reader:
        for point, fields in shapes(reader,bbox,local,clip):
            kind = int(fields["A055_KND_C"] or 0)
            size = fields["LENX"]
            azimuth = fields["DRN"]
            if kind not in (5,6,7,8,9,10,11,13,14,15,20) or size is None or not 2 <= size <= 12:
                continue
            if azimuth is None or not 0 <= azimuth <= 360 or not on_pavement.covers(point):
                continue
            road = road_lines.geometries[road_lines.nearest(point)]
            dx,dz = vector(road,road.project(point))
            # DRN is measured counterclockwise from grid east. Straight arrows
            # on mapped one-way streets establish this heading convention.
            ux,uz = cos(radians(azimuth)), -sin(radians(azimuth))
            if abs(dx*ux+dz*uz) >= .82:
                arrows.append([round(point.x,2),round(point.y,2),round(ux,5),round(uz,5),size,kind])
    return arrows


def build_markings(cache, bbox, local, bounds, roads, explicit_widths, points):
    lane_file = cache / "road-survey" / "lanes-shape.zip"
    crossing_file = cache / "road-survey" / "crossings-shape.zip"
    arrow_file = cache / "road-survey" / "arrows-shape.zip"
    stats = {"mappedMarkings":0, "mappedCrossings":0, "markingWidths":0, "mappedSignals":0, "mappedArrows":0}
    markings = {"lines":[], "crossings":[], "replacedPoints":[], "paintedRanges":[], "roadEdges":[],
                "signals":[], "replacedSignals":[], "arrows":[]}
    if not any(path.is_file() for path in (lane_file,crossing_file,arrow_file)):
        return markings, stats
    clip = box(*bounds)
    network = [(i, road, LineString(zip(road[6][::2], road[6][1::2])))
               for i, road in enumerate(roads) if road[0] <= 5 and not road[3]]
    centerlines = STRtree([line for _, _, line in network])
    pavement = None
    if lane_file.is_file():
        raw = []
        confirmed_stop_line = []
        stop_box = None
        with ZipFile(lane_file) as archive:
            streams = {ext: BytesIO(archive.read(f"A058_L.{ext}")) for ext in ("shp", "shx", "dbf")}
        with shapefile.Reader(**streams, encodingErrors="replace") as reader:
            for geometry, fields in shapes(reader,bbox,local,clip):
                kind, pattern = int(fields["A058_KND_C"] or 0), int(fields["A058_KND2_"] or 0)
                # The outline on this block is also visible in the July 2026
                # panorama. Preserve all four sides outside the centerline buffer.
                if kind == 14 and fields.get("MGRNU") == NAKSEONGDAE_STOP_BOX:
                    outline = geometry.simplify(.18)
                    if outline.geom_type == "LineString" and outline.is_ring and len(outline.coords) == 5:
                        # Recent satellite imagery puts the box about nine metres
                        # west of the 2021 archive. Its shape still matches.
                        shifted = translate(outline,xoff=-8.05,yoff=-4.04)
                        stop_box = Polygon(shifted.coords)
                        markings["stopBoxes"] = [encode(list(shifted.coords)[:-1])]
                        stats["mappedStopBoxes"] = 1
                        continue
                if kind == 4 and fields.get("MGRNU") == NAKSEONGDAE_STOP_LINE:
                    shifted = translate(geometry,xoff=-8.05,yoff=-4.04)
                    # Trim the archived stop line at the current curb.
                    shoulder = Polygon([(.8935*u-.4491*v,.4491*u+.8935*v)
                                        for u,v in [(-40,-14.29),(0,-14.29),(0,0),(-40,0)]])
                    confirmed_stop_line.extend((part,kind,pattern)
                                               for part in parts(shifted.intersection(shoulder),"LineString",.9))
                    continue
                if 1 <= kind <= 18:
                    raw.extend((part,kind,pattern) for part in parts(geometry,"LineString",.6))
        edges = surveyed_edges(network,raw,explicit_widths)
        stats["markingWidths"] = len(edges)
        markings["roadEdges"] = [[index,*pair] for index,pair in edges.items()]
        roadway = []
        for i, road, line in network:
            if i in edges:
                lo, hi = edges[i]
                roadway.extend((line.buffer(lo-.44,single_sided=True),line.buffer(hi+.44,single_sided=True)))
                road[1] = round(hi-lo,2)
            else:
                roadway.append(line.buffer(road[1]*.5+.44,cap_style="flat"))
        pavement = unary_union(roadway)
        visible = [(subline.simplify(.12),kind,pattern) for line,kind,pattern in raw
                   for subline in parts(line.intersection(pavement),"LineString",.9)]
        markings["paintedRanges"] = painted_ranges(network,visible)
        if stop_box is not None:
            visible = [(fragment,kind,pattern) for line,kind,pattern in visible
                       for fragment in (parts(line.difference(stop_box),"LineString",.9)
                                        if kind != 4 and line.intersects(stop_box) else (line,))]
        visible.extend(confirmed_stop_line)
        markings["lines"] = [[*paint_style(kind, pattern), encode(line.coords)] for line,kind,pattern in visible]
        stats["mappedMarkings"] = len(markings["lines"])
    if arrow_file.is_file() and network:
        if pavement is None:
            pavement = unary_union([line.buffer(road[1]*.5,cap_style="flat") for _,road,line in network])
        markings["arrows"] = traffic_arrows(arrow_file,bbox,local,clip,network,pavement)
        stats["mappedArrows"] = len(markings["arrows"])
    if crossing_file.is_file():
        with ZipFile(crossing_file) as archive:
            with attachment_layer(archive,"A004") as reader:
                records = [(poly, row.get("MGRNU")) for geometry, row in shapes(reader,bbox,local,clip)
                           for poly in parts(geometry, "Polygon", 4)]
                outlines = [poly for poly, _ in records]
            markings["signals"],markings["replacedSignals"] = signals_at_crossings(archive,bbox,local,clip,points)
            stats["mappedSignals"] = len(markings["signals"])
        index = STRtree(outlines)
        accepted = set()
        # Use recent OSM/city crossings to guard against out-of-date paint.
        for i, (kind, x, z, *_) in enumerate(points):
            if kind not in (3, 5):
                continue
            p = Point(x,z)
            candidates = index.query(p, predicate="dwithin", distance=2.75)
            if not len(candidates):
                continue
            best = int(min(candidates,key=lambda j: (
                outlines[j].distance(p), outlines[j].centroid.distance(p))))
            polygon = outlines[best]
            if not any(polygon.buffer(1.2).intersects(centerlines.geometries[j])
                       for j in centerlines.query(polygon.buffer(1.2))):
                continue
            accepted.add(best)
            markings["replacedPoints"].append(i)
        for i in sorted(accepted):
            polygon = outlines[i].simplify(.12, preserve_topology=True)
            axis = crossing_axes(polygon,centerlines)
            if records[i][1] == NAKSEONGDAE_SOLBAT_CROSSING:
                polygon = solbat_crossing_pavement(polygon, network)
            rings = [encode(list(ring.coords)[:-1]) for ring in (polygon.exterior,*polygon.interiors)]
            crossing = [*axis,rings]
            if records[i][1] == NAKSEONGDAE_244_CROSSING:
                # July 2026 roadview shows two rows sharing the surveyed footprint.
                crossing.append(.63)
            markings["crossings"].append(crossing)
        stats["mappedCrossings"] = len(markings["crossings"])
    return markings, stats
