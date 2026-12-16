export const kuPoliticsHallName = '고려대학교 정경관'
export const politicsCrownRise=1.28
export const politicsCrownDepth=11.86
export const politicsFacadeView=[-393.8,262.9,-1.52] as const
export const kuPoliticsPhotoName = '상남정경관'

type Point = readonly [x:number,z:number]
const southwest:Point = [-482.7,312.4]
const southeast:Point = [-466.4,325.3]
const northeast:Point = [-417.9,264.4]
const northwest:Point = [-432.8,252.3]

function entrance(start:Point,end:Point,center:number,half:number,steps:number,reach:number) {
  const width=Math.hypot(end[0]-start[0],end[1]-start[1])
  const tangent=[(end[0]-start[0])/width,(end[1]-start[1])/width] as const
  const normal=[-tangent[1],tangent[0]] as const
  const point=(across:number,depth:number):[number,number]=>[
    start[0]+(center+across)*tangent[0]+depth*normal[0],
    start[1]+(center+across)*tangent[1]+depth*normal[1],
  ]
  return {start,end,center,half,tangent,normal,point,steps,reach}
}

export const politicsEntrances = [
  entrance(southwest,southeast,9.94,2.92,15,6.14),
  entrance(northeast,northwest,9.0,2.72,5,4.62),
] as const

type Entrance = typeof politicsEntrances[number]

export const sangnamNorth=politicsEntrances[1]
export const northPorch={depth:2.53,post:.79,clear:2.82,band:4.09,cap:7.78,landing:2.68}
export function northView(u:number,d:number,to=0,depth=0){
  const [x,z]=sangnamNorth.point(u,d),[tx,tz]=sangnamNorth.point(to,depth)
  return [x,z,Math.atan2(tx-x,tz-z)] as const
}

export const sangnamSouth=politicsEntrances[0]
export const southPorch={depth:2.26,jamb:2.79,post:.32,clear:2.86,wall:.37}
export const sangnamView=(u:number,d:number,targetU=0,targetD=0)=>{
  const [x,z]=sangnamSouth.point(u,d)
  const [tx,tz]=sangnamSouth.point(targetU,targetD)
  return [x,z,Math.atan2(tx-x,tz-z)] as const
}

type Ground=(x:number,z:number)=>number

function southCoordinates(x:number,z:number){
  const {start,center,tangent,normal}=sangnamSouth
  const dx=x-start[0],dz=z-start[1]
  return [dx*tangent[0]+dz*tangent[1]-center,dx*normal[0]+dz*normal[1]] as const
}

export function southPorchAllows(x:number,z:number,y:number,radius:number,headroom:number,terrain:Ground){
  const [u,d]=southCoordinates(x,z)
  if(Math.abs(u)<southPorch.post+radius || Math.abs(u)>southPorch.jamb-radius ||
      d< -southPorch.depth+.12+radius || d>radius+.01)return false
  const floor=politicsTreadHeight(sangnamSouth,0,terrain)
  return y>=floor-.15 && y+headroom<floor+southPorch.clear
}

export function southStairBlocks(x:number,z:number,y:number,radius:number,terrain:Ground){
  if(x< -486-radius || x> -469+radius || z<312-radius || z>330+radius)return false
  const [u,d]=southCoordinates(x,z)
  const {half,reach}=sangnamSouth
  if(d< -radius || d>reach+radius || Math.abs(u)>half+southPorch.wall+radius)return false
  const limit=politicsTreadHeight(sangnamSouth,0,terrain)+.96
  if(y>limit)return false
  if(Math.abs(u)>half-radius)return true
  return y<politicsTreadHeight(sangnamSouth,stepIndex(sangnamSouth,d),terrain)-.4
}

export function northStairBlocks(x:number,z:number,y:number,r:number,terrain:Ground){
  if(x< -429-r||x> -418+r||z<252-r||z>262+r)return false
  const {start,normal,tangent,center,half,reach}=sangnamNorth
  const dx=x-start[0],dz=z-start[1]
  const u=Math.abs(dx*tangent[0]+dz*tangent[1]-center)
  const d=dx*normal[0]+dz*normal[1]
  if(d< -r || d>reach+r || u>half+northPorch.post+r)return false
  const h=y-politicsTreadHeight(sangnamNorth,0,terrain)
  if(h>northPorch.cap+.12)return false
  const atPull=Math.abs(Math.abs(u-half/3)-.085)<.018+r && h<1.52
  if(d<(atPull ? .213 : .092)+r && u<half+r && h<2.4)return true
  if(u>half-r && d<northPorch.depth+r && (d>northPorch.depth-.58-r || d<.41+r))return true
  if(u>half-r && h<.24 && (d<northPorch.landing+r || u<half+.35+r))return true
  return h<-.14*stepIndex(sangnamNorth,d)-.36 && u<half+r
}

export function stairLanding(entry:Entrance){return entry===sangnamSouth ? .5 : northPorch.landing}
function stepIndex(entry:Entrance,depth:number){
  const landing=stairLanding(entry)
  const fraction=(depth-landing)/(entry.reach-landing)
  return Math.min(entry.steps,Math.max(0,Math.floor(fraction*entry.steps)+1))
}

export function politicsTreadHeight(entry:Entrance,step:number,terrain:(x:number,z:number)=>number) {
  const approach=terrain(...entry.point(0,entry.reach))
  return approach+.12+(entry.steps-step)*(entry===sangnamSouth ? .16 : .14)
}

export function politicsStepsHeight(x:number,z:number,terrain:(x:number,z:number)=>number) {
  for (const entry of politicsEntrances) {
    const dx=x-entry.start[0],dz=z-entry.start[1]
    const across=dx*entry.tangent[0]+dz*entry.tangent[1]-entry.center
    const depth=dx*entry.normal[0]+dz*entry.normal[1]
    if(entry===sangnamSouth && depth<0 && depth>=-southPorch.depth &&
      Math.abs(across)>southPorch.post && Math.abs(across)<southPorch.jamb)return politicsTreadHeight(entry,0,terrain)
    if (Math.abs(across)>entry.half || depth<0 || depth>=entry.reach) continue
    const step=stepIndex(entry,depth)
    return politicsTreadHeight(entry,step,terrain)
  }
}
