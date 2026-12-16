import { vehicleSpecs } from './vehicle-catalog'
import type { Building } from './geo'
import { shopTerrainOpening } from './naks-shop-layout'

export const sobaName='고려대로27길 17'
// South corner of the mapped roof, aligned with the lane towards the rear gate.
const x=-510.8,z=292.4
const az=-1/Math.hypot(1,.118),ax=.118*az
export const sobaNormal=[-az,ax] as const
export const sobaYaw=Math.atan2(az,-ax)
export const sobaWidth=11.45,sobaDepth=12.5,sobaHeight=13.96
type Ground=(x:number,z:number)=>number
export function sobaPoint(u:number,d:number):[number,number] {
  return [x+ax*u+az*d,z+az*u-ax*d]
}
function local(px:number,pz:number){
  return [(px-x)*ax+(pz-z)*az,(px-x)*az-(pz-z)*ax] as const
}
const ring=[sobaPoint(0,0),sobaPoint(sobaWidth,0),sobaPoint(sobaWidth,sobaDepth),sobaPoint(0,sobaDepth)]
export const sobaBuilding:Building=[sobaHeight,4,1,3,sobaName,[ring.flat()]]
export function oldSobaRoof([,,,,name,[shape]]:Building) {
  return !name && shape.length===8 && shape[0]===-510.2 && shape[1]===286.5 && shape[2]===-523.2 && shape[3]===285.1
}

export const fantastic={left:.38,right:2.96,divider:1.67,entry:1.66,start:1.61,count:17,run:.265,rise:.17,end:7.18}
export const sobaRoom={left:3.38,right:11.17,doorLeft:5.04,doorRight:6.27,depth:6.88}
export const sobaBoards=[
  [.235,.42,.22],[3.29,.43,.26],[3.91,.39,.29],[4.56,.41,.29],
  [3.32,1.57,.34],[4.18,1.57,.34],[7.22,1.59,.34],[8.07,1.59,.34],[9.16,1.48,.44],[10.24,1.46,.44],
] as const
export const sobaTables=[[4.12,1.52],[4.12,3.72],[7.97,1.47],[10.08,1.47],[7.97,3.71],[10.08,3.71]] as const
const frame={x,z,ax,az,width:1}
export const sobaOpenings=[
  shopTerrainOpening(frame,fantastic.left,fantastic.right,.03,fantastic.end),
  shopTerrainOpening(frame,sobaRoom.left,sobaRoom.right,.03,sobaRoom.depth),
]
export function sobaFloor(ground:Ground) {
  return ground(...sobaPoint(5.6,-1.8))+.179
}
export function fantasticDrop(d:number){
  const {start,count,run,rise}=fantastic
  return Math.min(count,Math.max(0,Math.floor((d-start)/run)+1))*rise
}
export function sobaSurface(px:number,pz:number,ground:Ground) {
  if(px< -524||px> -507||pz<279||pz>297)return
  const [u,d]=local(px,pz),s=fantastic,r=sobaRoom
  if(u<0 && u>=-4.31-1e-8 && d>=-2.28-1e-8 && d<=sobaDepth){
    const level=sobaFloor(ground)+sobaParkingLevel
    if(d>=0)return level
    const edge=ground(...sobaPoint(u,-2.28))+.045
    return level+(edge-level)*(-d/2.28)
  }
  if(u<0||u>sobaWidth||d< -1.94||d>s.end)return
  if(d<=0)return sobaFloor(ground)-(d<-.74?.069:0)
  if(u>=s.left&&u<=s.right)return sobaFloor(ground)-(u<s.divider?fantasticDrop(d):0)
  if(u>=r.left&&u<=r.right&&d<=r.depth)return sobaFloor(ground)
}

export function sobaPassage(px:number,pz:number,feet:number,radius:number,head:number,ground:Ground){
  const [u,d]=local(px,pz),s=fantastic,r=sobaRoom
  const h=feet-sobaFloor(ground)
  if(u>=s.left+radius && u<=s.right-radius && d<s.end-radius){
    if(d>s.start-radius-.1 && (u>s.divider-.06-radius || u<s.left+.06+radius))return false
    const y=h+fantasticDrop(d)
    return y>=-.24 && y+head<2.53
  }
  if(u<r.left+radius || u>r.right-radius || d>5.45-radius || h<-.23 || h+head>2.6)return false
  if(d<radius+.08 && (u<r.doorLeft+radius || u>r.doorRight-radius))return false
  return !sobaTables.some(([a,b])=>Math.abs(u-a)<radius+.49 && Math.abs(d-b)<radius+.91)
}

// The two cars were visible from the September lane panorama. The models
// are approximations selected from the game's existing vehicle catalogue.
export const sobaParkingLevel=-.344
export const sobaCars=[
  {x:-513.21,z:293.86,angle:-Math.PI/2,model:'avante',paint:'#eeeae6'},
  {x:-513.55,z:295.89,angle:-Math.PI/2,model:'grandeur',paint:'#797c80'},
] as const
export function sobaBlocks(px:number,pz:number,feet:number,radius:number,ground:Ground){
  if(px< -517||px> -507||pz<279||pz>297)return false
  if(pz>292.6 && sobaCars.some(car=>{
    const spec=vehicleSpecs[car.model]
    return Math.abs(px-car.x)<spec.length/2+radius && Math.abs(pz-car.z)<spec.width/2+radius &&
      feet<sobaFloor(ground)+sobaParkingLevel+spec.height
  }))return true
  const [u,d]=local(px,pz)
  if(d>radius+.05 || d< -2.1-radius || u< -radius || u>sobaWidth+radius)return false
  const h=feet-sobaFloor(ground)
  if(h>2.48)return false
  if(d>-.91-radius && [fantastic.left,fantastic.right,sobaRoom.doorLeft].some(a=>Math.abs(u-a)<.04+radius))return true
  return sobaBoards.some(([a,b,r],i)=>h<(i===3?.6:i>=4&&i<8?.98:1.92) && Math.hypot(u-a,d+b)<radius+r)
}
