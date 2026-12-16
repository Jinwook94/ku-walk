import { inchonCourtLamps } from './ku-inchon-court-layout'

type Terrain = (x:number,z:number)=>number

export const inchonHallName = '인촌기념관'
const origin = [-432,38] as const
const end = [-384.4,-14.4] as const
export const inchonWidth = Math.hypot(end[0]-origin[0],end[1]-origin[1])
export const inchonAxis = [(end[0]-origin[0])/inchonWidth,(end[1]-origin[1])/inchonWidth] as const
export const inchonOut = [-inchonAxis[1],inchonAxis[0]] as const
export const inchonCenter = inchonWidth*.5
export const inchonTowerTop = 22.3
export const inchonPlanters = [
  [6.4,inchonCenter-9.2],[inchonCenter+9.2,64.45],
] as const
export const inchonPines = [
  [5.8,5.1,6.6],[10.5,4.38,7.1],[19.2,4.9,5.8],[24.9,3.86,4.2],
  [45.6,3.48,4.8],[52.9,5.3,6.9],[61.5,4.8,7.8],[65.8,5.3,6.3],
] as const
export const inchonDoor = {half:2.42,depth:2.12}
export const inchonStairs = {half:9.2,landing:1.85,bottom:5.43,count:9} as const

export function inchonPoint(u:number,d:number):[number,number] {
  return [origin[0]+u*inchonAxis[0]+d*inchonOut[0],origin[1]+u*inchonAxis[1]+d*inchonOut[1]]
}

export function inchonLocal(x:number,z:number):[number,number] {
  const dx=x-origin[0],dz=z-origin[1]
  return [dx*inchonAxis[0]+dz*inchonAxis[1],dx*inchonOut[0]+dz*inchonOut[1]]
}

export function inchonStairFoot(terrain:Terrain) {
  return terrain(...inchonPoint(inchonCenter,inchonStairs.bottom))+.055
}

export function inchonFloor(terrain:Terrain) {
  return inchonStairFoot(terrain)+1.35
}

export function inchonWalkHeight(x:number,z:number,terrain:Terrain) {
  const [u,d]=inchonLocal(x,z)
  if (Math.abs(u-inchonCenter)>inchonStairs.half || d>inchonStairs.bottom || d< -inchonDoor.depth) return
  if (d<0 && Math.abs(u-inchonCenter)>inchonDoor.half) return
  const {landing,bottom,count}=inchonStairs
  const step=Math.max(0,Math.ceil((d-landing)/(bottom-landing)*count-1e-7))
  return inchonFloor(terrain)-step*1.35/count
}

export function inchonPlanterBlocks(x:number,z:number,radius:number) {
  const [u,d]=inchonLocal(x,z)
  if(inchonCourtLamps.some(([ax,az])=>Math.hypot(u-ax,d-az)<.20+radius)) return true
  return d>=1.6-radius && d<=5.9+radius &&
    inchonPlanters.some(([left,right])=>u>=left-radius && u<=right+radius)
}

export function inchonPorchAllows(x:number,z:number,radius:number,ground:number,headroom:number,floor:number) {
  if(ground<floor-.25 || ground+headroom>floor+3.42) return false
  const [u,d]=inchonLocal(x,z)
  return Math.abs(u-inchonCenter)+radius<inchonDoor.half && d-radius> -inchonDoor.depth && d<1
}

// Camera positions from the September 2026 panoramas and the pedestrian landing.
export function inchonView(x:number,z:number) {
  const [targetX,targetZ]=inchonPoint(inchonCenter,0)
  return [x,z,Math.atan2(targetX-x,targetZ-z)] as const
}
