import type { Bounds } from './geo'
import type { ShopFront, ShopPlan } from './naks-shop-layout'

export type JongamShopBuilding = 'dolchae' | 'pacem'

export function jongamShopBuilding([left,near,right,far]:Bounds):JongamShopBuilding|undefined {
  if (Math.abs(left+105.9)<.12 && Math.abs(near+274.5)<.12 && Math.abs(right+93.4)<.12 && Math.abs(far+262.9)<.12) return 'dolchae'
  if (Math.abs(left+94.1)<.12 && Math.abs(near+285.9)<.12 && Math.abs(right+77)<.12 && Math.abs(far+269.7)<.12) return 'pacem'
}

export const dolchae = {
  start:[-102.6,-262.9], end:[-93.4,-266.8],
  floor:26.39, shopLeft:.24, shopRight:6.89, doorLeft:2.06, doorRight:3.60, depth:6.92,
} as const

const width=Math.hypot(dolchae.end[0]-dolchae.start[0],dolchae.end[1]-dolchae.start[1])
const ax=(dolchae.end[0]-dolchae.start[0])/width
const az=(dolchae.end[1]-dolchae.start[1])/width
export const dolchaeNormal:[number,0,number]=[-az,0,ax]
export const dolchaeWidth=width
export const dolchaeHeight=12.80

export function dolchaePoint(u:number,depth=0):[number,number] {
  return [dolchae.start[0]+ax*u+az*depth,dolchae.start[1]+az*u-ax*depth]
}

export const dolchaeCoolers = [
  {left:3.86,right:5.16,near:-.92,far:-.12},
  {left:5.20,right:6.60,near:-.92,far:-.12},
] as const

export const dolchaeShelves = [
  {left:.28,right:.91,near:1.76,far:5.92},
  {left:3.48,right:4.36,near:2.48,far:5.20},
  {left:4.81,right:5.90,near:1.55,far:2.58},
  {left:.40,right:6.82,near:6.15,far:6.91},
  {left:6.18,right:6.83,near:3.16,far:6.12},
] as const

const plan:ShopPlan={
  left:dolchae.shopLeft,right:dolchae.shopRight,
  doorLeft:dolchae.doorLeft,doorRight:dolchae.doorRight,
  floor:0,soffit:2.64,depth:dolchae.depth,obstacles:dolchaeShelves,
  landing:{depth:.16,run:.59,rise:.19},
}

export const dolchaeGsName='GS25 고대종암점'
export function dolchaeGsFront():ShopFront {
  return {x:dolchae.start[0],z:dolchae.start[1],ax,az,width:1,base:dolchae.floor,name:dolchaeGsName,plan}
}

export function dolchaeCoolersBlock(x:number,z:number,y:number,radius:number) {
  if (y<dolchae.floor-.45 || y>dolchae.floor+1.12) return false
  const dx=x-dolchae.start[0],dz=z-dolchae.start[1]
  const u=dx*ax+dz*az,d=dx*az-dz*ax
  return dolchaeCoolers.some(({left,right,near,far})=>
    u>left-radius && u<right+radius && d>near-radius && d<far+radius)
}

const heading=Math.atan2(az,-ax)
export const dolchaeStoreView=[...dolchaePoint(4.85,-7.06),heading-.055] as const
export const dolchaeDoorView=[...dolchaePoint(2.82,-1.82),heading] as const
export const pacemExteriorView=[-69.7,-283.1,-1.1205] as const

export const jongamShopWall = {
  start:[-103.15,-247.87],end:[-72.24,-270.56],height:1.86,
} as const
const wallDx=jongamShopWall.end[0]-jongamShopWall.start[0]
const wallDz=jongamShopWall.end[1]-jongamShopWall.start[1]
export const jongamShopWallLength=Math.hypot(wallDx,wallDz)
const wallX=wallDx/jongamShopWallLength,wallZ=wallDz/jongamShopWallLength
export const jongamShopWallNormal:[number,0,number]=[wallZ,0,-wallX]

export function jongamShopWallPoint(station:number,depth=0):[number,number] {
  return [jongamShopWall.start[0]+wallX*station-wallZ*depth,jongamShopWall.start[1]+wallZ*station+wallX*depth]
}

export function jongamShopWallBlocks(x:number,z:number,y:number,radius:number,terrain:(x:number,z:number)=>number) {
  const dx=x-jongamShopWall.start[0],dz=z-jongamShopWall.start[1]
  const station=dx*wallX+dz*wallZ,depth=dz*wallX-dx*wallZ
  if (station< -radius || station>jongamShopWallLength+radius || depth<-.08-radius || depth>.38+radius) return false
  const foot=terrain(...jongamShopWallPoint(station))+.11
  return y>=foot-.30 && y<foot+jongamShopWall.height+.91
}
