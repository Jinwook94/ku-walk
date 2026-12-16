import type {Building} from './geo'
import type {ShopFront} from './naks-shop-layout'

export const row={x:-519.23,z:488.181,ax:1,az:0,width:1}
export const point5=(u:number,d:number):[number,number]=>[row.x+u,row.z-d]
export const w=8.882,l=10.578,y=25.38,door=2.975
export const shop5:ShopFront={...row,name:'고려대로24길 3-28 · 짚신매운갈비찜 고대점',base:y,
 plan:{left:0,right:w,depth:l,doorLeft:door-.628,doorRight:door+.628,soffit:2.73,floor:0,obstacles:[]}}
export const block5:Building=[14.551,5,0,0,shop5.name,[[...point5(0,0),...point5(w,0),...point5(w,l),...point5(0,l)]]]
export function old5([,,,,name,[r]]:Building){
 return !name&&r.length===8&&r[0]===-511.9&&r[1]===480.5&&r[4]===-514.7&&r[5]===487
}
export const tables=[1.287,4.766,7.406].flatMap(u=>[1.718,4.334,6.95].map(d=>[u,d,1.583,1.936]))
export const seats=[1.736,4.184,4.809,7.912,8.363]
export const boards=[.134,.939,6.237,7.042,7.847]
export const plants=[1.772,3.44,5.081,6.735,8.303]
export const street=[...seats.map(u=>[u,-.539,.448,.546]),...boards.map(u=>[u,-2.225,.801,.526]),
 ...plants.map(d=>[-2.749,d,.53,.53]),[5.266,-1.221,.416,.48],[8.913,-1.234,.612,.753],
 [9.663,.018,1.493,.146]]
function hit(list:number[][],u:number,d:number,r:number){
 return list.some(([a,b,c,e])=>Math.abs(a-u)<c/2+r&&Math.abs(b-d)<e/2+r)
}
export function outside5(x:number,z:number,r:number){
 const u=x-row.x,d=row.z-z
 return u> -3.03-r&&u<10.419+r&&d> -2.53-r&&d<8.62+r&&hit(street,u,d,r)
}
export function level5(x:number,z:number){
 const u=x-row.x,d=row.z-z
 if(u<0||u>w||d< -3.197||d>l)return
 return d<-.384?y-.154:y
}
export function allows5(x:number,z:number,ground:number,r:number,h:number){
 const u=x-row.x,d=row.z-z
 if(h>2.157||Math.abs(ground-y)>.245||u<.18+r||u>w-.18-r||d>8.651-r)return false
 if(d<.194+r&&Math.abs(u-door)+r>.628)return false
 if(d<1.355+r&&Math.abs(u-door-.575)<.047+r)return false
 return !hit(tables,u,d,r)
}
