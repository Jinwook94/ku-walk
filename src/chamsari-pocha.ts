import type {Group} from 'three'
import {createRowKit,type RowKit} from './ku-anam138'
import {base as y} from './chamsari-photolab-layout'
import {pocha,pochaRow,seam,back,front,door,lower,run,start,count,end,stair,seats,kitchen,air} from './chamsari-pocha-layout'

const red='#9e2928',blue='#173877',black='#24232c',white='#fcf8ef'
function signs(k:RowKit){
  const {surface,box,lettering:t,dark,silver,ivory}=k
  function billboard(a:number,d:number,w:number,angle=0){
    surface(a,d,y+3.327,w,.939,c=>{
      k.gradient(c,w,.939,'#fffafa','#d5d2d0')
      for(const [i,[label,color]] of [[ '소주',red],['·맥주',blue],['⇒',red],['3,500',black],['원',red]].entries()){
        const left=[.048,.24,.445,.592,.863][i],r=[.24,.439,.587,.861,.955][i]
        t(c,label,w*(left+r)/2,.403,.433,(r-left)*w,color)
      }
      t(c,'고연전포차    T.010-XXXX-XXXX',w*.746,.782,.081,.452*w,black)
    }).rotation.y=angle
  }
  box(dark,front/2,1.206,y+3.327,front+.16,.238,.991)
  box(silver,.055,3.379,y+3.327,.175,4.561,.991)
  billboard(front/2,1.077,front+.118);billboard(-.042,3.374,4.532,-Math.PI/2)
  box(silver,.465,.406,y+2.485,.063,1.489,.066)
  box(silver,.465,-.222,y+2.708,.057,.053,.447)
  for(const s of [-1,1]){
    surface(.465+s*.062,-.223,y+2.919,.784,.784,c=>{
      c.fillStyle=white;c.beginPath();c.arc(.392,.392,.38,0,7);c.fill();c.strokeStyle='#adacb0';c.lineWidth=.018;c.stroke()
      t(c,'✹',.392,.184,.193,.191,red)
      t(c,'고',.237,.375,.15,.15,red);t(c,'연',.392,.375,.15,.15,blue)
      t(c,'전',.546,.375,.15,.15,black);t(c,'포차',.392,.541,.134,.322,blue)
    },.999).rotation.y=s*Math.PI/2
  }
  box(ivory,.617,-.046,y+1.078,1.235,.09,2.156)
  surface(.617,-.099,y+1.078,1.235,2.156,c=>{
    k.gradient(c,1.235,2.156,'#ece9e2','#c5bfb6')
    t(c,'소주·맥주  ⇒',.307,.139,.119,.526,red);t(c,'3,500원',.875,.139,.111,.571,black)
    c.fillStyle=red;c.fillRect(.322,.239,.589,.162);t(c,'일일 호프 전문',.618,.321,.081,.521,white)
    const items=[['볶음류','삼겹철판','소세지야채볶음','김치제육볶음','모래집볶음'],
      ['찌개류','나가사키짬뽕탕','돼지고기고추장찌개','김치찌개','해물계란탕','만두전골'],
      ['지짐류','모듬소세지','김치전','계란말이','해물파전'],['튀김류','순살깐풍기','순살치킨','감자튀김','새우튀김'],
      ['기타류','삼각김밥','계란찜','콘치즈'],['사이드메뉴','라면','공기밥','누룽지']]
    for(const [i,[title,...rows]] of items.entries()){
      const a=.046+i%2*.593,b=.473+Math.floor(i/2)*.554
      t(c,'[ '+title+' ]',a+.264,b,.068,.398,black)
      for(const [j,label] of rows.entries()){
        t(c,label,a+.185,b+.079+j*.076,.058,.369,black)
        t(c,['13.8','9.8','9.8','7.8','13.8'][j],a+.464,b+.079+j*.076,.055,.13,black)
      }
    }
  },1,1,480)
  for(const [d,w,label] of [[.648,1.283,'예약/대관'],[2.223,1.774,'마약']] as const){
    surface(-.037,d,y+1.137,w,2.149,c=>{
      k.gradient(c,w,2.149,'#fffef7','#d0cec9')
      t(c,label,w/2,.411,.362,w*.936,red)
      t(c,label==='마약'?'삼각김밥':'010-XXXX-XXXX',w/2,.846,.188,w*.91,black)
    }).rotation.y=-Math.PI/2
  }
  surface(front+.019,.66,y+1.532,1.097,.849,c=>{
    c.fillStyle=white;c.fillRect(0,0,1.097,.849)
    for(const [i,s] of ['소주','맥주','3,500원'].entries())t(c,s,.548,.154+i*.263,.224,.966,i===1?blue:red)
  }).rotation.y=Math.PI/2
}
function nook(k:RowKit){
  const {surface,box,silver,slate,red,lettering:t}=k
  box(slate,3.045,1.302,y+1.417,1.33,.084,2.834)
  surface(3.045,1.254,y+1.253,1.33,2.496,c=>{
    k.gradient(c,1.33,2.496,'#102337','#13405c')
    for(let j=0;j<34;j++)for(let i=-.116*(j%2);i<1.33;i+=.232){
      c.fillStyle='#94abbb44';c.fillRect(i,j*.074,.227,.004);c.fillRect(i,j*.074,.004,.074)
    }
    for(let i=0;i<13;i++){
      c.strokeStyle=i%2?'#e3b848':'#f7df92';c.lineWidth=.016
      c.beginPath();c.arc(.747,1.348,.41+k.random()*.221,i,i+1.151);c.stroke()
    }
    c.fillStyle='#dbc26b';c.fillRect(.531,.757,.147,.628);c.fillRect(.423,1.094,.366,.757)
    c.fillStyle='#c7dce2';c.fillRect(.423,1.28,.366,.311)
    t(c,'KRUSH',.606,1.432,.087,.349,blue,true);t(c,'KRUSH',1.121,1.218,.067,.299,white,true)
    t(c,'×  KU',1.121,1.335,.06,.299,white)
    c.fillStyle='#da7838';c.beginPath();c.arc(.901,1.442,.158,0,7);c.fill()
    for(const a of [.797,1.004]){c.beginPath();c.arc(a,1.318,.061,0,7);c.fill()}
    t(c,'• ᴥ •',.901,1.466,.084,.26,black)
    c.fillStyle='#ead681';c.fillRect(.233,1.86,1.097,.121);t(c,'KRUSH  ×  고연전포차',.775,1.921,.07,.957,blue)
  })
  const [u,d,w,l]=air
  box(silver,u,d,y+.326,w,l,.664)
  box(red,u,.974,y+1.082,.653,.107,.795)
  for(const a of [u-.228,u+.228])box(silver,a,.899,y+1.062,.034,.041,.698)
  surface(u,d-l/2-.012,y+.326,w,.639,c=>{
    c.fillStyle='#ccc9bc';c.fillRect(0,0,w,.639)
    c.fillStyle=black;c.beginPath();c.arc(.311,.313,.274,0,7);c.fill()
    c.strokeStyle='#a9a7a1';c.lineWidth=.008
    for(let i=0;i<16;i++){c.beginPath();c.arc(.311,.313,i*.017,0,7);c.stroke()}
    t(c,'Carrier',.687,.103,.045,.174,blue)
  })
}
function entrance(k:RowKit){
  const {box,dark,slate,silver,lamp,surface,lettering:t}=k
  const steel=k.paint('#335074'),navy=k.paint('#1f3951')
  box(steel,front/2,4.537,y+2.65,front,6.528,.206)
  box(navy,front/2,.684,y+2.288,front+.116,1.497,.231)
  for(const d of [-.057,.199,.455,.711,.967,1.223]){
    box(silver,front/2,d,y+2.412,front+.107,.018,.023)
    for(let i=0;i<8;i++)box(lamp,.079+i*.311,d,y+2.428,.081,.024,.016)
  }
  for(const u of [.063,front-.063]){
    box(steel,u,back/2,y+.964,.126,back,2.412)
    box(steel,u,4.542,y+2.366,.127,6.558,.866)
    for(let i=0;i<54;i++)box(navy,u+(u<1?-.074:.074),1.307+i*.121,y+1.326,.037,.032,2.793)
  }
  box(steel,front/2,1.316,y+2.619,front,.081,.437)
  box(steel,front/2,back-.071,y+1.231,front,.142,2.642)
  box(slate,door,.162,y+.023,1.087,.337,.046)
  box(dark,door+.507,.585,y+1.053,.035,1.011,2.093)
  surface(door+.483,.585,y+1.353,.991,.537,c=>{
    c.fillStyle='#e8dcca';c.fillRect(0,0,.991,.537)
    for(let i=0;i<3;i++){
      c.fillStyle=i===1?'#472b2f':'#653631';c.fillRect(.022+i*.326,.037,.296,.467)
      t(c,'GAME',.17+i*.326,.151,.077,.262,white)
      t(c,'DAY',.17+i*.326,.366,.091,.266,white)
    }
  }).rotation.y=-Math.PI/2
  signs(k);nook(k)
}
function cellar(k:RowKit){
  const {box,round,dark,slate,grey,silver,wood,lamp,red,green,ivory,surface,lettering:t}=k
  const b=lower
  box(slate,door,start/2,y-.113,1.252,start,.226)
  for(let i=0;i<count;i++){
    const d=start+(i+.5)*run,h=stair(d)
    box(grey,door,d,h-.139,1.242,run,.278)
    box(silver,door,d+run/2-.024,h+.002,1.21,.045,.005)
    if(i%4===0)box(lamp,1.148,d,h+.443,.017,.127,.057)
  }
  box(slate,2.458,(end+back)/2,b-.096,2.82,back-end,.192)
  box(dark,1.068,back/2,b+2.766,.141,back,5.532)
  box(slate,2.303,(end+.123)/2,b+1.683,.139,end+.123,3.366)
  box(slate,2.457,back-.071,b+1.625,2.81,.142,3.25)
  box(grey,3.012,4.567,y-.098,1.396,6.514,.196)
  box(slate,3.012,3.667,y+1.358,1.396,4.718,2.716)
  box(dark,7.91,6.937,b-.093,8.489,8.344,.186)
  for(const d of [2.812,11.028])box(slate,7.917,d,b+1.537,8.489,.132,3.074)
  box(slate,12.124,6.937,b+1.537,.136,8.344,3.074)
  for(const [a,z] of [[2.801,end+.128],[back-.137,11.051]])box(slate,seam,(a+z)/2,b+1.537,.194,z-a,3.074)
  const stool=k.paint('#2b477c')
  for(const [u,d] of seats){
    box(wood,u,d,b+.721,1.471,.903,.075)
    for(const s of [-1,1])for(const v of [-1,1]){
      box(dark,u+s*.584,d+v*.307,b+.341,.073,.073,.682)
      round(s===1?red:stool,u+s*.368,d+v*.733,b+.247,.199,.494)
      round(ivory,u+s*.396,d+v*.264,b+.793,.098,.069)
    }
    round(silver,u,d,b+.816,.212,.127)
    round(green,u+.582,d,b+.861,.047,.221);round(green,u+.582,d,b+.997,.021,.095)
    round(dark,u,d,b+2.592,.022,.791);round(red,u,d,b+2.263,.231,.193);round(lamp,u,d,b+2.149,.196,.037)
  }
  const [a,z,w,l]=kitchen
  box(wood,a,z,b+.532,w,l,1.064);box(silver,a,z,b+1.087,w,l,.046)
  for(let i=0;i<26;i++)round(i%2?green:ivory,4.446+i*.272,10.493,b+1.241,.075,.262)
  surface(7.937,10.923,b+2.047,6.651,.991,c=>{
    k.gradient(c,6.651,.991,'#efe6cd','#d2c5af')
    t(c,'고연전포차',3.326,.469,.474,2.837,'#9e2928')
    t(c,'삼각김밥',.972,.493,.258,1.358,black);t(c,'나가사키짬뽕탕',5.542,.493,.237,1.792,blue)
  })
}
export function addPocha(world:Group){
  const k=createRowKit(world,pochaRow)
  entrance(k);cellar(k)
  k.g.name=pocha.name;k.f.attach(k.g)
  return {dispose(){world.remove(k.g);for(const r of k.resources)r.dispose()}}
}
