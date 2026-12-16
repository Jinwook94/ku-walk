import type {RowKit} from './ku-anam138'
import {core,w,l,mid,y,dining,studio,door} from './chamsari-ttoryeot-layout'

function masonry(k:RowKit,u:number,h:number,b:number,t:number){
 k.surface(u,-.029,h,b,t,c=>{
   c.fillStyle='#a58e83';c.fillRect(0,0,b,t)
   const tone=['#75443c','#67403a','#8d4d3b','#725044','#835442','#604439']
   for(let j=0;j<t/.077;j++)for(let i=-(j%2)*.11;i<b;i+=.22){
     c.fillStyle=tone[Math.floor(k.random()*tone.length)]
     c.fillRect(i,j*.077,.211,.07)
   }
 },1,1,98)
}
export function front11(k:RowKit,north:RowKit,south:RowKit,blade:RowKit,bus:RowKit){
 const {box,round,ivory,dark,glass,silver,slate,surface,lettering:txt}=k
 const rose=k.paint('#895964'),stone=k.paint('#5f3035')
 for(const side of [north,south]){
   masonry(side,l/2,y+7.994,l,10.465)
   for(const h of [4.963,8.387,11.679])for(const d of [2.192,6.775]){
     side.box(side.slate,d,-.082,y+h,1.315,.126,1.546)
     side.box(side.glass,d,-.151,y+h,1.227,.019,1.433)
   }
 }
 box(stone,-2.098,.183,y+2.592,4.196,.42,.621)
 box(stone,-4.011,.176,y+1.042,.335,.398,2.486)
 for(const a of [.081,core-.083,w-.083])box(slate,a,.079,y+1.421,.166,.158,2.872)
 box(stone,core/2,.009,y+2.789,core,.399,.614)
 surface(core/2,-.197,y+2.789,core,.614,c=>{
   k.gradient(c,core,.614,'#4d292b','#77443f')
   for(let i=0;i<core;i+=1.17){
     c.fillStyle='#371f22';c.fillRect(i,0,.013,.614)
   }
   for(let j=0;j<3000;j++){c.fillStyle='#f8d3c039';c.fillRect(k.random()*core,k.random()*.61,.012,.009)}
 })
 for(const [a,b] of [[.125,door-.637],[door+.637,core-.121]]){
   box(glass,(a+b)/2,.054,y+1.274,b-a,.024,2.438)
   box(silver,(a+b)/2,.039,y+.058,b-a,.095,.116)
   for(const x of [a,b])box(rose,x,0,y+1.243,.068,.105,2.486)
 }
 box(glass,door-.569,.657,y+1.229,.024,1.204,2.405)
 for(const d of [.071,1.243])box(rose,door-.569,d,y+1.226,.066,.071,2.452)
 for(const h of [.056,2.399])box(rose,door-.569,.657,y+h,.066,1.194,.112)
 round(silver,door-.481,1.103,y+1.164,.025,.68)
 for(const [u,b,h,text] of [[.793,1.05,1.347,'RAWROW'],[2.022,1.22,1.347,'OFF BROADWAY'],[5.492,1.436,1.85,'lash']] as const){
   surface(u,-.02,y+2.274-h/2,b,h,c=>{
     c.save();c.scale(b,h)
     const draw=(x:number,v:number,a:number,e:number,color:string)=>{
       c.fillStyle=color;c.beginPath();c.ellipse(x,v,a,e,0,0,Math.PI*2);c.fill()
     }
     const lash=text==='lash',pale=text==='OFF BROADWAY'
     k.gradient(c,1,1,lash?'#a68b7d':'#203042','#535868')
     draw(.5,.937,.53,.372,lash?'#252320':'#868e98')
     draw(.47,.376,.329,.384,'#201f22')
     draw(.46,.387,.238,.275,pale?'#abbcc7':'#c49886')
     draw(.438,.522,.069,.013,'#8f5149')
     draw(.492,.138,.268,.075,'#221e21')
     for(const x of [.341,.559]){
       draw(x,.345,.014,.012,'#302227')
       c.strokeStyle=pale?'#e4ebe9':'#141519';c.lineWidth=.026
       c.beginPath();c.ellipse(x,.35,.103,.062,0,0,Math.PI*2);c.stroke()
     }
     c.restore();txt(c,text,b/2,h*.874,.158,b*.93,'#fff')
   },.924)
 }
 surface(1.478,-.046,y+.488,2.633,.939,c=>{
   k.gradient(c,2.633,.939,'#b86e48','#d1bbc9')
   txt(c,'또렷안경원에서 준비한',1.317,.124,.091,2.34,'#fff')
   txt(c,'가성비 안경테',1.317,.299,.185,2.35,'#fff')
   txt(c,'₩ 19,000',1.317,.48,.135,2.26,'#fff')
   for(const x of [1.11,1.524]){
     c.strokeStyle='#211c21';c.lineWidth=.035
     c.beginPath();c.ellipse(x,.726,.197,.157,0,0,Math.PI*2);c.stroke()
   }
 })
 for(const [a,b] of [[0,.483],[3.176,3.723],[6.365,core]]) {
   box(stone,(a+b)/2,.085,y+8.154,b-a,.182,10.15)
   masonry(k,(a+b)/2,y+8.154,b-a,10.15)
 }
 for(const [a,b] of [[3.096,4.355],[5.78,7.762],[9.148,11.016],[12.42,13.238]]){
   box(stone,core/2,.095,y+(a+b)/2,core,.19,b-a)
   masonry(k,core/2,y+(a+b)/2,core,b-a)
 }
 const salonBlue=k.paint('#1837bd')
 box(salonBlue,1.542,2.825,dining+2.951,2.316,.044,.095)
 for(const x of [1.831,5.046])box(k.red,x,-.084,y+5.667,2.633,.044,.046)
 for(const [a,b] of [[.483,3.176],[3.723,6.365]])for(const [i,h] of [5.067,8.456,11.719].entries()){
   const x=(a+b)/2
   for(const v of [-.701,.701])box(silver,x,-.065,y+h+v,b-a+.093,.172,.065)
   if(i){
     box(slate,x,.114,y+h,b-a,.046,1.381)
     box(glass,x,.062,y+h,b-a,.044,1.381)
     for(let j=0;j<=3;j++)box(dark,a+j*(b-a)/3,-.022,y+h,.044,.103,1.401)
   }else for(const s of [-1,1])for(let j=0;j<3;j++){
     const u=(s<0?a:b)+s*(.044+j*.097)
     box(glass,u,-.244,y+h,.021,.518,1.351)
     for(const d of [-.508,.017])box(silver,u,d,y+h,.049,.036,1.392)
     for(const v of [-.668,.668])box(silver,u,-.244,y+h+v,.043,.542,.042)
   }
 }
 surface(core/2,-.067,y+3.59,1.285,.626,c=>txt(c,'또렷',.642,.314,.411,1.26,'#f4d7a5'),.999)
 box(silver,core/2,-.129,y+6.529,5.866,.169,1.03)
 surface(core/2,-.222,y+6.529,5.861,1.023,c=>{
   k.gradient(c,5.861,1.023,'#c5cad6','#a7a7b4')
   txt(c,'Men’s   plan',2.836,.412,.648,5.164,'#a92b24')
   txt(c,'고대안암4호점   T. 02) 922-5311',4.302,.872,.119,2.78,'#fff')
 })
 surface(core/2,-.086,y+9.863,6.266,.829,c=>{
   txt(c,'휴앤힐정신건강의학과의원',3.133,.309,.382,6.131,'#c6ecee')
   txt(c,'922-1183',5.365,.708,.191,1.523,'#fff')
 },.999)
 for(let i=0;i<14;i++){
   const h=y+3.731+i*.667
   box(slate,mid,.087,h,w-core,.134,.665)
   box(glass,mid,-.058,h,w-core,.094,.665)
   box(silver,mid,-.139,h-.322,w-core,.118,.06)
 }
 for(const u of [core,core+.204,w-.165,w])box(dark,u,-.113,y+8.197,.111,.188,9.904)
 blade.box(dark,0,0,y+6.416,1.242,.228,4.751)
 for(const s of [-1,1])blade.surface(0,s*.122,y+6.416,1.227,4.737,c=>{
   c.fillStyle='#e6e1de';c.fillRect(0,0,1.227,4.737)
   for(const [j,text] of ['안','주','제주감성','요리주점','ANJU'].entries())txt(c,text,.614,[.726,1.936,2.89,3.271,4.186][j],j<2?1:.274,1.116,'#191921')
 }).rotation.y=s>0?Math.PI:0
 box(silver,mid,-.248,y+2.782,w-core,.844,1.372)
 surface(mid,-.681,y+2.782,w-core,1.362,c=>{
   k.gradient(c,w-core,1.362,'#777474','#aaa5a2')
   txt(c,'◉  안   주',1.436,.541,.668,2.837,'#1a1b20')
   c.fillStyle='#ac2636';c.fillRect(.891,.946,2.228,.361)
   txt(c,'제주감성, 요리주점',1.991,1.125,.204,2.071,'#fff')
 })
 for(const [u,text] of [[6.713,'3+1'],[9.68,'50%']] as const){
   box(dark,u,-.364,y+.764,.513,.144,1.896)
   surface(u,-.444,y+.764,.502,1.887,c=>{
     k.gradient(c,.502,1.887,'#1b2247','#364c77')
     txt(c,u<7?'EVENT':'MENSPLAN',.251,.256,.092,.487,'#fff')
     txt(c,text,.251,.604,.248,.481,'#ffcb64')
     txt(c,u<7?'안 주':'첫 방문 할인',.251,1.024,.117,.491,'#fff')
   })
 }
 surface(.066,-.217,y+2.823,.802,.495,c=>{
   for(const x of [.209,.597]){c.strokeStyle='#fdf6de';c.lineWidth=.035;c.beginPath();c.arc(x,.252,.177,0,7);c.stroke()}
   c.fillStyle='#fdf6de';c.fillRect(.375,.213,.062,.046)
 },.999)
 for(const [u,d] of [[6.578,-.261],[6.546,-.33]]){
   round(k.wood,u,d,y+.093,.139,.421)
   round(k.green,u,d,y+.866,.017,1.337)
   for(let j=0;j<6;j++)box(j%2?k.green:k.leaf,u+.228*Math.sin(j),d-.081*Math.cos(j),y+1.434+j*.045,.516,.061,.102,Math.cos(j)*.893)
 }
 round(silver,1.438,-2.615,y+4.126,.143,8.986)
 round(dark,2.138,-2.615,y+1.071,.05,2.806)
 bus.box(dark,0,.11,y+1.172,.693,.189,2.026)
 bus.surface(0,0,y+1.172,.692,2.024,c=>{
   c.fillStyle='#2c2929';c.fillRect(0,0,.692,2.024)
   txt(c,'개운사입구',.346,.092,.105,.662,'#fff')
   txt(c,'Gaewoon',.346,.186,.041,.558,'#fff')
   for(const [j,text] of ['2115','성북04'].entries()){
     const a=.353+j*.418
     c.fillStyle='#f2efe6';c.fillRect(.022,a,.644,.406)
     c.fillStyle='#519662';c.fillRect(.022,a,.153,.406)
     txt(c,text,.099,a+.189,.058,.144,'#fff')
     for(let i=0;i<9;i++){c.fillStyle='#788582';c.fillRect(.199,a+.061+.031*i,.416,.012)}
   }
   c.fillStyle='#eee';c.fillRect(.034,1.293,.301,.651)
 })
 for(const s of [0,Math.PI])bus.surface(0,0,y+2.517,.68,.68,c=>{
   for(const r of [.34,.31]){c.fillStyle=r>.31?'#e2ded3':'#3c9969';c.beginPath();c.arc(.34,.34,r,0,7);c.fill()}
   c.fillStyle='#fff';c.fillRect(.18,.151,.32,.332)
   c.fillStyle='#3c9969';c.fillRect(.211,.199,.258,.179)
   for(const x of [.205,.431]){c.fillStyle='#fff';c.fillRect(x,.468,.046,.063)}
 },.999).rotation.y=s
}
