import type {Building} from './geo'
import type {ShopFront} from './naks-shop-layout'
import {serviceLane} from './chamsari-paving-layout'

export const width=7.05,depth=11.9,base=25.24,door=5.071
export const point85=(u:number,d:number)=>serviceLane(-29.84+u,32.73-d)
const [x,z]=point85(0,0),[a,b]=point85(1,0)
export const row85={x,z,ax:a-x,az:b-z,width:1}
export const shop85:ShopFront={...row85,name:'안암로 85 · 안암꼬치 고대안암본점',base,
  plan:{left:0,right:width,depth,doorLeft:door-.51,doorRight:door+.51,soffit:2.38,floor:0,obstacles:[]}}
export const block85:Building=[8.14,2,0,0,shop85.name,[
  [[0,0],[width,0],[width,depth],[0,depth]].flatMap(([u,d])=>point85(u,d))]]
export const tables=[2.07,4.31,6.55,8.79],lampU=6.26
export const lamp85=point85(lampU,-2.87)
function local(px:number,pz:number){
  return [(px-x)*row85.ax+(pz-z)*row85.az,(px-x)*row85.az-(pz-z)*row85.ax]
}
export function outside85(px:number,pz:number,r:number){
  if(Math.abs(px-x)>11+r||Math.abs(pz-z)>11+r)return false
  const [u,d]=local(px,pz)
  return (u> -4.87-r&&u<7.06+r&&Math.abs(d+2.94)<.384+r)||
    (Math.abs(u-7.08)<.47+r&&Math.abs(d+.46)<.46+r)
}
export function level85(px:number,pz:number){
  const [u,d]=local(px,pz)
  if(u>=0&&u<=width&&d>=0&&d<=depth)return base
}
export function allows85(px:number,pz:number,y:number,r:number,h:number){
  if(Math.abs(y-base)>.24||h>2.37)return false
  const [u,d]=local(px,pz)
  if(u<1.74+r||u>width-.14-r||d>10.4-r)return false
  if(d<.21+r&&Math.abs(u-door)+r>.51)return false
  if(d<1.21+r&&Math.abs(u-door-.48)<r+.054)return false
  if(u>5.76-r&&d>1.46-r)return false
  return u>3.87+r||tables.every(v=>Math.abs(d-v)>1.016+r)
}
