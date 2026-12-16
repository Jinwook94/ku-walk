import type { Building } from './geo'

const origin=[85.3,-394.3] as const
const span=[-28.4,-123.4] as const
export const kbJongamWidth=Math.hypot(...span)
const ax=span[0]/kbJongamWidth,az=span[1]/kbJongamWidth
export const kbJongamNormal:[number,0,number]=[az,0,-ax]
export const kbJongamDepth=23.8
export const kbJongamHeight=21.45
export const kbJongamUpperEnd=105.15
export const kbJongamAnnexHeight=14.30
export const kbJongamName='KB국민은행'

export function kbJongamPoint(u:number,d=0):[number,number] {
  return [origin[0]+ax*u-az*d,origin[1]+az*u+ax*d]
}

const ring=[kbJongamPoint(0),kbJongamPoint(kbJongamWidth),kbJongamPoint(kbJongamWidth,kbJongamDepth),
  kbJongamPoint(0,kbJongamDepth)].flat()
export const kbJongamBuilding:Building=[kbJongamHeight,5,0,1,kbJongamName,[ring]]

export const kbJongamPortals=[
  {left:56.91,right:73.93,depth:2.75,ceiling:6.95,steps:6,foot:-5.37,landing:-3.10,floor:1.09},
  {left:112.24,right:125.84,depth:1.54,ceiling:4.84,steps:6,foot:-5.55,landing:-3.01,floor:1.12},
]

export const kbJongamColumns=[
  {u:60.25,d:.36,radius:.205},
  {u:69.18,d:.36,radius:.205},
]

export function kbJongamBase(terrain:(x:number,z:number)=>number) {
  return terrain(...kbJongamPoint(64,-4.5))
}

function local(x:number,z:number):[number,number] {
  const dx=x-origin[0],dz=z-origin[1]
  return [dx*ax+dz*az,-dx*az+dz*ax]
}

export function kbJongamStepHeight(x:number,z:number,previous:number,terrain:(x:number,z:number)=>number) {
  if(x<49||x>86||z< -530||z> -438) return
  const [u,d]=local(x,z)
  const entry=kbJongamPortals.find(p=>u>=p.left && u<=p.right && d>=p.foot && d<=p.depth-.08)
  if(!entry) return
  const {foot,landing,steps,floor}=entry
  const step=Math.min(steps,Math.floor((d-foot)/(landing-foot)*steps)+1)
  const height=kbJongamBase(terrain)+step*floor/steps
  const base=terrain(x,z)
  return previous<height-.29 && height-base>.24 ? undefined : height
}

export function kbJongamAllows(x:number,z:number,head:number,radius:number,base:number) {
  const [u,d]=local(x,z)
  if(kbJongamColumns.some(col=>Math.hypot(u-col.u,d-col.d)<radius+col.radius)) return false
  return kbJongamPortals.some(p=>u>p.left+radius && u<p.right-radius && d<p.depth-radius && head<base+p.ceiling)
}

const heading=Math.atan2(-az,ax)
export const kbJongamStreetView=[...kbJongamPoint(20.1,-30.7),heading+.43] as const
export const kbJongamRecessView=[...kbJongamPoint(65.35,-8.08),heading] as const
export const kbJongamBranchView=[...kbJongamPoint(119.36,-8.13),heading] as const
