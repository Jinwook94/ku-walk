import type {Group} from 'three'
import {createRowKit,type RowKit} from './ku-anam138'
import {front20} from './chamsari-moirita-front'
import {moiritaRow,point20,shop20,w,l,core,split,recess,base,pasta,office,clinic,roof,porch,heights,low,high,head,mid,flights,tread,sandwich,seating,cafe,bread,dining,service,desks} from './chamsari-moirita-layout'

function shell(k:RowKit){
 const {box,silver,tile,wall,ivory,glass,dark}=k
 const depth=(low+high)/2
 for(const [i,f] of flights.entries()){
   for(let j=0;j<f.n;j++){
     const d=low+(j+.5)*f.run,y=tread(f,d)
     box(tile,f.u,d,y-.106,1.692,f.run,.212)
     box(silver,f.u,d+(i%2?1:-1)*(f.run/2-.018),y+.002,1.614,.031,.004)
     if(j%3===0)box(silver,i%2?1.887:1.708,d,y+.426,.035,.035,.852)
   }
   k.f.box(silver,i%2?1.887:1.708,(f.a+f.b)/2+.931,-depth,Math.hypot(f.a-f.b,high-low),.048,.056,Math.PI/2,Math.atan2(f.b-f.a,high-low))
   if(i%2===0)box(tile,mid,(high+12.583)/2,f.b-.102,core,12.583-high,.204)
 }
 box(dark,mid,depth,(base+clinic)/2,.066,high-low,clinic-base)
 box(wall,mid,12.588,(base+roof)/2,core,.169,roof-base)
 box(wall,w-.072,l/2,(base+roof)/2,.144,l,roof-base)
 box(wall,w/2,l-.081,(base+roof)/2,w,.162,roof-base)
 box(wall,split,l/2,(base+pasta)/2,.163,l,pasta-base)
 box(tile,mid,recess/2,base-.194,core,recess,.388)
 box(tile,mid,(recess+12.58)/2,roof-.104,core,12.58-recess,.208)
 const soffit=porch+2.706
 box(wall,mid,14.527,(soffit+roof)/2,core,3.756,roof-soffit)
 box(tile,mid,14.527,porch-.152,core,3.756,.304)
 box(wall,mid,16.074,(soffit+porch)/2,core,.403,soffit-porch)
 box(wall,mid,12.778,(soffit+porch)/2,core,.215,soffit-porch)
 box(dark,3.413,14.379,porch+1.189,.286,2.947,2.378)
 box(glass,3.253,14.4,porch+1.129,.025,2.813,2.258)
 box(silver,3.204,14.35,porch+1.045,.044,.037,.597)
 for(let j=0;j<7;j++)box(k.grey,1.83,12.924+.482*j,porch+.002,3.521,.013,.004)
 for(let j=0;j<6;j++)box(k.grey,.265+j*.582,14.409,porch+.002,.014,2.961,.004)
 for(let j=0;j<22;j++)box(silver,.168,12.993+j*.131,porch+.005,.298,.032,.01)
 for(const x of [.832,2.703])box(k.lamp,x,14.327,soffit-.021,.34,.34,.04)
 for(const h of [porch+.935,porch+1.435,porch+1.935])box(silver,1.785,12.904,h,.705,.039,.349)
 box(dark,2.606,12.906,porch+1.302,.654,.041,1.927)
 box(glass,2.606,12.94,porch+1.302,.583,.036,1.828)
 k.round(silver,-.084,16.022,porch+2.856,.067,6.041)
 k.round(dark,-.078,16.237,porch+5.96,.086,12.078)
 for(const h of [1.203,1.43,4.595])box(silver,-.08,16.109,porch+h,.208,.41,.062)
 box(tile,(core+w)/2,l/2,roof-.118,w-core,l,.236)
 box(tile,mid,5.583,roof+1.681,core,5.036,3.362)
 for(let j=0;j<3;j++)box(glass,.623+j*1.19,3.037,roof+1.573,1.114,.074,2.889)
 for(const [i,y] of heights.entries()){
   const dy=(heights[i+1]??roof)-y,cy=y+dy/2
   box(i?ivory:tile,mid,(recess+low)/2,y-.106,core,low-recess,.212)
   box(i===1?k.wood:ivory,(w+core)/2,l/2,y-.112,w-core,l,.224)
   if(i===0)box(wall,core,l/2,cy,.159,l,dy)
   else{
     box(wall,core,(head-.9)/2,cy,.159,head-.9,dy)
     box(wall,core,(head+.9+l)/2,cy,.159,l-head-.9,dy)
     box(wall,core,head,y+(dy+2.321)/2,.159,1.81,dy-2.321)
   }
   if(i===3){
     box(dark,core,head,y+1.16,.162,1.795,2.32)
     box(ivory,core-.091,head,y+1.105,.023,1.667,2.21)
     box(silver,core-.164,head-.552,y+1.107,.036,.034,.528)
   }
   box(k.lamp,mid,head,y+dy-.314,1.181,.179,.043)
   if(i===3)continue
   for(let j=0;j<6;j++)for(let a=0;a<4;a++){
     const x=4.766+j*2.919,d=2.161+a*3.87
     if(i===1){k.round(dark,x,d,y+dy-.423,.012,.842);k.round(k.wood,x,d,y+dy-.886,.209,.153);k.round(k.lamp,x,d,y+dy-.971,.186,.029)}
     else box(k.lamp,x,d,y+dy-.312,.194,1.171,.044)
   }
 }
}
function finishes(k:RowKit){
 const {surface,lettering:txt}=k
 for(const [a,b,y,name,color] of [
   [core,split,base,'SUBWAY','#10583d'],[split,w,base,'TOUS les JOURS   Café','#203c32'],
   [core,w,pasta,'Moirita   ·   Pasta & Pizza','#522e24'],[core,w,office,'4U   포유부동산','#443a32'],
 ] as const){
   const width=b-a-.196,x=(a+b)/2,d=l-.376
   const floor=surface(x,l/2,y+.004,width,l-.342,c=>{
     const tile=y===pasta?.212:.619
     c.fillStyle=y===pasta?'#5e3829':'#a79f8d';c.fillRect(0,0,width,l)
     for(let i=0;i<l/tile;i++){
       const length=y===pasta?2.161:tile
       for(let j=i%2&&y===pasta?-.5:0;j<width/length;j++){
         const n=160+Math.floor(k.random()*12)
         c.fillStyle=y===pasta?'rgb('+n+','+(n-58)+','+(n-93)+')':'rgb('+n+','+(n-3)+','+(n-11)+')'
         c.fillRect(j*length,i*tile,length-.013,tile-.014)
       }
     }
     const fall=c.createLinearGradient(0,0,0,l)
     fall.addColorStop(0,'#21150580');fall.addColorStop(.85,'#fff9ee24');fall.addColorStop(1,'#38251635')
     c.fillStyle=fall;c.fillRect(0,0,width,l)
   },1,1,74)
   floor.rotation.x=-Math.PI/2
   surface(x,d,y+1.783,width,3.482,c=>{
     k.gradient(c,width,3.482,color,'#261f18')
     for(let i=0;i<width;i+=.132){
       c.fillStyle=k.random()>.4?'#fffff10a':'#00000013';c.fillRect(i,0,.118,3.482)
     }
     txt(c,name,width/2,1.37,.596,width*.746,'#f2ddb5')
   },1,1,125)
 }
 for(let j=0;j<4;j++){
   k.box(k.dark,11.537,4.132+j*1.643,base+2.489,.161,1.605,1.077)
   k.box(k.ivory,11.447,4.132+j*1.643,base+2.489,.026,1.534,.996)
   for(let i=0;i<5;i++)k.box(i===0?k.green:k.grey,11.426,4.132+j*1.643,base+2.816-i*.172,.021,1.366,i?.037:.145)
 }
 for(const x of [15.592,18.107]){
   k.box(k.dark,x,10.303,base+1.277,.516,.106,.367)
   k.box(k.silver,x,10.332,base+1.091,.071,.081,.306)
 }
}
function interiors(k:RowKit){
 const {box,glass,silver,wood,dark,green,ivory,round}=k
 const crust=k.paint('#ca8236'),wheat=k.paint('#f4c580'),tomato=k.paint('#9b3926')
 for(const [u,d,b,t] of [...sandwich,...bread]){
   const deli=u===sandwich[0][0],isBread=u>split&&d<10
   box(u<split?green:wood,u,d,base+.424,b,t,.848)
   box(ivory,u,d,base+.881,b+.057,t+.046,.067)
   if(deli||isBread){
     const rows=deli?1:3
     for(let j=0;j<rows;j++){
       const h=base+.969+j*.267
       box(wood,u,d,h-.037,b,t,.042)
       const n=Math.floor(t/.413)
       for(let i=0;i<n;i++)for(const s of [-1,1]){
         const x=u+s*b*.216,z=d+(i+.5)*t/n-t/2
         box(deli?silver:dark,x,z,h+.012,b*.399,.359,.049)
         if(deli)box([tomato,k.leaf,ivory,k.gold][i%4],x,z,h+.056,b*.329,.311,.052)
         else for(const a of [-1,1])round((i+j)%2?wheat:crust,x,z+.077*a,h+.083,.081,.098)
       }
     }
     if(deli){
       box(glass,u-b/2,d,base+1.264,.027,t,.659)
       box(glass,u,d,base+1.605,b,t,.034)
       for(let i=0;i<6;i++)box(silver,u-b/2,d-t/2+t*i/5,base+1.25,.027,.026,.72)
     }
   }
 }
 for(const [u,d] of [...seating,...cafe,...dining]){
   const italian=dining.some(([a])=>a===u),y=italian?pasta:base,b=italian?1.576:.958
   box(italian?wood:ivory,u,d,y+.764,b,.891,.076)
   box(dark,u,d,y+.365,.184,.193,.731)
   for(const s of [-1,1])for(const a of italian?[-.41,.41]:[0]){
     const x=u+a
     box(dark,x,d+s*.827,y+.229,.172,.171,.458)
     box(italian?tomato:green,x,d+s*.827,y+.477,.492,.473,.083)
     box(wood,x,d+s*1.054,y+.699,.492,.065,.522)
     if(italian){
       round(ivory,x,d+s*.217,y+.822,.184,.029)
       round(s>0?tomato:wheat,x,d+s*.217,y+.854,.127,.038)
     }
   }
 }
 const [x,z,b,t]=service
 box(wood,x,z,pasta+.518,b,t,1.036)
 box(ivory,x,z,pasta+1.086,b+.046,t+.07,.101)
 for(const [u,d] of desks){
   box(wood,u,d,office+.766,2.576,1.026,.069)
   for(const s of [-1,1]){
     box(silver,u+s*1.145,d,office+.366,.058,.913,.731)
     box(dark,u+s*.626,d,office+1.067,.808,.073,.447)
     box(dark,u+s*.626,d,office+.898,.056,.082,.207)
     box(dark,u+s*.626,d+.91,office+.447,.515,.541,.093)
     box(dark,u+s*.626,d+1.149,office+.764,.515,.092,.626)
     round(silver,u+s*.626,d+.91,office+.201,.071,.402)
   }
 }
}
export function addMoirita(world:Group){
 const k=createRowKit(world,moiritaRow)
 const side=createRowKit(world,{x:moiritaRow.x,z:moiritaRow.z,ax:1,az:0,width:1})
 const [x,z]=point20(core,0),wing=createRowKit(world,{x,z,ax:1,az:0,width:1})
 const kits=[k,side,wing]
 shell(k);finishes(k);interiors(k);front20(k,side,wing)
 for(const m of kits){m.g.name=shop20.name;m.f.attach(m.g)}
 return {dispose(){for(const m of kits){world.remove(m.g);for(const r of m.resources)r.dispose()}}}
}
