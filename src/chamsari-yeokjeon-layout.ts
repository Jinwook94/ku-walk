import type {Building} from './geo'
import type {ShopFront} from './naks-shop-layout'

const ax=-.1093,az=-Math.sqrt(1-ax*ax)
export const pubRow={x:-549.1,z:454.3,ax,az,width:1}
export const pubPoint=(u:number,d:number):[number,number]=>[pubRow.x+u*ax+d*az,pubRow.z+u*az-d*ax]
const local=(x:number,z:number)=>[(x-pubRow.x)*ax+(z-pubRow.z)*az,(x-pubRow.x)*az-(z-pubRow.z)*ax]
export const w=9.247,l=14.288,core=2.835,mid=core/2,up=.768,back=2.091,door=8.142
export const lobby=26.584,beer=28.112,ice=31.781,dvd=35.164
export const flights=[
 {u:door,a:-.893,n:9,run:.24,from:26.681,to:beer,width:1.728},
 {u:up,a:1.479,n:30,run:.275,from:lobby,to:ice,width:1.276},
 {u:back,a:3.679,n:22,run:.275,from:dvd,to:ice,width:1.276},
]
export const rear=flights[1].a+flights[1].n*flights[1].run,landing=rear+1.026
export const tread=(f:number,d:number)=>{
 const {a,n,run,from,to}=flights[f]
 return from+(to-from)*Math.max(0,Math.min(n,1+Math.floor((d-a)/run)))/n
}
export const yeokjeon:ShopFront={...pubRow,name:'고려대로24길 14 · 역전할머니맥주·설빙·씨넥스DVD',base:lobby,
 plan:{left:0,right:w,depth:l,doorLeft:.528,doorRight:2.338,soffit:12.052,floor:0,obstacles:[]}}
export const pubBlock:Building=[18.773,5,0,0,yeokjeon.name,[[...pubPoint(0,0),...pubPoint(w,0),...pubPoint(w,l),...pubPoint(0,l)]]]
export function oldPub([,,,,name,[r]]:Building){
 return !name&&r.length===8&&r[0]===-550.1&&r[1]===445.1&&r[4]===-563.3&&r[5]===455.8
}
export const booths=[4.219,7.942].flatMap(u=>[1.834,4.477,7.12,9.763].filter(d=>u<6||d>3).map(d=>[u,d,1.991,2.193]))
export const cafe=[4.419,7.857].flatMap(u=>[1.61,4.351,7.092].map(d=>[u,d,2.114,2.132]))
export const screens=[4.235,7.893].flatMap(u=>[5.177,8.642,12.107].map(d=>[u,d,2.518,3.297]))
export const service=[[5.792,12.714,5.408,2.235]]
export const street=[[5.067,-.31,4.329,.602],[7.186,-.435,.165,.996],[9.117,-.474,.226,1.072],
 [.268,-.475,.46,.669],[2.627,-.434,.343,.648],[2.517,-2.385,.562,.485],[3.365,-2.321,.29,.29]]
function hit(items:number[][],u:number,d:number,r:number){
 return items.some(([a,b,c,e])=>Math.abs(a-u)<c/2+r&&Math.abs(b-d)<e/2+r)
}
export function pubOutside(x:number,z:number,r:number){
 if(x < -551-r||x> -546+r||z<444-r||z>455+r)return false
 const [u,d]=local(x,z)
 return hit(street,u,d,r)
}
export function pubLevel(x:number,z:number,previous:number){
 const [u,d]=local(x,z)
 if(u<0||u>w||d<-.91||d>l)return
 if(u<core){
   if(d<0)return lobby-.114
   if(d>rear)return ice
   if(u<mid)return tread(1,d)
   return previous>ice-.289?tread(2,d):lobby
 }
 if(d<0&&u<7.193)return
 if(previous>dvd-.32)return dvd
 if(previous>ice-.32)return ice
 return u>7.193?tread(0,d):beer
}
export function pubAllows(x:number,z:number,h:number,r:number,height:number){
 const [u,d]=local(x,z),same=(a:number)=>Math.abs(h-a)<.274
 if(u<.121+r||u>w-.129-r||d>l-.16-r||height>2.18)return false
 if(Math.abs(u-core)<.072+r){
   if(same(ice))return Math.abs(d-landing)+r<.769
   return same(dvd)&&Math.abs(d-2.359)+r<.768
 }
 if(u<core){
   if(d<.12+r&&(!same(lobby)||Math.abs(u-mid)+r>1.017))return false
   if(d>rear)return same(ice)&&d<landing+1.018-r
   if(d<1.387-r&&same(lobby))return true
   if(Math.abs(u-mid)<.046+r)return false
   if(u<mid)return same(tread(1,d))
   return h>ice-.31&&same(tread(2,d))
 }
 if(same(beer)&&Math.abs(u-7.469)<.046+r&&Math.abs(d-2.019)<.627+r)return false
 if(h<ice-.4&&d<1.671+r&&u>7.018-r){
   return Math.abs(u-door)+r<.829&&same(tread(0,d))
 }
 if(d<.149+r)return false
 if(same(dvd)){
   if(d<1.023+r)return false
   for(const [a,b,c,e] of screens){
     const du=Math.abs(u-a),dd=Math.abs(d-b)
     if(du>c/2+r||dd>e/2+r)continue
     if(dd>e/2-.113-r||du>c/2-.106-r&&dd+r>.646)return false
     if(dd>.713-r)return false
   }
   return true
 }
 if(hit(service,u,d,r))return false
 return same(beer)?!hit(booths,u,d,r):same(ice)&&!hit(cafe,u,d,r)
}
