import type {Building} from './geo'
import type {ShopFront} from './naks-shop-layout'

export const coffeeFrame={x:-527.5,z:684,ax:0,az:1,width:1}
export const coffeePoint=(u:number,d:number):[number,number]=>[coffeeFrame.x+d,coffeeFrame.z+u]
export const coffeeNorth={x:-510.4,z:684,ax:-1,az:0,width:1}
export const bevel=3.1
const c=Math.SQRT1_2
export const diagWidth=bevel/c
export const coffeeDiagonal={x:coffeeFrame.x+bevel,z:coffeeFrame.z,ax:-c,az:c,width:1}
export const espressoPoint=(u:number,d:number)=>coffeePoint((u+d)*c,bevel+(d-u)*c)
type Fixture=[number,number,number,number]
function room(left:number,right:number,doorLeft:number,doorRight:number,depth:number,fixtures:Fixture[],floor=0){
  return {left,right,doorLeft,doorRight,depth,floor,soffit:2.78,
    obstacles:fixtures.map(([left,right,near,far])=>({left,right,near,far}))}
}
export const espresso:ShopFront={...coffeeDiagonal,name:'바나프레소 고려대이공대점',base:24.49,
  plan:room(.12,diagWidth-.12,1.25,3.13,4.1,[[.18,.87,.36,2.65],[.26,4.06,3.14,3.98]])}
// Keep the dining room clear of the angled west wall of 비테라스.
export const kimchiEdge=3.28
export const kimchiPoint=(u:number,d:number):[number,number]=>[coffeeNorth.x-u,coffeeNorth.z+d]
export const kimchiFixtures=[
  {u:3.293,d:-.879,w:1.055,l:.643}, // storage cabinet
  {u:6.317,d:-.615,w:.412,l:.408}, // stacked stools
  {u:8.911,d:-.42,w:1.034,l:.634}, // covered bench
]
export const kimchi:ShopFront={...coffeeNorth,name:'끄트머리집 안암점',base:24.863,
  plan:{...room(kimchiEdge+.14,9.46,6.56,8.02,6.05,[[3.46,4.056,.61,5.86],[4.39,5.862,1.19,2.32],
    [4.39,5.862,3.75,4.91],[8.26,9.35,1.73,5.75]]),landing:{depth:1.14,steps:0,riser:0,tread:.28}}}
export const redCups:ShopFront={...coffeeFrame,name:'RedCups · 호랑이초밥',base:24.08,
  plan:room(6.17,11.64,10.04,11.46,6.04,[[6.28,9.73,.26,1.19],[6.38,7.31,1.88,5.68],[9.61,9.86,1.19,3.27],[7.98,9.11,3.78,4.96]])}
export const solid:ShopFront={...coffeeFrame,name:'SOLIDWORKS · 백억커피 안암점',base:23.77,
  plan:{...room(13.69,17.73,16.1,17.58,7.48,[[13.81,15.78,1.08,1.54],[13.81,14.52,2.37,6.94],[16.84,17.6,3.62,6.94]]),
    adjacent:room(17.99,21.59,18.19,19.49,7.48,[[19.72,21.56,.2,1.26],[20.79,21.48,1.97,6.93],[18.11,20.58,5.69,7.21]],-.17)}}
export const hair:ShopFront={...coffeeFrame,name:'EDIT HAIR LAB',base:23.53,
  plan:room(21.83,23.61,21.94,23.49,7.48,[])}
export const hairStairs={start:.93,run:.267,count:21,rise:.182}
export const salonY=hair.base+hairStairs.count*hairStairs.rise
export const salonChairs=[14.55,16.61,18.67,20.73]
export function salonLevel(x:number,z:number,previous:number){
  const d=x-coffeeFrame.x,u=z-coffeeFrame.z
  if(d<0||d>9.93||u<13.6||u>23.7)return
  if(u<21.72)return previous>salonY-.48?salonY:undefined
  const {start,run,count,rise}=hairStairs
  return hair.base+rise*Math.min(count,Math.max(0,Math.floor((d-start)/run)+1))
}
export function editHairPassage(x:number,z:number,y:number,r:number,h:number){
  const d=x-coffeeFrame.x,u=z-coffeeFrame.z
  if(y+h>salonY+2.68||d+r>9.71||u+r>23.58||u-r<13.76)return false
  if(u>21.72){
    if(d<.17+r && (u<21.94+r||u>23.49-r))return false
    if(d<6.65+r && u<21.82+r)return false
    return Math.abs(y-(salonLevel(x,z,y)??hair.base))<.52
  }
  return y>=salonY-.48 && d>.18+r && (d>6.65+r||u<21.62-r)
    && !salonChairs.some(a=>Math.abs(a-u)<.51+r && (d<2.01+r || Math.abs(d-4.4)<.57+r))
}
export const coffeeShops=[espresso,kimchi,redCups,solid,hair]
function block(shop:ShopFront,height:number,floors:number,points:[number,number][]):Building{
  return [height,floors,0,0,shop.name,[points.flatMap(([u,d])=>coffeePoint(u,d))]]
}
export const coffeeBlocks=[
  block(espresso,13.74,4,[[0,bevel],[bevel,0],[6.1,0],[6.1,7.5],[0,7.5]]),
  block(kimchi,3.77,1,[[0,7.5],[6.1,7.5],[6.1,17.1-kimchiEdge],[0,17.1-kimchiEdge]]),
  block(redCups,13.74,4,[[6.1,0],[11.7,0],[11.7,17.1],[6.1,17.1]]),
  block(solid,9.98,3,[[13.6,0],[21.72,0],[21.72,10],[13.6,10]]),
  block(hair,9.98,3,[[21.72,0],[23.7,0],[23.7,10],[21.72,10]]),
]
export function oldCoffee([,,,,name,[ring]]:Building){
  return !name && ((ring.length===8 && ring[0]===-527.4 && ring[1]===697.6) ||
    (ring.length===12 && ring[0]===-520.1 && ring[1]===683.5))
}

export const coffeeStreetPosts=[{u:13.07,d:-3.14,r:.14},{u:14.24,d:-3.14,r:.09}]
export function coffeeObstruction(x:number,z:number,r:number){
  if(z>682-r&&z<684+r&&x> -521-r&&x< -512+r){
    const u=coffeeNorth.x-x,d=z-coffeeNorth.z
    if(kimchiFixtures.some(f=>Math.abs(f.u-u)<f.w/2+r&&Math.abs(f.d-d)<f.l/2+r))return true
  }
  return z>696-r && z<700+r && coffeeStreetPosts.some(p=>Math.hypot(x-coffeeFrame.x-p.d,z-coffeeFrame.z-p.u)<p.r+r)
}
