import type {RowKit} from './ku-anam138'
import {back,l,w,base,jeon,study,lobby,reading,roof,flights} from './chamsari-insaeng-layout'
import {crown} from './chamsari-insaeng-front'

export function alley24(k:RowKit,side:RowKit){
 const {box,dark,grey,ivory,silver,wall,surface,lettering:txt}=side
 const blue=k.paint('#153b72'),gold='#e4aa47'
 const center=(back+l)/2
 // Brick return at the downhill corner, with the projecting tavern emblem above.
 box(k.wood,1.498,.074,base+3.078,3.338,.326,1.569)
 surface(1.498,-.099,base+3.078,3.332,1.559,c=>{
   c.fillStyle='#b99988';c.fillRect(0,0,3.332,1.559)
   for(let i=0;i<21;i++)for(let j=0;j<12;j++){
     c.fillStyle=['#873e2b','#954933','#a05541','#894433'][Math.floor(k.random()*4)]
     c.fillRect(j*.279,.077*i,.268,.067)
   }
 })
 box(dark,1.443,-.151,base+3.09,2.897,.099,.493)
 surface(1.443,-.213,base+3.09,2.89,.627,c=>{
   txt(c,'◎ 인생설렁탕',1.445,.31,.512,2.84,'#fff0d3')
 },.997)
 k.box(wall,w-.916,.401,jeon+1.759,1.831,.792,3.518)
 glazingCorner()
 function glazingCorner(){
   box(dark,.658,-.048,jeon+.921,1.288,.122,1.786)
   box(side.glass,.658,-.134,jeon+.921,1.172,.074,1.629)
   box(grey,.658,-.177,jeon+.921,.039,.063,1.677)
   box(dark,1.559,-.033,jeon+2.389,3.174,.234,.413)
   surface(1.543,-.173,jeon+2.389,3.116,1.271,c=>{
     for(const [x,y,r,col] of [[.72,.636,.621,'#342f2d'],[.72,.636,.586,'#ede4cf'],[.639,.57,.283,'#e7ac3e']] as const){
       c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,7);c.fill()
     }
     txt(c,'전',.779,.814,.328,.481,'#37251a')
     txt(c,'땡전집',2.174,.632,.488,1.583,'#d27786')
   },.997)
 }
 box(wall,(back+.863)/2,.108,(study+roof)/2,back-.863,.212,roof-study)
 box(wall,.433,.144,(study+roof)/2,.871,.282,roof-study)
 box(wall,(back+.89)/2,1.806,(base+study)/2,back-.89,.221,study-base)
 surface((back+.885)/2,1.683,jeon+1.691,back-.885,3.471,c=>{
   k.gradient(c,back-.885,3.471,'#ded2b7','#b8a184')
   for(let i=0;i<480;i++){
     c.fillStyle=i%2?'#4c382705':'#eee3bf0c';c.fillRect(k.random()*9.627,0,.029,.166+3.205*k.random())
   }
   for(const [x,y,b,t] of [[.284,.474,2.174,2.381],[3.318,.566,1.759,.984],[6.622,1.053,2.081,1.422]]){
     c.fillStyle='#774836';c.fillRect(x,y,b,t);c.fillStyle='#d3cdc1';c.fillRect(x+.046,y+.04,b-.092,t-.08)
     txt(c,'신라의 달밤',x+b/2,y+.396,.32,b-.117,'#453832')
   }
   c.fillStyle='#272429';c.fillRect(1.833,.545,.473,.576)
 })
 for(let i=0;i<4;i++){
   const d=2.191+i*2.077,y=base+1.631+i*.317
   box(ivory,d,.909,y,1.549,.736,1.134)
   surface(d,.528,y,1.531,1.107,c=>{
     c.fillStyle='#d5d2c9';c.fillRect(0,0,1.531,1.107)
     c.fillStyle='#414441';c.beginPath();c.arc(.546,.542,.467,0,7);c.fill()
     c.strokeStyle='#aaaba5';c.lineWidth=.012
     for(let j=0;j<16;j++){c.beginPath();c.arc(.546,.542,.062+j*.027,0,7);c.stroke()}
     txt(c,'LG',1.254,.195,.166,.398,'#bd3056')
   })
   side.round(grey,d+.584,1.362,y+1.106,.103,1.574)
   box(grey,d+.584,1.487,y+1.879,.232,.48,.218)
 }
 for(let j=0;j<70;j++){
   const d=.969+j*.137
   box(dark,d,.065,base+1.388+.119*d,.042,.059,2.835)
 }
 for(const y of [.284,1.348,2.776])box(dark,5.682,.059,base+y+.671,9.733,.087,.065,.118)
 for(let j=0;j<4;j++)box(dark,5.556,.123,base+3.306+j*.234,10.272,.029,.024,.133+j*.032)
 for(const y of [study+1.478,reading+1.566]){
   box(grey,5.278,-.021,y,1.572,.133,1.134)
   surface(5.278,-.096,y,1.496,1.039,c=>{
     c.fillStyle='#343743';c.fillRect(0,0,1.496,1.039)
     for(const i of [0,1]){
       c.strokeStyle=gold;c.lineWidth=.023;c.strokeRect(.089+.72*i,.101,.583,.841)
       txt(c,String(i+2),.381+.72*i,.326,.308,.498,'white')
       txt(c,'F',.381+.72*i,.715,.288,.491,'white')
     }
   })
 }
 box(wall,center,.118,(roof+lobby+2.372)/2,l-back,.233,roof-lobby-2.372)
 side.underFloor(wall,center,.096,l-back,.19,base,lobby,.238)
 const entry=flights[0].c
 for(const [a,b] of [[back,entry-.806],[entry+.806,l]]){
   box(k.wood,(a+b)/2,.091,lobby+1.207,b-a,.176,2.414)
 }
 for(const s of [-1,1]){
   box(silver,entry+s*.807,.127,lobby+1.174,.059,.22,2.348)
   box(side.glass,entry+s*.824,.659,lobby+1.163,.022,1.181,2.298)
   box(silver,entry+s*.824,1.221,lobby+1.166,.056,.062,2.332)
 }
 box(blue,center,-.137,lobby+2.772,l-back+.076,.503,.965)
 surface(center,-.398,lobby+2.772,l-back+.06,.959,c=>{
   k.gradient(c,4.06,.959,'#315da0','#112e68')
   crown(c,.371,.496,.345)
   txt(c,'초심',1.039,.372,.439,.842,gold);txt(c,'스터디카페',2.642,.376,.406,2.281,'white')
   txt(c,'고려대점',2.474,.763,.176,1.11,'white')
   txt(c,'2F | 3F',3.433,.754,.182,.826,gold)
 })
 surface(13.439,-.016,lobby+1.132,1.652,2.214,c=>{
   k.gradient(c,1.652,2.214,'#172658','#152b4b')
   c.lineWidth=.028;c.strokeStyle=gold;c.strokeRect(.044,.052,1.564,2.111)
   crown(c,.826,.496,.418)
   txt(c,'CHOSIM',.826,1.069,.238,1.445,gold)
   for(let i=0;i<4;i++)for(let j=0;j<7;j++){
     c.fillStyle=j%2?'#956341':'#cdc2a5';c.fillRect(.142+j*.196,1.294+i*.155,.174,.136)
   }
   txt(c,'초심스터디카페',.826,2.025,.102,1.412,'white')
 })
 for(const [i,y] of [study,reading].entries()){
   box(dark,11.956,-.054,y+1.684,1.068,.144,1.203)
   surface(11.956,-.13,y+1.684,1.039,1.162,c=>{
     crown(c,.519,.491,.354);txt(c,'CHOSIM',.52,.971,.146,.971,gold)
   },.997)
   box(k.slate,center,-.035,y+3.077,l-back,.131,.092)
   const d=i?1.364:11.286
   k.surface(w-d,back-.112,y+2.668,1.687,.385,c=>{
     c.fillStyle='#243254';c.fillRect(0,0,1.687,.385);txt(c,'CHOSIM   '+(i+2)+'F',.843,.196,.205,1.578,gold)
   })
 }
}
