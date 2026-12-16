import type { ShopFront, ShopPlan } from './naks-shop-layout'

export const kuCjLawHall = 'CJ법학관'
const start = [-211.2,-161] as const
const edge = [23.7,21.5] as const
const width = Math.hypot(...edge)
const ax = edge[0]/width
const az = edge[1]/width
export const kuCjLawBays = 7
export const kuLawCafeBay = 4
export const kuLawCafeDoor = (kuLawCafeBay+.54)*width/kuCjLawBays
export const kuLawCafeDoorHalf = .92
export const kuLawCafeFloor = 41.71

export function kuLawCafePoint(u:number,depth:number):[number,number] {
  const station = kuLawCafeDoor+u
  return [start[0]+ax*station+az*depth,start[1]+az*station-ax*depth]
}

const point = kuLawCafePoint(0,0)
const heading = Math.atan2(az,-ax)
export const kuLawCafeView = [...kuLawCafePoint(-.15,-4.45),heading] as const
export const kuLawCafeStreetView = [...kuLawCafePoint(3.3,-10.95),heading+.32] as const
export const kuLawCafeRail = {left:-11.6,right:3.66,depth:-3.73}
export const kuLawCafeSeatView = [...kuLawCafePoint(.13,2.65),heading] as const

export const kuLawCafeCounter = {left:-6.5,right:-3.05,near:4.76,far:6.25}
export const kuLawCafeBooth = {left:4.33,right:5.14,near:3.10,far:9.59}
export const kuLawCafeColumn = {left:3.41,right:3.97,near:6.65,far:7.23}
export const kuLawCafeStudy = {left:6.86,right:9.2,near:6.19,far:11.54}
export const kuLawCafeTables = [
  {left:4.98,right:6.27,near:3.56,far:4.79},
  {left:4.98,right:6.26,near:5.24,far:6.47},
  {left:4.98,right:6.28,near:7.76,far:9.00},
  {left:-5.94,right:-4.67,near:8.47,far:9.89},
  {left:-3.93,right:-2.53,near:8.45,far:9.89},
  {left:-1.95,right:-.52,near:8.45,far:9.89},
  {left:.42,right:2.09,near:8.69,far:10.02},
]
export const kuLawCafeKiosk = {left:-2.57,right:-2.00,near:3.44,far:3.99}

const plan:ShopPlan = {
  left:-7.17,right:9.31,depth:11.78,floor:0,soffit:3.12,
  doorLeft:-kuLawCafeDoorHalf,doorRight:kuLawCafeDoorHalf,
  obstacles:[kuLawCafeCounter,kuLawCafeKiosk,kuLawCafeBooth,kuLawCafeColumn,...kuLawCafeTables,
    {left:6.86,right:6.98,near:6.19,far:7.66},
    {left:6.86,right:6.98,near:9.09,far:11.54},
    {left:6.86,right:9.18,near:6.19,far:6.30},
    {left:7.62,right:8.93,near:7.34,far:11.10},
  ],
}

export function kuLawCafeFront(name:string):ShopFront|undefined {
  if (name!==kuCjLawHall) return
  return {x:point[0],z:point[1],ax,az,width:1,base:kuLawCafeFloor,name,plan}
}

export function kuLawCafeRailBlocks(x:number,z:number,y:number,radius:number,ground:(x:number,z:number)=>number) {
  const dx=x-point[0],dz=z-point[1]
  if (Math.abs(dx)>18 || Math.abs(dz)>15) return false
  const u=dx*ax+dz*az
  const depth=dx*az-dz*ax
  return u>=kuLawCafeRail.left-radius && u<=kuLawCafeRail.right+radius &&
    Math.abs(depth-kuLawCafeRail.depth)<radius+.065 && Math.abs(y-ground(x,z))<1.24
}

export const kuLawCafeLabels = [
  {text:'A TWOSOME PLACE',background:'transparent',ink:'#e5dfd8',width:3.05,height:.3},
  {text:'The Sweetest way to take a break',background:'transparent',ink:'#fff0db',width:4.7,height:.36,artwork:'twosomeScript'},
  {text:'COFFEE & DESSERT',background:'#20201d',ink:'#f6ece0',width:1.32,height:.57,artwork:'twosomeMenu'},
  {text:'TWOSOME',caption:'ORDER HERE',background:'#8a2536',ink:'#fff3ea',width:.37,height:.53},
] as const
