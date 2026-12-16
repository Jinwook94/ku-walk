import type { Building } from './geo'
import { shopTerrainOpening } from './naks-shop-layout'

type Ground = (x:number,z:number)=>number
export const juniperName='주니퍼빌딩'
export const juniperRing=[
  [-450.04,364.42],[-443.43,366.01],[-437.24,364.46],[-437.68,350.14],[-448.47,350.46],
] as const
export const juniperRoof=12.20
export const juniperBuilding:Building=[juniperRoof,4,1,3,juniperName,[juniperRing.flat()]]

const origin=juniperRing[1], corner=juniperRing[2]
export const juniperFrontWidth=Math.hypot(corner[0]-origin[0],corner[1]-origin[1])
const ax=(corner[0]-origin[0])/juniperFrontWidth
const az=(corner[1]-origin[1])/juniperFrontWidth
export const juniperFrontNormal=[-az,0,ax] as const

export const alphaEntry={
  left:juniperFrontWidth-1.83,right:juniperFrontWidth-.25,
  first:.28,run:.289,count:15,rise:.163,landingEnd:5.66,threshold:.03,soffit:2.73,jamb:.19,
}
export const alphaTerrainOpening=shopTerrainOpening({x:origin[0],z:origin[1],ax,az,width:1},
  alphaEntry.left,alphaEntry.right,.012,alphaEntry.landingEnd)

export function juniperPoint(u:number,d:number):[number,number] {
  return [origin[0]+ax*u+az*d,origin[1]+az*u-ax*d]
}

export function juniperBase(ground:Ground) {
  return ground(...juniperPoint((alphaEntry.left+alphaEntry.right)*.5,-.38))+.135
}

export function juniperView(u:number,d:number,targetU:number,targetD:number) {
  const [x,z]=juniperPoint(u,d),[tx,tz]=juniperPoint(targetU,targetD)
  return [x,z,Math.atan2(tx-x,tz-z)] as const
}

function local(x:number,z:number) {
  const dx=x-origin[0],dz=z-origin[1]
  return [dx*ax+dz*az,dx*az-dz*ax]
}

export function alphaTread(index:number) {
  return alphaEntry.threshold-alphaEntry.rise*index
}
export const alphaLanding=(ground:Ground)=>juniperBase(ground)+alphaTread(alphaEntry.count)

function nearEntry(x:number,z:number) {
  return x>-442 && x<-435 && z>357 && z<367
}

export function alphaSurface(x:number,z:number,previous:number,ground:Ground) {
  if(!nearEntry(x,z)) return
  const [u,d]=local(x,z),entry=alphaEntry
  if(u<entry.left || u>entry.right || d<-.24 || d>entry.landingEnd) return
  const base=juniperBase(ground)
  if(d<entry.first) return base+entry.threshold
  const index=Math.min(entry.count,Math.floor((d-entry.first)/entry.run)+1)
  const floor=base+alphaTread(index)
  if(previous<floor+.57) return floor
}

export function alphaAllows(x:number,z:number,feet:number,radius:number,head:number,ground:Ground) {
  if(!nearEntry(x,z)) return false
  const [u,d]=local(x,z),entry=alphaEntry,base=juniperBase(ground)
  const inset=d<.26 ? entry.jamb : .072
  if(u<entry.left+inset+radius || u>entry.right-inset-radius || d<-.28-radius || d>entry.landingEnd-.06-radius) return false
  return feet+head<base+entry.soffit && feet>alphaLanding(ground)-.09 && feet<base+.36
}

export function alphaBlocks(x:number,z:number,feet:number,radius:number,ground:Ground) {
  if(!nearEntry(x,z)) return false
  const [u,d]=local(x,z),entry=alphaEntry
  if(u<entry.left-.16-radius || u>entry.right+.16+radius || d<-.06-radius || d>entry.landingEnd+.18+radius) return false
  if(feet>juniperBase(ground)+.80) return false
  const inset=d<.26 ? entry.jamb : .072
  return u<entry.left+inset+radius || u>entry.right-inset-radius || d>entry.landingEnd-.06-radius
}
