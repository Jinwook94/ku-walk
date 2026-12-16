import type {RowKit} from './ku-anam138'
import {frontage} from './chamsari-glazing'
import {boards,coolers,core,depth,divider,pots,salmonFloor as floor,width} from './chamsari-26-55-layout'

const y=floor(0)
const cream='#fff3df',charcoal='#1b1a23',gold='#f9d349',wine='#a22c31'
function face(k:RowKit,w:number,front=false){
  const {box,wall,grey,surface,random}=k
  const b=front?2.47:0,h=9.735-b
  box(wall,w/2,.084,y+b+h/2,w,.168,h)
  surface(w/2,-.012,y+b+h/2,w,h,c=>{
    c.fillStyle='#838084';c.fillRect(0,0,w,h)
    for(let i=0;i<w/.917;i++)for(let j=0;j<h/.606;j++){
      c.fillStyle=['#b9b7b8','#bfbebd','#b7b6b5','#bab9b8'][Math.floor(random()*4)]
      c.fillRect(.917*i,.606*j,.906,.597)
    }
    for(let j=0;j<w*h*450;j++){
      c.fillStyle=j%2?'#4c43373d':'#f8ece448';c.fillRect(w*random(),h*random(),.013,.014)
    }
  },1,1,91)
  box(grey,w/2,-.039,floor(3),w+.083,.301,.096)
}
function upper(k:RowKit,front:boolean){
  const {box,dark,grey,glass,surface,silver}=k
  const bronze=k.paint('#895a4a')
  for(const n of [1,2]){
    const b=floor(n)+.991,tilt=n===1&&front
    const slots=front?tilt?[[.374,1.821,2],[2.84,5.31,3],[6.184,8.79,3],[9.421,11.938,3]]:
      [[.664,2.144,2],[3.769,5.234,2],[6.838,8.349,2],[9.908,11.391,2]]:[[2.797,4.192,2]]
    for(const [l,r,count] of slots){
      const u=(l+r)/2,w=r-l,h=tilt?1.216:1.272
      box(dark,u,-.031,b+h/2,w+.083,.097,h+.104)
      surface(u,-.087,b+h/2,w,h,c=>{
        k.gradient(c,w,h,tilt?'#362729':'#374550',tilt?'#665143':'#817e74')
        for(let j=0;j<count;j++){
          const a=w*j/count
          c.fillStyle=j%2===0?'#93b4bf50':'#877e7638'
          c.fillRect(a,0,w/count,h)
          if(tilt){
            c.fillStyle='#ead8c8';c.fillRect(a+.073,.109,.216,.306)
            c.fillStyle='#b94536';c.fillRect(a+.087,.177,.176,.198)
            c.fillStyle='#98afb6a8';c.fillRect(a,.762,w/count,h-.762)
          }else{
            c.fillStyle='#31343864';c.fillRect(a,0,w/count,.141)
          }
        }
      },1,1,97)
      box(grey,u,-.108,b+h+.099,w+.233,.36,.074)
      box(silver,u,-.117,b-.052,w+.101,.246,.058)
      for(let i=0;i<=count;i++)box(tilt?bronze:dark,l+i*w/count,-.111,b+h/2,.046,.087,h)
      if(!tilt||l<1)continue
      box(bronze,u,-.145,b+.741,w,.11,.059)
      for(let j=0;j<count;j++){
        const a=l+w*j/count
        const inset=k.surface(a+w/count/2,-.31,b+.57,w/count-.039,.487,c=>{
          k.gradient(c,w/count,.49,'#5e777c','#a6b9bb')
        },.66)
        inset.rotation.x=-.78
        box(bronze,a+w/count/2,-.486,b+.406,w/count,.038,.044)
        for(const x of [a+.012,a+w/count-.012])k.f.box(bronze,x,b+.573,.312,.474,.039,.042,Math.PI/2,.769)
        box(glass,a+w/count/2,-.116,b+.215,w/count,.021,.342)
      }
    }
  }
}
function pub(k:RowKit){
  const {box,dark,surface,lettering,silver,glass}=k
  for(const x of [.121,core-.109])box(dark,x,.024,y+1.23,.221,.173,2.46)
  for(const s of [-1,1]){
    const u=core/2+s*1.194
    box(glass,u,.535,y+1.126,.04,1.056,2.242)
    box(silver,u,.987,y+1.129,.05,.059,2.262)
    box(silver,u-s*.034,.811,y+1.065,.036,.046,.778)
  }
  box(dark,core/2,-.228,y+2.494,core,.669,.562)
  surface(core/2,-.576,y+2.494,core,.558,c=>{
    k.gradient(c,core,.56,charcoal,'#29242c')
    for(const [i,t] of ['소주','생DRAFT','병맥주'].entries()){
      const x=.471+i*.94
      lettering(c,t,x,.177,.148,.855,gold)
      lettering(c,i===2?'2900원':'1900원',x,.372,.158,.85,gold)
    }
  })
  box(dark,1.346,-.201,y+3.528,2.895,.419,1.468)
  surface(1.346,-.416,y+3.528,2.872,1.451,c=>{
    k.gradient(c,2.88,1.46,'#1a1a24','#342b34')
    c.strokeStyle='#ad875b';c.lineWidth=.019;c.strokeRect(.06,.065,2.754,1.32)
    c.font='bold .62px AppleMyungjo,serif';c.textBaseline='middle'
    for(const [j,t] of ['이룬','포차'].entries()){
      c.strokeStyle=j?'#64ce92':'#ec6068';c.lineWidth=.019
      c.strokeText(t,.163+j*1.272,.54,1.257)
    }
    lettering(c,'소주 2,900₩   병맥주 2,900₩',1.436,1.151,.164,2.602,cream)
  })
  surface(2.78,-.09,y+1.601,.245,.267,c=>{
    k.gradient(c,.25,.27,'#162f60','#25437a')
    lettering(c,'고려대로26길',.122,.065,.034,.225,'white')
    lettering(c,'55',.122,.174,.098,.188,'white')
  })
  box(dark,7.845,-.132,y+6.612,6.954,.216,.877)
  surface(7.845,-.252,y+6.612,6.937,.867,c=>{
    k.gradient(c,6.95,.88,'#473232','#201821')
    for(const [i,t] of ['새우꼬치','생드래프트'].entries()){
      lettering(c,t,.931+i*5.044,.23,.184,1.388,cream)
      lettering(c,i?'1,900원':'900원',.931+i*5.044,.592,.298,1.305,'#ffa56c')
    }
    lettering(c,'円砲車',3.974,.451,.615,2.17,'#fff9eb',true)
    lettering(c,'90',2.556,.451,.618,1.158,'#c83137',true)
  })
}
function alley(k:RowKit){
  const {box,silver,grey,dark,ivory,surface,lettering}=k
  box(dark,3.847,-.096,y+4.653,5.891,.154,3.759)
  surface(3.847,-.184,y+4.653,5.881,3.74,c=>{
    k.gradient(c,5.9,3.75,'#dcb79d','#ecd1b5')
    c.fillStyle='#432c2c';c.fillRect(0,0,5.9,.795)
    lettering(c,'90엔포차',2.482,.379,.482,2.572,cream)
    lettering(c,'영업시간  17:00 ~ 05:00',4.836,.57,.132,1.813,cream)
    c.strokeStyle='#44302c';c.lineWidth=.025;c.strokeRect(.113,.896,5.65,2.71)
    c.fillStyle='#73483e';c.fillRect(2.857,.921,.022,2.65)
    for(const [i,t] of ['새우꼬치','오징어꼬치','닭날개튀김','닭날개꼬치','은행꼬치','마늘꼬치'].entries()){
      lettering(c,t,.947,1.112+i*.367,.184,1.394,charcoal)
      lettering(c,'900원',2.235,1.112+i*.367,.19,.817,charcoal)
    }
    for(const [i,t] of ['生 드래프트  1900원','하이볼 2900원 부터~','17시 ~ 18시 사이에','生 드래프트 주문시 2+1','4인당 파인애플 샤베트 서비스!!','빔프로젝트 스포츠관람 가능','100인 단체룸 보유'].entries())
      lettering(c,t,4.318,1.133+i*.37,.17,2.589,i===3?wine:charcoal)
  })
  for(let i=0;i<6;i++){
    const x=depth-1.021-i*.379
    box(grey,x,-.136,y+1.442,.299,.227,.413)
    box(ivory,x,-.261,y+1.476,.184,.033,.121)
    box(silver,x,-.156,y+1.841,.033,.038,.41)
  }
  for(let i=0;i<4;i++)box(silver,depth/2,-.194,y+2.055+i*.071,depth,.048,.044)
  for(const d of coolers){
    const x=depth-d
    for(const t of [-.336,.336])box(grey,x+t,-.354,y-.402,.091,.612,.418)
    box(ivory,x,-.354,y+.312,.939,.709,1.041)
    for(let j=0;j<12;j++)box(grey,x,-.723,y-.052+j*.063,.823,.032,.023)
    box(silver,x+.35,-.235,y+1.404,.071,.058,1.207)
  }
}
function shops(k:RowKit){
  const {box,dark,surface,lettering,round,grey,ivory,lamp,random}=k
  const oak=k.paint('#a45e39')
  frontage(k,core,divider,3.792,y,y+2.49)
  frontage(k,divider,width-.08,9.617,y,y+2.49)
  for(const u of [divider,width-.12])box(dark,u,.007,y+1.267,.251,.25,2.534)
  for(let i=0;i<4;i++){
    const x=4.545+(i+.5)*.478
    box(oak,x,.01,y+.48,.48,.063,.96)
    box(oak,x,.01,y+2.263,.48,.063,.502)
    for(const s of [-1,1])box(oak,x+s*.202,.01,y+1.488,.074,.063,1.062)
  }
  const w=divider-core
  box(oak,core+w/2,-.123,y+2.926,w,.334,.988)
  surface(core+w/2,-.303,y+2.926,w,.98,c=>{
    k.gradient(c,w,.98,'#854930','#b46e45')
    for(let i=0;i<500;i++){
      c.fillStyle=i%2?'#31180b29':'#ffc9961e'
      c.fillRect(w*random(),random(),.002+random()*.007,.98)
    }
    lettering(c,'연 어 집',2.315,.53,.636,2.46,'#46252c')
    lettering(c,'연 어 집',2.291,.485,.636,2.46,'#fffbff')
  })
  box(ivory,9.415,-.094,y+3.051,5.839,.298,1.098)
  surface(9.415,-.255,y+3.051,5.83,1.09,c=>{
    k.gradient(c,5.83,1.09,'#fcfcff','#e5e6ea')
    c.fillStyle='#b98b47';c.fillRect(0,0,1.548,1.09)
    for(let i=0;i<90;i++){
      const t=i*.494,r=.044+i*.0068
      c.beginPath();c.ellipse(.76+Math.cos(t)*r,.544+Math.sin(t)*r*.69,.099,.071,t,0,Math.PI*2)
      c.fillStyle=['#9f5937','#c59b62','#f3d799','#ece4bd'][i%4];c.fill()
    }
    c.font='900 .61px AppleMyungjo,serif';c.textBaseline='middle'
    for(const [i,t] of [...'황제곱창'].entries()){
      c.fillStyle=i<2?'#252d49':'#c03632';c.fillText(t,1.858+i*.99,.471)
    }
    lettering(c,'고대본점   02)922-1379',4.915,.967,.124,1.626,charcoal)
  })
  for(const [x,w] of [[7.747,2.142],[11.215,1.683]])surface(x,-.023,y+.873,w,.164,c=>{
    k.gradient(c,w,.17,'#353136','#19191c')
    lettering(c,'황제곱창     HwangJeGopChang',w/2,.086,.082,w-.16,cream)
  })
  surface(10.705,-.035,y+1.509,.543,.894,c=>{
    k.gradient(c,.55,.9,'#f3d12d','#ffe76d')
    lettering(c,'치즈',.272,.283,.226,.481,wine)
    lettering(c,'곱창',.272,.54,.226,.481,charcoal)
  })
  surface(11.57,-.038,y+1.453,.917,.763,c=>{
    for(const [j,col] of ['#fff5da','#ffaabe'].entries()){
      const x=.267+j*.389
      for(const a of [-.124,.124,0]){
        c.fillStyle=col;c.beginPath();c.arc(x+a,a?.177:.351,a?.078:.213,0,6.284);c.fill()
        c.lineWidth=.016;c.strokeStyle=charcoal;c.stroke()
      }
      lettering(c,'•  •',x,.304,.112,.251,charcoal)
      lettering(c,'(oo)',x,.426,.102,.219,wine)
    }
    lettering(c,'황 제 곱 창',.462,.661,.126,.83,'#ffe08d')
  },.98)
  for(let i=0;i<21;i++){
    const x=3.156+i*.446,t=y+3.931-.296*Math.sin(Math.PI*i/10)**2
    if(i<20){
      const dy=y+3.931-.296*Math.sin(Math.PI*(i+1)/10)**2-t
      box(dark,x+.223,-.621,t+dy/2,Math.hypot(.446,dy)+.008,.021,.023,Math.atan2(dy,.446))
    }
    round(lamp,x,-.621,t-.081,.039,.124)
  }
  for(const [i,[x,d,w,h]] of boards.entries()){
    box(dark,x,d,y+.266,.056,.052,1.062)
    box(grey,x,d,y-.281,w,h,.103)
    box(ivory,x,d,y+.632,w,.069,.956)
    surface(x,d-.041,y+.632,w,.951,c=>{
      k.gradient(c,w,.96,cream,'#eee2dc')
      lettering(c,['90엔포차','이룬포차','황제곱창'][i],w/2,.108,.088,w-.032,charcoal)
      for(let j=0;j<3;j++){
        c.fillStyle=['#813a26','#b9854b','#a85030'][j]
        c.fillRect(.024,.194+j*.24,w-.05,.211)
        lettering(c,['꼬치','생맥주','곱창'][i],w/2,.29+j*.24,.087,.331,cream)
      }
    })
  }
  const green=k.paint('#526431'),clay=k.paint('#784234')
  round(grey,-.394,.175,y+.013,.17,.832)
  for(const d of pots){
    round(clay,width+.31,d,y-.028,.226,.491)
    for(let i=0;i<7;i++)box(green,width+.23+random()*.17,d+random()*.29-.145,y+.412,.116,.074,.42+random()*.357,random()-.5)
  }
}
export function drawSalmon(k:RowKit,left:RowKit,right:RowKit){
  face(k,width,true);upper(k,true);pub(k);shops(k)
  face(left,depth);upper(left,false);alley(left)
  face(right,depth);upper(right,false)
  for(const [j,side] of [left,right].entries()){
    const x=j?-.624:depth+.624
    if(j)side.box(side.ivory,x,0,y+6.872,1.213,.188,5.04)
    side.surface(x,-.104,y+6.872,1.208,5.032,c=>{
      side.gradient(c,1.21,5.04,'#fbf8ef','#e1e1dc')
      for(const [i,t] of ['the','카','우','보','이','엔','포','차'].entries())
        side.lettering(c,t,.6,.273+i*.628,.504,1,i<5?charcoal:wine)
    })
  }
}
