import type { Building } from './geo'
import { shopTerrainOpening } from './naks-shop-layout'

type Ground = (x:number,z:number)=>number

export const rearSixName='고려대로27길 6'
// The street-side gap to the neighboring gacha shop contains the exterior stairs.
const origin=[-489.34,337.56] as const
const surveyedWidth=Math.hypot(7.2,14.6)
const ax=7.2/surveyedWidth,az=14.6/surveyedWidth
// Preserve the northern stair and keep the parking entrance clear of the bank stairs.
const width=surveyedWidth-3.4
export const rearSixOut=[-az,ax] as const
export const rearSixWidth=width
export const rearSixDepth=9.48
export const rearSixUpper=3.10
export const rearSixCoffee={left:4.62,right:9.71,doorLeft:5.04,doorRight:6.30,depth:4.90}
export const rearSixCoffeeCounter={left:6.44,right:9.62,near:.28,far:1.42}
export const rearSixStudio={left:9.88,right:width-.12,doorLeft:10.92,doorRight:12.12,depth:3.82}
export const rearSixStair={left:-1.64,right:-.15,start:.13,run:.274,rise:rearSixUpper/18,count:18,end:7.10,doorBack:5.42,doorFront:6.69}
export const rearSixPole={u:width+.52,d:-1.02}
export const rearSixParking={
  mouth:-1.16, end:8.72, left:13.65, curb:17.82, backRight:21.4, edgeHeight:1.52, backHeight:.46, hedgeHeight:2.15,
}
export const rearSixDiningSeats=[
  [2.11,2.21],[4.50,2.21],[7.02,2.26],[9.47,2.26],[12.02,2.30],
  [2.23,4.34],[5.31,4.48],[8.03,4.52],[10.70,4.48],
] as const

export function rearSixPoint(u:number,d:number):[number,number] {
  return [origin[0]+ax*u+az*d,origin[1]+az*u-ax*d]
}

function local(x:number,z:number) {
  const dx=x-origin[0],dz=z-origin[1]
  return [dx*ax+dz*az,dx*az-dz*ax] as const
}

export function rearSixFloor(terrain:Ground) {
  return terrain(...rearSixPoint(5.70,-.52))+.13
}

const ring=[rearSixPoint(0,0),rearSixPoint(width,0),rearSixPoint(width,rearSixDepth),rearSixPoint(0,rearSixDepth)]
export const rearSixBuilding:Building=[6.62,2,1,3,rearSixName,[ring.flat()]]
const terrainFrame={x:origin[0],z:origin[1],ax,az,width:1}
export const rearSixOpenings=[
  shopTerrainOpening(terrainFrame,rearSixCoffee.left,rearSixCoffee.right,.03,rearSixCoffee.depth),
  shopTerrainOpening(terrainFrame,rearSixStudio.left,rearSixStudio.right,.03,rearSixStudio.depth),
  shopTerrainOpening(terrainFrame,rearSixStair.left,rearSixStair.right,.03,rearSixStair.end),
]

function inArea(x:number,z:number) {
  return x>-495 && x<-468 && z>326 && z<356
}

export function rearSixSurface(x:number,z:number,previous:number,terrain:Ground) {
  if(!inArea(x,z)) return
  const [u,d]=local(x,z),floor=rearSixFloor(terrain),s=rearSixStair
  if(u>=s.left && u<s.right && d>=-.22 && d<=s.end) {
    const step=Math.max(0,Math.min(s.count,Math.floor((d-s.start)/s.run)+1))
    return floor+s.rise*step
  }
  if(u>=s.right && u<=width-.20 && d>=.42 && d<=rearSixDepth-.20 &&
      (previous>floor+rearSixUpper-.32 || u<.20 && d>=s.doorBack && d<=s.doorFront)) return floor+rearSixUpper
  for(const store of [rearSixCoffee,rearSixStudio]) {
    if(u>store.left && u<store.right && d>=-.34 && d<=store.depth) return floor
  }
}

export function rearSixAllows(x:number,z:number,feet:number,radius:number,head:number,terrain:Ground) {
  const [u,d]=local(x,z),floor=rearSixFloor(terrain),s=rearSixStair
  if(feet>=floor+rearSixUpper-.14 && feet+head<floor+6.14) {
    if(u<s.right-radius || u>width-.15-radius || d<.43+radius || d>rearSixDepth-.20-radius) return false
    if(u<.28+radius && (d-radius<s.doorBack || d+radius>s.doorFront)) return false
    return !rearSixDiningSeats.some(([a,b])=>Math.abs(u-a)<.69+radius && Math.abs(d-b)<.76+radius)
  }
  if(Math.abs(feet-floor)>.21 || feet+head>floor+2.72) return false
  const store=[rearSixCoffee,rearSixStudio].find(store=>u-radius>=store.left && u+radius<=store.right)
  if(!store || d>store.depth-radius || d<-.33-radius) return false
  if(d<.07+radius && (u-radius<store.doorLeft || u+radius>store.doorRight)) return false
  const counter=rearSixCoffeeCounter
  return store!==rearSixCoffee || u+radius<=counter.left || u-radius>=counter.right ||
    d+radius<=counter.near || d-radius>=counter.far
}

export function rearSixBlocks(x:number,z:number,feet:number,radius:number,terrain:Ground) {
  if(!inArea(x,z)) return false
  const [u,d]=local(x,z),s=rearSixStair,floor=rearSixFloor(terrain)
  if(d>=s.start-radius && d<=s.end+radius) {
    const nearLeft=Math.abs(u-s.left)<radius+.067
    const nearRight=Math.abs(u-s.right)<radius+.067 && (d<s.doorBack+radius || d>s.doorFront-radius)
    if((nearLeft || nearRight) && feet<floor+rearSixUpper+.85) return true
  }
  const lot=rearSixParking
  const halfWall=.125
  if(u>lot.left-halfWall-radius && u<lot.backRight+radius && d>-.43-radius && d<lot.end+.3+radius) {
    const relative=feet-terrain(x,z)
    if(Math.abs(u-lot.left)<halfWall+radius && d<lot.end+radius && relative<lot.edgeHeight+.15) return true
    if(d>lot.end-halfWall-radius && relative<lot.hedgeHeight) return true
  }
  if(Math.hypot(u-rearSixPole.u,d-rearSixPole.d)<radius+.15 && feet<floor+4.75) return true
  return feet<floor+2.2 && Math.abs(u-rearSixCoffee.doorLeft)<radius+.037 && d>=-.88-radius && d<=.02+radius
}

export function rearSixView(u:number,d:number,toU:number,toD=0) {
  const [x,z]=rearSixPoint(u,d),[a,b]=rearSixPoint(toU,toD)
  return [x,z,Math.atan2(a-x,b-z)] as const
}

export const rearSixDiningFloor=(ground:Ground)=>rearSixFloor(ground)+rearSixUpper
