import type { Building } from './geo'
import type { ShopFront } from './naks-shop-layout'

export const tacoFrame={x:-424.7,z:387.75,ax:-Math.sqrt(1-.042**2),az:.042,width:1}
export function tacoPoint(u:number,d=0):[number,number]{
  const {ax,az,x,z}=tacoFrame
  return [x+u*ax+d*az,z+u*az-d*ax]
}
export function tacoView(u:number,d:number,target=u){
  const [x,z]=tacoPoint(u,d),[a,b]=tacoPoint(target)
  return [x,z,Math.atan2(a-x,b-z)] as const
}
const fixture=(left:number,right:number,near:number,far:number)=>({left,right,near,far})
export const tacoUnits=[
  {name:'스타벅스 안암역점',a:0,b:7.64,door:4.11,y:28.51,depth:12,obstacles:[
    fixture(.42,1.58,2.13,6.94),fixture(5.72,7.39,1.82,6.89),fixture(1.98,5.49,5.78,6.68)]},
  {name:'한솥 고대안암점',a:15.48,b:21.44,door:17.56,y:28.35,depth:10.34,obstacles:[
    fixture(15.73,16.66,1.06,5.31),fixture(19.16,21.21,1.29,2.52),fixture(19.16,21.21,3.44,4.66),fixture(15.79,21.18,5.59,6.64)]},
  {name:'타코부스',a:26.36,b:37.36,door:31.7,y:28.24,depth:7.6,obstacles:[
    fixture(26.62,28.3,.8,6.66),fixture(28.58,30.45,1.32,2.59),fixture(28.58,30.45,3.78,5.05),
    fixture(33.09,36.93,.85,2.18),fixture(33.09,36.93,3.38,4.71),fixture(29.08,37.08,5.58,6.87)]},
]
const fronts=tacoUnits.map<ShopFront>(({name,a,b,y,door,obstacles})=>({...tacoFrame,name,base:y,plan:{
  left:a+.12,right:b-.12,floor:0,depth:7.12,soffit:2.52,doorLeft:door-.66,doorRight:door+.66,obstacles,
}}))
export const hansot=fronts[1]
export const tacoBooth=fronts[2]
export const coffeeLobby:ShopFront={...tacoFrame,name:'102-2 공동현관',base:28.423,plan:{
  left:7.982,right:9.932,depth:2.977,floor:0,soffit:2.64,doorLeft:8.012,doorRight:9.897,
  obstacles:[fixture(9.48,9.932,.368,1.91)],
}}
export function tacoShop(name:string){return name===coffeeLobby.name?coffeeLobby:fronts.find(f=>f.name===name)}
const shell=(name:string,a:number,b:number,h:number,floors:number,d:number):Building=>
  [h,floors,0,0,name,[[...tacoPoint(a),...tacoPoint(b),...tacoPoint(b,d),...tacoPoint(a,d)]]]
export const tacoBuildings=[
  ...tacoUnits.map(({name,a,b,depth},i)=>shell(name,a,b,[17.98,13.92,7.58][i],[5,4,2][i],depth)),
  shell(coffeeLobby.name,7.64,10.39,17.98,5,12),
  shell('미스터국밥 계단',12.58,15.48,13.92,4,10.34),
  shell('비바헤어 계단',23.04,26.36,7.58,2,7.6),
  shell('102 동측 철문',10.39,12.58,2.24,1,.09),shell('102 서측 철문',21.44,23.04,2.24,1,.09),
]
export function oldTacoRoof([h,,,,name,[ring]]:Building){
  return h===4 && !name && ring[0]===-441.4 && ring[1]===393.3
}
export const tacoPosts=[
  {point:tacoPoint(13.24,-.55),r:.38},
  {point:tacoPoint(8.39,-5.54),r:.128},
  {point:tacoPoint(26.72,-5.18),r:.092},{point:tacoPoint(36.34,-5.31),r:.131},
  {point:tacoPoint(24.91,-5.56),r:.255},
]
export const tacoGrade=(u:number,d:number)=>28.464-.011*Math.min(20,u)-.028*d
export function tacoPaving(x:number,z:number){
  if(x< -464 || x> -424 || z<381 || z>390)return
  const {ax,az}=tacoFrame,dx=x-tacoFrame.x,dz=z-tacoFrame.z
  const u=ax*dx+az*dz,d=az*dx-ax*dz
  if(u>=0 && u<=37.36 && d>=-6.1 && d<0)return tacoGrade(u,d)
}
