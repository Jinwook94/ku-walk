type Ground = (x:number,z:number)=>number

export const graduateLibraryName = '일반대학원'
const corner = [-205.6,-8.8] as const
const acrossX=.763
const acrossZ=Math.sqrt(1-acrossX**2)

export function graduateLibraryPoint(u:number,d:number):[number,number] {
  return [corner[0]+acrossX*u+acrossZ*d,corner[1]+acrossZ*u-acrossX*d]
}

function local(x:number,z:number):[number,number] {
  const dx=x-corner[0],dz=z-corner[1]
  return [dx*acrossX+dz*acrossZ,dx*acrossZ-dz*acrossX]
}

export const graduateTower = {left:-8.9,right:1.68,front:0,back:12.63,wallTop:17.9,top:20.05}
export const graduatePorch = {left:-7.33,right:1.68,front:0,back:8.17}
export const graduatePortals = {front:-3.55,side:4.96,half:1.45}
function view(u:number,d:number,towardU:number,towardD:number) {
  const [x,z]=graduateLibraryPoint(u,d),[tx,tz]=graduateLibraryPoint(towardU,towardD)
  return [x,z,Math.atan2(tx-x,tz-z)] as const
}

export const graduateTowerView = view(15.9,-19.7,-2.1,3.1)
export const graduateWingView = view(24.4,47.5,-.34,31.6)
export const graduateRearView = view(-26.7,44,-11.9,29.9)
export const graduateLibraryPlanting = [
  [2.36,14.77,1.35],[2.82,19.46,1.31],[2.71,23.72,1.83],[2.89,29.27,1.29],
  [2.67,34.18,1.58],[2.09,39.5,1.69],[3.15,46.23,2.41],
  [-13.25,-2.55,1.29],[-16.81,-2.72,1.76],[-19.81,-2.61,1.21],
] as const
export const graduatePorchView = view(-3.55,-5.16,-3.55,6.9)
export function graduateLibraryDatum(ground:Ground) {
  return ground(...graduateLibraryPoint(3.3,graduatePortals.side))+.41
}

export function graduatePorchHeight(x:number,z:number,ground:Ground) {
  if (x<-220 || x>-194 || z<-20 || z>-4) return
  const {left,right,front,back}=graduatePorch
  const [u,d]=local(x,z)
  const base=graduateLibraryDatum(ground)
  if (u>=left && u<=right && d>=front && d<=back) return base
  const {side,half}=graduatePortals
  const frontStep=u>graduatePortals.front-half-.31 && u<graduatePortals.front+half+.31 && d>=-1.43 && d<0
  const sideStep=d>side-half-.31 && d<side+half+.31 && u>right && u<=right+1.43
  if (!frontStep && !sideStep) return
  const depth=frontStep ? -d : u-right
  return base-Math.min(3,Math.floor(depth/.37))*.105
}

export function graduateLibraryMarkerBlocks(x:number,z:number,y:number,radius:number,ground:Ground) {
  if (x<-209-radius || x>-203+radius || z<-10-radius || z>-4+radius || y>ground(x,z)+1.0) return false
  const [u,d]=local(x,z)
  return u>=-.15-radius && u<=1.76+radius && d>=-2.16-radius && d<=-1.80+radius
}

export function graduatePorchAllows(x:number,z:number,ground:number,radius:number,headroom:number,terrain:Ground) {
  const base=graduateLibraryDatum(terrain)
  if (ground<base-.43 || ground+headroom>base+2.85) return false
  const {left,right,front,back}=graduatePorch
  const {side,half}=graduatePortals
  const [u,d]=local(x,z)
  if (u<left+radius || u>right+radius || d<front-radius || d>back-radius) return false
  if (d<front+radius+.025) return Math.abs(u-graduatePortals.front)<half-radius
  if (u>right-radius-.025) return Math.abs(d-side)<half-radius
  return true
}
