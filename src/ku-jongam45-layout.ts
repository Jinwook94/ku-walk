import type { Building, SurveyCrossing } from './geo'

const origin=[17.32,-514.48] as const
const ax=-.22015,az=-.97547
export const jongam45Normal:[number,0,number]=[-az,0,ax]
export const jongam45Name='서울종암경찰서 교통센터'
export const jongam45AnnexName='종암로 45 남측 벽돌동'
export const jongam45Width=13.82
export const jongam45Depth=16.83
export const jongam45Height=6.83
export const jongam45Annex={left:-8.98,right:-.17,near:5.60,far:17.04,height:6.04}

export function jongam45Point(u:number,d=0):[number,number] {
  return [origin[0]+ax*u+az*d,origin[1]+az*u-ax*d]
}

const {left,right,near,far,height}=jongam45Annex
export const jongam45Building:Building=[jongam45Height,2,0,5,jongam45Name,[
  [jongam45Point(0),jongam45Point(jongam45Width),jongam45Point(jongam45Width,jongam45Depth),jongam45Point(0,jongam45Depth)].flat(),
]]
export const jongam45AnnexBuilding:Building=[height,2,0,5,jongam45AnnexName,[
  [jongam45Point(left,near),jongam45Point(right,near),jongam45Point(right,far),jongam45Point(left,far)].flat(),
]]

export const jongam45Porch={left:.86,right:13.78,near:-3.10,far:0,top:.90}
export const jongam45Ramp={left:-5.2,right:.86,near:-2.97,far:-1.54,bottom:.189}
export const jongam45Steps={left:13.78,right:15.36,near:-3.04,far:-.94,count:5,bottom:.152}
export const jongam45SideWall={left:13.91,right:14.12,near:-.83,far:17.03,top:1.09}

export function jongam45Floor(terrain:(x:number,z:number)=>number) {
  return terrain(...jongam45Point(6.75,-4.08))
}

function local(x:number,z:number):[number,number] {
  const dx=x-origin[0],dz=z-origin[1]
  return [dx*ax+dz*az,dx*az-dz*ax]
}

export function jongam45RampLevel(u:number) {
  const {left,right,bottom}=jongam45Ramp
  const t=Math.max(0,Math.min(1,(u-left)/(right-left)))
  return bottom+(jongam45Porch.top-bottom)*t
}

export function jongam45TreadLevel(step:number) {
  return jongam45Steps.bottom+(jongam45Porch.top-jongam45Steps.bottom)*(1-step/jongam45Steps.count)
}

function accessLevel(u:number,d:number) {
  const ramp=jongam45Ramp,steps=jongam45Steps,porch=jongam45Porch
  if(u>=ramp.left&&u<ramp.right&&d>=ramp.near&&d<=ramp.far) return jongam45RampLevel(u)
  if(u>=steps.left&&u<=steps.right&&d>=steps.near&&d<=steps.far) {
    const tread=Math.min(steps.count-1,Math.floor((u-steps.left)/(steps.right-steps.left)*steps.count))
    return jongam45TreadLevel(tread)
  }
  if(u>=porch.left&&u<porch.right&&d>=porch.near&&d<=porch.far) return porch.top
}

export function jongam45Surface(x:number,z:number,previous:number,terrain:(x:number,z:number)=>number) {
  if(x<13||x>25||z< -532||z> -508) return
  const level=accessLevel(...local(x,z))
  if(level===undefined) return
  const y=jongam45Floor(terrain)+level
  if(previous>=y-.30) return y
}

export function jongam45Blocks(x:number,z:number,y:number,radius:number,terrain:(x:number,z:number)=>number) {
  if(x< -5-radius||x>25+radius||z< -532-radius||z> -507+radius) return false
  const [u,d]=local(x,z),h=y-jongam45Floor(terrain)
  const ramp=jongam45Ramp,steps=jongam45Steps,porch=jongam45Porch,wall=jongam45SideWall
  const touches=(a:number,b:number,c:number,e:number)=>u+radius>a&&u-radius<b&&d+radius>c&&d-radius<e
  if(touches(wall.left,wall.right,wall.near,wall.far)&&h<wall.top) return true
  if(touches(ramp.left,ramp.right,ramp.near-.034,ramp.near+.034)&&h<jongam45RampLevel(u)+.85) return true
  if(touches(ramp.left,ramp.right,ramp.far-.034,ramp.far+.034)&&h<jongam45RampLevel(u)+.85) return true
  if(touches(ramp.left,porch.right,porch.near-.046,porch.near+.046)&&h<porch.top+.85
    && u>=ramp.right-radius) return true
  if(touches(steps.left,steps.right,steps.near-.036,steps.near+.036)&&h<porch.top+.86) return true
  const access=accessLevel(u,d)
  if(access!==undefined&&h>=access-.17) return false
  return touches(porch.left,porch.right,porch.near,porch.far)&&h<porch.top-.25
    && !(u<porch.left+radius&&d>ramp.near+radius&&d<ramp.far-radius)
}

export function isJongam45Crossing([,,ring]:SurveyCrossing) {
  return ring[0][0]===14.81 && ring[0][1]===-531.41
}

export function jongam45Crossing(crossing:SurveyCrossing):SurveyCrossing {
  const [dx,dz,ring,gap]=crossing
  if(!isJongam45Crossing(crossing)) return crossing
  return [dx,dz,ring,gap,{paint:'yellow',stripes:4}]
}

const heading=Math.atan2(az,-ax)
export const jongam45StreetView=[...jongam45Point(7.78,-25.15),heading+.14] as const
export const jongam45RampView=[...jongam45Point(-7.00,-2.38),heading-.93] as const
export const jongam45CornerView=[...jongam45Point(17.85,-5.46),heading+.65] as const
export const jongam45CrossingView=[...jongam45Point(18.58,2.38),heading+Math.PI+.22] as const
