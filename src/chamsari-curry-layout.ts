import type {Building} from './geo'
import type {ShopFront} from './naks-shop-layout'

export const curryRow={x:-503.28,z:601.55,ax:-1,az:0,width:1}
export const curryPoint=(u:number,d:number):[number,number]=>[curryRow.x-u,curryRow.z+d]
export const curryY=24.04,flight=3.42,count=20,run=.274,start=1.84,end=start+count*run
export const curryFloor=(n:number)=>curryY+n*flight
export function curryStep(n:number,d:number){
  const i=Math.max(0,Math.min(count,1+Math.floor((d-start)/run)))
  return curryFloor(n)+(n%2===0?i:count-i)*flight/count
}
export const curryShop:ShopFront={...curryRow,name:'고려대로26길 42-3 · 바카우마카레',base:curryY,
  plan:{left:0,right:10.37,doorLeft:3.36,doorRight:4.86,depth:10.44,soffit:13.6,floor:0,obstacles:[],
    basement:{bottom:-flight,floorAt:(u,d)=>u>7.49&&u<8.93?curryStep(-1,d)-curryY:0}}}
export const curryBlock:Building=[13.89,4,0,0,curryShop.name,
  [[...curryPoint(0,0),...curryPoint(10.37,0),...curryPoint(10.37,10.44),...curryPoint(0,10.44)]]]
export function oldCurry([,,,,name,[r]]:Building){
  return !name&&r.length===8&&r[0]===-513&&r[1]===611.7&&r[4]===-504.8
}
export const dining=[1.38,6.09].flatMap(u=>[2.44,4.78,7.12].map(d=>({u,d})))
export const patio=[[.94,-1.31,1.12,1.42],[2.36,-1.31,1.12,1.42],[6.05,-.64,2,.59],[3.02,-.14,.47,.39]]
export function outsideCurry(x:number,z:number,r:number){
  const u=curryRow.x-x,d=z-curryRow.z
  return d<r&&d>-2.3-r&&patio.some(([a,b,w,l])=>Math.abs(u-a)<w/2+r&&Math.abs(d-b)<l/2+r)
}
export function curryLevel(x:number,z:number,previous:number){
  const u=curryRow.x-x,d=z-curryRow.z
  if(u<0||u>10.37||d< -2.19||d>10.44)return
  if(d<0)return u<7.49?curryY:curryY-.115
  if(u<7.49)return curryFloor(Math.round((previous-curryY)/flight))
  // Flights above the lobby alternate between the front and rear landings.
  if(d>=end&&previous>curryFloor(2))return curryFloor(3)
  const low=curryStep(u<8.93?-1:0,d)
  return previous>low+flight?low+2*flight:low
}
export function allowsCurry(x:number,z:number,y:number,r:number,h:number){
  const u=curryRow.x-x,d=z-curryRow.z
  if(u<.14+r||u>10.23-r||d>10.3-r||y+h>curryFloor(4))return false
  const same=(n:number)=>Math.abs(curryFloor(n)-y)<.26
  const rear=d>end+.18+r&&(same(-1)||same(1)||same(3))
  const front=d<start-.08-r&&same(2)
  if(Math.abs(u-7.49)<.08+r&&!rear&&!front)return false
  if(u>=7.49){
    if(d<.17+r&&(!same(0)||u<7.72+r||u>10.16-r))return false
    if(rear&&!same(-1))return true
    if(Math.abs(u-8.93)<.06+r&&d>1.27-r)return false
    return Math.abs(curryLevel(x,z,y)!-y)<.26
  }
  if(d<.17+r&&(!same(0)||Math.abs(u-4.11)+r>.75))return false
  if(same(0)&&d>8.21-r)return false
  return same(2)||same(3)||!dining.some(p=>Math.abs(p.u-u)<.99+r&&Math.abs(p.d-d)<.92+r)
}
