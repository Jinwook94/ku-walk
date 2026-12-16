import type {RowKit} from './ku-anam138'
import {l,y} from './chamsari-baguette-layout'

function side(k:RowKit,north:boolean){
 const {box,dark,surface,lettering:txt}=k
 surface(l/2,-.013,y+9.823,l,14.193,c=>{
   c.fillStyle='#633d32';c.fillRect(0,0,l,14.193)
   for(let i=0;i<107;i++)for(let j=0;j<90;j++){
     c.fillStyle=['#994f41','#995345','#864539','#a55749'][Math.floor(k.random()*4)]
     c.fillRect(i*.089,j*.16,.082,.15)
   }
 },1,1,78)
 for(let i=0;i<4;i++){
   const h=y+[4.96,8.353,11.667,14.881][i]
   for(let j=0;j<6;j++){
     const a=(north?l-1.066:1.066)+(north?-1:1)*j*1.316
     box(dark,a,-.068,h,1.341,.081,1.904)
     box(k.slate,a,-.122,h,1.254,.044,1.806)
     box(k.glass,a,-.165,h,1.249,.027,1.799)
     if(i===0&&north)surface(a,-.192,h,1.247,1.792,c=>{
       if(j<3){
         c.fillStyle='#dbb3a4';c.fillRect(0,0,1.247,.699)
         txt(c,['OPEN','GRAND','고대안암점'][j],.625,.214,.224,1.224,'#ffe8bc')
         txt(c,['꿔바로우 계란볶음밥','마라탕 마라샹궈','탕화쿵푸'][j],.622,.508,.129,1.231,'#25212a')
       }
       c.fillStyle='#231f21';c.fillRect(0,1.163,1.247,.629)
       txt(c,'마라탕  ·  마라샹궈',.622,1.384,.122,1.209,'#fff')
       txt(c,'NO.1',.621,1.641,.142,1.167,'#f45552')
     },.986)
   }
 }
}
export function bakeryAlley(k:RowKit,north:RowKit,south:RowKit){
 side(north,true);side(south,false)
 const {box,dark,silver,slate,round,lettering:txt,surface}=k
 const granite=k.paint('#684439'),navy=k.paint('#152d4b')
 box(granite,-2.594,4.316,y+1.281,5.188,8.383,2.897)
 box(silver,-2.533,.098,y+1.014,4.659,.077,2.358)
 for(let j=0;j<34;j++){
   box(k.grey,-2.533,.049,y-.133+j*.069,4.653,.023,.013)
   if(j>29)for(let i=0;i<13;i++)if(k.random()>.38)box(dark,-4.673+i*.351,.029,y-.104+j*.069,.089,.014,.026)
 }
 surface(-2.594,.036,y+2.493,5.18,.583,c=>{
   c.fillStyle='#593c36';c.fillRect(0,0,5.18,.583)
   for(let i=0;i<6200;i++){c.fillStyle=i%2?'#d7b19455':'#2319138a';c.fillRect(k.random()*5.18,k.random()*.583,.018,.012)}
   c.fillStyle='#ffc356';c.fillRect(1.941,.153,1.04,.248)
   txt(c,'운전면허  3F',2.462,.279,.155,.971,'#ad281a')
 })
 round(k.grey,-5.367,-.285,y+3.895,.13,8.381)
 for(let j=0;j<8;j++)round(j%2?dark:k.gold,-5.367,-.285,y-.143+.12*j,.135,.121)
 surface(-5.018,.023,y+1.415,.302,1.629,c=>{
   c.fillStyle='#303b50';c.fillRect(0,0,.302,.235)
   txt(c,'5',.151,.116,.137,.23,'#fff')
   for(const a of [.582,1.056]){
     c.fillStyle='#ffe56d';c.fillRect(0,a,.302,.374)
     txt(c,'무단투기금지',.151,a+.093,.067,.289,'#bb2220')
     txt(c,'NO DUMPING',.151,a+.213,.052,.283,'#242222')
   }
 })
 for(let i=0;i<3;i++)for(let j=0;j<[5,6,4][i];j++){
   const u=-1.482+i*.542,h=y-.068+j*.188
   box(dark,u,-.448,h,.489,.717,.121)
   for(const s of [-1,1])box(dark,u+s*.245,-.448,h+.063,.037,.755,.157)
   for(const v of [-.064,-.832])box(dark,u,v,h+.081,.531,.035,.035)
   for(let j=0;j<8;j++)box(slate,u-.22+j*.064,-.828,h,.012,.032,.131)
 }
 box(k.wall,-7.654,4.012,y+1.052,1.723,2.028,2.486)
 box(silver,-7.884,3.502,y+2.786,.876,.498,.818)
 surface(-7.884,3.245,y+2.786,.852,.797,c=>{
   c.fillStyle='#aca9a1';c.fillRect(0,0,.852,.797)
   c.fillStyle='#37383b';c.beginPath();c.arc(.394,.398,.331,0,7);c.fill()
   c.strokeStyle='#b8b9b4';c.lineWidth=.013
   for(let j=1;j<15;j++){c.beginPath();c.arc(.394,.398,j*.023,0,7);c.stroke()}
   for(let j=0;j<7;j++){c.fillStyle='#838489';c.fillRect(.741,.116+j*.082,.068,.034)}
 })
 for(let j=0;j<3;j++)for(let i=0;i<12;i++){
   const wire=(t:number)=>y+4.143+j*.131+.321*t-.517*Math.sin(Math.PI*t)
   const h=wire(i/12),v=wire((i+1)/12)
   box(dark,-5.367+(i+.5)*.445,-.302-j*.048,(h+v)/2,.452,.022,.021,Math.atan2(v-h,.445))
 }
 for(let j=0;j<6;j++)box(k.grey,-5.224,.963+j*1.346,y+1.212,.119,.207,2.766)
 box(navy,-7.654,4.012,y+2.329,1.821,2.138,.103)
 box(slate,-7.866,2.972,y+.842,.752,.077,1.952)
 box(silver,-7.624,2.904,y+.796,.143,.07,.042)
 for(const [u,d] of [[-5.629,5.112],[-7.942,.578]]){
   box(slate,u,d,y+.274,.593,.579,.873)
   box(k.red,u,d,y+.742,.647,.631,.083)
   for(const s of [-1,1])box(dark,u+s*.216,d,y-.143,.098,.128,.118)
 }
}
