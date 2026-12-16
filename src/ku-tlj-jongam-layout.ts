import type { Building } from './geo'
import type { ShopFront } from './naks-shop-layout'

// South frontage aligned to the surveyed junction and September 2026 street panoramas.
const origin=[-44.10,-402.70] as const
const span=[12.10,-3.60] as const
export const nakwonWidth=Math.hypot(...span)
const ax=span[0]/nakwonWidth,az=span[1]/nakwonWidth
export const nakwonNormal:[number,0,number]=[-az,0,ax]
export const nakwonAddress='종암로3길 18'
export const nakwonDepth=8.38
export const nakwonHeight=15.18
export const nakwonCornerRadius=1.12
export const nakwonFrontWidth=nakwonWidth-nakwonCornerRadius
export const tljFloor=23.43

export function nakwonPoint(u:number,d=0):[number,number] {
  return [origin[0]+ax*u+az*d,origin[1]+az*u-ax*d]
}

export const nakwonCorner=Array.from({length:9},(_,i)=>{
  const angle=i*Math.PI/16
  return [nakwonFrontWidth+nakwonCornerRadius*Math.sin(angle),
    nakwonCornerRadius*(1-Math.cos(angle))] as const
})
const outline=[nakwonPoint(0),...nakwonCorner.map(([u,d])=>nakwonPoint(u,d)),
  nakwonPoint(nakwonWidth,nakwonDepth),nakwonPoint(0,nakwonDepth)].flat()
export const nakwonBuilding:Building=[nakwonHeight,5,0,0,nakwonAddress,[outline]]
const oldRing=[-34.4,-414.3,-46.5,-410.7,-44.1,-402.7,-32,-406.3]
export function isNakwonRoofFootprint([height,,,,name,[ring]]:Building) {
  return height===10.2 && !name && ring.length===oldRing.length && ring.every((coordinate,index)=>coordinate===oldRing[index])
}

export const tljRoom={left:5.43,right:11.46,doorLeft:9.34,doorRight:10.94,depth:7.95,soffit:2.77} as const
export const tljIsland={left:6.40,right:8.55,near:2.48,far:3.79} as const
export const tljCases={left:5.43,right:6.29,near:1.39,far:6.77} as const
export const tljWallRack={left:5.53,right:9.97,near:6.99,far:7.94} as const
export const tljCounter={left:10.48,right:11.45,near:4.63,far:7.56} as const
export const tljDeck={left:5.27,right:9.07,near:-1.54,far:-.12} as const
export const nakwonPlanter={left:nakwonWidth+.13,right:nakwonWidth+.78,near:2.48,far:6.58} as const
export const nakwonPlanterTrees=[
  {u:nakwonWidth+.43,d:3.91,height:4.89},{u:nakwonWidth+.44,d:5.71,height:3.27},
] as const
const tljObstacles=[tljIsland,tljCases,tljWallRack,tljCounter]

export function tljFront():ShopFront {
  return {
    x:origin[0],z:origin[1],ax,az,width:1,base:tljFloor,name:'뚜레쥬르 종암점',
    plan:{...tljRoom,floor:0,obstacles:tljObstacles,landing:{depth:.37,tread:.29,riser:.10,steps:1}},
  }
}

export function nakwonFixturesBlock(x:number,z:number,y:number,radius:number,terrain:(x:number,z:number)=>number) {
  const dx=x-origin[0],dz=z-origin[1],u=dx*ax+dz*az,d=dx*az-dz*ax
  const touches=(box:{left:number;right:number;near:number;far:number})=>
    u+radius>box.left && u-radius<box.right && d+radius>box.near && d-radius<box.far
  if(touches(tljDeck) && y>=tljFloor-.43 && y<=tljFloor+.78) return true
  return touches(nakwonPlanter) && y>=terrain(x,z)-.14 && y<terrain(x,z)+.68
}

const heading=Math.atan2(az,-ax)
export const tljStreetView=[...nakwonPoint(3.74,-13.22),heading-.19] as const
export const tljDoorView=[...nakwonPoint(10.14,-2.22),heading] as const
export const tljRoomView=[...nakwonPoint(10.73,1.32),heading+.46] as const
