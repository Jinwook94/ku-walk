import type {Building} from './geo'
import type {ShopFront} from './naks-shop-layout'
import {base51,floor51} from './chamsari-51-layout'

// Both shopfronts face east. The two addresses were one L-shaped footprint.
export const row50={x:-492.81,z:627.28,ax:0,az:-1,width:1}
export const rear51={...row50,x:-501.15,z:654}
export const point50=(u:number,d:number):[number,number]=>[row50.x-d,row50.z-u]
export const soupPoint=(u:number,d:number):[number,number]=>[rear51.x-d,rear51.z-u]
export const floor50=(n:number)=>24.346+3.164*n
export const span=9.32,mid=10.87,wide=12.42,depth=7.72
export const start=1.711,count=18,run=.251,end=start+run*count
export function step50(n:number,d:number){
  const t=Math.min(count,Math.max(0,Math.floor((d-start)/run)+1))/count
  return floor50(n+(n%2===0?t:1-t))
}
export const shop50:ShopFront={...row50,name:'고려대로26길 50 · 꼬꼬아찌숯불치킨',base:floor50(0),
  plan:{left:0,right:wide,depth,doorLeft:2.85,doorRight:4.35,soffit:12.656,floor:0,obstacles:[]}}
export const soupShop:ShopFront={...rear51,name:'고려대로24길 51 · 태능감자탕 고대안암점',base:base51,
  plan:{left:0,right:27.1,depth:13.95,doorLeft:8.77,doorRight:10.27,soffit:23.1,floor:0,obstacles:[]}}
export const blocks50:Building[]=[
  [12.94,4,0,0,shop50.name,[[...point50(0,0),...point50(wide,0),...point50(wide,depth),...point50(0,depth)]]],
  [floor51(6)-base51+.27,6,0,0,soupShop.name,[[...soupPoint(0,0),...soupPoint(27.1,0),...soupPoint(27.1,13.95),...soupPoint(0,13.95)]]]
]
export function old50([,,,,name,[r]]:Building){
  return !name&&r.length===16&&r[0]===-514.1&&r[1]===652&&r[6]===-492.5
}
export const grill50=[1.64,5.74,7.994].flatMap(u=>[1.643,4.264].map(d=>[u,d]))
export const soupTables=[1.31,3.94,6.613,12.23].flatMap(u=>[1.71,4.55,7.39,10.23].map(d=>[u,d]))
export const apron50=[[.276,-.303,.53,.626],[4.682,-.251,.557,.491],[9.083,-.254,.452,.494],
  [-.93,-.023,.474,.491],[-.407,3.761,.184,7.387],[-1.373,.313,.695,.41]]
export const yardBoards=[[1.076,-.502,.656,.55],[4.714,-.496,.661,.58],[6.804,-2.177,3.447,.146],
  [5.143,-1.136,.158,2.166],[10.487,-3.854,.663,.634],[13.46,-1.18,.594,.583],
  [23.854,-.711,2.329,1.298],[6.057,-.549,.771,.739]]
export const yardCars=([
  ['carnival','#edece9'],['avante','#17181e'],['sonata-the-edge','#f6f6ed'],['avante','#43454d']
] as const).map(([model,paint],i)=>({
  x:-497.866,z:637.941-i*2.505,angle:Math.PI/2,model,paint
}))
export function outside50(x:number,z:number,r:number){
  if(x< -504-r||x> -491+r||z<614-r||z>655+r)return false
  return apron50.some(([u,d,w,t])=>Math.abs(row50.z-z-u)<w/2+r&&Math.abs(row50.x-x-d)<t/2+r)||
    yardBoards.some(([u,d,w,t])=>Math.abs(rear51.z-z-u)<w/2+r&&Math.abs(rear51.x-x-d)<t/2+r)||
    yardCars.some(c=>Math.abs(c.x-x)<(c.model==='carnival'?2.575:2.417)+r&&Math.abs(c.z-z)<.955+r)
}
export function level50(x:number,z:number,previous:number){
  const u=row50.z-z,d=row50.x-x
  if(u<0||u>wide||d<-.639||d>depth)return
  if(d<0)return floor50(0)-.15
  if(u<span)return floor50(Math.round((previous-floor50(0))/3.164))
  if(d<start)return floor50(previous<floor50(1)?0:2)
  if(d>=end)return floor50(previous<floor50(2)?1:3)
  if(u<mid)return previous>step50(0,d)+3.164?step50(2,d):step50(0,d)
  return previous<floor50(.5)&&d<start+.4?floor50(0):step50(1,d)
}
export function allows50(x:number,z:number,y:number,r:number,h:number){
  const u=row50.z-z,d=row50.x-x,same=(n:number)=>Math.abs(y-floor50(n))<.228
  if(u<.16+r||u>wide-.16-r||d>depth-.16-r||y+h>floor50(4)-.172)return false
  const landing=d>end+.152+r&&(same(1)||same(3))||d<start-.151-r&&same(2)
  if(Math.abs(u-span)<.084+r&&!landing)return false
  if(u>span){
    if(d<.143+r&&(!same(0)||u<span+.15+r))return false
    if(u>mid&&same(0)&&d>start-.12-r)return false
    if(u>mid&&same(3)&&d<end+.083+r)return false
    if(d>start-.154-r&&d<end+.157+r&&Math.abs(u-mid)<.079+r)return false
    return Math.abs(level50(x,z,y)!-y)<.235
  }
  if(d<.146+r&&(!same(0)||Math.abs(u-3.6)+r>.716))return false
  if(same(0))return d<5.918-r&&!grill50.some(([a,b])=>Math.abs(a-u)<.681+r&&Math.abs(b-d)<.877+r)
  return same(1)||same(2)||same(3)
}
export const soupLevelAt=(d:number)=>base51-.151*Math.max(0,Math.ceil((-d-1.957)/.311))
export function soupLevel(x:number,z:number){
  const u=rear51.z-z,d=rear51.x-x
  if(u>14.34&&u<20.76&&d>=0&&d<2.3)return 24.526
  if(u<0||u>14.248||d< -2.89||d>13.95)return
  return soupLevelAt(d)
}
export function allowsSoup(x:number,z:number,y:number,r:number,h:number){
  const u=rear51.z-z,d=rear51.x-x
  if(u>14.34+r&&u<20.76-r&&d<2.295-r)return Math.abs(y-24.526)<.244
  if(u<.158+r||u>14.089-r||d>12.326-r||y+h>floor51(1)-.18||Math.abs(y-base51)>.19)return false
  if(d<.14+r&&Math.abs(u-9.52)+r>.718)return false
  return !soupTables.some(([a,b])=>Math.abs(a-u)<.848+r&&Math.abs(b-d)<1.02+r)
}
