import type {RowKit} from './ku-anam138'
import {lobby,chicken,patio,curry,gym,core,mid,front,l,w} from './chamsari-indiya-layout'

type C=CanvasRenderingContext2D
const red='#b6282c',white='#f4f4e9',green='#1d6850'
function disk(c:C,x:number,y:number,r:number,color:string){
 c.fillStyle=color;c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fill()
}
function bird(c:C,x:number,y:number,s:number){
 c.save();c.translate(x,y);c.scale(s,s)
 for(const [r,col] of [[.492,green],[.457,white],[.43,green]] as const)disk(c,0,0,r,col)
 for(const d of [-1,0,1])disk(c,d*.095,-.213,.087,white)
 disk(c,0,.022,.255,white);disk(c,-.092,-.015,.028,green)
 c.fillStyle='#e99a54';c.beginPath();c.moveTo(-.336,.071);c.lineTo(-.171,.014);c.lineTo(-.179,.144);c.fill()
 disk(c,.065,.226,.155,white)
 for(const a of [-.056,.077]){disk(c,.21+a,.173,.081,white);disk(c,.218+a,.16,.044,green)}
 c.restore()
}
function platter(c:C,x:number,y:number,r:number,k:RowKit){
 disk(c,x,y,r,'#382c25');disk(c,x,y,r*.92,'#cc7538')
 for(let j=0;j<65;j++){
   const a=j*2.389,t=Math.sqrt(j/65)*r*.813
   disk(c,x+t*Math.cos(a),y+t*Math.sin(a),(.112+k.random()*.104)*r,['#b83d1a','#e0943c','#843414','#daa13e','#48783d'][j%5])
 }
}
function indian(k:RowKit,c:C,b:number,h:number){
 c.save();c.beginPath();c.rect(0,0,b,h);c.clip()
 k.gradient(c,b,h,'#a11f28','#c43839')
 for(const x of [.084*b,.923*b])platter(c,x,h*.541,Math.min(h*.587,b*.114),k)
 const x=b*.255,y=h*.397
 for(let j=0;j<20;j++){
   const a=j*Math.PI/10
   disk(c,x+h*.247*Math.cos(a),y+h*.247*Math.sin(a),h*.033,'#ffcf91')
 }
 disk(c,x,y,h*.175,white)
 k.lettering(c,'INDIYA',b*.452,h*.391,h*.331,b*.302,white)
 c.fillStyle=white;c.fillRect(b*.611,h*.216,b*.17,h*.347)
 k.lettering(c,'인디야',b*.695,h*.39,h*.245,b*.162,red)
 k.lettering(c,'INDIAN CUISINE   인도요리 전문점',b*.554,h*.682,h*.116,b*.486,white)
 k.lettering(c,'T.929-8347   2F',b*.679,h*.872,h*.102,b*.246,white)
 c.restore()
}
function tower(k:RowKit,north:RowKit,south:RowKit){
 const {box,surface,lettering:txt}=k
 const b=10.746,h=12.801
 const sheet=surface(0,0,gym+6.084,b,h,c=>{
   k.gradient(c,b,h,'#4976a6','#29435f')
   const n=11
   for(let j=0;j<n;j++){
     const x=b*j/n,p=b/n
     for(let i=0;i<8;i++){
       const y=i*h/8
       c.fillStyle=['#7cadd28c','#3f749761','#173c6b69','#7590ae54'][Math.floor(k.random()*4)]
       c.fillRect(x,y,p,h/8)
       c.fillStyle='#cce5ff3b';c.beginPath();c.moveTo(x,y+.71);c.lineTo(x+p,y+.4)
       c.lineTo(x+p,y+.51);c.lineTo(x,y+.99);c.fill()
       if(j===7&&i%2===1){
         c.fillStyle='#182731';c.fillRect(x+.047,y+.082,p-.094,1.424)
         c.fillStyle='#c1c5c5';c.fillRect(x+.127,y+.181,p-.254,1.213)
         c.fillStyle='#495865';c.fillRect(x+.196,y+.272,p*.257,1.034)
         c.fillRect(x+p*.51,y+.272,p*.266,1.034)
       }
     }
   }
   txt(c,'MEGA STAY',3.868,2.508,.601,5.662,'#ececf1')
   txt(c,'메가스테이 안암점  010.XXXX.XXXX',3.82,3.076,.215,5.71,'#dddfe3')
   c.lineJoin='round';c.textAlign='center';c.textBaseline='middle'
   for(const [v,a,t,col] of [['스 마 일 보 이 G Y M',5.419,.724,'#ba242b'],['1:1 P.T 다이어트 6951-3501',6.089,.424,'#2a3870']] as const){
     c.font='900 '+t+'px sans-serif';c.lineWidth=.062;c.strokeStyle=white;c.strokeText(v,5.21,a,9.26)
     c.fillStyle=col;c.fillText(v,5.21,a,9.26)
   }
   for(let j=0;j<=n;j++){c.fillStyle='#213444';c.fillRect(j*b/n,0,.032,h)}
   for(let i=0;i<8;i++){c.fillStyle='#253547';c.fillRect(0,i*h/8,b,.036)}
 },1,88,149)
 const p=sheet.geometry.getAttribute('position')
 for(let i=0;i<p.count;i++){
   const u=p.getX(i)+b/2
   p.setX(i,u);p.setZ(i,-1.079+1.161*Math.sin(Math.PI*u/b))
 }
 box(k.slate,mid,1.26,curry+1.291,core,.363,3.188)
 box(k.wall,12.511,front+.117,39.273,3.514,.371,13.694)
 for(const [side,x] of [[north,(l+front)/2],[south,l/2]] as const){
   const span=side===north?l-front:l
   side.surface(x,-.028,36.841,span,18.535,c=>{
     k.gradient(c,span,18.535,'#947e76','#b2a096')
     for(let i=0;i<span;i+=.16)for(let j=0;j<18.535;j+=.094){
       c.fillStyle=k.random()<.5?'#d5b8a529':'#44312822';c.fillRect(i,j,.151,.085)
     }
   },1,1,69)
   for(let i=0;i<5;i++)for(const s of [-1,1]){
     side.box(k.dark,x+2.815*s,-.084,curry+1.286+i*3.171,1.491,.113,1.362)
     side.box(k.slate,x+2.815*s,-.148,curry+1.286+i*3.171,1.369,.024,1.246)
   }
 }
 for(let i=0;i<4;i++){
   box(k.dark,12.43,front-.121,gym+1.311+3.224*i,2.37,.081,1.532)
   box(k.glass,12.43,front-.189,gym+1.311+3.224*i,2.252,.027,1.428)
   box(k.silver,12.43,front-.211,gym+1.311+3.224*i,.048,.039,1.408)
 }
}
function stack(k:RowKit,blade:RowKit){
 const {box,ivory,dark,lettering:txt,surface}=k
 box(ivory,mid,.098,lobby+4.309,core,.383,4.114)
 surface(mid,-.106,lobby+4.307,3.16,4.104,c=>{
   c.save();c.translate(0,2.421);indian(k,c,3.16,1.683);c.restore()
   c.fillStyle='#d4cdd2';c.fillRect(0,0,3.16,1.131)
   txt(c,'M  MEGA STAY',1.538,.433,.401,2.878,'#33222a')
   txt(c,'메가스테이 안암점   010.XXXX.XXXX     4,5,6F',1.591,.851,.114,2.967,'#392828')
   c.fillStyle='#eac641';c.fillRect(0,1.202,3.16,1.164)
   txt(c,'Smileboy-gym',1.569,1.722,.446,3.005,'#221e21')
   txt(c,'T.6951-3501   1:1PT  다이어트',1.561,2.112,.204,2.973,'#a52925')
 })
 for(const h of [1.181,2.388])box(dark,mid,-.123,lobby+6.359-h,3.195,.09,.054)
 box(k.red,.163,-.631,lobby+5.112,.158,1.231,2.874)
 for(const s of [-1,1])blade.surface(0,s*.127,lobby+5.112,1.181,2.847,c=>{
   c.fillStyle=red;c.fillRect(0,0,1.181,2.847)
   Array.from('인도요리').forEach((v,i)=>txt(c,v,.591,.374+.557*i,.531,.872,white))
   txt(c,'INDIYA',.591,2.565,.209,1.026,white)
 }).rotation.y=s>0?Math.PI:0
 for(const x of [.224,2.864]){
   box(dark,x,-.291,lobby+.935,.411,.246,1.991)
   surface(x,-.425,lobby+.936,.391,1.972,c=>{
     c.fillStyle='#382321';c.fillRect(0,0,.391,1.972)
     for(let i=0;i<5;i++)platter(c,.194,.195+i*.391,.162,k)
   })
 }
}
function restaurantFront(k:RowKit,wing:RowKit){
 const {box,glass,silver,ivory,surface,lettering:txt}=k
 const teal=k.paint('#23906f')
 for(const a of [3.32,7.893]){
   box(teal,a,.482,patio+1.208,a<4?.251:.816,.84,2.676)
   for(let j=0;j<(a<4?2:7);j++)box(k.green,a+(j-(a<4?.5:3))*.107,.044,patio+1.209,.011,.044,2.656)
 }
 box(ivory,6.082,.203,patio+3.142,5.8,.427,1.278)
 surface(6.078,-.022,patio+3.141,5.769,1.249,c=>{
   k.gradient(c,5.77,1.249,'#e2e0d6','#c6c5be')
   bird(c,1.217,.564,.961)
   for(const [i,v] of ['서울','3대','치킨'].entries())txt(c,v,.431,.294+i*.314,.246,.591,green)
   txt(c,'오늘통닭',3.568,.54,.734,3.534,green)
   txt(c,'S I N C E   1 9 7 7',3.627,1.036,.141,3.011,green)
 })
 wing.surface(1.724,-.514,patio+3.146,3.397,1.244,c=>{
   c.fillStyle='#e3dfd2';c.fillRect(0,0,3.397,1.244)
   bird(c,.825,.462,.782)
   txt(c,'오늘통닭',.895,1.002,.317,1.511,green)
   txt(c,'고대안암점',2.598,.332,.174,1.237,green)
   txt(c,'929-1977',2.598,.966,.228,1.225,green)
 })
 box(ivory,8.746,1.832,patio+3.137,.576,3.637,1.243)
 for(const [a,b] of [[3.261,8.315],[10.211,14.277]]){
   const x=(a+b)/2
   box(ivory,x,front,chicken-.186,b-a,.146,1.132)
   box(glass,x,front,chicken+1.303,b-a,.033,1.836)
   box(ivory,x,front,chicken+2.429,b-a,.164,.454)
   for(let j=0;j<=7;j++)box(silver,a+(b-a)*j/7,front-.041,chicken+1.305,.043,.09,1.855)
   for(const v of [.401,2.213])box(ivory,x,front-.031,chicken+v,b-a,.124,.06)
 }
 for(const a of [8.328,10.18])box(silver,a,front-.023,chicken+1.133,.083,.148,2.266)
 box(glass,10.061,front+.554,chicken+1.117,.024,1.129,2.228)
 box(ivory,9.253,front,chicken+2.419,1.893,.285,.434)
 surface(9.253,front-.152,chicken+2.417,1.877,.417,c=>{
   c.fillStyle=white;c.fillRect(0,0,1.877,.417);txt(c,'오늘통닭 & 77맥주',.938,.212,.142,1.678,green)
 })
 surface(12.211,front-.198,chicken+2.843,4.111,1.142,c=>{
   c.fillStyle='#d5d1c4';c.fillRect(0,0,4.111,1.142)
   bird(c,.613,.573,.93)
   txt(c,'수제치킨이 맛있는 호프전문점',2.598,.208,.154,2.862,green)
   txt(c,'77맥주',2.496,.719,.711,2.819,green)
 })
 box(ivory,12.214,front,chicken+2.836,4.134,.379,1.173)
 box(glass,6.941,.132,curry+.738,7.421,.031,1.568)
 for(let j=0;j<=12;j++)box(silver,3.221+j*.617,.068,curry+.728,.043,.105,1.608)
 box(k.red,6.973,.191,curry+2.206,7.57,.451,1.411)
 surface(6.972,-.041,curry+2.205,7.536,1.4,c=>indian(k,c,7.536,1.4))
 for(let i=0;i<7;i++){
   const u=3.413+i*.879
   box(ivory,u,-.129,curry-.039,.17,.334,.052)
   box(k.lamp,u,-.282,curry-.008,.142,.053,.037)
 }
}
export function indiyaFront(k:RowKit,north:RowKit,wing:RowKit,blade:RowKit,south:RowKit){
 tower(k,north,south);stack(k,blade);restaurantFront(k,wing)
}
