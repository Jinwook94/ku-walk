import { campusLocal, campusWorld } from './ku-campus-layout'
import { centennialGrade, centennialFront, centennialBrickLift } from './ku-centennial-layout'
import { eastVerge } from './ku-plaza-east-layout'
import { gatePoint } from './ku-centennial-gate-layout'

// Campus u increases uphill, v points left towards Centennial Hall.
// The upper joint is the exact cross-section at the foot of the toll road.
const [end,axis]=campusLocal(...gatePoint(-25,0))
export const driveStart=eastVerge.end
export const driveEnd=end
export const driveRoad=.245, driveWalk=.335
// u, right kerb, median, museum kerb
export const driveSections=[
  [driveStart,19.55,23.92,28.04],
  [54,19.55,24.19,28.76],
  [60,19.55,24.32,29.04],
  [78,19.55,24.42,29.12],
  [88,20.37,24.68,28.87],
  [94,21.08,24.90,28.69],
  [end,axis-3.36,axis,axis+3.36],
] as const

export function driveSection(u:number){
  let i=1
  while(i<driveSections.length-1 && driveSections[i][0]<u)i++
  const a=driveSections[i-1],b=driveSections[i]
  const t=Math.max(0,Math.min(1,(u-a[0])/(b[0]-a[0])))
  return [a[1]+t*(b[1]-a[1]),a[2]+t*(b[2]-a[2]),a[3]+t*(b[3]-a[3])] as const
}

export const drivePots=[34.4,38.75,43.14,47.54,51.84,62.75,66.9,71.03,75.16,79.3,83.42,87.53,91.62,95.7,99.3]
export const museumBowls=[72.82,74.55,76.27,78.01,79.76,81.48]
export const driveRails=[
  [driveStart,52.37,1],[60.1,71.58,1],[84.13,end,1],[77,94.7,-1],
] as const
export const driveCabin=[54.38,58.12,28.99,30.73] as const
export const driveIslands=[-1,0,1].map(side=>{
  const [right,center,left]=driveSection(57.6)
  return [side===0?54.71:55.32,59.62,side<0?right+.24:side>0?left-.27:center,side===0?.45:.33] as const
})
export const driveView=[...campusWorld(44.1,26.34),Math.PI-42*Math.PI/180] as const
export const museumDriveView=[...campusWorld(93.2,26.65),-41*Math.PI/180] as const

// Keep the B1 stair head and barrier islands level. The two fixed landings
// differ by 4.52 m. Use a constant climb with 1.5 m vertical curves at each
// end instead of inheriting the much steeper centre of the court blend.
export function driveGrade(x:number,z:number,survey:(x:number,z:number)=>number) {
  const court=centennialGrade(x,z,survey)
  if(x < -112 || x > -74 || z < 74 || z > 113)return court
  const [u,v]=campusLocal(x,z)
  if(u<=58 || u>=87 || v<=13 || v>=32.75)return court
  const ease=(t:number)=>{
    const a=Math.min(1,Math.max(0,t))
    return a*a*(3-2*a)
  }
  const weight=ease((u-58)/2)*ease((87-u)/3)*ease((v-13)/4)*ease((32.75-v)/1.35)
  const length=23.25, curve=1.5
  const d=Math.max(0,Math.min(length,u-60))
  const progress=(d<curve ? d*d/(2*curve)
    : d>length-curve ? length-curve-(length-d)**2/(2*curve)
    : d-curve/2)/(length-curve)
  const road=25+(centennialFront.landing-centennialBrickLift-25)*progress
  return road*weight+(court ?? survey(x,z))*(1-weight)
}

export function driveLift(x:number,z:number) {
  if(x< -119 || x> -69 || z<66 || z>117)return
  const [u,v]=campusLocal(x,z)
  if(u<driveStart || u>end)return
  const [right,,left]=driveSection(u)
  if(v>=right && v<=left)return driveRoad
  if(v>left && v<=31.54 || u>=78 && v<right && v>=16.19)return driveWalk
}

export function driveBlocks(x:number,z:number,h:number,r:number){
  if(x< -121-r || x> -69+r || z<66-r || z>129+r || h<-.4 || h>3.2)return false
  const [u,v]=campusLocal(x,z)
  if(u<33-r || u>end+.06+r || v<18-r || v>31+r)return false
  const rect=(a:number,b:number,c:number,d:number)=>
    Math.hypot(Math.max(0,a-u,u-b),Math.max(0,c-v,v-d))<=r
  if(rect(...driveCabin))return true
  if(h<2.06 && driveIslands.some(([a,b,c,w])=>rect(a,b,c-w,c+w)))return true
  if(h>1.81)return false
  const [right,,left]=driveSection(u)
  if(h<1.4 && driveRails.some(([a,b,side])=>u>a-r-.05 && u<b+r+.05 &&
    Math.abs(v-(side>0?left+.13:right-.18))<r+.05))return true
  if(museumBowls.some(a=>Math.hypot(u-a,v-driveSection(a)[2]-.73)<r+.55))return true
  return drivePots.some(a=>Math.abs(a-u)<.52+r && rect(a-.46,a+.46,driveSection(a)[1]-.28,driveSection(a)[1]+.28))
}
