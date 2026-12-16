import type {Building} from './geo'
import type {ShopFront} from './naks-shop-layout'
import {point23,depth,base,cellarY} from './chamsari-photolab-layout'

export const seam=3.71,back=7.824,front=2.389,door=1.728,lower=cellarY
const [x,z]=point23(0,depth+seam)
export const pochaRow={x,z,ax:-1,az:0,width:1}
export const pochaPoint=(u:number,d:number):[number,number]=>[x-u,z+d]
export const run=.252,start=.923,count=20,end=start+run*count
export const stair=(d:number)=>base+(lower-base)*Math.max(0,Math.min(count,1+Math.floor((d-start)/run)))/count
export const pocha:ShopFront={...pochaRow,name:'고려대로24길 23 지하 · 고연전포차',base,
  plan:{left:0,right:seam,doorLeft:door-.53,doorRight:door+.53,depth:back,soffit:2.31,floor:0,obstacles:[],
    basement:{bottom:lower-base,floorAt:(_,d)=>stair(d)-base}}}
export const pochaBlock:Building=[3.479,1,0,0,pocha.name,[[[0,0],[front,0],[front,1.26],[seam,1.26],[seam,back],[0,back]].flatMap(([u,d])=>pochaPoint(u,d))]]
export const seats=[5.018,7.784,10.543].flatMap(u=>[4.183,8.411].map(d=>[u,d]))
export const kitchen=[7.863,10.432,7.941,1.187]
export const air=[2.872,.784,.813,.63]
const [cx,cz]=pochaPoint(-1.174,2.219)
export const sedan={x:cx,z:cz,angle:Math.PI,model:'sonata-the-edge',paint:'#f5f3ed'} as const
export function pochaOutside(px:number,pz:number,r:number){
  const u=x-px,d=pz-z
  return Math.abs(u+1.174)<.941+r&&Math.abs(d-2.219)<2.466+r||
    Math.abs(u-air[0])<air[2]/2+r&&Math.abs(d-air[1])<air[3]/2+r
}
export function pochaLevel(px:number,pz:number,previous:number){
  const u=x-px,d=pz-z
  if(u>seam&&previous<lower+.387&&d>=2.69&&d<=11.14&&u<12.29)return lower
  if(u<0||u>seam||d<0||d>back||u>front&&d<1.26)return
  if(u>front&&d<end)return
  return stair(d)
}
export function pochaAccess(px:number,pz:number,y:number,r:number,h:number){
  const u=x-px,d=pz-z
  if(h>2.221||u<1.132+r||d>11.018-r||u>12.111-r||d<0&&Math.abs(u-door)+r>.514)return false
  if(u<=seam&&Math.abs(u-door)+r<.514&&d<back-.151-r)return Math.abs(y-stair(d))<.29
  if(Math.abs(y-lower)>.29||d<2.881+r)return false
  if(u<seam+.133+r)return d>end+.126+r&&d<back-.151-r
  return !seats.some(([a,b])=>Math.abs(a-u)<1.02+r&&Math.abs(b-d)<.996+r)&&d<kitchen[1]-kitchen[3]/2-r
}
