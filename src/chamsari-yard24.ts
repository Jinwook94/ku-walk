import type {Geography} from './geo'
import type {RowKit} from './ku-anam138'
import {east,north,span,depth,pairPole,parked24} from './chamsari-yard24-layout'
import {study,reading,roof} from './chamsari-insaeng-layout'

function slab(k:RowKit,geo:Geography){
 const floor=k.surface(0,0,0,depth,span,c=>{
   k.gradient(c,depth,span,'#aaa8a1','#868480')
   for(let i=0;i<17500;i++){
     c.fillStyle=i%3?'#3b333420':'#fff5de54'
     c.fillRect(k.random()*depth,k.random()*span,.032*k.random(),.041*k.random())
   }
   for(let i=0;i<520;i++){
     c.fillStyle=i%2?'#28302118':'#dfcead1c'
     c.beginPath();c.arc(k.random()*depth,k.random()*span,.174*k.random(),0,7);c.fill()
   }
   c.fillStyle='#1819220e'
   for(const car of parked24){
     const x=car.z-north,y=east-car.x
     for(let n=0;n<18;n++)c.fillRect(x-2.512+n*.028,y-1.061+n*.015,5.024-n*.056,2.122-n*.03)
   }
   for(let j=0;j<4;j++){
     c.fillStyle='#34333248';c.fillRect(.143+3.211*j,0,.013,span)
   }
   for(const y of [.622,2.181,3.265,4.817]){
     for(let j=0;j<145;j++){
       c.fillStyle='#27231e07';c.fillRect(.3+k.random()*5,y-.123+k.random()*.081,.846,.152)
     }
   }
 },1,64,105)
 const p=floor.geometry.attributes.position
 for(let i=0;i<p.count;i++){
   const u=span/2-p.getY(i),v=depth/2+p.getX(i)
   p.setXYZ(i,u,geo.meshHeight(east-Math.max(.001,Math.min(span-.001,u)),north+Math.max(.001,Math.min(depth-.001,v)))+.215,-v)
 }
 floor.geometry.computeVertexNormals()
 floor.geometry.computeBoundingSphere()
 floor.name='고려대로24길 24 후면 주차면'
}

export function yard24(k:RowKit,rear:RowKit,geo:Geography){
 const {box,round,dark,silver,grey,wall,ivory}=k
 slab(k,geo)
 const p=east-pairPole[0],v=pairPole[1]-north,h=geo.meshHeight(...pairPole)+.208
 round(grey,p,v,h+4.976,.113,10.01)
 for(let i=0;i<8;i++)round(i%2?k.gold:dark,p,v,h+.061+i*.123,.121,.125)
 for(const y of [1.748,3.559,6.392,8.382]){
   round(dark,p,v,h+y,.119,.069)
   box(silver,p+.18,v,h+y,.419,.061,.054)
 }
 round(silver,p+.105,v-.096,h+4.61,.022,9.232)
 const gate=29.793
 box(grey,span/2,depth,gate-.211,span,.226,.436)
 for(let i=0;i<=4;i++)box(silver,i*span/4,depth,gate+.889,.058,.089,1.846)
 for(let i=0;i<15;i++)box(grey,span/2,depth,gate+.037+i*.126,span,.067,.077)
 for(let i=0;i<4;i++)box(silver,(i+.5)*span/4,depth-.063,gate+.924,2.216,.027,.036,i%2?-.874:.874)
 box(wall,span,depth/2,30.133,.176,depth,1.988)
 box(dark,span,2.082,31.448,.111,4.151,1.346)
 box(silver,span,2.082,32.142,.141,4.152,.046)
 for(let j=0;j<4;j++)box(dark,span,4.127+j*2.421,31.641,.086,.08,1.387)
 for(const y of [31.438,32.262])box(dark,span,7.808,y,.063,7.492,.058)
 const {surface,lettering:txt}=rear
 surface(2.256,-.023,30.616,.613,.377,c=>{
   c.fillStyle='#cc9928';c.fillRect(0,0,.613,.377)
   txt(c,'CCTV',.31,.125,.119,.474,'#453720')
   txt(c,'녹화중',.31,.269,.078,.379,'#342d2a')
 })
 for(const [u,y] of [[.344,31.324],[.517,31.388],[.61,31.405]]){
   rear.box(dark,2.168,-u/7,y,4.387,.039,.022,.076)
   rear.round(dark,4.333,-u/7,y+.362,.015,.415)
 }
 rear.round(silver,1.128,-.083,35.7,.062,9.843)
 for(let j=0;j<6;j++)rear.round(dark,1.128,-.083,31.378+1.649*j,.071,.054)
 rear.box(grey,2.341,-.124,31.899,4.729,.184,.171)
 for(const a of [.352,1.482,2.871,4.221])rear.box(dark,a,-.129,31.899,.062,.193,.184)
 for(const a of [4.482,4.729])rear.round(grey,a,-.106,32.341,.081,2.611)
 rear.box(dark,8.183,-.109,30.821,6.572,.214,2.441)
 rear.box(ivory,8.183,-.342,32.179,6.628,.771,.278)
 rear.box(wall,8.183,-.321,(roof+32.309)/2,6.53,.638,roof-32.309)
 rear.box(silver,8.183,-.341,roof+.04,6.67,.777,.123)
 const stone=(width:number)=>(c:CanvasRenderingContext2D)=>{
   c.fillStyle='#665e57';c.fillRect(0,0,width,8.412)
   for(let i=0;i<69;i++)for(let j=-1;j<width/.271;j++){
     const a=118+Math.floor(66*rear.random())
     c.fillStyle='rgb('+a+','+(a-12)+','+(a-23)+')'
     c.fillRect(j*.271+(i%2)*.132,i*.123,.263,.116)
   }
 }
 surface(8.183,-.648,36.51,6.53,8.394,stone(6.53),1,1,114)
 k.surface(.317,4.903,36.51,.638,8.394,stone(.638),1,1,114)
 for(const y of [study,reading]){
   rear.box(silver,2.376,-.066,y+2.996,4.952,.091,.239)
   rear.box(dark,3.453,-.047,y+1.682,1.18,.136,1.149)
   for(const s of [-1,1]){
     rear.box(rear.glass,3.453+s*.268,-.129,y+1.682,.493,.039,.961)
     surface(3.453+s*.268,-.155,y+1.682,.469,.893,c=>{
       c.fillStyle='#30333a';c.fillRect(0,0,.469,.893)
       c.strokeStyle='#bfa169';c.lineWidth=.019;c.strokeRect(.027,.028,.413,.837)
       txt(c,y===study?'2F':'3F',.232,.443,.192,.414,'#ffefd3')
     })
   }
 }
}
