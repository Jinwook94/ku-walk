import type { Building } from './geo'
import type { ShopFront, ShopPlan } from './naks-shop-layout'

export const tStationName='티스테이션 성북점'
export const tStationHeight=9.2
export const tStationOutline=[54,-549.2,51.2,-540.7,73.8,-533,76.8,-541.9,73.8,-542.9,74.7,-545.7,70,-547.3,68.9,-544.1,64.9,-545.5]
export const tStationBuilding:Building=[tStationHeight,2,0,3,tStationName,[tStationOutline]]

export function isTStationRoof(building:Building) {
  return !building[4] && building[5][0].length===tStationOutline.length &&
    building[5][0].every((coordinate,index)=>coordinate===tStationOutline[(index+2)%tStationOutline.length])
}

export const tStationWidth=Math.hypot(2.8,8.5)
const ax=-2.8/tStationWidth,az=8.5/tStationWidth
const west=[54,-549.2] as const
const garage=[68.9,-544.1] as const
export const tStationGarageWidth=Math.hypot(west[0]-garage[0],west[1]-garage[1])
const gx=(west[0]-garage[0])/tStationGarageWidth,gz=(west[1]-garage[1])/tStationGarageWidth

export function tStationPoint(u:number,d=0):[number,number] {
  return [west[0]+ax*u+az*d,west[1]+az*u-ax*d]
}
export function tStationGaragePoint(u:number,d=0):[number,number] {
  return [garage[0]+gx*u+gz*d,garage[1]+gz*u-gx*d]
}

export const tStationStacks=[
  {u:.40,d:-.63,r:.35,count:3},{u:1.20,d:-.81,r:.36,count:2},
  {u:2.02,d:-.78,r:.35,count:2},{u:2.79,d:-.75,r:.36,count:3},
  {u:3.57,d:-.80,r:.35,count:2},{u:4.31,d:-.82,r:.36,count:1},
  {u:5.08,d:-.81,r:.35,count:2},{u:5.83,d:-.84,r:.36,count:3},
  {u:6.60,d:-.78,r:.34,count:2},{u:7.31,d:-.76,r:.35,count:2},
  {u:8.02,d:-.71,r:.34,count:1},{u:8.70,d:-.66,r:.33,count:2},
]
export const tStationBayStacks=[
  {u:.49,d:-1.32,r:.37,count:7},{u:1.29,d:-1.33,r:.37,count:4},
  {u:1.88,d:1.72,r:.37,count:4},{u:2.64,d:1.71,r:.36,count:5},
  {u:3.29,d:1.72,r:.37,count:4},{u:13.96,d:4.59,r:.38,count:5},
]
export const tStationTools=[
  {left:.26,right:4.03,near:5.97,far:6.58},
  {left:4.33,right:7.39,near:5.97,far:6.58},
  {left:7.54,right:14.90,near:5.97,far:6.58},
  {left:9.56,right:10.03,near:1.39,far:4.75},
  {left:10.10,right:10.56,near:1.39,far:4.75},
  {left:14.51,right:15.26,near:.39,far:5.88},
]
export const tStationDivider={left:4.49,right:4.82,near:-.05,far:1.18}
export const tStationSideWall={left:9.06,right:9.27,near:-.86,far:7.40}
const stackBlock=({u,d,r}:typeof tStationStacks[number])=>({left:u-r,right:u+r,near:d-r,far:d+r})
const bay={floor:0,soffit:3.62,depth:6.65}
const workshop:ShopPlan={
  ...bay,left:.18,right:4.49,doorLeft:.58,doorRight:4.48,
  obstacles:[...tStationTools,...tStationBayStacks.map(stackBlock)],
  adjacent:{...bay,left:4.82,right:15.49,doorLeft:4.84,doorRight:15.36,
    obstacles:[...tStationTools,...tStationBayStacks.map(stackBlock)]},
}

export function tStationFloor(terrain:(x:number,z:number)=>number) {
  return terrain(...tStationGaragePoint(8.2,-.35))+.065
}
export function tStationFront(terrain:(x:number,z:number)=>number):ShopFront {
  return {x:garage[0],z:garage[1],ax:gx,az:gz,width:1,base:tStationFloor(terrain),name:tStationName,plan:workshop}
}

export function tStationBlocks(x:number,z:number,y:number,radius:number,terrain:(x:number,z:number)=>number) {
  if(x<45-radius||x>71+radius||z< -552-radius||z> -534+radius) return false
  const u=(x-west[0])*ax+(z-west[1])*az,d=(x-west[0])*az-(z-west[1])*ax
  const wall=tStationSideWall
  if(u+radius>wall.left&&u-radius<wall.right&&d+radius>wall.near&&d-radius<wall.far&&y<terrain(x,z)+1.08) return true
  if(tStationStacks.some(stack=>Math.hypot(stack.u-u,stack.d-d)<stack.r+radius&&y<terrain(x,z)+stack.count*.20)) return true
  const s=(x-garage[0])*gx+(z-garage[1])*gz,n=(x-garage[0])*gz-(z-garage[1])*gx
  return tStationBayStacks.some(stack=>stack.d<0&&Math.hypot(stack.u-s,stack.d-n)<stack.r+radius&&y<terrain(x,z)+stack.count*.20)
}

const streetHeading=Math.atan2(az,-ax)
const bayHeading=Math.atan2(gz,-gx)
export const tStationStreetView=[...tStationPoint(9.4,-22),streetHeading+.224] as const
export const tStationApronView=[...tStationPoint(5.3,-10.8),streetHeading] as const
export const tStationAlleyView=[...tStationGaragePoint(8.6,-12.98),bayHeading] as const
export const tStationBayView=[...tStationGaragePoint(7.15,1.48),bayHeading-.52] as const
