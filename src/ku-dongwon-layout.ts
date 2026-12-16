type Ground = (x:number,z:number)=>number

export const dongwonName='동원글로벌리더십홀'
const southwest=[-276.6,-37.1] as const
export const dongwonWidth=Math.hypot(26.3,30.3)
const along=[26.3/dongwonWidth,-30.3/dongwonWidth] as const
export const dongwonOut=[-along[1],along[0]] as const
export const dongwonDepth=20.68
export const dongwonCenter=dongwonWidth*.5

export const dongwonLanding={left:dongwonCenter-1.86,right:dongwonCenter+1.94,front:2.02}
export const dongwonRamp={start:dongwonCenter-7.14,end:dongwonLanding.left,back:1.06,front:2.02}
export const dongwonMarker={left:dongwonLanding.right,right:dongwonCenter+8.96,back:2.47,front:2.77}

export function dongwonPoint(u:number,d:number):[number,number] {
  return [southwest[0]+along[0]*u+dongwonOut[0]*d,southwest[1]+along[1]*u+dongwonOut[1]*d]
}

function local(x:number,z:number) {
  const dx=x-southwest[0],dz=z-southwest[1]
  return [dx*along[0]+dz*along[1],dx*dongwonOut[0]+dz*dongwonOut[1]]
}

export function dongwonFloor(terrain:Ground) {
  return terrain(...dongwonPoint(dongwonCenter,0))+.21
}

export function dongwonRampStart(terrain:Ground) {
  const ramp=dongwonRamp
  return terrain(...dongwonPoint(ramp.start,(ramp.back+ramp.front)*.5))+.08
}

export function dongwonTreads(terrain:Ground) {
  const floor=dongwonFloor(terrain)
  const {front}=dongwonLanding
  const base=terrain(...dongwonPoint(dongwonCenter,front+1.26))+.04
  return Array.from({length:5},(_,i)=>({d:front+i*.252,y:floor+(base-floor)*(i+1)/5}))
}

export function dongwonSurface(x:number,z:number,terrain:Ground) {
  if(x< -279 || x> -244 || z< -68 || z> -34) return
  const [u,d]=local(x,z), landing=dongwonLanding,ramp=dongwonRamp
  const floor=dongwonFloor(terrain)
  if(u>=landing.left && u<=landing.right && d>=0 && d<=landing.front+1.26) {
    if(d<=landing.front) return floor
    return dongwonTreads(terrain)[Math.min(4,Math.floor((d-landing.front)/.252))].y
  }
  if(u>=ramp.start && u<ramp.end && d>=ramp.back && d<=ramp.front) {
    const start=dongwonRampStart(terrain)
    return start+(floor-start)*(u-ramp.start)/(ramp.end-ramp.start)
  }
}

export function dongwonBlocks(x:number,z:number,ground:number,radius:number,terrain:Ground) {
  if(x< -279-radius || x> -244+radius || z< -68-radius || z> -34+radius) return false
  const [u,d]=local(x,z),marker=dongwonMarker,ramp=dongwonRamp
  if(u+radius>=marker.left && u-radius<=marker.right && d+radius>=marker.back && d-radius<=marker.front)
    return ground<dongwonFloor(terrain)+.86
  return u+radius>=ramp.start && u-radius<=ramp.end && d+radius>=ramp.front && d-radius<=ramp.front+.16 &&
    ground<dongwonFloor(terrain)+.4
}

export function dongwonView(u:number,d:number,toU:number,toD=0) {
  const [x,z]=dongwonPoint(u,d),[a,b]=dongwonPoint(toU,toD)
  return [x,z,Math.atan2(a-x,b-z)] as const
}
