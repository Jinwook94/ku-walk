import type { Building } from './geo'
import { shopTerrainOpening } from './naks-shop-layout'

type Ground = (x:number,z:number)=>number

export const goryeodae103Name='고려대로 103'
const origin=[-421.93,363.54] as const
const end=[-407.64,363.38] as const
export const goryeodae103Width=Math.hypot(end[0]-origin[0],end[1]-origin[1])
const ax=(end[0]-origin[0])/goryeodae103Width
const az=(end[1]-origin[1])/goryeodae103Width
export const goryeodae103Out=[-az,0,ax] as const
export const goryeodae103Depth=10.23
export const goryeodae103Roof=11.85

export function goryeodae103Point(u:number,d:number):[number,number] {
  return [origin[0]+u*ax+d*az,origin[1]+u*az-d*ax]
}

const ring=[[0,0],[goryeodae103Width,0],[goryeodae103Width,goryeodae103Depth],[0,goryeodae103Depth]]
export const goryeodae103Building:Building=[goryeodae103Roof,3,1,3,goryeodae103Name,[ring.flatMap(([u,d])=>goryeodae103Point(u,d))]]

export const fromzeroStairs={left:.59,right:2.68,start:.31,run:.27,count:16,rise:.164,end:6.85}
export const fromzeroRoom={left:.26,right:13.95,near:4.66,far:9.94,openingLeft:3.76,openingRight:5.61}
export const ultraRoom={left:3.37,right:13.39,far:7.66,doorLeft:6.79,doorRight:8.51,floor:.19}
export const ultraRacks=[
  {left:3.57,right:4.61,near:.74,far:6.98},
  {left:9.48,right:10.32,near:1.42,far:6.04},
  {left:11.99,right:13.08,near:.66,far:5.56},
  {left:10.11,right:12.93,near:6.52,far:7.1},
]
const firstTread=.128
export const fromzeroTread=(step:number)=>firstTread-step*fromzeroStairs.rise
export const fromzeroOpening=shopTerrainOpening({x:origin[0],z:origin[1],ax,az,width:1},
  .20,14.10,.025,10.0)

export function goryeodae103Base(ground:Ground) {
  return ground(...goryeodae103Point(1.66,-.41))+.148
}

export const fromzeroFloor=(ground:Ground)=>goryeodae103Base(ground)+fromzeroTread(fromzeroStairs.count)
export const ultraFloor=(ground:Ground)=>goryeodae103Base(ground)+ultraRoom.floor

export function goryeodae103View(u:number,d:number,targetU:number,targetD:number) {
  const [x,z]=goryeodae103Point(u,d),[tx,tz]=goryeodae103Point(targetU,targetD)
  return [x,z,Math.atan2(tx-x,tz-z)] as const
}

function local(x:number,z:number) {
  const dx=x-origin[0],dz=z-origin[1]
  return [dx*ax+dz*az,dx*az-dz*ax]
}

function nearby(x:number,z:number) {
  return x>-424 && x<-405 && z>351 && z<365
}

function stairLevel(d:number) {
  const {start,run,count}=fromzeroStairs
  const index=Math.max(0,Math.min(count,Math.floor((d-start)/run)+1))
  return fromzeroTread(index)
}

export function goryeodae103Surface(x:number,z:number,previous:number,ground:Ground) {
  if(!nearby(x,z)) return
  const [u,d]=local(x,z),stairs=fromzeroStairs,room=fromzeroRoom
  const base=goryeodae103Base(ground)
  if(u>stairs.left && u<stairs.right && d>=-.24 && d<stairs.end) {
    const level=base+stairLevel(d)
    if(previous<level+.62) return level
  }
  if(previous<base-1.74 && u>room.left && u<room.right && d>=room.near && d<room.far) return fromzeroFloor(ground)
  if(previous>base-.4 && u>ultraRoom.left && u<ultraRoom.right && d>-.23 && d<ultraRoom.far) return ultraFloor(ground)
}

function overlaps(u:number,d:number,r:number,box:(typeof ultraRacks)[number]) {
  return u+r>box.left && u-r<box.right && d+r>box.near && d-r<box.far
}

export function goryeodae103Allows(x:number,z:number,feet:number,r:number,head:number,ground:Ground) {
  if(!nearby(x,z)) return false
  const [u,d]=local(x,z),stairs=fromzeroStairs,room=fromzeroRoom,shop=ultraRoom
  const y=feet-goryeodae103Base(ground)
  if(y>-.39 && y+head<2.71 && u-r>shop.left && u+r<shop.right && d+r<shop.far &&
     (d-r>.14 || (u-r>shop.doorLeft && u+r<shop.doorRight))) {
    return !ultraRacks.some(box=>overlaps(u,d,r,box))
  }
  if(d>=-.31-r && d<stairs.end-r && u-r>stairs.left+.11 && u+r<stairs.right-.11 && y+head<2.70 &&
     Math.abs(y-stairLevel(d))<.42) return true
  if(y<-2.08 && y+head<-.12 && u-r>room.left && u+r<room.right && d-r>room.near && d+r<room.far) {
    const crossesPartition=d-r<6.18 && d+r>6.05 && u+r>stairs.right
    return !crossesPartition || (u-r>room.openingLeft && u+r<room.openingRight)
  }
  return false
}
