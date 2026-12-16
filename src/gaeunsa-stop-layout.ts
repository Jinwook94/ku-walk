import type {Building} from './geo'
import type {ShopFront} from './naks-shop-layout'

export const gaeunsaCenter = [-553.1,261.9] as const
export function stopHumpRise(x:number,z:number){
  if(z<273||z>277||x< -557||x> -548)return 0
  const dx=x-gaeunsaCenter[0],dz=z-gaeunsaCenter[1],det=.998**2+.054**2
  const u=(.998*dx-.054*dz)/det,v=(.054*dx+.998*dz)/det
  if(Math.abs(u)>=3.55||v<=11.4||v>=13.9)return 0
  return .09*Math.sin(Math.PI*(v-11.4)/2.5)**2*Math.min(1,(3.55-Math.abs(u))/.25)
}
export const stopFloor=30.22,cafeRise=3.68
export function frontage(x:number,z:number,side:number,slope=.0514){
  const ax=side*slope,az=side*Math.sqrt(1-slope**2)
  const point=(u:number,d=0):[number,number]=>[x+ax*u+az*d,z+az*u-ax*d]
  function view(u:number,d:number,target:number,depth=0):[number,number,number]{
    const [x,z]=point(u,d),[tx,tz]=point(target,depth)
    return [x,z,Math.atan2(tx-x,tz-z)]
  }
  return {x,z,ax,az,width:1,point,view}
}
export const fishRow=frontage(-559.53,277.86,-1)
export const coffeeRow=frontage(-545.89,265.66,1)
type Frame=typeof fishRow
function room(row:Frame,name:string,left:number,right:number,depth:number,door:number,gap:number,items:number[][]):ShopFront{
  const {x,z,ax,az,width}=row
  return {x,z,ax,az,width,base:stopFloor,name,plan:{
    left:left+.084,right:right-.084,doorLeft:door-gap/2,doorRight:door+gap/2,
    depth:depth-.11,floor:0,soffit:2.69,obstacles:items.map(([left,right,near,far])=>({left,right,near,far})),
  }}
}
export const keys=room(fishRow,'개운사길 열쇠·도장',0,1.92,4.62,.96,1.11,[[.1,1.82,2.87,4.51],[1.52,1.83,.58,2.72]])
export const captain=room(fishRow,'개운사길 19 캡틴어',1.92,11.56,12.3,5.95,1.61,[])
export const compose=room(coffeeRow,'컴포즈커피 고대안암역점',0,4.82,10.58,3.51,1.29,[
  [.16,2.52,.16,1.39],[.14,1.05,2.46,8.16],[3.72,4.67,3.43,4.69],[3.72,4.67,5.97,7.23],[.17,4.68,8.44,10.43]])
export const hansot=room(coffeeRow,'한솥도시락 고대원룸촌점',4.82,9.32,10.58,7.26,1.4,[
  [5,6.03,.14,1.22],[5,6.29,2.62,3.92],[5,6.29,5.02,6.32],[8.47,9.17,1.77,6.5],[5,9.18,7.32,10.43]])
export const junctionShops=[keys,captain,compose,hansot]
function shell(row:Frame,name:string,l:number,r:number,d:number,h:number,n:number,near=0):Building{
  const p=row.point
  return [h,n,0,0,name,[[...p(l,near),...p(r,near),...p(r,d),...p(l,d)]]]
}
export const stopBuildings=[
  shell(fishRow,keys.name,0,1.92,4.62,3.4,1),
  shell(fishRow,captain.name,1.92,11.56,12.3,23.42,7),
  shell(coffeeRow,compose.name,0,4.82,10.58,13.97,4),
  shell(coffeeRow,hansot.name,4.82,9.32,10.58,13.97,4),
  shell(coffeeRow,'개운사길 주차장 관리실',9.32,10.43,3.65,2.39,1),
  shell(coffeeRow,'청평빌딩 뒤 주차장',9.32,13.23,11.52,5.95,2,9.77),
]
const [x,z]=coffeeRow.point(12.05,4.24)
export const serviceTruck={x,z,model:'porter',angle:Math.atan2(coffeeRow.az,-coffeeRow.ax),paint:'#f1ece4'} as const
export const seatRows=[5.36,10.24].flatMap(u=>[2.23,5.17,8.11].map(d=>({u,d})))
export const kioskPosts=[.64,2.88,5.19,8.96]
export function stopLocal(frame:Frame,x:number,z:number){
  const px=x-frame.x,pz=z-frame.z
  return [px*frame.ax+pz*frame.az,px*frame.az-pz*frame.ax]
}
export function stopBlocks(x:number,z:number,r:number){
  if(x< -564-r||x> -530+r||z<264-r||z>279+r)return false
  const [u,d]=stopLocal(coffeeRow,x,z)
  if(Math.abs(u-12.05)<.87+r&&Math.abs(d-4.24)<2.553+r)return true
  if(kioskPosts.some(p=>Math.hypot(u-p,d+2.91)<.071+r))return true
  if(u+r>5.67&&u-r<8.22&&d+r> -3.19&&d-r< -2.59)return true
  const [a,b]=stopLocal(fishRow,x,z)
  return b+r> -1.07&&b-r<0&&(a+r>7.3&&a-r<11.4||a+r>1.99&&a-r<2.59)
}
export function captainLevel(x:number,z:number,previous:number){
  const [u,d]=stopLocal(fishRow,x,z)
  if(u<1.92||u>11.56||d<0||d>12.3)return
  if(u<4.06)return stopFloor+Math.min(20,Math.max(0,1+Math.floor((d-2.1)/.319)))*cafeRise/20
  return stopFloor+(previous>stopFloor+cafeRise/2?cafeRise:0)
}
export function captainAccess(x:number,z:number,y:number,r:number,head:number){
  const [u,d]=stopLocal(fishRow,x,z),upper=y>stopFloor+cafeRise/2
  if(y<stopFloor-.47||y>stopFloor+cafeRise+.18||head>3.11||u-r<2.05||u+r>11.41||d+r>12.14)return false
  if(d-r<.16)return !upper&&(Math.abs(u-3.07)+r<.807||Math.abs(u-5.95)+r<.805)
  if(Math.abs(u-4.07)<.088+r&&(!upper||d-r<9.47||d+r>11.76))return false
  if(u<4.06)return true
  if(u+r>7&&d+r>9.95)return false
  return !seatRows.some(p=>Math.abs(u-p.u)<.803+r&&Math.abs(d-p.d)<1.088+r)
}
