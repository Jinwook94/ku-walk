import { campusWorld } from './ku-campus-layout'
import { passage, passageY } from './ku-business-passage-layout'

export const courtStart=174
export const courtMarker=[175.66,77.19] as const
export const courtLamp=[175.82,76.56] as const
export const courtBeds=[[176.6,185.2],[187.3,198.6],[201,210.55]] as const
export const courtCycles=[
  {u:206.58,d:76.35,angle:2.94,model:'graphite'},
  {u:208.66,d:76.12,angle:2.84,model:'scooter'},
] as const
export const courtCones=[[198,81.45],[198.2,80.34],[198,79.23]] as const
export const wallLine=(u:number)=>76.02-.052*(u-175.4)
export function courtEdge(u:number,t:number){
  const blend=Math.max(0,Math.min(1,(u-206)/12))
  return (wallLine(u)+1.62+t*5.78)*(1-blend)+(passage.near+t*(passage.far-passage.near))*blend
}
type Ground=(x:number,z:number)=>number
export function courtY(u:number,v:number,ground:Ground){
  const blend=Math.max(0,Math.min(1,(u-215)/3))
  return (ground(...campusWorld(u,v))+.28)*(1-blend)+passageY(u)*blend
}
export function courtSurface(u:number,v:number,ground:Ground){
  if(u<courtStart || u>=passage.start || v<courtEdge(u,0) || v>courtEdge(u,1))return
  return courtY(u,v,ground)
}
export function courtObstruction(u:number,v:number,r:number){
  if(u<courtStart-r || u>passage.start+r || v<73-r || v>83+r)return false
  if(Math.hypot(u-courtLamp[0],v-courtLamp[1])<.116+r ||
    Math.abs(u-courtMarker[0])<.15+r && Math.abs(v-courtMarker[1])<.24+r)return true
  if(courtCycles.some(bike=>{
    const a=u-bike.u,b=v-bike.d,c=Math.cos(bike.angle),s=Math.sin(bike.angle)
    return Math.abs(a*c+b*s)<.91+r && Math.abs(b*c-a*s)<.29+r
  }))return true
  if(courtCones.some(([a,b])=>Math.hypot(a-u,b-v)<.17+r))return true
  return v<courtEdge(u,0)-.04+r && courtBeds.some(([a,b])=>u>a-r && u<b+r)
}
// Geography subdivides the mapped polyline every ten metres. Stop before
// its final two spans, which keep running past the Hyundai wing.
export function replacesCourtRoad(ring:readonly number[],midX:number){
  return ring[0]===-70 && ring[1]===-20.1 && ring[6]===-8 && ring[7]===-80.7 && midX<ring[6]
}
