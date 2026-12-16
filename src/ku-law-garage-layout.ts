import { lawApproachLocal } from './ku-law-approach-layout'
import { kuLawCafePoint as point } from './ku-law-cafe-layout'

// CJ road coordinates, decreasing d down the ramp. The datum follows the
// asphalt until the hinge. Beyond it the two wheel tracks share one pitch.
export const lawGarage={
  left:-26.86,right:-32.22,face:-15.62,back:-17.91,hinge:-11.14,
  barrier:-14.72,posts:-30.50,corner:-24.35,curb:-8.14,
}
const {left,right,back,hinge,posts,barrier,corner,curb}=lawGarage
// Approximate stems in the CJ street frame. The first pine reaches over the
// gate pier, the other four rise behind the directory on the opposite bank.
export const garagePines=[
  {u:-33.81,d:-13.62,height:7.54,radius:.162,lean:-.51,reach:2.20},
  {u:-25.30,d:-13.94,height:6.98,radius:.113,lean:-.64,reach:1.58},
  {u:-24.15,d:-13.15,height:8.23,radius:.149,lean:.19,reach:2.03},
  {u:-22.02,d:-13.15,height:7.62,radius:.132,lean:-.24,reach:1.91},
  {u:-20.81,d:-13.15,height:6.87,radius:.128,lean:.33,reach:1.69},
] as const
export const garageBollards=[-10.12,-11.24,-12.36,-13.48,-14.60,-15.72,-16.84]
export const garageView=[-222.86,-163.46,-.471] as const
export const garageReverseView=[-219.15,-160.08,-1.117] as const

type Ground=(x:number,z:number)=>number
export function lawGarageY(u:number,d:number,ground:Ground) {
  const y=ground(...point(u,Math.max(hinge,d)))+.199
  return y+Math.min(0,d-hinge)*.106
}

function garageCornerRadius(u:number,d:number) {
  return Math.hypot(u-corner,Math.max(0,d-curb+corner-left))
}

const cut=[point(right,hinge),point(right,back),point(left,back),point(left,hinge)]
export const garageOpening={
  bounds:[Math.min(...cut.map(([x])=>x)),Math.min(...cut.map(([,z])=>z)),
    Math.max(...cut.map(([x])=>x)),Math.max(...cut.map(([,z])=>z))] as [number,number,number,number],
  planes:cut.map(([x,z],i):[number,number,number]=>{
    const [qx,qz]=cut[(i+1)%cut.length]
    return [qz-z,x-qx,(qz-z)*x+(x-qx)*z]
  }),
}

function nearby(x:number,z:number) {
  return x>-236 && x<-217 && z>-168 && z<-148
}

export function garageHeight(x:number,z:number,ground:Ground) {
  if(!nearby(x,z))return
  const [u,d]=lawApproachLocal(x,z)
  if(u<right || u>corner || d>curb || d<back)return
  if(u>left){
    if(d<hinge)return
    if(garageCornerRadius(u,d)<corner-left)return ground(x,z)+.263
  }
  return lawGarageY(u,d,ground)
}

export function garageBlocks(x:number,z:number,y:number,radius:number,ground:Ground) {
  if(!nearby(x,z))return false
  const [u,d]=lawApproachLocal(x,z)
  if(d< -12 && d> -15 && garagePines.some(tree=>Math.hypot(u-tree.u,d-tree.d)<radius+tree.radius)
    && y-ground(x,z)<6)return true
  if(u<right-1-radius || u>left+.62+radius || d> -9.63+radius || d<back-.25-radius)return false
  const height=y-lawGarageY(u,d,ground)
  if(height>6.9)return false
  if(d<back+.08+radius || (d<hinge+radius && (u<right+.06+radius || u>left-.06-radius)))return true
  if(height>1.57)return false
  if(garageBollards.some(v=>Math.hypot(u-posts,d-v)<.072+radius))return true
  if(u>left-.61-radius && d<barrier+.49+radius)return true
  return d<barrier+.05+radius && u>left-2.88-radius
}
