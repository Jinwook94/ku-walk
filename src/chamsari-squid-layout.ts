import type {Building} from './geo'
import type {ShopFront} from './naks-shop-layout'

// The front faces north. The folding windows wrap around the west corner.
export const squidRow={x:-508.92,z:499.423,ax:-1,az:0,width:1}
export const point6=(u:number,d:number):[number,number]=>[squidRow.x-u,squidRow.z+d]
export const width=7.847,depth=9.915,core=2.481,entry=1.254,door=6.274
export const base=25.173,upper=base+3.706,start=1.338,run=.256,count=21,end=start+run*count
export const stair=(d:number)=>base+(upper-base)*Math.max(0,Math.min(count,1+Math.floor((d-start)/run)))/count
export const shop6:ShopFront={...squidRow,name:'고려대로24가길 6 · 오징어나라·홍콩반점0410',base,
  plan:{left:0,right:width,doorLeft:door-.63,doorRight:door+.63,depth,soffit:6.76,floor:0,obstacles:[]}}
export const block6:Building=[13.429,4,0,0,shop6.name,[[[0,0],[width,0],[width,depth],[0,depth]].flatMap(([u,d])=>point6(u,d))]]
export function old6([,,,,name,[ring]]:Building){
  return !name&&ring.length===8&&ring[0]===-517.8&&ring[1]===499.8&&ring[4]===-508.7&&ring[5]===507.4
}
export const pole=[4.736,-2.203,.29,.29],board=[5.196,-2.145,.586,.365]
export const tanks=[[2.815,-.416,.519,.72],[3.947,-.501,1.69,.944],[5.131,-.476,.638,.899],[7.464,-.417,.711,.815]]
export const stacks=[7.017,7.639,8.262].map(d=>[width+.543,d,.637,.596])
export const outside=[pole,board,...tanks,...stacks,[.255,-.361,.368,.395],[width+.327,9.322,.598,.851]]
export const squidSeats=[[3.779,1.629],[3.779,4.351],[6.543,4.351],[6.543,7.142]]
export const noodleSeats=[[3.733,1.471],[6.528,1.471],[3.733,4.133],[6.528,4.133],[6.528,7.047]]
export const prep=[[3.716,7.912,2.174,3.608],[6.222,9.169,2.956,1.094]]
export const till=[[3.019,8.998,5.463,1.361]]
function hit(items:number[][],u:number,d:number,r:number){
  return items.some(([a,b,w,l])=>Math.abs(a-u)<w/2+r&&Math.abs(b-d)<l/2+r)
}
export function outside6(x:number,z:number,r:number){
  const u=squidRow.x-x,d=z-squidRow.z
  return u> -r&&u<width+1+r&&d> -2.51-r&&d<depth+r&&hit(outside,u,d,r)
}
export function level6(x:number,z:number,previous:number){
  const u=squidRow.x-x,d=z-squidRow.z
  if(u<0||u>width||d<0||d>depth)return
  return u<core?stair(d):previous>upper-.49?upper:base
}
export function allows6(x:number,z:number,y:number,r:number,h:number){
  const u=squidRow.x-x,d=z-squidRow.z,high=Math.abs(y-upper)<.27
  if(u<.16+r||u>width-.162-r||d>depth-.152-r||h>2.226)return false
  if(Math.abs(u-core)<.081+r&&(!high||d<end+.181+r))return false
  if(u<core){
    if(d<end+.19+r&&Math.abs(u-entry)+r>.741)return false
    return Math.abs(y-stair(d))<.304&&(!high||!hit(till,u,d,r))
  }
  if(d<.177+r&&(high||Math.abs(u-door)+r>.598))return false
  if(!high&&Math.abs(y-base)>.295)return false
  return !hit(high?till:prep,u,d,r)&&!(high?noodleSeats:squidSeats).some(([a,b])=>Math.abs(u-a)<.95+r&&Math.abs(d-b)<.972+r)
}
