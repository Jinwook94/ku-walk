import type { Building } from './geo'
import type { ShopFront } from './naks-shop-layout'

const origin=[-5.88,-528.62] as const
const ax=-.9842,az=.17706
export const youthNormal:[number,0,number]=[-az,0,ax]
export const youthName='서울청년센터 성북'
export const youthWidth=8.92
export const youthDepth=10.69
export const youthHeight=20.40

export function youthPoint(u:number,d=0):[number,number] {
  return [origin[0]+u*ax+d*az,origin[1]+u*az-d*ax]
}

const outline=[youthPoint(0),youthPoint(youthWidth),youthPoint(youthWidth,youthDepth),youthPoint(0,youthDepth)].flat()
export const youthBuilding:Building=[youthHeight,5,0,5,youthName,[outline]]

export const youthRoom={left:.18,right:8.67,depth:7.75,doorLeft:1.32,doorRight:3.18,soffit:3.01}
export const youthDesk={left:3.69,right:5.78,near:4.13,far:5.57}
export const youthChairs=[4.01,5.31].map(u=>({left:u-.21,right:u+.21,near:5.64,far:6.00}))
export const youthShelves=[
  {left:8.24,right:8.69,near:2.45,far:7.72},
  {left:5.63,right:8.66,near:7.24,far:7.72},
] as const
export const youthDisplays={left:4.14,right:7.89,near:.31,far:1.12}
export const youthPartition={left:.16,right:1.32,near:.45,far:2.24}
export const youthInnerJamb={left:3.18,right:3.48,near:1.29,far:2.11}

export function youthFloor(terrain:(x:number,z:number)=>number) {
  return terrain(...youthPoint(2.2,-.44))+.207
}

export function youthFront(terrain:(x:number,z:number)=>number):ShopFront {
  return {x:origin[0],z:origin[1],ax,az,width:1,base:youthFloor(terrain),name:youthName,
    plan:{...youthRoom,floor:0,obstacles:[youthDesk,...youthChairs,...youthShelves,youthDisplays,youthPartition,youthInnerJamb]}}
}

export function youthAlleyFenceBlocks(x:number,z:number,y:number,radius:number,terrain:(x:number,z:number)=>number) {
  if(x< -27-radius||x>21+radius||z< -542-radius||z> -516+radius) return false
  const dx=x-origin[0],dz=z-origin[1],u=dx*ax+dz*az,d=dx*az-dz*ax
  return u> -18.4-radius&&u<15.32+radius&&Math.abs(d+7.16)<.082+radius&&y<terrain(x,z)+1.64
}

const heading=Math.atan2(az,-ax)
export const youthStreetView=[...youthPoint(-5.16,-10.62),heading-.59] as const
export const youthEntryView=[...youthPoint(2.28,-3.17),heading] as const
export const youthLobbyView=[...youthPoint(2.51,2.89),heading-.75] as const
