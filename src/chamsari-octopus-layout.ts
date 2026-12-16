import type {Building} from './geo'
import type {ShopFront} from './naks-shop-layout'

export const octRow={x:-503.94,z:591.64,ax:1,az:0,width:1}
export const bevelRow={x:octRow.x+8.42,z:octRow.z,ax:Math.SQRT1_2,az:-Math.SQRT1_2,width:1}
export const octPoint=(u:number,d:number):[number,number]=>[octRow.x+u,octRow.z-d]
export const octFloor=(n:number)=>24.077+3.36*n
export const outline=[[0,0],[8.42,0],[10.84,2.42],[10.84,10.77],[0,10.77]]
export const octStart=1.85,octRun=.265,octCount=20,octEnd=octStart+octCount*octRun
export function octStep(n:number,d:number){
  const t=Math.max(0,Math.min(octCount,1+Math.floor((d-octStart)/octRun)))/octCount
  return octFloor(n+(n%2===0?t:1-t))
}
export const octShop:ShopFront={...octRow,name:'고려대로26길 42-2 · 탱글이 문어',base:octFloor(0),
  plan:{left:0,right:10.84,doorLeft:.38,doorRight:1.88,depth:10.77,soffit:13.44,floor:0,obstacles:[],
    basement:{bottom:-3.36,floorAt:(u,d)=>u>2.27&&u<3.76?octStep(-1,d)-octFloor(0):0}}}
export const octBlock:Building=[13.74,4,0,0,octShop.name,[outline.flatMap(([u,d])=>octPoint(u,d))]]
export function oldOct([,,,,name,[r]]:Building){
  return !name&&r.length===8&&r[0]===-502.6&&r[1]===591&&r[2]===-494.2
}
export const iceCases=[1.93,3.83,5.73,7.63]
export const octTables=[[6.54,1.46],[6.54,3.98],[6.54,6.5],[9.48,3.98],[9.48,6.5],[1.11,2],[1.11,4.52],[1.11,7.04]]
export const exterior=[[6.74,-1.06,3.48,.093],[11.64,4.57,.094,4.29],[11.64,7.63,.185,.185],
  [5.43,-1.32,.329,.323],[8.11,-1.32,.329,.323],[11.61,3.7,.141,.141]]
export function outsideOct(x:number,z:number,r:number){
  const u=x-octRow.x,d=octRow.z-z
  return u>=4.91-r&&u<=11.89+r&&d>=-1.55-r&&d<=8+r&&exterior.some(([a,b,w,l])=>Math.abs(a-u)<w/2+r&&Math.abs(b-d)<l/2+r)
}
export function octLevel(x:number,z:number,previous:number){
  const u=x-octRow.x,d=octRow.z-z
  if(u<0||u>11.68||d< -1.09||d>10.77||u-d>9.88)return
  if(d<0||u-d>8.42||u>10.84)return octFloor(0)-.071
  if(u<2.27||u>5.25)return octFloor(Math.round((previous-octFloor(0))/3.36))
  if(d>=octEnd&&previous>octFloor(2))return octFloor(3)
  if(d>=octEnd&&previous<octFloor(0)-1)return octFloor(-1)
  const low=octStep(u<3.76?-1:0,d)
  return previous>low+3.36?low+6.72:low
}
export function allowsOct(x:number,z:number,y:number,r:number,h:number){
  const u=x-octRow.x,d=octRow.z-z
  if(u<.124+r||u>10.71-r||d>10.64-r||y+h>octFloor(4))return false
  const same=(n:number)=>Math.abs(y-octFloor(n))<.26
  const rear=d>octEnd+.15+r&&(same(-1)||same(1)||same(3))
  const front=d<octStart-.11-r&&same(2)
  if((Math.abs(u-2.27)<.076+r||Math.abs(u-5.25)<.076+r)&&!rear&&!front)return false
  if(u>=2.27&&u<=5.25){
    if(d<.164+r&&(!same(0)||u<2.51+r||u>5.01-r))return false
    if(rear)return true
    if(Math.abs(u-3.76)<.067+r&&d>1.21-r)return false
    if(same(-1)&&u>3.76)return false
    return Math.abs(octLevel(x,z,y)!-y)<.26
  }
  if(d<.16+r&&(!same(0)||Math.abs(u-1.13)+r>.75))return false
  if((8.42-u+d)/Math.SQRT2<.143+r&&(!same(0)||Math.abs(u+d-10.84)/Math.SQRT2+r>.75))return false
  if(same(0)){
    if(u<2.27)return u>.776+r&&d<9.51-r
    return u>5.88+r&&d<9.81-r&&(u<10.24-r||d<3.66-r)
  }
  if(same(1))return !octTables.some(([a,b])=>Math.abs(u-a)<.877+r&&Math.abs(d-b)<1.034+r)
  if(same(-1))return (u<5.25||d>2.15+r)&&!(u>6.28-r&&u<9.76+r&&d>3.14-r&&d<6.74+r)
  return true
}
