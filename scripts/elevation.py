"""Interpolate Seoul's released ground contours and spot heights in their native CRS."""
from functools import lru_cache
from io import BytesIO
from math import ceil, hypot
from pathlib import Path
from zipfile import ZipFile

import numpy as np
import shapefile
from pyproj import CRS, Transformer
from scipy.interpolate import LinearNDInterpolator
from scipy.spatial import cKDTree


@lru_cache(maxsize=1)
def load_survey(path):
    with ZipFile(path) as archive:
        entries = []
        for filename in sorted(n for n in archive.namelist() if n.endswith(".shp")):
            prefix = filename[:-4]
            crs = CRS.from_wkt(archive.read(prefix + ".prj").decode())
            reader = shapefile.Reader(
                shp=BytesIO(archive.read(filename)),
                shx=BytesIO(archive.read(prefix + ".shx")),
                dbf=BytesIO(archive.read(prefix + ".dbf")),
                encoding="cp949",
            )
            entries.append((reader, crs))
        return entries


def survey_grid(archive: Path, locations: list[tuple[float, float]], fallback):
    samples = {}
    crs = None
    query = None
    for reader, current_crs in load_survey(archive):
        if crs is None:
            crs = current_crs
            project = Transformer.from_crs("EPSG:4326", crs, always_xy=True)
            lon, lat = np.asarray(locations).T
            query = np.column_stack(project.transform(lon, lat))
            x0, y0 = query.min(axis=0) - 520
            x1, y1 = query.max(axis=0) + 520
        elif crs != current_crs:
            raise ValueError("Survey layers use different coordinate systems")

        def store(x, y, elevation):
            if x0 <= x <= x1 and y0 <= y <= y1:
                samples[round(x, 2), round(y, 2)] = elevation

        for feature in reader.iterShapeRecords(fields=["HEIGHT"], bbox=(x0, y0, x1, y1)):
            points = feature.shape.points
            h = feature.record[0]
            if h is None or not -5 < h < 950 or not points:
                continue
            if len(points) == 1:
                store(*points[0], h)
                continue
            parts = list(feature.shape.parts) + [len(points)]
            for start, end in zip(parts, parts[1:]):
                for (ax, ay), (bx, by) in zip(points[start:end - 1], points[start + 1:end]):
                    count = max(1, ceil(hypot(bx - ax, by - ay) / 7))
                    for step in range(count):
                        t = step / count
                        store(ax + t * (bx - ax), ay + t * (by - ay), h)
                store(*points[end - 1], h)
    if query is None or len(samples) < 20:
        raise ValueError("No usable Seoul ground survey was found")
    points = np.asarray(list(samples))
    heights = np.asarray(list(samples.values()))
    result = LinearNDInterpolator(points, heights)(query)
    missing = np.flatnonzero(~np.isfinite(result))
    if len(missing):
        tree = cKDTree(points)
        distances, ids = tree.query(query[missing], k=5)
        for row, target in enumerate(missing):
            distance = distances[row]
            if distance[0] > 250:
                result[target] = fallback(*locations[target])
            else:
                weights = 1 / np.maximum(1, distance) ** 2
                result[target] = np.average(heights[ids[row]], weights=weights)
    return result, len(samples), len(missing)
