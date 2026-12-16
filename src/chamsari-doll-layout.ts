import type {Building} from './geo'
import type {ShopFront} from './naks-shop-layout'

export const dollRow={x:-492.78,z:599.54,ax:-1,az:0,width:1}
export const dollPoint=(u:number,d:number):[number,number]=>[dollRow.x-u,dollRow.z+d]
export const dollFloor=(n:number)=>24.044+n*3.456
export const outline=[[0,3.1],[3.1,0],[8.66,0],[8.66,12.55],[0,12.55]]
export const start=1.88,run=.273,count=20,end=start+count*run
export function stair(d:number,back:boolean){
  const n=Math.min(count,Math.max(0,1+Math.floor((d-start)/run)))
  return dollFloor(back?2-n/count:n/count)
}
export const dollShop:ShopFront={...dollRow,name:'고려대로26길 42-1 · 대빵인형뽑기',base:dollFloor(0),
  plan:{left:0,right:8.66,doorLeft:6.44,doorRight:7.94,depth:12.55,soffit:10.36,floor:0,obstacles:[]}}
export const dollBlock:Building=[10.69,3,0,0,dollShop.name,[outline.flatMap(([u,d])=>dollPoint(u,d))]]
export function oldDoll([,,,,name,[r]]:Building){
  return !name&&r.length===8&&r[0]===-499.5&&r[1]===599.3&&r[5]===611.2
}
// Direction points toward the player standing at the machine.
export const cabinets=[
  ...Array.from({length:8},(_,i)=>({u:5.24,d:1.38+i*.957,face:-1})),
  ...Array.from({length:5},(_,i)=>({u:.735,d:4.19+i*.957,face:1})),
  ...[4.78,5.737,6.694].flatMap(d=>[-1,1].map(face=>({u:2.96+face*.445,d,face}))),
]
export const sushi=[1.235,4.47].flatMap(u=>[3.58,5.838,8.096,10.354].map(d=>({u:u<2&&d<4?1.535:u,d})))
export const beds=[1.224,4.499].flatMap(u=>[3.742,6.848,9.954].map(d=>({u:u<2&&d<4?1.528:u,d})))
export const posts=[[2.832,-.705,.161],[2.218,-.566,.117],[-.296,5.737,.138],[5.923,-.581,.216]]
export function outsideDoll(x:number,z:number,r:number){
  const u=dollRow.x-x,d=z-dollRow.z
  return u>-.52-r&&u<6.3+r&&d>-.98-r&&d<6+r&&posts.some(([a,b,t])=>Math.hypot(u-a,d-b)<t+r)
}
export function dollLevel(x:number,z:number,previous:number){
  const u=dollRow.x-x,d=z-dollRow.z
  if(u<-.62||u>8.66||d<-.78||d>12.55||u+d<2.15)return
  if(u<0||d<0||u+d<3.1)return dollFloor(0)-.132
  if(u<5.83)return dollFloor(Math.round((previous-dollFloor(0))/3.456))
  if(u<7.245&&previous<dollFloor(.5))return dollFloor(0)
  if(u>=7.245&&previous>dollFloor(1.5))return dollFloor(2)
  return stair(d,u<7.245)
}
export function allowsDoll(x:number,z:number,y:number,r:number,h:number){
  const u=dollRow.x-x,d=z-dollRow.z
  if(u>8.522-r||d>12.417-r||y+h>dollFloor(3))return false
  const same=(n:number)=>Math.abs(y-dollFloor(n))<.26
  if(Math.abs(u-5.83)<r+.076&&!(same(1)&&d>end+.19+r)&&!(same(2)&&d<start-.058-r))return false
  if(u>=5.83){
    if(d<.16+r&&(!same(0)||u<6.198+r||u>8.419-r))return false
    if(u<7.245&&same(0)&&d>1.42-r)return false
    if(Math.abs(u-7.245)<.064+r&&d>1.328-r&&d<end+.163+r)return false
    if(same(2)&&u>=7.245&&d>start-r)return false
    return Math.abs(dollLevel(x,z,y)!-y)<.26
  }
  if(d<.13+r)return false
  if(u<.14+r&&(!same(0)||Math.abs(d-10.719)+r>.75))return false
  if((u+d-3.1)/Math.SQRT2<.132+r&&(!same(0)||Math.abs(u-d)/Math.SQRT2+r>.75))return false
  if(same(0)){
    if(Math.abs(d-8.86)<.077+r)return false
    if(d>8.86)return u<4.73-r&&d>9.42+r&&d<11.96-r
    return !cabinets.some(p=>Math.abs(u-p.u)<.451+r&&Math.abs(d-p.d)<.46+r)
  }
  if(same(1))return !sushi.some(p=>Math.abs(u-p.u)<.917+r&&Math.abs(d-p.d)<.946+r)
  return same(2)&&!beds.some(p=>Math.abs(u-p.u)<.795+r&&Math.abs(d-p.d)<1.225+r)
}
