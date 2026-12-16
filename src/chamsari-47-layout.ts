import type {Building} from './geo'
import type {ShopFront} from './naks-shop-layout'
import {orinaldakAddress} from './anam-shop-layout'

export const row47={x:-528.92,z:619.14,ax:0,az:1,width:1}
export const point47=(u:number,d:number):[number,number]=>[row47.x+d,row47.z+u]
export const duck47=24.71,steps47=21,run47=.266,rise47=.174,start47=1.59,end47=start47+steps47*run47
export const salon47=duck47-steps47*rise47,drive47=duck47+steps47*rise47,gym47=drive47+steps47*rise47
export const split47=9.355
export const shop47:ShopFront={...row47,name:orinaldakAddress,base:duck47,
  plan:{left:0,right:11.16,doorLeft:2.93,doorRight:4.43,depth:10.22,soffit:10.7,floor:0,obstacles:[],
    basement:{bottom:salon47-duck47,floorAt:(u,d)=>u>7.55&&u<split47?stair47(d,'salon')-duck47:0}}}
export const block47:Building=[14.42,4,0,0,shop47.name,
  [[...point47(0,0),...point47(11.16,0),...point47(11.16,10.22),...point47(0,10.22)]]]
export const menus47=[[-1.89,-.91,.75,.59],[-1.12,-.9,.73,.59],[-.355,-.91,.763,.59],
  [.979,-.532,.587,.46],[1.697,-.541,.629,.46],[2.394,-.537,.573,.46],
  [6.267,-.881,1.69,1.052],[10.964,-.687,.412,.393],[11.56,-1.71,.21,.21],
  [11.956,-1.977,.56,.51],[7.97,-3.436,.83,.652]]
export const tables47=[1.29,6.055].flatMap(u=>[2.13,4.72,7.31].map(d=>({u,d})))
export const chairs47=[1.53,5.94].flatMap(u=>[1.34,3.47,5.6,7.73].map(d=>({u,d})))
export const sims47=[1.38,3.76,6.14].flatMap(u=>[1.48,4.63].map(d=>({u,d})))
export const weights47=[1.32,3.78,6.18].flatMap(u=>[3.39,6.03,8.67].map(d=>({u,d})))
export function stair47(d:number,route:'salon'|'drive'|'gym'){
  const n=Math.min(steps47,Math.max(0,1+Math.floor((d-start47)/run47)))
  if(route==='gym')return gym47-n*rise47
  return duck47+(route==='drive'?1:-1)*n*rise47
}
export function level47(x:number,z:number,previous:number){
  const u=z-row47.z,d=x-row47.x
  if(u<0||u>11.16||d<-.59||d>10.22)return
  if(d<0)return duck47-(d<-.3?.12:0)
  if(u>=7.55){
    if(u<split47)return stair47(d,previous>duck47+1?'gym':'salon')
    return stair47(d,'drive')
  }
  if(previous<duck47-1)return salon47
  if(previous>drive47+1)return gym47
  return previous>duck47+1?drive47:duck47
}
export function allows47(x:number,z:number,y:number,r:number,h:number){
  const u=z-row47.z,d=x-row47.x
  if(u<.15+r||u>11.01-r||d>10.07-r||y+h>gym47+3.43)return false
  const same=(a:number)=>Math.abs(a-y)<.3
  const rear=d>end47+.21+r&&(same(drive47)||same(salon47))
  const front=d<start47-.06-r&&same(gym47)
  if(Math.abs(u-7.55)<.08+r&&!rear&&!front)return false
  if(u>=7.55){
    if(d<.16+r&&(y>duck47+.4||u<7.8+r||u>10.916-r))return false
    if(d>=end47+.21&&same(drive47))return true
    if(Math.abs(u-split47)<.063+r&&d>1.09-r)return false
    if(u>split47)return same(stair47(d,'drive'))
    return same(stair47(d,'gym'))||same(stair47(d,'salon'))
  }
  if(d<.16+r&&(!same(duck47)||Math.abs(u-3.68)+r>.75))return false
  const hits=(rows:{u:number,d:number}[],a:number,b:number)=>rows.some(p=>Math.abs(p.u-u)<a+r&&Math.abs(p.d-d)<b+r)
  if(same(salon47))return !hits(chairs47,1.14,.84)
  if(same(drive47))return !hits(sims47,.924,1.13)
  if(same(gym47))return !hits(weights47,.934,1.012)
  return same(duck47)&&d<8.84-r&&!hits(tables47,.931,.897)
}
export function outside47(x:number,z:number,r:number){
  const u=z-row47.z,d=x-row47.x
  if(u< -2.39-r||u>12.4+r||d< -4-r||d>4.06+r)return false
  if(u<r&&u> -2.32-r&&d>-.04-r&&d<3.97+r)return true
  return menus47.some(([a,b,w,t])=>Math.abs(u-a)<r+w/2&&Math.abs(d-b)<r+t/2)
}
