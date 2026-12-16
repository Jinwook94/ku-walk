import type {Building} from './geo'
import type {ShopFront} from './naks-shop-layout'

export const moiritaRow={x:-549.183,z:492.724,ax:0,az:-1,width:1}
export const point20=(u:number,d:number):[number,number]=>[moiritaRow.x-d,moiritaRow.z-u]
export const w=20.819,l=16.406,core=3.604,split=11.747,recess=3.073
export const base=26.176,pasta=30.327,office=34.088,clinic=37.844,roof=41.617
export const porch=28.396
export const heights=[base,pasta,office,clinic]
export const shop20:ShopFront={...moiritaRow,name:'고려대로24길 20 · 써브웨이·뚜레쥬르·모이리타',base,
 plan:{left:0,right:w,depth:l,doorLeft:5.03,doorRight:6.76,soffit:roof-base,floor:0,obstacles:[]}}
export const block20:Building=[roof-base,4,0,0,shop20.name,[[...point20(0,0),...point20(w,0),...point20(w,l),...point20(0,l)]]]
export const low=6.013,high=9.965,head=4.627,tail=11.247,mid=core/2
export const flights=heights.slice(1).flatMap((y,i)=>{
 const h=heights[i],landing=(h+y)/2,n=i?11:12,run=(high-low)/n
 return [{u:.918,a:h,b:landing,n,run},{u:2.674,a:y,b:landing,n,run}]
})
export function tread(f:typeof flights[number],d:number){
 return f.a+(f.b-f.a)*Math.max(0,Math.min(f.n,Math.floor((d-low)/f.run)+1))/f.n
}
export const court=[[2.861,1.728,1.294,1.021],[12.46,-.414,.654,.546],[19.957,-.478,1.37,.755],
 [18.596,-2.465,.798,.625],[8.902,-2.335,.293,.327]]
export const bread=[[13.19,4.293,1.158,5.483],[16.691,4.538,1.534,3.216],[20.217,5.176,.755,7.52],[17.52,10.382,5.811,1.146]]
export const sandwich=[[9.437,6.724,1.026,7.303],[10.981,6.724,.933,7.303],[4.202,8.299,.811,8.904]]
export const seating=[2.65,5.586,8.522,11.458].map(d=>[7.551,d,1.579,2.273])
export const cafe=[13.167,15.842,18.514].map(x=>[x,13.391,1.644,2.363])
export const dining=[5.205,8.406,11.607,14.808,18.009].flatMap(x=>[1.822,7.066,10.262].map(d=>[x,d,2.293,2.472]))
export const service=[12.26,13.678,12.718,1.166]
export const desks=[5.975,10.219,14.463,18.707].flatMap(x=>[2.12,7.37,11.367].map(d=>[x,d,2.716,2.632]))
function hits(items:number[][],u:number,d:number,r:number){
 return items.some(([a,b,c,e])=>Math.abs(u-a)<c/2+r&&Math.abs(d-b)<e/2+r)
}
export function outside20(x:number,z:number,r:number){
 const u=moiritaRow.z-z,d=moiritaRow.x-x
 return u>-r&&u<w+r&&d>-3-r&&d<2.3+r&&hits(court,u,d,r)
}
export function level20(x:number,z:number,h:number){
 const u=moiritaRow.z-z,d=moiritaRow.x-x
 if(u<0||u>w||d<-.47||d>l)return
 if(d<0)return base-.107
 if(u<core&&d>12.67)return porch
 if(u<core&&d>=low&&d<high){
   return flights.filter(f=>(u<mid)===(f.u<mid)).map(f=>tread(f,d)).reduce((a,b)=>Math.abs(a-h)<Math.abs(b-h)?a:b)
 }
 const floors=u<core&&d>=high?flights.filter(f=>f.u<mid).map(f=>f.b):heights
 return floors.reduce((a,b)=>Math.abs(a-h)<Math.abs(b-h)?a:b)
}
export function allows20(x:number,z:number,h:number,r:number,height:number){
 const u=moiritaRow.z-z,d=moiritaRow.x-x,same=(y:number)=>Math.abs(h-y)<.275
 if(height>2.267||d>l-.173-r||u>w-.136-r)return false
 if(Math.abs(u-core)<.079+r)return (same(pasta)||same(office))&&Math.abs(d-head)+r<.897
 if(u<core){
   if(d>12.67)return same(porch)&&d>12.891+r&&d<15.879-r&&u<3.231-r
   if(d<recess+.134+r)return same(base)&&(d<recess-.12-r||Math.abs(u-1.106)+r<.862)
   if(u<.156+r||d>12.473-r)return false
   if(d<low-r-.038)return heights.some(same)
   if(d>high+r+.038)return flights.some(f=>same(f.b))
   return Math.abs(u-mid)>.084+r&&flights.some(f=>Math.abs(f.u-u)<.903&&same(tread(f,d)))
 }
 if(same(pasta))return d>.136+r&&!hits(dining,u,d,r)&&!hits([service],u,d,r)
 if(same(office))return d>.136+r&&!hits(desks,u,d,r)
 if(!same(base)||Math.abs(u-split)<.089+r)return false
 if(d<.225+r)return Math.abs(u-5.819)+r<.894||Math.abs(u-15.284)+r<.857
 return u<split?!hits(sandwich,u,d,r)&&!hits(seating,u,d,r):!hits(bread,u,d,r)&&!hits(cafe,u,d,r)
}
