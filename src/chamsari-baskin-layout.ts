import type {Building} from './geo'
import type {ShopFront} from './naks-shop-layout'

export const baskinRow={x:-532.16,z:543.744,ax:0,az:1,width:1}
export const point31=(u:number,d:number):[number,number]=>[baskinRow.x+d,baskinRow.z+u]
export const width=9.6,depth=10.45,core=6.3,mid=7.95,door=3.92
export const base=25.06,diner=base+3.54,attic=diner+3.31,coin=base-3.32
export const start=1.78,count=20,run=.259,end=start+count*run
export function step31(d:number,flight:number){
  const t=Math.max(0,Math.min(count,1+Math.floor((d-start)/run)))/count
  return flight===2?attic+(diner-attic)*t:base+((flight===1?diner:coin)-base)*t
}
export const shop31:ShopFront={...baskinRow,name:'고려대로24길 31 · 배스킨라빈스·귀빈·ATTIC·빈티지코인노래연습장',base,
  plan:{left:0,right:width,doorLeft:door-.75,doorRight:door+.75,depth,soffit:9.8,floor:0,obstacles:[],
    basement:{bottom:coin-base,floorAt:(u,d)=>u>core&&u<mid?step31(d,0)-base:0}}}
export const block31:Building=[13.32,4,0,0,shop31.name,[
  [[0,0],[width,0],[width,depth],[0,depth]].flatMap(([u,d])=>point31(u,d))]]
export function old31([,,,,name,[r]]:Building){
  return !name&&r.length===8&&r[0]===-525.7&&r[1]===548.2&&r[4]===-532.4&&r[5]===545
}
export const freezer=[[5.343,4.24,1.044,6.078],[3.797,7.043,2.048,.922],[1.09,8.992,1.566,2.339],[.671,3.432,.983,4.874]]
export const tables=[1.388,4.917].flatMap(u=>[1.89,4.315,6.74].map(d=>[u,d,1.88,1.89]))
export const lounge=[[1.094,5.606,1.81,6.982],[4.913,3.653,1.535,2.186],[4.913,7.37,1.535,2.186]]
export const booths=[1.11,3.35,5.59].map(d=>[d,2.168])
export const suv31={x:baskinRow.x+5.81,z:baskinRow.z-1.375,angle:-Math.PI/2,model:'sportage',paint:'#252732'} as const
export const utilities31=[[-3.032,9.769,1.046,.578],[-4.06,-.641,.398,.398]]
export const board=[9.487,-.429,.473,.543]
function touches([a,b,w,l]:number[],u:number,d:number,r:number){
  return Math.abs(u-a)<w/2+r&&Math.abs(d-b)<l/2+r
}
export function outside31(x:number,z:number,r:number){
  const u=z-baskinRow.z,d=x-baskinRow.x
  if(u< -4.31-r||u>9.76+r||d< -1-r||d>10.15+r)return false
  return touches(board,u,d,r)||utilities31.some(item=>touches(item,u,d,r))||
    Math.abs(x-suv31.x)<2.34+r&&Math.abs(z-suv31.z)<.952+r
}
export function level31(x:number,z:number,previous:number){
  const u=z-baskinRow.z,d=x-baskinRow.x
  if(u<0||u>width||d<0||d>depth)return
  if(u>=core&&d<end)return step31(d,u>mid?1:previous>diner-.55?2:0)
  return previous>attic-.55?attic:previous>diner-.55?diner:previous<coin+.55?coin:base
}
export function allows31(x:number,z:number,y:number,r:number,h:number){
  const u=z-baskinRow.z,d=x-baskinRow.x
  if(u<.15+r||u>width-.15-r||d>depth-.15-r||h>2.36)return false
  const bar=Math.abs(y-attic)<.26,top=Math.abs(y-diner)<.26,low=Math.abs(y-coin)<.26
  if(Math.abs(u-core)<.074+r&&!(bar&&d<start-.075-r||!bar&&(top||low)&&d>end+.14+r))return false
  if(u>=core){
    if(d<.18+r&&(bar||Math.abs(u-mid)+r>1.13))return false
    if(d>1.37-r&&d<end+.14+r&&Math.abs(u-mid)<.07+r)return false
    if(d>end+.14)return top||low
    if(bar&&u>mid)return false
    return Math.abs(y-step31(d,u>mid?1:y>diner-.55?2:0))<.38
  }
  if(d<.18+r&&(bar||top||low||Math.abs(u-door)+r>.75))return false
  if(low)return !booths.some(([b,l])=>u<4.49+r&&(
    Math.abs(d-b)<l/2+r&&(u<2.54+r||Math.abs(d-b)>l/2-.09-r||
    Math.abs(u-4.41)<.08+r&&Math.abs(d-b)>.55-r)))
  return !(bar?lounge:top?tables:freezer).some(item=>touches(item,u,d,r))
}
