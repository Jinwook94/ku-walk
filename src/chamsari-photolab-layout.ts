import type {Building} from './geo'
import type {ShopFront} from './naks-shop-layout'
import {north25,point25} from './chamsari-preppers-layout'

export const width=11.173,depth=8.72,cut=2.283,split=6.276,core=9.486
// Meet the meter column on the 25 side of the timber gate.
const [x,z]=point25(north25-.256-width,-.15)
export const photoRow={x,z,ax:0,az:1,width:1}
export const point23=(u:number,d:number):[number,number]=>[x+d,z+u]
export const outline=[[0,cut],[cut,0],[width,0],[width,depth],[0,depth]]
export const base=25.235,cellarY=base-3.431,upper=base+3.538,door=7.076,landing=(width+core)/2
export const start=1.193,count=20,run=.254,end=start+count*run
export function step23(d:number){
  return base+(upper-base)*Math.max(0,Math.min(count,1+Math.floor((d-start)/run)))/count
}
export const shop23:ShopFront={...photoRow,name:'고려대로24길 23 · PHOTO LAB+·강다짐·니뽕내뽕',base,
  plan:{left:0,right:width,doorLeft:door-.58,doorRight:door+.58,depth,soffit:6.6,floor:0,obstacles:[],basement:{bottom:cellarY-base,floorAt:()=>0}}}
export const block23:Building=[12.86,4,0,0,shop23.name,[outline.flatMap(([u,d])=>point23(u,d))]]
export function old23([,,,,name,[r]]:Building){
  return !name&&r.length===8&&r[0]===-533.9&&r[1]===508.6&&r[4]===-525.7&&r[5]===496.8
}
export const pole=[cut+.033,-1.131,.147,.147],stand=[10.992,-.565,.473,.384]
export const street23=[pole,stand,[-.515,7.817,.338,.344],[-.546,8.474,.648,.61]]
export const props=[[.623,3.681,.811,1.683],[4.664,.794,1.796,1.206],[.733,6.716,1.115,2.757],[5.644,3.293,.896,2.962]]
export const booths=[2.503,4.929]
export const bar=[[6.712,1.814,.542,1.711]]
export const rice=[[8.853,2.937,.903,5.348],[7.012,4.957,1.034,2.328],[7.884,7.451,2.898,2.093]]
export const tables=[[1.559,4.222],[4.239,1.663],[7.547,1.663],[4.239,4.222],[7.547,4.222]]
export const counter=[[2.211,7.399,4.038,2.105],[5.293,7.871,1.969,1.289]]
function hit(items:number[][],u:number,d:number,r:number){
  return items.some(([a,b,w,l])=>Math.abs(u-a)<w/2+r&&Math.abs(d-b)<l/2+r)
}
export function outside23(px:number,pz:number,r:number){
  const u=pz-z,d=px-x
  return u> -1-r&&u<width+.13+r&&d> -1.3-r&&d<depth+.16+r&&hit(street23,u,d,r)
}
export function level23(px:number,pz:number,previous:number){
  const u=pz-z,d=px-x
  if(u<0||u>width||d<0||d>depth||u+d<cut)return
  return u>=core?step23(d):previous>upper-.45?upper:base
}
export function allows23(px:number,pz:number,y:number,r:number,h:number){
  const u=pz-z,d=px-x,high=Math.abs(y-upper)<.264
  if(u<.146+r||u>width-.15-r||d>depth-.149-r||h>2.251)return false
  if(Math.abs(u-core)<.077+r&&(!high||d<end+.146+r))return false
  if(u>=core){
    if(d<.192+r&&Math.abs(u-landing)+r>.605)return false
    if(d<end&&Math.abs(u-landing)+r>.621)return false
    return Math.abs(y-step23(d))<.295
  }
  if((u+d-cut)/Math.SQRT2<.164+r&&(high||Math.abs(u-d)/Math.SQRT2+r>.701))return false
  if(d<.183+r&&(high||Math.abs(u-door)+r>.582))return false
  if(high)return !hit(counter,u,d,r)&&!tables.some(([a,b])=>Math.abs(a-u)<.99+r&&Math.abs(b-d)<.984+r)
  if(Math.abs(y-base)>.288||Math.abs(u-split)<.076+r)return false
  if(u>split)return !hit(bar,u,d,r)&&!hit(rice,u,d,r)
  if(hit(props,u,d,r))return false
  if(d>5.722-r){
    if(d>7.924-r)return false
    return booths.some(a=>Math.abs(u-a)<(d<5.92+r?.57:1.102)-r)
  }
  return true
}
