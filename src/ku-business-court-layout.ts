// F9T9HWxsNkerWpDz7JAlFg and KUBE school_intro01. The long edge is
// [-75.9,-101.2] to [-30.9,-61.1] after merging collinear map nodes.
const span=Math.hypot(45,40.1)
const east=45/span,south=40.1/span
const center=[-53.4,-81.15] as const
export function mainHallCourtPoint(along: number, out: number): [number,number] {
  return [center[0]+east*along-south*out,center[1]+south*along+east*out]
}
export const businessEntry={floor:33.64,half:1.65,room:3.44,depth:3.92,head:2.98}
export const businessDoorView=[...mainHallCourtPoint(0,9.1),Math.atan2(south,-east)] as const
export const businessMainView=[...mainHallCourtPoint(-.20,21.59),Math.atan2(south,-east)-.043] as const
export const businessGardenView=[...mainHallCourtPoint(1.6,61.3),Math.atan2(south,-east)] as const
export const businessCourtPines=[
  [-18,3.3,13.6],[-12.84,3.9,16.1],[-6.7,4.31,16.7],[5.65,3.95,17.1],
  [10.4,4.82,22.7],[13.15,3.73,15.5],[17.48,3.41,16.7],
] as const
export const businessCourtTopiary=[
  [-23.22,4.78,3.7],[-19.8,5.46,3.18],[-15.07,5.61,3.6],[-10.23,5.84,3.31],
  [9.8,5.61,3.05],[14.88,5.58,3.55],[19.52,4.75,3.35],[23.42,5.29,3.9],
] as const
export const businessCourtBench={u:-5.78,d:47.81,half:2.5,depth:.31}
export const businessCourtStone=[10.52,25.74] as const
export const businessCourtPosts=[10.8,16.4,22,27.6,33.2,38.8,44.4]
export const businessCanopyPiers=[-8.51,-4.24,4.24,8.51]
function local(x:number,z:number) {
  const a=x-center[0],b=z-center[1]
  return [a*east+b*south,b*east-a*south]
}
export function businessVestibule(x:number,z:number,r=0) {
  if(x< -58 || x> -47 || z< -87 || z> -77) return false
  const [u,d]=local(x,z)
  if(d>r+.58 || d< -businessEntry.depth+r+.08) return false
  return Math.abs(u)+r<(d>-.42-r?businessEntry.half-.05:businessEntry.room-.07)
}
export function businessCourtBlocks(x:number,z:number,y:number,r:number) {
  if(x< -107 || x> -29 || z< -101 || z> -32 || y>37.2 || y<32) return false
  const [u,d]=local(x,z)
  if(Math.abs(d-2.77)<.23+r && businessCanopyPiers.some(a=>Math.abs(u-a)<.21+r)) return true
  const bench=businessCourtBench
  if(Math.abs(u-bench.u)<bench.half+r && Math.abs(d-bench.d)<bench.depth+r) return true
  if(Math.abs(u-businessCourtStone[0])<1.39+r && Math.abs(d-businessCourtStone[1])<1.04+r) return true
  if(Math.abs(Math.abs(u)-2.31)<.05+r && businessCourtPosts.some(a=>Math.abs(d-a)<.05+r)) return true
  if(d>7 || d<1) return false
  return businessCourtPines.some(([a,b])=>Math.hypot(u-a,d-b)<.22+r) ||
    businessCourtTopiary.some(([a,b])=>Math.hypot(u-a,d-b)<.40+r)
}
