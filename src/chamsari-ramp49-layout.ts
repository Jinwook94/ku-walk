import {serviceLane} from './chamsari-paving-layout'

const [x,z]=serviceLane(0,0),[a,b]=serviceLane(0,1)
export const rampFrame={x,z,ax:a-x,az:b-z,width:1}
export const entry=3.226,center=28.08,half=1.86,bend=14.415,radius=4.82
export const straight=bend-entry,arcEnd=straight+radius*Math.PI/2,stop=arcEnd+3.6
const axis=center-radius
export const rampY=(s:number)=>24.747-Math.min(arcEnd,Math.max(0,s))*.229
// Centerline station in metres. Positive offset runs along the outer wall.
export function rampLocal(s:number,offset=0){
  if(s<=straight)return [entry+s,center+offset] as const
  if(s>=arcEnd)return [bend+radius+offset,axis-(s-arcEnd)] as const
  const t=(s-straight)/radius
  return [bend+(radius+offset)*Math.sin(t),axis+(radius+offset)*Math.cos(t)] as const
}
export const rampPoint=(s:number,offset=0)=>serviceLane(...rampLocal(s,offset))
export const cones=[30.61,31.41,32.145]
const [vx,vz]=serviceLane(7.083,31.473)
export const rampVan={x:vx,z:vz,angle:Math.atan2(-rampFrame.az,rampFrame.ax),model:'carnival',paint:'#232630'} as const
function coords(px:number,pz:number){
  const {ax,az}=rampFrame
  const u=(px-x)*az-(pz-z)*ax,d=(px-x)*ax+(pz-z)*az
  if(u<=bend)return {u,d,s:u-entry,w:d-center}
  if(d<=axis)return {u,d,s:arcEnd+axis-d,w:u-bend-radius}
  return {u,d,s:straight+radius*Math.atan2(u-bend,d-axis),w:Math.hypot(u-bend,d-axis)-radius}
}
export function ramp49Height(px:number,pz:number,previous:number){
  if(px< -469||px> -445||pz<630||pz>657)return
  const {s,w,d}=coords(px,pz)
  if(s<-.656||s>stop+.1||Math.abs(w)>half+.015)return
  if(d<center-half&&previous>23.1)return
  return rampY(s)
}
export function ramp49Blocks(px:number,pz:number,y:number,r:number){
  if(px< -469||px> -445||pz<630||pz>657)return false
  const {u,d,s,w}=coords(px,pz)
  if(d>30.23-r){
    if(Math.abs(u-7.083)<2.585+r&&Math.abs(d-31.473)<1.016+r)return true
    if(Math.abs(u-3.686)<r+.175&&cones.some(t=>Math.abs(d-t)<r+.175))return true
  }
  if(y<23.1&&u>bend-r&&d<center+half+r&&d>axis-4.8-r&&u<bend+radius+half+1){
    return s>stop-r||Math.abs(w)>half-.172-r
  }
  if(u<entry-r||u>21.59+r||d<center-half-r||d>center+half+.298+r)return false
  return Math.abs(w)>half-.172-r||s>stop-r
}
