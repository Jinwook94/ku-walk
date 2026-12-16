type Point = readonly [number,number]
type Ground = (x:number,z:number)=>number

const origin = [-421.85,293.67] as const
const edge = [8.5,-9.5] as const
const length = Math.hypot(...edge)
const tx = edge[0]/length
const tz = edge[1]/length
export const kuMediaEntryNormal: [number,0,number] = [tz,0,-tx]

export function kuMediaEntryPoint(u:number,depth:number): [number,number] {
  return [origin[0]+tx*u+tz*depth,origin[1]+tz*u-tx*depth]
}

export const kuMediaVestibule = {
  left:-3.10,right:3.22,back:-11.26,door:-7.58,doorLeft:-1.30,doorRight:.93,
  soffit:4.11,interiorCeiling:3.35,
} as const

export const kuMediaPorchPiers = [
  {left:-3.34,right:-2.67,near:1.16,far:1.99},
  {left:2.55,right:3.23,near:1.16,far:1.99},
  {left:-3.10,right:-2.40,near:-4.31,far:-3.47},
] as const

export const kuMediaPorchRail = {u:-3.11,near:-7.53,far:1.78,height:1.04} as const
export const kuMediaEntryView = [...kuMediaEntryPoint(-.42,6.8),Math.atan2(-tz,tx)] as const

// The education media center directs visitors past the cinema stairs at ground level.
export const kuMediaApproachCenterline = [
  [-378.9,269.1],[-386.8,271.4],[-390.9,274.2],[-392.9,276.6],
  // Pass between the court posts, then turn below both sets of stairs.
  [-397.50,277.06],[-403.69,283.97],[-409.65,278.62],[-416.5,277.8],[-427.1,290.3],kuMediaEntryPoint(0,4.8),kuMediaEntryPoint(0,2.0),
] as const
export const kuMediaApproachView = [
  ...kuMediaApproachCenterline[4],
  Math.atan2(kuMediaApproachCenterline[5][0]-kuMediaApproachCenterline[4][0],
    kuMediaApproachCenterline[5][1]-kuMediaApproachCenterline[4][1]),
] as const

function local(x:number,z:number):Point {
  const dx=x-origin[0],dz=z-origin[1]
  return [dx*tx+dz*tz,dx*tz-dz*tx]
}

function nearEntry(x:number,z:number,padding=0) {
  return x>=-429-padding && x<=-410+padding && z>=285-padding && z<=304+padding
}

export function kuMediaPorchFloor(ground:Ground) {
  return ground(...kuMediaEntryPoint(0,2.9))+.076
}

export function kuMediaEntryHeight(x:number,z:number,ground:Ground) {
  if (!nearEntry(x,z)) return
  const [u,d]=local(x,z)
  const {left,right,back}=kuMediaVestibule
  if (u<left || u>right || d<back || d>4.9) return
  const level=kuMediaPorchFloor(ground)
  if (d<=2.26) return level
  const slope=(d-2.26)/(4.9-2.26)
  return level+(ground(...kuMediaEntryPoint(u,4.9))+.075-level)*slope
}

export function kuMediaPorchFixturesBlock(x:number,z:number,y:number,radius:number,ground:Ground) {
  if (!nearEntry(x,z,radius) || y>kuMediaPorchFloor(ground)+kuMediaVestibule.soffit) return false
  const [u,d]=local(x,z)
  if (kuMediaPorchPiers.some(({left,right,near,far})=>
    u+radius>left && u-radius<right && d+radius>near && d-radius<far)) return true
  const rail=kuMediaPorchRail
  return Math.abs(u-rail.u)<radius+.07 && d+radius>rail.near && d-radius<rail.far &&
    y<kuMediaPorchFloor(ground)+rail.height
}

export function kuMediaEntryAllows(x:number,z:number,y:number,radius:number,headroom:number,ground:Ground) {
  if (!nearEntry(x,z,radius)) return false
  const [u,d]=local(x,z)
  const {left,right,back,door,doorLeft,doorRight,soffit,interiorCeiling}=kuMediaVestibule
  const floor=kuMediaPorchFloor(ground)
  const head=d<door ? interiorCeiling : soffit
  if (y<floor-.2 || y+headroom>floor+head || u-radius<left || u+radius>right || d-radius<back || d>2.4) return false
  if (Math.abs(d-door)>radius+.12) return true
  return u-radius>doorLeft && u+radius<doorRight && y+headroom<floor+2.52
}
