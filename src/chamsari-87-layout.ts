import type {Building,Point} from './geo'
import type {ShopFront} from './naks-shop-layout'
import {serviceLane} from './chamsari-paving-layout'

export const width=17.28,depth=9.194,bays=6.832,lobby=14.413
export const base=25.236
export const floor87=(n:number)=>base+(n?3.563+(n-1)*3.015:0)
export const point87=(u:number,d:number)=>serviceLane(-22.18+u,32.23-d)
const [x,z]=point87(0,0),[a,b]=point87(1,0)
export const row87={x,z,ax:a-x,az:b-z,width:1}
export const shop87:ShopFront={...row87,name:'안암로 87 · 대영자동차공업사·제이드',base,
  plan:{left:0,right:width,depth,doorLeft:bays,doorRight:lobby,soffit:3.5,floor:0,obstacles:[]}}
export const block87:Building=[19.143,6,0,0,shop87.name,[
  [[0,0],[width,0],[width,depth],[0,depth]].flatMap(([u,d])=>point87(u,d))]]
function local(px:number,pz:number){
  return [(px-x)*row87.ax+(pz-z)*row87.az,(px-x)*row87.az-(pz-z)*row87.ax]
}
export const stalls=[8.774,12.416]
const [cx,cz]=point87(stalls[1],3.106)
export const sedan87={x:cx,z:cz,angle:Math.atan2(row87.az,-row87.ax),model:'sonata-the-edge',paint:'#14141c'} as const
const [vx,vz]=point87(width+1.094,3.144)
export const side87={x:vx,z:vz,angle:Math.atan2(-row87.az,row87.ax),model:'avante',paint:'#d7d9dd'} as const
export const desk=[4.031,3.557,1.01,2.857]
export const mast87=point87(14.23,-3.581),speed87=point87(14.81,-3.647)
export function outside87(px:number,pz:number,r:number){
  if(Math.hypot(px-mast87[0],pz-mast87[1])<.168+r||Math.hypot(px-speed87[0],pz-speed87[1])<.064+r)return true
  if(Math.abs(px-vx)>4+r||Math.abs(pz-vz)>4+r)return false
  const [u,d]=local(px,pz)
  return Math.abs(u-width-1.094)<.938+r&&Math.abs(d-3.144)<2.355+r
}
export function level87(px:number,pz:number){
  const [u,d]=local(px,pz)
  if(u<0||u>width||d<-.883||d>depth)return
  if(d<0)return base-.121
  if(d<6.042&&stalls.some(s=>Math.abs(Math.abs(u-s)-.796)<.338))
    return base+.171*Math.min(1,(d+.423)/.881)
  return base
}
export function allows87(px:number,pz:number,y:number,r:number,h:number){
  if(Math.abs(y-base)>.22||h>2.45)return false
  const [u,d]=local(px,pz)
  if(u<bays){
    if(u<3.425+r||u>bays-.126-r||d>5.638-r)return false
    if(d<.186+r&&Math.abs(u-5.943)+r>.513)return false
    return Math.abs(u-desk[0])>desk[2]/2+r||Math.abs(d-desk[1])>desk[3]/2+r
  }
  if(u<bays+.184+r||u>lobby-.23-r||d>7.666-r)return false
  if(Math.abs(u-10.585)<r+.086&&d<.538+r)return false
  if(Math.abs(u-stalls[1])<r+1.02&&Math.abs(d-3.106)<2.516+r)return false
  if(u>13.492-r&&d>1.01-r)return false
  return true
}

// These original points sit on the outer traffic lane. Keep the survey's
// spacing along the street and move the trunks to the curb planting strip.
export const pits87=[-18.706,-9.504,-26.8,-35.6]
export function trees87(p:Point):Point{
  if(p[0]!==4)return p
  const index=p[1]===-466.8&&p[2]===676.4?0:p[1]===-461.4&&p[2]===668.9?1:
    p[1]===-471.4&&p[2]===683?2:p[1]===-476.8&&p[2]===690?3:-1
  if(index===-1)return p
  const tree:Point=[...p]
  const [x,z]=serviceLane(pits87[index],35.621)
  tree[1]=x;tree[2]=z
  return tree
}
