export const educationNewName='사범대학 신관'
export const educationNewStart:[number,number]=[-94.3,-184.8]
export const educationNewEnd:[number,number]=[-81.4,-173.1]

const dx=educationNewEnd[0]-educationNewStart[0], dz=educationNewEnd[1]-educationNewStart[1]
export const educationNewWidth=Math.hypot(dx,dz)
const ux=dx/educationNewWidth,uz=dz/educationNewWidth
export const educationNewNormal:[number,0,number]=[-uz,0,ux]

export const educationNew={
  center:10.25,
  bandWidth:1.93,
  floor:41.07,
  stairBase:40.11,
  stairLeft:8.35,
  stairRight:12.29,
  stairNose:2.92,
  landing:1.12,
  stepCount:6,
  doorInset:.19,
  doorWidth:1.72,
  corridorBack:-5.8,
  corridorHeight:2.68,
  rampLeft:12.29,
  rampRight:21.12,
  rampInner:.37,
  rampOuter:1.91,
}

export const educationNewBridgePoints:[number,number][]=[
  [-79.9,-174.7],[-73.6,-169.1],[-70.9,-172.1],[-77.2,-177.7],
]
export const educationNewBridgeBottom=44.31
export const educationNewBridgeRoof=45.78

export const isEducationNewBridge=(ring:number[])=>ring.length===8 && educationNewBridgePoints.every(([x,z])=>
  ring.some((value,index)=>index%2===0 && value===x && ring[index+1]===z))

export const isEducationNewFront=(x:number,z:number)=>x===educationNewStart[0] && z===educationNewStart[1]
export const isEducationNewFrontJoint=(x:number,z:number)=>x===-87.9 && z===-179

export function educationNewPoint(u:number,depth:number):[number,number] {
  return [educationNewStart[0]+u*ux-depth*uz,educationNewStart[1]+u*uz+depth*ux]
}

export function educationNewLocal(x:number,z:number):[number,number] {
  const a=x-educationNewStart[0], b=z-educationNewStart[1]
  return [a*ux+b*uz,-a*uz+b*ux]
}

const e=educationNew
export const educationNewCourtDepth=15.4
export const educationNewCourtLift=.112
export const educationNewTread=(e.stairNose-e.landing)/e.stepCount
export const educationNewRiser=(e.floor-e.stairBase)/e.stepCount
export const educationNewRampHeight=(u:number)=>e.floor-(e.floor-e.stairBase)*(u-e.rampLeft)/(e.rampRight-e.rampLeft)

export function educationNewHeight(x:number,z:number,previous:number,terrain:(x:number,z:number)=>number) {
  const [u,d]=educationNewLocal(x,z)
  if(previous<e.stairBase-.82 || previous>e.floor+.44) return
  if(u>=e.stairLeft && u<=e.stairRight && d>=0 && d<=e.stairNose+.07){
    if(d<=e.landing) return e.floor
    if(d>e.stairNose) return e.stairBase
    return e.floor-educationNewRiser*Math.min(e.stepCount,Math.ceil((d-e.landing)/educationNewTread))
  }
  if(u>=e.rampLeft && u<=e.rampRight+.025 && d>=e.rampInner && d<=e.rampOuter){
    return educationNewRampHeight(Math.min(u,e.rampRight))
  }
  if(Math.abs(u-e.center)<e.bandWidth*.5 && d<.025 && d>=e.corridorBack) return e.floor
  if(u>=-1.8 && u<=23 && d>=.26 && d<=educationNewCourtDepth) return terrain(x,z)+educationNewCourtLift
}

export function educationNewEntryAllows(x:number,z:number,ground:number,radius:number,headroom:number) {
  const [u,d]=educationNewLocal(x,z)
  return Math.abs(u-e.center)+radius<e.doorWidth*.5 && d>e.corridorBack+radius &&
    d<radius+.12 && ground>=e.floor-.15 && ground+headroom<e.floor+e.corridorHeight
}

export function educationNewFixtureBlocks(x:number,z:number,ground:number,radius:number) {
  if(ground>e.floor+1.1 || ground<e.stairBase-.95) return false
  const [u,d]=educationNewLocal(x,z)
  const near=(a:number,b:number,c:number,dEnd:number)=>u+radius>a && u-radius<b && d+radius>c && d-radius<dEnd
  return near(e.stairLeft-.07,e.stairLeft+.055,.09,e.stairNose-.11) ||
    near(e.stairRight-.055,e.stairRight+.055,e.landing+.1,e.stairNose-.11) ||
    near(e.rampLeft+.34,e.rampRight-.31,e.rampOuter-.052,e.rampOuter+.053) ||
    near(e.rampLeft+.34,e.rampRight-.31,e.rampInner-.052,e.rampInner+.053) ||
    near(5.64,7.29,1.11,1.76) ||
    near(.96,3.23,1.31,2.42) || near(3.61,5.4,1.38,2.42) ||
    near(1.25,3.84,4.57,5.23) || near(1.25,3.84,7.28,7.94)
}

function view(u:number,depth:number,targetU:number,targetDepth:number):[number,number,number] {
  const [x,z]=educationNewPoint(u,depth),[tx,tz]=educationNewPoint(targetU,targetDepth)
  return [x,z,Math.atan2(tx-x,tz-z)]
}

export const educationNewFrontView=view(8.7,14.35,11.35,0)
export const educationNewRampView=view(16.65,8.65,17.1,.25)
export const educationNewEntryView=view(10.25,-1.08,10.25,-5.8)
