import type {Building} from './geo'
import type {ShopFront} from './naks-shop-layout'

export const teaRow={x:-536.427,z:468.867,ax:0,az:1,width:1}
export const point17=(u:number,d:number):[number,number]=>[teaRow.x+d,teaRow.z+u]
export const w=9.138,l=10.261,split=4.442,gate=2.034,tea=5.263,core=7.583,stairs=(core+w)/2
export const y=25.272,upper=y+3.542,start=2.713,steps=21,run=.249,end=start+steps*run
export const levelAt=(d:number)=>y+(upper-y)*Math.max(0,Math.min(steps,1+Math.floor((d-start)/run)))/steps
export const shop17:ShopFront={...teaRow,name:'고려대로24길 17 · 카페게이트·공차',base:y,
 plan:{left:0,right:w,depth:l,doorLeft:gate-.585,doorRight:gate+.585,soffit:6.89,floor:0,obstacles:[]}}
export const block17:Building=[7.962,2,0,0,shop17.name,[[...point17(0,0),...point17(w,0),...point17(w,l),...point17(0,l)]]]
export function old17([,,,,name,[r]]:Building){
 return !name&&r.length===8&&r[0]===-535.9&&r[1]===470.5&&r[4]===-525.9&&r[5]===479
}
export const counters=[[2.316,3.962,3.984,.867],[3.857,2.028,.787,3.042],[6.914,5.047,1.192,4.177],[5.899,7.164,2.824,.887]]
export const kiosks=[[.627,2.113,.588,.699],[6.439,.651,.621,.636]]
export const tables=[1.433,4.037,6.361].flatMap(u=>[1.426,4.013,6.633].map(d=>[u,d]))
export const street=[[-1.038,.223,2.076,.179],[w+.55,.299,1.1,.161],[-.501,-.495,.171,.171]]
function hits(items:number[][],u:number,d:number,r:number){
 return items.some(([a,b,c,e])=>Math.abs(u-a)<c/2+r&&Math.abs(d-b)<e/2+r)
}
export function outside17(x:number,z:number,r:number){
 const u=z-teaRow.z,d=x-teaRow.x
 return d>-.601-r&&d<.421+r&&u> -2.09-r&&u<w+1.11+r&&hits(street,u,d,r)
}
export function level17(x:number,z:number,previous:number){
 const u=z-teaRow.z,d=x-teaRow.x
 if(u<0||d<0||u>w||d>l)return
 if(u>core&&d>=start-.108)return levelAt(d)
 return previous>upper-.337?upper:y
}
export function allows17(x:number,z:number,h:number,r:number,height:number){
 const u=z-teaRow.z,d=x-teaRow.x,high=Math.abs(h-upper)<.283
 if(u<.151+r||u>w-.151-r||d>l-.157-r||height>2.18)return false
 if(d<.172+r&&(high||Math.min(Math.abs(u-gate),Math.abs(u-tea))+r>.581))return false
 if(d<1.231+r&&!high&&(Math.abs(u-gate+.554)<.046+r||Math.abs(u-tea+.554)<.046+r))return false
 if(Math.abs(u-core)<.067+r&&d<end+.081+r&&(high||d>start-.123-r))return false
 if(u>core&&d>=start-.108)return Math.abs(h-levelAt(d))<.293
 if(high)return u<core&&!tables.some(([a,b])=>Math.abs(u-a)<.92+r&&Math.abs(d-b)<1.014+r)
 if(Math.abs(h-y)>.291||Math.abs(u-split)<.077+r||d>(u<split?3.552:6.721)-r)return false
 return !hits(counters,u,d,r)&&!hits(kiosks,u,d,r)
}
