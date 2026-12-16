import type {Building} from './geo'
import type {ShopFront} from './naks-shop-layout'
import {serviceLane} from './chamsari-paving-layout'

export const width=9.54,depth=10.48,split=6.51,door=3.468,y=24.965
export const kongPoint=(u:number,d:number)=>serviceLane(-5.71-d,21.68-u)
const [x,z]=kongPoint(0,0),[a,b]=kongPoint(1,0)
export const kongShop:ShopFront={x,z,ax:a-x,az:b-z,name:'안암로 87-5 · 고품콩',base:y,width:1,
  plan:{left:0,right:width,depth,doorLeft:door-.75,doorRight:door+.75,soffit:3.545,floor:0,obstacles:[]}}
export const kongBlock:Building=[12.71,4,0,0,kongShop.name,[
  [...kongPoint(0,0),...kongPoint(width,0),...kongPoint(width,depth),...kongPoint(0,depth)]
]]
function local(px:number,pz:number){
  const {ax,az}=kongShop
  return [(px-x)*ax+(pz-z)*az,(px-x)*az-(pz-z)*ax]
}
export const tables=[1.518,4.23,6.871].flatMap(d=>[1.399,5.183].map(u=>[u,d]))
export const props=[
  [1.143,-1.027,2.252,1.993],[.39,-2.395,.638,.694],
  [5.366,-.411,1.986,.774],[6.086,-1.409,.735,1.236],
  [6.114,-2.276,1.237,.574],[.216,-2.906,.298,.3],
  [1.934,-2.861,1.242,.436],[7.991,-2.902,1.154,.351],
  [4.414,-1.826,.054,.055],[width+1.04,.069,2.081,.211]
]
export function outsideKong(px:number,pz:number,r:number){
  if(px< -483-r||px> -469+r||pz<647-r||pz>658+r)return false
  const [u,d]=local(px,pz)
  return props.some(([s,t,w,h])=>Math.abs(u-s)<w*.5+r&&Math.abs(d-t)<h*.5+r)
}
export function kongLevel(px:number,pz:number){
  const [u,d]=local(px,pz)
  if(u<0||u>width||d< -2.328||d>depth)return
  if(d<0&&u>split)return
  return d< -2.037?y-.147:y
}
export function allowsKong(px:number,pz:number,h:number,r:number,head:number){
  const [u,d]=local(px,pz)
  if(Math.abs(h-y)>.234||head+h>y+3.26||u<.146+r||u>split-.083-r||d>8.099-r)return false
  if(d<.858+r&&Math.abs(u-door)+r>.613)return false
  return !tables.some(([s,t])=>Math.abs(u-s)<.784+r&&Math.abs(d-t)<1.06+r)
}
