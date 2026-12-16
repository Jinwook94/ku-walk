import type { Building } from './geo'
import type { ShopFront, ShopPlan } from './naks-shop-layout'

type Ground=(x:number,z:number)=>number
export const goryeodae101Name='고려대로 101'
const origin=[-435.87,364.18] as const, end=[-423.68,363.72] as const
export const goryeodae101Width=Math.hypot(end[0]-origin[0],end[1]-origin[1])
const ax=(end[0]-origin[0])/goryeodae101Width,az=(end[1]-origin[1])/goryeodae101Width
export const goryeodae101Depth=13.33
export const goryeodae101Roof=13.68
export const goryeodae101Out=[-az,0,ax] as const

export function goryeodae101Point(u:number,d:number):[number,number] {
  return [origin[0]+ax*u+az*d,origin[1]+az*u-ax*d]
}

const outline=[[0,0],[goryeodae101Width,0],[goryeodae101Width,goryeodae101Depth],[0,goryeodae101Depth]]
export const goryeodae101Building:Building=[goryeodae101Roof,5,1,3,goryeodae101Name,
  [outline.flatMap(([u,d])=>goryeodae101Point(u,d))]]

export const totoTeaCounter={left:3.49,right:5.03,near:2.36,far:5.42}
export const totoTeaPlan={
  left:.22,right:5.14,doorLeft:3.10,doorRight:4.68,depth:5.68,floor:.132,soffit:2.72,
  landing:{depth:.20,run:.38,rise:.10},
  obstacles:[totoTeaCounter,{left:.24,right:.61,near:1.84,far:4.21}],
} satisfies ShopPlan

export const bongousseTables=[
  {left:7.18,right:8.48,near:2.22,far:3.61},
  {left:7.72,right:9.00,near:4.10,far:5.49},
  {left:8.01,right:9.28,near:6.04,far:7.38},
  {left:10.14,right:11.25,near:2.86,far:4.23},
  {left:10.14,right:11.25,near:5.16,far:6.53},
]
export const bongousseCounter={left:7.20,right:11.25,near:7.86,far:8.79}
export const bongoussePlan={
  left:5.41,right:11.45,doorLeft:5.74,doorRight:7.32,depth:9.11,floor:.162,soffit:2.71,
  landing:{depth:.22,run:.41,rise:.10},
  obstacles:[...bongousseTables,bongousseCounter,{left:5.52,right:6.20,near:7.85,far:8.92}],
} satisfies ShopPlan
const floorPlan={...totoTeaPlan,adjacent:bongoussePlan}

export function goryeodae101Base(ground:Ground) {
  return ground(...goryeodae101Point(5.21,-.48))+.136
}

export function goryeodae101Front(ground:Ground):ShopFront {
  return {name:goryeodae101Name,x:origin[0],z:origin[1],ax,az,width:1,base:goryeodae101Base(ground),plan:floorPlan}
}

export function goryeodae101View(u:number,d:number,toU:number,toD:number) {
  const [x,z]=goryeodae101Point(u,d),[tx,tz]=goryeodae101Point(toU,toD)
  return [x,z,Math.atan2(tx-x,tz-z)] as const
}

export const totoTeaFloor=(ground:Ground)=>goryeodae101Base(ground)+totoTeaPlan.floor
export const bongousseFloor=(ground:Ground)=>goryeodae101Base(ground)+bongoussePlan.floor
