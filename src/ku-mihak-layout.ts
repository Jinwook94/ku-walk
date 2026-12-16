import type { Building } from './geo'
import type { ShopFront } from './naks-shop-layout'

// September 2026 Naver panorama dreKrs8ocZhByZJbe8ecdA and the satellite roof edge.
const origin=[-49.10,-356.25] as const
const span=[3.38,11.90] as const
export const mihakWidth=Math.hypot(...span)
const ax=span[0]/mihakWidth,az=span[1]/mihakWidth
export const mihakNormal:[number,0,number]=[-az,0,ax]
export const mihakDepth=11.87
export const mihakAddress='북악산로29길 12'
export const mihakFloor=24.49

export function mihakPoint(u:number,d=0):[number,number] {
  return [origin[0]+ax*u+az*d,origin[1]+az*u-ax*d]
}

const outline=[mihakPoint(0),mihakPoint(mihakWidth),mihakPoint(mihakWidth,mihakDepth),mihakPoint(0,mihakDepth)].flat()
export const mihakBuilding:Building=[14.52,5,0,0,mihakAddress,[outline]]

const oldFootprint=[-46.7,-354.5,-44.7,-348.1,-33.5,-351.6,-35.5,-358.0]
export function isMihakRoofFootprint(building:Building) {
  const [height,,,,name,[ring]]=building
  return height===10.2 && !name && ring.length===oldFootprint.length &&
    ring.every((coordinate,index)=>coordinate===oldFootprint[index])
}

export const mihakFoyer={left:4.24,right:7.36,doorLeft:5.67,doorRight:6.97,depth:2.88,soffit:2.50} as const

export function mihakFoyerFront():ShopFront {
  return {
    x:origin[0],z:origin[1],ax,az,width:1,base:mihakFloor,name:'미학 공동현관',
    plan:{...mihakFoyer,floor:0,obstacles:[],landing:{depth:.24,tread:.24,riser:.108,steps:1}},
  }
}

export const mihakPoles=[
  {u:-.77,d:-1.69,height:9.22,radius:.135},
  {u:mihakWidth+.11,d:-1.57,height:9.65,radius:.158},
] as const

export function mihakUtilityBlocks(x:number,z:number,y:number,radius:number,ground:(x:number,z:number)=>number) {
  if(x< -54 || x> -44 || z< -360 || z> -341) return false
  return mihakPoles.some(pole=>{
    const [px,pz]=mihakPoint(pole.u,pole.d)
    return Math.hypot(x-px,z-pz)<radius+pole.radius &&
      y>=ground(px,pz)-.25 && y<ground(px,pz)+pole.height
  })
}

const heading=Math.atan2(az,-ax)
export const mihakExteriorView=[...mihakPoint(2.45,-10.24),heading-.28] as const
export const mihakDoorView=[...mihakPoint(6.34,-2.57),heading] as const
export const mihakPoleView=[...mihakPoint(mihakWidth+2.55,-4.96),heading+.78] as const
