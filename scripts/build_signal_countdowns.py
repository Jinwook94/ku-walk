"""Build local countdown locations from Seoul Open Data OA-23004 (2026-02-19)."""
import argparse
from collections import Counter
import json
from math import cos, radians
from pathlib import Path

from openpyxl import load_workbook
from pyproj import Transformer

ROOT = Path(__file__).resolve().parents[1]


def build(workbook):
    city = load_workbook(workbook, read_only=True, data_only=True)
    entries = Counter()
    for _, _, _, device, name, _, _, x, y, _, junction, mode in city.active.iter_rows(min_row=4, values_only=True):
        if device and isinstance(x, (int, float)) and isinstance(y, (int, float)) and mode == '통합형(적,녹)':
            entries[x, y, name.strip(), junction == '단일로'] += 1
    city.close()
    coordinates = Transformer.from_crs(5186, 4326, always_xy=True)
    sites = {}
    for region in json.loads((ROOT / 'src/regions.json').read_text()):
        world = json.loads((ROOT / 'public/world' / f'{region}.json').read_text())
        west, south, east, north = world['bbox']
        origin_x, origin_y = world['origin']
        metres_x = 111319.49 * cos(radians(origin_y))
        local = []
        for (x, y, name, standalone), count in entries.items():
            lon, lat = coordinates.transform(x, y)
            if west <= lon <= east and south <= lat <= north:
                local.append([round((lon-origin_x)*metres_x, 2), round((origin_y-lat)*110987, 2),
                              count, standalone, name])
        sites[region] = local
    return sites


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('workbook', type=Path)
    args = parser.parse_args()
    data = build(args.workbook)
    path = ROOT / 'src/assets/traffic/countdown-sites.json'
    path.write_text(json.dumps(data, ensure_ascii=False, indent=2) + '\n')
