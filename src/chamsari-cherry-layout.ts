import type {Building} from './geo'
import type {ShopFront} from './naks-shop-layout'

export const cherryRow={x:-536.17,z:490.923,ax:1,az:0,width:1}
export const point1=(u:number,d:number):[number,number]=>[cherryRow.x+u,cherryRow.z-d]
export const w=10.694,l=11.819,cut=3.284,core=7.616,mid=9.155,left=(core+mid)/2,right=(mid+w)/2
export const y=25.244,play=y-3.29,office=y+3.439,cafe=office+3.371
export const start=1.985,steps=20,run=.251,end=start+steps*run
export const outline=[[0,cut],[cut,0],[w,0],[w,l],[0,l]]
export const bevel=(a:number,n:number):[number,number]=>[(a+n)*Math.SQRT1_2,cut+(n-a)*Math.SQRT1_2]
export const entry=cut*Math.SQRT1_2
export const shop1:ShopFront={...cherryRow,name:'고려대로24가길 1 · 돈가네밥상·포유부동산·체리온',base:y,
 plan:{left:0,right:w,depth:l,doorLeft:0,doorRight:cut,soffit:cafe-y+2.876,floor:0,obstacles:[],
 basement:{bottom:play-y,floorAt:(u,d)=>u>core&&u<mid?rise(d,0)-y:0}}}
export const block1:Building=[10.652,3,0,0,shop1.name,[outline.flatMap(([a,b])=>point1(a,b))]]
export const tables=[[1.442,5.482],[1.442,7.893],[5.741,1.643],[5.741,4.198],[5.741,6.754]]
export const desks=[[1.737,5.439,2.101,1.972],[5.732,2.171,2.476,1.873],[5.779,5.468,2.539,1.927],[3.964,8.981,6.828,1.164]]
export const lounge=[[1.529,5.737],[1.529,8.784],[5.721,5.737],[5.721,8.784]]
export const seats=[[1.421,4.622],[1.421,7.262],[4.941,4.622],[4.941,7.262]]
export const street=[[10.447,-.633,.711,.492],[w+.424,6.637,.561,.538],[w+.426,7.301,.56,.538],
 [-.287,9.567,.422,.796],[-.314,11.364,.416,.751],[-1.544,1.421,.139,.139],[.847,-.767,.139,.139]]
export function rise(d:number,flight:number){
 const t=Math.max(0,Math.min(steps,Math.floor((d-start)/run)+1))/steps
 return flight===0?y+(play-y)*t:flight===1?y+(office-y)*t:cafe+(office-cafe)*t
}
function hit(rows:number[][],u:number,d:number,r:number){
 return rows.some(([a,b,w,h])=>Math.abs(a-u)<w/2+r&&Math.abs(b-d)<h/2+r)
}
export function outside1(x:number,z:number,r:number){
 const u=x-cherryRow.x,d=cherryRow.z-z
 return u> -1.66-r&&u<w+.78+r&&d> -1.012-r&&d<l+r&&hit(street,u,d,r)
}
export function level1(x:number,z:number,previous:number){
 const u=x-cherryRow.x,d=cherryRow.z-z
 if(u<0||d<0||u+d<cut||u>w||d>l)return
 if(u>core&&d<end){
   if(u<mid)return rise(d,previous>y+1.457?2:0)
   if(previous>office+1.456)return cafe
   return rise(d,1)
 }
 if(previous<y-1.53)return play
 if(previous>office+1.53)return cafe
 return previous>y+1.56?office:y
}
export function allows1(x:number,z:number,h:number,r:number,height:number){
 const u=x-cherryRow.x,d=cherryRow.z-z
 if(height>2.231||u<.144+r||u>w-.149-r||d>l-.163-r)return false
 const high=Math.abs(h-cafe)<.27,low=Math.abs(h-play)<.27,ground=Math.abs(h-y)<.27
 if(u>core&&d<end+.112){
   if(d<.14+r&&(!ground||Math.abs(u-mid)+r>.79))return false
   if(d<start-.106-r)return high||ground
   if(Math.abs(u-mid)<.061+r||u<core+.068+r)return false
   if(u>mid&&high)return false
   const flight=u>mid?1:h>y+1.46?2:0
   return Math.abs(h-rise(d,flight))<.321
 }
 if(d<.152+r)return false
 if(Math.abs(u-core)<.075+r){
   if(high)return Math.abs(d-1.009)+r<.693
   if(ground||Math.abs(d-7.935)+r>.721)return false
 }
 if(u>core){
   if(ground||high||d>8.897-r)return false
   return !low||u<mid-.09-r
 }
 if(low)return d>cut+.141+r&&!lounge.some(([a,b])=>Math.abs(a-u)<1.146+r&&Math.abs(b-d)<1.215+r)
 if((u+d-cut)*Math.SQRT1_2<.153+r&&(!ground||Math.abs(u-d)*Math.SQRT1_2+r>.671))return false
 if(ground)return d<9.283-r&&!tables.some(([a,b])=>Math.abs(u-a)<.978+r&&Math.abs(d-b)<1.003+r)
 if(high)return d<8.886-r&&!seats.some(([a,b])=>Math.abs(u-a)<.926+r&&Math.abs(d-b)<1.082+r)
 return Math.abs(h-office)<.294&&!hit(desks,u,d,r)&&d<9.578-r
}
