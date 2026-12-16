import { campusLocal } from './ku-campus-layout'
import type { Geography } from './geo'
import { kkachiRoadbed, kkachiWestShrubWall } from './kkachigogae-layout'
import { schoolBridgeMedianShrub } from './sadang-school-bridge-layout'
import { sadangDownhillMedianPlant } from './sadang-school-north-street'

export function streetTreeVisible(geo:Geography,kind:number,x:number,z:number) {
  if ((kind!==0 && kind!==4) || !geo.walkable(x,z)) return false
  if(geo.data.id==='korea-university'){
    const [u,v]=campusLocal(x,z)
    // The renovated Central Plaza uses the saplings between the bench rows.
    if(v>=65 && v<=115.5 && Math.abs(u)>20 && Math.abs(u)<44)return false
    // Keep the terrace and the view across the upper lawn clear of generic trees.
    if(v>110 && v<198 && Math.abs(u)<24)return false
  }
  // The September 2026 Jegiro corner panorama shows an empty tree pit.
  if (geo.data.id==='korea-university' && kind===4 && x===-170.6 && z===289.1) return false
  if (geo.data.id!=='nakseongdae') return true
  // The survey inventory includes a trunk at the shelter's open west entrance.
  if (kind===4 && x===823.2 && z===119.2) return false
  return !kkachiRoadbed(x,z,.72) && !geo.kkachiSouthPavement(x,z)
}

export function naksStreetShrub(x:number,z:number,species:string) {
  const retainingWall=kkachiWestShrubWall(x,z,species)
  // The survey's roses across from Exit 7 form a low median hedge.
  const keTowerMedian=species==='무궁화' && x>=23 && x<=37 && z>=10 && z<=16
  const low=Boolean(retainingWall || keTowerMedian ||
    schoolBridgeMedianShrub(x,z,species) || sadangDownhillMedianPlant(x,z,species))
  return {low,retainingWall}
}
