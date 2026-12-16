import type { Building,Point } from './geo'
import type { ShopFront } from './naks-shop-layout'

// Straight frontage between Hana Plaza and the campus steps, positive d points north.
export const sealFrame={x:-300,z:355.86,ax:1,az:0,width:1}
export function sealPoint(u:number,d=0):[number,number]{return [sealFrame.x+u,sealFrame.z-d]}
export const cafeFloor=25.31
const fixture=(left:number,right:number,near:number,far:number)=>({left,right,near,far})
export const cafeFront:ShopFront={...sealFrame,name:'러프오프',base:cafeFloor,plan:{
  left:11.98,right:18.59,doorLeft:13.91,doorRight:15.08,floor:0,depth:4.29,soffit:2.43,
  obstacles:[fixture(12,13.55,.19,2.83),fixture(12.08,18.47,3.21,4.22),
    fixture(16.16,18.49,.32,1.25),fixture(17.61,18.54,1.65,2.8)],
}}
function block(name:string,a:number,b:number,depth:number,h:number,floors:number):Building{
  return [h,floors,0,0,name,[[...sealPoint(a),...sealPoint(b),...sealPoint(b,depth),...sealPoint(a,depth)]]]
}
export const sealBuildings=[
  block('고려대로 115',0,7.08,6.03,10.6,3),block('115 철문',7.08,8.94,5.9,2.35,1),
  block('고려인장 계단',9.18,11.87,4.44,13.5,4),block(cafeFront.name,11.87,18.7,4.44,13.5,4),
]
export function oldSealRoof([h,,,,name,[r]]:Building){
  return !name && h===10.2 && ((r[0]===-293.3 && r[1]===356.2)||(r[0]===-281.3 && r[1]===355.8))
}
export function sealPaving(x:number,z:number){
  const u=x-sealFrame.x,d=sealFrame.z-z
  if(u<0 || u>18.7 || d>0 || d< -4.55)return
  if(u>=11.87 && d>=-.58)return cafeFloor
  if(u>=13.68 && u<=15.29 && d>=-.91)return cafeFloor-.126
  return 25.08+.073*Math.max(0,10-u)
}
export const sealSign=8.73
export const sealPosts=[
  {point:sealPoint(sealSign,-4.19),r:.114},
  ...Array.from({length:48},(_,i)=>({point:sealPoint(i*18.7/47,-4.23),r:.074})),
]
export const sealBeds=[3.36,9.51,16.76]
export function sealTree(p:Point):Point{
  if(p[0]!==4 || (p[2]!==357.3 && p[2]!==357.1))return p
  const i=[-295.3,-289.9,-284.5].indexOf(p[1])
  if(i<0)return p
  const copy:Point=[...p]
  ;[copy[1],copy[2]]=sealPoint(sealBeds[i],-3.52)
  return copy
}

// Ground and upper floors overlap the cafe. Select the mezzanine only
// when entering from the top of the stairs, never from the pavement.
export const sealStair={bottom:25.08,rise:.18,run:.183,count:19,start:.025,left:10.21,right:11.76}
export const sealTop=sealStair.bottom+sealStair.rise*sealStair.count
export const sealCounters=[fixture(12.14,17.27,.17,.72),fixture(12.83,16.68,1.66,2.27),
  fixture(17.77,18.56,.93,4.12),fixture(13.24,16.52,3.82,4.32)]
export const sealEntrance:ShopFront={...sealFrame,base:sealStair.bottom,name:'고려인장 계단',plan:{
  left:sealStair.left,right:sealStair.right,doorLeft:10.57,doorRight:11.71,depth:4.32,soffit:6,floor:0,obstacles:[],
}}
export function sealInteriorFloor(x:number,z:number,previous:number){
  const u=x-sealFrame.x,d=sealFrame.z-z,s=sealStair
  if(d<0 || d>4.32 || u<s.left || u>18.56)return
  if(u<=s.right)return s.bottom+s.rise*Math.max(0,Math.min(s.count,1+Math.floor((d-s.start)/s.run)))
  if(previous>sealTop-.78)return sealTop
}
export function sealInteriorPassage(x:number,z:number,y:number,r:number,headroom:number){
  const u=x-sealFrame.x,d=sealFrame.z-z,s=sealStair
  if(r>.35 || u-r<s.left || u+r>18.56 || d+r>4.32 || y+headroom>sealTop+2.82)return false
  if(u+r>s.right && u-r<11.98 && d-r<2.937)return false
  if(u>s.right && (Math.abs(y-sealTop)>.25 || d-r<.12))return false
  if(d-r<.09 && (u-r<sealEntrance.plan.doorLeft || u+r>sealEntrance.plan.doorRight))return false
  return !sealCounters.some(o=>u+r>o.left && u-r<o.right && d+r>o.near && d-r<o.far)
}
