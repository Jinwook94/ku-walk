import type {Building} from './geo'
import type {ShopFront} from './naks-shop-layout'

export const westFrame={x:-557.12,z:314.67,ax:-.0514,az:-Math.sqrt(1-.0514**2),width:1}
export function westPoint(u:number,d=0):[number,number]{
  const {ax,az,x,z}=westFrame
  return [x+u*ax+d*az,z+u*az-d*ax]
}
function local(x:number,z:number){
  const {ax,az}=westFrame,dx=x-westFrame.x,dz=z-westFrame.z
  return [dx*ax+dz*az,dx*az-dz*ax]
}
export function westView(u:number,d:number,to:number,depth=0):[number,number,number]{
  const [x,z]=westPoint(u,d),[tx,tz]=westPoint(to,depth)
  return [x,z,Math.atan2(tx-x,tz-z)]
}
export const haEunBase=30.19,storey=3.56
export const flight={left:9,right:10.73,near:3.12,far:9.32,steps:20}
export const tables=[1.7,6.99].flatMap(u=>[1.89,4.65,7.41].map(d=>({u,d})))
export const counters=[{left:.2,right:6.35,near:9.81,far:12.65}]
export const textileCars=[-15.48,-8.69,-5.87]
export const textileFleet=textileCars.map((u,i)=>{
  const [x,z]=westPoint(u,2.66)
  return {x,z,angle:Math.atan2(-westFrame.az,westFrame.ax),
    model:(['avante','tucson','sportage'] as const)[i],paint:i?'#eaeaea':'#353338'}
})
export const textileParking:ShopFront={...westFrame,name:'영보직물 주차장',base:30.14,plan:{
  floor:0,soffit:2.96,left:-16.97,right:-4.59,depth:10.64,doorLeft:-16.97,doorRight:-4.59,
  obstacles:textileCars.map(u=>({left:u-1,right:u+1,near:.31,far:4.93})),
}}
export const haEun:ShopFront={...westFrame,name:'개운사길 11 평창식당',base:haEunBase,plan:{
  floor:0,soffit:3.36,left:.16,right:17.44,depth:12.64,doorLeft:3.49,doorRight:5.29,obstacles:[],
}}
function shell(name:string,l:number,r:number,depth:number,height:number,count:number):Building{
  return [height,count,0,0,name,[[...westPoint(l),...westPoint(r),...westPoint(r,depth),...westPoint(l,depth)]]]
}
export const westBuildings=[
  shell(haEun.name,0,17.6,12.8,18.42,5),
  shell(textileParking.name,-17.35,-4.21,13.4,14.82,4),
]
export function westReplaced([h,,,,name,[r]]:Building){
  return !name&&h===10.2&&r.length===8&&r[0]===-566&&r[1]===309.7
}
export function flightY(d:number){
  return storey*Math.max(0,Math.min(flight.steps,Math.floor((d-flight.near)*flight.steps/(flight.far-flight.near))+1))/flight.steps
}
export function haEunFloor(x:number,z:number,previous:number){
  const [u,d]=local(x,z)
  if(u<0||u>17.6||d<0||d>12.8)return
  // Flights stack in the same shaft. Select the run underfoot from the previous tread.
  const offset=u>=flight.left && u<=flight.right && d>=flight.near && d<=flight.far?flightY(d):0
  const n=Math.round((previous-haEunBase-offset)/storey)
  return haEunBase+Math.max(0,Math.min(offset?2:3,n))*storey+offset
}
export function haEunPassage(x:number,z:number,ground:number,r:number,head:number){
  const [u,d]=local(x,z),level=(ground-haEunBase)/storey
  if(level<-.1||level>3.1||head>3.13||u-r<.16||u+r>17.44||d+r>12.64)return false
  const crosses=(a:number,b:number)=>u+r>a&&u-r<b
  if(d-r<.12){
    if(level>.1)return false
    return u-r>3.49&&u+r<5.29||u-r>9.23&&u+r<11.25||u-r>12.96&&u+r<17.27
  }
  if(u>=12.51)return level<.1&&u-r>12.63
  if(u+r>=12.41)return false
  // The front shop has its own street door. Other floors open from the rear landing.
  if(crosses(8.72,8.94)&&(level<.1||d-r<9.75||d+r>11.82))return false
  if(u<8.72){
    if(tables.some(t=>Math.abs(u-t.u)<1.04+r&&Math.abs(d-t.d)<1.11+r))return false
    if(counters.some(c=>crosses(c.left,c.right)&&d+r>c.near))return false
  }
  if(d+r>3&&d-r<9.44&&crosses(10.73,10.87))return false
  if(level>2.99&&d>=3.12&&d<8.9&&crosses(9,10.73))return false
  return true
}
