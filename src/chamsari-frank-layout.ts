import type {Building} from './geo'
import type {ShopFront} from './naks-shop-layout'

export const frankRow={x:-530.83,z:571.02,ax:0,az:1,width:1}
export const point37=(u:number,d:number):[number,number]=>[frankRow.x+d,frankRow.z+u]
export const width=9.234,depth=9.43,poster=10.181,core=6.39,mid=7.81
export const burger=24.877,lobby=24.594,chicken=28.246,frog=21.18
export const door=3.875,start=1.48,count=20,run=.261,end=start+count*run
export function step37(d:number,up:boolean){
  const progress=Math.max(0,Math.min(count,1+Math.floor((d-start)/run)))/count
  return lobby+progress*((up?chicken:frog)-lobby)
}
export const shop37:ShopFront={...frankRow,name:'고려대로24길 37 · 프랭크버거·안암아줌마치킨',base:burger,
  plan:{left:0,right:width,doorLeft:door-.75,doorRight:door+.75,depth,soffit:6.62,floor:0,obstacles:[],
    basement:{bottom:frog-burger,floorAt:(u,d)=>u>mid?step37(d,false)-burger:0}}}
export const block37:Building=[14.41,4,0,0,shop37.name,[
  [[0,0],[poster,0],[poster,1.14],[width,1.14],[width,depth],[0,depth]].flatMap(([u,d])=>point37(u,d))]]
export const car37={x:frankRow.x+2.906,z:frankRow.z-1.496,angle:Math.PI/2,model:'avante',paint:'#ecebe6'} as const
export const pole37=point37(-3.021,-.426)
export const fixtures37=[[5.861,-.488,.48,.53],[5.263,-.315,.414,.32],[1.526,-.457,.703,.409]]
export const bar37=[[1.672,7.27,3.151,1.074],[5.747,5.94,1.071,4.161],[5.731,2.149,.83,1.146]]
export const burgerSeats=[1.29,3.528,5.665].map(d=>[1.405,d,2.083,1.479])
export const chickenSeats=[1.429,3.626,5.823].flatMap(d=>[1.4,5.012].map(u=>[u,d,2.069,1.787]))
export const songRooms=[1.153,3.187,5.219]
function touches(items:number[][],u:number,d:number,r:number){
  return items.some(([a,b,w,l])=>Math.abs(a-u)<w/2+r&&Math.abs(b-d)<l/2+r)
}
export function outside37(x:number,z:number,r:number){
  const u=z-frankRow.z,d=x-frankRow.x
  if(u< -3.36-r||u>6.24+r||d< -1.15-r||d>5.38+r)return false
  if(Math.abs(z-car37.z)<.947+r&&Math.abs(x-car37.x)<2.373+r)return true
  return Math.hypot(x-pole37[0],z-pole37[1])<.165+r||touches(fixtures37,u,d,r)
}
export function level37(x:number,z:number,previous:number){
  const u=z-frankRow.z,d=x-frankRow.x
  if(u<0||u>width||d<0||d>depth)return
  if(u>core)return step37(d,d>end?previous>chicken-.46:u<mid)
  if(previous>chicken-.54)return chicken
  if(previous<frog+.54)return frog
  return burger
}
export function allows37(x:number,z:number,y:number,r:number,h:number){
  const u=z-frankRow.z,d=x-frankRow.x
  if(u<.155+r||u>width-.155-r||d>depth-.155-r||h>2.42)return false
  const high=Math.abs(y-chicken)<.258,low=Math.abs(y-frog)<.258
  if(u>core){
    if(d<.18+r&&(u<6.759+r||u>8.872-r))return false
    if(u<core+.079+r&&d<end+.202+r)return false
    if(d>1.241-r&&d<end+.171+r&&Math.abs(u-mid)<.061+r)return false
    if(d>end+.171)return high||low
    return Math.abs(y-step37(d,u<mid))<(d<.1?.413:.248)
  }
  if(d<.167+r&&(low||high||Math.abs(u-door)+r>.75))return false
  if(!high&&!low)
    return Math.abs(y-burger)<.386&&u<core-.075-r&&d<7.81-r&&!touches(bar37,u,d,r)&&!touches(burgerSeats,u,d,r)
  if(u>core-.079-r&&d<end+.202+r)return false
  if(high)return d<8.542-r&&!touches(chickenSeats,u,d,r)
  if(d>6.612+r)return true
  return songRooms.some(a=>Math.abs(u-a)<(d<2.962+r?.512:.917)-r&&d>1.318+r&&
    (d<6.46-r||Math.abs(u-a)<.548-r))
}
