import type { ShopFront } from './naks-shop-layout'

export const hongkong = {
  portal:{left:1.013,right:1.141,near:-1.30,far:1.01},
  stairs:{left:1.028,right:1.126,near:-.71,steps:19,tread:.279,rise:.174,street:.60},
  landing:{left:1.028,right:1.126,near:4.50,far:6.48},
  room:{left:.196,right:1.126,near:6.14,far:13.02},
  benches:[{left:.226,right:.903,near:12.40,far:12.92},{left:.216,right:.249,near:6.24,far:11.80}],
  tables:[
    {left:.289,right:.368,near:11.18,far:12.18},
    {left:.419,right:.499,near:11.18,far:12.18},
    {left:.550,right:.629,near:11.18,far:12.18},
    {left:.681,right:.759,near:11.18,far:12.18},
    {left:.814,right:.892,near:11.18,far:12.18},
    {left:.276,right:.356,near:7.98,far:8.97},
    {left:.276,right:.356,near:9.65,far:10.64},
    {left:.477,right:.558,near:9.19,far:10.22},
    {left:.631,right:.711,near:9.19,far:10.22},
  ],
  counter:{left:.794,right:.932,near:8.95,far:10.37},
  kitchen:{left:.393,right:.782,near:6.20,far:7.79},
} as const

export const hongStairEnd=hongkong.stairs.near+hongkong.stairs.steps*hongkong.stairs.tread
export const hongFloor=hongkong.stairs.street-hongkong.stairs.steps*hongkong.stairs.rise
export const hongCeiling=hongFloor+2.71

export function hongDoorPoints(width:number) {
  const jamb=hongkong.stairs.right*width,mouth=-hongkong.portal.near
  return [[jamb-.025,mouth-.035],[jamb-.325,mouth+.815]] as const
}

const {portal,stairs,room,landing,benches,tables,counter,kitchen}=hongkong
const furnishings=[...benches,...tables,counter,kitchen]

function position(front:ShopFront,x:number,z:number) {
  const dx=x-front.x,dz=z-front.z
  return [(dx*front.ax+dz*front.az)/front.width,dx*front.az-dz*front.ax]
}

function contains(area:{left:number;right:number;near:number;far:number},u:number,d:number) {
  return u>=area.left && u<=area.right && d>=area.near && d<=area.far
}

const stairwell={left:stairs.left,right:stairs.right,near:stairs.near,far:hongStairEnd}

export function hongKongHeight(front:ShopFront,x:number,z:number,y:number) {
  const [u,d]=position(front,x,z)
  const previous=y-front.base
  if (contains(stairwell,u,d)) {
    const step=Math.min(stairs.steps,1+Math.floor((d-stairs.near)/stairs.tread))
    const tread=stairs.street-step*stairs.rise
    return Math.abs(previous-tread)<=.80 ? front.base+tread : null
  }
  if (u>=stairs.left && u<=stairs.right && d>=portal.near-.23 && d<stairs.near) {
    return front.base+stairs.street
  }
  if (previous<hongFloor+.80 && (contains(landing,u,d) || contains(room,u,d))) return front.base+hongFloor
}

export function hongKongObstacle(front:ShopFront,x:number,z:number,y:number,radius:number,headroom:number) {
  const [u,d]=position(front,x,z)
  const height=y-front.base
  const across=radius/front.width
  if (u<room.left-across || u>portal.right+across || d<portal.near-radius-.45 || d>room.far+radius) return false

  if (Math.abs(d-portal.near)<radius+.86 && height<2.75 && height+headroom>stairs.street) {
    const [[a,b],[c,e]]=hongDoorPoints(front.width)
    const du=c-a,dd=e-b,dx=u*front.width-a,dz=-d-b
    const t=Math.min(1,Math.max(0,(dx*du+dz*dd)/(du*du+dd*dd)))
    if ((dx-t*du)**2+(dz-t*dd)**2<(radius+.029)**2) return true
  }
  if (d+radius>portal.near && d-radius<portal.far && height<3.41 && height+headroom>.42 &&
      u+across>portal.left && u-across<portal.right && (u-across<stairs.left || u+across>stairs.right)) return true
  if (u+across>stairs.left && u-across<stairs.right && d+radius>stairs.near && d-radius<hongStairEnd &&
      height<stairs.street+.22 && (u-across<stairs.left+.004 || u+across>stairs.right-.004)) return true

  if (height>hongFloor+.10 || height<hongFloor-.20) return false
  if (d<hongStairEnd-.09) return false
  const inLowerFloor=(a:number,b:number)=>contains(room,a,b) || contains(landing,a,b) || contains(stairwell,a,b)
  if (!contains(room,u,d) && !contains(landing,u,d)) return false
  return !inLowerFloor(u-across,d) || !inLowerFloor(u+across,d) || !inLowerFloor(u,d-radius) ||
    !inLowerFloor(u,d+radius) || furnishings.some(item=>u+across>item.left && u-across<item.right &&
      d+radius>item.near && d-radius<item.far)
}

export const hongKongTerrainCut = {
  left:stairwell.left,right:stairwell.right,near:stairwell.near,far:hongStairEnd+.19,
}
