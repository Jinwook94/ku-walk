import type {RowKit} from './ku-anam138'
import {base,pasta,office,clinic,roof,w,core,split,recess,court} from './chamsari-moirita-layout'

type C=CanvasRenderingContext2D
const pine='#112e27',white='#eeeae3',sun='#f7b921',lime='#37884b',brown='#291f15'
function logo(c:C,x:number,y:number,size:number){
 c.save();c.translate(x,y);c.scale(size,size)
 c.lineWidth=.034;c.strokeStyle=white;c.fillStyle='#81332a'
 c.beginPath();c.ellipse(0,0,.49,.228,0,0,7);c.fill();c.stroke()
 c.strokeStyle='#fdc46c'
 for(let i=0;i<8;i++){
   c.beginPath();c.ellipse(0,.021,.393-i*.035,.139,i*.21-.7,Math.PI,Math.PI*2);c.stroke()
 }
 c.fillStyle='#87ab39';c.beginPath();c.ellipse(.136,-.199,.162,.061,-.614,0,7);c.fill();c.restore()
}
function glassBay(k:RowKit,a:number,b:number,y:number,h:number,n:number){
 const {box,silver,glass,dark}=k
 box(glass,(a+b)/2,.122,y+h/2,b-a,.035,h)
 for(let i=0;i<=n;i++)box(dark,a+(b-a)*i/n,.097,y+h/2,.044,.107,h)
 for(const z of [y,y+h])box(silver,(a+b)/2,.086,z,b-a,.116,.061)
 k.surface((a+b)/2,.038,y+h/2,b-a,h,c=>{
   k.gradient(c,b-a,h,'#69a1cd','#bdcacf')
   for(let j=0;j<n;j++){
     const x=j*(b-a)/n
     c.fillStyle=j%3===0?'#577087':'#466681'
     c.fillRect(x,h*(.72-.17*Math.cos(j)),(b-a)/n-.02,h)
     c.fillStyle='#fafbff81';c.beginPath();c.moveTo(x,0);c.lineTo(x+.359,0)
     c.lineTo(x+1.318,h);c.lineTo(x+1.079,h);c.fill()
   }
 },.37)
}
function shops(k:RowKit){
 const {surface,box,dark,wood,lettering:txt}=k
 const jade=k.paint(lime),forest=k.paint(pine)
 for(const [a,b,x,r,m] of [[core,split,5.819,.91,dark],[split,w,15.284,.904,wood]] as const){
   const sub=a===core,frame=sub?jade:forest
   const margin=sub?.512:1.162
   for(const u of [a+margin/2,b-margin/2])box(frame,u,.03,base+1.406,margin,.319,2.911)
   for(const [u,v] of [[a+margin,x-r],[x+r,b-margin]]){
     box(k.glass,(u+v)/2,.089,base+1.419,v-u,.033,2.732)
     box(m,(u+v)/2,.058,base+.073,v-u,.184,.146)
     for(let j=0;j<=Math.ceil((v-u)/1.411);j++)box(m,u+(v-u)*j/Math.ceil((v-u)/1.411),.043,base+1.385,.067,.151,2.703)
   }
   for(const s of [-1,1]){
     box(m,x+s*r,.089,base+1.371,.099,.213,2.742)
     box(k.glass,x+s*(r+.019),.901,base+1.188,.02,1.592,2.291)
     box(m,x+s*r,1.683,base+1.184,.081,.07,2.312)
     box(k.silver,x+s*(r-.065),1.491,base+1.132,.029,.037,.499)
   }
   box(m,x,.087,base+2.536,r*2,.216,.346)
   box(frame,(a+b)/2,.023,base+3.335,b-a,.398,1.397)
   for(let j=0;j<4;j++){
     box(k.silver,a+.973+j*1.979,-.396,base+4.041,.033,.514,.036)
     box(k.lamp,a+.973+j*1.979,-.632,base+4.02,.221,.087,.056)
   }
 }
 const b=split-core
 surface((core+split)/2,-.187,base+3.33,b,1.407,c=>{
   k.gradient(c,b,1.407,'#4a9956','#347f45')
   for(let j=0;j<2;j++){
     const x=b/2+(j?1.031:-1.004)
     c.font='1000 .952px sans-serif';c.fillStyle=j?white:sun;c.textBaseline='middle';c.textAlign='center'
     c.shadowBlur=5;c.shadowColor='#0008';c.shadowOffsetY=3;c.fillText(j?'WAY':'SUB',x,.748,2.083)
     const a=j?b/2+2.091:b/2-2.112,y=j?.46:1.009
     c.fillRect(a-(j?.291:.002),y-.075,.304,.151)
     c.beginPath();c.moveTo(a,y-.185);c.lineTo(a+(j?.287:-.287),y);c.lineTo(a,y+.185);c.fill()
   }
   txt(c,'®',b/2+2.331,1.021,.163,.194,white)
 })
 surface(7.595,-.048,base+1.926,.918,1.16,c=>{
   txt(c,'Open',.459,.192,.271,.877,white)
   txt(c,'S',.451,.726,.88,.712,sun,true)
 },.998)
 const t=w-split
 surface((w+split)/2,-.19,base+3.33,t,1.407,c=>{
   k.gradient(c,t,1.407,'#183b31','#102922');c.strokeStyle='#b59059';c.lineWidth=.026
   for(const [x,v] of [[.086,1.335],[1.614,5.882],[7.651,1.328]])c.strokeRect(x,.143,v,1.129)
   for(const [s,x,size,b] of [['TOUS',2.786,.71,2.019],['les',4.133,.431,.651],['JOURS',5.443,.684,2.014],['Café',6.942,.401,.842]] as const){
     c.fillStyle=s==='Café'?'#d0773c':white;c.textAlign='center';c.textBaseline='middle'
     c.font=(s==='les'||s==='Café'?'italic ':'')+'bold '+size+'px Georgia, serif'
     c.shadowBlur=6;c.shadowOffsetY=4;c.shadowColor='#000';c.fillText(s,x,.734,b)
   }
   txt(c,'뚜레쥬르 제과점',6.847,1.31,.112,1.196,white)
 })
 box(k.ivory,16.641,-.024,base+1.346,.763,.22,2.706)
 for(const [i,u] of [4.543,7.282,8.924,10.589,13.832,16.633,17.844].entries()){
   surface(u,-.156,base+(i%2?.995:1.473),.659,.938,c=>{
     c.fillStyle=i===3?sun:white;c.fillRect(0,0,.659,.938)
     txt(c,['써브웨이','신메뉴','Catering','SUBWAY','TOUS les JOURS','50%','Café'][i],.33,.186,.152,.611,i===5?'#972425':pine)
     if(i>3){
       c.fillStyle=i===5?'#9b2731':'#805039'
       c.fillRect(.156,.371,.341,.277)
       c.fillStyle='#e1bb76'
       for(let a=0;a<4;a++){
         c.beginPath();c.ellipse(.194+.088*a,.349,.068,.072,0,0,7);c.fill()
       }
       c.fillStyle='#ffedd4';c.fillRect(.16,.476,.333,.053)
     }else for(let j=0;j<4;j++){
       c.fillStyle=['#c79256','#548331','#a5371b','#e8b669'][j]
       c.beginPath();c.ellipse(.323,.536-j*.059,.244,.084,-.262,0,7);c.fill()
     }
     txt(c,i<4?'SUBWAY':'TOUS les JOURS',.33,.789,.086,.552,pine)
   })
 }
}
function upper(k:RowKit){
 const {surface,box,lettering:txt}=k
 const green=k.paint(pine),yellow=k.paint(sun)
 glassBay(k,core,w,pasta-.119,2.981,11)
 box(green,12.205,.022,pasta+3.143,w-core,.277,1.174)
 surface(12.205,-.127,pasta+3.146,w-core,1.168,c=>{
   k.gradient(c,w-core,1.168,'#1a3b2e','#102922')
   logo(c,4.129,.481,1.272);txt(c,'Pasta & Pizza',4.125,.935,.184,1.613,white)
   c.font='900 .896px sans-serif';c.lineWidth=.052;c.strokeStyle=white;c.textAlign='center';c.textBaseline='middle'
   c.strokeText('Moirita',7.522,.619,5.066);c.fillStyle='#a72d3f';c.fillText('Moirita',7.522,.619,5.066)
   txt(c,'모이리타 | 2F',13.833,.423,.237,2.101,white);txt(c,'02)922-2292',13.833,.801,.231,2.169,white)
 })
 box(green,19.021,-.031,pasta+1.912,3.563,.188,2.394)
 surface(19.021,-.138,pasta+1.912,3.547,2.373,c=>{
   c.fillStyle=pine;c.fillRect(0,0,3.547,2.373);logo(c,1.776,1.019,2.603)
   txt(c,'Pasta & Pizza  MOIRITA',1.776,1.972,.243,3.213,white)
 })
 glassBay(k,core,18.872,office-.074,2.897,8)
 surface(11.243,.011,office+1.299,15.214,2.694,c=>{
   for(let j=0;j<8;j++){
     const x=j*1.902
     c.fillStyle='#ecac26';c.fillRect(x,1.207,1.878,1.487)
     c.strokeStyle=brown;c.lineWidth=.061;c.beginPath();c.moveTo(x+.667,.762);c.lineTo(x+.667,.526);c.lineTo(x+.824,.526);c.lineTo(x+.824,.219);c.lineTo(x+1.106,.361);c.lineTo(x+1.106,.529);c.lineTo(x+1.218,.529);c.lineTo(x+1.218,.762);c.stroke()
     txt(c,'REAL ESTATE',x+.95,.918,.134,1.531,brown)
     txt(c,'강북최고',x+.95,1.778,.409,1.702,brown)
     txt(c,'부동산중개법인(주)',x+.95,2.308,.196,1.816,brown)
   }
 },.974)
 box(yellow,11.841,-.071,office+3.162,16.476,.309,1.079)
 surface(11.841,-.237,office+3.162,16.469,1.071,c=>{
   k.gradient(c,16.469,1.071,'#f8c659','#e8ac3c')
   txt(c,'4U  포유부동산',2.669,.547,.528,4.714,brown)
   txt(c,'로켓중개   |   공실제로   |   대학상권 부동산 1등 파트너',9.434,.569,.323,8.369,brown)
   c.fillStyle=brown;c.fillRect(14.096,0,2.39,1.071);txt(c,'강북최고',15.263,.53,.295,2.041,sun)
 })
 box(k.slate,19.856,.162,office+1.391,1.927,.311,2.947)
 glassBay(k,core,16.114,clinic-.08,2.716,7)
 box(k.grey,18.44,1.962,clinic+1.876,4.752,4.004,3.819)
 box(k.slate,10.043,.089,roof-.651,13.081,.34,1.423)
 surface(9.644,-.105,roof-.708,11.676,1.208,c=>{
   c.fillStyle='#e4e2d8';c.fillRect(0,0,11.676,1.208)
   c.strokeStyle='#7d9995';c.lineWidth=.061
   for(let j=0;j<3;j++){c.beginPath();c.ellipse(1.189,.579,.804-j*.106,.424-j*.064,-.33,0,5.69);c.stroke()}
   txt(c,'이민수',3.286,.314,.454,2.251,'#46505a')
   txt(c,'정신건강의학과의원',5.798,.846,.523,7.143,'#46505a')
   txt(c,'4F',10.921,.638,.413,.731,brown)
 })
}
function stairsFront(k:RowKit,side:RowKit,wing:RowKit){
 const {box,surface,lettering:txt,grey}=k
 for(let i=0;i<18;i++){
   const y=base+.433+i*.855
   if(i>2)box([grey,k.slate,k.wall,grey][i%4],1.115,recess,y,2.224,.162,.85)
   side.box(i%3?grey:k.wall,-11.074,.033,y,2.994,.106,.85)
   if(i<=3)box(grey,2.879,recess,y,1.341,.133,.849)
   if(i>3)box(k.glass,2.879,recess,y,1.341,.133,.849)
 }
 for(const x of [recess,4.79,6.508,8.226,9.944])side.box(grey,-x,.03,(base+roof)/2,.047,.159,roof-base)
 for(let i=0;i<5;i++){
   const h=base+1.553+i*3.081
   side.box(k.glass,-6.511,.066,h,6.845,.068,3.052)
   side.box(k.dark,-6.511,.056,h-1.532,6.845,.11,.036)
 }
 for(const u of [.17,2.016])box(k.dark,u,recess-.083,base+1.309,.142,.304,2.663)
 box(k.silver,1.091,recess-.572,base+2.956,2.189,1.124,.837)
 for(let j=0;j<6;j++)box(k.dark,.005,recess-.562,base+2.638+j*.121,.037,1.119,.032)
 box(k.glass,2.081,2.462,base+1.132,.027,1.253,2.259)
 for(const y of [.067,1.154,2.228])box(grey,2.081,2.462,base+y,.062,1.253,.084)
 box(k.silver,2.081,1.866,base+1.138,.055,.057,2.276)
 box(k.dark,1.104,recess-.109,base+2.518,1.976,.268,.344)
 surface(1.094,recess-1.147,base+2.956,2.169,.834,c=>{
   c.fillStyle=pine;c.fillRect(0,0,2.169,.834);logo(c,.427,.371,.667)
   txt(c,'Moirita',1.393,.349,.34,1.271,'#eb8679');txt(c,'모이리타  | 2F',1.375,.659,.151,1.239,white)
 })
 side.surface(-4.224,-.071,base+3.267,2.186,4.443,c=>{
   c.fillStyle=brown;c.fillRect(0,0,2.186,4.443)
   c.fillStyle=sun;c.fillRect(.031,.053,1.462,.819)
   txt(c,'4U 포유부동산',.762,.451,.187,1.402,brown)
   txt(c,'1000',1.832,.482,.145,.534,sun)
   txt(c,'강북최고 부동산',1.091,1.356,.221,2.004,sun)
   for(let j=0;j<6;j++){
     c.fillStyle=sun;c.fillRect(.047,1.818+.414*j,2.093,.375)
     txt(c,['안암역 사거리','대학상권 전문','원룸 · 상가','매매 · 임대','공실제로','포유부동산  3F'][j],1.092,2.01+.414*j,.153,1.798,brown)
   }
 })
 side.surface(-2.897,-.062,base+1.397,.393,2.348,c=>{
   c.fillStyle=sun;c.fillRect(0,0,.393,2.348)
   Array.from('포유부동산').forEach((s,i)=>txt(c,s,.194,.233+i*.389,.316,.363,brown))
   txt(c,'3F',.198,2.135,.183,.363,brown)
 })
 surface(.218,recess-.268,base+2.276,.364,.25,c=>{
   c.fillStyle='#51362b';c.fillRect(0,0,.364,.25);txt(c,'20',.182,.133,.191,.299,white)
 })
 surface(2.872,recess-.163,base+1.711,1.311,2.782,c=>{
   c.fillStyle=sun;c.fillRect(0,0,1.311,2.782)
   txt(c,'원투룸',.654,.369,.211,1.218,brown);txt(c,'상가',.651,.637,.213,1.264,brown)
   txt(c,'전월세',.651,.911,.211,1.264,brown)
   c.fillStyle=white;c.fillRect(0,1.109,1.311,.502)
   txt(c,'이민수 정신건강의학과의원',.651,1.366,.113,1.23,brown)
   c.fillStyle=pine;c.fillRect(0,1.633,1.311,.582)
   txt(c,'Moirita   2F',.651,1.926,.218,1.181,white)
   txt(c,'꼬마빌딩 매매',.651,2.495,.157,1.241,brown)
 })
 for(const [i,u] of [-10.077,-8.183,-6.289].entries()){
   side.surface(u,-.056,base+4.659,1.829,6.361,c=>{
     c.fillStyle=i?sun:pine;c.fillRect(0,0,1.829,6.361)
     if(!i){logo(c,.915,1.014,1.469);txt(c,'Moirita',.915,1.946,.433,1.689,white);txt(c,'Pasta & Pizza',.915,2.483,.238,1.692,white);txt(c,'모이리타 | 2F',.915,2.999,.202,1.692,white)}
     else{
       Array.from(i===1?'강북최고':'포유부동산').forEach((s,j)=>txt(c,s,.914,.668+j*.881,.716,1.47,brown))
       c.fillStyle=brown;c.fillRect(0,4.817,1.829,1.551);txt(c,'3F',.914,5.618,.836,1.661,sun)
     }
   })
 }
 wing.surface(-1.439,-.104,base+2.172,1.937,1.763,c=>{
   c.fillStyle=sun;c.fillRect(0,0,1.937,1.763)
   txt(c,'4U 포유부동산',.969,.654,.281,1.713,brown)
   txt(c,'로켓중개   |   공실제로',.969,1.026,.147,1.764,brown)
   txt(c,'대학상권 부동산 1등 파트너',.969,1.331,.134,1.794,brown)
 })
 wing.surface(-1.439,-.105,base+1.064,1.938,.431,c=>{
   c.fillStyle=white;c.fillRect(0,0,1.938,.431)
   txt(c,'이민수 정신건강의학과의원  4F',.969,.217,.128,1.824,pine)
 })
 for(const [i,h] of [pasta,office,clinic].entries()){
   wing.surface(-.736,-.096,h+1.583,1.613,3.351,c=>{
     c.fillStyle=[pine,sun,white][i];c.fillRect(0,0,1.613,3.351)
     Array.from(['모이리타','포유부동산','이민수의원'][i]).forEach((s,j)=>txt(c,s,.802,.419+j*.539,.483,1.011,i?brown:'#e79284'))
     txt(c,i?i+2+'F':'Pasta   Pizza',.802,3.001,.237,1.38,i?brown:white)
   })
   wing.surface(-4.621,-.108,h+1.614,1.223,.478,c=>{
     c.fillStyle=[pine,sun,white][i];c.fillRect(0,0,1.223,.478)
     txt(c,['모이리타','포유부동산','이민수의원'][i],.612,.239,.191,1.122,i?brown:white)
   }).position.y+=.948
 }
}
function street(k:RowKit){
 const {box,lettering:txt,ivory,dark,grey,surface}=k
 const [[u,d],[a,b],[x,z],[cab,edge],[lamp,curb]]=court
 for(let j=0;j<3;j++){
   const p=u-.417+j*.423
   box(k.gold,p,d,base+.95,.413,.584,1.913)
   surface(p,d-.302,base+.95,.406,1.899,c=>{
     c.fillStyle=sun;c.fillRect(0,0,.406,1.899)
     txt(c,'부동산',.203,.219,.106,.374,brown)
     for(let i=0;i<5;i++)txt(c,['원룸','상가','수익률','매매','임대'][(j+i)%5],.203,.541+i*.248,.134,.387,brown)
   })
 }
 box(dark,a,b,base-.046,.616,.486,.149)
 box(ivory,a,b,base+.723,.607,.085,1.439)
 surface(a,b-.053,base+.723,.592,1.429,c=>{
   c.fillStyle=white;c.fillRect(0,0,.592,1.429)
   txt(c,'TOUS les JOURS',.296,.188,.098,.544,pine)
   c.fillStyle='#6c4031';c.fillRect(.175,.416,.243,.449)
   txt(c,'ICE COFFEE',.296,1.162,.087,.512,brown)
 })
 for(let i=0;i<4;i++){
   box(i%2?dark:k.green,x,z,base-.037+i*.199,1.274,.614,.18)
   for(let j=0;j<9;j++)box(dark,x-.54+j*.133,z-.317,base-.037+i*.199,.096,.02,.084)
 }
 const ground=base-.41
 box(grey,cab,edge,ground+.659,.793,.601,1.366)
 box(ivory,cab,edge,ground+1.386,.841,.623,.088)
 for(const i of [-1,1])box(k.gold,cab+i*.145,edge-.309,ground+.986,.173,.027,.161)
 box(k.slate,lamp,curb,ground+3.683,.254,.289,7.421)
 box(k.slate,lamp,curb-1.179,ground+7.276,.293,2.416,.192)
 box(k.lamp,lamp,curb-1.883,ground+7.169,.209,.897,.024)
 surface(lamp,curb-.152,ground+1.378,.231,.382,c=>{
   c.fillStyle='#343139';c.fillRect(0,0,.231,.382);txt(c,'12',.115,.226,.128,.215,white)
 })
}
export function front20(k:RowKit,side:RowKit,wing:RowKit){
 shops(k);upper(k);stairsFront(k,side,wing);street(k)
}
