import type {RowKit} from './ku-anam138'
import {core,w,l,mid,y,dining,studio,door} from './chamsari-polaris-layout'

type C=CanvasRenderingContext2D
function ellipse(c:C,x:number,z:number,a:number,b:number,color:string){
 c.fillStyle=color;c.beginPath();c.ellipse(x,z,a,b,0,0,Math.PI*2);c.fill()
}
function glasses(c:C,x:number,z:number,r:number,color:string){
 c.strokeStyle=color;c.lineWidth=.149*r
 for(const s of [-1,1]){
   c.beginPath();c.ellipse(x+s*r*1.162,z,r,.872*r,0,0,Math.PI*2);c.stroke()
 }
 c.fillStyle=color;c.fillRect(x-r*.203,z-r*.284,r*.406,r*.187)
}
function portrait(c:C,a:number,z:number,b:number,h:number,shade:string,shades:boolean){
 c.save();c.translate(a,z);c.scale(b,h);c.beginPath();c.rect(0,0,1,1);c.clip()
 c.fillStyle=shades?'#dbcac6':'#7394a7';c.fillRect(0,0,1,1)
 ellipse(c,.471,.434,.244,.357,'#25232c')
 ellipse(c,.501,.898,.493,.414,shade)
 ellipse(c,.48,.341,.144,.184,shades?'#c79986':'#9fb2ba')
 ellipse(c,.436,.182,.158,.054,'#272637')
 c.fillStyle='#5f3644';c.fillRect(.422,.435,.111,.019)
 if(shades){
   for(const x of [.397,.562])ellipse(c,x,.333,.074,.042,'#090d15')
   glasses(c,.48,.333,.068,'#15161b')
   c.fillStyle='#ffffffce';c.font='italic .25px cursive';c.textAlign='center';c.fillText('Ray-Ban',.5,.863,.94)
 }else for(const x of [.416,.546])ellipse(c,x,.335,.022,.011,'#24303b')
 c.restore()
}
function bricks(k:RowKit,u:number,z:number,b:number,h:number){
 k.surface(u,-.014,z,b,h,c=>{
   c.fillStyle='#a97a65';c.fillRect(0,0,b,h)
   const tones=['#ad614d','#994e3f','#bc6c57','#a95644','#994638','#ae604d']
   for(let j=0;j<h/.078;j++)for(let i=-(j%2)*.109;i<b;i+=.218){
     c.fillStyle=tones[Math.floor(k.random()*tones.length)]
     c.fillRect(i,j*.078,.209,.071);c.fillStyle='#57191f35';c.fillRect(i,j*.078+.061,.209,.011)
   }
   const g=c.createLinearGradient(0,0,0,h)
   g.addColorStop(0,'#300c131a');g.addColorStop(.52,'#7f413700');g.addColorStop(1,'#38161b44')
   c.fillStyle=g;c.fillRect(0,0,b,h)
 },1,1,103)
}
function optical(k:RowKit){
 const {box,surface,lettering:t,slate,dark,silver}=k
 const lead=k.paint('#3a3a46')
 box(lead,core/2,.026,y+2.993,core,.337,1.364)
 for(const u of [.258,core-.287]){
   box(lead,u,.058,y+1.153,.544,.264,2.317)
   k.round(silver,u,-.133,y+1.959,.057,.342)
 }
 surface(3.025,-.158,y+2.871,5.902,1.048,c=>{
   k.gradient(c,5.902,1.048,'#373641','#494754')
   for(let i=0;i<6;i++){c.fillStyle='#19162529';c.fillRect(.381+i*1.085,0,.009,1.048)}
   t(c,'POLARIS OPTICAL',2.961,.626,.268,3.325,'#0d0b11')
   t(c,'POLARIS OPTICAL',2.931,.596,.265,3.325,'#e7dac2')
 })
 for(const [a,b] of [[.533,door-.625],[door+.625,core-.537]]){
   box(k.glass,(a+b)/2,.014,y+1.169,b-a,.038,2.252)
   box(dark,(a+b)/2,-.024,y+.073,b-a,.097,.146)
 }
 for(const u of [.537,1.631,door-.642,door+.642,core-.549])box(slate,u,-.054,y+1.162,.069,.114,2.324)
 box(dark,door-.565,1.177,y+1.098,.059,.086,2.196)
 box(k.glass,door-.565,.631,y+1.125,.017,1.118,2.171)
 box(silver,door-.494,1.063,y+1.027,.04,.06,.604)
 surface(1.111,-.116,y+1.596,1.032,.573,c=>{
   c.fillStyle='#dee1df';c.fillRect(0,0,1.032,.573);t(c,'PROJEKT PRODUKT',.516,.286,.078,.922,'#191c22')
 })
 surface(1.111,-.118,y+.713,.957,1.057,c=>portrait(c,0,0,.957,1.057,'#662737',true))
 surface(2.327,-.096,y+.931,1.187,1.399,c=>{
   for(const [j,s] of ['ZEISS','International Student','Discount','고려대 국제생','특별 할인'].entries())
     t(c,s,.593,.149+j*.243,j?.108:.176,1.087,'white')
 },.998)
 surface(4.908,-.043,y+1.247,.747,.747,c=>{
   c.strokeStyle='#eee';c.lineWidth=.012
   for(const r of [.292,.338]){c.beginPath();c.arc(.373,.373,r,0,Math.PI*2);c.stroke()}
   glasses(c,.373,.373,.107,'white');t(c,'POLARIS',.373,.182,.063,.371,'white')
 },.998)
 surface(core-.262,-.096,y+1.559,.354,.291,c=>{
   c.fillStyle='#182349';c.fillRect(0,0,.354,.291)
   t(c,'고려대로24길',.177,.063,.037,.312,'white');t(c,'15',.177,.184,.167,.253,'white')
 })
}
function stairFront(k:RowKit){
 const {box,dark,surface,lettering:t}=k
 const b=w-core,oak=k.paint('#493732')
 box(oak,mid,-.057,y+2.953,b,.326,1.662)
 surface(mid,-.229,y+2.953,b,1.662,c=>{
   for(let i=0;i<5;i++){
     c.fillStyle=i%2?'#423736':'#4d3b37';c.fillRect(0,i*.333,b,.333)
     c.fillStyle='#221d20';c.fillRect(0,i*.333,b,.017)
     for(let n=0;n<162;n++){c.fillStyle='#13080817';c.fillRect(k.random()*b,(i+k.random())*.333,.074+k.random()*.452,.014)}
   }
 })
 for(const s of [-1,1])box(oak,mid+s*.629,-.297,y+3.541,1.379,.159,.149,-s*.324)
 box(k.red,mid,-.365,y+2.916,1.439,.313,.398)
 surface(mid,-.534,y+2.916,1.438,.397,c=>{
   k.gradient(c,1.438,.397,'#fe4929','#df361b')
   t(c,'DUMP',.374,.162,.231,.672,'#17131a');t(c,'Dance',1.241,.238,.059,.221,'#151417');t(c,'Studio',1.241,.319,.061,.224,'#151417')
 })
 for(const s of [-1,1])box(s===1?k.ivory:dark,mid+s*1.323,.05,y+1.094,.294,.269,2.188)
 surface(w-.171,-.096,y+1.096,.332,2.163,c=>{
   c.fillStyle='#e2d2c0';c.fillRect(0,0,.332,2.163)
   t(c,'덮밥 / 곱창 / 술',.166,.238,.05,.308,'#47332a')
   Array.from('한술식당').forEach((s,i)=>t(c,s,.166,.639+i*.364,.182,.251,'#3a2722'))
 })
 box(k.ivory,mid,.036,y+2.217,b,.106,.192)
 box(dark,mid,.091,y+2.978,b,.191,1.328)
 box(k.slate,mid,.789,y+2.658,b,1.544,.083)
 box(k.lamp,mid,.775,y+2.608,.769,.154,.022)
 box(dark,mid,1.776,y+1.146,.082,.061,2.292)
 surface(mid,1.776-.041,y+1.513,.241,.957,c=>{
   c.fillStyle='#982717';c.fillRect(0,0,.241,.957)
   for(const [j,t] of ['연','습','실','↓'].entries())k.lettering(c,t,.121,.147+j*.218,.154,.18,'white')
 })

 surface(mid,-.029,y+2.171,2.104,.183,c=>{
   c.fillStyle='#eddfcc';c.fillRect(0,0,2.104,.183);t(c,'한 술 식 당    ·    2F',1.052,.088,.109,1.727,'#2c1912')
 })
 box(dark,8.881,-.561,y+.579,.534,.518,1.348)
 surface(8.881,-.831,y+.608,.522,1.318,c=>{
   c.fillStyle='#f9efe8';c.fillRect(0,0,.522,1.318);t(c,'한술식당',.261,.109,.083,.472,'#493032')
   for(let i=0;i<10;i++){
     const a=.144+i%2*.237,z=.331+Math.floor(i/2)*.212
     ellipse(c,a,z,.092,.084,'#795742');ellipse(c,a,z,.077,.069,'#ca7939');ellipse(c,a,z,.039,.032,'#fae8ae')
   }
 })
}
function upper(k:RowKit){
 const {box,dark,slate,surface,lettering:t}=k
 bricks(k,core/2,y+8.468,core,9.572)
 box(slate,3.139,-.064,dining+1.096,5.317,.131,2.233)
 surface(3.139,-.144,dining+1.196,5.163,1.799,c=>{
   k.gradient(c,5.163,1.799,'#22212a','#484148')
   c.fillStyle='#1f202d';c.fillRect(0,1.283,5.163,.52)
   for(let i=0;i<6;i++){
     const a=.384+i*.829
     c.fillStyle='#1a161b';c.fillRect(a,0,.011,.54)
     ellipse(c,a,.544,.071,.115,'#ffc377');ellipse(c,a,.563,.026,.081,'#fff3c7')
     c.fillStyle='#c4bcb5';c.fillRect(a-.116,1.136,.107,.139);c.fillRect(a+.057,1.051,.079,.221)
   }
   c.fillStyle='#cedeee25';c.beginPath();c.moveTo(2.7,.73);c.lineTo(5.163,.084);c.lineTo(5.163,.788);c.lineTo(2.7,1.183);c.fill()
 })
 box(dark,3.139,-.164,dining+1.126,.073,.062,2.076)
 box(slate,core/2,-.195,dining+.032,core,.536,.121)
 for(let j=0;j<5;j++)box(k.lamp,.582+j*1.154,-.348,dining-.041,.261,.069,.033)
 box(k.ivory,core/2,-.119,dining+2.736,core,.277,1.404)
 surface(core/2,-.266,dining+2.736,core,1.404,c=>{
   k.gradient(c,core,1.404,'#d6cbcc','#e1d6cd')
   c.fillStyle='#332c2c';c.font='.548px serif';c.textBaseline='middle';c.fillText('한 술 식 당',3.235,.758,2.465)
   t(c,'고대안암점',2.751,.801,.141,.743,'#584b49')
 })
 for(let i=0;i<4;i++){
   const a=1.146+i*1.271
   box(k.silver,a,-.054,studio+1.081,1.271,.115,1.983)
   surface(a,-.119,studio+1.081,1.199,1.903,c=>{
     k.gradient(c,1.199,1.903,'#70919a','#b3c6c2')
     if(i===1||i===2)portrait(c,.04,.316,1.119,1.551,i===1?'#3a596f':'#886676',false)
     for(let j=0;j<40;j++){c.fillStyle='#1936440d';c.fillRect(j*.03,0,.014,1.903)}
   })
 }
 box(k.ivory,2.923,-.113,studio+2.816,3.817,.227,.883)
 surface(2.923,-.235,studio+2.816,3.817,.883,c=>{
   k.gradient(c,3.817,.883,'#dedfe0','#bdbfc1')
   t(c,'선영아 촬영해',1.653,.344,.368,2.779,'#24212a')
   t(c,'여권 · 증명 · 취업 · 웨딩스냅',1.832,.707,.139,2.798,'#9a4a35')
   c.fillStyle='#443a37';c.fillRect(3.147,.192,.516,.339);ellipse(c,3.394,.361,.142,.134,'#9d9a8f');ellipse(c,3.394,.361,.103,.099,'#383538')
 })
 box(dark,3.154,-.033,y+11.965,4.579,.077,.946)
 for(let j=0;j<4;j++)box(slate,1.455+j*1.128,-.086,y+11.964,1.078,.048,.857)
 const u=mid-.216
 bricks(k,mid,y+8.516,w-core,9.551)
 box(dark,u,-.081,y+7.855,1.924,.171,8.456)
 for(let j=0;j<7;j++){
   surface(u,-.175,y+4.324+j*1.163,1.799,1.111,c=>{
     k.gradient(c,1.799,1.111,j<3?'#4c5863':'#718fa7','#a6bbcc')
     c.fillStyle='#42475665';c.fillRect(.09,.206,.554,.921);c.fillRect(1.222,.072,.421,1.047)
   })
   box(slate,u,-.204,y+4.324+j*1.163,.052,.064,1.139)
 }
 surface(u,-.182,y+12.389,1.877,1.177,c=>{
   ellipse(c,.938,1.089,.927,1.048,'#262933');ellipse(c,.938,1.089,.852,.968,'#9ab9c7')
   c.fillStyle='#252535';c.fillRect(.906,.115,.059,1.008)
 },.998)
}
export function polarisFront(k:RowKit,north:RowKit,south:RowKit,blade:RowKit,reverse:RowKit){
 optical(k);stairFront(k);upper(k)
 for(const m of [north,south]){
   bricks(m,l/2,y+6.605,l,13.21)
   for(const h of [dining,studio,y+10.716]){
     m.box(k.dark,l/2,-.046,h+1.431,6.222,.105,1.574)
     for(let j=0;j<5;j++)m.box(k.slate,l/2+(j-2)*1.223,-.118,h+1.431,1.17,.056,1.463)
     m.box(k.green,l/2,-.322,h+2.311,6.594,.706,.071)
   }
 }
 for(let i=0;i<3;i++){
   const d=l-1.126,z=y+.596+i*.781
   north.box(k.ivory,d,-.213,z,1.016,.392,.683)
   north.surface(d,-.418,z,.965,.631,c=>{
     c.fillStyle='#ccc9c1';c.fillRect(0,0,.965,.631)
     ellipse(c,.342,.314,.284,.284,'#484847')
     c.strokeStyle='#98978c';c.lineWidth=.012
     for(let j=1;j<12;j++){c.beginPath();c.arc(.342,.314,.023*j,0,Math.PI*2);c.stroke()}
     north.lettering(c,'AC',.802,.111,.083,.208,'#325898')
   })
 }
 for(let i=0;i<3;i++){
   north.surface(l-2.566-i*1.128,-.037,y+1.327,1.064,1.436,c=>{
     portrait(c,0,0,1.064,1.436,i===0?'#38263b':'#322828',true)
   })
 }
 north.box(k.silver,l-1.719,-.112,y+1.204,.044,.047,2.672)
 for(const [z,t,h,black] of [[5.171,'안경·콘택트',2.851,true],[8.011,'한술식당',2.54,false],[10.634,'사진관',2.231,false]] as const){
   k.box(black?k.dark:k.ivory,w-.155,-.721,y+z,.194,1.138,h)
   for(const m of [blade,reverse])m.surface(0,0,y+z,1.133,h,c=>{
     c.fillStyle=black?'#202025':'#eee2de';c.fillRect(0,0,1.133,h)
     if(black)glasses(c,.567,.356,.168,'#ccb977')
     Array.from(t).forEach((s,i)=>m.lettering(c,s,.565,.741+i*.354,.275,.615,black?'white':'#392f33'))
   })
 }
}
