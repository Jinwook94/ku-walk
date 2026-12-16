import type { Building } from './geo'

export const mkName='청산MK문화관'
const length=Math.hypot(10.7,.7)
export const mkFrame={x:-363.6,z:385.8,ax:-10.7/length,az:.7/length,width:1}
export function mkPoint(u:number,d:number):[number,number]{
  const {x,z,ax,az}=mkFrame
  return [x+u*ax+d*az,z+u*az-d*ax]
}
export function mkView(u:number,d:number,target=u){
  const [x,z]=mkPoint(u,d),[a,b]=mkPoint(target,0)
  return [x,z,Math.atan2(a-x,b-z)] as const
}
export const mkOffice:Building=[10.15,3,0,1,'고려대로 110',[[...mkPoint(-9.25,0),...mkPoint(-.96,0),
  ...mkPoint(-.96,10.4),...mkPoint(-9.25,10.4)]]]
export const mkBollards=[11.21,12.79,15.56,17.21,18.91]
export const mkCabinets=[7.06,8.66]
export const mkPosts=[
  ...mkBollards.map(u=>({point:mkPoint(u,-.42),r:.088})),
  ...mkCabinets.flatMap(u=>[-.47,0,.47].map(du=>({point:mkPoint(u+du,-4.4),r:.457}))),
  {point:mkPoint(10.05,-4.4),r:.125},
  {point:mkPoint(17.67,3.48),r:.29},
]
export function mkGrade(u:number,d:number){
  const v=Math.max(0,Math.min(10,u))
  return 30.06-.047*v+.017*d+Math.max(0,u-10)*.016
}
export function mkPaving(x:number,z:number){
  if(x< -385 || x> -353 || z<379 || z>392)return
  const {ax,az}=mkFrame,dx=x-mkFrame.x,dz=z-mkFrame.z
  const u=dx*ax+dz*az,d=dx*az-dz*ax
  if(u>=-9.25 && u<=20.81 && d>=-5.42 && d<=(u>10.73?3.92:0))return mkGrade(u,d)
}
