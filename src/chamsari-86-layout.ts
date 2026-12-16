import type {Building} from './geo'
import {fromNorth} from './chamsari-paving-layout'

// Stations increase northward, parallel to the block paving. Depth points into the yard.
export const offset86=5.65,start86=10.718
const offset=offset86,start=start86
const [x,z]=fromNorth(offset,start),[a,b]=fromNorth(offset,start+1)
export const wall86={x,z,ax:a-x,az:b-z,width:1}
export const point86=(u:number,d:number)=>fromNorth(offset+d,start+u)
export const length86=12.311
export const truckU=2.816,truckD=-1.396
const [tx,tz]=point86(truckU,truckD)
export const truck86={x:tx,z:tz,angle:Math.atan2(wall86.ax,wall86.az),model:'porter',paint:'#193d79'} as const
export const mast86=[9.875,10.293]
export const yard86:Building=[2.68,1,0,0,'고려대로24길 55 · 작품86 담장',[
  [x,z,...point86(length86,0),-508.798,654.422,-508.798,665.101]
]]
export function outside86(px:number,pz:number,r:number){
  if(px< -510-r||px> -497+r||pz<654-r||pz>669+r)return false
  const {ax,az}=wall86
  const u=(px-x)*ax+(pz-z)*az,d=(px-x)*az-(pz-z)*ax
  return Math.abs(u-truckU)<2.553+r&&Math.abs(d-truckD)<.872+r||
    mast86.some(a=>Math.hypot(a-u,d+.331)<.171+r)
}
