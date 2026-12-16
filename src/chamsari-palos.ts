import type {Group} from 'three'
import {createRowKit,type RowKit} from './ku-anam138'
import {palosFront} from './chamsari-palos-front'
import {palosRow,palos,palosPoint,w,l,core,stairs,y,upper,start,run,steps,tread,end,landing,chairs,reception} from './chamsari-palos-layout'

function structure(k:RowKit){
 const {box,tile,ivory,dark,wall,silver}=k
 box(tile,w/2,l/2,y-.128,w,l,.256)
 box(tile,core/2,l/2,upper-.114,core,l,.228)
 box(tile,(core+w)/2,(end+l)/2,upper-.114,w-core,l-end,.228)
 box(wall,w/2,l-.088,y+7.97,w,.176,16.546)
 for(const u of [.072,w-.072])box(ivory,u,(l+.73)/2,y+7.982,.144,l-.73,16.54)
 for(const h of [7.052,10.09,13.168,16.23])box(tile,w/2,(l+.66)/2,y+h,w,l-.66,.18)
 box(wall,core,(landing-.792)/2,y+3.519,.158,landing-.792,7.038)
 box(wall,core,(l+landing+.792)/2,y+3.519,.158,l-landing-.792,7.038)
 box(wall,core,landing,y+1.956,.158,1.584,3.912)
 box(wall,core,landing,upper+2.72,.158,1.584,.809)
 box(wall,(core+w)/2,landing+1.153,y+3.537,w-core,.193,7.074)
 for(let j=0;j<steps;j++){
   const d=start+run*(j+.5),h=tread(d)
   box(j%2?tile:k.slate,stairs,d,h-.128,2.271,run,.256)
   box(silver,stairs,d-run/2+.026,h+.002,2.269,.024,.004)
 }
 for(const u of [8.754,10.791]){
   k.f.box(silver,u,(y+upper)/2+.914,-(start+end)/2,Math.hypot(upper-y,end-start),.058,.052,Math.PI/2,Math.atan2(upper-y,end-start))
   for(let i=1;i<steps;i+=3){
     const d=start+run*(i+.5)
     box(silver,u,d,tread(d)+.425,.038,.038,.85)
   }
 }
 box(ivory,11.096,5.009,y+3.49,.365,10.011,6.98)
 k.surface(stairs,landing+1.049,upper+1.561,1.996,.69,c=>{
   c.fillStyle='#e6e3db';c.fillRect(0,0,1.996,.69)
   k.lettering(c,'←  THE 1ST HAIR',.998,.355,.197,1.801,'#464950')
 })
 for(let i=0;i<7;i++)for(const u of [1.538,4.326,7.116]){
   const d=1.275+i*2.038
   for(const h of [y+3.618,upper+2.931]){
     box(dark,u,d,h,.052,2.033,.051)
     box(k.lamp,u,d,h-.068,.109,.281,.087)
   }
 }
}
function cafe(k:RowKit){
 const {box,round,slate,silver,dark,wood,ivory}=k
 const oak=k.paint('#c18e5d'),cloth=k.paint('#736255')
 box(oak,6.29,.777,y+.958,3.333,.673,.097)
 for(let i=0;i<5;i++){
   const u=4.992+i*.645
   round(oak,u,1.473,y+.652,.225,.067)
   for(const a of [-1,1])for(const b of [-1,1])box(silver,u+a*.153,1.473+b*.152,y+.309,.023,.618*.04,.618)
   box(silver,u,1.328,y+.217,.339,.023,.023)
 }
 for(const u of [4.796,7.772])box(oak,u,.778,y+.445,.095,.592,.89)
 box(wood,7.456,5.217,y+.498,1.077,5.016,.996)
 box(ivory,7.456,5.217,y+1.036,1.171,5.077,.092)
 box(silver,7.459,4.526,y+1.423,.679,1.256,.677)
 box(dark,7.092,4.526,y+1.365,.096,1.206,.313)
 for(const d of [4.211,4.781]){
   box(silver,6.994,d,y+1.43,.176,.139,.078)
   round(ivory,6.969,d,y+1.193,.071,.13)
 }
 for(let j=0;j<11;j++)round(j%2?ivory:dark,7.251,5.633+.147*j,y+1.157,.057,.151)
 for(let j=0;j<4;j++){
   const d=3.262+j*1.284
   round(silver,6.261,d,y+.308,.033,.616);round(slate,6.261,d,y+.04,.237,.061)
   round(oak,6.261,d,y+.651,.224,.076)
 }
 for(let i=0;i<4;i++){
   const d=4.182+i*1.516
   box(cloth,.851,d,y+.275,1.064,1.482,.55)
   box(cloth,.381,d,y+.704,.224,1.478,.625)
   round(wood,2.113,d,y+.609,.528,.071)
   round(slate,2.113,d,y+.289,.082,.578)
   round(ivory,2.071,d,y+.726,.086,.158)
 }
 for(const u of [1.291,4.312,6.613]){
   box(oak,u,12.85,y+.733,1.405,.769,.081)
   box(slate,u,12.85,y+.351,.285,.379,.702)
   for(const s of [-1,1]){
     box(cloth,u,12.85+s*.824,y+.384,1.416,.581,.23)
     box(cloth,u,12.85+s*1.074,y+.643,1.416,.12,.719)
     box(dark,u,12.85+s*.824,y+.148,1.18,.42,.296)
   }
 }
 k.surface(4.14,l-.186,y+1.981,2.928,.904,c=>{
   c.fillStyle='#dbd5c8';c.fillRect(0,0,2.928,.904)
   k.lettering(c,'PALŌS',1.464,.464,.472,2.578,'#272729')
 })
}
function salon(k:RowKit){
 const {box,round,silver,dark,wood,ivory}=k
 const leather=k.paint('#694738')
 for(const [u,d] of chairs){
   const s=u<4?-1:1,x=u-.476*s
   box(dark,u+s*.976,d,upper+1.536,.099,1.377,1.982)
   box(silver,u+s*.912,d,upper+1.536,.043,1.265,1.866)
   for(const b of [-1,1])box(k.lamp,u+s*.88,d+b*.582,upper+1.543,.028,.023,1.716)
   box(wood,u+s*.692,d,upper+.912,.566,1.528,.076)
   for(let j=0;j<3;j++){
     round(j%2?ivory:k.green,u+s*.668,d+.337+j*.109,upper+1.067,.043,.231)
     round(dark,u+s*.668,d+.337+j*.109,upper+1.216,.015,.068)
   }
   round(silver,x,d,upper+.061,.354,.093)
   round(silver,x,d,upper+.269,.081,.412)
   box(leather,x,d,upper+.525,.677,.647,.162)
   box(leather,x-s*.287,d,upper+.819,.159,.637,.596,.111*s)
   for(const b of [-1,1])box(leather,x,d+b*.346,upper+.663,.622,.086,.307)
   box(silver,x+s*.499,d,upper+.177,.293,.465,.043)
 }
 for(const [u,d,a,b] of reception){
   box(wood,u,d,upper+.51,a,b,1.02)
   box(ivory,u,d,upper+1.064,a+.072,b+.065,.088)
   box(dark,u,d,upper+1.338,.572,.137,.426)
 }
}
export function addPalos(world:Group){
 const k=createRowKit(world,palosRow)
 function side(u:number,d:number,ax:number){
   const [x,z]=palosPoint(u,d)
   return createRowKit(world,{x,z,ax,az:0,width:1})
 }
 const south=side(0,l,1),north=side(w,0,-1),blade=side(15.574,-.453,1)
 structure(k);cafe(k);salon(k);palosFront(k,south,north,blade)
 const kits=[k,south,north,blade]
 for(const m of kits){m.g.name=palos.name;m.f.attach(m.g)}
 return {dispose(){for(const m of kits){world.remove(m.g);for(const r of m.resources)r.dispose()}}}
}
