import type { Building } from './geo'
import type { ShopFront } from './naks-shop-layout'
import { bukaksan31Point } from './ku-bukaksan-31-crossing-layout'

export const jungang13Name='중앙빌딩'
export const jungang13Width=14.55
export const jungang13Depth=12.64
export const jungang13Height=16.1
export const jungang13Cut={u:2.37,d:2.31} as const
const east=18.49,north=-4.23
const ax=-.9604,az=.2786
const cornerStart=jungang13Width-jungang13Cut.u
export const achimDoorWidth=Math.hypot(jungang13Cut.u,jungang13Cut.d)
const cornerAx=jungang13Cut.u/achimDoorWidth,cornerAz=jungang13Cut.d/achimDoorWidth

export function jungang13Point(u:number,d=0):[number,number] {
  return bukaksan31Point(east-u,north-d)
}

export function achimDoorPoint(u:number,d=0):[number,number] {
  return jungang13Point(cornerStart+cornerAx*u-cornerAz*d,cornerAz*u+cornerAx*d)
}

const [x0,z0]=jungang13Point(0)
const front={x:x0,z:z0,ax,az,width:1}
const outline=[
  jungang13Point(0),jungang13Point(cornerStart),jungang13Point(jungang13Width,jungang13Cut.d),
  jungang13Point(jungang13Width,jungang13Depth),jungang13Point(0,jungang13Depth),
].flat()
export const jungang13Building:Building=[jungang13Height,5,0,5,jungang13Name,[outline]]
const oldRoof=[-15.2,-385.8,-4.1,-389.8,-8.2,-400.9,-19.2,-396.8]
export function isJungang13Roof([height,,,,name,[ring]]:Building) {
  return height===10.2 && !name && ring.length===oldRoof.length && ring.every((value,i)=>value===oldRoof[i])
}

export const muaRoom={left:2.92,right:7.23,depth:10.92,doorLeft:4.41,doorRight:5.88,floor:0,soffit:2.77} as const
export const muaTables=[
  {left:3.04,right:4.215,near:1.58,far:3.17},
  {left:3.04,right:4.21,near:3.44,far:5.06},
  {left:3.04,right:4.19,near:5.38,far:7.02},
  {left:5.79,right:7.12,near:2.24,far:3.87},
  {left:5.89,right:7.12,near:4.12,far:5.77},
  {left:5.91,right:7.12,near:6.10,far:7.73},
] as const
export const muaService={left:6.06,right:7.20,near:8.45,far:10.68} as const

export function muaEntryFloor(terrain:(x:number,z:number)=>number) {
  return terrain(...jungang13Point(5.15,-.21))+.22
}

export function muaFront(terrain:(x:number,z:number)=>number):ShopFront {
  return {...front,name:'무아국수집',base:muaEntryFloor(terrain),
    plan:{...muaRoom,obstacles:[...muaTables,muaService],landing:{depth:.28,run:.33,rise:.11}}}
}

export const achimDoor={left:.91,right:2.40} as const
export const achimRoom={left:7.38,right:14.31,depth:11.92,soffit:2.79} as const
export const achimTables=[
  {left:7.66,right:9.36,near:1.14,far:2.64},
  {left:7.66,right:9.36,near:3.02,far:4.55},
  {left:7.66,right:9.36,near:4.81,far:6.22},
  {left:11.52,right:13.25,near:4.61,far:6.12},
  {left:11.52,right:13.25,near:6.47,far:7.99},
  {left:11.53,right:13.26,near:8.42,far:9.91},
] as const
export const achimService={left:10.08,right:13.92,near:10.05,far:11.86} as const
export const achimStair={left:8.13,right:9.49,near:7.31,tread:.238,riser:.168,steps:16} as const
export const achimLowerY=-achimStair.riser*achimStair.steps
export const achimStairEnd=achimStair.near+achimStair.steps*achimStair.tread
export const achimBasement={left:.33,right:14.23,near:2.57,far:12.38,soffit:-.31} as const
export const achimLowerTables=Array.from({length:4},(_,row)=>{
  const left=.96+row*3.17
  return [
    {left,right:left+1.69,near:3.31,far:6.38},
    {left,right:left+1.69,near:6.79,far:9.85},
  ]
}).flat().filter(table=>table.right<achimStair.left-.20 || table.left>achimStair.right+.20 || table.far<achimStair.near-.28)
export const achimLowerRear={left:.99,right:7.66,near:10.50,far:11.83} as const

export function achimEntryFloor(terrain:(x:number,z:number)=>number) {
  return terrain(...achimDoorPoint(1.64,-.24))+.24
}

function local(x:number,z:number) {
  const dx=x-x0,dz=z-z0,u=dx*ax+dz*az,d=dx*az-dz*ax
  return {u,d,s:(u-cornerStart)*cornerAx+d*cornerAz,entry:(cornerStart-u)*cornerAz+d*cornerAx}
}

type Box={left:number;right:number;near:number;far:number}
function overlaps(u:number,d:number,r:number,box:Box) {
  return u+r>box.left && u-r<box.right && d+r>box.near && d-r<box.far
}

function inBasement(u:number,d:number,r:number) {
  const {left,right,near,far}=achimBasement
  return u-r>=left && u+r<=right && d-r>=near && d+r<=far
}

function achimTread(d:number) {
  const count=Math.max(0,Math.min(achimStair.steps,1+Math.floor((d-achimStair.near)/achimStair.tread)))
  return -count*achimStair.riser
}

export function achimSurface(x:number,z:number,previous:number,base:number) {
  const {u,d,s,entry}=local(x,z),y=previous-base
  const stair=u>=achimStair.left && u<=achimStair.right && d>=achimStair.near && d<achimStairEnd
  if(stair) {
    const level=achimTread(d)
    if(y>=level-.42 && y<=level+.40) return base+level
    if(y<achimLowerY+.23 && d>achimStairEnd-1.14) return base+achimLowerY
    return
  }
  if(y<achimLowerY+.55 && inBasement(u,d,0)) return base+achimLowerY
  if(y<-.54 || y>.5) return
  if(u>=achimRoom.left && u<=achimRoom.right && d>=0 && d<=achimRoom.depth && entry>=0) return base
  if(s>=achimDoor.left && s<=achimDoor.right && entry>-.50 && entry<0) {
    return base+Math.min(0,entry+.22)*.48
  }
}

export function achimAllows(x:number,z:number,y:number,radius:number,headroom:number,base:number) {
  const {u,d,s,entry}=local(x,z),relative=y-base
  const stair=u-radius>=achimStair.left && u+radius<=achimStair.right &&
    d>=achimStair.near-radius-.10 && d<=achimStairEnd+radius+.12
  if(stair && Math.abs(relative-achimTread(d))<.43 && relative+headroom<achimRoom.soffit) return true
  if(relative<-.66) {
    if(relative+headroom>achimBasement.soffit || !inBasement(u,d,radius)) return false
    if(u+radius>achimStair.left && u-radius<achimStair.right && d+radius>achimStair.near && d<achimStairEnd-1.21) return false
    return ![...achimLowerTables,achimLowerRear].some(table=>overlaps(u,d,radius,table))
  }
  if(relative<-.57 || relative+headroom>achimRoom.soffit || u-radius<achimRoom.left ||
    u+radius>achimRoom.right || d+radius>achimRoom.depth || d<-radius || entry< -radius-.03) return false
  if(entry<radius+.075 && (s-radius<achimDoor.left+.02 || s+radius>achimDoor.right-.02)) return false
  if(d<radius && entry>radius+.075) return false
  if(!stair && u+radius>achimStair.left && u-radius<achimStair.right &&
    d+radius>achimStair.near && d-radius<achimStairEnd) return false
  return ![...achimTables,achimService].some(table=>overlaps(u,d,radius,table))
}

export const achimBasementCut={...front,left:achimBasement.left,right:achimBasement.right,near:achimBasement.near,far:achimBasement.far}
const muaHeading=Math.atan2(az,-ax)
const achimHeading=Math.atan2(-ax*cornerAz+az*cornerAx,-az*cornerAz-ax*cornerAx)
export const jungang13StreetView=[...jungang13Point(27.19,-5.45),1.51] as const
export const muaDoorView=[...jungang13Point(5.125,-2.20),muaHeading] as const
export const muaDiningView=[...jungang13Point(5.17,1.27),muaHeading] as const
export const achimDoorView=[...achimDoorPoint(1.64,-2.16),achimHeading] as const
export const achimDiningView=[...achimDoorPoint(1.64,1.22),achimHeading+.21] as const
export const achimLowerView=[...jungang13Point(10.06,11.53),2.45] as const
