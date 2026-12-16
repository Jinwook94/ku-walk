import type {Building} from './geo'
import type {ShopFront} from './naks-shop-layout'

const len=Math.hypot(14.2,21.9)
export const row49={x:-472.44,z:606.65,ax:-14.2/len,az:21.9/len,width:1}
export const point49=(u:number,d:number):[number,number]=>[
  row49.x+row49.ax*u+row49.az*d,row49.z+row49.az*u-row49.ax*d]
function local(x:number,z:number){
  const a=x-row49.x,b=z-row49.z
  return [a*row49.ax+b*row49.az,a*row49.az-b*row49.ax]
}
export const width=27.6,depth=14.48,west=11.6,east=18.87,mid=15.235
export const pub=23.995,grill=24.367
export const floor49=(n:number)=>24.202+Math.min(3,n)*3.95+Math.max(0,n-3)*2.946
export const start=3.05,run=.26,count=22,end=start+run*count
export function step49(n:number,d:number){
  const t=Math.max(0,Math.min(count,Math.floor((d-start)/run)+1))/count
  return floor49(n+(n%2===0?t:1-t))
}
export const shop49:ShopFront={...row49,name:'고려대로26길 49 · 치킨매니아·산적 고대점',base:floor49(0),
  plan:{left:0,right:width,doorLeft:5.02,doorRight:6.52,depth,soffit:26.58,floor:0,obstacles:[],
    basement:{bottom:-3.95,floorAt:(u,d)=>u>mid-1.55&&u<mid?step49(-1,d)-floor49(0):0}}}
export const block49:Building=[floor49(8)-floor49(0)+.35,8,0,0,shop49.name,
  [[[0,0],[width,0],[width,depth],[0,depth]].flatMap(([u,d])=>point49(u,d))]]
export function old49(b:Building){
  return !b[4]&&b[5][0][0]===-470.7&&b[5][0][1]===627.8
}
export const menus=[8.27,9.034,9.798,10.562]
export const fixtures49=[...menus.map(u=>[u,-1.217,.718,.433]),[.448,-1.41,.352,.35],
  [17.99,-.453,1.32,.78],[18.61,-1.131,.79,.449],[26.411,-.349,1.834,.652],
  [28.03,5.47,.78,1.72],[28.064,9.171,.923,5.66],[-.484,13.41,.881,1.425]]
export const tables49=[1.32,3.808,7.653,10.17,20.186,23.065,26.034]
  // Leave the space between both Sanjeok doors clear.
  .flatMap(u=>(u>22?[4.872,7.908]:[1.836,4.872,7.908]).map(d=>[u,d]))
export function outside49(x:number,z:number,r:number){
  if(x< -490-r||x> -459+r||z<604-r||z>640+r)return false
  const [u,d]=local(x,z)
  return fixtures49.some(([a,b,w,l])=>Math.abs(u-a)<r+w/2&&Math.abs(d-b)<r+l/2)
}
export function level49(x:number,z:number,previous:number){
  const [u,d]=local(x,z)
  if(u<0||u>width||d>depth||d<(u<west?-1.79:-1.31))return
  if(d<0)return u<west?pub-.088:u>east?grill-.112:floor49(0)-.074
  if(u<west)return pub
  if(u>east)return grill
  if(d<start||d>=end){
    let best=d<start?0:-1
    for(let i=best+2;i<=7;i+=2)if(Math.abs(floor49(i)-previous)<Math.abs(floor49(best)-previous))best=i
    return floor49(best)
  }
  let best=u<mid?-1:0
  for(let n=best+2;n<7;n+=2)if(Math.abs(step49(n,d)-previous)<Math.abs(step49(best,d)-previous))best=n
  return step49(best,d)
}
export function allows49(x:number,z:number,y:number,r:number,h:number){
  const [u,d]=local(x,z)
  if(u<.17+r||d>depth-.19-r||y+h>floor49(8)-.19)return false
  if(Math.min(Math.abs(u-west),Math.abs(u-east))<.091+r)return false
  if(u<west||u>east){
    if(Math.abs(y-(u<west?pub:grill))>.25||d>9.95-r)return false
    if(d<.165+r&&Math.abs(u-(u<west?5.77:23.11))+r>.719)return false
    if(u>width-.18-r&&Math.abs(d-2.416)+r>.71)return false
    return !tables49.some(([a,b])=>Math.abs(a-u)<.744+r&&Math.abs(b-d)<.957+r)
  }
  if(Math.abs(u-mid)>1.46-r||d>11.32-r)return false
  if(d<.17+r&&(Math.abs(u-mid)+r>.71||Math.abs(y-floor49(0))>.25))return false
  if(Math.abs(u-mid)<.078+r&&d>start-.18-r&&d<end+.15+r)return false
  return Math.abs(level49(x,z,y)!-y)<.248
}
