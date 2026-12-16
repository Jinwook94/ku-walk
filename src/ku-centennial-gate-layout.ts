// The centreline runs uphill from the mapped fork to the LG-POSCO bend.
// u points across the road towards the parking entrance.
const norm=Math.hypot(5.8,6.5)
const fx=5.8/norm,fz=-6.5/norm
export function gatePoint(s:number,u:number):[number,number] {
  return [-59.6+fx*s-fz*u,53+fz*s+fx*u]
}
function local(x:number,z:number) {
  const a=x+59.6,b=z-53
  return [a*fx+b*fz,b*fx-a*fz]
}
// September 2026 YZL-GMfmi0tkyY6NEgvVbw, looking back towards the main
// gate. Keep the mapped service-road bend and the Tiger Trail behind the bed.
export const parkingGardenView=[...gatePoint(-1.3,1.3),Math.PI-171.23*Math.PI/180] as const
export const gardenLamp=[-12.75,6.53] as const
export const gardenCabinet=[-19.16,7.07] as const
export const gardenTrees=[
  [-7.19,9.32,7.65],[-10.58,11.45,7.98],[-13.85,9.83,7.15],[-17.27,10.61,7.5],
  [-21.3,9.45,7.8],[-26.15,10.72,8.6],[-30.4,10.13,7.65],[-36,11.3,8.6],
  [-41.8,10.36,7.8],[-46.2,10.1,6.8],
] as const
export const gardenPines=[
  [-9,15.42,10.1],[-14.2,15.94,8.7],[-19.18,14.89,9.7],[-23.8,16.13,8.43],
  [-28.7,15.05,9.72],[-33.85,15.82,8.53],[-39.51,14.72,9.67],[-45,15.75,8.41],
  [-36,21.93,8.6],[-41,20.75,9.8],[-46.2,21.6,10.64],
  [-18.5,26.7,9.6],[-23.81,25.4,8.95],[-28.15,24.6,9.56],
] as const
export const gardenRocks=[
  [-10.53,7.65,.55,.43],[-11.4,7.77,.63,.61],[-12.28,7.85,.73,.53],
  [-13.4,7.71,.64,.65],[-14.48,7.9,.78,.8],[-15.58,7.95,.57,.55],
  [-16.45,7.75,.67,.59],[-17.37,7.85,.55,.43],
] as const
export const gardenRail=[-25,-17.45] as const
export const gardenEnd=-48

export const boothView=[...gatePoint(11.1,1.42),Math.atan2(-fx,-fz)] as const
export const centennialGarageView=[...gatePoint(-1.48,.28),Math.atan2(-fz,fx)+.21] as const
export const gateRoadView=[...gatePoint(-14,1.59),Math.atan2(fx,fz)] as const
export const gatePlanters=[-8.5,-10.44,-12.38,-14.32,-16.26,-18.2,-20.14,-22.08,-24.02]
export const gateBollards=[-2.88,-1.63]
export const gateRoad=.197,gateWalk=.25
export const garageEdge=3.53,garageMouth=6.84
const radius=8.32,straight=14.04
export const garageLength=straight+radius*Math.PI/2+4
// The spur curves right around the trees. d is arc length from the road.
export function garagePoint(d:number,lateral:number):[number,number] {
  const a=Math.max(0,Math.min(Math.PI/2,(d-straight)/radius))
  const s=(radius+lateral)*Math.cos(a)-radius-Math.max(0,d-straight-radius*Math.PI/2)
  return gatePoint(s,Math.min(d,straight)+(radius+lateral)*Math.sin(a))
}
export function gateHeightOffset(x:number,z:number) {
  if(x< -83 || x> -32 || z<41 || z>79)return
  const [s,u]=local(x,z)
  if(s>=-25 && s<0 && u>=-6.4 && u<=6.84) {
    if(Math.abs(u)<3.36 || (s>=-garageEdge && u>0))return gateRoad
    return gateWalk
  }
  if(u>3.36 && u<garageMouth && Math.abs(s)<=garageEdge)return gateRoad
  if(u>=garageMouth && u<straight && Math.abs(s)<garageEdge)return gateRoad
  if(u>=straight && s>=-radius && Math.abs(Math.hypot(s+radius,u-straight)-radius)<garageEdge)return gateRoad
  if(s< -radius && s> -radius-4 && Math.abs(u-straight-radius)<garageEdge)return gateRoad
}
export function gateBlocks(x:number,z:number,r:number) {
  if(x< -96-r || x> -32+r || z<41-r || z>108+r)return false
  const [s,u]=local(x,z)
  if(s>=gardenRail[0]-r && s<=gardenRail[1]+r && Math.abs(u-3.65)<.064+r)return true
  if(s>gardenEnd-r && s< -5+r && u>6-r && u<28+r){
    const near=([a,b]:readonly number[])=>Math.hypot(s-a,u-b)<.22+r
    if(near(gardenLamp) || gardenTrees.some(near) || gardenPines.some(near))return true
    if(Math.abs(s-gardenCabinet[0])<.49+r && Math.abs(u-gardenCabinet[1])<.25+r)return true
    if(gardenRocks.some(([a,b,size])=>Math.hypot(s-a,u-b)<size+r))return true
  }
  if(s>-.69-r && s<3.19+r && u> -1.26-r && u<.39+r)return true
  if(Math.hypot(s-3.51,u+.54)<.41+r)return true
  if(Math.abs(s-3.79)<.14+r && gateBollards.some(t=>Math.abs(u-t)<.14+r))return true
  if(s>1.61-r && s<3.97+r && u>2.91-r && u<3.56+r)return true
  if(gatePlanters.some(a=>Math.hypot(s-a,u)<.40+r))return true
  if(s> -15.1-r && s< -3.96+r && Math.abs(u-3.65)<.064+r)return true
  if(s>4-r && s<14.4+r && Math.abs(u-7.31)<.52+r)return true
  if(u<garageMouth-.25-r)return false
  if(u<straight)return Math.abs(Math.abs(s)-garageEdge)<.19+r
  if(s>=-radius)return Math.abs(Math.abs(Math.hypot(s+radius,u-straight)-radius)-garageEdge)<.19+r
  return s> -radius-4-r && Math.abs(Math.abs(u-straight-radius)-garageEdge)<.19+r
}
