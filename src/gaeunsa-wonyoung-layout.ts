import type {Building} from './geo'
import type {ShopFront} from './naks-shop-layout'
import {frontage,stopFloor,stopLocal} from './gaeunsa-stop-layout'

export const suite=frontage(-560.64,256.45,-1)
const {point:p,ax,az}=suite
const [x,z]=p(0,14)
export const suiteSide={x,z,ax:-az,az:ax,width:1}
export const wonyoung:ShopFront={...suite,name:'개운사길 27 원영스위트',base:stopFloor,
  plan:{left:.1,right:17.4,depth:13.9,doorLeft:1.12,doorRight:2.58,soffit:2.68,floor:0,obstacles:[]}}
export const suiteBuilding:Building=[18.9,6,0,0,wonyoung.name,[[...p(0,0),...p(17.5,0),...p(17.5,14),...p(0,14)]]]
export const rise=3.24
export const seating=[1.42,4.56,7.61].flatMap(u=>[2.27,5.36,8.45,11.54].map(d=>({u,d})))
export const billiards=[2.15,6.64].flatMap(u=>[3.92,9.97].map(d=>({u,d})))
export const suitePole=p(.8,-3.14)
export const posts=[3.67,6.54,9.41,12.28,15.15]
export function suiteBlocks(x:number,z:number,r:number){
  if(x< -564-r||x> -555+r||z<237-r||z>257+r)return false
  const [u,d]=stopLocal(suite,x,z)
  return Math.hypot(u-.8,d+3.14)<r+.22||Math.hypot(u-4.95,d+2.82)<r+.125||
    posts.some(a=>Math.hypot(u-a,d+3.15)<r+.069)||
    (Math.abs(u-10.37)<r+.33&&Math.abs(d+1.28)<r+.28)||
    (Math.abs(u-16.4)<r+1.07&&Math.abs(d+.62)<r+.62)
}
// Two parallel street entrances. The rear landing joins the restaurant and the return flight.
export function suiteLevel(x:number,z:number,previous:number){
  const [u,d]=stopLocal(suite,x,z)
  if(u<0||u>17.5||d<0||d>14)return
  const floor=Math.round((previous-stopFloor)/rise)
  const steps=(v:number)=>Math.min(18,Math.max(0,1+Math.floor((v-1.68)/.32)))/18
  if(u>=11.5&&u<15.5&&d<9.5&&floor<2){
    if(u<13.5&&floor>=0)return stopFloor+rise*steps(d)
    if(u>=13.5&&floor<=0)return stopFloor-rise*steps(d)
  }
  if(u>=9.5&&u<11.5&&floor>0&&d<9.5)return stopFloor+rise*(1+steps(9.12-d))
  return stopFloor+rise*floor
}
export function suiteAccess(x:number,z:number,y:number,r:number,head:number){
  const [u,d]=stopLocal(suite,x,z)
  if(head>2.94||y<stopFloor-rise-.25||y>stopFloor+2*rise+.19||u-r<.12||u+r>17.38||d+r>13.87)return false
  if(d-r<.14)return Math.abs(y-stopFloor)<.35&&(Math.abs(u-1.85)+r<.73||Math.abs(u-12.5)+r<.91||Math.abs(u-14.5)+r<.91)
  const f=Math.round((y-stopFloor)/rise)
  if(d-r<9.5&&u+r>11.42&&u-r<15.58&&f<2){
    if(Math.abs(u-11.5)<r+.08||Math.abs(u-13.5)<r+.08||Math.abs(u-15.5)<r+.08)return false
    return u<13.5?f>=0:f<=0
  }
  if(f===0)return u+r<5.64&&!(u+r>4.32&&d+r>1.6)&&!(u-r<1&&d+r>3)&&d+r<11.7
  if(f>0&&u+r>9.42&&u-r<11.58&&d-r<9.5){
    if(f===2&&d+r<1.49)return true
    if(f===1&&d-r>7.77)return true
    return u-r>9.58&&u+r<11.42
  }
  if(f===2)return !billiards.some(t=>Math.abs(u-t.u)<.91+r&&Math.abs(d-t.d)<1.61+r)
  return !seating.some(t=>Math.abs(u-t.u)<.86+r&&Math.abs(d-t.d)<1.03+r)
}
