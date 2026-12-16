import type { Geography, Point } from './geo'
import { entranceStairs, streetStairDrop, streetStepDepth, stairRise, type EntranceStairs } from './stations'
import { naksWalkThroughExits } from './station-canopy-specs'

const directionLength=Math.hypot(.897,.442)
const west=-.897/directionLength, north=-.442/directionLength
export const naksHallAngle=Math.atan2(-north,west)
// Registered to the exit group and the long axis of the 2022 B1 plan.
const originX=14.13, originZ=12.06
export const naksHallElevation=43.4
export const naksPassageHeight=2.58
const junction=52.8, halfJunction=2.74, halfHall=8.72, halfReach=20.4, eastNorthReach=22.1

export const naksHallOutline=[
  -64,-halfHall,-junction-halfJunction,-halfHall,-junction-halfJunction,-halfReach,-junction+halfJunction,-halfReach,
  -junction+halfJunction,-halfHall,junction-halfJunction,-halfHall,junction-halfJunction,-halfReach,junction+halfJunction,-halfReach,
  junction+halfJunction,-halfHall,97,-halfHall,97,halfHall,56.90,halfHall,
  56.90,26.94,40.55,26.94,40.55,21.83,junction-halfJunction,21.83,junction-halfJunction,halfHall,
  -junction+halfJunction,halfHall,-junction+halfJunction,eastNorthReach,-junction-halfJunction,eastNorthReach,-junction-halfJunction,halfHall,-64,halfHall,
]

export function toNaksHall(x:number,z:number): [number,number] {
  return [(x-originX)*west+(z-originZ)*north,-(x-originX)*north+(z-originZ)*west]
}

export function toNaksStreet(x:number,z:number): [number,number] {
  return [originX+x*west-z*north,originZ+x*north+z*west]
}

export interface NaksAccess {
  point: Point
  stairs: EntranceStairs
  number: number
  x: number
  z: number
  direction: number
  join: number
  run: number
  width: number
  upperRun: number
  upperHeight: number
  lowerSteps: number
  lowerTread: number
}

export function naksAccessPlan(geo:Geography) {
  const access:NaksAccess[]=[]
  for(const [point,stairs] of entranceStairs(geo)) {
    if (!naksWalkThroughExits.has(point[3])) continue
    const [x,z]=toNaksHall(point[1],point[2])
    const join=Math.sign(x)*(junction+(stairs.powered ? halfJunction : -halfJunction))
    const direction=Math.sign(join-x)
    const run=direction*(join-x)
    const upperRun=streetStepDepth(stairs,stairs.steps)
    const upperHeight=stairs.y+stairs.landingY-stairs.steps*stairRise-naksHallElevation
    const lowerSteps=Math.max(1,Math.round(upperHeight/stairRise))
    const lowerTread=Math.min(.325,(run-upperRun-.52)/lowerSteps)
    access.push({point,stairs,x,z,direction,join,run,width:stairs.halfWidth*2,
      number:Number(point[3].split('|')[1]),upperRun,upperHeight,lowerSteps,lowerTread})
  }
  return access
}

export function findNaksAccess(access:readonly NaksAccess[],x:number,z:number) {
  for (const link of access) {
    const run=(x-link.x)*link.direction
    if (run>=-1.42 && run<=link.run+.03 && Math.abs(z-link.z)<link.width*.5-.11) return {link,run}
  }
}

export function naksAccessHeight(link:NaksAccess,run:number) {
  if (link.stairs.powered) {
    const {beltStart}=link.stairs.powered
    const angle=(run-beltStart)/(naksBeltEnd(link)-beltStart)
    return link.upperHeight*(1-Math.min(1,Math.max(0,angle)))
  }
  if (run <= link.upperRun) {
    const {stairs}=link
    return stairs.y+stairs.landingY-naksHallElevation-streetStairDrop(stairs,run)
  }
  const count=Math.min(link.lowerSteps,(run-link.upperRun)/link.lowerTread+.5)
  return link.upperHeight*(1-count/link.lowerSteps)
}

export function naksBeltEnd(link:NaksAccess) {
  const powered=link.stairs.powered
  return powered?.riseOverRun
    ? Math.min(link.run-.58,powered.beltStart+link.upperHeight/powered.riseOverRun)
    : link.run-.58
}

export function naksAccessCover(link:NaksAccess) {
  if (!link.stairs.powered) return link.stairs.depth-.053
  const {beltStart,approachY}=link.stairs.powered
  return beltStart+(naksBeltEnd(link)-beltStart)*(naksPassageHeight+approachY+.055)/link.upperHeight
}

export function naksBeltMotion(link:NaksAccess,run:number,z:number) {
  const powered=link.stairs.powered
  if(!powered || run<powered.beltStart-.22 || run>naksBeltEnd(link)+.34) return 0
  const lane=z-link.z
  // At either entrance the lane on the traveler's right takes them downstairs.
  return Math.abs(lane)<.17 || Math.abs(lane)>powered.lane+powered.beltWidth*.5 ? 0 : Math.sign(lane)*powered.beltSpeed
}

export function naksHallEntry(access:readonly NaksAccess[],number:number): [number,number,number] {
  const link=access.find(exit=>exit.number===number)
  if (link) return [link.join+link.direction*1.30,link.z,link.z>0 ? Math.PI : 0]
  return [number<4 || number>6 ? -junction : junction,number<=4 ? -11 : 11,number<=4 ? 0 : Math.PI]
}

export function naksHallWallSpans(ax:number,az:number,bx:number,bz:number,access:readonly NaksAccess[]) {
  if (ax!==bx) return [[ax,az,bx,bz]]
  const low=Math.min(az,bz), high=Math.max(az,bz)
  const openings=access.filter(link=>link.join===ax && link.z>low && link.z<high)
    .map(link=>[link.z-link.width*.5,link.z+link.width*.5]).sort((a,b)=>a[0]-b[0])
  let start=low
  const spans:number[][]=[]
  for(const [left,right] of openings) {
    if (left>start) spans.push([ax,start,ax,left])
    start=Math.max(start,right)
  }
  if (start<high) spans.push([ax,start,ax,high])
  return spans
}
