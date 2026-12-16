import type {Group} from 'three'
import {createRowKit,type RowKit} from './ku-anam138'
import {stairShell,displays} from './chamsari-stair'
import * as plan from './chamsari-ttoryeot-layout'
import {ttoryeotRow,point11,shop11,w,l,core,mid,y,basement,dining,studio,cases,tables,dance} from './chamsari-ttoryeot-layout'
import {front11} from './chamsari-ttoryeot-front'

function rooms(k:RowKit){
 const {box,round,dark,wood,ivory,slate,lamp,silver}=k
 const roof=y+13.238
 stairShell(k,plan,roof,true)
 box(slate,w/2,l/2,roof,w+.122,l+.12,.174)
 displays(k,cases,y)
 for(const h of [y,studio,dining,basement]){
   for(const d of [1.26,3.644,6.028,8.412])for(const u of [1.722,4.974]){
     box(h===basement?k.gold:lamp,u,d,h+(h===y?3.412:h===basement?3.01:3.155),1.422,.093,.047)
   }
 }
 for(const u of [.386,core-.386])for(let i=0;i<5;i++){
   box(wood,u,4.631,y+1.18+.225*i,.447,7.224,.043)
   for(let j=0;j<22;j++)box(j%3?ivory:dark,u,1.426+j*.304,y+1.237+.225*i,.192,.215,.071)
 }
 for(const [u,d] of tables){
   const s=u<3?-1:1
   box(silver,u+s*.798,d,dining+1.481,.061,1.321,1.896)
   box(k.glass,u+s*.753,d,dining+1.481,.04,1.266,1.837)
   box(wood,u+s*.616,d,dining+.847,.456,1.399,.087)
   round(slate,u-s*.321,d,dining+.083,.328,.071)
   round(silver,u-s*.321,d,dining+.277,.08,.383)
   box(dark,u-s*.321,d,dining+.513,.581,.588,.173)
   box(dark,u-s*.592,d,dining+.784,.135,.588,.536)
   for(const a of [-1,1])box(dark,u-s*.298,d+a*.293,dining+.681,.572,.063,.236)
 }
 box(wood,3.244,9.173,dining+.525,5.728,1.093,1.05)
 box(ivory,3.311,8.934,studio+.546,6.221,1.57,1.092)
 for(const u of [1.086,5.804])for(let j=0;j<6;j++){
   const d=3.096+j*.701
   box(k.green,u,d,studio+.343,.713,.678,.333)
   box(k.green,u+(u<3?-.35:.35),d,studio+.649,.151,.675,.671)
   box(slate,u,d,studio+.106,.533,.453,.212)
 }
 for(const [u,d] of dance){
   box(wood,u,d,basement+.782,1.543,.769,.093)
   box(dark,u,d,basement+.379,.394,.328,.758)
   for(const s of [-1,1]){
     box(k.red,u,d+s*.778,basement+.241,1.602,.517,.482)
     box(wood,u,d+s*.996,basement+.641,1.605,.122,.565)
     round(k.green,u+s*.47,d,basement+.964,.058,.278)
     round(k.green,u+s*.47,d,basement+1.131,.025,.093)
   }
   round(dark,u,d,basement+2.612,.018,.839)
   round(k.red,u,d,basement+2.183,.267,.181)
   round(lamp,u,d,basement+2.086,.196,.028)
 }
 for(const [h,text] of [[y,'또렷    OPTICAL'],[studio,'휴앤힐 정신건강의학과의원'],[dining,'Men’s  plan'],[basement,'제주감성 요리주점    안 주']] as const){
   k.surface(core/2,h===basement?.154:l-.165,h+1.958,4.566,.793,c=>{
     k.gradient(c,4.566,.793,'#42342e','#211f22')
     k.lettering(c,text,2.283,.397,.352,4.231,'#ffe9c0')
   }).rotation.y=h===basement?Math.PI:0
 }
 k.surface(mid,8.934,dining+1.483,2.419,.701,c=>{
   c.fillStyle='#dfdedc';c.fillRect(0,0,2.419,.701)
   k.lettering(c,'←  Men’s plan     2F',1.209,.213,.196,2.194,'#b53331')
   k.lettering(c,'3F    휴앤힐의원  →',1.209,.515,.17,2.19,'#314454')
 })
}
export function addTtoryeot(world:Group){
 const k=createRowKit(world,ttoryeotRow)
 function face(u:number,d:number,ax:number){
   const [x,z]=point11(u,d)
   return createRowKit(world,{x,z,ax,az:0,width:1})
 }
 const north=face(0,l,-1),south=face(w,0,1),blade=face(w-.064,-.748,1),bus=face(2.028,-2.615,-1)
 rooms(k);front11(k,north,south,blade,bus)
 const kits=[k,north,south,blade,bus]
 for(const m of kits){m.g.name=shop11.name;m.f.attach(m.g)}
 return {dispose(){for(const m of kits){world.remove(m.g);for(const r of m.resources)r.dispose()}}}
}
