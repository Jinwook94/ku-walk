import { politicalFlower } from './ku-political-gate-shops-layout'
import { shopTerrainOpening } from './naks-shop-layout'

type Ground=(x:number,z:number)=>number
export const todamPoint=politicalFlower.point
export const todamYaw=politicalFlower.view[2]
const frame=politicalFlower.front(()=>0)
const {x,z,ax,az}=frame
function local(px:number,pz:number){
  return [(px-x)*ax+(pz-z)*az,(px-x)*az-(pz-z)*ax]
}

export const sunny={left:.07,right:1.51,doorLeft:.22,doorRight:1.28,depth:5.42}
export const todamStair={left:1.62,right:2.94,start:.63,count:17,run:.272,rise:.166}
export const todamRoom={left:-.36,right:5.53,near:5.94,far:9.61}
export const todamTables=[[.53,6.96],[.53,8.67],[3.66,6.96],[3.66,8.67]] as const
export const sunnyPots=[[-1.84,-1.45,.16],[-1.49,-1.42,.18],[-1.08,-1.45,.18],[-.65,-1.43,.17],[-.28,-1.48,.14],
  [-1.63,-.58,.28],[-1.19,.22,.23],[-.46,-.61,.24],[1.36,-.31,.126],[1.62,-.44,.132],[2.99,-.67,.21]] as const
export const sunnyPosts=[-1.91,-1.02,-.055] as const
export const sunnyBoard=[1.47,-1.16] as const
export const todamOpenings=[
  // Clip the lane paving and edge stripe under the raised granite apron.
  shopTerrainOpening(frame,-2.06,3.07,-1.74,0),
  shopTerrainOpening(frame,sunny.left,sunny.right,0,sunny.depth),
  shopTerrainOpening(frame,todamStair.left,todamStair.right,0,todamRoom.near),
  shopTerrainOpening(frame,todamRoom.left,todamRoom.right,todamRoom.near,todamRoom.far),
]
export const shopLevel=.135
export function todamDrop(d:number){
  const {start,count,run,rise}=todamStair
  return Math.min(count,Math.max(0,Math.floor((d-start)/run)+1))*rise
}
export function todamSurface(px:number,pz:number,ground:Ground){
  if(px< -505||px> -489||pz<302||pz>315)return
  const [u,d]=local(px,pz),r=todamRoom,s=todamStair
  if(d< -2.13||d>r.far)return
  if(d< -1.74){
    if(u>=.24&&u<=1.13)return politicalFlower.base(ground)-.069+(d+2.13)/.39*(shopLevel+.069)
    return
  }
  if(d<0 && u>=-2.05 && u<=3.06)return politicalFlower.base(ground)+shopLevel
  if(u>=sunny.left&&u<=sunny.right&&d<=sunny.depth)return politicalFlower.base(ground)+shopLevel
  if((d>=r.near&&u>=r.left&&u<=r.right)||(u>=s.left&&u<=s.right&&d<=r.near))
    return politicalFlower.base(ground)+shopLevel-todamDrop(d)
}
export function todamPassage(px:number,pz:number,y:number,radius:number,head:number,ground:Ground){
  const [u,d]=local(px,pz),r=todamRoom,s=todamStair
  const h=y-politicalFlower.base(ground)-shopLevel
  if(u>=sunny.left+radius&&u<=sunny.right-radius&&d<3.93-radius&&h>-.23&&h+head<2.42){
    if(d<.23+radius&&(u<sunny.doorLeft+radius||u>sunny.doorRight-radius))return false
    return !(d>1.37-radius&&u<.54+radius)
  }
  const delta=h+todamDrop(d)
  if(delta<-.24||delta>.24||head>2.38)return false
  if(d<r.near+.1+radius)return u>s.left+.064+radius&&u<s.right-.064-radius
  if(d>r.far-.55-radius||u<r.left+radius||u>r.right-radius)return false
  return !todamTables.some(([a,b])=>Math.abs(u-a)<.78+radius&&Math.abs(d-b)<.41+radius)
}
export function sunnyBlocks(px:number,pz:number,y:number,radius:number,ground:Ground){
  if(px< -505||px> -498||pz<305||pz>313)return false
  const [u,d]=local(px,pz)
  if(d>1.07||d< -1.85-radius||y>politicalFlower.base(ground)+2.31)return false
  if(u<.055+radius && u> -2.12-radius && d> -1.74-radius)return true
  if(Math.abs(u-sunnyBoard[0])<.255+radius&&Math.abs(d-sunnyBoard[1])<.135+radius)return true
  if(Math.abs(u-1.27)<.05+radius&&d>-.78-radius&&d<.07)return true
  return sunnyPots.some(([a,b,r])=>Math.hypot(u-a,d-b)<r+radius)
}
