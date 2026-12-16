import type {Building} from './geo'
import type {ShopFront} from './naks-shop-layout'

// u runs along Anam-ro, d towards the north end of the outdoor tables.
export const butcherRow={x:-501.91,z:675.14,ax:Math.cos(.479),az:Math.sin(.479),width:1}
const {x,z,ax,az}=butcherRow
export const butcherPoint=(u:number,d:number):[number,number]=>[x+ax*u+az*d,z+az*u-ax*d]
function local(a:number,b:number){
  return [(a-x)*ax+(b-z)*az,(a-x)*az-(b-z)*ax]
}
export const width=11.92,depth=17.4,cut=2.24,core=8.36,mid=(core+width)/2
export const start=1.74,count=19,run=.254,end=start+count*run,back=8.16
export const butcherFloor=(n:number)=>25.11+3.29*n
export function tread(n:number,d:number){
  const fraction=Math.max(0,Math.min(count,Math.floor((d-start)/run)+1))/count
  return butcherFloor(n+(n%2?1-fraction:fraction))
}
export const butcherShop:ShopFront={...butcherRow,name:'안암로 81-4 · 고대정육식당·SS헤어',base:butcherFloor(0),
  plan:{left:0,right:width,depth,doorLeft:8.61,doorRight:11.67,soffit:16.45,floor:0,obstacles:[],
    basement:{bottom:-3.29,floorAt:(u,d)=>u>core&&u<mid?tread(-1,d)-butcherFloor(0):0}}}
export const butcherBlock:Building=[16.84,5,0,0,butcherShop.name,[
  [[cut,0],[width,0],[width,depth],[0,depth],[0,cut]].flatMap(([u,d])=>butcherPoint(u,d))
]]
export const patio=[4.44,6.155,7.87,9.585,11.3]
export const boards=[[-2.09,13.85],[-2.09,14.55],[-.438,1.81],[.016,1.356]]
export const fixtures=[[13.382,.565,2.535,2.59],[15.33,.13,1.046,.608],...boards.map(([u,d])=>[u,d,.585,.585]),...patio.map(d=>[-.79,d,1.44,1.336]),
  [-.633,3.06,1.043,1.039],[-.503,16.57,.91,1.151],[7.862,-.56,.592,.65],[11.69,-.48,.575,.575]]
export const dining=[2.28,5.12,7.46,10.284].flatMap(u=>[4.12,7.054,10.214,14.523]
  .filter(d=>u<7||d>8.5).map(d=>[u,d]))
export const salon=[3.28,6.37,9.46,12.55,15.64]
export const ping=[3.19,8.1,13.01]
export function outsideButcher(x:number,z:number,r:number){
  if(x< -506-r||x> -481+r||z<657-r||z>682+r)return false
  const [u,d]=local(x,z)
  return fixtures.some(([a,b,w,h])=>Math.abs(a-u)<w/2+r&&Math.abs(b-d)<h/2+r)
}
export function butcherLevel(x:number,z:number,previous:number){
  const [u,d]=local(x,z)
  if(u< -1.53||u>width||d<-.56||d>depth)return
  if(u<0||d<0||u+d<cut)return u<0&&d>cut&&d<12?25.025:24.997
  if(u<core||d>back)return butcherFloor(Math.round((previous-25.11)/3.29))
  let best=-Infinity
  for(let n=-1;n<=4;n++){
    if(d<start?n%2!==0:d>=end?n%2===0:n===4||(u<mid)!==!!(n%2))continue
    const y=d<start||d>=end?butcherFloor(n):tread(n,d)
    if(Math.abs(previous-y)<Math.abs(previous-best))best=y
  }
  return best
}
export function allowsButcher(x:number,z:number,y:number,r:number,h:number){
  const [u,d]=local(x,z),n=Math.round((y-25.11)/3.29)
  if(u>width-.148-r||d>depth-.16-r||y+h>butcherFloor(5)-.18)return false
  if(d<back+.081+r&&u>core-.081-r){
    const landing=n!==0&&(n%2?d>end+.16+r:d<start-.16-r)
    if(Math.abs(u-core)<.081+r&&!landing||d>back-.081-r&&u>core-.081-r)return false
    if(u<core)return true
    if(d<.17+r&&(n!==0||Math.abs(u-mid)+r>1.501))return false
    if(d>start-.16-r&&d<end+.16+r&&Math.abs(u-mid)<.08+r)return false
    if(n===4&&d>start-.16-r&&u>mid&&y>butcherFloor(4)-.22)return false
    return Math.abs(butcherLevel(x,z,y)!-y)<.21
  }
  if(d<.16+r||u<.16+r&&(n!==0||Math.abs(d-12.835)+r>.713))return false
  if((u+d-cut)/Math.SQRT2<.16+r&&(n!==0||Math.abs(u-d)/Math.SQRT2+r>.718))return false
  if(n===0||n===-1)return d<16.244-r&&!dining.some(([a,b])=>Math.abs(a-u)<.867+r&&Math.abs(b-d)<.968+r)
  if(n===1)return u>2.12+r||salon.every(t=>Math.abs(d-t)>.737+r)
  if(n===2)return u<2.54-r||u>4.064+r||ping.every(t=>Math.abs(d-t)>1.37+r)
  return true
}
