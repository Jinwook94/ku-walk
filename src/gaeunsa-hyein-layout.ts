import type {Building} from './geo'
import type {ShopFront} from './naks-shop-layout'
import {frontage,stopFloor,stopLocal} from './gaeunsa-stop-layout'

export const hyein=frontage(-547.3,235,1,.1/Math.hypot(6.7,.1))
const {point:p,ax,az}=hyein
const [x,z]=p(6.7)
export const hyeinSide={x,z,ax:az,az:-ax,width:1}
export const pokeRise=3.42
export const jeje:ShopFront={...hyein,name:'개운사길 28 혜인',base:stopFloor,
  plan:{left:.1,right:6.6,depth:15.56,doorLeft:2.01,doorRight:3.35,soffit:2.63,floor:0,obstacles:[]}}
export const hyeinBuilding:Building=[15.6,5,0,0,jeje.name,[[...p(0),...p(6.7),...p(6.7,15.7),...p(0,15.7)]]]
export function replaceHyein([height,n,,,name,[r]]:Building){
  return !name&&height===15.6&&n===5&&r[0]===-547.2&&r[1]===241.7
}
export const hyeinPole=p(7.15,-2.97)
export const curbPosts=[.42,3.94,6.23]
export const dining=[.99,3.86].flatMap(u=>[2.79,5.29,7.79,10.29].map(d=>({u,d})))
export function hyeinBlocks(x:number,z:number,r:number){
  if(z<234-r||z>244+r||x< -552-r||x> -546+r)return false
  const [u,d]=stopLocal(hyein,x,z)
  return curbPosts.some(a=>Math.hypot(u-a,d+3.08)<r+.073)||
    Math.abs(u-.38)<.28+r&&Math.abs(d+.43)<.32+r
}
export function hyeinFloor(x:number,z:number,previous:number){
  const [u,d]=stopLocal(hyein,x,z)
  if(u<0||u>6.7||d<0||d>15.7)return
  if(u>4.94)return stopFloor+Math.min(19,Math.max(0,1+Math.floor((d-3.38)/.305)))*pokeRise/19
  return stopFloor+(previous>stopFloor+pokeRise/2?pokeRise:0)
}
export function hyeinPassage(x:number,z:number,y:number,r:number,head:number){
  const [u,d]=stopLocal(hyein,x,z)
  if(u-r<.1||u+r>6.6||d+r>15.55||y<stopFloor-.38||y>stopFloor+pokeRise+.16||head>2.96)return false
  const upper=y>stopFloor+pokeRise/2
  if(d-r<.12)return !upper&&(Math.abs(u-2.68)+r<.67||Math.abs(u-5.91)+r<.69)
  if(Math.abs(u-4.94)<r+.074&&(!upper||d-r<11.57||d+r>13.67))return false
  if(u>4.94)return d+r<14.93
  if(d+r>13.72||u-r<1.58&&d+r>11.72)return false
  return !dining.some(t=>Math.abs(t.u-u)<.754+r&&Math.abs(t.d-d)<.98+r)
}

// Brick infill and shutter visible between the two frontages.
export const shutterBuilding:Building=[6.18,2,0,0,'개운사길 28 옆 셔터',[
  [...p(7.17,.62),...p(11.16,.62),...p(11.16,4.54),...p(7.17,4.54)],
]]
