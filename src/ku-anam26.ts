import type { RowKit } from './ku-anam138'
import { forecourtFixtures,sixPosts } from './ku-exit-six-layout'

export function drawLane26(kit:RowKit){
  const {box,round,paint,surface,gradient,lettering,silver,grey,dark,slate,ivory,red,gold,lamp}=kit
  const [price,wall,,,office,ac]=forecourtFixtures
  const white=paint('#e4e2d9'),jade=paint('#468c7b'),metal=paint('#9d9ea2')
  const base=0
  // Paving and crossing drain at the mouth of 26-gil.
  box(grey,-169.715,4.675,base-.06,5.67,20.65,.12)
  const alley=surface(-169.715,4.675,base+.006,5.67,20.65,c=>{
    gradient(c,5.67,20.65,'#89847d','#746e69')
    for(let i=0;i<17000;i++){
      c.fillStyle=i%2?'#27211924':'#fcf9ed21'
      c.fillRect(kit.random()*5.67,kit.random()*20.65,.012+kit.random()*.025,.017)
    }
    c.fillStyle='#d7ae4f';c.fillRect(.234,0,.103,20.65)
    c.fillStyle='#555552';c.fillRect(.033,14.233,5.604,.29)
    for(let j=0;j<83;j++){
      c.fillStyle='#9a9994';c.fillRect(.045+j*.067,14.238,.021,.271)
    }
    c.fillStyle='#62605d';c.beginPath();c.arc(4.176,17.435,.351,0,Math.PI*2);c.fill()
    c.strokeStyle='#b0afa7';c.lineWidth=.02;c.stroke()
    for(let j=-4;j<=4;j++)c.fillRect(3.975,17.434+j*.056,.401,.017)
  },1,1,114)
  // Plane faces upward with its texture origin at the rear of the lane.
  alley.rotation.x=-Math.PI/2
  box(white,wall.u,wall.d,.588,wall.w,wall.l,1.531)
  box(silver,wall.u,wall.d,1.374,wall.w+.034,wall.l,.067)
  const paintStripe=paint('#c96d49')
  for(let i=0;i<11;i++)box(i%2?white:paintStripe,wall.u,.824,-.11+i*.142,.28,.561,.139)
  function officeSign(u:number,d:number,y:number,w:number,h:number,caption:string){
    const face=surface(u,d,y,w,h,c=>{
      c.fillStyle='#324877';c.fillRect(0,0,w,h)
      lettering(c,caption,w/2,h*.349,h*.341,w*.922,'#fff8e4')
      lettering(c,'공인중개사사무소',w/2,h*.74,h*.166,w*.856,'#f1e9d6')
    })
    face.rotation.y=-Math.PI/2
  }
  officeSign(-167.044,5.884,2.985,3.164,1.024,'삼성부동산')
  box(slate,-166.985,5.887,1.092,.086,3.581,2.165)
  for(const d of [4.18,5.399,6.634,7.623])box(white,-167.068,d,1.072,.089,.059,2.116)
  for(const [i,t] of ['아파트 · 상가','임대 · 전세','매매 · 월세'].entries()){
    const m=surface(-167.124,4.751+i*1.133,.842,1.094,.693,c=>{
      c.fillStyle='#efebdd';c.fillRect(0,0,1.094,.693)
      c.fillStyle='#30386e';c.fillRect(0,0,1.094,.241)
      lettering(c,t,.548,.123,.131,.993,'#fff')
      lettering(c,'삼성부동산',.548,.464,.142,1.002,'#53498d')
    })
    m.rotation.y=-Math.PI/2
  }
  for(const z of [.191,.804]){
    box(ivory,ac.u,ac.d,z,ac.w,ac.l,.592)
    for(let i=0;i<7;i++)box(slate,ac.u-.322,ac.d,z-.211+i*.068,.033,.977,.028)
  }
  const [pole,lantern]=sixPosts
  round(grey,pole.u,pole.d,4.84,pole.r,10.05)
  for(let i=0;i<6;i++)round(i%2?dark:gold,pole.u,pole.d,.05+i*.163,.199,.16)
  for(let i=0;i<4;i++)box(slate,pole.u,pole.d,5.21+i*.293,1.06,.148,.091)
  round(metal,lantern.u,lantern.d,1.259,.056,2.884)
  round(lamp,lantern.u,lantern.d,2.748,.164,.293)
  for(const dx of [-.56,.56])round(silver,price.u+dx,price.d,.975,.043,2.296)
  box(dark,price.u,price.d,.982,price.w,.162,2.017)
  surface(price.u,price.d-.101,1.012,price.w,1.94,c=>{
    gradient(c,price.w,1.94,'#e7dfc5','#ded4c4')
    lettering(c,'휘발유',.69,.161,.198,1.185,'#a22a2c')
    for(const [i,n] of ['1845','1825'].entries()){
      c.fillStyle=i?'#20345a':'#852626';c.fillRect(.07,.313+i*.809,1.267,.516)
      lettering(c,n,.706,.588+i*.809,.439,1.144,'#fff')
    }
    lettering(c,'경 유',.704,.963,.178,.9,'#292b33')
    lettering(c,'풍한주유소',.703,1.798,.171,1.211,'#863126')
  })
  const caution=surface(price.u+.733,price.d,.989,.433,1.639,c=>{
    c.fillStyle='#e4b94c';c.fillRect(0,0,.433,1.639)
    for(const [i,t] of [...'천천히'].entries())lettering(c,t,.214,.297+i*.498,.302,.382,'#1e1f20')
  })
  caution.rotation.y=Math.PI/2
  // Office glazing, wash curtains and green fascia on the rear building.
  box(jade,office.u,office.d,.513,office.w,.123,1.316)
  box(paint('#364846'),office.u,office.d,1.941,office.w,.141,1.889)
  for(let j=0;j<=10;j++)box(silver,office.u+office.w*(j/10-.5),office.d-.105,1.419,.057,.052,3.044)
  box(white,-185.55,13.306,3.599,25.045,.191,1.249)
  box(jade,-185.55,13.193,3.165,25.04,.054,.094)
  for(let j=0;j<21;j++)box(grey,-197.96+j*1.235,13.201,3.592,.021,.037,1.198)
  for(const pier of forecourtFixtures.slice(2,4)){
    box(white,pier.u,pier.d,1.389,pier.w,pier.l,3.197)
    for(const z of [.543,2.741])box(jade,pier.u,13.481,z,pier.w,.126,.111)
  }
  const wash=-179.116
  const vinyl=paint('#9d9990',.38)
  for(let j=0;j<36;j++){
    const u=wash-2.537+j*.145,drop=j<5?2.968:.637
    box(vinyl,u,13.542+(j%2)*.031,2.972-drop/2,.161,.037,drop)
  }
  surface(wash,13.431,2.685,3.378,.402,c=>lettering(c,'세   차   입   구',1.693,.201,.229,2.695,'#f3f2da'),.999)
  for(const side of [-1,1]){
    box(slate,wash+side*1.263,12.032,-.188,.263,14.036,.035)
    box(silver,wash+side*1.263,12.032,-.164,.048,14.036,.018)
    for(let i=0;i<8;i++)box(i%2?dark:gold,wash+side*2.394,14.206,.033+i*.173,.145,.15,.166)
  }
  for(const cone of sixPosts.slice(2,4)){
    box(dark,cone.u,cone.d,-.161,.402,.402,.058)
    for(let i=0;i<10;i++)round(i===6||i===7?white:red,cone.u,cone.d,-.102+i*.058,.155-.012*i,.06)
  }
}
