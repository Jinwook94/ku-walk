import type { Building } from './geo'
import type { ShopFront } from './naks-shop-layout'

export const bukaksan2914Address='북악산로29길 14'
export const bukaksan2914Floor=23.86
export const bukaksan2914Height=13.3
// The entrance recess and the projecting stair bay are visible in Naver panorama 3jVKqW34BY8bYTeIH-5HVA.
const origin=[-52.32,-369.99] as const
const span=[3.08,10.41] as const
export const bukaksan2914Width=Math.hypot(...span)
const ax=span[0]/bukaksan2914Width,az=span[1]/bukaksan2914Width
export const bukaksan2914Normal:[number,0,number]=[-az,0,ax]
export const bukaksan2914Depth=12.12
export const bukaksan2914Recess=2.63
export const bukaksan2914StairBay=7.19

export function bukaksan2914Point(u:number,d=0):[number,number] {
  return [origin[0]+ax*u+az*d,origin[1]+az*u-ax*d]
}

const outline=[
  bukaksan2914Point(0,bukaksan2914Recess),
  bukaksan2914Point(bukaksan2914StairBay,bukaksan2914Recess),
  bukaksan2914Point(bukaksan2914StairBay),
  bukaksan2914Point(bukaksan2914Width),
  bukaksan2914Point(bukaksan2914Width,bukaksan2914Depth),
  bukaksan2914Point(0,bukaksan2914Depth),
].flat()
export const bukaksan2914Building:Building=[bukaksan2914Height,4,0,0,bukaksan2914Address,[outline]]

const oldRing=[-49.1,-363.8,-47.6,-359.1,-37.2,-362.4,-38.7,-367.2]
export function isBukaksan2914RoofFootprint(building:Building) {
  const [height,,,,name,[ring]]=building
  return height===10.2 && !name && ring.length===oldRing.length && ring.every((c,index)=>c===oldRing[index])
}

export const bukaksan2914Foyer={left:4.33,right:6.99,doorLeft:4.72,doorRight:5.98,depth:2.62,soffit:2.47} as const
export const bukaksan2914Planter={left:7.57,right:10.72,near:-.84,far:.045,height:.66} as const
export function bukaksan2914Front():ShopFront {
  const [x,z]=bukaksan2914Point(0,bukaksan2914Recess)
  return {
    x,z,ax,az,width:1,base:bukaksan2914Floor,name:'북악산로29길 14 공동현관',
    plan:{...bukaksan2914Foyer,floor:0,obstacles:[],landing:{depth:.24,tread:.27,riser:.10,steps:1}},
  }
}

export function bukaksan2914FixturesBlock(x:number,z:number,y:number,radius:number) {
  if(x< -53 || x> -47 || z< -364 || z> -358) return false
  const [dx,dz]=[x-origin[0],z-origin[1]]
  const u=dx*ax+dz*az,d=dx*az-dz*ax
  const planter=bukaksan2914Planter
  return y>=bukaksan2914Floor-.51 && y<bukaksan2914Floor+planter.height &&
    u+radius>planter.left && u-radius<planter.right && d+radius>planter.near && d-radius<planter.far
}

const heading=Math.atan2(az,-ax)
export const bukaksan2914StreetView=[...bukaksan2914Point(5.27,-8.20),heading] as const
export const bukaksan2914EntryView=[...bukaksan2914Point(5.32,.24),heading] as const
