export const educationMainName='사범대학본관'
const start:[number,number]=[-93.2,-147.8]
const end:[number,number]=[-80.8,-136.9]
const dx=end[0]-start[0],dz=end[1]-start[1]
export const educationMainWidth=Math.hypot(dx,dz)
const ux=dx/educationMainWidth,uz=dz/educationMainWidth
export const educationMainNormal:[number,0,number]=[-uz,0,ux]

export const educationMain={
  door:8.08,
  doorWidth:1.48,
  recess:.81,
  floor:41.06,
  landing:1.06,
  nosing:3.48,
  road:40.10,
  stairWidth:3.48,
  stepCount:6,
  lawnLeft:-1.31,
  lawnRight:20.21,
  lawnEdge:3.38,
  parkingLeft:8.73,
  parkingRight:14.33,
  parkingStart:5.65,
  parkingEnd:13.87,
  pavementLift:.106,
}

export const educationMainFrontEndpoint=(x:number,z:number)=>x===start[0]&&z===start[1]
export const educationMainFrontJoint=(x:number,z:number)=>x===-87.9&&z===-143.2

export function educationMainPoint(u:number,d:number):[number,number] {
  return [start[0]+u*ux-d*uz,start[1]+u*uz+d*ux]
}

export function educationMainLocal(x:number,z:number):[number,number] {
  const a=x-start[0],b=z-start[1]
  return [a*ux+b*uz,-a*uz+b*ux]
}

const e=educationMain
export const educationMainTread=(e.nosing-e.landing)/e.stepCount
export const educationMainRiser=(e.floor-e.road)/e.stepCount
export const educationMainLeft=e.door-e.stairWidth*.5
export const educationMainRight=e.door+e.stairWidth*.5

export const educationMainBankY=(d:number)=>40.76-Math.max(0,d-1.25)*.11

export function educationMainHeight(x:number,z:number,previous:number,terrain:(x:number,z:number)=>number) {
  const [u,d]=educationMainLocal(x,z)
  if(previous<e.road-.61||previous>e.floor+.42) return
  if(u>=educationMainLeft && u<=educationMainRight && d>=-e.recess && d<=e.nosing){
    const lowered=Math.max(0,Math.ceil((d-e.landing)/educationMainTread))
    return e.floor-lowered*educationMainRiser
  }
  if(u>=e.lawnLeft && u<=e.lawnRight && d>=0 && d<e.lawnEdge) return educationMainBankY(d)
  if(u>=-2 && u<=21.4 && d>=e.lawnEdge && d<=14.88) return terrain(x,z)+e.pavementLift
}

export function educationMainEntryAllows(x:number,z:number,ground:number,radius:number,headroom:number) {
  const [u,d]=educationMainLocal(x,z)
  return Math.abs(u-e.door)+radius<e.doorWidth*.5 && d>-e.recess+radius &&
    d<radius+.15 && ground>e.floor-.12 && ground+headroom<e.floor+2.36
}

export function educationMainFixtureBlocks(x:number,z:number,ground:number,radius:number) {
  if(ground<e.road-.61||ground>e.floor+2.21) return false
  const [u,d]=educationMainLocal(x,z)
  const near=(a:number,b:number,c:number,f:number)=>u+radius>a && u-radius<b && d+radius>c && d-radius<f
  const lawnWalls=ground<educationMainBankY(e.lawnEdge)-.078 &&
    (near(e.lawnLeft,educationMainLeft,e.lawnEdge-.13,e.nosing+.07) || near(educationMainRight,e.lawnRight,e.lawnEdge-.13,e.nosing+.07))
  return lawnWalls || near(educationMainRight+.18,20.25,e.nosing+.14,e.nosing+.46) ||
    near(15.26,16.97,1.48,2.16) ||
    near(12.91,13.32,.76,1.21) || near(3.01,3.74,1.08,1.85) ||
    near(7.64,8.39,5.58,13.21)
}

function view(u:number,d:number,targetU:number,targetD:number):[number,number,number] {
  const [x,z]=educationMainPoint(u,d),[a,b]=educationMainPoint(targetU,targetD)
  return [x,z,Math.atan2(a-x,b-z)]
}
export const educationMainFrontView=view(15.46,15.52,8.51,.24)
export const educationMainCourtView=view(11.73,8.15,7.97,1.38)
export const educationMainBridgeView:[number,number,number]=[-84.75,-166.16,1.98]
