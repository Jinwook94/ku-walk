import type {Building} from './geo'
import {frontage,stopLocal} from './gaeunsa-stop-layout'

// The 2026 September panorama shows an enclosure instead of the old L-shaped block.
export const fence=frontage(-560.94,203.86,-1,.054)
// Down arm at the north side of 31. Coordinates in the hoarding frame.
export const creamArm={u:-1.71,d:1.34,span:3.27}
export const creamRear={u:-2.02,d:13.15,span:3.96}
// The north return stops at the brick house on 41-1. Only the narrow
// temporary screen continues along the main sidewalk.
export const worksEnd=29.4,screenDepth=.42
export const bollards=[5.62,10.92,16.22,21.52,26.82,32.12,37.42]
export function oldGaeunsaBlock(b:Building){
  const ring=b[5][0]
  return !b[4]&&ring.length===18&&ring[0]===-579.3&&ring[1]===200.1&&ring[4]===-561.4
}
export function worksBlocks(x:number,z:number,r:number){
  if(x< -580-r||x> -558+r||z<159-r||z>209+r)return false
  const [u,d]=stopLocal(fence,x,z)
  if(Math.abs(u-creamArm.u)<creamArm.span/2+r&&Math.abs(d-creamArm.d)<.11+r)return true
  if(Math.abs(u-creamRear.u)<creamRear.span/2+r&&d>=creamRear.d-r&&d<=16+r)return true
  return u>=-r&&u<=42+r&&d>=-.098-r&&d<=16+r&&(u<=worksEnd+r||d<=screenDepth+r)||
    Math.hypot(u-3.68,d+1.83)<r+.182||
    Math.hypot(u-2.82,d+1.89)<r+.115||
    bollards.some(t=>Math.hypot(u-t,d+1.88)<r+.073)
}
