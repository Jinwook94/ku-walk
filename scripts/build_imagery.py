"""Reproject a true-color Sentinel tile into each region's local texture extent."""
import argparse
import json
from pathlib import Path

import numpy as np
import rasterio
from PIL import Image
from rasterio.transform import from_bounds
from rasterio.vrt import WarpedVRT
from rasterio.enums import Resampling

PROJECT = Path(__file__).resolve().parents[1]
ROOT = PROJECT / "public" / "world"
REGIONS = tuple(json.loads((PROJECT / "src/regions.json").read_text()))
IMAGE = "S2B_52SCG_20261008_0_L2A"
SOURCE = f"https://sentinel-cogs.s3.us-west-2.amazonaws.com/sentinel-s2-l2a-cogs/52/S/CG/2026/10/{IMAGE}/TCI.tif"

parser = argparse.ArgumentParser()
parser.add_argument("regions", nargs="*", choices=REGIONS)
regions = parser.parse_args().regions or REGIONS

with rasterio.Env(GDAL_DISABLE_READDIR_ON_OPEN="EMPTY_DIR", GDAL_HTTP_MAX_RETRY="2"):
    with rasterio.open(SOURCE) as base:
        for region in regions:
            manifest = json.loads((ROOT / f"{region}.json").read_text())
            xmin, zmin, xmax, zmax = manifest["bounds"]
            w = round((xmax - xmin) / 10)
            h = round((zmax - zmin) / 10)
            transform = from_bounds(*manifest["bbox"], w, h)
            with WarpedVRT(base, crs="EPSG:4326", width=w, height=h, transform=transform, resampling=Resampling.bilinear) as view:
                raw = view.read((1, 2, 3))
            if not np.all(raw.max(axis=0) > 0):
                raise ValueError(f"{region} has imagery pixels outside the product coverage")
            Image.fromarray(raw.transpose(1, 2, 0)).save(ROOT / f"{region}.webp", quality=86)
            print(region, w, h, IMAGE)
