import type {RowKit} from './ku-anam138'
import {w,l,y,core,door,stairs} from './chamsari-palos-layout'

type Context=CanvasRenderingContext2D
function tiles(k:RowKit,c:Context,b:number,h:number,rose=false){
 const pitch=rose?.181:.15
 k.gradient(c,b,h,rose?'#806360':'#807b71',rose?'#947c76':'#9f968d')
 for(let i=0;i<b/pitch;i++)for(let j=0;j<h/pitch;j++){
   const x=i*pitch,t=j*pitch
   c.fillStyle=rose?['#c3a8a0','#b69a91','#c3a49b'][Math.floor(k.random()*3)]:['#b0a59b','#a99f95','#b3a89e'][Math.floor(k.random()*3)]
   c.fillRect(x+.008,t+.008,pitch-.01,pitch-.01)
   c.fillStyle=rose?'#ffe4d775':'#ffffff22';c.fillRect(x+.013,t+.013,pitch-.024,.016)
   c.fillStyle=rose?'#55332741':'#37272522';c.fillRect(x+.008,t+pitch-.018,pitch-.012,.014)
 }
 for(let i=0;i<b;i+=.055){
   c.fillStyle='rgba(56,39,27,'+k.random()*.22+')'
   c.fillRect(i,0,.057,k.random()*.183)
 }
}
// Bend both ends of one continuous tiled strip round the corner pilasters.
function wrap(k:RowKit,b:number,h:number,t:number,rose=false){
 const r=.712,width=b+(Math.PI-2)*r
 const mesh=k.surface(0,0,y+h,width,t,c=>tiles(k,c,width,t,rose),1,128,104)
 const p=mesh.geometry.getAttribute('position')
 for(let i=0;i<p.count;i++){
   const s=p.getX(i)+width/2,a=Math.max(0,Math.PI/2-Math.min(s,width-s)/r)
   p.setX(i,a===0?s-r*(Math.PI/2-1):s<width/2?r-r*Math.sin(a):b-r+r*Math.sin(a))
   p.setZ(i,r*(Math.cos(a)-1)+.017)
 }
}
function windowBand(k:RowKit,x:number,h:number,b:number,t:number,n:number){
 k.box(k.dark,x,-.059,y+h,b+.081,.086,t+.097)
 k.surface(x,-.112,y+h,b,t,c=>{
   k.gradient(c,b,t,'#4d626b','#9bb1bd')
   for(let j=0;j<n;j++){
     const a=b*j/n
     c.fillStyle=j%3===2?'#17283481':'#a5c1d225';c.fillRect(a,0,b/n,t)
     c.fillStyle='#2c3338';c.fillRect(a,0,.042,t)
     if(j%4===0)for(let z=0;z<t;z+=.052){c.fillStyle='#c4ccc963';c.fillRect(a+.05,z,b/n-.05,.021)}
     c.fillStyle='#ebf6f71e';c.beginPath();c.moveTo(a,.6*t);c.lineTo(a+b/n,.27*t)
     c.lineTo(a+b/n,.5*t);c.lineTo(a,.83*t);c.fill()
   }
 },1,1,123)
}
function driveWall(k:RowKit){
 const {box,surface,dark,silver}=k
 box(k.grey,-2.695,15.136,31.243,5.39,.211,3.651)
 surface(-2.695,15.008,31.243,5.387,3.642,c=>{
   c.fillStyle='#545250';c.fillRect(0,0,5.387,3.642)
   for(let j=0;j<12;j++)for(let i=-j%2*.259;i<5.4;i+=.518){
     c.fillStyle=k.random()>.5?'#938e86':'#868580'
     c.fillRect(i,j*.306,.506,.296)
   }
 },1,1,88)
 for(let j=0;j<3;j++){
   const u=-4.043+1.311*j
   box(silver,u,15.056,33.563,1.262,.674,1.009)
   surface(u,14.703,33.563,1.236,.989,c=>{
     c.fillStyle='#c2c0b6';c.fillRect(0,0,1.236,.989)
     c.fillStyle='#292b2f';c.beginPath();c.arc(.488,.498,.434,0,7);c.fill()
     c.strokeStyle='#939198';c.lineWidth=.014
     for(let i=1;i<=17;i++){c.beginPath();c.arc(.488,.498,i*.025,0,7);c.stroke()}
     c.fillStyle='#625c58'
     for(let i=0;i<14;i++)c.fillRect(.988,.184+i*.047,.166,.016)
   })
 }
 for(let i=0;i<13;i++)box(dark,-5.294+i*.427,15.478,33.738,.03,.032,1.419)
 box(dark,-2.695,15.478,34.428,5.385,.042,.051)
}
function upper(k:RowKit,south:RowKit,north:RowKit){
 const {box,dark,glass,silver,surface,lettering:txt}=k
 wrap(k,core,3.194,1.451,true)
 box(k.tile,4.374,-.051,y+2.438,7.576,.173,.173)
 wrap(k,w,4.273,.716)
 wrap(k,w,7.074,1.316)
 wrap(k,w,10.159,1.814)
 wrap(k,w,13.194,1.761)
 wrap(k,w,15.963,.762)
 for(const [h,t] of [[5.519,1.793],[8.476,1.571],[11.688,1.277],[14.827,1.512]]){
   for(const s of [-1,1]){
     const x=s<0?.712:w-.712
     const band=surface(x,0,y+h,1.134,t,c=>{
       k.gradient(c,1.134,t,'#40505b','#90a4ae')
       for(let j=0;j<5;j++){c.fillStyle='#323e47';c.fillRect(j*.281,0,.017,t)}
     },1,18,107)
     const p=band.geometry.getAttribute('position')
     for(let j=0;j<p.count;j++){
       const a=(.5+s*p.getX(j)/1.134)*Math.PI/2
       p.setX(j,s*.719*Math.sin(a));p.setZ(j,.719*(Math.cos(a)-1))
     }
     box(k.wall,x+s*-.224,.281,y+h,.56,.512,t)
   }
   if(h>6)windowBand(k,5.667,h,9.236,t,12)
 }
 box(k.wall,9.563,.116,y+4.869,2.734,.232,.529)
 box(k.wall,9.563,.116,y+6.201,2.734,.232,.411)
 box(glass,4.531,.072,y+5.523,7.314,.03,1.801)
 for(let i=0;i<11;i++)box(dark,.874+i*.731,-.039,y+5.523,.067,.125,1.818)
 for(const a of [4.612,6.382])box(dark,4.53,-.048,y+a,7.424,.134,.103)
 windowBand(k,9.422,5.708,2.405,1.207,3)
 for(const side of [north,south]){
   const x=side===north?(l+.7)/2:(l-.7)/2
   side.surface(x,-.012,y+9.414,l-.7,13.863,c=>tiles(side,c,l-.7,13.863),1,1,75)
   for(const h of [5.578,8.476,11.688,14.827])windowBand(side,x,h,l-1.684,1.194,12)
 }
 box(silver,5.25,-.172,y+6.973,9.106,.223,1.432)
 surface(5.25,-.291,y+6.973,9.078,1.404,c=>{
   k.gradient(c,9.078,1.404,'#c7c9d2','#d9d9df')
   txt(c,'THE  1ST  HAIR',3.796,.612,.604,5.79,'#5a6270')
   txt(c,'더 퍼스트 헤어',3.81,1.082,.198,3.528,'#7c6f61')
   txt(c,'고려대점',7.892,.516,.252,1.651,'#303641')
   txt(c,'02.6101.2925',7.892,.868,.168,1.724,'#34363d')
 })
 box(silver,10.613,-.328,y+9.866,.162,.657,8.933)
 box(k.wall,6.566,7.364,y+16.917,4.14,5.451,1.237)
 box(k.slate,6.566,7.364,y+17.591,4.421,5.677,.131)
}
function entry(k:RowKit){
 const {box,surface,lettering:txt,glass,silver,ivory}=k
 for(const [u,b] of [[.446,.892],[4.387,.295],[8.423,.718],[8.979,.231],[11.139,.547]])box(ivory,u,.337,y+1.204,b,.675,2.407)
 for(const [a,b] of [[.889,door-.719],[door+.719,4.241],[4.535,8.074]]){
   box(glass,(a+b)/2,.088,y+1.202,b-a,.033,2.368)
   for(const x of [a,b])box(silver,x,.019,y+1.179,.058,.121,2.358)
 }
 for(const [u,b] of [[2.561,3.355],[6.301,3.584],[9.994,1.982]]){
   box(silver,u,.038,y+2.298,b,.204,.139)
   surface(u,-.071,y+2.296,.821,.116,c=>txt(c,'PALŌS',.41,.056,.086,.649,'#33343a'),.998)
 }
 for(const s of [-1,1]){
   const a=door+s*1.073
   box(glass,a,-.034,y+1.131,.709,.021,2.255)
   box(silver,a-s*.33,-.058,y+1.131,.039,.063,2.263)
 }
 box(glass,10.582,.076,y+1.111,.643,.027,2.212)
 box(glass,stairs-.652,.665,y+1.105,.026,1.23,2.211)
 k.round(silver,stairs-.595,1.151,y+1.094,.021,.613)
 box(silver,10.663,-.195,y+.808,.612,.082,1.782)
 surface(10.663,-.241,y+.808,.601,1.779,c=>{
   k.gradient(c,.601,1.779,'#fffbf7','#ef9bae')
   for(const [i,a] of ['자취생활','꿀팁','원룸텔','살아보기'].entries())txt(c,a,.3,.217+i*.215,i===1?.178:.137,.543,i===1?'#b64863':'#423633')
   for(const s of [-1,1]){
     c.fillStyle=s<0?'#6291c0':'#ece1df';c.fillRect(.199+s*.133,1.331,.187,.379)
     c.fillStyle='#463334';c.beginPath();c.arc(.29+s*.13,1.281,.101,0,7);c.fill()
     c.fillStyle='#f8b896';c.beginPath();c.arc(.29+s*.13,1.312,.079,0,7);c.fill()
   }
 })
 box(ivory,9.997,.032,y+3.174,2.826,.782,1.563)
 for(let j=0;j<8;j++)box(silver,11.014+j*.049,-.031,y+1.186,.021,.064,2.378)
 for(const u of [door,stairs])box(k.tile,u,-.32,y-.233,2.037,.64,.178)
}
function estate(k:RowKit,blade:RowKit){
 const {box,round,ivory,silver,glass,surface,lettering:txt}=k
 const base=y+.392,lemon=k.paint('#eebc22')
 box(ivory,13.49,.226,base+2.386,4.134,.42,1.055)
 box(silver,13.494,.188,base+.762,4.083,.136,2.037)
 for(let i=0;i<36;i++)box(ivory,13.493,.094,base-.183+i*.057,4.071,.043,.046)
 surface(13.488,.067,base+.848,1.321,.417,c=>txt(c,'PALŌS',.661,.211,.234,1.158,'#23262a'),.997)
 for(let j=0;j<6;j++)box(silver,11.462+j*.679,-.003,base+2.359,.016,.039,1.02)
 round(k.slate,15.362,-.357,base+.204,.162,.846)
 round(k.red,15.362,-.357,base+.636,.17,.061)
 box(ivory,16.49,2.603,base+1.739,1.942,5.073,3.974)
 box(k.slate,16.49,-.303,base-.129,1.931,.844,.258)
 box(lemon,16.516,-.177,base+2.826,1.871,.593,1.659)
 surface(16.516,-.483,base+2.826,1.862,1.646,c=>{
   c.fillStyle='#efe8bb';c.fillRect(0,0,1.862,1.646)
   txt(c,'안암부동산',.931,.516,.731,1.711,'#151719')
   c.fillStyle='#191817';c.fillRect(0,1.043,1.862,.064)
   txt(c,'928-0100',.931,1.371,.453,1.747,'#100f13')
 })
 box(glass,16.493,.041,base+.974,1.831,.045,1.919)
 surface(16.501,.006,base+.997,1.861,1.991,c=>{
   c.fillStyle='#f1cd32';c.fillRect(0,1.117,1.861,.874);c.fillRect(1.459,0,.402,1.991)
   c.fillStyle='#343534';c.fillRect(0,0,1.46,1.12)
   txt(c,'안  암',.729,.324,.364,1.316,'#fff')
   txt(c,'부동산',.729,.812,.368,1.331,'#fff')
   txt(c,'928-0100',.732,1.341,.264,1.316,'#a33420')
   Array.from('공인중개사').forEach((s,i)=>txt(c,s,1.659,.235+.338*i,.307,.326,'#202124'))
 })
 for(const a of [15.572,16.997,17.421])box(silver,a,-.021,base+.991,.063,.052,1.982)
 blade.surface(0,0,base+2.856,1.071,1.663,c=>{
   c.fillStyle='#e9e8cc';c.fillRect(0,0,1.071,1.663)
   Array.from('안암부동산').forEach((s,i)=>txt(c,s,.531,.192+.316*i,.294,.944,'#131712'))
 })
 for(let j=0;j<7;j++)box(j%2?k.red:ivory,-.225,-.12,y-.197+.109*j,.353-j*.044,.353-j*.044,.11)
 box(silver,-.301,6.521,y+.617,.551,1.723,1.645)
 for(let i=0;i<19;i++)box(k.slate,-.299,5.643,y-.127+i*.08,.49,.034,.037)
}
export function palosFront(k:RowKit,south:RowKit,north:RowKit,blade:RowKit){
 upper(k,south,north);entry(k);estate(k,blade);driveWall(k)
}
