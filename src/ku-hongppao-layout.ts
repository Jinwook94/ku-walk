import type { Building } from './geo'
import type { ShopFront } from './naks-shop-layout'

// September 2026 Naver Street View (8m0Rat-8DF3oLlGKCtivwQ) and the satellite roof outline.
const origin=[-48.70,-321.60] as const
const dx=-3.60,dz=-11.80
export const hongppaoWidth=Math.hypot(dx,dz)
const ax=dx/hongppaoWidth,az=dz/hongppaoWidth
export const hongppaoNormal:[number,0,number]=[-az,0,ax]
export const hongppaoDepth=11.72
export const hongppaoAddress='북악산로29길 7'
export const hongppaoFloor=24.81

export function hongppaoPoint(u:number,d=0):[number,number] {
  return [origin[0]+ax*u+az*d,origin[1]+az*u-ax*d]
}

const footprint=[hongppaoPoint(0),hongppaoPoint(hongppaoWidth),hongppaoPoint(hongppaoWidth,hongppaoDepth),hongppaoPoint(0,hongppaoDepth)].flat()
export const hongppaoBuilding:Building=[15.05,5,0,0,hongppaoAddress,[footprint]]
const oldRoofFootprint=[-62.6,-328.6,-61.5,-324.6,-51.8,-327.3,-52.9,-331.4]
export function isHongppaoRoofFootprint(building:Building) {
  const [height,,,,name,[ring]]=building
  return height===10.2 && !name && ring.length===oldRoofFootprint.length &&
    ring.every((coordinate,index)=>coordinate===oldRoofFootprint[index])
}

export const hongppaoRoom={left:.20,right:6.24,doorLeft:4.18,doorRight:5.56,depth:8.51,soffit:2.69} as const
// Approximate seating behind the photographed shopfront. The public photos do not cover the whole room.
export const hongppaoTables=[
  {left:.62,right:2.25,near:.92,far:2.75},
  {left:.62,right:2.25,near:3.34,far:5.14},
  {left:.62,right:2.25,near:5.84,far:7.64},
  {left:4.16,right:5.94,near:4.10,far:6.03},
] as const
export const hongppaoCounter={left:4.67,right:6.14,near:7.08,far:7.83} as const

export function hongppaoShop():ShopFront {
  return {
    x:origin[0],z:origin[1],ax,az,width:1,base:hongppaoFloor,name:'홍빠오',
    plan:{
      ...hongppaoRoom,floor:0,obstacles:[...hongppaoTables,hongppaoCounter],
      landing:{depth:.78,tread:.21,riser:.137,steps:2},
    },
  }
}

export const hongppaoRoadPaintPoint=hongppaoPoint(-5.17,-4.05)

const inward=Math.atan2(az,-ax)
export const hongppaoStreetView=[...hongppaoPoint(12.85,-6.79),inward+.80] as const
export const hongppaoEntryView=[...hongppaoPoint(4.87,-2.25),inward] as const
export const hongppaoRoadView=[...hongppaoPoint(-11.65,-4.17),Math.atan2(ax,az)] as const
