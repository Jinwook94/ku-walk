"""Pack Poly Haven asphalt channels and bake ground occlusion from the world data."""

import argparse
import json
from pathlib import Path

import numpy as np
import shapefile
from PIL import Image
from pyproj import CRS, Transformer
from rasterio.features import rasterize
from rasterio.transform import Affine
from scipy.ndimage import distance_transform_edt
from shapely import transform as transform_geometry
from shapely.geometry import shape

ROOT = Path(__file__).resolve().parents[1]
# The alpha channel is a ground-type blend value. 255 keeps the original terrain.
GROUND_COVER = {
    "상업 및 업무지 비오톱": 78,
    "공업지 및 도시기반시설지": 89,
    "교통시설 비오톱": 91,
    "주거지 비오톱": 116,
    "유휴지 비오톱": 127,
    "경작지 비오톱": 152,
    "조경녹지 비오톱": 183,
    "산림지 비오톱": 214,
}


def pack_asphalt(normal_path, roughness_path):
    size = (512, 512)
    with Image.open(normal_path) as image:
        normal = image.convert("RGB").resize(size, Image.Resampling.LANCZOS)
    with Image.open(roughness_path) as image:
        roughness = image.convert("L").resize(size, Image.Resampling.LANCZOS)
    red, green, _ = normal.split()
    Image.merge("RGB", (red, green, roughness)).save(
        ROOT / "public/materials/asphalt_surface.webp", quality=94, method=6
    )


def polygon(rings):
    coordinates = []
    for ring in rings:
        points = list(zip(ring[::2], ring[1::2]))
        if len(points) < 3:
            continue
        if points[0] != points[-1]:
            points.append(points[0])
        coordinates.append(points)
    return {"type": "Polygon", "coordinates": coordinates}


def ground_cover(source, data, image_shape, transform):
    crs = CRS.from_wkt(source.with_suffix(".prj").read_text(encoding="utf-8-sig"))
    from_wgs84 = Transformer.from_crs("EPSG:4326", crs, always_xy=True)
    to_wgs84 = Transformer.from_crs(crs, "EPSG:4326", always_xy=True)
    west, south, east, north = data["bbox"]
    xmin, zmin, xmax, zmax = data["bounds"]
    dx, dz = (xmax - xmin) / (east - west), (zmax - zmin) / (north - south)

    def to_scene(x, y, *_):
        lon, lat = to_wgs84.transform(x, y)
        return xmin + (np.asarray(lon) - west) * dx, zmin + (north - np.asarray(lat)) * dz

    features = []
    search = from_wgs84.transform_bounds(west, south, east, north)
    with shapefile.Reader(str(source), encoding="cp949") as survey:
        for item in survey.iterShapeRecords(fields=["유형범례"], bbox=search):
            cover = GROUND_COVER.get(item.record["유형범례"])
            if cover is not None:
                boundary = transform_geometry(shape(item.shape.__geo_interface__), to_scene, interleaved=False)
                features.append((boundary, cover))
    if not features:
        raise ValueError(f"No surveyed ground in {data['id']}")
    mask = rasterize(features, out_shape=image_shape, transform=transform, fill=255, dtype="uint8")
    coverage = np.count_nonzero(mask != 255) / mask.size
    print(f"{data['id']} ground survey: {len(features)} polygons, {coverage:.1%} of the region")
    return mask


def bake_contact(world_path, biotope=None, output_directory=None):
    data = json.loads(world_path.read_text())
    xmin, zmin, xmax, zmax = data["bounds"]
    width = min(1600, int(np.ceil((xmax - xmin) / 2.45)))
    height = min(1600, int(np.ceil((zmax - zmin) / 2.45)))
    dx, dz = (xmax - xmin) / width, (zmax - zmin) / height
    shape = (height, width)
    transform = Affine(dx, 0, xmin, 0, dz, zmin)
    grounded = [
        (polygon(row[5]), 2 if row[0] >= 21 else 1)
        for row in data["buildings"]
        if row[0] >= 2.4 and (len(row) < 7 or row[6] < 1.6)
    ]
    grounded.sort(key=lambda item: item[1])
    building_mask = rasterize(grounded, out_shape=shape, transform=transform, dtype="uint8")
    building_distance = distance_transform_edt(building_mask == 0, sampling=(dz, dx))
    tall_distance = distance_transform_edt(building_mask < 2, sampling=(dz, dx))
    contact = .58 * np.exp(-(building_distance / 4.2) ** 1.26)
    contact += .22 * np.exp(-(tall_distance / 12.0) ** 1.2)

    tree_mask = np.zeros(shape, dtype=bool)
    for kind, x, z, *_ in data["points"]:
        if kind in (0, 4) and xmin <= x < xmax and zmin <= z < zmax:
            tree_mask[int((z-zmin)/dz), int((x-xmin)/dx)] = True
    tree_distance = distance_transform_edt(~tree_mask, sampling=(dz, dx))
    canopy = .24 * np.exp(-(tree_distance / 4.4) ** 2)

    columns, rows, values = data["terrain"]
    heights = np.asarray(values, dtype=np.float32).reshape(rows, columns) * .1
    xx = (np.arange(width) + .5) * (columns - 1) / width
    zz = (np.arange(height) + .5) * (rows - 1) / height
    col, row = xx.astype(int)[None, :], zz.astype(int)[:, None]
    u, v = xx - col, zz[:, None] - row
    a, b = heights[row, col], heights[row, col+1]
    c, d = heights[row+1, col], heights[row+1, col+1]
    elevation = np.where(u+v <= 1, a+(b-a)*u+(c-a)*v, d+(c-d)*(1-u)+(b-d)*(1-v))
    pixels = np.empty((*shape, 3), dtype=np.uint8)
    pixels[:, :, 0] = np.round(contact * 51) * 5
    pixels[:, :, 1] = np.round(canopy * 51) * 5
    # Terrain occupies the third channel. Decode using the same one-metre step.
    pixels[:, :, 2] = np.round(np.clip(elevation + 5, 0, 255))
    if biotope:
        pixels = np.dstack((pixels, ground_cover(biotope, data, shape, transform)))
    output = (output_directory or world_path.parent) / f"{world_path.stem}-contact.webp"
    Image.fromarray(pixels).save(output, lossless=True, method=6, exact=True)
    print(f"{output.name} {width}×{height} — {output.stat().st_size:,} bytes")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--asphalt", nargs=2, metavar=("NORMAL", "ROUGHNESS"), type=Path)
    parser.add_argument("--biotope", type=Path, help="Seoul's 2025 biotope type SHP")
    parser.add_argument("--out-dir", type=Path)
    arguments = parser.parse_args()
    if arguments.asphalt:
        pack_asphalt(*arguments.asphalt)
    if arguments.out_dir:
        arguments.out_dir.mkdir(parents=True, exist_ok=True)
    for world in sorted((ROOT / "public/world").glob("*.json")):
        bake_contact(world, arguments.biotope, arguments.out_dir)
