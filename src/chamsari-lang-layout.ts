import type {Building} from './geo'
import type {ShopFront} from './naks-shop-layout'

// u runs south along Chamsari and d runs east along the side street.
export const langFrame={x:-529.6,z:654.4,ax:0,az:1,width:1}
export const langPoint=(u:number,d:number):[number,number]=>[langFrame.x+d,langFrame.z+u]
export const langSide={x:langFrame.x,z:672.6,ax:1,az:0,width:1}
const c=Math.SQRT1_2
export const langCorner={x:langFrame.x,z:669.5,ax:c,az:c,width:1}
export const langDoor=(a:number,b:number)=>langPoint(15.1+(a-b)*c,(a+b)*c)
export const langBase=25.12,langSecond=29.08,langThird=32.96
export const langShop:ShopFront={...langFrame,name:'고려대로24길 55 · 랭스터디카페',base:langBase,
  plan:{left:0,right:18.2,doorLeft:8.72,doorRight:10.22,depth:20.8,soffit:10.64,floor:0,obstacles:[]}}
// Southeast chamfer faces the medallion. The main stair is on the southwest corner.
export const burgerCut=2.9,burgerStart=20.8-burgerCut,burgerEnd=18.2-burgerCut
export const burgerWidth=burgerCut/c,burgerEntry=2.597
export const burgerPoint=(a:number,b:number)=>langPoint(18.2-(a+b)*c,burgerStart+(a-b)*c)
export const burgerCones=[burgerPoint(1.024,-1.058),langPoint(14.072,21.823),langPoint(19.062,16.319)]
export const burgerFurniture=[[10.728,11.627,16.914,20.594],[11.621,13.748,16.923,17.496],
  [12.017,14.013,19.876,20.594],[14.438,15.257,17.055,17.751]]
export const langOutline=[[0,0],[15.1,0],[18.2,3.1],[18.2,burgerStart],[burgerEnd,20.8],[0,20.8]]
export const langBlock:Building=[14.88,4,0,0,langShop.name,[langOutline.flatMap(([u,d])=>langPoint(u,d))]]
type Bay={left:number,right:number,door:number,depth:number,racks:number[][]}
export const langBays:Bay[]=[
  {left:0,right:5.57,door:3.67,depth:7.54,racks:[[.34,1.05,1.1,6.87],[1.8,2.78,3.13,4.67],[4.56,5.26,2.18,6.93]]},
  {left:5.57,right:11.48,door:9.47,depth:3.63,racks:[[5.81,8.25,.45,1.31],[5.79,8.64,2.31,3.45],[10.52,11.28,1.54,3.45]]},
  {left:11.48,right:15.1,door:12.76,depth:3.63,racks:[[11.59,12.01,1.18,3.32],[13.88,14.93,.47,2.55],[12.42,14.96,2.79,3.45]]},
]
export const salmonTables=[8.59,11.14,14.617].flatMap(d=>[12.44,15.31].map(u=>({u,d})))
export const langDesks=[6.64,9.13,11.62,14.11,16.6].flatMap(u=>[9.29,12.43,15.57,18.71].filter(d=>u+d<35).map(d=>({u,d})))
export const flightStart=14.78,langRun=.269,langSteps=22,flightEnd=flightStart-langRun*langSteps
export function langStep(u:number,second:boolean){
  const travel=second?u-flightEnd:flightStart-u
  const index=Math.max(0,Math.min(langSteps,Math.floor(travel/langRun)+1))
  return second?langSecond+(langThird-langSecond)*index/langSteps:langBase+(langSecond-langBase)*index/langSteps
}
export function langLevel(x:number,z:number,previous:number){
  const u=z-langFrame.z,d=x-langFrame.x
  const offset=(18.2+burgerStart-u-d)*c
  if(offset<0){
    const a=(18.2-u+d-burgerStart)*c
    if(offset>-.597&&a>.11&&a<burgerWidth-.11)return langBase-.112
    return
  }
  if(u<0||u>18.2||d<0||d>20.8||u-d>15.1)return
  if(previous>langThird-.49 && !(u>=flightEnd && u<15.06 && d>=5.48 && d<=7.34))return langThird
  if(u>5.57 && d>=3.63 && d<=7.34){
    if(d<5.48 && (previous<langSecond+.46 || u<flightEnd))return langStep(u,false)
    if(d>=5.48 && u>flightEnd && previous>langSecond-.46)return langStep(u,true)
  }
  if(previous>langSecond-.46)return langSecond
  return langBase
}
export function langAllows(x:number,z:number,y:number,r:number,h:number){
  const u=z-langFrame.z,d=x-langFrame.x
  if(u<.13+r||d>20.63-r)return false
  const diag=(18.2+burgerStart-u-d)*c
  if(y<langSecond-.49&&d>16.8){
    const a=(18.2-u+d-burgerStart)*c
    if(u<10.694+r||u>18.052-r||d<16.902+r||y+h>langBase+2.321)return false
    if(diag<.164+r&&Math.abs(a-burgerEntry)+r>.689)return false
    return !burgerFurniture.some(([l,f,n,b])=>u>l-r&&u<f+r&&d>n-r&&d<b+r)
  }
  if(diag<.163+r)return false
  const edge=(15.1+d-u)*c
  if(d<3.63 && u<15.1 && y<langSecond-.49){
    const bay=langBays.find(b=>u>=b.left && u<b.right)
    if(!bay||u<bay.left+.07+r||u>bay.right-.07-r||d>bay.depth-.1-r)return false
    if(d<.19+r && Math.abs(u-bay.door)+r>.75)return false
    return !bay.racks.some(([a,b,n,f])=>u>a-r && u<b+r && d>n-r && d<f+r)
  }
  if(y<langSecond-.49 && u<5.57){
    return d<7.42-r && u<5.46-r && !langBays[0].racks.some(([a,b,n,f])=>u>a-r && u<b+r && d>n-r && d<f+r)
  }
  if(y<langSecond-.49 && u>15.1 && d<3.63){
    const a=(u-15.1+d)*c
    return u>15.18+r && u<18.05-r && d>.11+r && (edge>.19+r||Math.abs(a-2.28)+r<1.12)
  }
  if(y<langSecond-.49 && d>7.34){
    if(u<10.69+r || d<7.5+r||d>15.48-r || (u>18-r && Math.abs(d-13.55)+r>.75))return false
    return !salmonTables.some(t=>Math.abs(t.u-u)<.72+r && Math.abs(t.d-d)<.76+r)
  }
  if(u>18.04-r||d<.15+r||edge<.15+r||y+h>langThird+2.99)return false
  if(y>langThird-.48 && !(d>=5.48 && d<=7.34 && u>=flightEnd && u<15.06)){
    if(u<5.69+r)return false
    if(d>5.38-r && d<7.44+r && u>flightEnd-.1-r && u<flightStart+r && (d<5.58+r||d>7.24-r))return false
  }else if(d>=3.63 && d<=7.34 && u>=flightEnd){
    const second=d>=5.48
    if(second && y<langSecond-.48)return false
    if(!second && u>15.1 && y>langSecond-.51)return true
    if(Math.abs(y-langStep(u,second))>.47)return false
    if(second && u>flightStart && y>langThird-.48)return true
    if(Math.abs(d-5.48)<.1+r)return false
    if(second)return d<7.24-r
    return d>3.72+r || (u>15.19+r && u<18.05-r)
  }else if(y<langSecond-.49)return false
  else if(u>flightEnd-r && u<15.09+r && d>3.53-r && d<7.44+r){
    if(u>=flightEnd || d<3.72+r || d>7.24-r || Math.abs(d-5.48)<.1+r)return false
  }
  return !langDesks.some(t=>Math.abs(t.u-u)<.84+r && Math.abs(t.d-d)<.83+r)
}

export const langBoard=langPoint(13.98,-1.8)
export function langBoardHits(x:number,z:number,r:number){
  if(x> -515-r&&x< -506+r&&z>667-r&&z<675+r&&burgerCones.some(([a,b])=>Math.hypot(x-a,z-b)<.221+r))return true
  return Math.abs(x-langBoard[0])<.33+r && Math.abs(z-langBoard[1])<.38+r
}
