import type { Building } from './geo'
import type { ShopFront, ShopPlan } from './naks-shop-layout'

type Point = readonly [number,number]
type Ground = (x:number,z:number)=>number

export const politicalFlowerName='고려대로27길 14'
export const politicalGachaName='브라더굿즈 가챠숍'

// Street corners fitted against the September 22, 2026 panoramas. The parcel
// position and three storeys of No. 14 are corroborated by the address record.
const flower = [[-501.14,308.43],[-497.84,316.24],[-488.12,308.60],[-491.35,301.82],[-499.33,305.93]] as const
const gacha = [[-494.20,330.05],[-491.38,336.29],[-485.07,333.36],[-487.54,327.68]] as const

const flowerPlan = {
  left:3.16,right:7.40,doorLeft:5.08,doorRight:6.68,depth:3.97,floor:.135,soffit:2.55,
  landing:{depth:.20,run:.59,rise:.13},
  obstacles:[
    {left:3.29,right:4.68,near:.34,far:2.75},
    {left:6.96,right:7.33,near:1.01,far:3.23},
    {left:3.35,right:7.29,near:3.29,far:3.86},
  ],
} satisfies ShopPlan
const gachaPlan = {
  left:.57,right:6.46,doorLeft:2.05,doorRight:3.50,depth:4.51,floor:.112,soffit:2.51,
  landing:{depth:.16,run:.47,rise:.09},
  obstacles:[
    {left:.64,right:1.21,near:1.23,far:4.40},
    {left:3.78,right:6.13,near:.73,far:1.25},
    {left:5.63,right:6.33,near:1.33,far:4.27},
    {left:1.22,right:5.70,near:3.83,far:4.42},
  ],
} satisfies ShopPlan

function storefront(name:string,ring:readonly [Point,Point,Point,...Point[]],plan:ShopPlan,height:number,floors:number) {
  const [[x,z],[ex,ez]]=ring
  const span=Math.hypot(ex-x,ez-z)
  const ax=(ex-x)/span,az=(ez-z)/span
  const point=(u:number,d:number):[number,number]=>[x+ax*u+az*d,z+az*u-ax*d]
  const door=(plan.doorLeft+plan.doorRight)*.5
  const base=(terrain:Ground)=>terrain(...point(door,-.54))+.095
  const front=(terrain:Ground):ShopFront=>({name,x,z,ax,az,width:1,plan,base:base(terrain)})
  const building:Building=[height,floors,1,3,name,[ring.flat()]]
  return {name,point,base,front,plan,building,view:[...point(door,-2.72),Math.atan2(az,-ax)] as const}
}

export const politicalFlower = storefront(politicalFlowerName,flower,flowerPlan,10.12,3)
export const politicalGacha = storefront(politicalGachaName,gacha,gachaPlan,3.58,1)


export function politicalGateShopFront(name:string,ground:Ground) {
  if (name===elimName) return elim.front(ground)
  if (name===politicalFlowerName) return politicalFlower.front(ground)
  if (name===politicalGachaName) return politicalGacha.front(ground)
}

const flowerBuckets = [
  [3.55,-.43,.32],[4.06,-.49,.34],[4.54,-.41,.30],[6.94,-.40,.29],[7.53,-.47,.35],
] as const
export const politicalFlowerBuckets=flowerBuckets

export const flowerDoorDepth=1.48
export const flowerDoorInset=.11

export function politicalFlowerBucketsBlock(x:number,z:number,y:number,radius:number,ground:Ground) {
  if (x<-501-radius||x>-497+radius||z<310-radius||z>318+radius) return false
  const [sx,sz]=politicalFlower.point(flowerPlan.doorRight,-.06)
  const [ex,ez]=politicalFlower.point(flowerPlan.doorRight-flowerDoorInset,flowerDoorDepth)
  const dx=ex-sx,dz=ez-sz
  const t=Math.min(1,Math.max(0,((x-sx)*dx+(z-sz)*dz)/(dx*dx+dz*dz)))
  if(Math.hypot(x-sx-t*dx,z-sz-t*dz)<.032+radius && y<politicalFlower.base(ground)+2.2)return true
  return flowerBuckets.some(([u,d,size])=>{
    const [a,b]=politicalFlower.point(u,d)
    return Math.hypot(x-a,z-b)<size*.68+radius && y<ground(a,b)+.82
  })
}

// No. 15 replaces the anonymous roof at the same site. The façade extends
// north beyond that roof in the September street panoramas.
export const elimName='고려대로27길 15'
const elimRing=[[-510.8,305.3],[-510.8,296.9],[-519.1,296.9],[-519.1,305.3]] as const
const coffeePlan={
  left:.44,right:8.12,doorLeft:3.28,doorRight:4.43,depth:5.6,floor:.12,soffit:2.68,
  landing:{depth:.34,run:.65,rise:.105},
  obstacles:[
    {left:4.46,right:8.1,near:.06,far:2.6},
    {left:.52,right:2.25,near:.39,far:4.93},
    {left:2.6,right:7.9,near:4.6,far:5.56},
  ],
} satisfies ShopPlan
export const elim=storefront(elimName,elimRing,coffeePlan,13.38,4)
export function elimRoof([,,,,name,[ring]]:Building) {
  return !name && ring.length===8 && ring[0]===-519.1 && ring[1]===305.2 && ring[2]===-510.8 && ring[3]===305.3
}
export const elimFurniture=[
  [1.57,1.09,.39],[.84,1.16,.24],[2.24,1.13,.24],
  [6.98,.67,.38],[7.86,1.01,.39],[7.51,2.09,.20],[8.24,1.56,.20],
] as const
export function elimBlocks(x:number,z:number,y:number,radius:number,ground:Ground) {
  if(x<-513-radius||x>-507+radius||z<296-radius||z>313+radius) return false
  const u=305.3-z,out=x+510.8
  const h=y-elim.base(ground)
  if(h>2.41) return false
  if(u<0 && u>=-7-radius && Math.abs(out-.9*u/7)<.155+radius) return true
  if(Math.abs(u-3.26)<radius+.045 && out>0 && out<.98+radius) return true
  return elimFurniture.some(([a,b,r],i)=>h<(i<3||i>4?1.01:1.98) && Math.hypot(u-a,out-b)<r+radius)
}
export const politicalGateShopBuildings=[politicalFlower.building,politicalGacha.building,elim.building]
