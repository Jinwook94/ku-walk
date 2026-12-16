# /// script
# requires-python = ">=3.10"
# dependencies = ["numpy>=1.24", "shapely>=2"]
# ///
"""Broad-phase floor audit on the mounted KU scene. Requires numpy and shapely >= 2."""
import csv
import json
import sys
from pathlib import Path

import numpy as np
import shapely as geom

root = Path(sys.argv[1])
groups = json.loads((root / "index.json").read_text())["groups"]
# Three world-space vertices, material kind, style, RGB, mesh group, terrain lift.
data = np.fromfile(root / "faces.bin", np.float32).reshape(-1, 16)
tri = data[:, :9].reshape(-1, 3, 3).astype(float)
norm = np.cross(tri[:, 1] - tri[:, 0], tri[:, 2] - tri[:, 0])
norm /= norm[:, 1:2]
plane = (norm * tri[:, 0]).sum(axis=1)
polys = geom.polygons(tri[:, :, [0, 2]])
tree = geom.STRtree(polys)
finish = np.unique(data[:, 9:14], axis=0, return_inverse=True)[1].ravel()


def height(ids, xy):
    return plane[ids] - norm[ids, 0] * xy[:, 0] - norm[ids, 2] * xy[:, 1]


def overlaps(start, size):
    i, j = tree.query(polys[start:start + size])
    i += start
    mask = (i < j) & (finish[i] != finish[j])
    i, j = i[mask], j[mask]
    mask = (abs(norm[i] - norm[j]).max(axis=1) < .01) & (
        abs((tri[i, 0] * norm[j]).sum(axis=1) - plane[j]) < .012)
    i, j = i[mask], j[mask]
    shared = geom.intersection(polys[i], polys[j])
    areas = geom.area(shared)
    mask = areas > .0005
    if not mask.any():
        return
    i, j, shared = i[mask], j[mask], shared[mask]
    # Plane separation is affine. Test every overlap vertex, not just the centre.
    xy, owner = geom.get_coordinates(shared, return_index=True)
    gap = np.zeros(len(i))
    np.maximum.at(gap, owner, abs(height(i[owner], xy) - height(j[owner], xy)))
    centres = geom.get_coordinates(geom.centroid(shared))
    y = height(i, centres)
    for k in np.flatnonzero(gap <= .00305):
        x, z = centres[k]
        yield i[k], j[k], shared[k].area, gap[k], x, y[k], z


rows = np.asarray([row for start in range(0, len(polys), 12000)
                   for row in overlaps(start, 12000)], dtype=float).reshape(-1, 7)
# Keep hidden and upper-floor pairs in the CSV. Centroid clearance only sets
# review priority, it cannot prove visibility or rule out a basement or a roof.
centres = rows[:, [4, 6]]
owner, cover = tree.query(geom.points(centres), predicate="within")
above = height(cover, centres[owner]) - rows[owner, 5]
blocked = np.zeros(len(rows), dtype=bool)
blocked[owner[(above > .0032) & (above < 1.75)]] = True
indices = rows[:, :2].astype(int)
near = abs(data[indices, 15]).min(axis=1) <= 2
priority = ~blocked & near & (rows[:, 2] > .005) & (rows[:, 3] <= .00003)
order = np.lexsort((-rows[:, 2], ~priority))
(root / "priority.json").write_text(json.dumps(rows[order[priority[order]], 4:7].tolist()))
with (root / "overlaps.csv").open("w", newline="", encoding="utf-8-sig") as output:
    writer = csv.writer(output)
    writer.writerow(["priority", "covered_at_center", "ground_band", "pair_m2", "max_gap_mm",
                     "x", "y", "z", "mesh_a", "mesh_b", "kind_a", "kind_b", "triangle_a", "triangle_b"])
    for k in order:
        a, b = indices[k]
        area, gap, x, y, z = rows[k, 2:]
        names = [groups[int(data[t, 14])][0] for t in (a, b)]
        writer.writerow([int(priority[k]), int(blocked[k]), int(near[k]), round(area, 6),
                         round(gap * 1000, 5), round(x, 6), round(y, 6), round(z, 6),
                         *names, int(data[a, 9]), int(data[b, 9]), a, b])
print(f"{len(rows)} candidate pairs, {priority.sum()} near-ground priority pairs, "
      f"{rows[priority, 2].sum():.3f} m² summed pair area. See {root / 'overlaps.csv'}")
