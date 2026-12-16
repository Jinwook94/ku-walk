import type {Building} from './geo'
import type {ShopFront} from './naks-shop-layout'
import {fromAnam} from './chamsari-paving-layout'

const [x,z]=fromAnam(-4.187,26.52),[a,b]=fromAnam(-4.187,25.52)
export const row81={x,z,ax:a-x,az:b-z,width:1}
const {ax,az}=row81
export const point81=(u:number,d:number):[number,number]=>[x+ax*u+az*d,z+az*u-ax*d]
function local(px:number,pz:number){
  return [(px-x)*ax+(pz-z)*az,(px-x)*az-(pz-z)*ax]
}
export const width=18,depth=197.1/width,core=15,mid=(core+width)/2
export const start=1.74,count=19,run=.254,end=start+count*run,back=8.16
export const floor81=(n:number)=>25.116+3.29*n
export const florist=3.414,grill=10.374,partition=5.64
export const tables=[7.176,10.328,13.513].flatMap(u=>[2.591,5.619,8.712].filter(d=>u!==10.328||d>7).map(d=>[u,d]))
export const units=[2.964,3.798,4.632]
export function outside81(x:number,z:number,r:number){
  if(x< -508-r||x> -484+r||z<684-r||z>708+r)return false
  const [u,d]=local(x,z)
  return d<0&&d>-.528-r&&(u>.424-r&&u<5.344+r||u>7.651-r&&u<8.356+r||u>13.606-r&&u<14.98+r)
}
export function entrance(d:number,steps:number){
  return floor81(0)+Math.max(-steps,Math.floor(d/.298))*.158
}
export function tread(n:number,d:number){
  const fraction=Math.max(0,Math.min(count,Math.floor((d-start)/run)+1))/count
  return floor81(n+(n%2?1-fraction:fraction))
}
export const shop81:ShopFront={...row81,name:'안암로 81 · 꽃들일랑·유성집·2U',base:floor81(0),
  plan:{left:0,right:width,depth,doorLeft:15.16,doorRight:17.84,soffit:14.16,floor:0,obstacles:[],
    basement:{bottom:-3.29,floorAt:(u,d)=>u>core&&u<mid?tread(-1,d)-floor81(0):0}}}
export const block81:Building=[14.31,4,0,0,shop81.name,[
  [[0,0],[width,0],[width,depth],[0,depth]].flatMap(([u,d])=>point81(u,d))
]]
export function level81(x:number,z:number,previous:number){
  const [u,d]=local(x,z)
  if(u< -1.53||u>width||d<-.94||d>depth)return
  if(u<0)return Math.abs(d-florist)<1.24?entrance(u,4):undefined
  if(d<0)return Math.abs(u-grill)<1.94||u>=core?entrance(d,3):undefined
  if(u<core||d>back)return floor81(Math.round((previous-25.116)/3.29))
  let best=-Infinity
  for(let n=-1;n<=4;n++){
    if(d<start?n%2!==0:d>=end?n%2===0:n===4||(u<mid)!==!!(n%2))continue
    const y=d<start||d>=end?floor81(n):tread(n,d)
    if(Math.abs(previous-y)<Math.abs(previous-best))best=y
  }
  return best
}
export function allows81(x:number,z:number,y:number,r:number,h:number){
  const [u,d]=local(x,z),n=Math.round((y-25.116)/3.29)
  if(u>width-.148-r||d>depth-.16-r||y+h>floor81(4)+2.46)return false
  if(d<back+.081+r&&u>core-.081-r){
    const landing=n!==0&&(n%2?d>end+.16+r:d<start-.16-r)
    if(Math.abs(u-core)<.081+r&&!landing||d>back-.081-r&&u>core-.081-r)return false
    if(u<core)return true
    if(d<.17+r&&(n!==0||Math.abs(u-mid)+r>1.34))return false
    if(d>start-.16-r&&d<end+.16+r&&Math.abs(u-mid)<.08+r)return false
    if(n===4&&d>start-.16-r&&u>mid&&y>floor81(4)-.22)return false
    return Math.abs(level81(x,z,y)!-y)<.21
  }
  if(d<.16+r&&(n!==0||Math.abs(u-grill)+r>.716))return false
  if(u<.16+r&&(n!==0||Math.abs(d-florist)+r>.716))return false
  if(n===4)return d>.185+r&&u>.184+r
  if(n!==0)return true
  if(Math.abs(u-partition)<.087+r)return false
  if(u<partition)return d>.932+r&&d<depth-.821-r&&u<4.716-r
  if(Math.abs(u-12.286)<.796+r&&Math.abs(d-1.025)<.342+r)return false
  return !tables.some(([a,b])=>Math.abs(u-a)<1.007+r&&Math.abs(d-b)<1.036+r)
}
