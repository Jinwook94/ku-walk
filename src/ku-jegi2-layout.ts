import type { Building } from './geo'
import type { ShopFront } from './naks-shop-layout'

export const jegiFrame={x:-211.68,z:379.24,ax:-Math.sqrt(1-.024**2),az:.024,width:1}
export function jegiPoint(u:number,d=0):[number,number]{
  const {x,z,ax,az}=jegiFrame
  return [x+u*ax+d*az,z+u*az-d*ax]
}
export function jegiView(u:number,d:number,target=u){
  const [x,z]=jegiPoint(u,d),[a,b]=jegiPoint(target)
  return [x,z,Math.atan2(a-x,b-z)] as const
}
export const jegiUnits=[
  {name:'바다복권방',a:0,b:3.99,door:1.012,y:22.427,depth:6.85,fixtures:[
    [1.99,3.79,.97,2.24],[1.72,3.77,3.6,4.47],[.21,3.79,5.08,6.61]]},
  {name:'고대멸치국수',a:3.99,b:10.46,door:5.48,y:22.712,depth:4.19,fixtures:[
    [6.86,9.78,.47,1.53],[6.83,9.77,1.94,2.93],[4.27,10.14,3.31,4.12]]},
]
const shops=jegiUnits.map<ShopFront>(({name,a,b,door,y,depth,fixtures})=>({...jegiFrame,name,base:y,
  plan:{left:a+.1,right:b-.1,doorLeft:door-.595,doorRight:door+.595,depth,soffit:2.29,floor:0,
    obstacles:fixtures.map(([left,right,near,far])=>({left,right,near,far}))}}))
export const jegiShop=(name:string)=>shops.find(shop=>shop.name===name)
export const jegiBuildings=jegiUnits.map<Building>(({a,b,depth,name})=>[4.73,1,0,0,name,[
  [...jegiPoint(a),...jegiPoint(b),...jegiPoint(b,depth+.14),...jegiPoint(a,depth+.14)]]])
export const jegiPosts=[
  {point:jegiPoint(9.47,-3.21),r:.163},
  ...[7.49,7.89,8.29,8.69,9.09,9.49,9.89].map(u=>({point:jegiPoint(u,-.49),r:.231})),
]
export function jegiGrade(u:number,d:number){
  const h=22.314+.043*u-.019*d
  return h+Math.max(0,1+d/1.74)*(jegiUnits[u<3.99?0:1].y-h)
}
export function jegiPaving(x:number,z:number){
  if(x< -225 || x> -211 || z<375 || z>380)return
  const {x:a,z:b,ax,az}=jegiFrame
  const u=(x-a)*ax+(z-b)*az,d=(x-a)*az-(z-b)*ax
  if(u>0 && u<10.46 && d<0 && d> -3.8)return jegiGrade(u,d)
}
