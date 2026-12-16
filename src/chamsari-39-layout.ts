import type {Building} from './geo'
import type {ShopFront} from './naks-shop-layout'

export const row39={x:-485.56,z:582.55,ax:0,az:1,width:1}
export const point39=(u:number,d:number):[number,number]=>[row39.x+d,row39.z+u]
export const outline39=[[0,0],[6.05,0],[9.53,3.48],[9.53,8.68],[0,8.68]]
export const floor39=(n:number)=>24.005+3.28*n
export const shop39:ShopFront={...row39,name:'고려대로26길 39 · 이가네황소곱창',base:floor39(0),
  plan:{left:0,right:9.53,doorLeft:1.29,doorRight:2.79,depth:8.68,soffit:16.4,floor:0,obstacles:[]}}
export const block39:Building=[16.62,5,0,0,shop39.name,[outline39.flatMap(([u,d])=>point39(u,d))]]
export const start=1.682,count=19,run=.264,end=start+count*run
export function step39(n:number,d:number){
  const t=Math.max(0,Math.min(count,1+Math.floor((d-start)/run)))/count
  return floor39(n+(n%2===0?t:1-t))
}
export const tables39=[[4.237,1.404],[4.237,4.286],[4.237,7.116],[6.269,7.116],[8.347,7.116],[8.193,3.408]]
export const chairs39=[[4.267,2.21],[4.267,4.427],[4.267,6.656],[8.201,4.46],[8.201,6.692]]
export const signs39=[[.402,-.362,.614,.628],[2.994,-.692,.749,.94],[5.901,-.562,.479,.815],[5.32,-.505,.498,.52]]
export function outside39(x:number,z:number,r:number){
  const u=z-row39.z,d=x-row39.x
  return d<r&&d>-1.23-r&&u>-.12-r&&u<6.35+r&&signs39.some(([a,b,w,l])=>Math.abs(u-a)<w/2+r&&Math.abs(d-b)<l/2+r)
}
export function level39(x:number,z:number,previous:number){
  const u=z-row39.z,d=x-row39.x
  if(u<0||u>10.12||d<-.68||d>8.68||u-d>6.97)return
  if(d<0||u>9.53||u-d>6.05)return floor39(0)-.135
  if(u>2.97)return floor39(Math.round((previous-floor39(0))/3.28))
  if(u<1.485&&previous<floor39(.5))return floor39(0)
  if(u>1.485&&previous>floor39(3.5))return floor39(4)
  const low=step39(u<1.485?1:0,d)
  return previous>low+3.28?low+6.56:low
}
export function allows39(x:number,z:number,y:number,r:number,h:number){
  const u=z-row39.z,d=x-row39.x
  const same=(n:number)=>Math.abs(y-floor39(n))<.24
  if(u<.148+r||d>8.53-r||y+h>floor39(5))return false
  const back=d>end+.164+r&&(same(1)||same(3))
  const front=d<start-.085-r&&(same(2)||same(4))
  if(Math.abs(u-2.97)<r+.084&&!back&&!front)return false
  if(u<=2.97){
    if(d<.16+r&&(!same(0)||u<.744+r||u>2.76-r))return false
    if(u<1.485&&same(0)&&d>1.22-r)return false
    if(u>1.485&&same(4)&&d>start-r)return false
    if(Math.abs(u-1.485)<.057+r&&d>1.246-r&&d<end+.162+r)return false
    return Math.abs(level39(x,z,y)!-y)<.25
  }
  if(d<.15+r)return false
  if(u>9.37-r&&(!same(0)||Math.abs(d-5.02)+r>.735))return false
  if((6.05+d-u)/Math.SQRT2<.145+r&&(!same(0)||Math.abs(u+d-7.68)/Math.SQRT2+r>.73))return false
  if(same(0))return d<8.11-r&&!tables39.some(([a,b])=>Math.hypot(u-a,d-b)<.896+r)
  if(same(1))return !chairs39.some(([a,b])=>Math.abs(u-a)<1.111+r&&Math.abs(d-b)<.832+r)
  return same(2)||same(3)||same(4)
}
