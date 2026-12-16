import type {Group} from 'three'
import {createRowKit,type RowKit} from './ku-anam138'
import {teaFront,menu} from './chamsari-tea-front'
import {teaRow,shop17,w,l,point17,y,upper,split,stairs,core,start,end,steps,run,levelAt,tables,kiosks,counters} from './chamsari-tea-layout'

function masonry(k:RowKit,b:number,z:number,width:number,h:number,red=false){
 k.surface(b,-.011,z,width,h,c=>{
   const tones=red?['#783831','#853d35','#893c39','#703330']:['#855f52','#b08071','#987363','#a47366','#b58c73','#765749']
   c.fillStyle=red?'#a37665':'#d6c5b1';c.fillRect(0,0,width,h)
   for(let j=0;j<h/.08;j++)for(let i=-j%2*.117;i<width;i+=.234){
     c.fillStyle=tones[Math.floor(k.random()*tones.length)]
     c.fillRect(i,j*.08,.226,.072)
     c.fillStyle='#f7d6a629';c.fillRect(i,j*.08,.222,.012)
   }
 },1,1,red?74:134)
}
function top(k:RowKit,side:RowKit,north:RowKit){
 const {box,surface,dark,slate,silver}=k
 const roof=y+7.962
 box(slate,w/2,l/2,roof,w+.123,l+.089,.178)
 box(k.wall,w/2,l-.088,(y+roof)/2,w,.176,roof-y)
 for(const u of [.076,w-.076])box(k.wall,u,l/2,(y+roof)/2,.152,l,roof-y)
 for(const m of [side,north])masonry(m,l/2,(y+roof)/2,l,roof-y,true)
 for(const [u,b] of [[.152,.304],[split,.315],[w-.169,.338]]){
   box(k.wall,u,.129,upper+2.169,b,.258,4.338)
   masonry(k,u,upper+2.169,b,4.338)
 }
 box(k.wall,w/2,.128,roof-.259,w,.256,.419)
 masonry(k,w/2,roof-.259,w,.419)
 for(const [u,b] of [[2.288,3.96],[6.689,4.174]]){
   for(const s of [-1,1])box(dark,u+s*(b/2-.031),.081,upper+1.976,.062,.109,3.948)
   box(dark,u,.082,upper+.063,b,.113,.126)
   surface(u,.014,upper+1.997,b-.028,3.866,c=>{
     k.gradient(c,b,3.866,'#8d9695','#29312f')
     c.fillStyle='#c9d3d2';c.fillRect(0,0,b,1.989)
     c.fillStyle='#b2bcbd';c.fillRect(0,1.991,b/2,1.384)
     for(let j=0;j<143;j++){
       c.fillStyle='#53565519';c.fillRect(0,j*.024,j<81?b:b/2,.006)
     }
     c.fillStyle='#a8ceee26';c.beginPath();c.moveTo(0,2.97);c.lineTo(b,.665);c.lineTo(b,.991);c.lineTo(0,3.301);c.fill()
     c.fillStyle='#ffffff24';c.fillRect(b*.756,0,b*.074,3.866)
   },1,1,145)
   box(silver,u,-.009,upper+1.973,.033,.054,3.941)
   box(slate,u,-.009,upper+1.961,b,.036,.034)
   box(k.silver,u,-.051,roof-.506,b+.086,.21,.104)
   box(k.glass,u,.148,upper+1.231,b,.023,2.308)
   box(k.ivory,u,.141,upper+3.029,b,.036,1.822)
   box(k.ivory,u-b/4,.17,upper+1.431,b/2,.035,1.397)
   box(silver,u,.176,upper+1.063,.036,.066,2.126)
   for(let j=0;j<14;j++)box(silver,u,.168,upper+2.158+j*.119,b,.024,.011)
   box(k.silver,u,.167,upper+.931,b,.043,.048)
 }
 box(k.ivory,w-.146,-.683,roof-.624,.158,1.376,.699)
 side.surface(-.688,-.02,roof-.624,1.335,.629,c=>{
   c.fillStyle='#eee7db';c.fillRect(0,0,1.335,.629)
   k.lettering(c,'Gong cha',.667,.305,.257,1.242,'#60312f')
 })
}
function interior(k:RowKit){
 const {box,dark,slate,silver,wood,ivory,lamp,round}=k
 const walnut=k.paint('#754531'),rose=k.paint('#9b2d34')
 box(k.tile,w/2,l/2,y-.218,w,l,.436)
 box(ivory,split,.5*l,y+1.739,.152,l,3.478)
 box(k.wall,core/2,l/2,upper-.107,core,l,.214)
 box(k.wall,stairs,(l+end)/2,upper-.107,w-core,l-end,.214)
 box(slate,core,(end+start)/2,y+1.727,.125,end-start,3.454)
 box(wood,core,start/2,upper+.49,.057,start,.98)
 for(let i=0;i<steps;i++){
   const d=start+run*(i+.5),h=levelAt(d)
   box(i%2?k.tile:slate,stairs,d,h-.098,w-core,run,.196)
   box(silver,stairs,d-.107,h+.004,w-core,.018,.009)
   if(!(i%2))box(slate,core,d,upper+.48,.027,.032,.96)
 }
 box(wood,core,end/2,upper+.966,.075,end,.075)
 k.f.box(silver,w-.214,y+(upper-y)/2+.977,-(start+end)/2,Math.hypot(upper-y,end-start),.051,.048,Math.PI/2,Math.atan2(upper-y,end-start))
 for(const [u,d,a,b] of counters){
   box(u<split?wood:walnut,u,d,y+.501,a,b,1.002)
   box(ivory,u,d,y+1.036,a+.029,b+.029,.071)
   const n=Math.floor(a/.21)
   for(let i=0;i<n;i++)box(k.slate,u-a/2+i*.21,d-b/2-.013,y+.511,.012,.023,.932)
   for(let i=0;i<4;i++){
     const q=u+(i-1.5)*.188
     round(i%2?rose:ivory,q,d,y+1.208,.064,.267)
     round(dark,q,d,y+1.346,.068,.018)
   }
 }
 for(const [u,d] of [[1.056,3.841],[5.154,7.092]]){
   box(slate,u,d,y+1.295,.069,.074,.469)
   box(dark,u,d,y+1.526,.601,.097,.373)
   k.surface(u,d-.056,y+1.526,.558,.328,c=>{
     k.gradient(c,.558,.328,'#262129','#373337')
     k.lettering(c,u<split?'CAFE GATE':'Gong cha',.279,.123,.081,.518,u<split?'#fac838':'#f2e6db')
     k.lettering(c,'주문 · 결제',.279,.242,.048,.436,'white')
   })
 }
 for(const [u,d,a,b] of kiosks){
   box(slate,u,d,y+.519,a*.681,b*.516,1.038)
   box(dark,u,d,y+1.319,a,.153,.772)
   menu(k,u,d-.087,y+1.319,a-.058,.702,u<split?'Cafe gate':'Gong cha',2)
   box(dark,u,d,y+.063,a,b,.126)
 }
 for(const [u,d,b] of [[2.23,5.213,4.185],[5.996,8.089,2.992]]){
   box(walnut,u,d,y+1.661,b,.29,3.322)
   const drinks=u<split?['Coffee','Latte','Ade','Tea','Season']:['Milk Tea','Fruit Tea','Tea','Latte','Season']
   for(const [j,drink] of drinks.entries())menu(k,u+(j-2)*b/5,d-.166,y+2.169,b/5-.036,.946,drink,j)
   box(silver,u,d-.252,y+1.168,b,.399,.057)
   for(let j=0;j<11;j++)round(j%2?wood:k.green,u+(j-5)*b/12,d-.256,y+1.337,.06,.286)
 }
 for(const [u,d] of tables){
   box(wood,u,d,upper+.736,1.148,.818,.078)
   box(dark,u,d,upper+.348,.102,.136,.696)
   box(dark,u,d,upper+.042,.557,.456,.084)
   for(const s of [-1,1]){
     box(walnut,u,d+s*.752,upper+.42,.586,.449,.076)
     box(walnut,u,d+s*.947,upper+.651,.586,.063,.489)
     for(const a of [-1,1])box(dark,u+a*.194,d+s*.751,upper+.193,.036,.348,.386)
     round(s<0?ivory:rose,u+s*.223,d+s*.142,upper+.886,.078,.222)
     round(dark,u+s*.223,d+s*.142,upper+1.08,.009,.184)
   }
 }
 for(const u of [1.444,3.632,5.859])for(const d of [1.463,4.643,7.383]){
   round(slate,u,d,upper+3.618,.016,1.47)
   round(walnut,u,d,upper+2.866,.201,.173)
   round(lamp,u,d,upper+2.763,.178,.046)
   box(lamp,u,d,y+3.278,1.204,.209,.058)
 }
}
export function addTea(world:Group){
 const k=createRowKit(world,teaRow)
 const face=(u:number,d:number,ax:number)=>{
   const [x,z]=point17(u,d)
   return createRowKit(world,{x,z,ax,az:0,width:1})
 }
 const side=face(w,0,1),north=face(0,l,-1),blade=face(split+.035,-.46,1),reverse=face(split-.035,-.46,-1)
 interior(k);top(k,side,north);teaFront(k,blade,reverse)
 const kits=[k,side,north,blade,reverse]
 for(const m of kits){m.g.name=shop17.name;m.f.attach(m.g)}
 return {dispose(){for(const m of kits){world.remove(m.g);for(const r of m.resources)r.dispose()}}}
}
