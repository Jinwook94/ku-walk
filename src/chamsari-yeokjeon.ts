import type {Group} from 'three'
import {createRowKit,type RowKit} from './ku-anam138'
import {pubFront} from './chamsari-yeokjeon-front'
import {pubPoint,pubRow,yeokjeon,w,l,core,mid,lobby,beer,ice,dvd,flights,landing,rear,tread,booths,cafe,screens} from './chamsari-yeokjeon-layout'

function shell(k:RowKit){
 const {box,ivory,dark,slate,tile,wall,silver,wood}=k
 const top=lobby+18.694,center=(core+w)/2
 for(const u of [.071,w-.071])box(wall,u,(l+.151)/2,lobby+9.13,.142,l-.151,19.107)
 box(tile,w/2,l-.082,lobby+9.13,w,.164,19.107)
 box(silver,w/2,l/2,top,w+.113,l+.146,.182)
 for(const h of [dvd+3.229,dvd+6.459])box(slate,w/2,l/2,h,w,l,.167)
 for(const h of [ice,dvd])box(h===ice?ivory:tile,center,l/2,h-.101,w-core,l,.202)
 box(k.wood,(core+7.236)/2,l/2,beer-.107,7.236-core,l,.214)
 const entry=flights[0].a+flights[0].run*flights[0].n
 box(k.wood,(w+7.236)/2,(l+entry)/2,beer-.107,w-7.236,l-entry,.214)
 // Back the one-sided signs with solid walls, keeping the three window bays open.
 box(wall,mid,.135,lobby+10.553,core,.187,16.35)
 box(tile,center,.118,dvd+4.837,w-core,.236,9.976)
 for(const [u,b] of [[3.052,.436],[5.047,.851],[7.241,.851],[9.124,.247]])
   box(ivory,u,.11,ice+1.296,b,.22,2.619)
 box(wood,center,.11,ice+.185,w-core,.222,.357)
 box(wood,center,.11,ice+2.697,w-core,.222,.979)
 for(const [u,b] of [[3.204,.734],[6.872,.641]])box(wall,u,.109,beer+1.378,b,.218,2.779)
 box(wood,5.017,.091,beer+2.944,4.337,.173,1.221)
 box(wall,5.039,.078,beer-.829,4.422,.156,1.662)
 box(wall,7.129,.852,beer+.965,.165,1.704,4.697)
 box(tile,mid,.734,lobby-.102,core,1.493,.204)
 box(ivory,mid,(l+rear)/2,ice-.098,core,l-rear,.196)
 box(tile,2.091,1.84,dvd-.096,1.385,3.68,.192)
 box(dark,mid,landing+1.109,ice+1.259,core,.17,11.85)
 box(wall,mid,5.631,ice-.677,.083,8.239,10.211)
 box(dark,2.064,1.638,lobby+1.784,1.244,.093,3.564)
 box(wall,core,l/2,(ice+lobby)/2,.135,l,ice-lobby)
 for(const [h,d,t] of [[ice,landing,dvd-ice],[dvd,2.359,3.23]]){
   box(ivory,core,(d-.775)/2,h+t/2,.134,d-.775,t)
   box(ivory,core,(d+.775+l)/2,h+t/2,.134,l-d-.775,t)
   box(dark,core,d,h+(t+2.235)/2,.145,1.558,t-2.235)
 }
 for(const [i,{u,a,n,run,from,to,width}] of flights.entries()){
   for(let j=0;j<n;j++){
     const d=a+(j+.5)*run,h=tread(i,d)
     box(i===0?slate:j%2?tile:slate,u,d,h-.104,width,run,.208)
     box(i===0?k.grey:silver,u,d-.093,h+.002,width,.027,.004)
     if(!i)box(k.grey,9.113,d,h-.165,.209,run,1.254)
   }
   if(i)k.f.box(silver,mid+(i===1?-.106:.106),(from+to)/2+.946,-(a+n*run/2),Math.hypot(to-from,n*run),.058,.061,Math.PI/2,Math.atan2(to-from,n*run))
 }
 for(const [d,h,label] of [[landing+1.015,ice,'설빙  2F   →'],[1.578,lobby,'←  설빙  ·  씨넥스 DVD']] as const){
   k.surface(d<2?2.079:mid,d,h+1.635,d<2?1.131:2.242,.486,c=>{
     c.fillStyle='#262021';c.fillRect(0,0,2.242,.486)
     k.lettering(c,label,d<2?.566:1.121,.243,.158,d<2?1.022:2.035,'#fff4ce')
   })
 }
}
function tables(k:RowKit){
 const {box,round,wood,dark,slate,ivory,lamp}=k
 const amber=k.paint('#ea9828'),vinyl=k.paint('#6a342b'),bean=k.paint('#8d4034')
 for(const [h,items] of [[beer,booths],[ice,cafe]] as const){
   const pub=h===beer
   for(const [u,d] of items){
     box(pub?wood:ivory,u,d,h+.748,1.473,.864,.084)
     box(dark,u,d,h+.346,.398,.277,.692)
     for(const s of [-1,1]){
       if(pub){
         box(vinyl,u,d+s*.745,h+.277,1.641,.513,.554)
         box(wood,u,d+s*1.003,h+.697,1.648,.094,.618)
         const x=u+.387*s
         round(amber,x,d,h+.924,.079,.252)
         round(ivory,x,d,h+1.061,.082,.052)
         round(k.glass,x,d,h+.936,.087,.285)
         for(const v of [.843,1.013])box(k.glass,x+s*.117,d,h+v,.089,.026,.021)
         box(k.glass,x+s*.159,d,h+.927,.022,.032,.184)
       }else for(const a of [-1,1]){
         const x=u+a*.399
         box(wood,x,d+s*.721,h+.461,.521,.431,.072)
         box(wood,x,d+s*.924,h+.689,.521,.062,.483)
         box(slate,x,d+s*.721,h+.217,.129,.12,.434)
       }
     }
     round(pub?slate:wood,u,d,h+.841,.241,.093)
     for(let j=0;j<3;j++)round(pub?amber:ivory,u,d,h+.923+j*.046,.221-j*.049,.059)
     if(!pub)round(bean,u,d,h+1.071,.073,.044)
     const ceiling=pub?3.458:3.173
     round(dark,u,d,h+ceiling-.395,.011,.807)
     round(pub?k.green:wood,u,d,h+ceiling-.815,.165,.184)
     round(lamp,u,d,h+ceiling-.913,.129,.041)
   }
   box(wood,5.792,12.218,h+.501,5.408,.995,1.002)
   box(ivory,5.792,12.218,h+1.043,5.461,1.051,.084)
   for(let i=0;i<3;i++){
     box(wood,5.792,13.546,h+1.031+.388*i,5.421,.395,.053)
     for(let j=0;j<17;j++){
       const x=3.298+j*.309
       round(pub?j%2?k.green:bean:ivory,x,13.527,h+1.162+.388*i,.077,.209)
       if(pub)round(k.green,x,13.527,h+1.319+.388*i,.033,.105)
     }
   }
   k.surface(5.79,l-.172,h+2.553,4.574,.741,c=>{
     k.gradient(c,4.574,.741,pub?'#3c261e':'#535148','#211e1b')
     k.lettering(c,pub?'역전할머니맥주  1982':'설빙    KOREAN DESSERT CAFE',2.287,.373,.316,4.267,'#fff2dc')
   })
 }
}
function cinema(k:RowKit){
 const {box,dark,slate,wood}=k
 const leather=k.paint('#513131')
 for(let j=0;j<6;j++){
   box(k.lamp,6.046,2.626+1.924*j,dvd+2.987,.218,.896,.041)
   for(const u of [5.529,6.607])box(k.gold,u,2.54+1.869*j,dvd+.009,.017,1.862,.014)
 }
 k.surface(6.04,l-.191,dvd+1.713,1.434,.588,c=>{
   k.gradient(c,1.434,.588,'#362a2d','#27191e')
   k.lettering(c,'CINEX',.717,.293,.294,1.232,'#f7e0b2',true)
 })
 box(wood,6.018,.569,dvd+.513,5.788,.904,1.026)
 for(const [i,[u,d,b,t]] of screens.entries()){
   for(const s of [-1,1]){
     box(slate,u,d+s*(t/2-.043),dvd+1.491,b,.086,2.982)
     for(const a of [-1,1])box(dark,u+s*(b/2-.044),d+a*1.153,dvd+1.483,.088,.993,2.966)
   }
   box(dark,u,d-1.534,dvd+1.394,2.043,.071,1.202)
   k.surface(u,d-1.487,dvd+1.394,1.944,1.083,c=>{
     k.gradient(c,1.944,1.083,'#101c33','#243b54')
     k.lettering(c,'CINEX',.972,.459,.231,1.556,'#f1d88f',true)
     k.lettering(c,'DVD    •    0'+(i+1),.972,.739,.095,1.317,'#eee')
   }).rotation.y=Math.PI
   box(leather,u,d+1.119,dvd+.317,2.136,.8,.634)
   box(leather,u,d+1.463,dvd+.756,2.144,.162,.752)
   const sign=k.surface(u+(u<6?1.276:-1.276),d+.872,dvd+1.532,.286,.409,c=>{
     c.fillStyle='#372522';c.fillRect(0,0,.286,.409)
     k.lettering(c,'0'+(i+1),.143,.203,.16,.248,'#ffd985')
   })
   sign.rotation.y=u<6?Math.PI/2:-Math.PI/2
   box(k.lamp,u,d,dvd+2.969,.844,.103,.069)
 }
}
export function addYeokjeon(world:Group){
 const k=createRowKit(world,pubRow)
 function side(u:number,d:number,sign:number){
   const [x,z]=pubPoint(u,d)
   return createRowKit(world,{x,z,ax:sign*pubRow.az,az:-sign*pubRow.ax,width:1})
 }
 const north=side(w,0,1),south=side(0,l,-1),blade=side(.015,-.556,-1)
 shell(k);tables(k);cinema(k);pubFront(k,north,south,blade)
 const kits=[k,north,south,blade]
 for(const m of kits){m.g.name=yeokjeon.name;m.f.attach(m.g)}
 return {dispose(){for(const m of kits){world.remove(m.g);for(const r of m.resources)r.dispose()}}}
}
