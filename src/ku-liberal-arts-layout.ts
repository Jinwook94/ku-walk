export const kuLiberalArtsName = '문과대학서관'

const origin=[-349.3,155.2] as const
const frontEnd=[-305.7,106.3] as const
export const westHallSpan=Math.hypot(frontEnd[0]-origin[0],frontEnd[1]-origin[1])
export const westHallAlong=[(frontEnd[0]-origin[0])/westHallSpan,(frontEnd[1]-origin[1])/westHallSpan] as const
export const westHallOut=[-westHallAlong[1],westHallAlong[0]] as const
export const westHallPortal = {center:westHallSpan-6.83,half:3.825,depth:2.7} as const
export const westHallSideDoor = {center:14.1,half:1.73,depth:1.55} as const

export function westHallPoint(u:number,v:number):[number,number] {
  return [origin[0]+u*westHallAlong[0]+v*westHallOut[0],origin[1]+u*westHallAlong[1]+v*westHallOut[1]]
}

export function westHallLocal(x:number,z:number):[number,number] {
  const dx=x-origin[0],dz=z-origin[1]
  return [dx*westHallAlong[0]+dz*westHallAlong[1],dx*westHallOut[0]+dz*westHallOut[1]]
}

export function westHallPorchBlocks(x:number,z:number,radius:number) {
  const [u,v]=westHallLocal(x,z)
  if (v < -radius || v > westHallPortal.depth+radius) return false
  return [westHallPortal,westHallSideDoor].some(({center,half,depth})=>{
    const pierHalf=half*.22
    const distanceAcross=Math.abs(Math.abs(u-center)-(half-pierHalf))-pierHalf
    return Math.hypot(Math.max(0,distanceAcross),Math.max(0,-v,v-depth))<=radius
  })
}

// Geocoded storefronts on the courtyard wall are not shops. Keep atlas IDs intact.
export function westHallShop(x:number,z:number){
  if(x< -353||x> -339||z<85||z>98)return false
  return [[-340.18,96.86],[-345.87,91.82],[-351.56,86.78]].some(([a,b])=>Math.hypot(a-x,b-z)<.35)
}

export const westRearSteps={center:33.65,half:1.49,face:-34.09,run:.32,rise:.153,count:4}
export function westRearFloor(x:number,z:number,terrain:(x:number,z:number)=>number){
  if(x< -356||x> -350||z<104||z>110)return
  const [u,v]=westHallLocal(x,z),s=westRearSteps
  const d=s.face-v
  if(Math.abs(u-s.center)>s.half||d<0||d>1+s.run*s.count)return
  return terrain(...westHallPoint(s.center,s.face-1-s.run*s.count))+
    (s.count-Math.max(0,Math.floor((d-1)/s.run)))*s.rise
}
