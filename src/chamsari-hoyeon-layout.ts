import type {Building} from './geo'
import type {ShopFront} from './naks-shop-layout'
import {flight,start,end,curryStep,curryY} from './chamsari-curry-layout'

export const hotRow={x:-515.7,z:592,ax:1,az:0,width:1}
export const hotPoint=(u:number,d:number):[number,number]=>[hotRow.x+u,hotRow.z-d]
export const hotFloor=(n:number)=>24.09+n*flight
export const hotStep=(n:number,d:number)=>curryStep(n,d)-curryY+hotFloor(0)
export const hotShop:ShopFront={...hotRow,name:'고려대로26길 42-4 · 호연정',base:hotFloor(0),
  plan:{left:0,right:10.37,doorLeft:2.67,doorRight:4.17,depth:10.44,soffit:13.6,floor:0,obstacles:[],
    basement:{bottom:-flight,floorAt:(u,d)=>u>8.93?hotStep(-1,d)-hotFloor(0):0}}}
export const hotBlock:Building=[13.91,4,0,0,hotShop.name,
  [[...hotPoint(0,0),...hotPoint(10.37,0),...hotPoint(10.37,10.44),...hotPoint(0,10.44)]]]
export function oldHot([,,,,name,[r]]:Building){
  return !name&&r.length===8&&r[0]===-515.7&&r[1]===592&&r[2]===-506.2
}
export const booths=[1.27,5.98].flatMap(u=>[1.62,3.81,6].map(d=>({u,d}))).concat({u:1.27,d:8.19})
export const seats=[1.39,6.04].flatMap(u=>[2.75,4.99,7.23].map(d=>({u,d})))
export const terrace=[[.71,-1.54,.71,.66],[6.31,-.52,1.69,.79],[6.48,-1.46,.664,.56],[7.32,-1.06,.54,.63],[10.86,-1.03,.75,1.89]]
export function outsideHot(x:number,z:number,r:number){
  const u=x-hotRow.x,d=hotRow.z-z
  return d<r&&d>-2.36-r&&terrace.some(([a,b,w,l])=>Math.abs(u-a)<w/2+r&&Math.abs(d-b)<l/2+r)
}
export function hotLevel(x:number,z:number,previous:number){
  const u=x-hotRow.x,d=hotRow.z-z
  if(u<0||u>10.37||d< -1.61||d>10.44)return
  if(d<0)return hotFloor(0)-.052
  if(u<7.49)return hotFloor(Math.round((previous-hotFloor(0))/flight))
  if(d>=end&&previous>hotFloor(2))return hotFloor(3)
  if(d>=end&&previous<hotFloor(0)-1)return hotFloor(-1)
  const low=hotStep(u>8.93?-1:0,d)
  return previous>low+flight?low+2*flight:low
}
export function allowsHot(x:number,z:number,y:number,r:number,h:number){
  const u=x-hotRow.x,d=hotRow.z-z
  if(u<.14+r||u>10.23-r||d>10.3-r||y+h>hotFloor(4))return false
  const same=(n:number)=>Math.abs(hotFloor(n)-y)<.26
  const rear=d>end+.18+r&&(same(-1)||same(1)||same(3))
  const front=d<start-.08-r&&same(2)
  if(Math.abs(u-7.49)<.08+r&&!rear&&!front)return false
  if(u>=7.49){
    if(d<.17+r&&(!same(0)||u<7.72+r||u>10.16-r))return false
    if(rear)return true
    if(Math.abs(u-8.93)<.06+r&&d>1.27-r)return false
    if(same(-1)&&u<8.93)return false
    return Math.abs(hotLevel(x,z,y)!-y)<.26
  }
  if(d<.17+r&&(!same(0)||Math.abs(u-3.42)+r>.75))return false
  if(same(-1)&&d<1.68+r||same(0)&&u>3.34-r&&d>8.26-r)return false
  return same(2)||same(3)||!(same(0)?booths:seats).some(p=>Math.abs(p.u-u)<1.02+r&&Math.abs(p.d-d)<.96+r)
}
