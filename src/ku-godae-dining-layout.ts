import type { Building } from './geo'
import type { ShopFront } from './naks-shop-layout'

export const godaeDiningAddress='북악산로29길 10'
export const godaeDiningFloor=24.52
const origin=[-44.5,-342.6] as const
const span=[3,7.8] as const
export const godaeDiningWidth=Math.hypot(...span)
const ax=span[0]/godaeDiningWidth,az=span[1]/godaeDiningWidth
export const godaeDiningNormal:[number,0,number]=[-az,0,ax]

export function godaeDiningPoint(u:number,d=0):[number,number] {
  return [origin[0]+ax*u+az*d,origin[1]+az*u-ax*d]
}

export const godaeDiningRing=[-41.5,-334.8,-28.9,-339.6,-31.9,-347.4,-44.5,-342.6]
export const godaeDiningDepth=Math.hypot(12.6,4.8)

export function nameGodaeDining(building:Building):Building {
  const [height,floors,style,quality,name,shape,...roof]=building
  if(name || shape[0].length!==godaeDiningRing.length ||
    !shape[0].every((c,i)=>c===godaeDiningRing[i])) return building
  return [height,floors,style,quality,godaeDiningAddress,shape,...roof]
}

export const godaeDiningRoom={left:.15,right:5.59,doorLeft:4.04,doorRight:5.34,depth:11.21,soffit:2.58} as const
export const godaeDiningTables=[
  {left:.36,right:2.22,near:1.40,far:3.05},
  {left:.36,right:2.22,near:3.59,far:5.24},
  {left:.36,right:2.22,near:5.82,far:7.47},
  {left:3.65,right:5.37,near:5.52,far:7.32},
] as const
export const godaeBuffet={left:.26,right:3.68,near:9.22,far:10.24} as const

// Banister along the south alley, between the café and this building.
export const godaeAlleyWall={left:8.75,right:9.02,near:-.43,far:9.78} as const

export function godaeDiningShop():ShopFront {
  return {
    x:origin[0],z:origin[1],ax,az,width:1,base:godaeDiningFloor,name:'고대식당',
    plan:{
      ...godaeDiningRoom,floor:0,obstacles:[...godaeDiningTables,godaeBuffet],
      landing:{depth:.31,tread:.24,riser:.113,steps:1},
    },
  }
}

export function godaeAlleyWallBlocks(x:number,z:number,y:number,radius:number) {
  if (y<godaeDiningFloor-.40 || y>godaeDiningFloor+.56) return false
  const dx=x-origin[0],dz=z-origin[1]
  const u=dx*ax+dz*az,d=dx*az-dz*ax
  const {left,right,near,far}=godaeAlleyWall
  return u+radius>left && u-radius<right && d+radius>near && d-radius<far
}

const heading=Math.atan2(az,-ax)
export const godaeDiningExteriorView=[...godaeDiningPoint(6.28,-8.76),heading+.28] as const
export const godaeDiningDoorView=[...godaeDiningPoint(4.70,-2.18),heading] as const
export const godaeDiningRoomView=[...godaeDiningPoint(3.74,2.42),heading+.18] as const
