import type { Building } from './geo'
import type { ShopFront } from './naks-shop-layout'

// Front corners fitted to the September 2026 Naver panoramas and the roof visible on the satellite map.
const origin=[-38.55,-332.16] as const
const span=[3.83,13.14] as const
export const arttiWidth=Math.hypot(...span)
const ax=span[0]/arttiWidth,az=span[1]/arttiWidth
export const arttiNormal:[number,0,number]=[-az,0,ax]
export const arttiAddress='북악산로29길 6'
export const arttiDepth=12.31
export const arttiFloor=24.73

export function arttiPoint(u:number,d=0):[number,number] {
  return [origin[0]+ax*u+az*d,origin[1]+az*u-ax*d]
}

const outline=[arttiPoint(0),arttiPoint(arttiWidth),arttiPoint(arttiWidth,arttiDepth),arttiPoint(0,arttiDepth)].flat()
export const arttiBuilding:Building=[14.89,5,0,0,arttiAddress,[outline]]

const oldFootprints=[
  [-35.7,-329.5,-34.8,-327.2,-30.1,-329.0,-31.0,-331.4],
  [-25.7,-327.0,-27.6,-329.8,-31.8,-326.9,-29.9,-324.1],
]
export function isArttiRoofFootprint(building:Building) {
  const [height,,,,name,[ring]]=building
  return height===4 && !name && oldFootprints.some(outline=>
    ring.length===outline.length && ring.every((coordinate,index)=>coordinate===outline[index]))
}

export const arttiRoom={left:.23,right:9.77,doorLeft:3.83,doorRight:5.26,depth:10.74,soffit:2.73} as const
export const arttiBench={left:8.90,right:9.68,near:1.18,far:8.19} as const
export const arttiCounter={left:.36,right:5.04,near:8.24,far:9.20} as const
export const arttiTables=[
  {left:1.30,right:3.07,near:2.36,far:4.19},
  {left:1.30,right:3.07,near:5.09,far:6.95},
  {left:7.02,right:8.85,near:1.43,far:2.84},
  {left:7.02,right:8.85,near:3.14,far:4.55},
  {left:7.02,right:8.85,near:4.86,far:6.27},
  {left:7.02,right:8.85,near:6.58,far:7.99},
] as const
export const arttiPlanters=[
  {left:.28,right:2.43,near:-1.20,far:-.68},
  {left:6.70,right:8.13,near:-1.30,far:-.74},
  {left:8.36,right:9.68,near:-1.20,far:-.69},
] as const

export function arttiShop():ShopFront {
  return {
    x:origin[0],z:origin[1],ax,az,width:1,base:arttiFloor,name:'카페아띠',
    plan:{...arttiRoom,floor:0,obstacles:[...arttiTables,arttiBench,arttiCounter],
      landing:{depth:.24,tread:.26,riser:.12,steps:2}},
  }
}

export function arttiPlantersBlock(x:number,z:number,y:number,radius:number) {
  if(y<arttiFloor-.58 || y>arttiFloor+.72) return false
  const dx=x-origin[0],dz=z-origin[1]
  const u=dx*ax+dz*az,d=dx*az-dz*ax
  return arttiPlanters.some(box=>u+radius>box.left && u-radius<box.right && d+radius>box.near && d-radius<box.far)
}

const heading=Math.atan2(az,-ax)
export const arttiExteriorView=[...arttiPoint(-4.35,-7.32),heading-.86] as const
export const arttiDoorView=[...arttiPoint(4.53,-2.43),heading] as const
export const arttiRoomView=[...arttiPoint(5.89,1.86),heading+.09] as const
