import type {Building} from './geo'
import type {ShopFront} from './naks-shop-layout'

export const isaacRow={x:-530.76,z:581.27,ax:0,az:1,width:1}
export const isaacPoint=(u:number,d:number):[number,number]=>[isaacRow.x+d,isaacRow.z+u]
export const outline=[[0,0],[9.24,0],[11.84,2.6],[11.84,11.58],[0,11.58]]
export const base=24.154,upper=base+3.54,lower=base-3.42
export const start=1.206,run=.261,count=20,end=start+run*count
export function stair(t:number,up=false,north=false){
  const f=Math.max(0,Math.min(count,1+Math.floor((t-start)/run)))/count
  return (base+(north?.241:0))*(1-f)+(up?upper:lower)*f
}
export const isaacShop:ShopFront={...isaacRow,name:'고려대로24길 39 · 이삭토스트·면식당',base,
  plan:{left:0,right:11.84,depth:11.58,doorLeft:3.13,doorRight:4.68,soffit:6.86,floor:0,obstacles:[],
    basement:{bottom:lower-base,floorAt:(u,d)=>u<2.75?stair(d,false,true)-base:d>9.66?stair(11.84-u)-base:0}}}
export const isaacBlock:Building=[13.89,4,0,0,isaacShop.name,[outline.flatMap(([u,d])=>isaacPoint(u,d))]]
// The imported outline also covers the next frontage to the north.
export function oldIsaac([,,,,name,[r]]:Building){
  return !name&&r.length===8&&r[0]===-528&&r[1]===593.2&&r[4]===-522.4&&r[5]===570.8
}
export const outsideItems=[[4.858,-.612,.51,.48],[5.443,-.745,.41,.42],[12.189,5.4,.523,.866],
  [12.133,6.079,.534,.433],[12.163,10.037,.36,.38],[12.169,11.195,.36,.38]]
export const counterItems=[[8.443,2.033,1.26,3.68],[5.682,3.344,.841,4.914],
  [8.575,5.15,1.27,1.95],[10.125,6.012,1.86,.47],[8.466,7.964,1.043,2.987],[9.733,7.031,1.24,1.069],[9.688,2.375,.692,2.864]]
export const tables=[[6.268,1.367],[8.527,1.367],[10.566,3.891],[10.566,6.178],[10.566,8.465],
  [6.268,4.125],[6.268,8.867]]
export const rooms=[3.863,6.332,8.801]
function inside(items:number[][],u:number,d:number,r:number){
  return items.some(([a,b,w,l])=>Math.abs(a-u)<w/2+r&&Math.abs(b-d)<l/2+r)
}
export function outsideIsaac(x:number,z:number,r:number){
  const u=z-isaacRow.z,d=x-isaacRow.x
  return u>4-r&&u<12.55+r&&d> -1.1-r&&d<11.6+r&&inside(outsideItems,u,d,r)
}
export function isaacLevel(x:number,z:number,previous:number){
  const u=z-isaacRow.z,d=x-isaacRow.x
  if(u<0||d<0||u>11.84||d>11.58||u-d>9.24)return
  if(u<2.75)return stair(d,false,true)
  if(d>9.66)return stair(11.84-u)
  if(previous<lower+.65)return lower
  if(u<5.04)return stair(d,true)
  return previous>upper-.62?upper:base
}
export function allowsIsaac(x:number,z:number,y:number,r:number,h:number){
  const u=z-isaacRow.z,d=x-isaacRow.x
  if(u<.15+r||d>11.43-r||h>2.42||(9.24+d-u)*Math.SQRT1_2<.15+r)return false
  if(u<2.75){
    if(u>2.656-r&&d<6.69+r||d<.17+r&&(u<1.066+r||u>2.61-r))return false
    return Math.abs(y-stair(d,false,true))<.27
  }
  if(d>9.66){
    if(d<9.75+r&&u>5.14-r||u>11.73-r&&(d<9.93+r||d>11.24-r))return false
    return Math.abs(y-stair(11.84-u))<(u>11.75?.42:.27)
  }
  if(Math.abs(y-lower)<.34){
    if(d<.15+r||u>11.69-r||u<2.86+r&&d<6.69+r||u>5.14-r&&d>9.57-r)return false
    if(d<6.27+r){
      const room=rooms.find(a=>Math.abs(u-a)<1.114-r)
      return room!==undefined&&d>1.46+r&&(d<6.129-r||Math.abs(u-room)<.536-r)
    }
    return true
  }
  if(d>9.56-r)return false
  if(u<5.04){
    if(u<2.847+r||u>4.956-r&&d<6.69+r||d<.17+r&&(u<3.13+r||u>4.68-r))return false
    return Math.abs(y-stair(d,true))<.26
  }
  if(Math.abs(y-upper)<.34){
    if(u<5.13+r&&d<6.69+r||u>11.69-r||d<.15+r)return false
    return !tables.some(([a,b])=>Math.abs(u-a)<.912+r&&Math.abs(d-b)<.924+r)
  }
  if(Math.abs(y-base)>.32||u<5.14+r||inside(counterItems,u,d,r))return false
  if(u<9.24){
    if(u>9.14-r||d>6.18-r)return false
    return d>.18+r||Math.abs(u-6.995)+r<.75
  }
  if(u<9.34+r||Math.abs(d-6.39)<.084+r)return false
  return u<11.65-r||Math.abs(d-(d<6.39?4.188:8.015))+r<.75
}
