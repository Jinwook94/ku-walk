import type {RowKit} from './ku-anam138'
import {w,y,split,gate,tea,street} from './chamsari-tea-layout'

type C=CanvasRenderingContext2D
const red='#a72033',gold='#ffc127',ink='#292625'
function circle(c:C,x:number,z:number,r:number,fill:string){
 c.fillStyle=fill;c.beginPath();c.arc(x,z,r,0,Math.PI*2);c.fill()
}
function cup(c:C,x:number,z:number,h:number,color:string,pearls=true){
 c.save();c.translate(x,z);c.scale(h,h)
 c.fillStyle='#29170940';c.beginPath();c.ellipse(.035,.507,.315,.036,0,0,Math.PI*2);c.fill()
 c.beginPath();c.moveTo(-.311,-.447);c.lineTo(.311,-.447);c.lineTo(.233,.48);c.lineTo(-.233,.48);c.closePath()
 const fill=c.createLinearGradient(-.31,0,.31,0)
 fill.addColorStop(0,'#895945');fill.addColorStop(.18,color);fill.addColorStop(.52,color);fill.addColorStop(.88,'#fff5dc');fill.addColorStop(1,color)
 c.fillStyle=fill;c.fill()
 if(pearls)for(let j=0;j<3;j++)for(let i=0;i<6;i++)circle(c,-.192+i*.075+.019*(j%2),.427-j*.075,.034,'#372122')
 c.fillStyle='#ffffff46';c.fillRect(-.195,-.401,.051,.814)
 c.fillStyle=pearls?'#e8dfcf':ink;c.fillRect(-.327,-.503,.654,.091)
 c.fillStyle=pearls?red:gold;c.fillRect(-.102,-.251,.204,.385)
 c.fillStyle=pearls?'white':ink;c.textAlign='center';c.textBaseline='middle';c.font='bold .134px serif'
 c.fillText(pearls?'貢':'CAFE',0,-.139,.175);c.fillText(pearls?'茶':'GATE',0,.033,.175)
 c.restore()
}
export function menu(k:RowKit,u:number,d:number,h:number,b:number,t:number,title:string,n:number){
 const colors=['#fee6b6','#dfa572','#d96a76','#82b999','#925d4a','#b080c1']
 const coffee=u<split
 k.surface(u,d,h,b,t,c=>{
   k.gradient(c,b,t,n%2?'#fff9f4':colors[n%6],n%2?colors[n%6]:'#fff8eb')
   k.lettering(c,title,b/2,t*.158,Math.min(b*.157,t*.154),b*.923,n%2?ink:'white')
   cup(c,b*.403,t*.554,t*.481,colors[(n+1)%6],!coffee)
   cup(c,b*.693,t*.615,t*.369,colors[n%6],!coffee)
   k.lettering(c,coffee?'CAFE GATE':'Gong cha',b/2,t*.902,t*.063,b*.783,coffee?ink:red)
 },1,1,375)
}
function fascia(k:RowKit){
 const {surface,box,lettering:text,slate,lamp}=k
 const yellow=k.paint(gold),pink=k.paint('#ba6975')
 box(yellow,split/2,-.216,y+2.919,split,.47,1.363)
 surface(split/2,-.456,y+2.919,split,1.363,c=>{
   k.gradient(c,split,1.363,'#ffcf37','#e7a41a')
   for(let i=0;i<174;i++){c.fillStyle='#75430e0c';c.fillRect(k.random()*split,.458,.009,k.random()*.84)}
   cup(c,.383,.582,.879,'#f3e7c7',false)
   for(const [x,t] of [[1.595,'CAFE'],[3.533,'GATE']] as const){
     text(c,t,x-.022,.669,.598,1.241,ink);text(c,t,x,.619,.584,1.241,'white')
   }
   circle(c,2.563,.634,.343,ink);circle(c,2.563,.634,.302,gold);circle(c,2.563,.634,.279,ink)
   c.strokeStyle=gold;c.lineWidth=.048;c.lineJoin='round';c.beginPath()
   c.moveTo(2.341,.799);c.lineTo(2.522,.652);c.lineTo(2.377,.532);c.lineTo(2.474,.516)
   c.lineTo(2.601,.583);c.lineTo(2.767,.443);c.quadraticCurveTo(2.861,.458,2.736,.584);c.lineTo(2.41,.855);c.stroke()
   text(c,'NO.66  카페게이트 고대안암점',.891,1.242,.117,1.668,ink)
   text(c,'가맹문의 1599-1087',3.757,1.243,.107,1.187,ink)
 })
 for(let i=0;i<17;i++)k.round(lamp,.169+i*.256,-.379,y+2.197,.041,.076)
 const a=(split+w)/2,b=w-split
 box(k.ivory,a,-.229,y+2.912,b,.464,1.353)
 box(pink,a,-.337,y+2.246,b,.713,.157)
 surface(a,-.474,y+2.959,b,1.192,c=>{
   k.gradient(c,b,1.192,'#ded8c9','#f7eee2')
   c.textAlign='center';c.textBaseline='middle';c.font='bold .686px Georgia,serif'
   c.shadowColor='#24170fc9';c.shadowBlur=16;c.shadowOffsetY=7;c.fillStyle='#982432';c.fillText('Gong cha',2.014,.594,2.899)
   c.fillStyle='#fffdf6';c.fillText('Gong cha',1.981,.557,2.899)
   c.shadowBlur=c.shadowOffsetY=0;text(c,'貢茶',3.895,.552,.381,.749,red)
   text(c,'공차 고대안암점',3.854,.927,.071,.698,'#faf3e2')
 })
 for(const u of [.834,3.891,5.19,8.381]){
   box(slate,u,-.457,y+3.641,.025,.896,.029)
   box(k.silver,u,-.889,y+3.609,.273,.064,.064)
   box(lamp,u,-.884,y+3.575,.26,.058,.01)
 }
}
function glass(k:RowKit){
 const {box,dark,silver,surface,lettering:text}=k
 const yellow=k.paint('#f2ae14')
 box(yellow,.711,.033,y+1.125,1.422,.169,2.25)
 box(yellow,split-.129,.033,y+1.125,.258,.168,2.25)
 box(dark,split+.119,.033,y+1.125,.238,.182,2.25)
 box(k.slate,w-.166,.033,y+1.125,.332,.184,2.25)
 for(const [u,b,m] of [[gate,split-.252,yellow],[tea,w-.332,dark]] as const){
   for(const s of [-1,1])box(m,u+s*.612,-.047,y+1.109,.069,.109,2.218)
   box(m,u-.55,.613,y+.077,.063,1.139,.154)
   box(m,u-.55,1.156,y+1.1,.066,.073,2.2)
   box(k.glass,u-.55,.611,y+1.134,.038,1.061,1.939)
   box(silver,u-.477,1.067,y+1.046,.043,.034,.681)
   const left=u+.639
   box(k.glass,(b+left)/2,.003,y+1.134,b-left,.028,2.095)
   box(m,(b+left)/2,-.036,y+.063,b-left,.091,.126)
   box(m,(b+left)/2,-.029,y+2.161,b-left,.095,.093)
   surface((b+left)/2,-.029,y+1.616,b-left,.943,c=>{
     c.fillStyle='#c6e4f5';c.beginPath();c.moveTo(0,.714);c.lineTo(b-left,0);c.lineTo(b-left,.203);c.lineTo(0,.929);c.fill()
   },.154)
 }
 box(dark,.69,-.078,y+1.006,.706,.075,1.611)
 surface(.69,-.12,y+1.006,.651,1.554,c=>{
   c.fillStyle='#f7eee2';c.fillRect(0,0,.651,1.554)
   text(c,'BEST MENU',.326,.123,.079,.55,ink)
   for(let j=0;j<4;j++){
     cup(c,.159,.344+j*.326,.235,['#f3c8cd','#ae6c34','#efc977','#93b784'][j],false)
     text(c,['딸기 라떼','아메리카노','바닐라 라떼','말차 라떼'][j],.424,.317+j*.326,.051,.312,ink)
     c.fillStyle='#9c826a';c.fillRect(.287,.393+j*.326,.239,.009)
   }
 })
 surface(.69,-.119,y+1.955,.943,.221,c=>text(c,'· Cafe gate ·',.47,.108,.157,.908,ink,true),.999)
 surface(3.436,-.052,y+.537,1.367,.804,c=>{
   k.gradient(c,1.367,.804,'#fff4dd','#ebc4c2')
   text(c,'매일 마시는',.398,.202,.124,.645,ink)
   text(c,'커피의 기준',.398,.369,.13,.661,ink)
   cup(c,.996,.421,.529,'#86513c',false)
 })
 for(const [i,t] of ['우리가 사랑하는 맛','Happy Bookmark','Hot Tea'].entries())menu(k,6.357+i*.966,-.063,y+1.366,.757,.741,t,i+1)
 for(const [i,t] of ['Milk Tea','Chocolate','Fruit Tea','Seasonal','Green Tea'].entries())menu(k,6.223+i*.573,-.061,y+.513,.549,.763,t,i)
 surface(w-.161,-.067,y+1.684,.318,.264,c=>{
   c.fillStyle='#1f2a4d';c.fillRect(0,0,.318,.264)
   text(c,'고려대로24길',.159,.055,.045,.301,'white');text(c,'17',.159,.165,.154,.247,'white')
 })
}
export function teaFront(k:RowKit,blade:RowKit,backBlade:RowKit){
 fascia(k);glass(k)
 for(const m of [blade,backBlade]){
   m.surface(0,0,y+1.974,.604,.604,c=>{
     circle(c,.302,.302,.301,red);circle(c,.302,.302,.283,'white');circle(c,.302,.302,.267,red)
     m.lettering(c,'貢茶',.302,.255,.201,.432,'white');m.lettering(c,'Gong cha',.302,.422,.078,.391,'white')
   },.999)
 }
 const wood=k.paint('#604335')
 for(const [u,d,b,a] of street.slice(0,2)){
   k.box(wood,u,d,y+1.066,b,a,2.132)
   for(let i=0;i<12;i++)k.box(k.wood,u+(i-5.5)*b/12,d-.091,y+1.066,.012,.018,2.132)
   k.box(k.slate,u,d-.095,y+1.116,.178,.038,.051)
 }
 k.box(k.dark,-1.038,.122,y+2.227,2.076,.73,.183)
 k.surface(w+.548,.194,y+1.223,.891,.388,c=>{
   c.fillStyle='#efe8d8';c.fillRect(0,0,.891,.388);k.lettering(c,'불법 광고물',.446,.114,.097,.713,red)
   k.lettering(c,'부착금지',.446,.271,.131,.673,ink)
 })
 k.round(k.grey,-.501,-.495,y+3.798,.086,7.981)
 for(let i=0;i<7;i++)k.round(i%2?k.dark:k.gold,-.501,-.495,y+.121+i*.116,.094,.116)
}
