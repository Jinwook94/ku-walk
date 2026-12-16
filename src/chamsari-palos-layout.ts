import type {Building} from './geo'
import type {ShopFront} from './naks-shop-layout'

export const palosRow={x:-550.682,z:440.87,ax:0,az:-1,width:1}
export const palosPoint=(u:number,d:number):[number,number]=>[palosRow.x-d,palosRow.z-u]
export const w=11.42,l=15.18,core=8.54,door=2.51,stairs=9.771
export const y=27.462,upper=y+3.919,start=1.794,run=.269,steps=23,end=start+run*steps,landing=end+1.02
export const tread=(d:number)=>y+(upper-y)*Math.max(0,Math.min(steps,1+Math.floor((d-start)/run)))/steps
export const palos:ShopFront={...palosRow,name:'고려대로24길 8 · 팔로스와 더퍼스트헤어',base:y,
 plan:{left:0,right:w,depth:l,doorLeft:door-.719,doorRight:door+.719,soffit:7.123,floor:0,obstacles:[]}}
export const palosBlock:Building=[16.32,5,0,0,palos.name,[[...palosPoint(0,0),...palosPoint(w,0),...palosPoint(w,l),...palosPoint(0,l)]]]
export const seating=[[6.29,1.152,3.333,1.568],[6.942,5.217,2.127,5.016],[1.582,6.563,2.628,6.488],
 [5.497,12.812,4.55,2.492],[1.291,12.865,1.945,2.428]]
export const chairs=[1.429,7.12].flatMap(u=>[1.657,4.11,6.563,10.735,13.187].map(d=>[u,d,2.235,1.674]))
export const reception=[[4.294,14.359,4.792,.981],[4.256,1.041,2.855,.727]]
export const parkedSpot=[-1.746,12.31] as const
export const street=[[...parkedSpot,1.931,4.778],[-2.695,15.136,5.39,.211],[16.489,2.691,1.946,5.023],[10.663,-.195,.612,.467],[13.489,.193,4.138,.351],[16.51,.184,1.944,.331],
 [15.362,-.357,.339,.395],[-.225,-.12,.369,.387],[-.301,6.521,.551,1.723]]
function hit(items:number[][],u:number,d:number,r:number){
 return items.some(([a,b,c,e])=>Math.abs(u-a)<c/2+r&&Math.abs(d-b)<e/2+r)
}
export function palosOutside(x:number,z:number,r:number){
 const u=palosRow.z-z,d=palosRow.x-x
 return u> -5.42-r&&u<17.49+r&&d>-.58-r&&d<15.26+r&&hit(street,u,d,r)
}
export function palosLevel(x:number,z:number,previous:number){
 const u=palosRow.z-z,d=palosRow.x-x
 if(u<0||u>w||d<-.644||d>l)return
 if(d<0)return y-.144
 if(u>core)return tread(d)
 return previous>upper-.381?upper:y
}
export function palosAllows(x:number,z:number,h:number,r:number,height:number){
 const u=palosRow.z-z,d=palosRow.x-x
 if(u<.145+r||u>w-.145-r||d>l-.165-r||height>2.24)return false
 if(Math.abs(u-core)<.085+r&&(Math.abs(h-upper)>.292||Math.abs(d-landing)+r>.781))return false
 if(u>core){
   if(d<.22+r&&Math.abs(u-stairs)+r>.716)return false
   return u<10.912-r&&(d>end||u>core+.102+r)&&d<landing+1.051-r&&Math.abs(h-tread(d))<.281
 }
 if(d<.22+r&&(Math.abs(u-door)+r>.71||Math.abs(h-y)>.28))return false
 if(Math.abs(h-y)<.28)return !hit(seating,u,d,r)
 return Math.abs(h-upper)<.28&&!hit(chairs,u,d,r)&&!hit(reception,u,d,r)
}
