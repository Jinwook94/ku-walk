import type {Building,Point} from './geo'
import type {ShopFront} from './naks-shop-layout'

export const insaengRow={x:-548.942,z:516.124,ax:0,az:-1,width:1}
export const point24=(u:number,d:number):[number,number]=>[insaengRow.x-d,insaengRow.z-u]
export const w=17.837,l=14.487,back=10.517,split=8.446,stair=3.578,door=13.727,vape=6.322
export const base=26.304,jeon=30.114,lobby=28.624,study=33.642,reading=37.163,roof=40.714
export const shop24:ShopFront={...insaengRow,name:'고려대로24길 24 · 인생설렁탕·땡전집·초심스터디카페',base,
 plan:{left:0,right:w,depth:l,doorLeft:door-.817,doorRight:door+.817,soffit:roof-base,floor:0,obstacles:[]}}
export const block24:Building=[roof-base,4,0,0,shop24.name,[[...point24(0,0),...point24(w,0),...point24(w,l),...point24(0,l)]]]
export function old24([,,,,name,[r]]:Building){
 return !name&&r.length===8&&r[0]===-549.2&&r[1]===508&&r[4]===-559.7&&r[5]===498.4
}
// These three survey points are superseded by the grates on the west sidewalk.
export function oldTree24([kind,x,z]:Point){
 return kind===4&&((x===-544.9&&z===500)||(x===-544.6&&z===508.3)||(x===-544.4&&z===513.2))
}
export const treePits24=[1.019,7.584,15.716]
export const trees:Point[]=treePits24.map(u=>[4,...point24(u,-2.021),'느티나무'])
export const outside=[[.514,-.531,.548,.587],[3.856,-.554,.611,.428],[8.63,-.411,.548,.498],[15.526,-.388,.505,.564],[16.517,-.573,.536,.678],[17.098,-.774,.685,.933],
 [4.374,-2.216,.277,.273],[3.691,-1.905,.415,.391],[2.843,-1.223,.731,.591],[6.868,-1.956,.612,.526]]
export const frontFlight={a:.387,b:6.657,n:22,c:2.115,from:base-.122,to:jeon}
export const lower=2.55,upper=10.064,head=1.364,tail=11.286,mid=(back+l)/2
export const flights=[{a:lower,b:upper,c:11.552,n:28,from:lobby,to:study},{a:lower,b:upper,c:13.465,n:21,from:reading,to:study}]
export function tread(f:typeof frontFlight,d:number){
 return f.from+(f.to-f.from)*Math.min(f.n,Math.max(0,1+Math.floor((d-f.a)*f.n/(f.b-f.a))))/f.n
}
export const soupTables=[9.997,12.313,15.312].flatMap(u=>[1.924,4.662,7.4].map(d=>[u,d,1.795,2.287]))
export const stalls=[[4.087,4.78,.787,7.439],[7.852,4.79,.817,7.537],[6.014,8.811,3.363,1.089]]
export const tavern=[5.292,8.137,10.982,13.827].flatMap(u=>[1.532,4.295,6.978].map(d=>[u,d,1.868,2.241]))
export const counter=[13.114,9.649,7.682,1.176]
export const desks=[4.681,7.143,9.605,12.067,14.529,16.991].flatMap(u=>[1.55,3.914,6.275,8.623].map(d=>[u,d,1.352,1.806]))
function hits(items:number[][],u:number,d:number,r:number){
 return items.some(([a,b,c,e])=>Math.abs(u-a)<c/2+r&&Math.abs(d-b)<e/2+r)
}
export function outside24(x:number,z:number,r:number){
 const u=insaengRow.z-z,d=insaengRow.x-x
 return u>-.1-r&&u<w+r&&d> -2.81-r&&d<.15+r&&(hits(outside,u,d,r)||trees.some(([,a,b])=>Math.hypot(a-x,b-z)<.145+r))
}
export function level24(x:number,z:number,h:number){
 const u=insaengRow.z-z,d=insaengRow.x-x,v=w-u
 if(u<0||u>w||d<-.455||d>l)return
 if(d>=back){
   if(v<lower)return Math.abs(h-lobby)<Math.abs(h-reading)?lobby:reading
   if(v>=upper)return study
   return tread(flights[d<mid?0:1],v)
 }
 if(h>study-.69)return h>reading-.648?reading:study
 if(u<stair)return tread(frontFlight,d)
 if(d<0)return base-.115
 return h>jeon-.456?jeon:base
}
export function allows24(x:number,z:number,h:number,r:number,height:number){
 const u=insaengRow.z-z,d=insaengRow.x-x,v=w-u,same=(a:number)=>Math.abs(h-a)<.293
 if(height>2.228||u<.143+r||d>l-.149-r)return false
 if(Math.abs(d-back)<.081+r){
   return same(study)&&Math.abs(v-tail)+r<.835||same(reading)&&Math.abs(v-head)+r<.836
 }
 if(d>back){
   if(v<.142+r)return same(lobby)&&Math.abs(d-flights[0].c)+r<.813
   if(v>12.531-r)return false
   if(v<lower-r-.035)return same(lobby)||same(reading)
   if(v>upper+r+.05)return same(study)
   return Math.abs(d-mid)>.076+r&&same(tread(flights[d<mid?0:1],v))
 }
 if(v<.136+r||v<1.899+r&&h<study-.5)return false
 if(same(study)||same(reading))return u>stair+.119+r&&d>.152+r&&!hits(desks,u,d,r)
 if(Math.abs(u-stair)<.086+r)return same(jeon)&&Math.abs(d-7.847)+r<.856
 if(u<stair)return d>frontFlight.b+.054+r?same(jeon):Math.abs(u-frontFlight.c)+r<1.037&&same(tread(frontFlight,d))
 if(same(jeon))return d>.14+r&&!hits(tavern,u,d,r)&&!hits([counter],u,d,r)
 if(!same(base)||Math.abs(u-split)<.086+r)return false
 if(d<.205+r)return Math.abs(u-door)+r<.817||Math.abs(u-vape)+r<.825
 return u<split?!hits(stalls,u,d,r):!hits(soupTables,u,d,r)&&!hits([counter],u,d,r)
}
