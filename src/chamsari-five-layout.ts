import type {Building} from './geo'
import type {ShopFront} from './naks-shop-layout'

// The west elevation runs south (+u) along Chamsari. The south elevation
// runs east (+d) along Anam-ro. Dimensions inferred from the two street views.
export const fiveFrame={x:-528.7,z:713.7,ax:0,az:1,width:1}
export const fivePoint=(u:number,d:number):[number,number]=>[fiveFrame.x+d,fiveFrame.z+u]
export const southFrame={x:fiveFrame.x,z:731.2,ax:1,az:0,width:1}
type Bay={left:number,right:number,depth:number,door:number,base:number,south:boolean,
  fixtures:readonly (readonly [number,number,number,number])[]}

export const mobile:Bay={left:0,right:7.08,depth:8.82,door:4.55,base:23.04,south:false,
  fixtures:[[.41,2.83,.28,.8],[.34,1,1.63,7.05],[2.35,3.44,3,5.13],[5.51,6.71,2,6.12],[1.38,6.47,7.43,8.34]]}
export const uplus:Bay={left:11.9,right:17.5,depth:5.62,door:15.77,base:22.54,south:false,
  fixtures:[[12.24,12.87,1.14,4.98],[13.28,14.5,1.93,2.78],[14.02,16.81,4.28,5.26]]}
export const glassView:Bay={left:5.62,right:12.28,depth:6.97,door:8.32,base:22.6,south:true,
  fixtures:[[6,6.62,.89,6.44],[9.48,11.81,.2,1.02],[9.34,10.36,2.28,4.38],[11.15,11.92,1.78,6.5],[7,10.75,5.59,6.53]]}
export const snack:Bay={left:12.28,right:18.6,depth:6.97,door:17.22,base:22.63,south:true,
  fixtures:[[12.67,15.98,.37,1.34],[12.72,13.7,2.15,5.8],[14.67,15.87,2.46,3.63],[14.67,15.87,4.48,5.65]]}
export const bays=[mobile,uplus,glassView,snack]
export const stair={left:7.08,right:9.76,start:1.22,count:20,run:.261,rise:.186,base:22.84}
export const diningLevel=stair.base+stair.count*stair.rise
export const stepLevel=(d:number)=>stair.base+stair.rise*Math.max(0,Math.min(stair.count,Math.floor((d-stair.start)/stair.run)+1))
export const diningSeats=[1.47,3.6,5.66,11.24,13.51,15.85].flatMap(u=>[1.35,4.87].map(d=>({u,d})))
export const fiveShop:ShopFront={...fiveFrame,name:'안암오거리 · 병천토종순대와 글라스뷰',base:stair.base,
  plan:{left:0,right:17.5,depth:18.6,doorLeft:7.28,doorRight:9.48,floor:0,soffit:6.88,obstacles:[]}}
export const printShop:ShopFront={...fiveFrame,name:'밤새출력',base:23.34,
  plan:{left:-5.32,right:-.12,depth:7.64,doorLeft:-1.82,doorRight:-.39,floor:0,soffit:2.68,
    obstacles:[{left:-5.21,right:-3.77,near:.59,far:5.83},{left:-3.4,right:-.47,near:6.15,far:7.38}]}}
function block(name:string,a:number,b:number,depth:number,h:number,n:number):Building{
  return [h,n,0,0,name,[[...fivePoint(a,0),...fivePoint(b,0),...fivePoint(b,depth),...fivePoint(a,depth)]]]
}
export const fiveBlocks=[block(fiveShop.name,0,17.5,18.6,14.87,4),block(printShop.name,-5.45,0,7.8,4.36,1)]
function locate(u:number,d:number){
  return bays.find(b=>b.south ? u>=17.5-b.depth && d>=b.left && d<=b.right : u>=b.left && u<=b.right && d<=b.depth)
}
export function fiveLevel(x:number,z:number,previous:number){
  const u=z-fiveFrame.z,d=x-fiveFrame.x
  if(u<0||u>17.5||d<0||d>18.6)return
  if(u>=stair.left && u<=stair.right && d<=8.8)return stepLevel(d)
  if(previous>diningLevel-.56 && d<=8.8)return diningLevel
  return locate(u,d)?.base
}
export function fivePassage(x:number,z:number,y:number,r:number,head:number){
  const u=z-fiveFrame.z,d=x-fiveFrame.x
  if(u>=stair.left && u<=stair.right && d<=8.8){
    if(Math.abs(y-stepLevel(d))>.57 || d+r>8.65 || y+head>diningLevel+2.91)return false
    if(d<.19+r)return u>7.29+r && u<9.47-r
    return d>6.57+r || (u>stair.left+.1+r && u<stair.right-.1-r)
  }
  if(y>diningLevel-.56){
    if(u<.18+r||u>17.32-r||d<.21+r||d>8.65-r||y+head>diningLevel+2.91)return false
    if(d<6.57+r && u>stair.left-.1-r && u<stair.right+.1+r)return false
    return !diningSeats.some(t=>Math.abs(t.u-u)<.75+r && Math.abs(t.d-d)<.55+r)
  }
  const bay=locate(u,d)
  if(!bay || Math.abs(y-bay.base)>.62 || y+head>diningLevel-.2)return false
  const a=bay.south?d:u,b=bay.south?17.5-u:d
  if(a<bay.left+.12+r||a>bay.right-.12-r||b>bay.depth-.14-r)return false
  if(b<r+.18 && Math.abs(a-bay.door)+r>.75)return false
  return !bay.fixtures.some(([l,h,n,f])=>a>l-r && a<h+r && b>n-r && b<f+r)
}
