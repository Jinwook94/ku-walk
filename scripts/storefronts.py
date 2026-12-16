"""Match reported ground-floor tenants to unobstructed pedestrian frontages."""
import math
from collections import defaultdict

from shapely.geometry import LineString, Point
from shapely.geometry.polygon import orient
from shapely.ops import nearest_points
from shapely.strtree import STRtree

from building_addresses import store_rows


def matching_front(poly, street, roads, buildings):
    candidates = []
    ring = list(orient(poly).exterior.coords)
    for (ax, az), (bx, bz) in zip(ring, ring[1:]):
        length = math.hypot(bx-ax, bz-az)
        if length < 4.2:
            continue
        nx, nz = (bz-az)/length, (ax-bx)/length
        mid = Point((ax+bx)*.5,(az+bz)*.5)
        for i in roads[0].query(mid,predicate="dwithin",distance=39):
            centerline, name, width = roads[1][i]
            target = nearest_points(mid,centerline)[1]
            gap = mid.distance(target)
            if gap <= width*.36 or gap-width*.5 > 22:
                continue
            facing = ((target.x-mid.x)*nx+(target.y-mid.y)*nz)/gap
            same_street = name == street
            if facing < .68 or (not same_street and (name or gap-width*.5 > 10)):
                continue
            midpoint = Point(mid.x+nx*.55,mid.y+nz*.55)
            corridor = LineString([midpoint,target])
            if any(corridor.intersection(buildings.geometries[j]).length > 1.0
                   for j in buildings.query(corridor,predicate="intersects")
                   if not buildings.geometries[j].equals(poly)):
                continue
            score = gap-width*.5+(1-facing)*6-min(length,18)*.17-(9 if same_street else 0)
            candidates.append((score,ax,az,bx,bz,length))
    return min(candidates,default=None)


def build_storefronts(path, bounds, local, pending, rendered, inferred, road_rows):
    west,south,east,north = bounds
    footprints = STRtree([entry[0] for entry in pending])
    shops = defaultdict(set)
    for key,lon,lat,name,tone in store_rows(path):
        if not name or not (west <= lon <= east and south <= lat <= north):
            continue
        point = Point(*local(lon,lat))
        matches = footprints.query(point,predicate="within")
        if len(matches) != 1:
            continue
        i = int(matches[0])
        building = rendered[i]
        if inferred.get(i) != key or building[6] or building[0] < 3.7:
            continue
        if pending[i][1].get("building:part") not in (None,"no") or pending[i][1].get("frontage:modeled"):
            continue
        shops[i].add((tone,name))
    road_lines = [(LineString(zip(road[6][::2],road[6][1::2])),road[5].replace(" ",""),road[1])
                  for road in road_rows if road[0] in range(1,6) and not road[3]]
    roads = (STRtree([geometry for geometry,_,_ in road_lines]),road_lines)
    streetfronts = []
    for i, businesses in sorted(shops.items()):
        poly = footprints.geometries[i]
        front = matching_front(poly,inferred[i][1],roads,footprints)
        if front is None:
            continue
        _,ax,az,bx,bz,length = front
        nx,nz = (bz-az)/length,(ax-bx)/length
        count = min(3,len(businesses),max(1,int((length-1.1)/6.4)))
        selection = []
        ordered = sorted(businesses,key=lambda x:(x[0] in (0,4),len(x[1]),x[1]))
        for tone,name in ordered:
            if not any(name.startswith(old) or old.startswith(name) for _,old in selection):
                selection.append((tone,name))
            if len(selection) == count:
                break
        width = min(7.6,(length-1.05)/len(selection))
        for bay,(tone,name) in enumerate(selection):
            along = .5+(bay-(len(selection)-1)*.5)*width/length
            x,z = ax+(bx-ax)*along,az+(bz-az)*along
            streetfronts.append([round(x,2),round(z,2),round(nx,5),round(nz,5),round(width,2),
                                 round(min(4.45,max(3.0,rendered[i][0]/rendered[i][1])),2),tone,name])
    return streetfronts
