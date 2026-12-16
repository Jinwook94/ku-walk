import { vehicleSpecs } from './vehicle-catalog'
import type { Building } from './geo'
import { shopTerrainOpening } from './naks-shop-layout'

export const bohemianName='고려대로27길 18'
// North corner of the mapped roof, aligned with the lane towards the rear gate.
const x=-502.36,z=285.4
const az=1/Math.hypot(1,.118),ax=.118*az
export const bohemianNormal=[-az,ax] as const
export const bohemianYaw=Math.atan2(az,-ax)
export const bohemianWidth=13.45,bohemianDepth=10.5,bohemianHeight=16.65
type Ground=(x:number,z:number)=>number
export function bohemianPoint(u:number,d:number):[number,number] {
  return [x+ax*u+az*d,z+az*u-ax*d]
}
function local(px:number,pz:number){
  return [(px-x)*ax+(pz-z)*az,(px-x)*az-(pz-z)*ax] as const
}
const ring=[bohemianPoint(0,0),bohemianPoint(bohemianWidth,0),bohemianPoint(bohemianWidth,bohemianDepth),bohemianPoint(0,bohemianDepth)]
export const bohemianBuilding:Building=[bohemianHeight,5,1,3,bohemianName,[ring.flat()]]
export function oldBohemianRoof([,,,,name,[shape]]:Building) {
  return !name && shape.length===8 && shape[0]===-500.6 && shape[1]===298.1 && shape[2]===-492 && shape[3]===294.9
}

export const bohemianOpening=shopTerrainOpening({x,z,ax,az,width:1},-2.8,15.65,-1,7)
export const bohemianPots=[
  [5.98,.32],[6.93,.25],[7.78,.34],[8.67,.29],[9.62,.32],[10.54,.18],[11.32,.19],[12.08,.16],[12.94,.21],
] as const
export const bohemianTables=[[6.65,1],[8.53,1],[10.54,1],[6.65,3.92],[8.53,3.92],[10.54,3.92]] as const
export const bohemianCars=([
  [-1.37,2.57,'avante','#f3f1eb'],[4.11,2.72,'carnival','#22252a'],
] as const).map(([u,d,model,paint])=>{
  const [x,z]=bohemianPoint(u,d)
  return {x,z,u,d,model,paint,angle:bohemianYaw+Math.PI}
})
export const bohemianFloor=(ground:Ground)=>ground(...bohemianPoint(10,-1))+.31
export const garageRise=.47
export function bohemianSurface(px:number,pz:number,ground:Ground){
  if(px< -507||px> -492||pz<280||pz>302)return
  const [u,d]=local(px,pz)
  if(u< -2.801||u>15.651||d< -3.01||d>7.01)return
  const level=bohemianFloor(ground)+(u<5.58?garageRise:0)
  if(d>=-1)return level
  return level+(ground(...bohemianPoint(u,-3))+.046-level)*(-1-d)/2
}

export function bohemianPassage(px:number,pz:number,feet:number,r:number,head:number,ground:Ground){
  const [u,d]=local(px,pz),h=feet-bohemianFloor(ground)
  if(h+head>2.98||h<-.24||d>5.06-r)return false
  if(u<5.48-r)return true
  if(u<5.73+r||d<.12+r)return false
  if(u>13.33-r && (d<1.61+r||d>3.02-r))return false
  return !bohemianTables.some(([a,b])=>Math.abs(u-a)<.79+r && Math.abs(d-b)<.39+r)
}
export function bohemianBlocks(px:number,pz:number,feet:number,r:number,ground:Ground){
  if(px< -505||px> -493||pz<281||pz>302)return false
  const [u,d]=local(px,pz),h=feet-bohemianFloor(ground)
  if(h>2.95)return false
  const hit=(a:number,b:number,w:number,l:number)=>Math.abs(u-a)<w+r&&Math.abs(d-b)<l+r
  if(bohemianCars.some(({u,d,model})=>{
    const spec=vehicleSpecs[model]
    return h<garageRise+spec.height&&hit(u,d,spec.width/2,spec.length/2)
  }))return true
  if(hit(12.82,3,.64,.04)||hit(.08,6,.08,1))return true
  if(hit(.38,.36,.37,.46)||hit(5.51,.06,.22,.39)||hit(-2.76,3.51,.06,3.49)||hit(-1.39,6.91,1.42,.1))return true
  if(hit(15.35,2.94,.31,2.26)||hit(14.54,4.79,1.12,.12)||hit(15.59,2.38,.07,2.41))return true
  if(d<-.06 && u>5.58-r && u<13.46+r && d> -1-r)return true
  return bohemianPots.some(([a,s])=>Math.hypot(u-a,d+.48)<s+r)
}
