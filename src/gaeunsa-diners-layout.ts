import type {Building} from './geo'
import type {ShopFront} from './naks-shop-layout'

// Local u increases southward toward the Coffee Bean service lane.
export const dinersFrame={x:-544.2,z:294,ax:.0514,az:Math.sqrt(1-.0514**2),width:1}
export function dinerPoint(u:number,d=0):[number,number]{
  const {x,z,ax,az}=dinersFrame
  return [x+ax*u+az*d,z+az*u-ax*d]
}
function room(name:string,start:number,end:number,door:number):ShopFront{
  return {...dinersFrame,name,base:30.2,plan:{
    left:start+.15,right:end-.15,doorLeft:door-.82,doorRight:door+.82,
    floor:0,soffit:2.54,depth:10.8,
    obstacles:[{left:start+.16,right:end-.16,near:7.55,far:10.74},
      ...[start+.38,end-1.64].flatMap(left=>[.45,2.78,5.11].map(near=>({left,right:left+1.26,near,far:near+1.82})))],
  }}
}
export const kimbap=room('고른햇살',0,11.8,7.48)
export const noodles=room('세아중식당 간짜장전문점',15.1,24.8,19.34)
function shell(name:string,start:number,end:number,height:number,count:number):Building{
  return [height,count,0,0,name,[[...dinerPoint(start),...dinerPoint(end),...dinerPoint(end,11),...dinerPoint(start,11)]]]
}
export const dinersBuildings=[
  shell(kimbap.name,0,11.8,10.61,3),
  shell('세아중식당 별관',12.1,15.1,3.74,1),
  shell(noodles.name,15.1,24.8,14.54,4),
  shell('팁씨 TIPSY 입구',24.8,28.4,14.54,4),
]
export function dinersReplace([height,,,,name,[ring]]:Building){
  return !name&&height===4&&ring.length===8&&ring[0]===-541.2&&ring[1]===312.4
}
