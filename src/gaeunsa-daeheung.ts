import type {RowKit} from './ku-anam138'
import {finishes} from './gaeunsa-stop'
import {ediyaFloor,baekFloor,baekTables} from './gaeunsa-daeheung-layout'

export function drawDaeheung(k:RowKit){
  k.g.name='대흥빌딩 · 백소정과 주차장'
  const {box,round,dark,grey,wood,ivory,silver,gold,lamp,slate,surface,lettering,paint,random}=k
  const {board,pane,cream,black}=finishes(k)
  const whiteLine=paint('#e8e3d8'),stair=ediyaFloor,upper=baekFloor,oak=paint('#cb986a'),rice=paint('#faf5dc')
  box(slate,5.58,2.105/2,stair-.098,1.32,2.105,.196)
  box(ivory,4.93,4.01,stair+2.71,.133,8.02,5.42)
  box(ivory,4.93,10.87,upper+1.32,.133,1.88,2.64)
  box(slate,6.235,5.88,stair+2.71,.10,11.76,5.42)
  box(dark,5.58,11.76,upper+1.32,1.31,.123,2.64)
  box(oak,2.53,5.8,upper-.086,4.91,11.6,.172)
  box(oak,5.58,9.25,upper-.086,1.34,5.02,.172)
  box(cream,3.17,5.86,upper+2.58,6.21,11.72,.097)
  box(wood,.126,5.8,upper+1.27,.12,11.6,2.54)
  box(cream,2.5,11.57,upper+1.27,4.91,.12,2.54)
  for(let i=0;i<16;i++){
    const d=1.935+i*.31,y=stair+(i+1)*.18
    box(grey,5.58,d,y-.098,1.21,.312,.196)
    box(dark,5.58,d-.127,y+.006,1.19,.032,.012)
    box(wood,6.119,d,y+.897,.063,.331,.073)
    if(i%2===1)box(silver,6.119,d,y+.45,.038,.048,.90)
  }
  for(const u of [5.058,6.116]){
    box(gold,u,.36,stair+1.081,.042,.749,2.162)
    box(pane,u,.38,stair+1.081,.034,.709,2.064)
    box(gold,u,.714,stair+1.081,.052,.054,2.15)
    box(gold,u,.631,stair+1.13,.072,.064,.59)
  }
  box(cream,5.57,.67,stair+2.285,1.21,1.31,.064)
  round(lamp,5.57,.783,stair+2.232,.095,.021)
  box(lamp,5.56,5.63,upper+2.461,.55,.12,.056)
  for(const d of [.87,3.14,5.51,7.61,10.04]){
    box(lamp,2.55,d,upper+2.488,1.73,.071,.045)
    for(const u of [1.02,3.87]){
      round(dark,u,d,upper+2.29,.013,.46)
      round(black,u,d,upper+2.052,.167,.147)
      round(lamp,u,d,upper+1.971,.151,.016)
    }
  }
  for(let i=1;i<42;i++)box(wood,2.53,i*.275,upper+.002,4.8,.006,.004)
  for(let i=0;i<5;i++){
    const d=1.15+i*2.01
    box(wood,4.829,d,upper+1.64,.043,1.22,.84)
    box(rice,4.802,d,upper+1.64,.015,1.12,.75)
    box(slate,4.787,d,upper+1.64,.012,.87,.48)
    box(wood,4.777,d,upper+1.47,.008,.86,.122)
    for(let j=0;j<3;j++)box(cream,4.776,d-.24+j*.213,upper+1.69,.015,.12,.201)
  }
  for(const {u,d} of baekTables){
    const tx=u+(u<2?-.56:.56)
    box(dark,tx,d,upper+.924,.049,.062,.29)
    box(black,tx,d,upper+1.12,.326,.048,.224)
    box(silver,tx,d-.026,upper+1.12,.299,.011,.2)
    for(let i=0;i<3;i++)box(wood,tx-.093+i*.092,d-.035,upper+1.145,.074,.009,.067)
    box(dark,u,d,upper+.358,.227,.38,.716)
    box(wood,u,d,upper+.742,1.37,.806,.076)
    for(const s of [-1,1]){
      box(black,u,d+s*.72,upper+.218,1.30,.409,.436)
      box(oak,u,d+s*.891,upper+.663,1.31,.057,.461)
      box(black,u+s*.334,d,upper+.798,.587,.351,.036)
      round(rice,u+s*.29,d,upper+.849,.131,.065)
      round(gold,u+s*.29,d,upper+.889,.107,.016)
      round(silver,u+s*.548,d,upper+.877,.053,.131)
    }
  }
  for(let i=0;i<18;i++)box(dark,.214,.34+i*.64,upper+1.25,.046,.048,2.5)
  board(2.48,11.42,upper+1.48,2.38,.72,'#4a3426','#f2e4d8','百  愫  亭','정성을 담은 한 그릇')
  surface(5.086,-.161,upper+1.207,1.972,2.304,c=>{
    c.fillStyle='#e4e0db';c.fillRect(0,0,1.972,2.304)
    for(const [j,v] of [.239,1.974].entries())for(let i=0;i<3;i++){
      const a=.31+i*.67
      c.fillStyle='#494137';c.beginPath();c.arc(a,v,.313,0,Math.PI*2);c.fill()
      for(let n=0;n<158;n++){
        const r=.266*Math.sqrt(random()),t=random()*Math.PI*2
        c.fillStyle=['#e9c69d','#723c29','#e7e3cb','#52723c','#c1733f'][(n+j+i)%5]
        c.fillRect(a+Math.cos(t)*r-.016,v+Math.sin(t)*r-.016,.043,.037)
      }
    }
    lettering(c,'백소정 (百愫亭)',.986,.911,.16,1.79,'#a4594b')
    lettering(c,'정성을 담은 한 끼',.986,1.178,.102,1.53,'#463b31')
    lettering(c,'돈카츠  ·  마제소바',.986,1.356,.095,1.62,'#463b31')
  })
  for(const [i,t] of ['돈카츠','마제소바','온소바'].entries()){
    surface(.94+1.202*i,-.139,upper+1.19,.248,1.76,c=>{
      Array.from(t).forEach((s,j)=>lettering(c,s,.124,.266+j*.382,.186,.222,'#efc975'))
    },.99)
  }
  board(6.13,-.225,stair+1.9,.285,.235,'#153968','white','30')
  box(black,6.62,-1.45,stair+.84,.627,.095,1.591)
  surface(6.62,-1.511,stair+.84,.579,1.533,c=>{
    c.fillStyle='#f7f3ea';c.fillRect(0,0,.58,1.54)
    lettering(c,'백 소 정',.29,.22,.106,.53,'#353738')
    for(const [i,t] of ['돈카츠','마제소바'].entries()){
      const v=.582+i*.517
      c.fillStyle='#342822';c.beginPath();c.arc(.289,v,.191,0,Math.PI*2);c.fill()
      for(let j=0;j<112;j++){
        const r=.16*Math.sqrt(random()),a=random()*Math.PI*2
        c.fillStyle=['#fff0ce','#db8b41','#819448','#e6b365'][j%4]
        c.fillRect(.276+Math.sin(a)*r,v-.014+Math.cos(a)*r,.034,.033)
      }
      lettering(c,t,.291,v+.248,.066,.419,'#262626')
    }
  })
  for(const s of [-1,1])box(dark,6.62+s*.284,-1.29,stair+.372,.041,.051,.763)
  surface(2.245,-.243,stair+2.645,4.386,.444,c=>{
    c.fillStyle='#1e2630';c.fillRect(0,0,4.39,.45)
    lettering(c,'EDIYA COFFEE',2.16,.223,.36,3.43,'#ede1b8')
    lettering(c,'고대개운점',4.109,.221,.073,.468,'#f2f0e4')
    c.strokeStyle='#e6e1cd';c.lineWidth=.017;c.beginPath();c.arc(.254,.22,.17,0,Math.PI*2);c.stroke()
    lettering(c,'E',.254,.219,.235,.22,'#e6e1cd')
  })
  // The covered bay between 28 and 30 has two separate parking spaces.
  box(slate,9.19,6.16,30.072,5.54,12.32,.174)
  box(slate,9.19,5.8,32.82,5.54,11.6,.322)
  box(dark,9.19,.08,32.54,5.54,.19,.602)
  box(slate,9.19,11.56,31.36,5.52,.164,2.6)
  for(const u of [6.57,9.08,11.78])box(whiteLine,u,2.86,30.165,.073,5.65,.011)
  box(grey,9.08,6.38,31.38,.29,.31,2.53)
  box(slate,-2.06,5.07,30.071,4.04,10.14,.174)
  for(const u of [-3.32,-.83])box(whiteLine,u,2.58,30.17,.087,5.16,.011)
  round(silver,6.56,-2.72,31.63,.063,3.04)
  surface(6.56,-2.81,32.72,.865,.865,c=>{
    for(const [r,col] of [[.43,'#d33838'],[.345,'#226ab3']] as const){
      c.fillStyle=col;c.beginPath();c.arc(.432,.432,r,0,2*Math.PI);c.fill()
    }
    c.strokeStyle='#d33838';c.lineWidth=.076
    c.beginPath();c.moveTo(.152,.152);c.lineTo(.713,.713);c.stroke()
    lettering(c,'주정차금지',.43,.431,.123,.786,'white')
  },.99)
  board(6.56,-2.829,31.932,.719,.62,'#f3f1ed','#282a2a','주정차 금지구간','견인 지역')
}

export function drawGarden(k:RowKit){
  k.g.name='개운사길 29 · 주택 담장과 원영스위트 주차장'
  const {box,round,ivory,grey,silver,slate,dark,red,wood,paint,surface,random,lettering}=k
  const {board,pane,opaque,marble}=finishes(k)
  const stone=paint('#ccc7c0'),brick=paint('#733f32'),y=30.17
  box(slate,2.56,6.96,y-.237,5.12,13.92,.474)
  box(marble,2.56,13.75,y+1.66,5.12,.18,3.32)
  box(marble,5.21,7.03,y+1.69,.185,13.91,3.38)
  box(slate,1.9,.46,y+2.81,3.8,.91,.421)
  box(grey,4.421,1.077,y+.476,1.41,2.31,.952)
  box(opaque,4.421,1.077,y+1.582,1.41,2.24,1.26)
  box(silver,4.421,1.077,y+2.306,1.49,2.4,.225)
  for(let j=0;j<16;j++)box(ivory,3.76+j*.087,-.09,y+.48,.03,.064,.859)
  for(const u of [3.74,4.39,5.09])box(ivory,u,-.073,y+1.586,.059,.065,1.27)
  for(const d of [0,.77,1.61,2.18])box(ivory,3.69,d,y+1.58,.051,.06,1.26)
  box(silver,4.389,-.121,y+1.624,1.42,.071,.057)
  board(4.41,-.19,y+3.04,1.23,1.14,'#214888','#fff','P','원영스위트 주차장')
  board(.44,-.145,y+1.031,.78,1.21,'#243e74','#fff','P','입주민 전용')
  box(silver,.44,0,y+.344,.059,.065,.689)
  for(const d of [3.36,4.65,6,7.34,8.68,10.03,11.39,12.75]){
    box(grey,5.101,d,y+1.61,.052,.083,3.22)
    box(dark,5.056,d,y+.934,.04,1.38,.042)
  }
  box(stone,13.16,1.69,y+1.77,15.96,3.38,3.54)
  surface(13.16,-.023,y+1.815,15.96,3.63,c=>{
    c.fillStyle='#cfc8c0';c.fillRect(0,0,16,3.64)
    for(let j=0;j<15;j++){
      c.fillStyle='#a49c94';c.fillRect(1.102*j,0,.014,2.34)
      for(let i=0;i<85;i++){
        c.fillStyle='#6748310b';c.fillRect(j*1.102+random(),random()*2.34,.03,random()*.32)
      }
    }
    c.fillStyle='#493831';c.fillRect(0,0,16,1.13)
    for(let i=0;i<2600;i++){
      const a=random()*16,b=random()*1.13
      c.strokeStyle=i%2?'#936c5599':'#241e1cba';c.lineWidth=.009
      c.beginPath();c.moveTo(a,b);c.lineTo(a+random()*.09,b+.087);c.stroke()
    }
  },1,1,76)
  for(const h of [2.444,3.634])box(marble,13.16,.036,y+h,15.96,.254,.116)
  box(wood,13.16,1.716,y+3.581,15.96,3.19,.071)
  for(let i=0;i<4;i++)box(grey,13.94,-.117,y+.109+.2*i,3.99,.366-.069*i,.2)
  box(dark,13.94,-.121,y+1.303,3.76,.158,2.358)
  box(pane,14.61,-.225,y+1.388,1.783,.069,2.003)
  for(const u of [11.94,15.94])for(let j=0;j<21;j++)box(j%2?slate:grey,u,-.183,y+.054+j*.111,.394,.49,.108)
  box(grey,13.94,-.281,y+2.437,4.5,.786,.22)
  board(11.41,-.112,y+1.61,.348,.258,'#253f82','#fff','29')
  box(grey,12.17,-3.02,y+.441,.58,.408,.882)
  board(12.17,-3.246,y+.56,.513,.58,'#97252d','#fff','소화기')
  box(red,12.17,-3.247,y+.123,.58,.088,.199)
  round(slate,9.64,-3.07,y+3.342,.119,6.684)
  box(slate,9.64,-3.75,y+6.66,.113,1.56,.107)
  box(ivory,9.64,-4.41,y+6.59,.23,.571,.094)
  box(brick,9.04,7.529,y+5.09,7.27,8.25,3.58)
  box(dark,9.04,7.529,y+6.978,7.86,8.98,.196)
  for(const u of [6.61,9.42,11.3]){
    box(opaque,u,3.35,y+5.431,1.32,.174,1.55)
    box(silver,u,3.245,y+5.431,.049,.051,1.56)
  }
  surface(4.42,-.202,y+2.261,1.394,.15,c=>lettering(c,'주 차 관 리 실',.697,.075,.112,1.18,'#313a44'),.99)
}
