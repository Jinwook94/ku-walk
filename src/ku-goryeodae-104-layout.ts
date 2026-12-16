import type { Building } from './geo'
import type { ShopFront } from './naks-shop-layout'
import { tacoFrame } from './ku-goryeodae-100-layout'

export const iceFrame={...tacoFrame,x:-388.29,z:386.72}
export function icePoint(u:number,d=0):[number,number]{
  const {ax,az,x,z}=iceFrame
  return [x+u*ax+d*az,z+u*az-d*ax]
}
export function iceView(u:number,d:number,target=u){
  const [x,z]=icePoint(u,d),[a,b]=icePoint(target)
  return [x,z,Math.atan2(a-x,b-z)] as const
}
const furnishing=(left:number,right:number,near:number,far:number)=>({left,right,near,far})
export const iceUnits=[
  {name:'정만빙수',a:0,b:8.12,door:6.77,base:29.81,depth:11.41,obstacles:[
    furnishing(.32,1.89,.55,6.14),furnishing(2.64,4.73,1.53,2.66),
    furnishing(2.64,4.73,3.73,4.86),furnishing(2.71,7.81,5.83,6.76)]},
  {name:'전광수 Coffee house',a:12.54,b:25.54,door:18.82,base:29.31,depth:12,obstacles:[
    furnishing(12.84,14.52,1.24,6.71),furnishing(15.11,18.05,5.52,6.65),
    ...[15.24,20.14,23.04].flatMap(x=>[.94,3.34].map(z=>furnishing(x,x+1.95,z,z+1.32))),
    furnishing(19.47,25.21,5.54,6.79)]},
  {name:'친구모바일',a:25.54,b:31.88,door:28.51,base:28.85,depth:8.46,obstacles:[
    furnishing(25.8,27.33,.82,5.76),furnishing(29.73,31.61,1.41,2.34),
    furnishing(29.73,31.61,3.47,4.4),furnishing(26.38,31.52,5.45,6.61)]},
]
const fronts=iceUnits.map<ShopFront>(({name,a,b,door,base,obstacles})=>({...iceFrame,name,base,plan:{
  left:a+.11,right:b-.11,doorLeft:door-.674,doorRight:door+.674,floor:0,depth:7,soffit:2.43,obstacles,
}}))
export const iceShop=(name:string)=>fronts.find(f=>f.name===name)
function building(a:number,b:number,name:string,depth:number,floors:number):Building{
  return [floors*3.53,floors,0,0,name,[[...icePoint(a),...icePoint(b),...icePoint(b,depth),...icePoint(a,depth)]]]
}
export const iceBuildings=[
  ...iceUnits.map(({a,b,name,depth},i)=>building(a,b,name,depth,[2,4,2][i])),
  building(8.12,10.27,'고려대로 106 계단',11.41,2),building(10.27,12.54,'104-1 계단',12,4),
]
export const iceSlope=(u:number)=>29.99-u*.0357-.069*Math.max(0,u-27)
export function iceGrade(u:number,d:number){
  const near=iceUnits.find(unit=>u>=unit.a && u<=unit.b)?.base ?? iceSlope(u)
  const f=Math.min(1,Math.max(0,-d*.5))
  return near*(1-f)+(iceSlope(u)-.026*d)*f
}
export function icePaving(x:number,z:number){
  if(x< -421 || x> -387 || z<380 || z>389)return
  const {ax,az}=iceFrame,dx=x-iceFrame.x,dz=z-iceFrame.z
  const u=dx*ax+dz*az,d=dx*az-dz*ax
  if(u>=0 && u<=31.88 && d>=-6.17 && d<0)return iceGrade(u,d)
}
export const iceCycles=[11.82,13.45,17.63,18.45,19.27,21.75,22.57,23.39,24.21].map((u,i)=>({
  u,d:-4.92,angle:1.49+.12*Math.sin(i*2.48),
}))
export const iceGuide={u:25.76,d:-5.64}
export const iceHydrant={u:31.24,d:-5.715}
export const icePosts=[
  {point:icePoint(iceGuide.u,iceGuide.d),r:.194},
  {point:icePoint(iceHydrant.u,iceHydrant.d),r:.171},
  ...iceCycles.flatMap(({u,d})=>[-.56,0,.56].map(t=>({point:icePoint(u,d+t),r:.196}))),
  {point:icePoint(9.14,-5.83),r:.108},
  ...[.28,.69,1.1].map(u=>({point:icePoint(u,-1.27),r:.199}))]
