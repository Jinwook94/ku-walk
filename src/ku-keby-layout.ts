import type { Building } from './geo'
import type { ShopFront } from './naks-shop-layout'

// The survey has the correct lot but a four-storey extrusion and reversed shop labels.
export const kebyWidth=Math.hypot(9.8,13.4)
export const kebyDepth=11.88
export const kebyFrame={x:-117,z:235.4,ax:-9.8/kebyWidth,az:13.4/kebyWidth,width:1}
export const kebyFloor=20.58
export function kebyPoint(u:number,d:number):[number,number]{
  const {x,z,ax,az}=kebyFrame
  return [x+ax*u+az*d,z+az*u-ax*d]
}
export function kebyView(u:number,d:number,to=u){
  const [x,z]=kebyPoint(u,d),[a,b]=kebyPoint(to,0)
  return [x,z,Math.atan2(a-x,b-z)] as const
}
export function oldKebyRoof([h,,,,name,[ring]]:Building){
  return !name && h===13.3 && ring.length===8 && ring[0]===-117.2 && ring[1]===255.8 &&
    ring[4]===-117 && ring[5]===235.4
}

const area=(left:number,right:number,near:number,far:number)=>({left,right,near,far})
export const kebyUnits=[
  {name:'판다통신고려대점',a:0,b:3.93,door:1.17,fixtures:[
    area(2.35,3.69,.77,4.67),area(.24,3.68,6.27,7.08)]},
  {name:'샌디앤샐리',a:3.93,b:6.94,door:5.88,fixtures:[
    area(4.14,5.12,.8,4.95),area(4.14,6.71,5.7,6.67)]},
  {name:'백미향마라탕',a:6.94,b:12.86,door:10.78,fixtures:[
    ...[1.03,3.51,5.99].map(d=>area(7.29,9.71,d,d+1.75)),area(11.74,12.64,.9,7.82),area(7.24,12.65,8.68,9.59)]},
  {name:'KEBY타워 A',a:12.86,b:kebyWidth,door:14.27,fixtures:[area(15.61,16.43,1.53,3.83)]},
]
export const kebyBuildings=kebyUnits.map<Building>(({name,a,b})=>[19.8,6,0,0,name,
  [[...kebyPoint(a,0),...kebyPoint(b,0),...kebyPoint(b,kebyDepth),...kebyPoint(a,kebyDepth)]]])
export function kebyShop(name:string):ShopFront|undefined{
  const unit=kebyUnits.find(s=>s.name===name)
  if(!unit)return
  const {a,b,door,fixtures}=unit
  return {...kebyFrame,base:kebyFloor,name,plan:{left:a+.09,right:b-.09,depth:10.8,soffit:2.65,
    doorLeft:door-.63,doorRight:door+.63,floor:0,obstacles:fixtures}}
}

// Match the slope of the opposite curb while keeping the four thresholds flush.
export const kebyFrontY=(u:number,d:number)=>kebyFloor-Math.min(0,d)*(.018+.0046*u)
export function kebyPaving(x:number,z:number){
  if(x< -135 || x> -116 || z<230 || z>250)return
  const f=kebyFrame,dx=x-f.x,dz=z-f.z
  const u=dx*f.ax+dz*f.az,d=dx*f.az-dz*f.ax
  if(u>=0 && u<=kebyWidth && d>=-8.83 && d<0)return kebyFrontY(u,d)
}
export const kebyPosts=[
  {u:3.21,d:-2.92,r:.19},{u:6.89,d:-2.94,r:.19},{u:7.48,d:-4.29,r:.19},
  {u:1.82,d:-4.18,r:.32},{u:9.26,d:-3.29,r:.48},{u:13.27,d:-3.21,r:.48},
  {u:15.74,d:-8.24,r:.21},
].map(post=>({...post,point:kebyPoint(post.u,post.d)}))
