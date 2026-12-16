import type {RowKit} from './ku-anam138'
import {core,w,mid,door,y} from './chamsari-baguette-layout'

function shop(k:RowKit){
 const {box,round,glass,surface,lettering:txt,ivory}=k
 const blue=k.paint('#132e58'),azure=k.paint('#1759ab')
 box(blue,core/2,-.046,y+2.994,core,.359,1.079)
 for(const a of [2.413,3.572])box(ivory,core/2,-.052,y+a,core,.471,.086)
 surface(core/2,-.232,y+2.988,core-.117,.783,c=>{
   k.gradient(c,core-.117,.783,'#0f2345','#1c3857')
   txt(c,'PARIS BAGUETTE',2.349,.37,.429,4.348,'#fff')
   txt(c,'파리바게뜨',4.403,.69,.062,.35,'#fff')
 })
 for(const a of [.296,4.519]){
   box(ivory,a,.088,y+1.188,.592,.176,2.376)
   box(k.gold,a,-.043,y+1.814,.121,.092,.234)
 }
 box(blue,2.409,-.346,y+2.191,3.954,.738,.085)
 box(blue,2.409,-.685,y+2.079,3.954,.067,.172)
 surface(2.409,-.723,y+2.084,3.951,.184,c=>{
   c.fillStyle='#122c53';c.fillRect(0,0,3.951,.184)
   for(let i=0;i<3.95;i+=.033){c.fillStyle='#ffffff17';c.fillRect(i,0,.012,.184)}
   txt(c,'PARIS BAGUETTE',1.979,.092,.134,1.939,'#fff')
 })
 box(blue,3.044,.074,y+.247,2.359,.143,.494)
 box(glass,3.044,.068,y+1.387,2.359,.024,1.786)
 for(const u of [.59,1.862,4.221])box(blue,u,.021,y+1.173,.055,.094,2.346)
 box(glass,door-.569,.657,y+1.203,.031,1.202,1.963)
 for(const d of [.079,1.238])box(azure,door-.569,d,y+1.112,.063,.07,2.224)
 box(azure,door-.569,.657,y+.204,.059,1.214,.408)
 box(azure,door-.569,.657,y+2.164,.057,1.214,.082)
 round(k.silver,door-.483,1.156,y+1.134,.029,.658)
 surface(3.04,.022,y+1.276,2.319,1.56,c=>{
   txt(c,'밥 먹고',.44,.164,.153,.834,'#fff')
   txt(c,'파바 고!',.44,.355,.159,.852,'#7bcaff')
   const oval=(x:number,z:number,a:number,b:number,color:string)=>{
     c.fillStyle=color;c.beginPath();c.ellipse(x,z,a,b,0,0,Math.PI*2);c.fill()
   }
   oval(1.177,.596,.324,.324,'#f6f2e9')
   oval(1.177,.596,.307,.307,'#0b224b')
   txt(c,'B',1.209,.611,.461,.458,'#fff')
   txt(c,'P',1.102,.566,.427,.431,'#fff')
   for(const [i,label] of ['1,900','밥 먹지 파바 고!','파바 신상'].entries()){
     const x=[.296,1.285,1.969][i],z=i===1?1.004:.812
     c.fillStyle=i?'#68b5d6':'#ddd5c8';c.fillRect(x-.293,z,.586,1.56-z)
     txt(c,label,x,z+.093,.094,.567,'#fff')
     for(const s of [-1,1]){
       oval(x+s*.126,z+.298,.145,.12,'#b4662e')
       for(let j=-1;j<2;j++)oval(x+s*.126+j*.064,z+.298,.014,.079,'#f1c082')
     }
   }
 },.968)
 surface(.286,-.018,y+1.36,.439,.221,c=>{
   c.fillStyle='#202031';c.fillRect(0,0,.439,.221)
   txt(c,'안암역점',.22,.113,.078,.401,'#ffe0a8')
 })
}
function signs(k:RowKit,blade:RowKit){
 const {box,dark,surface,lettering:txt}=k
 box(dark,mid,-.118,y+2.622,w-core,.448,.839)
 surface(mid,-.348,y+2.626,2.468,.816,c=>{
   k.gradient(c,2.468,.816,'#5b5d63','#36383d')
   txt(c,'언더    하이볼',1.163,.405,.379,2.126,'#14151a')
   txt(c,'♜',.994,.381,.359,.273,'#e2dcd7')
   txt(c,'B1',2.311,.682,.113,.178,'#16161e')
 })
 for(const u of [4.956,w-.149])box(dark,u,.077,y+1.089,.259,.215,2.178)
 blade.surface(0,0,y+2.86,.786,.786,c=>{
   c.fillStyle='#fff6e1';c.beginPath();c.arc(.393,.393,.386,0,7);c.fill()
   txt(c,'HIGHBALL',.392,.268,.084,.572,'#bd7c4c')
   txt(c,'언더',.392,.486,.172,.576,'#392b23')
 },.996)
 for(const [u,d,b,h,label,sub,bg,fg] of [
   [4.493,-.223,.55,1.668,'스페셜 커피가','1,900원','#f1e9e2','#152346'],
   [4.995,-.59,.326,1.763,'생맥주','3+1','#ee8964','#232230'],
   [7.267,-.408,.492,1.648,'언더 하이볼','HIGHBALL','#ede5df','#232330'],
   [4.151,-2.449,.596,1.483,'마라탕','소주 2,000','#333335','#fff']
 ] as const){
   box(dark,u,d,y+h/2-.166,b,.128,h)
   box(dark,u,d,y-.164,b+.031,.369,.058)
   surface(u,d-.069,y+h/2-.166,b-.028,h-.055,c=>{
     c.fillStyle=bg;c.fillRect(0,0,b,h)
     txt(c,label,b/2-.014,.183,.111,b-.056,fg)
     txt(c,sub,b/2-.014,.378,.128,b-.059,fg)
     for(let i=0;i<3;i++){
       c.fillStyle=i===1?'#9d4021':'#eab75e';c.beginPath();c.arc(b*.47,.629+i*.29,b*.219,0,7);c.fill()
       c.fillStyle='#fbefd3';c.fillRect(b*.141,.753+i*.29,b*.645,.032)
     }
   })
 }
}
export function bakeryFront(k:RowKit,blade:RowKit){
 shop(k);signs(k,blade)
 const {box,dark,glass,silver,surface,lettering:txt}=k
 const brick=k.paint('#784438')
 for(const u of [.098,core/2,core-.098]){
   box(brick,u,.078,y+10.23,.209,.186,13.37)
   for(let i=0;i<98;i++)box(k.grey,u,-.018,y+3.582+i*.136,.21,.008,.006)
 }
 for(const a of [1.246,3.568]){
   for(const h of [3.712,5.496])box(dark,a,-.058,y+h,2.155,.142,.104)
   for(let j=0;j<4;j++){
     const u=a+(a<2?-1:1)*(.812+j*.078)
     box(glass,u,-.283,y+4.621,.021,.567,1.744)
     for(const d of [.019,-.559])box(dark,u,d,y+4.621,.05,.043,1.774)
     for(const v of [3.762,5.468])box(dark,u,-.283,y+v,.057,.587,.052)
   }
   box(dark,a,.051,y+6.028,2.16,.127,1.016)
   surface(a,-.021,y+6.026,2.143,1.005,c=>{
     k.gradient(c,2.143,1.005,'#16151a','#202025')
     for(let i=0;i<3;i++){
       const x=.355+i*.71
       c.fillStyle='#696469';c.fillRect(x+.343,0,.026,1.005)
       if(a<2){
         for(const r of [.249,.194]){c.fillStyle=r>.2?'#efe6d9':'#9b3a1e';c.beginPath();c.arc(x,.678,r,0,7);c.fill()}
         for(let j=0;j<22;j++){c.fillStyle=j%2?'#edd6ae':'#617138';c.fillRect(x+k.random()*.251-.129,.54+k.random()*.231,.044,.052)}
       }else txt(c,i===1?'마라탕':'NO.1',x,.679,.159,.629,i===1?'#fff':'#cb4c61',true)
     }
   })
   for(const h of [7.991,11.823,15.061]){
     box(k.slate,a,.052,y+h,2.141,.082,3.205)
     box(glass,a,-.035,y+h,2.141,.04,3.205)
     for(let j=0;j<4;j++)box(dark,a-1.071+j*.714,-.093,y+h,.054,.086,3.205)
     box(dark,a,-.098,y+h-.201,2.16,.075,.061)
   }
 }
 box(dark,2.411,-.152,y+6.872,4.768,.164,.713)
 surface(2.407,-.241,y+6.867,4.718,.71,c=>{
   c.fillStyle='#14141c';c.fillRect(0,0,4.718,.71)
   txt(c,'湯 火 功 夫',2.029,.343,.568,3.045,'#f9f5f2',true)
   c.fillStyle='#a83235';c.fillRect(3.475,.02,.287,.661)
   Array.from('마라탕').forEach((ch,i)=>txt(c,ch,3.618,.124+i*.214,.182,.231,'#fff'))
   txt(c,'고대안암점',4.206,.428,.119,.763,'#ecebec')
 })
 box(dark,mid,.105,y+9.993,w-core,.158,13.877)
 for(const u of [core+.079,w-.075,2.41])box(silver,u,-.205,y+(u<core?13.088:9.99),.047,.183,u<core?7.686:13.886)
 for(let i=0;i<76;i++){
   const h=3.122+i*.183,span=h<9.314?w-core:w
   box(silver,w-span/2,-.327,y+h,span,.232,.073)
 }
}
