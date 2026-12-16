import type { Building } from './geo'
import type { ShopFront } from './naks-shop-layout'

export const frame56={x:-555.44,z:76.4,ax:.058,az:Math.sqrt(1-.058**2),width:1}
export function point56(u:number,d=0):[number,number]{
  const {x,z,ax,az}=frame56
  return [x+ax*u+az*d,z+az*u-ax*d]
}
const rack=(left:number,right:number,near:number,far:number)=>({left,right,near,far})
export const store56:ShopFront={...frame56,name:'GS25 고대개운점',base:34.51,plan:{
  left:.12,right:8.26,depth:6.69,doorLeft:2.48,doorRight:4.16,floor:0,soffit:2.55,
  obstacles:[rack(.14,1.06,.16,5.93),rack(1.07,8.23,5.8,6.66),rack(5.08,8.22,.15,1.24),
    rack(1.96,2.49,2.13,4.67),rack(3.98,4.51,2.13,4.67),rack(6.14,6.67,2.13,4.67)],
}}
export const laundry56:ShopFront={...frame56,name:'런드리익스프레스 후문점',base:33.92,plan:{
  left:8.52,right:11.96,depth:6.69,doorLeft:8.68,doorRight:10.07,floor:0,soffit:2.55,
  obstacles:[rack(10.88,11.93,.17,5.86),rack(8.55,10.86,5.71,6.6),rack(8.54,9.16,2.2,4.49)],
}}
function room(name:string,l:number,r:number):Building{
  return [12.77,4,0,0,name,[[...point56(l),...point56(r),...point56(r,7.13),...point56(l,7.13)]]]
}
export const row56=[room(store56.name,0,8.39),room(laundry56.name,8.39,12.09),room('개운사길 56 현관',12.09,14.41)]
export const bollards56=[.31,5.77,10.93,13.86]
export function paving56(x:number,z:number){
  const {ax,az}=frame56,px=x-frame56.x,pz=z-frame56.z
  const u=px*ax+pz*az,d=px*az-pz*ax
  if(u<0||u>14.41||d>0||d< -3.14)return
  const y=u<8.39?store56.base:laundry56.base
  if(d>=-1.34)return y
  return y-.572*(-1.34-d)/1.8
}

export function display56Blocks(x:number,z:number,r:number){
  const {ax,az}=frame56,px=x-frame56.x,pz=z-frame56.z
  const u=px*ax+pz*az,d=px*az-pz*ax
  return u+r>4.84 && u-r<8.29 && d+r> -1.15 && d-r<0
}
