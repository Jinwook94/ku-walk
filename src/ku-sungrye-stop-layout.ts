import type { Road, SurveyLine } from './geo'

const anchor=[53.17,-519.50] as const
const along=[.22015,.97547] as const
const inward=[.97547,-.22015] as const
type Point=[number,number]

export const sungryeStopId='08155'
export const sungryeStopAnchor=anchor
export const sungryeShelter={north:-5.34,south:1.06,front:.16,back:1.70,roof:2.62}
export const sungryeKerb=-1.08
export const sungryeBooth={north:22.54,south:25.32,front:-.54,back:1.29,roof:2.08}
export const sungryeApproachRails=[
  {north:17.18,south:20.82,depth:-.57},
  {north:27.50,south:32.57,depth:-.54},
  {north:34.01,south:38.62,depth:-.51},
] as const
export const sungryeApproachBench={north:19.08,south:20.92,front:1.34,back:1.79}

export function sungryePoint(s:number,d=0):Point {
  return [anchor[0]+s*along[0]+d*inward[0],anchor[1]+s*along[1]+d*inward[1]]
}

function local(x:number,z:number):Point {
  const dx=x-anchor[0],dz=z-anchor[1]
  return [dx*along[0]+dz*along[1],dx*inward[0]+dz*inward[1]]
}

export const sungryeBoarding=sungryePoint(1.94,-2.72)
export const sungryeNorthboundBus:Point[]=[
  [70.0,-350.0],[72.15,-368.10],[71.38,-394.50],[66.20,-421.31],
  [59.85,-449.59],[56.28,-469.0],[52.79,-490.0],[52.38,-501.0],
  [51.90,-510.0],sungryeBoarding,sungryePoint(-7.82,-2.83),
  [44.80,-536.30],[41.95,-544.0],[38.10,-552.0],[35.35,-560.0],
  [30.00,-571.0],[26.80,-578.0],[24.65,-583.0],
]

export function sungryeRoadSection(road:Road,z:number) {
  const ring=road[6]
  if(road[5]!=='종암로'||(ring[0]!==30.7 && ring[0]!==20.8)||z<=-583||z>=-454) return
  // Retain the surveyed arterial width to the bus bay and pick up the marked
  // lanes on the next block before returning to the mapped approach.
  const blend=Math.min(1,(z+583)/24)
  const east=12.18+5.95*Math.max(0,1-Math.abs(z+518.4)/48.0)
  const leftEdge=-5-(east-5)*blend,rightEdge=5+8.16*blend
  const section:Road=[...road]
  section[1]=rightEdge-leftEdge
  section[2]=blend>.69?6:3
  return {road:section,leftEdge,rightEdge}
}

export function sungryeStopBlocks(x:number,z:number,y:number,radius:number,headroom:number,base:number) {
  const [s,d]=local(x,z)
  if(y>=base+2.75||y+headroom<=base+.02) return false
  const {north,south,front,back,roof}=sungryeShelter
  if(s>=north-radius&&s<=south+radius&&d>=front-radius&&d<=back+radius) {
    if(y+headroom>base+roof-.09 && y>=base+roof-.17) return true
    if(s<north+.13+radius || d>back-.075-radius) return true
    if(s>south-.17-radius && d>front+.19-radius) return true
    if(s>north+1.24-radius && s<south-1.02+radius && d>back-.56-radius && y<base+.48) return true
  }
  return s> -20.45-radius&&s< -6.71+radius&&Math.abs(d+.54)<.065+radius&&y<base+1.20
}

export function sungryeApproachBlocks(x:number,z:number,y:number,radius:number,terrain:(x:number,z:number)=>number) {
  if(x<51-radius||x>67+radius||z< -505-radius||z> -477+radius) return false
  const [s,d]=local(x,z)
  const height=y-terrain(x,z)
  const booth=sungryeBooth,bench=sungryeApproachBench
  if(s>booth.north-radius&&s<booth.south+radius&&d>booth.front-radius&&d<booth.back+radius)
    return height<booth.roof+.22
  if(s>bench.north-radius&&s<bench.south+radius&&d>bench.front-radius&&d<bench.back+radius)
    return height<.65
  return height<1.26&&sungryeApproachRails.some(({north,south,depth})=>
    s>north-radius&&s<south+radius&&Math.abs(d-depth)<.057+radius)
}

const line=(ink:number,pattern:number,points:Point[]):SurveyLine=>[ink,pattern,points.map(([s,d])=>sungryePoint(s,d)).flat()]
export const sungryeLines:SurveyLine[]=[
  line(2,1,[[-19.75,-4.78],[-8.26,-4.53],[12.52,-4.52],[28.53,-5.02],[38.73,-6.54]]),
  line(0,0,[[-18.62,-8.39],[20.17,-8.40],[30.9,-9.09]]),
  line(0,1,[[30.9,-9.09],[51.27,-10.65],[64.41,-12.32]]),
]

const towardBank=Math.atan2(inward[0],inward[1])
export const sungryeStopView=[...sungryePoint(7.01,-17.8),towardBank+.42] as const
export const sungryePavementView=[...sungryePoint(5.76,-.26),Math.atan2(-along[0],-along[1])-.09] as const
export const sungryeBayView=[...sungryePoint(-12.64,-8.05),Math.atan2(along[0],along[1])+.22] as const

export const sungryeApproachView=[...sungryePoint(49.8,-8.74),Math.atan2(-along[0],-along[1])] as const
export const sungryeBoothView=[...sungryePoint(19.48,-1.94),Math.atan2(along[0],along[1])+.47] as const
