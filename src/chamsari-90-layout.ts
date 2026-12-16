import type {Building,Bounds} from './geo'
import type {ShopFront} from './naks-shop-layout'

// Coordinates a,b are metres west and north of the southeast corner.
// The diagonal optical frontage has a 3:4 slope. The restaurant entrance
// faces Chamsari, perpendicular to the narrow southern party wall.
export const bonFrame={x:-550.42,z:400.05,ax:0,az:-1,width:1}
export const bonPoint=(a:number,b:number):[number,number]=>[bonFrame.x-a,bonFrame.z-b]
export const lens90:ShopFront={x:bonFrame.x,z:bonFrame.z-2.68,ax:-.8,az:-.6,width:1,
  name:'고려대로 90 · 고대안경과 본죽',base:28.58,
  plan:{left:0,right:10.2,doorLeft:4.03,doorRight:5.84,soffit:3.08,depth:6.1,floor:0,obstacles:[]}}
export const opticalPoint=(u:number,d:number)=>bonPoint(.8*u+.6*d,2.68+.6*u-.8*d)
export const bonBlock:Building=[11.68,3,0,0,lens90.name,
  [[...bonPoint(0,0),...bonPoint(8.16,0),...bonPoint(8.16,8.8),...bonPoint(0,2.68)]]]
export const bonCut={
  bounds:[bonFrame.x-8.16,bonFrame.z-8.8,bonFrame.x,bonFrame.z] as Bounds,
  planes:[[1,0,bonFrame.x-8.11],[-1,0,-bonFrame.x+.05],[0,-1,-bonFrame.z+.05],
    [.6,.8,.6*lens90.x+.8*lens90.z+.054]] as [number,number,number][],
}
export const flight={base:28.13,count:21,rise:.18,run:.256,start:.73}
export const dining90=flight.base+flight.count*flight.rise
export const step90=(a:number)=>flight.base+flight.rise*Math.max(0,Math.min(flight.count,Math.floor((a-flight.start)/flight.run)+1))
export const tables90=[[3.63,4.27],[5.65,5.72],[7.35,6.88]]
export const cabinets90=[[2.46,3.18,2.36,3.35],[5.41,7.78,2.46,3.13],[7.24,7.94,4.16,7.62]]
export function level90(x:number,z:number,previous:number){
  const a=bonFrame.x-x,b=bonFrame.z-z
  if(a<0||a>8.16||b<0||b>2.68+.75*a)return
  if(b<2.12)return step90(a)
  return previous>dining90-.6?dining90:lens90.base
}
export function passage90(x:number,z:number,y:number,r:number,head:number){
  const a=bonFrame.x-x,b=bonFrame.z-z
  if(a>8.02-r||b<.14+r)return false
  if(b<2.12){
    if((b>2.04-r && a<6.31+r) || (a<.18+r && (b<.36+r || b>1.94-r)))return false
    if(Math.abs(y-step90(a))>.54 || y+head>dining90+2.62)return false
    return b<1.98-r || a>6.31+r
  }
  const d=.6*a-.8*(b-2.68),u=.8*a+.6*(b-2.68)
  if(a<.14+r)return false
  if(y>dining90-.6){
    if(d<.15+r || y+head>dining90+2.72)return false
    if(b<2.19+r && a<6.31+r)return false
    return !tables90.some(([i,j])=>Math.abs(a-i)<.51+r && Math.abs(b-j)<.55+r)
  }
  if(b<2.19+r||Math.abs(y-lens90.base)>.65||y+head>lens90.base+3)return false
  if(d<.16+r && (u<lens90.plan.doorLeft+r || u>lens90.plan.doorRight-r))return false
  return !cabinets90.some(([l,h,n,f])=>a>l-r && a<h+r && b>n-r && b<f+r)
}
