import {stairShell,displays} from './chamsari-stair'
import * as building from './chamsari-polaris-layout'
import type {Group} from 'three'
import {createRowKit,type RowKit} from './ku-anam138'
import {polarisFront} from './chamsari-polaris-front'
import {polarisRow,point15,shop15,w,l,core,mid,y,basement,dining,studio,cases,tables,photo} from './chamsari-polaris-layout'

function structure(k:RowKit){
 const {box,slate,dark}=k,roof=y+13.238
 box(slate,w/2,l/2,roof,w+.118,l+.113,.152)
 box(k.wall,5.143,6.665,roof+1.159,6.57,6.583,2.323)
 box(slate,5.143,6.665,roof+2.372,6.694,6.741,.127)
 for(let i=0;i<6;i++)box(dark,2.457+i*1.077,3.349,roof+1.283,.994,.058,1.786)
 stairShell(k,building,roof)
 k.surface(mid,8.933,dining+1.453,2.503,.677,c=>{
   c.fillStyle='#eedec9';c.fillRect(0,0,2.503,.677)
   k.lettering(c,'←  한 술 식 당',1.253,.21,.217,1.963,'#352918')
   k.lettering(c,'3F   선영아 촬영해  →',1.253,.504,.157,1.827,'#382025')
 })
}
function interior(k:RowKit){
 const {box,round,dark,wood,ivory,slate,lamp,silver}=k
 displays(k,cases,y)
 k.surface(3.032,l-.158,y+1.884,4.158,.951,c=>{
   k.gradient(c,4.158,.951,'#31323a','#1c1b23')
   k.lettering(c,'POLARIS OPTICAL',2.079,.459,.323,3.836,'#f4e6cb')
 })
 for(const u of [.262,core-.264])for(let j=0;j<4;j++){
   box(wood,u,4.657,y+1.237+j*.243,.412,6.817,.043)
   for(let i=0;i<17;i++)box(i%2?dark:silver,u,1.521+i*.389,y+1.297+j*.243,.157,.281,.075)
 }
 box(wood,2.963,.559,dining+.956,5.451,.861,.113)
 for(let i=0;i<6;i++){
   round(slate,.861+i*.85,1.421,dining+.331,.072,.664);round(wood,.861+i*.85,1.421,dining+.672,.219,.102)
   round(k.gold,.861+i*.85,.673,dining+2.416,.104,.239)
 }
 for(const [u,d] of tables){
   box(wood,u,d,dining+.739,1.44,.911,.079)
   box(dark,u,d,dining+.352,.224,.397,.704)
   for(const a of [-1,1])for(const b of [-1,1]){
     box(wood,u+a*.346,d+b*.752,dining+.424,.531,.432,.084)
     box(wood,u+a*.346,d+b*.936,dining+.642,.53,.057,.481)
     box(slate,u+a*.346,d+b*.752,dining+.2,.133,.109,.401)
     round(ivory,u+a*.348,d+b*.217,dining+.834,.145,.111)
     round(k.gold,u+a*.348,d+b*.217,dining+.896,.116,.019)
   }
 }
 box(wood,3.014,9.589,dining+.503,5.697,1.177,1.006)
 box(k.tile,3.014,9.589,dining+1.028,5.76,1.256,.059)
 for(let j=0;j<14;j++){
   const u=.611+j*.371
   round(j%3?k.green:wood,u,9.652,dining+1.219,.069,.314)
   round(j%3?k.green:wood,u,9.652,dining+1.425,.037,.101)
   round(ivory,u,9.652,dining+1.239,.071,.12)
 }
 for(const a of [1.349,4.598])for(const d of [3.161,5.812]){
   round(dark,a,d,dining+2.751,.012,.957)
   round(wood,a,d,dining+2.274,.209,.149)
   round(lamp,a,d,dining+2.171,.122,.067)
 }
 k.surface(3.024,l-.166,dining+1.892,4.3,.993,c=>{
   c.fillStyle='#ebdfd2';c.fillRect(0,0,4.3,.993)
   k.lettering(c,'한 술 식 당',2.15,.318,.318,2.682,'#312316')
   k.lettering(c,'치즈닭갈비 덮밥     간장소고기 덮밥     곱창 덮밥',2.15,.714,.154,3.957,'#634630')
 })
 box(k.silver,1.056,1.246,studio+.361,1.482,1.676,.722)
 box(ivory,2.921,9.697,studio+1.536,5.349,.672,3.072)
 for(const [i,[u,d]] of photo.slice(1,4).entries()){
   round(slate,u,d,studio+(i===1?.33:.662),.033,i===1?.66:1.324)
   round(dark,u,d,studio+.029,.307,.058)
   if(i===0){box(dark,u,d,studio+1.386,.396,.213,.233);box(silver,u,d+.139,studio+1.397,.137,.157,.141)}
   if(i===1)round(wood,u,d,studio+.664,.286,.106)
   if(i===2){box(dark,u,d,studio+1.54,.814,.232,1.129);box(lamp,u,d-.122,studio+1.541,.779,.022,1.082)}
 }
 box(dark,.716,5.816,basement+.346,.908,4.192,.692)
 box(dark,5.449,2.462,basement+.613,.729,1.512,1.226)
 for(let i=0;i<5;i++){
   box(silver,.863+i*1.085,9.344,basement+1.276,1.053,.082,2.552)
   box(slate,.863+i*1.085,9.289,basement+.133,1.054,.047,.266)
 }
 k.surface(3.081,9.258,basement+1.724,2.453,.824,c=>{
   c.fillStyle='#e14424';c.fillRect(0,0,2.453,.824);k.lettering(c,'DUMP',1.222,.392,.537,2.053,'#17171b')
 })
 for(const h of [basement,y,dining,studio])for(const u of [1.379,4.578])for(const d of [1.987,4.867,7.87])
   box(lamp,u,d,h+2.914,1.872,.137,.051)
}
function parking(k:RowKit){
 const {box,slate}=k
 box(slate,-5.807,.176,y+1.279,.357,.398,2.943)
 box(slate,-2.986,.176,y+2.614,5.972,.398,.757)
 k.surface(-2.986,-.029,y+2.614,5.972,.757,c=>{
   c.fillStyle='#896660';c.fillRect(0,0,5.972,.757)
   for(let i=0;i<3401;i++){
     c.fillStyle=i%2?'#efd4ae77':'#31222766';c.fillRect(k.random()*5.972,k.random()*.757,.021,.013)
   }
   for(const s of [-1,1]){
     c.beginPath();c.ellipse(5.39+s*.202,.381,.181,.193,0,0,Math.PI*2);c.strokeStyle='#f7eedb';c.lineWidth=.036;c.stroke()
   }
 })
 box(k.tile,-2.946,l-.113,y+1.091,5.884,.226,2.482)
 for(let j=0;j<8;j++)box(k.silver,-2.946,l-.247,y+.189+j*.242,5.715,.051,.052)
}
export function addPolaris(world:Group){
 const k=createRowKit(world,polarisRow)
 function face(u:number,d:number,ax:number){
   const [x,z]=point15(u,d)
   return createRowKit(world,{x,z,ax,az:0,width:1})
 }
 const north=face(0,l,-1),south=face(w,0,1),blade=face(w-.047,-.721,1),reverse=face(w-.264,-.721,-1)
 structure(k);interior(k);parking(k);polarisFront(k,north,south,blade,reverse)
 const kits=[k,north,south,blade,reverse]
 for(const m of kits){m.g.name=shop15.name;m.f.attach(m.g)}
 return {dispose(){for(const m of kits){world.remove(m.g);for(const r of m.resources)r.dispose()}}}
}
