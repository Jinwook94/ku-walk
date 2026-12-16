import type { Building } from './geo'
import type { ShopFront } from './naks-shop-layout'

// u follows Anam-ro from the south corner of KEBY. The low row projects toward the road.
const length=Math.hypot(59.8,73.9)
const ax=-59.8/length,az=73.9/length
export const row138Frame={ax,az,width:1,x:-126.8-3.62*az,z:248.8+3.62*ax}
export function row138Point(u:number,d=0):[number,number]{
  return [row138Frame.x+ax*u+az*d,row138Frame.z+az*u-ax*d]
}
export function row138View(u:number,d:number,to=u){
  const [x,z]=row138Point(u,d),[a,b]=row138Point(to)
  return [x,z,Math.atan2(a-x,b-z)] as const
}
const fixture=(left:number,right:number,near:number,far:number)=>({left,right,near,far})
export const row138Units=[
  {name:'내안에 가든',left:10.05,right:21.96,door:17.61,base:22,obstacles:[
    ...[11.02,14.15,18.76].flatMap(x=>[1.15,3.8].map(d=>fixture(x,x+1.85,d,d+1.97))),
    fixture(10.38,21.66,6.6,7.49)]},
  {name:'지코바치킨 고대점',left:21.96,right:29.38,door:23.83,base:22.2,obstacles:[
    ...[1.14,3.78].map(d=>fixture(25.26,28.56,d,d+1.86)),
    fixture(22.22,29.12,6.32,7.39)]},
  {name:'동대문엽기떡볶이 고려대점',left:29.38,right:35.72,door:30.48,base:22.38,obstacles:[
    ...[1.08,3.72].map(d=>fixture(31.66,35.21,d,d+1.94)),
    fixture(29.68,35.49,6.26,7.52)]},
]
// Shared survey axis continues across the party wall at 136-1.
export const offices136=[
  {name:'대운공인중개사',left:37.84,right:43.62,door:40.04,base:22.52,obstacles:[
    fixture(38.1,39.22,1.28,3.83),fixture(41.32,43.36,1.04,3.86),fixture(38.2,43.37,6.18,7.51)]},
  {name:'be cool',left:43.62,right:45.92,door:44.42,base:22.62,obstacles:[
    fixture(45.19,45.76,.15,1.02),fixture(45.26,45.76,2.07,4.07),fixture(43.86,45.75,6.35,7.5)]},
  {name:'고대문화사',left:45.92,right:49.58,door:46.78,base:22.68,obstacles:[
    fixture(47.88,49.26,1.14,2.01),fixture(47.88,49.26,2.59,3.46),fixture(46.12,49.35,6.13,7.52)]},
]
// At the Jegiro corner the single-storey shops have a shallower plan.
export const corner136=[
  {name:'대풍전기자동차 EV',left:49.58,right:55.82,door:53.16,base:22.78,obstacles:[
    fixture(49.81,51.84,1.01,3.72),fixture(54.26,55.56,.87,3.85),fixture(49.88,55.52,5.14,5.55)]},
  {name:'Hockey Repair #',left:55.82,right:60.35,door:59.37,base:22.89,obstacles:[
    fixture(56.12,58.22,.97,1.93),fixture(56.12,58.22,2.98,3.94),fixture(56.12,60.08,5.14,5.55)]},
]
function outline(a:number,b:number,start:number,end:number){
  return [[...row138Point(a,start),...row138Point(b,start),...row138Point(b,end),...row138Point(a,end)]]
}
export const row138Buildings=row138Units.map<Building>(s=>[4.73,1,0,0,s.name,outline(s.left,s.right,0,8)])
row138Buildings.push([11.52,3,0,0,'안암로 136-1 계단',outline(35.72,37.84,0,8)])
for(const s of offices136)row138Buildings.push([11.52,3,0,0,s.name,outline(s.left,s.right,0,8)])
for(const s of corner136)row138Buildings.push([4.38,1,0,0,s.name,outline(s.left,s.right,0,5.8)])
export const tileHouse='안암로 138 골목 기와집'
row138Buildings.push([3.45,1,0,0,tileHouse,outline(6.6,16.1,8.36,15.22)])
export function old138Roof([height,,,,name,[ring]]:Building){
  return !name && height===10.2 && (ring.join(',')==='-156.4,286.6,-151.5,282,-155,278.4,-159.9,283' || ring.join(',')==='-127,269.3,-123.6,259.2,-133.8,255.8,-137.2,265.9')
}
export function row138Shop(name:string):ShopFront|undefined{
  const s=row138Units.find(unit=>unit.name===name) ?? offices136.find(unit=>unit.name===name)
  const unit=s ?? corner136.find(unit=>unit.name===name)
  if(!unit)return
  return {...row138Frame,name,base:unit.base,plan:{left:unit.left+.11,right:unit.right-.11,depth:s?7.82:5.64,doorLeft:unit.door-.62,
    doorRight:unit.door+.62,floor:0,soffit:2.42,obstacles:unit.obstacles}}
}
export const row138Y=(u:number,d:number)=>21.98+(u-17.61)*.024-.073*d-.062*Math.max(0,10-u)-.01*Math.max(0,u-49.58)
export function row138Paving(x:number,z:number){
  if(x< -175 || x> -129 || z<243 || z>297)return
  const dx=x-row138Frame.x,dz=z-row138Frame.z
  const u=dx*ax+dz*az,d=dx*az-dz*ax
  if(u>=.08 && u<61.64 && d>=-5.78 && d<=0)return row138Y(u,d)
}
export const row138Posts=[
  {u:52.12,d:-5.06,r:.115},{u:59.74,d:-4.94,r:.207},{u:60.24,d:-4.99,r:.075},
  {u:54.36,d:-3.52,r:.12},{u:54.36,d:-4.46,r:.12},
  {u:55.83,d:-.27,r:.162},{u:54.36,d:-3.99,r:.12},
  {u:38.66,d:-5.11,r:.207},{u:42.89,d:-.36,r:.41},{u:49.02,d:-.34,r:.41},
  {u:5.39,d:-5.08,r:.207},{u:6.19,d:-4.97,r:.092},
  {u:25.66,d:-5.08,r:.115},{u:32.14,d:-5.17,r:.145},
  {u:32.37,d:-.33,r:.47},{u:16.08,d:-.34,r:.39},{u:19.41,d:-.33,r:.42},
].map(p=>({...p,point:row138Point(p.u,p.d)}))
