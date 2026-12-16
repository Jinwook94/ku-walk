import type { Building } from './geo'
import type { ShopFront } from './naks-shop-layout'

const origin=[16.86,-422.05] as const
const ax=.9604,az=-.2786
export const allermanNormal:[number,0,number]=[-az,0,ax]
export const allermanAddress='종암로 37'
export const allermanWidth=22.30
export const allermanDepth=12.78
export const allermanHeight=18.4

export function allermanPoint(u:number,d=0):[number,number] {
  return [origin[0]+ax*u+az*d,origin[1]+az*u-ax*d]
}

const outline=[allermanPoint(0),allermanPoint(allermanWidth),allermanPoint(allermanWidth,allermanDepth),
  allermanPoint(0,allermanDepth)].flat()
export const allermanBuilding:Building=[allermanHeight,5,0,5,allermanAddress,[outline]]

export const allermanRoom={left:8.02,right:22.12,depth:11.82,doorLeft:10.12,doorRight:11.97,soffit:3.13}
export const allermanLanding={depth:.25,tread:.255,riser:.141,steps:3}
export const allermanBeds=[
  {left:14.98,right:16.75,near:.72,far:3.12},
  {left:18.52,right:20.56,near:1.78,far:4.21},
  {left:14.98,right:16.91,near:5.32,far:7.66},
  {left:18.58,right:20.48,near:6.70,far:9.10},
]
export const allermanShelves=[
  {left:8.11,right:9.16,near:.92,far:10.72},
  {left:9.16,right:21.86,near:11.03,far:11.75},
  {left:21.32,right:22.08,near:7.24,far:10.67},
]
export const allermanDesk={left:12.10,right:13.88,near:8.18,far:9.12}

export function allermanFloor(terrain:(x:number,z:number)=>number) {
  return terrain(...allermanPoint(11.05,-.65))+.437
}

export function allermanFront(terrain:(x:number,z:number)=>number):ShopFront {
  return {
    x:origin[0],z:origin[1],ax,az,width:1,base:allermanFloor(terrain),name:'알레르망 종암점',
    plan:{...allermanRoom,floor:0,landing:allermanLanding,
      obstacles:[...allermanBeds,...allermanShelves,allermanDesk]},
  }
}

const facing=Math.atan2(az,-ax)
export const allermanCornerView=[...allermanPoint(32.3,-15.64),facing+.69] as const
export const allermanDoorView=[...allermanPoint(11.05,-3.03),facing] as const
export const allermanRoomView=[...allermanPoint(11.21,1.84),facing-1.02] as const
