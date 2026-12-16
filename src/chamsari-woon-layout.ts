import type {Building} from './geo'
import type {ShopFront} from './naks-shop-layout'

// u follows the long shopfront toward the northeast. The western lot line
// stays parallel to no. 39, so the short side narrows toward the junction.
const length=Math.hypot(5.4,8.5)
export const woonRow={x:-473.04,z:592.14,ax:5.4/length,az:-8.5/length,width:1}
export const woonPoint=(u:number,d:number):[number,number]=>[
  woonRow.x+u*woonRow.ax+d*woonRow.az,woonRow.z+u*woonRow.az-d*woonRow.ax]
function local(x:number,z:number){
  const a=x-woonRow.x,b=z-woonRow.z
  return [a*woonRow.ax+b*woonRow.az,a*woonRow.az-b*woonRow.ax]
}
export const width=4.204,core=7.86,depth=9.1,span=10.72,split=9.29,slope=(depth-width)/core
export const woonOutline=[[0,0],[span,0],[span,depth],[core,depth],[0,width]]
export const woonFloor=(n:number)=>23.924+3.292*n
export const start=1.667,run=.26,count=19,end=start+count*run
export function woonStep(n:number,d:number){
  const t=Math.max(0,Math.min(count,Math.floor((d-start)/run)+1))/count
  return woonFloor(n+(n%2===0?t:1-t))
}
export const woonShop:ShopFront={...woonRow,name:'고려대로26길 45-1 · 세븐일레븐 고대제일점',base:woonFloor(0),
  plan:{left:0,right:span,doorLeft:8.04,doorRight:10.53,depth,soffit:13.16,floor:0,obstacles:[],
    basement:{bottom:-3.292,floorAt:(u,d)=>u>core&&u<split?woonStep(-1,d)-woonFloor(0):0}}}
export const woonBlock:Building=[13.42,4,0,0,woonShop.name,[woonOutline.flatMap(([u,d])=>woonPoint(u,d))]]
export const stockWoon=[
  [.21,.754,2.228,3.992],[1.648,2.251,1.996,4.656],[3.582,4.249,1.886,5.134],
  [5.661,6.324,1.959,6.863],[7.132,7.756,2.066,7.596],[2.715,7.214,.153,.722],
]
export const chairsWoon=[[1.29,1.64],[1.29,3.662],[6.61,1.676],[6.61,3.632],[6.61,5.612]]
export const barrels=[2.442,4.533,6.591]
export const streetWoon=[[-.518,3.137,1.027,2.17],[-.632,4.578,.746,.748],
  [.077,-.413,.666,.785],[.986,-.481,.924,.943],[4.78,-.361,5.493,.66],
  ...barrels.map(u=>[u,-1.076,1.825,1.048]),[4.762,-1.757,5.944,.078],[7.694,-.971,.058,1.632]]
export function outsideWoon(x:number,z:number,r:number){
  if(x< -478-r||x> -464+r||z<581-r||z>594+r)return false
  const [u,d]=local(x,z)
  return streetWoon.some(([a,b,w,l])=>Math.abs(u-a)<r+w/2&&Math.abs(d-b)<r+l/2)
}
export function woonLevel(x:number,z:number,previous:number){
  const [u,d]=local(x,z)
  if(u< -1.156||u>span||d>Math.min(depth,width+slope*Math.max(0,u))||d< -1.784)return
  if(u<0||d<0)return woonFloor(0)-.117
  if(u<core)return woonFloor(Math.round((previous-woonFloor(0))/3.292))
  if(d>=end&&previous>woonFloor(2))return woonFloor(3)
  if(d>=end&&previous<woonFloor(0)-1)return woonFloor(-1)
  const low=woonStep(u<split?-1:0,d)
  return previous>low+3.292?low+6.584:low
}
export function allowsWoon(x:number,z:number,y:number,r:number,h:number){
  const [u,d]=local(x,z)
  if(u>span-.14-r||d>depth-.14-r||d>width+slope*u-(r+.12)*Math.hypot(1,slope)||y+h>woonFloor(4))return false
  const same=(n:number)=>Math.abs(y-woonFloor(n))<.26
  const rear=d>end+.208+r&&(same(-1)||same(1)||same(3))
  const front=d<start-.106-r&&same(2)
  if(Math.abs(u-core)<.08+r&&!rear&&!front)return false
  if(u>=core){
    if(d<.17+r&&(!same(0)||u<8.055+r||u>10.515-r))return false
    if(rear)return true
    if(Math.abs(u-split)<.058+r&&d>1.203-r)return false
    if(same(-1)&&u>split)return false
    return Math.abs(woonLevel(x,z,y)!-y)<.26
  }
  if(d<.152+r)return false
  if(u<.16+r&&(!same(0)||Math.abs(d-1.173)+r>.716))return false
  if(same(-1))return u>5.86+r&&d>1.25+r
  if(same(0))return !stockWoon.some(([a,b,l,t])=>u>a-r&&u<b+r&&d>l-r&&d<t+r)
  if(same(1))return !chairsWoon.some(([a,b])=>Math.abs(u-a)<1.025+r&&Math.abs(d-b)<.831+r)
  return same(2)||same(3)
}
