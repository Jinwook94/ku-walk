import type {Building} from './geo'
import type {ShopFront} from './naks-shop-layout'

function unit(name:string,x:number,z:number,side:number,base:number,span:number,depth:number,door:number,corner=0){
  const ax=.0514*side,az=Math.sqrt(1-ax*ax)*side
  const point=(u:number,d=0):[number,number]=>[x+u*ax+d*az,z+u*az-d*ax]
  const pharmacy=span<12
  const start=side<0?corner:0,end=side<0?span:span-corner
  const obstacles=[{left:start+.16,right:end-.16,near:depth-2.1,far:depth-.15}]
  for(const u of [start+.26,end-1.25]){
    if(pharmacy)obstacles.push({left:u,right:u+.93,near:.74,far:depth-3})
    else for(const d of [1,3.6,6.2])obstacles.push({left:u,right:u+.97,near:d,far:d+1.85})
  }
  const shop:ShopFront={x,z,ax,az,width:1,name,base,plan:{left:start+.12,right:end-.12,
    doorLeft:door-.87,doorRight:door+.87,depth:depth-.13,floor:0,soffit:2.79,obstacles}}
  // South-facing return at the junction. The clinic has a single diagonal bay.
  const arc=Array.from({length:corner===0?1:pharmacy?2:11},(_,i)=>{
    const a=i*Math.PI/(pharmacy?2:20)
    const u=corner*(1-Math.sin(a))
    return {u:side>0?span-u:u,d:corner*(1-Math.cos(a))}
  })
  const edge=side>0?[{u:0,d:0},...arc,{u:span,d:depth}]:
    [{u:0,d:depth},...arc.reverse(),{u:span,d:0}]
  const ring=edge.flatMap(p=>point(p.u,p.d))
  ring.push(...point(side>0?0:span,depth))
  const floors=pharmacy?4:6
  const building:Building=[4+(floors-1)*3.45,floors,0,0,name,[ring]]
  return {shop,point,base,span,depth,door,corner,edge,building,obstacles}
}

export const sehan=unit('KFC 고대안암점',-555.32,349.31,-1,30.08,15.6,15,4.4)
export const tiger=unit('커피빈 고대안암역점',-542.86,326.6,1,30.07,20,13.6,8.9,2.4)
export const daehak=unit('대학약국',-555.6,365.12,-1,29.48,9,10.8,5.3,2.2)
export const sowon=unit('소원약국',-540.75,351.88,1,28.87,9.4,10.4,5.2)
export const stationNorth=[sehan,tiger,daehak,sowon]
export type NorthUnit=typeof sehan
export function replacedNorthRoof([h,,,,name,[r]]:Building){
  return !name && h===10.2 && r.length===8 && (
    r[0]===-569.1 && r[1]===345.9 || r[0]===-563.3 && r[1]===364.1 || r[0]===-538.7 && r[1]===351.7)
}
export function northLanding(x:number,z:number){
  if(x < -557 || x > -536 || z<325 || z>366)return
  for(const {shop,door,base} of stationNorth){
    const u=(x-shop.x)*shop.ax+(z-shop.z)*shop.az
    const d=(x-shop.x)*shop.az-(z-shop.z)*shop.ax
    if(Math.abs(u-door)<1.52 && d<=0 && d> -1.8)return base-stepHeight(shop)*Math.floor(-d/.45)
  }
}

export function stepHeight(shop:ShopFront){
  return shop===tiger.shop ? .02 : shop===sehan.shop ? .075 : .09
}

export const sehanSigns=[.82,2.17]
export function sehanDisplayBlocks(x:number,z:number,r:number){
  const {shop}=sehan
  const u=(x-shop.x)*shop.ax+(z-shop.z)*shop.az
  const d=(x-shop.x)*shop.az-(z-shop.z)*shop.ax
  return Math.abs(d+.54)<r+.065 && sehanSigns.some(center=>Math.abs(u-center)<r+.52)
}
