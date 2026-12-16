"""Reduce Seoul's public street inventories to the coordinate data used by the game."""
import csv
from collections import defaultdict
from functools import lru_cache


@lru_cache(maxsize=2)
def source_rows(path, kind):
    if not path.is_file():
        return []
    from openpyxl import load_workbook
    workbook = load_workbook(path, read_only=True, data_only=True)
    result = []
    try:
        if kind == 4:
            for sheet in workbook:
                for _, _, species, _, _, lon, lat in sheet.iter_rows(min_row=4, max_col=7, values_only=True):
                    try:
                        result.append((float(lon), float(lat), str(species or "")))
                    except (TypeError, ValueError):
                        continue
        else:
            from pyproj import Transformer
            lonlat = Transformer.from_crs("EPSG:5186", "EPSG:4326", always_xy=True)
            for row in workbook.active.iter_rows(min_row=2, values_only=True):
                if isinstance(row[-2], (float, int)) and isinstance(row[-1], (float, int)):
                    result.append((*lonlat.transform(*row[-2:]), ""))
    finally:
        workbook.close()
    return result


def merge_surveys(cache, bbox, local, points):
    west, south, east, north = bbox
    counts = {}
    for kind, old_kind, filename, result_key, radius in (
        (4, 0, "seoul-street-trees.xlsx", "surveyTrees", 2.2),
        (5, 3, "seoul-intersections.xlsx", "surveyCrossings", 5.0),
    ):
        cell = lambda x, z: (int(x // radius), int(z // radius))
        near = defaultdict(list)
        surveyed = []
        for lon, lat, label in source_rows(cache / filename, kind):
            if not (west <= lon <= east and south <= lat <= north):
                continue
            x, z = (round(v, 1) for v in local(lon, lat))
            i, j = cell(x, z)
            if any((px-x)**2 + (pz-z)**2 < radius**2
                   for di in (-1, 0, 1) for dj in (-1, 0, 1)
                   for px, pz in near.get((i+di, j+dj), ())):
                continue
            near[i, j].append((x, z))
            surveyed.append([kind, x, z, label.strip()])
        retained = []
        for point in points:
            _, x, z, *_ = point
            i, j = cell(x, z)
            if point[0] != old_kind or not any((px-x)**2 + (pz-z)**2 < radius**2
                   for di in (-1, 0, 1) for dj in (-1, 0, 1)
                   for px, pz in near.get((i+di, j+dj), ())):
                retained.append(point)
        points = retained + surveyed
        counts[result_key] = len(surveyed)
    return points, counts


def align_naks_exit8_trees(points):
    """Place the entrance trees on the verge seen in the July 2026 panorama."""
    exit8 = next((point for point in points if point[0] == 1 and point[3] == "낙성대|8"), None)
    if not exit8:
        return
    x, z = exit8[1:3]
    for point in points:
        if point[0] != 4 or point[3] != "벚나무류":
            continue
        dx, dz = point[1] - x, point[2] - z
        across, along = .442*dx-.897*dz, .897*dx+.442*dz
        if not (-.75 < across < .75 and -9 < along < 6):
            continue
        if along < -5:
            along = -10.9
        elif along < 0:
            along = 9.5
        point[1] = round(x+.897*along-.442*2.66, 1)
        point[2] = round(z+.442*along+.897*2.66, 1)


def exit_canopies(path):
    if not path.is_file():
        return {}
    profiles = {"미설치": 0, "구형": 1, "표준형": 2, "신형": 3, "경량형": 2, "도시형": 2}
    try:
        report = path.read_text(encoding="utf-8-sig")
    except UnicodeDecodeError:
        report = path.read_text(encoding="cp949")
    rows = csv.DictReader(report.splitlines())
    return {
        (row["역명"].strip(), row["출입구 번호"].strip()): (
            float(row["출입구폭(m)"]), profiles[row["캐노피 종류"].strip()], int(row["호선"])
        )
        for row in rows
        if row["역명"].strip() in ("낙성대", "서울대입구", "사당", "안암", "고려대")
        and row["캐노피 종류"].strip() in profiles
    }
