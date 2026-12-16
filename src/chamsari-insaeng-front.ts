import type {RowKit} from './ku-anam138'
import {base,split,stair,w,door,vape,jeon,study,reading,roof,outside} from './chamsari-insaeng-layout'
type C=CanvasRenderingContext2D
const wine='#762336',ochre='#ffbe19',navy='#153365',cream='#f5e4c3',ink='#37251a'
function disk(c:C,x:number,y:number,r:number,col:string){
 c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,7);c.fill()
}
function bowl(c:C,x:number,y:number,r:number,k:RowKit,hot=false){
 c.save();c.translate(x,y);c.scale(r,r*.733)
 for(const [j,col] of [[1,ink],[.91,'#171311'],[.824,hot?'#b3471b':'#e7d7b3']] as const)disk(c,0,0,j,col)
 for(let j=0;j<69;j++){
   const d=.684*Math.sqrt(k.random()),a=j*2.398
   disk(c,d*Math.sin(a),d*Math.cos(a),.026+k.random()*.116,['#a4805f','#e7ca94','#748430','#795336','#c2cb75'][j%5])
 }
 c.restore()
}
export function crown(c:C,x:number,y:number,r:number){
 c.save();c.translate(x,y);c.scale(r,r);c.strokeStyle='#f1be58';c.lineWidth=.062
 c.beginPath();c.moveTo(-.56,-.414);c.lineTo(-.777,-.974);c.lineTo(-.313,-.699);c.lineTo(0,-1.112)
 c.lineTo(.322,-.721);c.lineTo(.778,-.974);c.lineTo(.566,-.412);c.stroke()
 c.beginPath();c.arc(0,.142,.767,-1.646,4.571);c.stroke()
 c.fillStyle='#e3c88b';c.beginPath();c.moveTo(-.716,.113);c.quadraticCurveTo(-.113,-.949,.562,-.128)
 c.lineTo(.14,.714);c.lineTo(.117,.136);c.lineTo(-.276,.682);c.lineTo(-.09,.001);c.lineTo(-.656,.326);c.fill()
 disk(c,-.293,-.021,.047,navy);c.restore()
}
function glazing(k:RowKit,a:number,b:number,y:number,h:number,n:number){
 const {box,dark,glass}=k
 box(glass,(a+b)/2,.064,y+h/2,b-a,.037,h)
 for(const z of [y,y+h])box(dark,(a+b)/2,.016,z,b-a,.128,.059)
 for(let i=0;i<=n;i++)box(dark,a+(b-a)*i/n,.022,y+h/2,.053,.103,h)
 k.surface((a+b)/2,-.045,y+h/2,b-a,h,c=>{
   k.gradient(c,b-a,h,'#4a7296','#b2bcc1')
   for(let i=0;i<n;i++){
     c.fillStyle='#303d47';c.fillRect(i*(b-a)/n,h*(.63+.07*i),(b-a)/n-.05,h)
   }
 },.392)
}
function soup(k:RowKit){
 const {box,dark,surface,lettering:txt}=k
 const m=k.paint('#614536')
 box(m,(split+w)/2,.031,base+3.079,w-split,.404,1.569)
 surface((split+w)/2,-.184,base+3.079,w-split,1.559,c=>{
   c.fillStyle='#b99988';c.fillRect(0,0,w-split,1.559)
   for(let i=0;i<21;i++)for(let j=0;j<36;j++){
     c.fillStyle=['#873e2b','#954933','#a05541','#894433'][Math.floor(k.random()*4)]
     c.fillRect(j*.279,.077*i,.268,.067)
   }
 })
 box(dark,12.846,-.221,base+3.092,4.976,.134,1.278)
 surface(12.846,-.299,base+3.092,4.969,1.265,c=>{
   k.gradient(c,4.969,1.265,'#513826','#2e211a');c.strokeStyle='#d4ab77';c.lineWidth=.034
   c.strokeRect(.032,.032,4.901,1.202);c.beginPath();c.arc(.592,.639,.392,0,7);c.stroke()
   txt(c,'인생',.591,.636,.306,.668,cream);txt(c,'인생설렁탕',2.868,.628,.744,3.607,cream)
 })
 for(let i=0;i<6;i++){
   const u=8.941+i*1.49
   box(dark,u,-.374,base+3.825,.037,.515,.043)
   box(dark,u,-.633,base+3.81,.208,.121,.077)
   box(k.lamp,u,-.634,base+3.769,.174,.099,.008)
 }
 box(m,12.659,-.185,base+2.338,8.421,.439,.188)
 surface(12.659,-.413,base+2.339,1.572,.182,c=>txt(c,'◎ 인생설렁탕',.786,.089,.129,1.51,cream),.997)
 box(m,10.654,.052,base+.082,4.484,.176,.164)
 box(m,15.496,.052,base+.094,1.073,.176,.188)
 glazing(k,8.722,door-.841,base+.164,2.082,3)
 glazing(k,14.966,16.01,base+.187,2.049,1)
 box(m,14.731,.056,base+1.164,.417,.288,2.328)
 box(m,16.917,.458,base+1.143,1.828,.919,2.286)
 for(let i=0;i<4;i++){
   const u=9.272+i*1.006
   surface(u,-.093,base+1.182,.986,1.906,c=>{
     k.gradient(c,.986,1.906,i%2?'#442e28':'#efead8',i%2?'#64372b':'#ded3bd')
     txt(c,['설렁탕','소불고기','남궁뼈찜','점심특선'][i],.493,.196,.147,.91,i%2?cream:ink)
     bowl(c,.49,.629,.448,k,!!(i%2));bowl(c,.487,1.361,.376,k,i===2)
     txt(c,'인생설렁탕',.496,1.767,.098,.874,i%2?cream:ink)
   })
 }
 for(const u of [door-.828,door+.828]){
   box(m,u,.065,base+1.116,.071,.172,2.232)
   box(k.glass,u,.777,base+1.117,.025,1.408,2.198)
   box(k.silver,u,1.464,base+1.121,.046,.045,2.218)
 }
 surface(14.739,-.113,base+1.433,.343,.587,c=>{
   c.fillStyle=cream;c.fillRect(0,0,.343,.587);txt(c,'영업시간',.172,.139,.069,.306,ink)
   for(let i=0;i<5;i++){c.fillStyle='#96654c';c.fillRect(.04,.234+i*.052,.268,.011)}
 })
}
function zero(k:RowKit){
 const {box,surface,lettering:txt}=k
 const gold=k.paint('#edaa18')
 box(gold,(stair+split)/2,.04,base+3.053,split-stair,.437,1.586)
 surface((stair+split)/2,-.196,base+3.054,split-stair,1.565,c=>{
   k.gradient(c,split-stair,1.565,'#ffcf34','#ecaa1a')
   txt(c,'━ ZERO ━',2.434,.343,.352,2.886,'#941d16',true)
   txt(c,'전자담배',2.434,.954,.783,4.154,'#982325')
 })
 box(k.slate,stair+.36,.029,base+1.926,.629,.373,3.869)
 box(gold,split-.122,.044,base+1.115,.245,.262,2.23)
 glazing(k,4.264,vape-.846,base+.068,2.161,1)
 glazing(k,vape+.846,8.196,base+.068,2.161,1)
 for(const s of [-1,1]){
   const u=vape+s*.841
   box(k.silver,u,.057,base+1.154,.054,.119,2.304)
   box(k.glass,u,.746,base+1.144,.024,1.412,2.248)
   box(k.dark,u,1.206,base+1.109,.045,.057,.466)
 }
 surface(4.837,-.096,base+.726,.897,1.034,c=>{
   c.strokeStyle=ink;c.lineWidth=.033
   for(const [x,y,r] of [[.213,.213,.106],[.653,.218,.108],[.381,.659,.321],[.431,.337,.281]]){
     disk(c,x,y,r,'#e8a22c');c.stroke()
   }
   for(const j of [-1,1]){
     disk(c,.431+j*.124,.309,.029,ink)
     for(let i=0;i<4;i++){c.beginPath();c.moveTo(.377+j*.291,.582+i*.082);c.lineTo(.377+j*.131,.613+i*.082);c.stroke()}
   }
   disk(c,.432,.397,.047,ink)
 },.997)
}
function upper(k:RowKit){
 const {box,surface,lettering:txt,wall,dark}=k
 const blue=k.paint(navy),end=w-1.823
 box(wall,1.784,.079,base+3.214,3.553,.243,1.956)
 box(wall,.907,.076,base+1.166,.337,.243,2.343)
 surface(1.807,-.064,base+3.202,2.916,1.083,c=>{
   disk(c,.615,.534,.513,'#ffe5a8');disk(c,.581,.534,.254,'#f5b312')
   txt(c,'전',.663,.706,.313,.476,ink);txt(c,'땡전집',1.976,.553,.392,1.614,wine)
 },.995)
 for(let i=0;i<3;i++){
   const a=stair,b=i?w:end,h=[jeon,study,reading][i],left=i?4.113:3.723
   const top=[study,reading,roof][i]
   const start=i===2?h+.784:h+.269,height=i===2?1.643:1.476,right=i===1?8.471:7.379
   for(const [lo,hi] of [[h,start],[start+height,top]])box(wall,(a+b)/2,.119,(lo+hi)/2,b-a,.178,hi-lo)
   for(const [lo,hi] of [[a,left],[right,b-2.213],[b-.309,b]])box(wall,(lo+hi)/2,.119,start+height/2,hi-lo,.178,height)
   glazing(k,left,right,start,height,2)
   glazing(k,b-2.213,b-.309,start,height,1)
   if(i===2)for(const u of [5.134,b-1.515]){
     surface(u,-.067,h+1.599,1.612,1.603,c=>{
       c.fillStyle='#ba8c97';c.fillRect(0,0,1.612,1.603);c.strokeStyle=cream;c.lineWidth=.036;c.strokeRect(.071,.068,1.47,1.465)
       crown(c,.804,.674,.517);txt(c,'CHOSIM',.806,1.36,.184,1.319,cream)
     })
   }
 }
 box(blue,(stair+end)/2,-.056,jeon+2.389,end-stair,.311,.406)
 surface(10.336,-.237,jeon+2.397,4.053,1.011,c=>{
   for(const [i,s] of Array.from('땡전집').entries())txt(c,s,.759+i*1.239,.554,.884,1.257,i===1?'#ded3b4':'#ad486d')
 },.998)
 box(blue,10.659,-.086,study+2.692,8.046,.35,.892)
 surface(10.659,-.276,study+2.693,8.045,.902,c=>{
   k.gradient(c,8.045,.902,'#375699',navy)
   crown(c,.585,.464,.391)
   txt(c,'초심',1.989,.493,.789,1.838,ochre);txt(c,'스터디카페',4.873,.459,.713,3.812,'#f2eedf')
   txt(c,'2F | 3F',7.479,.461,.252,1.017,ochre)
 })
 box(dark,1.836,.233,jeon+.544,3.481,.099,1.086)
 box(k.red,1.801,.985,jeon+2.302,3.537,2.213,.134)
}
function pavement(k:RowKit){
 const {box,round,lettering:txt,surface}=k
 for(const [i,[u,d,b,t]] of outside.entries()){
   const y=base-.161+d*.121
   if(i===3||i===4){
     round(k.ivory,u,d,y+.219,.206,.438)
     round(k.wood,u,d,y+.766,.034,.873)
     for(let j=0;j<38;j++){
       const a=j*2.395,r=.271*k.random()
       box(j%2?k.green:k.leaf,u+r*Math.cos(a),d+r*Math.sin(a),y+.766+k.random()*.736,.146,.083,.242,a)
     }
   }else if(i===6){
     box(k.slate,u,d,y+3.646,.241,.254,7.51);box(k.slate,u,d-.989,y+7.362,.29,2.217,.212)
     box(k.lamp,u,d-1.704,y+7.247,.212,.718,.036)
   }else if(i===7||i===9){
     box(i===7?k.red:k.grey,u,d,y+.454,b,t,.926)
     box(k.dark,u,d-t/2,y+.768,b*.714,.04,.074)
   }else{
     box(k.dark,u,d,y+.053,b,t,.136)
     box(k.ivory,u,d,y+.903,b,.087,1.691)
     surface(u,d-.053,y+.903,b,1.678,c=>{
       const vape=i===1
       c.fillStyle=vape?ochre:i===0?cream:'#732d22';c.fillRect(0,0,b,1.678)
       txt(c,vape?'ZERO':i===0?'땡전집':'인생설렁탕',b/2,.182,.141,b*.929,vape||!i?ink:cream)
       if(vape)txt(c,'전자담배',b/2,.699,.092,b*.96,ink)
       else for(let j=0;j<3;j++)bowl(c,b/2,.524+j*.428,b*.418,k,j===1)
     })
   }
 }
}
export function front24(k:RowKit){
 soup(k);zero(k);upper(k);pavement(k)
}
