import type {Building} from './geo'
import type {ShopFront} from './naks-shop-layout'

export const center:ShopFront={x:-555.9,z:730.1,ax:1,az:0,width:1,name:'안암로 75 · 청소년그루터기재단',base:22.35,
  plan:{left:2.21,right:11.99,depth:5.95,doorLeft:6.19,doorRight:8.01,soffit:3.96,floor:0,
    obstacles:[{left:3.22,right:5.23,near:3.84,far:4.91},{left:10.88,right:11.73,near:1.52,far:4.56}]}}
export const centerPoint=(u:number,d:number):[number,number]=>[center.x+u,center.z-d]
export const centerSide={x:center.x+14.2,z:center.z,ax:0,az:-1,width:1}
function rect(name:string,a:number,b:number,n:number,f:number,height:number,floors:number):Building{
  return [height,floors,0,0,name,[[...centerPoint(a,n),...centerPoint(b,n),...centerPoint(b,f),...centerPoint(a,f)]]]
}
export const centerBlocks=[
  rect(center.name,0,14.2,0,15.84,13.7,3),
  rect('그루터기다문화센터 별관',3.75,14.19,15.84,20.38,5.62,1),
  rect('그루터기다문화센터 동쪽 화단',14.2,14.99,2.11,13.82,.91,1),
]

export const rampRun=3.62
export function centerRails(x:number,z:number,r:number){
  const offset=Math.abs(x-center.x-7.1),out=z-center.z
  return out>=-r && out<=r+rampRun && Math.abs(offset-1.29)<.032+r
}
export function centerRamp(x:number,z:number,height:(x:number,z:number)=>number){
  const out=z-center.z
  if(out<0||out>rampRun||Math.abs(x-center.x-7.1)>1.29)return
  return center.base+(height(...centerPoint(7.1,-rampRun))-center.base)*out/rampRun
}
