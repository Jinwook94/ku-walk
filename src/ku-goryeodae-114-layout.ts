import type { Building,Point } from './geo'
import type { ShopFront } from './naks-shop-layout'
import { tacoFrame } from './ku-goryeodae-100-layout'

export const bankFrame={...tacoFrame,x:-277.6,z:380.98}
export function bankPoint(u:number,d=0):[number,number]{
  const {x,z,ax,az}=bankFrame
  return [x+u*ax+d*az,z+u*az-d*ax]
}
export function bankView(u:number,d:number,target=u){
  const [x,z]=bankPoint(u,d),[a,b]=bankPoint(target)
  return [x,z,Math.atan2(a-x,b-z)] as const
}
export const diner:ShopFront={...bankFrame,name:'공주와 요리사',base:26.31,plan:{
  left:19.98,right:29.26,doorLeft:20.47,doorRight:21.92,floor:0,depth:8,soffit:2.68,
  obstacles:[[22.65,25.21,1,2.31],[26.12,28.68,1,2.31],[22.65,25.21,3.37,4.68],
    [26.12,28.68,3.37,4.68],[20.16,21.16,4.31,7.88],[22.57,29.17,6.28,7.88]]
    .map(([left,right,near,far])=>({left,right,near,far})),
}}
function lot(name:string,floors:number,a:number,b:number,near:number,far:number):Building{
  return [floors*3.56,floors,0,0,name,[[...bankPoint(a,near),...bankPoint(b,near),...bankPoint(b,far),...bankPoint(a,far)]]]
}
export const bankBuildings=[
  lot('IBK 기업은행',5,-5,13,5,20),lot('상인빌딩 계단',4,17.74,19.86,0,12),
  lot(diner.name,4,19.86,29.38,0,12),lot('고려대로 공사장',1,29.62,51.88,0,15),
  lot('서울ENM선교회',5,52.5,67.18,8.46,23),
]
export function oldBankRoof([,,,,name,[r]]:Building){
  return !name && r.length===8 && ((r[0]===-304.5 && r[1]===386.9) || (r[0]===-307.4 && r[1]===388.4))
}
export function bankGrade(u:number,d:number){
  const street=25.195+.0071*Math.min(12.4,u)+.0857*Math.max(0,Math.min(54,u-12.4))+.019*Math.max(0,u-66.4)
  const weight=Math.max(0,Math.min(1,1+d/3,(u-14)/4,(33-u)/4))
  return street+weight*(diner.base-street)
}
export function bankPaving(x:number,z:number){
  if(x< -355 || x> -277 || z<375 || z>394)return
  const {ax,az}=bankFrame,dx=x-bankFrame.x,dz=z-bankFrame.z
  const u=dx*ax+dz*az,d=dx*az-dz*ax
  if(u>=0 && u<=76.8 && d>=-5.6 && d<(u<17.74?5:u>=52?8.46:0))return bankGrade(u,d)
}
export const treeBeds=[18.43,24.46,29.63,36.51,42,47.31,53,58.74,64.16,68.46]
export const gardenSeats=[54.3,59.5,64.7]
export const gardenTrees=gardenSeats.map<Point>(u=>[4,...bankPoint(u,5.4),'은행나무'])
export const bankGuide={u:6.823,d:-4.733}
export const villageStop={u:7.845,d:-5.118}
export const bankPosts=[
  {point:bankPoint(bankGuide.u,bankGuide.d),r:.439},
  {point:bankPoint(villageStop.u,villageStop.d),r:.106},
  ...gardenSeats.flatMap(u=>[-.8,-.4,0,.4,.8].map(t=>({point:bankPoint(u+t,2.9),r:.26}))),
  ...Array.from({length:24},(_,i)=>({point:bankPoint(.26+i*.49,.11),r:.164})),
]
