import type {Building} from './geo'
import type {ShopFront} from './naks-shop-layout'
import {point81,row81} from './chamsari-81-layout'

// The two eaves follow the two approaches to the medallion.
const [x,z]=point81(24,0)
const east=Math.atan2(-row81.az,-row81.ax),west=-Math.atan2(.8,22.1)
const angle=(east+west)/2,bend=(east-west)/2
const ax=-Math.cos(angle),az=-Math.sin(angle)
export const terraceRow={x,z,ax,az,width:1}
export const terracePoint=(u:number,d:number):[number,number]=>[x+ax*u+az*d,z+az*u-ax*d]
const c=Math.cos(bend),s=Math.sin(bend)
export const slope=s/c,depth=5.323,door=.981,lip=door*slope
export const floor=25.026
export const wings=[{side:-1,length:5.98},{side:1,length:5.497}]
export const wingPoint=(side:number,t:number,d:number):[number,number]=>[side*(t*c-d*s),t*s+d*c]
export const left=-wings[0].length*c,right=wings[1].length*c
export const backLeft=left+(depth+left*slope)*slope
export const tables=[[1.716,2.392],[3.694,2.862],[-2.817,4.012],[1.716,4.377],[3.694,4.498]]
export const menus=[[-1,5.414,.919],[-1,4.819,.919],[-1,2.298,1.034],[-1,1.691,1.034],
  [1,1.307,.611],[1,1.951,.586],[1,2.571,.585],[1,3.398,.438],[1,4.028,.438],[1,4.756,.421]]
export const boards=menus.map(([side,t,d])=>wingPoint(side,t,-d))
export const outline=[[left,-left*slope],[-door,lip],[door,lip],[right,right*slope],[right,depth],[backLeft,depth]]
export const terraceShop:ShopFront={...terraceRow,name:'고려대로26길 63 · 비테라스·봉구가래떡볶이',base:floor,
  plan:{left,right,depth,doorLeft:-.75,doorRight:.75,soffit:2.537,floor:0,obstacles:[]}}
export const terraceBlock:Building=[4.993,1,0,0,terraceShop.name,[outline.flatMap(([u,d])=>terracePoint(u,d))]]
function local(a:number,b:number){
  return [(a-x)*ax+(b-z)*az,(a-x)*az-(b-z)*ax]
}
export function outsideTerrace(x:number,z:number,r:number){
  if(x< -514-r||x> -500+r||z<680-r||z>688+r)return false
  const [u,d]=local(x,z)
  return boards.some(([a,b])=>Math.abs(a-u)<.344+r&&Math.abs(b-d)<.247+r)
}
export function terraceLevel(x:number,z:number){
  const [u,d]=local(x,z)
  if(u<left+(d+left*slope)*slope||u>right||d>depth)return
  const delta=d-Math.max(lip,Math.abs(u)*slope)
  if(delta>=0)return floor
  if(delta>-(u< -door?1:.586))return floor-.141
}
export function allowsTerrace(x:number,z:number,y:number,r:number,h:number){
  const [u,d]=local(x,z)
  if(y+h>floor+2.271||y<floor-.36||u>right-.147-r||u<left+(d+left*slope)*slope+.148+r||d>depth-.153-r)return false
  if(d<Math.max(lip,Math.abs(u)*slope)+.175+r)return Math.abs(u)+r<.703
  if(u<-.934+r&&d<2.817+r)return false
  return !tables.some(([a,b])=>Math.abs(u-a)<.685+r&&Math.abs(d-b)<.688+r)
}
