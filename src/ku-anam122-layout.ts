import type { Building } from './geo'
import type { ShopFront } from './naks-shop-layout'

export const chickenFrame={x:-235.8,z:380.92,ax:-.562,az:Math.sqrt(1-.562**2),width:1}
export function chickenPoint(u:number,d=0):[number,number]{
  const {x,z,ax,az}=chickenFrame
  return [x+u*ax+d*az,z+u*az-d*ax]
}
export function chickenView(u:number,d:number,target=u){
  const [x,z]=chickenPoint(u,d),[a,b]=chickenPoint(target)
  return [x,z,Math.atan2(a-x,b-z)] as const
}
const booth=(left:number,near:number)=>[left,left+1.86,near,near+1.16]
export const chickenUnits=[
  {name:'제기식당',a:4.47,b:12.46,door:7.79,y:23.96,depth:7.16,fixtures:[
    booth(4.83,.93),booth(4.83,3.22),booth(9.63,.93),booth(9.63,3.22),[5.16,11.94,5.42,6.91]]},
  {name:'미소플라워',a:12.46,b:16.62,door:13.76,y:24.14,depth:6.73,fixtures:[
    [12.64,13.01,1.04,5.85],[14.91,16.41,.64,3.79],[13.74,16.39,4.89,6.21]]},
  {name:'교촌치킨 안암점',a:16.62,b:27.39,door:23.13,y:24.58,depth:9.41,fixtures:[
    ...[17.15,19.77,24.57].flatMap(x=>[1.11,3.52].map(d=>booth(x,d))),[17.02,21.31,6.03,7.12],
    [22.38,26.77,6.03,7.12],[17.02,26.98,7.72,9.18]]},
]
const shops=chickenUnits.map<ShopFront>(({name,a,b,door,y,depth,fixtures})=>({
  ...chickenFrame,name,base:y,plan:{left:a+.11,right:b-.11,doorLeft:door-.66,doorRight:door+.66,depth,floor:0,soffit:2.53,
    obstacles:fixtures.map(([left,right,near,far])=>({left,right,near,far}))},
}))
export const chickenShop=(name:string)=>shops.find(shop=>shop.name===name)
function shell(name:string,a:number,b:number,depth:number,n:number):Building{
  return [n*3.74,n,0,0,name,[[...chickenPoint(a),...chickenPoint(b),...chickenPoint(b,depth),...chickenPoint(a,depth)]]]
}
export const chickenBuildings=[
  shell('안암로 모퉁이 임대 점포',0,4.47,5.21,1),
  ...chickenUnits.map(({name,a,b,depth},i)=>shell(name,a,b,depth+.14,i===2?3:1)),
  shell('안암로 122 계단',27.39,29.16,9.55,3),
]
export function oldChickenRoof([,,,,name,[r]]:Building){
  return !name && r.length===8 && ((r[0]===-239.2 && r[1]===388.4) || (r[0]===-243.3 && r[1]===405.4))
}
export function chickenGrade(u:number,d:number){
  const street=23.556+.0377*u-.01*d
  const floor=chickenUnits.find(shop=>u>=shop.a && u<=shop.b)?.y ?? street
  return floor+(street-floor)*Math.min(1,Math.max(0,-d/2.1))
}
export function chickenPaving(x:number,z:number){
  if(x< -257 || x> -230 || z<376 || z>406)return
  const {x:a,z:b,ax,az}=chickenFrame
  const u=(x-a)*ax+(z-b)*az,d=(x-a)*az-(z-b)*ax
  if(u>=-1.31 && u<0 && d>=-4.77 && d<=5.11)return 23.526-.01*d
  if(u>=0 && u<=29.16 && d>=-4.77 && d<0)return chickenGrade(u,d)
}
export const chickenPosts=[{point:chickenPoint(2.62,-4.24),r:.172},{point:chickenPoint(26.4,-4.31),r:.142},
  ...[14.94,15.36,15.78,16.2].map(u=>({point:chickenPoint(u,-.46),r:.257}))]
