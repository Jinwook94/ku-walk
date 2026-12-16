export const cuFrame={x:-606,z:-164.4,ax:1,az:0,width:1}
export const cuFloor=57.72
export const stairFoot=55.9
export const rise=.19
export const count=26
export const landing=stairFoot+count*rise
export const tread=.22
export const start=-2.1
export const stairTop=start+count*tread
export const racks=[
  [4.44,11.92,4.26,4.87],[4.44,5.31,1.43,3.15],
  [9.27,11.94,1.43,2.19],[7.13,9.66,3.23,3.69],
] as const
export const columns=[3.14,5.93,11.86]
export function cuGround(x:number,z:number){
  const u=x-cuFrame.x,d=cuFrame.z-z
  if(d<start || d>4.89 || u<.1 || u>12.1)return
  if(u<2.52)return stairFoot+rise*Math.min(count,1+Math.floor((d-start)/tread))
  if(d>=0)return cuFloor
  if(d>=-1.2 && u>3)return cuFloor+.155*Math.floor(d/.3)
}
export function cuBlocks(x:number,z:number,r:number){
  const u=x-cuFrame.x,d=cuFrame.z-z
  if(u< -1 || u>13.2 || d< -5 || d>6)return false
  const hits=(l:number,h:number,a:number,b:number)=>u+r>l && u-r<h && d+r>a && d-r<b
  if(hits(.1,.22,start,4.86)||hits(2.38,2.52,start,4.86)||hits(.1,12.1,4.74,4.89))return true
  if(hits(2.52,3,-1.08,4.85)||hits(6.2,6.28,1.39,2.82))return true
  if(hits(12,12.1,-1.08,4.88)||hits(3,7,-1.1,-.94))return true
  if(columns.some(c=>hits(c-.2,c+.2,0,.4)))return true
  if(hits(4.29,4.44,1.29,4.8)||hits(4.29,6.22,1.27,1.39)||hits(7.91,12,1.27,1.39))return true
  return racks.some(([l,h,a,b])=>hits(l,h,a,b))
}
