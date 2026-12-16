import type {Building} from './geo'
import type {ShopFront} from './naks-shop-layout'

export const indiyaRow={x:-549.416,z:471.849,ax:0,az:-1,width:1}
export const indiyaPoint=(u:number,d:number):[number,number]=>[indiyaRow.x-d,indiyaRow.z-u]
export const w=14.307,l=14.916,core=3.182,mid=core/2,door=9.253,front=3.672
export const lobby=26.238,patio=26.412,chicken=27.372,curry=30.231,gym=33.535
export const levels=[lobby,curry,gym,36.761,39.987,43.213]
export const near=2.683,far=8.998,head=1.447,tail=10.156
export const flights=levels.slice(1).map((h,i)=>({
 u:i%2?2.337:.846,a:near,n:i===0?24:20,run:(far-near)/(i===0?24:20),width:1.464,
 from:i%2?h:levels[i],to:i%2?levels[i]:h,
}))
export const entrance={u:door,a:1.963,n:6,run:.271,width:1.812,from:patio,to:chicken}
export function tread(f:typeof entrance,d:number){
 const fraction=Math.max(0,Math.min(f.n,1+Math.floor((d-f.a)/f.run)))/f.n
 return f.from+(f.to-f.from)*fraction
}
export const indiyaShop:ShopFront={...indiyaRow,name:'고려대로24길 16 · 오늘통닭·77맥주·인디야',base:lobby,
 plan:{left:0,right:w,depth:l,doorLeft:.539,doorRight:2.717,soffit:19.787,floor:0,obstacles:[]}}
export const indiyaBlock:Building=[19.973,6,0,0,indiyaShop.name,[[...indiyaPoint(0,0),...indiyaPoint(w,0),...indiyaPoint(w,l),...indiyaPoint(0,l)]]]
export function oldIndiya([,,,,name,[r]]:Building){
 return !name&&r.length===8&&r[0]===-561.1&&r[1]===466&&r[4]===-550.8&&r[5]===470.6
}
export const street=[[.224,-.253,.394,.488],[2.864,-.349,.516,.559],[10.689,2.193,.627,.523],[12.912,2.199,.618,.521],
 [11.91,2.032,.431,.419],[14.06,1.674,.431,3.192],[15.292,-.138,1.475,.647],[14.778,2.391,.757,4.106]]
export const racks=[[3.818,2.002,1.121,2.314],[5.389,2.647,1.638,.837],[5.962,1.741,.438,.462],[7.893,.486,.816,.918],
 [8.103,3.086,.388,1.071],[8.322,2.792,.111,1.683],[10.183,2.792,.111,1.683]]
export const tables=[4.631,7.342,11.896].flatMap(u=>[5.181,7.837,10.493].map(d=>[u,d,1.962,2.119]))
export const dining=[4.817,8.33].flatMap(u=>[1.538,4.246,6.954].map(d=>[u,d,2.234,2.11]))
export const service=[[8.332,13.166,9.338,1.899]]
export const fitness=[[4.84,4.963,1.454,2.696],[7.418,4.963,1.454,2.696],[9.912,4.963,1.454,2.696],
 [4.88,9.418,1.881,2.436],[9.675,9.418,1.881,2.436],[7.286,13.673,7.241,1.316]]
function hits(items:number[][],u:number,d:number,r:number){
 return items.some(([a,b,c,e])=>Math.abs(u-a)<c/2+r&&Math.abs(d-b)<e/2+r)
}
export function indiyaOutside(x:number,z:number,r:number){
 const u=indiyaRow.z-z,d=indiyaRow.x-x
 return u>-.1-r&&u<16.1+r&&d>-.701-r&&d<4.53+r&&hits(street,u,d,r)
}
function closest(values:number[],h:number){
 return values.reduce((best,v)=>Math.abs(v-h)<Math.abs(best-h)?v:best)
}
export function indiyaLevel(x:number,z:number,previous:number){
 const u=indiyaRow.z-z,d=indiyaRow.x-x
 if(u<0||u>w||d<-.451||d>l)return
 if(d<0)return lobby-.101
 if(u<core){
   if(d<near)return closest([lobby,gym,levels[4]],previous)
   if(d>=far)return closest([curry,levels[3],levels[5]],previous)
   return closest(flights.filter(f=>(u<mid)===(f.u<mid)).map(f=>tread(f,d)),previous)
 }
 if(previous>curry-.364)return previous>gym-.332?gym:curry
 if(d>=front)return chicken
 if(Math.abs(u-door)<.909)return tread(entrance,d)
 return u>10.241?lobby+.135:patio
}
export function indiyaAllows(x:number,z:number,h:number,r:number,height:number){
 const u=indiyaRow.z-z,d=indiyaRow.x-x,same=(v:number)=>Math.abs(h-v)<.288
 if(u<.145+r||u>w-.141-r||d>l-.167-r||height>2.219)return false
 if(Math.abs(u-core)<.078+r){
   return same(curry)&&Math.abs(d-tail)+r<.829||same(gym)&&Math.abs(d-head)+r<.813
 }
 if(u<core){
   if(d<.135+r&&(!same(lobby)||Math.abs(u-mid)+r>1.012))return false
   if(d>tail+1.129-r)return false
   if(d<near-.073-r)return same(lobby)||same(gym)||same(levels[4])
   if(d>far+.068+r)return same(curry)||same(levels[3])||same(levels[5])
   if(Math.abs(u-mid)<.07+r)return false
   return flights.some(f=>Math.abs(u-f.u)<.751&&same(tread(f,d)))
 }
 if(same(curry))return d>.138+r&&(u<10.739-r||d>4.084+r)&&!hits(dining,u,d,r)&&!hits(service,u,d,r)
 if(same(gym))return d>.923+r&&u<11.219-r&&!hits(fitness,u,d,r)
 if(d<front+.13+r){
   if(hits(racks,u,d,r))return false
   if(Math.abs(u-door)<.934){
     return Math.abs(u-door)+r<.856&&same(tread(entrance,d))
   }
   return d<front-.108-r&&h<chicken-.561
 }
 return same(chicken)&&!hits(tables,u,d,r)&&!hits(service,u,d,r)
}
