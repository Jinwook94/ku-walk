import { tacoFrame,tacoUnits } from './ku-goryeodae-100-layout'
import type { ShopFront } from './naks-shop-layout'

export const salonStair={left:24.735,right:26.187,base:tacoUnits[2].y,count:19,rise:.181,run:.252,start:1.163}
export const salonFloor=salonStair.base+salonStair.count*salonStair.rise
export const salonDoor:ShopFront={...tacoFrame,name:'비바헤어 계단',base:salonStair.base,plan:{
  left:23.87,right:26.187,doorLeft:24.77,doorRight:26.14,depth:7.43,soffit:6.94,floor:0,obstacles:[],
}}
const unit=(left:number,right:number,near:number,far:number)=>({left,right,near,far})
export const salonSeats=[27.59,29.24,30.89,32.54,34.19,35.84]
export const salonCabinets=[
  unit(26.63,28.24,3.44,4.28),unit(28.89,35.04,6.7,7.43),
  ...salonSeats.map(x=>unit(x-.509,x+.509,.256,1.986)),
  ...[30.34,32.22,34.1].map(x=>unit(x-.44,x+.44,3.431,5.012)),
]
function local(x:number,z:number){
  const {ax,az}=tacoFrame,a=x-tacoFrame.x,b=z-tacoFrame.z
  return [ax*a+az*b,az*a-ax*b]
}
export function salonHeight(x:number,z:number,previous:number){
  const [u,d]=local(x,z),s=salonStair
  if(u<23.87 || d<0 || d>7.43 || u>37.21)return
  if(u<s.left)return d<s.start?s.base:undefined
  if(u<=s.right)return s.base+s.rise*Math.min(s.count,Math.max(0,Math.floor((d-s.start)/s.run)+1))
  if(previous>salonFloor-.69)return salonFloor
}
export function salonPassage(x:number,z:number,y:number,r:number,headroom:number){
  const [u,d]=local(x,z),s=salonStair
  if(r>.35 || u-r<23.87 || u+r>37.21 || d+r>7.43 || y+headroom>salonFloor+3.41)return false
  if(d-r<.094 && (u-r<24.77 || u+r>26.14))return false
  if(d+r>s.start-.062 && u-r<s.left)return false
  if(u+r>s.right && u-r<26.48 && d-r<5.52)return false
  if(u>s.right && (Math.abs(y-salonFloor)>.26 || d-r<.257))return false
  return !salonCabinets.some(b=>u+r>b.left && u-r<b.right && d+r>b.near && d-r<b.far)
}
