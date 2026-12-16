import { studentUnionRoomRise, studentUnionUpperPassage } from './ku-student-union-cafeteria-layout'
import { studentUnionDiningDepth, studentUnionDiningInset, studentUnionDiningLeft, studentUnionDiningObstacles } from './ku-student-union-dining-layout'
import type { ShopFront, ShopPlan } from './naks-shop-layout'
import { studentUnionEntrance } from './ku-student-union-forecourt'

export const studentUnionName = '한투스퀘어'
export const studentUnionDoorHalfWidth = .96
export const studentUnionDoorTop = 2.28

const edge = [-19.7,23.1] as const
const length = Math.hypot(...edge)
const ax = edge[0]/length
const az = edge[1]/length

export const studentUnionInteriorPoint = (u: number, depth: number): [number,number] => [
  studentUnionEntrance[0]+ax*u+az*depth,
  studentUnionEntrance[1]+az*u-ax*depth,
]

export const routineCounter = {left:-6.3,right:-1.66,near:6.1,far:7.05}
export const routineTables = [
  {u:-4.98,depth:2.42,radius:.51},
  {u:-5.23,depth:4.83,radius:.53},
  {u:-2.57,depth:3.71,radius:.51},
]

const plan: ShopPlan = {
  left:studentUnionDiningLeft, right:5.35, depth:studentUnionDiningDepth, floor:.03, soffit:3.18,
  doorLeft:-studentUnionDoorHalfWidth, doorRight:studentUnionDoorHalfWidth,
  obstacles:[
    routineCounter,
    ...studentUnionDiningObstacles,
    {left:studentUnionDiningLeft,right:-6.85,near:0,far:10.10},
    {left:-6.85,right:-1.76,near:7.04,far:10.1},
    ...routineTables.map(({u,depth,radius}) => ({
      left:u-radius,right:u+radius,near:depth-radius,far:depth+radius,
    })),
    {left:-1.82,right:-1.59,near:5.15,far:6.12},
  ],
}

export function studentUnionInteriorFront(name: string, base: number): ShopFront | undefined {
  if (name!==studentUnionName && name!=='학생회관') return
  return { x:studentUnionEntrance[0], z:studentUnionEntrance[1], ax, az, width:1, base, plan, name }
}

export const routineCoffeeView = [...studentUnionInteriorPoint(-2.68,2.2),Math.atan2(.925,.38)] as const

function studentUnionDiningCoordinates(front:ShopFront,x:number,z:number): [number,number] | undefined {
  if (front.name!==studentUnionName && front.name!=='학생회관') return
  const dx=x-front.x,dz=z-front.z
  return [-dx*ax-dz*az,dx*az-dz*ax-studentUnionDiningInset]
}

export function studentUnionInteriorHeight(front:ShopFront,x:number,z:number,previous:number) {
  const coords=studentUnionDiningCoordinates(front,x,z)
  if (!coords) return
  const base=front.base+front.plan.floor
  const rise=studentUnionRoomRise(...coords,previous-base)
  if (rise!==undefined) return base+rise
}

export function studentUnionInteriorPassage(front:ShopFront,x:number,z:number,ground:number,radius:number,headroom:number) {
  const coords=studentUnionDiningCoordinates(front,x,z)
  if (!coords) return false
  return studentUnionUpperPassage(...coords,ground-front.base-front.plan.floor,radius,headroom)
}

export const studentUnionDiningView = [...studentUnionInteriorPoint(-2.80,10.49),Math.atan2(az,-ax)+.81] as const
export const studentUnionLobbyView = [...studentUnionInteriorPoint(-1.05,6.45),Math.atan2(az,-ax)-.27] as const
