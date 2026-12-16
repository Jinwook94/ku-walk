import rearAlley from './ku-rear-alley.json'
import { shopTerrainOpening } from './naks-shop-layout'

export const darlingName=rearAlley.darlingHouse.building
const [[x,z],[nx,nz]]=rearAlley.darlingHouse.footprint
export const darlingWidth=Math.hypot(nx-x,nz-z)
const ax=(nx-x)/darlingWidth,az=(nz-z)/darlingWidth
const frame={x,z,ax,az,width:darlingWidth}
export const darlingNormal=[-az,ax] as const
export const rearShop={left:2.66,right:7.79,door:3.65,opening:1.16,far:6.72}
export const darlingTables=[{left:4.01,right:5.17,near:.45,far:1.14},{left:6.04,right:7.18,near:.46,far:1.18}]
export const darlingCounter={left:4.54,right:7.13,near:3.86,far:4.49}
export const darlingMachine={left:6.88,right:7.56,near:1.66,far:2.46}
const shopFixtures=[darlingMachine,darlingCounter]
type Ground=(x:number,z:number)=>number

export function darlingPoint(u:number,d:number):[number,number] {
  return [x+ax*u+az*d,z+az*u-ax*d]
}

function local(px:number,pz:number) {
  const a=px-x,b=pz-z
  return [a*ax+b*az,a*az-b*ax] as const
}

export const darlingOpening=shopTerrainOpening(frame,rearShop.left/darlingWidth,rearShop.right/darlingWidth,.03,rearShop.far)
export const darlingStreetPole=[-502.91,327.08] as const

export function darlingFloor(u:number,ground:Ground) {
  return ground(...darlingPoint(u,-.87))+.14
}

export function darlingSurface(px:number,pz:number,ground:Ground) {
  const [u,d]=local(px,pz)
  if (u<0 || u>darlingWidth) return undefined
  if (d>=-.89 && d<=.13) return darlingFloor(u,ground)
  if (u>=rearShop.left && u<=rearShop.right && d>=0 && d<=rearShop.far) return darlingFloor(rearShop.door,ground)
  return undefined
}

export function darlingShopPassage(px:number,pz:number,feet:number,radius:number,head:number,ground:Ground) {
  const [u,d]=local(px,pz)
  if (u<rearShop.left+radius || u>rearShop.right-radius || d<-.34-radius || d>rearShop.far-radius) return false
  const floor=darlingFloor(rearShop.door,ground)
  if (feet<floor-.19 || feet+head>floor+2.50) return false
  if (d<radius+.07 && Math.abs(u-rearShop.door)+radius>=rearShop.opening*.5) return false
  return !shopFixtures.some(({left,right,near,far})=>Math.hypot(Math.max(0,left-u,u-right),Math.max(0,near-d,d-far))<=radius)
}

export function darlingStreetBlocks(px:number,pz:number,feet:number,radius:number,head:number,ground:Ground) {
  const [u,d]=local(px,pz)
  if (u<0 || u>darlingWidth || d<-.65-radius || d>.12+radius) return false
  const floor=darlingFloor(u,ground)
  if (feet>=floor+2.91 || feet+head<=floor-.14) return false
  return Math.abs(u-rearShop.door)+radius>=rearShop.opening*.5 && d>-.09-radius
}
