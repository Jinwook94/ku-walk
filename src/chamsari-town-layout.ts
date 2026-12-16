import type {Building} from './geo'
import type {ShopFront} from './naks-shop-layout'

export const townRow={x:-508.74,z:489.272,ax:1,az:0,width:1}
export const point7=(u:number,d:number):[number,number]=>[townRow.x+u,townRow.z-d]
export const width=10.976,depth=8.088,cut=3.524,lip=width-cut,span=cut*Math.SQRT2
export const base=25.572,door=1.564,core=2.558,gateEnd=11.949
export const corner7=(a:number,n:number):[number,number]=>[lip+(a-n)*Math.SQRT1_2,(a+n)*Math.SQRT1_2]
export const outline=[[0,0],[lip,0],[width,cut],[width,depth],[0,depth]]
export const shop7:ShopFront={...townRow,name:'고려대로24가길 7 · GS25 고대타운점',base,
  plan:{left:0,right:width,depth,doorLeft:lip,doorRight:width,soffit:2.824,floor:0,obstacles:[]}}
export const block7:Building=[10.127,3,0,0,shop7.name,[outline.flatMap(([a,b])=>point7(a,b))]]
export function old7([,,,,name,[r]]:Building){
  return !name&&r.length===8&&r[0]===-496&&r[1]===480.6&&r[4]===-505.6&&r[5]===487.7
}
export const racks=[[2.797,3.369,.611,6.944],[4.637,5.372,2.877,6.384],[6.765,7.496,3.811,6.419],
  [9.827,10.757,4.253,7.819],[3.715,9.726,7.204,7.902]]
export const till=[4.984,1.374,2.455,.863]
export const fridges=[[.433,-.524,.753,.896],[2.967,-.533,1.319,.932],[4.326,-.533,1.322,.932]]
export const atm=[width+.472,5.619,.883,.801]
export const crates=[4.993,5.763,6.532].map(u=>[u,-.416,.747,.676])
export const barriers=[[7.205,-1.791],[width+1.322,3.583],[width+1.206,7.878]]
export const street=[...crates,atm,...barriers.map(([u,d])=>[u,d,.432,.432]),[width-.144,(depth+gateEnd)/2,.262,gateEnd-depth],
  [.082,-1.572,.156,.156]]
function hit(items:number[][],u:number,d:number,r:number){
  return items.some(([a,b,w,l])=>Math.abs(a-u)<w/2+r&&Math.abs(b-d)<l/2+r)
}
export function outside7(x:number,z:number,r:number){
  const u=x-townRow.x,d=townRow.z-z
  if(u<-.21-r||u>width+1.606+r||d< -2.251-r||d>gateEnd+r)return false
  const a=(u-lip+d)*Math.SQRT1_2,n=(d-u+lip)*Math.SQRT1_2
  return hit(street,u,d,r)||hit(fridges,a,n,r)
}
export const step7=(n:number)=>base-(n< -1.195?.318:n<-.912?.159:0)
export function level7(x:number,z:number){
  const u=x-townRow.x,d=townRow.z-z,n=(d-u+lip)*Math.SQRT1_2
  if(u<0||u>width+1.493||d< -1.493||d>depth||n< -1.493)return
  return step7(Math.min(d,width-u,n))
}
export function allows7(x:number,z:number,y:number,r:number,h:number){
  const u=x-townRow.x,d=townRow.z-z
  const a=(u-lip+d)*Math.SQRT1_2,n=(d-u+lip)*Math.SQRT1_2
  if(h>2.188||Math.abs(y-base)>.312||u<core+.081+r||u>width-.156-r||d<.149+r||d>depth-.15-r)return false
  if(n<.188+r&&Math.abs(a-door)+r>.579)return false
  return !hit([till],u,d,r)&&!racks.some(([l,b,t,f])=>u>l-r&&u<b+r&&d>t-r&&d<f+r)
}
