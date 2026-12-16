import type {RowKit} from './ku-anam138'
import {w,l,core,mid,door,lobby,beer,ice,dvd} from './chamsari-yeokjeon-layout'

type C=CanvasRenderingContext2D
function disk(c:C,x:number,y:number,r:number,color:string){
 c.fillStyle=color;c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fill()
}
function brick(k:RowKit,u:number,d:number,h:number,b:number,t:number){
 k.surface(u,d,h,b,t,c=>{
   c.fillStyle='#84776a';c.fillRect(0,0,b,t)
   const tones=['#c3b5a5','#b2a08a','#9c8d7c','#ae9c87','#b9ada0','#aca395']
   for(let j=0;j<t/.086;j++)for(let i=-j%2*.149;i<b;i+=.298){
     c.fillStyle=tones[Math.floor(k.random()*tones.length)]
     c.fillRect(i,j*.086,.292,.079)
     c.fillStyle='#48392c38';c.fillRect(i,j*.086+.063,.292,.015)
   }
   for(let i=0;i<b*t*546;i++){c.fillStyle='#372b203b';c.fillRect(k.random()*b,k.random()*t,.012,.011)}
 },1,1,131)
}
function pubLogo(k:RowKit,c:C,b:number,h:number,ink:boolean){
 const off=ink?'#352922':'#f2e6c8'
 disk(c,b*.115,h*.48,h*.382,off);disk(c,b*.115,h*.48,h*.332,ink?'#f2eadc':'#453831')
 disk(c,b*.115,h*.43,h*.167,off)
 disk(c,b*.115,h*.65,h*.124,off)
 for(const s of [-1,1])disk(c,b*.115+s*.07*h,h*.431,h*.028,'#392a22')
 Array.from('역전할머니맥주').forEach((v,i)=>k.lettering(c,v,b*(.261+.091*i),h*(i%2?.43:.53),h*.784,b*.128,i===2||i===5?'#be3935':off,true))
 k.lettering(c,'1982',b*.916,h*.511,h*.392,b*.137,off,true)
}
function clock(k:RowKit){
 const {box,dark,surface}=k
 const z=beer+3.088
 box(k.wood,door,.169,z,1.742,2.042,1.427)
 brick(k,door,-.863,z,1.742,1.428)
 const face=surface(door,-.878,z+.043,1.728,2.136,c=>{
   c.fillStyle='#ac9986';c.beginPath();c.moveTo(0,.462);c.lineTo(.864,.045);c.lineTo(1.728,.462);c.fill()
   for(const [r,col] of [[.427,'#5e5147'],[.398,'#aca499'],[.364,'#eeebe4']] as const)disk(c,.864,.916,r,col)
   c.save();c.translate(.864,.916)
   for(const v of ['XII','I','II','III','IV','V','VI','VII','VIII','IX','X','XI']){
     c.textAlign='center';c.textBaseline='middle';c.fillStyle='#2b2725';c.font='bold .086px serif';c.fillText(v,0,-.294,.147)
     c.rotate(Math.PI/6)
   }
   c.strokeStyle='#272322';c.lineWidth=.022;c.beginPath();c.moveTo(.011,.221);c.lineTo(0,0);c.lineTo(.271,-.111);c.stroke()
   c.restore()
   disk(c,.864,.916,.032,'#423c36')
   for(const [r,col] of [[.372,'#392e2a'],[.324,'#c0a799']] as const){
     c.fillStyle=col;c.beginPath();c.arc(.864,1.737,r,Math.PI,Math.PI*2);c.fill()
   }
   c.strokeStyle='#362e25';c.lineWidth=.032
   for(const a of [-.61,0,.61]){
     c.beginPath();c.moveTo(.864,1.737);c.lineTo(.864+.33*Math.sin(a),1.737-.33*Math.cos(a));c.stroke()
   }
 },.999)
 face.renderOrder=2
 for(const s of [-1,1]){
   box(dark,door+s*.466,.112,z+.838,1.098,2.114,.119,-.413*s)
   for(const d of [-.548,.685])k.round(k.lamp,door+s*.513,d,z-.728,.112,.036)
 }
}
function ground(k:RowKit){
 const {box,dark,silver,glass,lettering:txt,surface}=k
 const split=7.204
 box(k.wall,5.006,-.266,beer-1.122,4.362,.532,.658)
 surface(5.006,-.542,beer-1.122,4.36,.653,c=>{
   k.gradient(c,4.36,.653,'#aca399','#79716c')
   for(let j=0;j<8;j++){c.fillStyle='#4c4842';c.fillRect(j*.568,0,.012,.653)}
 })
 box(k.grey,5.006,-.304,beer-.771,4.372,.621,.068)
 box(k.wall,5.061,.056,beer-.037,3.091,.128,.798)
 surface(5.061,-.039,beer-.341,3.101,.787,c=>{
   k.gradient(c,3.101,.787,'#969393','#b0a89d')
   for(let j=0;j<7;j++){c.fillStyle='#707071';c.fillRect(j*.518,0,.009,.787)}
   c.fillRect(0,.393,3.101,.012)
 })
 brick(k,3.201,-.024,beer+1.162,.741,3.711)
 brick(k,6.892,-.024,beer+1.162,.688,3.711)
 brick(k,5.061,-.026,beer+.316,3.081,.647)
 for(let i=0;i<6;i++){
   const u=3.791+i*.505
   box(dark,u,.091,beer+1.452,.501,.073,1.644)
   box(glass,u,.024,beer+1.54,.455,.041,1.373)
   box(dark,u-.236,-.011,beer+1.462,.041,.081,1.683)
   surface(u,-.059,beer+1.174,.451,.17,c=>{
     if(i%2===0)disk(c,.225,.085,.071,'#f0eadb')
     else txt(c,'역전할머니맥주',.225,.085,.071,.419,'#fff2df')
   },.999)
 }
 for(const u of [3.149,6.914]){
   box(dark,u,-.113,beer+1.78,.173,.178,.317)
   box(k.gold,u,-.214,beer+1.781,.109,.049,.191)
 }
 surface(6.897,-.061,beer+.874,.458,.761,c=>{
   k.gradient(c,.458,.761,'#896635','#4b361f')
   txt(c,'역전할맥',.229,.111,.088,.429,'#f0e5bf')
   for(let i=0;i<2;i++){
     c.fillStyle='#dd9335';c.fillRect(.056+i*.183,.292,.147,.317)
     c.fillStyle='#fff1c3';c.fillRect(.056+i*.183,.258,.147,.055)
   }
 })
 box(dark,split+.127,1.372,beer+1.155,.23,.286,2.31)
 box(dark,w-.18,.714,beer+1.195,.302,1.632,2.397)
 box(glass,8.873,1.445,beer+1.116,.407,.035,2.223)
 box(glass,7.469,2.019,beer+1.109,.029,1.209,2.218)
 for(const d of [1.435,2.611])box(dark,7.47,d,beer+1.113,.065,.048,2.226)
 k.round(silver,7.554,2.492,beer+1.086,.021,.611)
 surface(w-.196,-.109,beer+1.474,.264,.233,c=>{
   c.fillStyle='#222846';c.fillRect(0,0,.264,.233);txt(c,'14',.132,.121,.111,.223,'#fff')
 })
 box(k.wood,6.019,-.102,beer+2.997,6.409,.329,1.288)
 surface(6.014,-.276,beer+2.998,6.373,1.279,c=>{
   k.gradient(c,6.373,1.279,'#786459','#958374')
   for(let i=0;i<6;i++){c.fillStyle='#39292288';c.fillRect(0,i*.214,6.373,.012)}
   for(let i=0;i<840;i++){c.fillStyle='#35262425';c.fillRect(k.random()*6.37,k.random()*1.275,k.random()*.44,.012)}
   c.save();c.translate(.053,.145);pubLogo(k,c,4.399,.773,false);c.restore()
   txt(c,'고대점(제620호) 02)929-1226',3.399,1.102,.141,1.981,'#f2e7d8')
 })
 for(let j=0;j<5;j++){
   const u=3.326+j*1.337
   box(silver,u,-.384,beer+3.617,.028,.651,.031)
   box(k.ivory,u,-.698,beer+3.593,.227,.133,.057)
 }
 clock(k)
}
function snow(k:RowKit){
 const {box,dark,surface,lettering:txt}=k
 const h=ice+1.286
 surface(6.038,-.044,h,6.416,2.788,c=>{
   c.fillStyle='#88827e';c.fillRect(0,0,6.416,2.788)
   for(let j=0;j<5;j++)for(let i=0;i<10;i++){
     c.fillStyle=k.random()<.5?'#a69891':'#ae9f95';c.fillRect(i*.691,j*.59,.68,.581)
   }
   for(let j=0;j<8728;j++){c.fillStyle='#39281a40';c.fillRect(k.random()*6.42,k.random()*2.79,.014,.015)}
   for(const u of [3.951,6.144,8.337])c.clearRect(u-3.498,.476,1.34,1.839)
 },.999,1,99)
 for(const [j,u] of [3.951,6.144,8.337].entries()){
   for(const s of [-1,1]){
     box(dark,u+s*.664,-.078,h,.059,.104,1.899)
     box(dark,u,-.079,h+s*.919,1.376,.113,.061)
   }
   for(const s of [-1,1]){
     const open=j!==1
     const x=u+s*(open?.708:.314),d=open?-.413:-.149
     box(k.glass,x,d,h,open?.022:.602,open?.611:.025,1.772)
     for(const v of [-1,1]){
       box(dark,x+v*(open?0:.299),d+v*(open?.311:0),h,.048,.055,1.82)
       box(dark,x,d,h+v*.883,open?.054:.651,open?.659:.058,.056)
     }
   }
 }
 for(const [u,a] of [[3.049,1.827],[5.046,1.076],[7.262,1.819]]){
   surface(u,-.161,ice+a,.938,.938,c=>{
     c.translate(.469,.469);c.strokeStyle='#142338';c.lineWidth=.048
     for(let i=0;i<8;i++){
       c.beginPath();c.moveTo(0,0);c.lineTo(0,-.449)
       for(const s of [-1,1])for(const b of [.193,.309]){c.moveTo(0,-b);c.lineTo(s*.099,-b-.084)}
       c.stroke();c.rotate(Math.PI/4)
     }
   },.997)
 }
 box(dark,6.035,-.173,ice+2.941,6.479,.405,.606)
 surface(6.034,-.388,ice+2.943,6.457,.591,c=>{
   k.gradient(c,6.457,.591,'#363839','#282827')
   txt(c,'사계절이 즐거운 디저트',1.138,.303,.166,1.964,'#fff')
   txt(c,'설 빙',3.068,.303,.527,1.68,'#fff',true)
   txt(c,'KOREAN DESSERT CAFE',5.111,.314,.176,2.417,'#fff')
 })
}
function lobbyFront(k:RowKit,blade:RowKit){
 const {box,dark,surface,lettering:txt}=k
 box(k.slate,mid,-.488,lobby-.14,core,.971,.28)
 box(dark,mid,-.135,lobby+2.286,core,1.298,.178)
 surface(mid,-.792,lobby+2.771,core,1.568,c=>{
   c.fillStyle='#414039';c.beginPath();c.arc(mid,1.364,1.259,Math.PI,Math.PI*2);c.fill()
   c.fillRect(0,1.346,core,.222)
   txt(c,'KOREAN DESSERT CAFE',mid,.581,.101,1.258,'#fff')
   txt(c,'설빙',mid,1.081,.626,1.378,'#f7ead6',true)
 },.999)
 for(const u of [.266,2.627]){
   box(dark,u,-.317,lobby+.97,.354,.612,2.163)
   surface(u,-.634,lobby+1.003,.346,2.08,c=>{
     c.fillStyle=u<1?'#fcf2de':'#17151a';c.fillRect(0,0,.346,2.08)
     if(u>1)Array.from('씨넥스영화관').forEach((v,i)=>txt(c,v,.173,.173+i*.314,.246,.314,'#fcd74d'))
     else for(let i=0;i<4;i++){
       disk(c,.176,.291+i*.477,.144,'#95714f');disk(c,.176,.26+i*.477,.115,'#fbda96')
     }
   })
 }
 const tower=surface(mid,0,lobby+10.538,core*Math.PI/2,16.309,c=>{
   const b=core*Math.PI/2
   k.gradient(c,b,16.309,'#b4becd','#9d9392')
   for(let i=0;i<6;i++){
     c.fillStyle=i%2?'#bdbcbc45':'#4b505f15';c.fillRect(i*b/6,0,b/6,16.31)
     c.fillStyle='#514c50';c.fillRect(i*b/6,0,.014,16.31)
   }
   for(let j=0;j<16;j++){
     c.fillStyle='#38393c';c.fillRect(0,j*1.059,b,.024)
     c.fillStyle='#16232e';c.fillRect(1.491,j*1.059+.02,1.426,.283)
   }
   c.fillStyle='#f2ebeb';c.fillRect(.73,8.938,2.964,4.459)
   txt(c,'설빙',2.183,9.528,.611,2.113,'#262633',true)
   for(let i=0;i<2;i++){
     const x=1.552+1.317*i
     disk(c,x,10.83+i*.828,.56,'#b49264')
     for(let j=0;j<104;j++)disk(c,x+k.random()*.784-.391,10.84+i*.828+k.random()*.553-.34,.068,j%3?'#e6c487':'#fcf2dc')
     txt(c,i?'인절미설빙':'인절미토스트',x,11.56+i*.828,.148,1.225,'#2a201a')
   }
   txt(c,'Take out    2F',2.22,12.978,.356,2.339,'#702d21')
 },1,36,98)
 const p=tower.geometry.getAttribute('position')
 for(let i=0;i<p.count;i++){
   const a=p.getX(i)/mid
   p.setX(i,mid*Math.sin(a));p.setZ(i,.813*Math.cos(a)-.322)
 }
 for(const [u,b,text] of [[2.517,.562,'DVD'],[3.365,.29,'14']] as const){
   box(dark,u,u<3?-2.385:-2.321,lobby+(u<3?.609:2.692),b,.265,u<3?1.986:6.018)
   surface(u,u<3?-2.528:-2.466,lobby+.747,b,1.507,c=>{
     c.fillStyle=u<3?'#242328':'#363642';c.fillRect(0,0,b,1.507)
     for(const [i,v] of Array.from(text).entries())txt(c,v,b/2,.283+i*.453,u<3?.398:.157,b*.866,'#f5ecd4',true)
   })
 }
 for(const [i,h] of [5.618,5.883,9.041].entries())for(let j=0;j<18;j++){
   const a=.179+j*.5
   const level=(u:number)=>lobby+h+.019*u-.254*Math.sin(u*.335)
   const b=level(a),t=level(a+.5)
   if(j===0||j===17)box(dark,j===0?a:a+.5,-.78-i*.079,j===0?b:t,.032,1.488+i*.158,.032)
   box(dark,a+.25,-1.468-i*.158,(b+t)/2,.503,.019,.019,Math.atan2(t-b,.5))
 }
 box(dark,3.365,-2.062,lobby+5.737,.235,.989,.147)
 box(k.lamp,3.365,-1.845,lobby+5.652,.137,.424,.018)
 for(const [h,text] of [[5.909,'설빙'],[9.448,'DVD']] as const){
   blade.box(dark,0,.021,lobby+h,.933,.146,2.718)
   for(const s of [-1,1])blade.surface(0,.021+s*.085,lobby+h,.922,2.702,c=>{
     c.fillStyle=h<7?'#fff3ec':'#252932';c.fillRect(0,0,.922,2.702)
     for(const [i,v] of Array.from(text).entries())txt(c,v,.461,.487+i*.829,.706,.832,h<7?'#302823':'#f4d891',true)
   }).rotation.y=s>0?Math.PI:0
 }
}
function cladding(k:RowKit,x:number,d:number,h:number,b:number,t:number){
 k.surface(x,d,h,b,t,c=>{
   k.gradient(c,b,t,'#a5b3c4','#acadb1')
   for(let j=0;j<t;j+=.982){
     c.fillStyle='#625c58';c.fillRect(0,j,b,.023)
     for(let i=0;i<b;i+=.965){
       c.fillStyle='#66635e';c.fillRect(i,j,.014,.982)
       c.fillStyle='#56433530';c.fillRect(i+.022,j,.086,.038+k.random()*.588)
     }
   }
 },1,1,83)
}
function pane(k:RowKit,x:number,h:number,b:number,t:number){
 k.box(k.dark,x,-.056,h,b,.095,t)
 k.surface(x,-.112,h,b-.089,t-.092,c=>{
   k.gradient(c,b,t,'#475d74','#9ba7b2')
   for(let i=0;i<t;i+=.042){c.fillStyle='#25293425';c.fillRect(0,i,b,.018)}
   c.fillStyle='#263345';c.fillRect(0,t-.437,b,.051);c.fillRect(b*.46,t-.43,.038,.372)
 })
}
export function pubFront(k:RowKit,north:RowKit,south:RowKit,blade:RowKit){
 ground(k);snow(k);lobbyFront(k,blade)
 cladding(k,6.035,-.018,dvd+4.918,6.423,10.218)
 for(let i=0;i<3;i++)for(let j=0;j<3;j++)pane(k,3.942+j*2.102,dvd+1.504+i*3.217,1.356,1.872)
 k.box(k.dark,6.039,-.244,dvd+3.131,6.523,.344,1.147)
 k.surface(6.039,-.421,dvd+3.131,6.497,1.137,c=>{
   k.gradient(c,6.497,1.137,'#343947','#22242c')
   k.lettering(c,'DVD',1.723,.536,1.127,3.182,'#e9d7ae',true)
   k.lettering(c,'씨 넥 스',4.243,.644,.529,1.843,'#ce5558')
   k.lettering(c,'고대점',5.777,.658,.363,1.091,'#ecac6b')
 })
 for(const side of [north,south]){
   cladding(side,l/2,-.012,dvd+3.107,l,13.713)
   for(let i=0;i<4;i++)for(let j=0;j<5;j++)pane(side,1.552+j*2.754,ice+1.599+i*3.219,1.951,1.487)
 }
 for(let i=0;i<4;i++)pane(north,2.249+i*1.73,beer+1.317,1.718,2.19)
 north.surface(1.576,-.128,beer+2.957,3.046,1.135,c=>{
   c.fillStyle='#d9d3cf';c.fillRect(0,0,3.046,1.135);pubLogo(north,c,3.046,.913,true)
 })
}
