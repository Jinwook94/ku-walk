import {frontage,stopLocal} from './gaeunsa-stop-layout'

export const shabu=frontage(-547.5,201.1,1,.4/Math.hypot(.4,6.3))
export const manbokFloor=28.47
export const manbokTables=[1.43,4.87].flatMap(u=>[1.26,5.08,7.51,9.94,12.37].map(d=>({u,d})))
export function manbokLevel(x:number,z:number,previous:number){
  const [u,d]=stopLocal(shabu,x,z)
  if(u>=-1.64&&u<.16&&d>=-.48&&d<4.04)
    return manbokFloor+.17*Math.max(0,8-Math.floor((d+.48)/.29))
  if(previous<29.32&&u>=.16&&u<6.21&&d>=.08&&d<=14.06)return manbokFloor
}
export function manbokAllows(x:number,z:number,y:number,r:number,head:number){
  const [u,d]=stopLocal(shabu,x,z)
  if(Math.abs(y-manbokFloor)>.2||head>2.4||u+r>6.17||d+r>13.95||d-r<.14)return false
  if(u-r<.19&&(d-r<2.27||d+r>3.93))return false
  return !manbokTables.some(t=>Math.abs(u-t.u)<.91+r&&Math.abs(d-t.d)<.935+r)
}
export function shabuBlocks(x:number,z:number,r:number){
  if(x< -551-r||x> -542+r||z<198-r||z>208+r)return false
  const [u,d]=stopLocal(shabu,x,z)
  return Math.abs(u-3.977)<.466+r&&Math.abs(d+1.91)<.25+r||
    Math.abs(u+1.65)<.063+r&&d>-.48-r&&d<4.1+r||
    Math.abs(d-4.04)<.07+r&&u> -1.65-r&&u<.19+r||
    Math.abs(u-.085)<.065+r&&d>-.48-r&&d<2.27+r
}
