import type {Building} from './geo'
import type {ShopFront} from './naks-shop-layout'

export const samsungFrame={x:-542.48,z:704.5,ax:0,az:-1,width:1}
export const samsungPoint=(u:number,d:number):[number,number]=>[samsungFrame.x-d,samsungFrame.z-u]
// This north face runs west. The origin is the north end of the chamfer.
export const alley60={x:samsungFrame.x-2.4,z:683.3,ax:-1,az:0,width:1}
const c=Math.SQRT1_2
export const cut60={x:samsungFrame.x,z:685.7,ax:-c,az:-c,width:1}
export const streetY=23.96, chickenY=25.04, pubY=28.46, singerY=20.5
export const descent={start:.68,count:19,run:.268,base:23.82}
export const rearDescent={start:.41,count:21,run:.271,base:24.31}
export const ascent={start:.14,count:6,run:.28,base:streetY}
export const pubAscent={start:3.79,count:19,run:.263,base:chickenY}
type Flight=typeof descent
export const stairHeight=(s:Flight,target:number,d:number)=>s.base+(target-s.base)*Math.max(0,Math.min(s.count,Math.floor((d-s.start)/s.run)+1))/s.count
export const wingTables=[1.26,3.49,5.89,13.99,16.35,18.47].flatMap(u=>[4.83,7.32].map(d=>({u,d})))
export const pubTables=[1.5,4.37,7.14,14.29,16.83].flatMap(u=>[1.59,5.34].map(d=>({u,d})))
export const booths=[2.12,5.52,14.36,17.77]
export const samsung:ShopFront={...samsungFrame,name:'고려대로24길 60 · 삼성통닭',base:streetY,
  plan:{left:0,right:21.2,depth:13.5,doorLeft:10.27,doorRight:12.34,floor:0,soffit:7.55,
    basement:{bottom:singerY-streetY,floorAt:(_,d)=>stairHeight(descent,singerY,d)-streetY},obstacles:[]}}
export const samsungBlock:Building=[15.81,4,0,0,samsung.name,
  [[...samsungPoint(0,0),...samsungPoint(18.8,0),...samsungPoint(21.2,2.4),...samsungPoint(21.2,13.5),...samsungPoint(0,13.5)]]]
export function samsungLevel(x:number,z:number,previous:number){
  const d=samsung.x-x,u=samsung.z-z
  if(d<0||d>13.5||u<0||u>21.2||u-d>18.8)return
  if(d>=11.54 && u>14.72 && previous<chickenY-.42)return stairHeight(rearDescent,singerY,21.2-u)
  if(previous<streetY-.56 || (u>=7.1 && u<=10.1 && d<6.03 && previous<chickenY-.52))
    return u>=7.1 && u<=10.1?stairHeight(descent,singerY,d):singerY
  if(u>10.1 && u<12.52 && d<8.99 && previous<pubY+.34){
    return d<pubAscent.start?stairHeight(ascent,chickenY,d):stairHeight(pubAscent,pubY,d)
  }
  return previous>pubY-.55?pubY:chickenY
}
export function samsungPassage(x:number,z:number,y:number,r:number,h:number){
  const d=samsung.x-x,u=samsung.z-z
  if(u<.15+r||d>13.33-r||u-d>18.63-r*1.42)return false
  const nearRear=d>11.54 && u>14.72
  const shaft=u>=7.1 && u<=10.1 && d<6.03
  if(y<streetY-.56 || (y<chickenY-.47 && (nearRear||shaft))){
    if(nearRear){
      if(d<11.66+r||Math.abs(y-stairHeight(rearDescent,singerY,21.2-u))>.51)return false
      if(u>21-r && (d<11.76+r||d>13.16-r))return false
      return true
    }
    if(u>21.02-r || (u>14.72-r && d>11.43-r && d<11.66+r))return false
    if(shaft){
      if(d<.15+r && (u<8.14+r||u>9.88-r))return false
      return u>7.22+r && u<9.98-r && Math.abs(y-stairHeight(descent,singerY,d))<.52
    }
    if(d<.22+r || (d<6+r && u>7-r && u<10.2+r && (u<7.22+r||u>9.98-r)))return false
    return !booths.some(a=>Math.abs(u-a)<1.51+r && (d<1.26+r || (d<5.6+r && Math.abs(u-a)>1.37-r)))
  }
  if(u>21.02-r)return false
  if(u>10.1 && u<12.52 && d<8.99){
    if(Math.abs(y-(samsungLevel(x,z,y)??streetY))>.5 || h+y>pubY+2.69)return false
    if(d<.18+r && (u<10.27+r||u>12.34-r))return false
    return u>10.21+r && (u<12.41-r || (d>1.83+r && d<3.74-r))
  }
  if(d<.2+r||u>21-r)return false
  if(y>pubY-.55){
    if(d<8.91+r && u>10-r && u<12.62+r && (u<10.21+r||u>12.41-r))return false
    return !pubTables.some(t=>Math.abs(t.u-u)<.84+r && Math.abs(t.d-d)<.68+r)
  }
  if(Math.abs(y-chickenY)>.49 || y+h>pubY-.18)return false
  if(d<9+r && u>10-r && u<12.62+r && !(u>=12.51 && d>1.83+r && d<3.74-r))return false
  if((u>7-r && u<10.22+r && d<3.09+r) || (u>18.04-r && d>11.47-r))return false
  return !wingTables.some(t=>Math.abs(t.u-u)<.71+r && Math.abs(t.d-d)<.68+r)
}

export const junctionPosts=[[-540.97,688.36],[-529.42,687.92],[-541.32,686.03]] as const
export const junctionPostBlocks=(x:number,z:number,r:number)=>z>685-r && z<689+r &&
  junctionPosts.some(([a,b])=>Math.hypot(x-a,z-b)<.137+r)
