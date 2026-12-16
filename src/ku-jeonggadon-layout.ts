import type { Building } from './geo'
import { shopTerrainOpening } from './naks-shop-layout'

type Ground=(x:number,z:number)=>number
// d follows the centre of the stone stair up from the lane. The two edges
// converge between the north corner of the florist and the café patio.
const x=-501.5,z=304.9,ax=.35,az=Math.sqrt(1-ax*ax)
export const jeongYaw=Math.atan2(az,-ax)
export const jeongNormal=[-az,0,ax] as const
export function jeongPoint(u:number,d:number):[number,number]{
  return [x+ax*u+az*d,z+az*u-ax*d]
}
function local(px:number,pz:number){
  return [(px-x)*ax+(pz-z)*az,(px-x)*az-(pz-z)*ax]
}
export const jeongName='정가돈'
export const jeongMenuPost={u:.94,d:-1.79}
export const hill={start:1.52,count:18,run:.49,rise:.163,half:.56}
export const house={front:13.42,back:18.72,left:-4.62,right:1.49,door:.62,height:3.16}
const {front,back,left,right}=house
const ring=[jeongPoint(left,front),jeongPoint(right,front),jeongPoint(right,back),jeongPoint(left,back)]
export const jeongBuilding:Building=[house.height,1,1,3,jeongName,[ring.flat()]]
export const jeongOpening=shopTerrainOpening({x,z,ax,az,width:1},left,right,front,back)
export const jeongBase=(ground:Ground)=>ground(...jeongPoint(0,0))+.129
export const landing=hill.count*hill.rise
export const jeongFloor=landing+.152
export const uphillLeft=(d:number)=>Math.max(-3.32+.19*d,-3.32)
export const uphillRight=(d:number)=>3.24-.24*d
export const jeongTables=[[-3.64,14.43],[-2.03,14.43],[-3.64,16.42],[-2.03,16.42]] as const
export function uphillRise(d:number,stairs:boolean){
  const index=(d-hill.start)/hill.run
  return Math.min(hill.count,Math.max(0,stairs?Math.floor(index)+1:index))*hill.rise
}
export function jeongSurface(px:number,pz:number,ground:Ground){
  if(px< -505||px> -482||pz<292||pz>309)return
  const [u,d]=local(px,pz)
  if(d<-.38||d>back)return
  if(d>=10.62){
    if(u<(d<12.84?-2.32:left)||u>right)return
    return jeongBase(ground)+(d>front-.51&&u>-.91?jeongFloor:landing)
  }
  if(u<uphillLeft(d)||u>uphillRight(d))return
  return jeongBase(ground)+uphillRise(d,Math.abs(u)<hill.half)
}
export function jeongPassage(px:number,pz:number,y:number,r:number,head:number,ground:Ground){
  const [u,d]=local(px,pz),h=y-jeongBase(ground)-jeongFloor
  if(h<-.23||h+head>2.5||d>back-.86-r||u<left+.14+r||u>right-.18-r)return false
  if(d<front+.15+r&&Math.abs(u)>house.door-r)return false
  if(u>.76-r&&d>front+.51-r)return false
  return !jeongTables.some(([a,b])=>Math.abs(u-a)<.41+r&&Math.abs(d-b)<.78+r)
}
export function jeongBlocks(px:number,pz:number,y:number,r:number,ground:Ground){
  if(px< -505||px> -485||pz<295||pz>309)return false
  const [u,d]=local(px,pz)
  if(d< -2.03-r||d>front+r||y>jeongBase(ground)+6.1)return false
  if(d<10.61 && d>.37 && Math.abs(u-uphillLeft(d))<r+.09)return true
  if(d>10.64 && (Math.abs(u-(d<12.84?-2.32:left))<r+.07||Math.abs(u-right)<r+.07))return true
  if(d>=10.62-r && d<10.62 && (u<uphillLeft(10.62)||u>uphillRight(10.62)))return true
  if(d>=12.84-r && d<12.84 && u< -2.32)return true
  return Math.hypot(u+2.72,d-.31)<.22+r || (Math.abs(u-jeongMenuPost.u)<.37+r&&Math.abs(d-jeongMenuPost.d)<r+.13) ||
    (Math.abs(u+1.17)<r+.27 && Math.abs(d+.88)<r+.24) ||
    (d>front-.72-r && Math.abs(Math.abs(u)-.99)<.23+r)
}
