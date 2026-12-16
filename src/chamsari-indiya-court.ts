import type {RowKit} from './ku-anam138'
import {patio as h,racks,street} from './chamsari-indiya-layout'

export function indiyaCourt(k:RowKit){
 const {box,ivory,wood,leaf,green,round,red,dark,silver,surface,lettering}=k
 const blue=k.paint('#2167aa')
 for(const [i,[u,d]] of racks.slice(0,2).entries()){
   for(let j=0;j<(i?5:9);j++){
     const x=i?u-.395:u,z=i?d-.314+j*.151:d-.948+j*.228
     box(i||j%3===0?red:wood,x,z,h+.743,.814,.065,.799,-.034*j)
     for(const s of [-1,1]){
       box(silver,x+s*.213,z-.037,h+.262,.027,.034,.536,s*.28)
       box(silver,x+s*.154,z-.035,h+.289,.031,.032,.027)
     }
   }
 }
 const [a,b]=racks[2]
 box(red,a,b,h+.414,.351,.347,.079)
 for(const i of [-1,1])for(const j of [-1,1])box(red,a+i*.144,b+j*.141,h+.194,.064,.064,.388,i*.114)
 round(ivory,8.086,2.812,h+.252,.161,.503)
 for(let i=0;i<11;i++)box(i%2?green:leaf,8.071+(k.random()-.5)*.196,2.82+k.random()*.138,h+.674,.049,.035,.397+.375*k.random(),(i-5)*.083)
 round(k.grey,8.098,3.294,h+.043,.148,.086)
 round(k.grey,8.098,3.294,h+.589,.024,1.178)
 for(let i=0;i<10;i++)box(silver,8.098,3.294,h+1.131,.352,.064,.009,i*Math.PI/10)
 box(k.grey,8.098,3.294,h+1.131,.074,.131,.074)
 box(ivory,7.891,-.012,h+1.472,.371,.109,.048)
 for(const x of [7.712,8.054])box(ivory,x,.009,h+1.094,.313,.034,.413)
 for(const [u,d] of street.slice(2,4)){
   const beer=u>12
   box(dark,u,d,h+.041,.581,.498,.092)
   box(ivory,u,d,h+.864,.584,.092,1.598)
   surface(u,d-.052,h+.864,.583,1.592,c=>{
     k.gradient(c,.583,1.592,'#f6ede3','#cfd5cd')
     lettering(c,beer?'77맥주':'오늘통닭',.291,.102,.101,.509,'#265845')
     for(let i=0;i<3;i++){
       const y=.336+i*.407
       c.fillStyle='#594035';c.beginPath();c.ellipse(.291,y,.236,.141,0,0,7);c.fill()
       for(let j=0;j<40;j++){
         const r=Math.sqrt(k.random()),t=2.4*j
         c.fillStyle=['#ab4217','#d99135','#688740','#f0bd71'][j%4]
         c.beginPath();c.arc(.291+r*.179*Math.cos(t),y+r*.089*Math.sin(t),.033,0,7);c.fill()
       }
       lettering(c,['통닭','양념치킨','순살치킨'][i],.291,y+.181,.061,.471,'#443424')
     }
     c.fillStyle='#285239';c.fillRect(0,1.417,.583,.175)
     lettering(c,beer?'77맥주':'오늘통닭',.291,1.504,.094,.513,'#fff')
   })
 }
 box(blue,11.91,2.032,h+.047,.416,.401,.102)
 round(silver,11.91,2.032,h+.859,.013,1.681)
 for(let i=0;i<21;i++)box(wood,14.114,.176+i*.151,h+.973,.095,.142,1.972)
 for(const y of [.466,1.494])box(dark,14.019,1.688,h+y,.068,3.155,.082)
 for(const d of [.886,2.191,3.478]){
   round(dark,14.728,d,h+.262,.326,.578)
   round(wood,14.728,d,h+1.48,.081,2.483)
   for(let i=0;i<76;i++){
     const t=i*2.398,r=.452*(1-i/122)
     box(i%3?green:leaf,14.728+r*Math.sin(t),d+r*Math.cos(t),h+1.133+i*.028,.326,.351,.429,t)
   }
 }
 box(dark,15.292,-.138,h+.492,1.419,.401,1.294)
 surface(15.292,-.347,h+.492,1.401,1.271,c=>{
   k.gradient(c,1.401,1.271,'#3c7484','#153b47')
   lettering(c,'설빙    SULBING',.701,.202,.159,1.288,'#fff')
   for(const x of [.366,1.04]){
     c.fillStyle='#745141';c.beginPath();c.arc(x,.756,.286,0,Math.PI);c.fill()
     for(let i=0;i<59;i++){
       const t=i*2.4,r=Math.sqrt(i/59)
       c.fillStyle=i%5?'#fffbdc':x<.5?'#da3c36':'#b69b68'
       c.beginPath();c.arc(x+r*.219*Math.cos(t),.651+r*.141*Math.sin(t),.062,0,7);c.fill()
     }
   }
 })
}
