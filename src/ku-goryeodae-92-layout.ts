import type { Building } from './geo'
import type { ShopFront } from './naks-shop-layout'
import { exitThree } from './ku-anam-exit3-layout'

export const lensFrame={x:-514.69,z:392.06,ax:-exitThree.direction[0],az:-exitThree.direction[1],width:1}
export function lensPoint(u:number,d=0):[number,number]{
  const {x,z,ax,az}=lensFrame
  return [x+u*ax+d*az,z+u*az-d*ax]
}
export function lensView(u:number,d:number,target=u){
  const [x,z]=lensPoint(u,d),[a,b]=lensPoint(target)
  return [x,z,Math.atan2(a-x,b-z)] as const
}
export const lensUnits=[
  {name:'T world 고대안암역점',a:0,b:8.51,y:27.49,door:4.34,depth:9.44,fixtures:[
    [.18,1.08,.74,6.28],[1.71,3.21,1.51,2.42],[5.64,7.14,1.51,2.42],
    [1.71,3.21,4.21,5.12],[5.64,7.14,4.21,5.12],[7.59,8.34,.74,6.28],[.38,8.14,7.22,8.46]]},
  {name:'아이덴티티 렌즈',a:11.34,b:17.85,y:27.291,door:13.69,depth:8.88,fixtures:[
    [11.54,12.41,.81,6.42],[14.86,16.46,.64,1.96],[14.77,16.16,3.51,5.08],[16.91,17.72,.83,6.41],[11.62,17.64,7.12,8.48]]},
]
const fronts=lensUnits.map<ShopFront>(({name,a,b,y,door,depth,fixtures})=>({...lensFrame,name,base:y,
  plan:{left:a+.11,right:b-.11,doorLeft:door-.67,doorRight:door+.67,soffit:2.56,depth,floor:0,
    obstacles:fixtures.map(([left,right,near,far])=>({left,right,near,far}))}}))
export const cornerChicken:ShopFront={
  ...lensFrame,x:lensPoint(0,3.9)[0],z:lensPoint(0,3.9)[1],name:'서울의원 · 삼성치킨',base:27.091,
  plan:{left:18.22,right:27.47,doorLeft:23.84,doorRight:25.22,depth:6.84,soffit:2.38,floor:0,
    obstacles:[[18.56,22.52,1.16,2.09],[18.56,22.52,3.41,4.34],[25.64,27.16,.92,4.52],[18.53,27.12,5.46,6.61]]
      .map(([left,right,near,far])=>({left,right,near,far}))},
}
export const lensShop=(name:string)=>name===cornerChicken.name?cornerChicken:fronts.find(shop=>shop.name===name)
function block(name:string,a:number,b:number,d:number,far:number,n:number):Building{
  return [3.54*n,n,0,0,name,[[...lensPoint(a,d),...lensPoint(b,d),...lensPoint(b,far),...lensPoint(a,far)]]]
}
export const lensBuildings=[
  ...lensUnits.map(({name,a,b,depth},i)=>block(name,a,b,0,depth+.18,i?3:4)),
  block('FUSION Bar 계단',8.51,11.34,0,9.62,3),block('서울의원 · 삼성치킨',18.11,27.58,3.9,10.96,3),
]
export function oldLensRoof([,,,,name,[r]]:Building){
  return !name && r.length===8 && ((r[0]===-523.1 && r[1]===402.7) || (r[0]===-528.4 && r[1]===403.5))
}
export function lensGrade(u:number,d:number){
  const h=27.536-.0159*u-.028*d,level=u<8.51?27.49:u<11.34?27.41:u<17.85?27.291:h
  if(u>18.11 && d>1.9)return h+(cornerChicken.base-h)*Math.min(1,(d-1.9)/2)
  return level+(h-level)*Math.min(1,Math.abs(d)/1.56)
}
export function lensPaving(x:number,z:number){
  if(x> -514 || x< -544 || z<385 || z>399)return
  const {x:a,z:b,ax,az}=lensFrame
  const u=(x-a)*ax+(z-b)*az,d=(x-a)*az-(z-b)*ax
  if(u>=0 && u<=27.58 && d>=((u>=1.57 && u<=14.13)?-2.56:-5.77) && d<(u<17.85?0:3.9))return lensGrade(u,d)
}
export const lensBollards=[15.04,16.74,18.44,20.14,21.84]
export const lensPosts=lensBollards.map(u=>({point:lensPoint(u,-4.92),r:.089}))
