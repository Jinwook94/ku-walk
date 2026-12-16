import type {RowKit} from './ku-anam138'
import {slab} from './chamsari-slab'
import {outline,y,office,cafe,w,l,core,cut,entry,mid,street} from './chamsari-cherry-layout'

function pig(c:CanvasRenderingContext2D,x:number,z:number){
 c.save();c.translate(x,z);c.strokeStyle='white';c.lineWidth=.027;c.lineCap='round'
 c.beginPath();c.ellipse(-.196,-.096,.102,.091,0,0,Math.PI*2);c.stroke()
 c.beginPath();c.moveTo(-.177,-.189);c.lineTo(-.073,-.294);c.lineTo(-.021,-.16)
 c.bezierCurveTo(.273,-.201,.307,.071,.162,.136)
 c.lineTo(.162,.237);c.lineTo(.097,.237);c.lineTo(.095,.158);c.lineTo(.019,.158)
 c.lineTo(.018,.237);c.lineTo(-.047,.237);c.lineTo(-.059,.151)
 c.quadraticCurveTo(-.217,.082,-.237,-.006);c.quadraticCurveTo(-.105,.088,.019,-.034)
 c.moveTo(.206,-.068);c.bezierCurveTo(.325,-.107,.259,-.171,.224,-.137);c.stroke()
 c.fillStyle='white'
 for(const a of [-.233,-.165,-.07]){c.beginPath();c.arc(a,-.105,.014,0,Math.PI*2);c.fill()}
 c.restore()
}
function sign(k:RowKit,a:number,b:number){
 const span=b-a,u=(a+b)/2
 k.box(k.dark,u,-.157,y+2.843,span+.013,.324,1.038)
 k.surface(u,-.325,y+2.843,span,.991,c=>{
   k.gradient(c,span,.991,'#252731','#131519')
   k.lettering(c,'돈가네',span/2-.487,.29,.339,1.109,'white')
   k.lettering(c,'밥상',span/2-.128,.687,.354,.831,'white')
   pig(c,span/2+.556,.51)
   if(span>4.12){
     k.lettering(c,'보쌈 / 족발 / 삼겹살',.773,.55,.146,1.362,'white')
     k.lettering(c,'고대점',span-.414,.458,.139,.699,'white')
     k.lettering(c,'02-921-1518',span-.487,.658,.139,.845,'white')
   }
 })
 for(const a of [-1,1]){
   const s=u+a*span*.318
   k.box(k.dark,s,-.464,y+3.331,.027,.432,.036)
   k.box(k.slate,s,-.679,y+3.263,.251,.074,.127)
   k.box(k.lamp,s,-.662,y+3.194,.218,.049,.019)
 }
}
function windowWall(k:RowKit,a:number,b:number,n:number){
 const span=b-a,u=(a+b)/2,{box,dark,slate,surface}=k
 const metal=k.paint('#494a48')
 box(dark,u,.036,y+1.157,span,.116,2.312)
 surface(u,-.029,y+1.167,span-.236,2.176,c=>{
    k.gradient(c,span,2.176,'#192126','#907962')
    for(let i=0;i<26;i++){
      c.fillStyle=i%2?'#bca38748':'#1b100e58'
      c.fillRect(k.random()*span,.18+k.random()*.491,k.random()*.463,.59)
    }
    c.fillStyle='#ced2d6ad';c.fillRect(0,1.118,span,1.066)
    c.fillStyle='#ffffff17';c.beginPath();c.moveTo(.041,1.113);c.lineTo(span,.074);c.lineTo(span,.42);c.lineTo(.041,1.459);c.fill()
    c.scale(.554,.554);pig(c,span*.93,2.683)
    k.lettering(c,'돈가네 밥상',span*.93,3.213,.191,1.264,'#303233')
 })
 for(const v of [a+.109,u,b-.109])box(dark,v,-.066,y+1.134,.104,.149,2.27)
 sign(k,a,b)
 box(metal,u,.058,y+7.037,span,.127,7.409)
 for(let j=0;j<=span/.448;j++)box(slate,a+j*.448,-.043,y+7.047,.026,.121,7.386)
 for(const h of [office,cafe]){
   const left=a+.588,width=span-1.166
   box(dark,u,-.089,h+1.337,width+.116,.164,2.281)
   surface(u,-.182,h+1.337,width,2.178,c=>{
     k.gradient(c,width,2.178,h===office?'#4e6a7e':'#7ba0b6',h===office?'#1e232d':'#c5d2d5')
     for(let j=0;j<n;j++){
       const unit=width/n,x=(j+.5)*unit
       c.fillStyle=k.random()>.5?'#15213921':'#eee5db27';c.fillRect(j*unit,0,unit,2.178)
       if(h===office){
         c.fillStyle='#151921b5';c.fillRect(j*unit,1.14,unit,1.046)
         c.strokeStyle='#fff';c.lineWidth=.017;c.beginPath();c.moveTo(x-unit*.423,.954);c.lineTo(x,.737);c.lineTo(x+unit*.423,.954);c.stroke()
         k.lettering(c,'포유',x,.908,.077,unit*.521,'white')
         c.fillStyle='#eee';c.fillRect(x-unit*.443,.978,unit*.886,.201)
         k.lettering(c,'부동산',x,1.084,.164,unit*.834,'#141524')
         k.lettering(c,'REAL ESTATE',x,1.823,.064,unit*.794,'white')
         k.lettering(c,'TEL 02.6237.1001',x,1.933,.068,unit*.839,'white')
       }
     }
   })
   for(let j=0;j<=n;j++)box(dark,left+j*width/n,-.209,h+1.337,.048,.077,2.206)
 }
}
function cornerFront(k:RowKit){
 const {box,surface,lettering:text,dark}=k,a=entry*2
 for(const s of [-1,1]){
   const b=entry-.677,u=entry+s*(.677+b/2)
   box(k.wall,u,.07,y+1.152,b,.14,2.304)
   surface(u,-.014,y+1.153,b,2.287,c=>{
     c.fillStyle='#727476';c.fillRect(0,0,b,2.287)
     for(let j=0;j<20;j++)for(let i=0;i<9;i++){
       c.fillStyle=k.random()<.5?'#c5c2bb':'#dad8d3';c.fillRect(.246*i-j%2*.123,j*.118,.234,.109)
     }
   })
   box(dark,entry+s*.684,-.047,y+1.144,.097,.159,2.288)
   for(const d of [.051,.845])box(dark,entry+s*.635,d,y+1.107,.053,.071,2.214)
   for(const h of [.126,2.113])box(dark,entry+s*.635,.448,y+h,.053,.873,.202)
   box(k.glass,entry+s*.601,.448,y+1.208,.023,.773,1.812)
   box(k.silver,entry+s*.563,.767,y+1.154,.054,.04,.452)
 }
 sign(k,0,a)
 box(k.paint('#a3373b'),entry,.082,y+7.039,a,.167,7.419)
 const fins=[k.paint('#a54248'),k.paint('#a9424b')]
 for(let i=0;i<19;i++)box(fins[i%2],entry,-.033,y+3.558+i*.383,a,.088,.351)
 surface(entry,-.086,y+6.932,2.793,7.144,c=>{
   c.fillStyle='#272330';c.fillRect(0,0,2.793,7.144)
   c.fillStyle='#84a9a6';c.fillRect(.072,.083,2.649,2.939)
   text(c,'Cherry on Rooftop',1.398,2.571,.287,2.42,'white',true)
   text(c,'with   4   ENTERTAINMENT',1.397,3.354,.188,2.503,'white')
   c.fillStyle='#ffbd2e';c.fillRect(.069,3.705,2.655,3.368)
   c.strokeStyle='#35251b';c.lineWidth=.017;c.strokeRect(.143,3.776,2.505,3.206)
   text(c,'원룸 · 상가',1.388,4.723,.145,1.088,'#18151a')
   text(c,'포유 부동산',1.39,5.331,.416,2.392,'#241413')
   text(c,'TEL 02.6237.1001',1.393,6.728,.137,2.224,'#2b1f15')
 })
}
export function cherryFront(k:RowKit,corner:RowKit,west:RowKit,east:RowKit){
 const {box,dark,slate,surface,lettering:text}=k
 windowWall(k,cut,core,7);windowWall(west,l-9.074,l-cut,5);cornerFront(corner)
 slab(k,slate,outline,cafe+3.688,cafe+3.838)
 const steel=k.paint('#494b4a')
 box(steel,mid,.061,y+6.629,w-core,.132,8.674)
 for(let u=core+.043;u<w;u+=.408)box(slate,u,-.061,y+6.62,.027,.134,8.669)
 box(dark,mid,-.097,y+5.924,.902,.2,6.546)
 for(let i=0;i<4;i++)box(k.silver,mid,-.212,y+3.622+i*1.59,.782,.065,1.514)
 for(let i=0;i<2;i++)box(slate,mid,-.293,y+4.322+i*3.182,.797,.156,.295)
 for(const s of [-1,1]){
   box(steel,mid+s*1.142,.074,y+1.163,.796,.153,2.326)
   box(dark,mid+s*.774,-.031,y+1.141,.066,.139,2.282)
 }
 box(dark,mid,-.157,y+2.481,2.881,.347,.529)
 surface(mid,-.338,y+2.481,2.791,.462,c=>{
   c.fillStyle='#ffe881';c.fillRect(0,0,2.791,.462);text(c,'포유 부동산 컨설팅',1.397,.231,.291,2.584,'#17151a')
 })
 for(const [i,t] of ['체리온 루프탑','체리온 플레이그라운드'].entries()){
   surface(core+.186+i*.32,-.038,y+1.161,.291,2.04,c=>{
     c.fillStyle='#dddde4';c.fillRect(0,0,.291,2.04);text(c,i?'B1':'3F',.146,.148,.162,.26,'#302c36')
     Array.from(t).forEach((s,j)=>text(c,s,.146,.409+j*.149,.132,.18,'#38343c'))
   })
 }
 surface(w-.238,-.044,y+1.886,.421,.311,c=>{
   c.fillStyle='#17305c';c.fillRect(0,0,.421,.311);text(c,'고려대로24가길',.21,.065,.052,.381,'white');text(c,'1',.21,.195,.174,.3,'white')
 })
 east.box(steel,4.57,-.012,y+5.461,9.14,.088,10.922)
 for(let j=0;j<23;j++)east.box(slate,.041+j*.407,-.087,y+5.461,.034,.105,10.922)
 east.box(dark,4.482,-.11,y+1.239,3.353,.118,2.478)
 for(let j=0;j<21;j++)east.box(slate,4.482,-.179,y+.356+j*.097,3.205,.057,.089)
 const len=l-9.074
 // The playground entrance is lower than the restaurant's west elevation.
 west.box(steel,len/2,.073,y+6.933,len,.146,7.416)
 west.box(slate,len/2,-.043,y+3.234,len+.13,.414,.146)
 west.box(dark,len/2,-.035,y+1.53,.062,.157,2.725)
 for(let i=0;i<6;i++)west.box(k.wood,len/2,-.059,y+.087+i*.104,len,.078,.087)
 for(let i=0;i<4;i++)west.box(slate,.242+i*.643,-.063,y+6.911,.03,.083,7.251)
 const post=-.642
 box(dark,post,cut,y+6.485,.947,.184,5.823)
 surface(post,cut-.105,y+6.485,.867,5.745,c=>{
   c.fillStyle='#fbc539';c.fillRect(0,0,.867,5.745)
   c.fillStyle='#f8f7ec';c.fillRect(0,0,.867,2.412)
   c.save();c.translate(.405,1.189);c.rotate(Math.PI/2)
   text(c,'Cherry on Rooftop',0,0,.257,2.144,'#503547',true);c.restore()
   text(c,'포유',.434,2.863,.397,.793,'#302a24')
   Array.from('부동산').forEach((s,j)=>text(c,s,.434,3.572+j*.721,.637,.779,'#272425'))
 })
 surface(post,cut-.121,y+3.168,1.126,1.126,c=>{
   c.fillStyle='#fcf8e9';c.beginPath();c.arc(.563,.563,.548,0,Math.PI*2);c.fill()
   text(c,'돈가네',.552,.437,.207,.888,'#282828');text(c,'밥상',.577,.742,.22,.754,'#282828')
 },.999)
 for(const h of [4.472,8.436])box(slate,-.288,cut,y+h,.598,.122,.072)
 for(const s of [-1,1]){
   box(dark,mid+s*.713,.432,y+1.117,.042,.838,2.234)
   box(k.silver,mid+s*.647,.718,y+1.067,.041,.047,.422)
 }
 box(dark,mid,-.212,y+2.199,1.585,.074,.089)
 surface(core-.208,-.391,y+4.036,.421,1.421,c=>{
   c.fillStyle='#ffbe2c';c.fillRect(0,0,.421,1.421)
   Array.from('포유부동산').forEach((s,i)=>text(c,s,.21,.152+i*.272,.231,.398,'#1d1915'))
 })
 box(slate,core-.208,-.231,y+4.036,.459,.311,1.467)
 west.surface(l-8.167,-.146,y+1.113,.817,1.868,c=>{
   c.fillStyle='#ede8db';c.fillRect(0,0,.817,1.868)
   for(const [j,t] of ['돈가네 밥상','보쌈','족발','삼겹살'].entries()){
     text(c,t,.401,j*.441+.101,.105,.753,'#202422')
     for(let i=0;i<3;i++){
       c.fillStyle=['#864533','#60291f','#924930'][i];c.fillRect(.036+i*.253,.173+j*.441,.231,.237)
       c.fillStyle='#ecb277';c.beginPath();c.arc(.15+i*.253,.291+j*.441,.09,0,Math.PI*2);c.fill()
     }
   }
 })

 west.box(dark,len/2,.073,y+1.615,len,.152,3.23)
 west.surface(len/2,-.128,y+2.792,len,.389,c=>text(c,'CHERRY ON PLAYGROUND',len/2,.195,.199,len-.067,'#ffc5d7'),.999)
 for(let j=0;j<2;j++)west.surface(len/2-.517+j*1.034,-.039,y+1.315,.982,1.167,c=>{
   k.gradient(c,.982,1.167,'#6385c6','#ef93bc')
   text(c,j?'PLAY':'CHERRY',.49,.565,.214,.826,'white')
 })
 for(const [i,[u,d,a,b]] of street.entries()){
   if(i>=5){k.round(dark,u,d,y+.329,.071,.812);k.round(k.gold,u,d,y+.656,.074,.063);continue}
   box(i===0?k.ivory:slate,u,d,y+(i===1||i===2?.359:.887),a,b,i===1||i===2?.81:1.801)
   if(i>=3)west.surface(l-d,u-a/2-.016,y+.892,b,1.763,c=>{
     west.gradient(c,b,1.763,i===3?'#a7c6ea':'#ff95cd',i===3?'#f9e3ba':'#657fe1')
     text(c,'CHERRY ON',b/2,.143,.113,b-.039,'white')
     text(c,i===3?'보드게임':'PLAY',b/2,.647,.196,b-.056,'#643865')
     text(c,i===3?'게임 라운지':'GROUND',b/2,.857,.143,b-.061,'#663665')
     text(c,'B1',b/2,1.436,.27,.471,'white')
   })
   if(i===0)surface(u,d-b/2-.018,y+.892,a,1.754,c=>{
     k.gradient(c,a,1.754,'#f5bcd1','#6aabc4');text(c,'CHERRY ON',a/2,.21,.103,.632,'white')
     for(const [j,t] of ['수제맥주','가성비','칵테일'].entries())text(c,t,a/2,.613+j*.249,.157,.657,'white')
   })
 }
}
