import type { ShopFront, ShopPlan } from './naks-shop-layout'

const corner = [88.6,-81.2] as const
const span = Math.hypot(.2,14)
const ax = -.2/span, az = 14/span

export const gosanjaFloor = 22.31
export const gosanjaFrontage = span
export const gosanjaMartDoor = 5.06
export const gosanjaShoeDoor = 12.65
export const gosanjaMartFixtures = {
  cooler:{left:.40,right:1.35,near:.70,far:4.63},
  display:{left:1.61,right:3.24,near:3.68,far:4.61},
  shelf:{left:5.76,right:6.13,near:1.31,far:6.45},
  back:{left:.4,right:6.13,near:6.12,far:6.73},
}
export const gosanjaShoeBench = {left:10.08,right:11.30,near:2.42,far:4.15}

export function gosanjaPoint(u:number,d:number):[number,number] {
  return [corner[0]+u*ax+d*az,corner[1]+u*az-d*ax]
}

export function isGosanjaShops(left:number,near:number,right:number,far:number) {
  return Math.abs(left-88.4)<.10 && Math.abs(near+81.2)<.10 &&
    Math.abs(right-109.6)<.10 && Math.abs(far+67)<.10
}

const shoeRoom:ShopPlan = {
  left:9.72,right:13.79,depth:4.35,floor:0,soffit:2.62,
  doorLeft:gosanjaShoeDoor-.57,doorRight:gosanjaShoeDoor+.57,
  obstacles:[gosanjaShoeBench],
  landing:{depth:.31,rise:.17,run:.62},
}
const storeRoom:ShopPlan = {
  left:.30,right:6.22,depth:6.77,floor:0,soffit:2.65,
  doorLeft:gosanjaMartDoor-.66,doorRight:gosanjaMartDoor+.66,
  obstacles:Object.values(gosanjaMartFixtures),
  landing:{depth:.30,rise:.17,run:.66},adjacent:shoeRoom,
}

export function gosanjaShopsFront():ShopFront {
  return {name:'고산자로 572',x:corner[0],z:corner[1],ax,az,width:1,base:gosanjaFloor,plan:storeRoom}
}

const facing = Math.atan2(az,-ax)
export const gosanjaShopsView = [...gosanjaPoint(6.65,-16.45),facing+.03] as const
export const gosanjaMartEntryView = [...gosanjaPoint(gosanjaMartDoor,-2.55),facing] as const
export const gosanjaShoeEntryView = [...gosanjaPoint(gosanjaShoeDoor,-2.55),facing] as const

export const gosanjaLabels = [
  {text:'中國食品 Mart',caption:'문홍마트　Chinese Food Mart',background:'#964643',ink:'#fff6e8',width:5.62,height:1.04},
  {text:'명품 구두 수선',caption:'구두 · 가방 · 운동화 수선 전문',background:'#e9cf47',ink:'#b83e38',width:3.88,height:.94},
  {text:'명품구두 수선',caption:'구두 · 가방 · 운동화',background:'transparent',ink:'#ec9881',width:1.90,height:.64},
  {text:'572',caption:'고산자로',background:'#2d415b',ink:'#edf0eb',width:.43,height:.31},
] as const
