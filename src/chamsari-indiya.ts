import {indiyaCourt} from './chamsari-indiya-court'
import type {Group} from 'three'
import {createRowKit,type RowKit} from './ku-anam138'
import {indiyaFront} from './chamsari-indiya-front'
import {indiyaPoint,indiyaRow,indiyaShop,w,l,core,mid,near,far,head,tail,levels,lobby,front,patio,chicken,curry,gym,flights,entrance,tread,tables,dining,fitness} from './chamsari-indiya-layout'

function stairs(k:RowKit){
 const {box,wall,silver,dark,tile,ivory}=k
 for(const [i,f] of [...flights,entrance].entries()){
   for(let j=0;j<f.n;j++){
     const d=f.a+(j+.5)*f.run,h=tread(f,d)
     box(j%2?k.slate:tile,f.u,d,h-.103,f.width,f.run,.206)
     box(silver,f.u,d-f.run/2+.023,h+.002,f.width,.031,.004)
   }
   const span=f.n*f.run,rise=f.to-f.from
   const rails=f===entrance?[8.322,10.183]:[mid+(i%2?.107:-.107)]
   for(const u of rails){
     k.f.box(silver,u,(f.to+f.from)/2+.929,-f.a-span/2,Math.hypot(span,rise),.053,.05,Math.PI/2,Math.atan2(rise,span))
     for(let j=0;j<f.n;j+=f===entrance?2:4){
       const d=f.a+(j+.5)*f.run
       box(silver,u,d,tread(f,d)+.409,.037,.036,.818)
     }
   }
 }
 box(k.grey,mid,(near+far)/2,(lobby+levels[5])/2,.079,far-near,levels[5]-lobby)
 box(wall,mid,tail+1.221,lobby+9.879,core,.168,20.002)
 box(ivory,core,5.788,(lobby+curry)/2,.148,11.576,curry-lobby)
 for(const [i,h] of levels.entries()){
   const start=i%2?far:0,end=i%2?tail+1.218:near,d=i%2?tail:head
   box(tile,mid,(start+end)/2,h-.11,core,end-start,.22)
   if(!i)continue
   const t=(levels[i+1]??46.107)-h
   box(ivory,core,(d-.824)/2,h+t/2,.148,d-.824,t)
   box(ivory,core,(11.582+d+.824)/2,h+t/2,.148,11.582-d-.824,t)
   box(wall,core,d,h+(t+2.236)/2,.149,1.65,t-2.236)
   const face=i%2?tail+1.129:.132
   if(i%2===0)box(ivory,mid,.067,h+t/2,core,.133,t)
   k.surface(mid,face,h+1.516,2.364,.691,c=>{
     k.gradient(c,2.364,.691,i===1?'#a52622':i===2?'#e1ad25':'#37343b',i===1?'#7c2021':i===2?'#b99532':'#222029')
     k.lettering(c,(i+1)+'F    '+(i===1?'INDIYA':i===2?'Smileboy-gym':'MEGA STAY'),1.182,.352,.232,2.105,i===2?'#232123':'#fff')
   }).rotation.y=i%2?0:Math.PI
   if(i>2){
     box(dark,core,d,h+1.123,.172,1.647,2.246)
     box(k.wood,core-.094,d,h+1.094,.026,1.516,2.188)
     box(silver,core-.17,d-.507,h+1.064,.048,.037,.528)
     box(dark,core-.114,d-.526,h+1.456,.052,.141,.251)
   }
   box(k.lamp,mid,d,h+t-.244,1.349,.162,.053)
 }
}
function shell(k:RowKit){
 const {box,wall,ivory,tile}=k
 const roof=46.107
 const strip=(a:number,b:number,near:number,far:number,wood=false)=>
   box(wood?k.wood:tile,(a+b)/2,(near+far)/2,patio-.164,b-a,far-near,.328)
 strip(core,8.306,0,front)
 strip(8.306,10.2,0,1.963,true)
 strip(8.306,10.2,1.963,front)
 strip(10.2,w,0,front)
 box(ivory,(core+w)/2,(l+3.589)/2,chicken-.135,w-core,l-3.589,.27)
 box(wall,(core+w)/2,front+.016,chicken-.561,w-core,.142,1.122)
 box(wall,w/2,l-.093,(roof+lobby)/2,w,.186,roof-lobby)
 box(wall,.073,l/2,(roof+lobby)/2,.146,l,roof-lobby)
 box(wall,w-.074,(l+front)/2,(roof+lobby)/2,.148,l-front,roof-lobby)
 for(const h of [curry,gym,...levels.slice(3),roof]){
   const edge=h===curry?0:1.192
   box(tile,(core+10.76)/2,(edge+l)/2,h-.117,10.76-core,l-edge,.234)
   box(tile,(10.76+w)/2,(l+front)/2,h-.117,w-10.76,l-front,.234)
 }
 box(tile,mid,l/2,roof-.108,core,l,.216)
 box(k.slate,12.524,front+.114,(roof+curry)/2,3.563,.254,roof-curry)
 box(ivory,10.768,front/2,(roof+curry)/2,.137,front,roof-curry)
 box(wall,11.142,(l+front)/2,gym+1.557,.176,l-front,3.114)
 box(k.slate,6.095,1.089,(roof-gym)/2+gym,10.047,.172,roof-gym)
 box(wall,4.088,10.566,roof+.711,4.006,4.932,1.422)
 box(tile,4.088,10.566,roof+1.461,4.151,5.056,.111)
}
function restaurant(k:RowKit){
 const {box,wood,dark,round,ivory,slate,lamp}=k
 const saffron=k.paint('#ca752b'),booth=k.paint('#834335')
 for(const [h,places] of [[chicken,tables],[curry,dining]] as const){
   const indian=h===curry,ceiling=indian?3.046:2.602
   for(const [u,d] of places){
     box(indian?wood:k.silver,u,d,h+.731,1.509,.841,.071)
     box(slate,u,d,h+.351,.319,.311,.702)
     for(const s of [-1,1]){
       if(indian){
         box(booth,u,d+s*.769,h+.236,1.843,.538,.472)
         box(wood,u,d+s*.985,h+.657,1.843,.089,.558)
         round(k.silver,u+s*.391,d,h+.825,.187,.127)
         round(s===1?saffron:k.green,u+s*.391,d,h+.894,.163,.016)
       }else for(const a of [-1,1]){
         const x=u+a*.426
         box(k.red,x,d+s*.761,h+.454,.476,.444,.084)
         box(k.red,x,d+s*.948,h+.691,.476,.06,.491)
         for(const b of [-1,1])box(slate,x+b*.172,d+s*.78,h+.213,.035,.302,.426)
       }
     }
     round(ivory,u,d,h+.797,.23,.049)
     for(let j=0;j<7;j++)box(indian?ivory:saffron,u+.129*Math.sin(j*1.99),d+.1*Math.cos(j*1.99),h+.851+.025*(j%2),.124,.096,indian?.042:.083,j*.48)
     round(dark,u,d,h+ceiling-.26,.011,.527)
     round(indian?k.gold:wood,u,d,h+ceiling-.581,.216,.154)
     round(lamp,u,d,h+ceiling-.667,.133,.044)
   }
   box(wood,8.332,12.692,h+.521,9.338,.928,1.042)
   box(ivory,8.332,12.692,h+1.096,9.483,1.037,.108)
   for(let i=0;i<3;i++){
     box(wood,8.211,14.186,h+1.016+i*.393,8.863,.435,.066)
     for(let j=0;j<22;j++){
       const x=4.042+j*.39
       round(indian?j%2?saffron:booth:k.green,x,14.141,h+1.166+i*.393,.093,.233)
       round(indian?k.gold:k.green,x,14.141,h+1.318+i*.393,indian?.094:.033,.067)
     }
   }
   k.surface(8.194,l-.199,h+2.316,4.671,.462,c=>{
     c.fillStyle=indian?'#9a2721':'#104d3c';c.fillRect(0,0,4.671,.462)
     k.lettering(c,indian?'INDIYA  인디야':'오늘통닭    &    77맥주',2.336,.234,.304,4.221,'#fff8dc')
   })
 }
}
function equipment(k:RowKit){
 const {box,dark,silver,slate}=k
 for(const [i,[u,d]] of fitness.entries()){
   if(i<3){
     box(slate,u,d,gym+.179,1.112,2.436,.268)
     box(dark,u,d,gym+.329,.866,2.371,.039)
     for(const s of [-1,1]){
       box(silver,u+s*.503,d-1.04,gym+.831,.078,.107,1.364)
       box(dark,u+s*.503,d-.666,gym+1.174,.09,.847,.094)
     }
     box(dark,u,d-1.056,gym+1.525,1.071,.264,.472)
     box(k.green,u,d-.918,gym+1.529,.569,.021,.26)
   }else if(i<5){
     box(dark,u,d,gym+.551,.527,1.814,.154)
     for(const s of [-1,1]){
       box(silver,u,d+s*.783,gym+.245,.493,.083,.489)
       box(slate,u+s*.688,d+.561,gym+.662,.104,.118,1.326)
       for(let j=0;j<2;j++)box(dark,u+s*(.781+.074*j),d+.561,gym+1.249,.063,.395,.395)
     }
     box(silver,u,d+.561,gym+1.246,1.891,.052,.052)
   }else{
     for(const h of [.504,.917]){
       box(slate,u,d,gym+h,7.241,.643,.104)
       for(let j=0;j<15;j++){
         const x=u-3.217+j*.455
         box(silver,x,d,gym+h+.176,.337,.055,.055)
         for(const s of [-1,1])box(dark,x+s*.143,d,gym+h+.176,.098,.238,.238)
       }
     }
   }
 }
 for(const u of [4.73,7.347,9.853])for(let j=0;j<5;j++)box(k.lamp,u,2.548+j*2.677,gym+2.928,.158,1.576,.043)
}
export function addIndiya(world:Group){
 const k=createRowKit(world,indiyaRow)
 function side(u:number,d:number,ax:number){
   const [x,z]=indiyaPoint(u,d)
   return createRowKit(world,{x,z,ax,az:0,width:1})
 }
 const north=side(w,0,-1),wing=side(8.548,0,-1),blade=side(.064,-.547,1),south=side(0,l,1)
 stairs(k);shell(k);restaurant(k);equipment(k);indiyaCourt(k);indiyaFront(k,north,wing,blade,south)
 const kits=[k,north,wing,blade,south]
 for(const m of kits){m.g.name=indiyaShop.name;m.f.attach(m.g)}
 return {dispose(){for(const m of kits){world.remove(m.g);for(const r of m.resources)r.dispose()}}}
}
