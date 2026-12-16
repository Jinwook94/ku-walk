import type { Building } from './geo'
import type { ShopFront } from './naks-shop-layout'

const origin=[13.58,-405.61] as const
const span=[-16.68,5.01] as const
export const wonhwaWidth=Math.hypot(...span)
const ax=span[0]/wonhwaWidth,az=span[1]/wonhwaWidth
export const wonhwaNormal:[number,0,number]=[-az,0,ax]
export const wonhwaDepth=12.35
export const wonhwaHeight=18.5
export const wonhwaName='원화빌딩'

export function wonhwaPoint(u:number,d=0):[number,number] {
  return [origin[0]+ax*u+az*d,origin[1]+az*u-ax*d]
}

const shape=[wonhwaPoint(0),wonhwaPoint(wonhwaWidth),wonhwaPoint(wonhwaWidth,wonhwaDepth),
  wonhwaPoint(0,wonhwaDepth)].flat()
export const wonhwaBuilding:Building=[wonhwaHeight,6,0,5,wonhwaName,[shape]]
const oldRoof=[15.9,-395.8,13,-405.4,-3.1,-400.5,-.1,-390.9]
export function isWonhwaRoof([height,,,,name,[ring]]:Building) {
  return height===18.5 && !name && ring.length===oldRoof.length && ring.every((coordinate,index)=>coordinate===oldRoof[index])
}

export const kmartRoom={left:4.26,right:14.73,depth:11.51,doorLeft:10.67,doorRight:13.59,soffit:2.82} as const
export const kmartShelves=[
  {left:4.42,right:5.19,near:1.11,far:9.02},
  {left:6.40,right:7.26,near:2.37,far:8.34},
  {left:8.86,right:9.68,near:2.89,far:8.83},
  {left:13.16,right:14.60,near:3.11,far:9.44},
] as const
export const kmartCounter={left:10.04,right:11.72,near:1.93,far:2.82} as const
export const kmartFridges=[
  {left:4.44,right:8.34,near:10.50,far:11.44},
  {left:13.70,right:14.61,near:.03,far:1.73},
] as const
export const kmartChest={left:9.92,right:11.47,near:8.43,far:9.38} as const

export const kmartStreetShelves=[
  {left:4.65,right:7.30,near:-1.12,far:-.04},
  {left:7.52,right:10.21,near:-1.17,far:.06},
] as const
export const kmartCrates=[
  {left:5.08,right:10.26,near:-1.77,far:-1.12},
  {left:10.08,right:10.48,near:-2.57,far:-1.94},
  {left:13.94,right:15.03,near:-2.37,far:-1.08},
] as const
export const kmartScooter={left:15.57,right:17.61,near:-2.32,far:-1.47} as const

export function kmartFloor(terrain:(x:number,z:number)=>number) {
  return terrain(...wonhwaPoint(12.04,-.25))+.218
}

export function kmartFront(terrain:(x:number,z:number)=>number):ShopFront {
  return {
    x:origin[0],z:origin[1],ax,az,width:1,base:kmartFloor(terrain),name:'성북K마트',
    plan:{...kmartRoom,floor:0,landing:{depth:.18,run:.28,rise:.105},
      obstacles:[...kmartShelves,kmartCounter,kmartChest,...kmartFridges,...kmartStreetShelves]},
  }
}

export function kmartBlocks(x:number,z:number,y:number,radius:number,terrain:(x:number,z:number)=>number) {
  if(x< -7 || x>15 || z< -409 || z> -395 || y>terrain(x,z)+1.40 || y<terrain(x,z)-.30) return false
  const dx=x-origin[0],dz=z-origin[1],u=dx*ax+dz*az,d=dx*az-dz*ax
  return [...kmartStreetShelves,...kmartCrates,kmartScooter].some(box=>
    u+radius>box.left && u-radius<box.right && d+radius>box.near && d-radius<box.far)
}

const heading=Math.atan2(az,-ax)
export const kmartStreetView=[...wonhwaPoint(19.04,-15.33),.67] as const
export const kmartDoorView=[...wonhwaPoint(12.13,-3.61),heading] as const
export const kmartRoomView=[...wonhwaPoint(12.14,1.35),heading+.18] as const
