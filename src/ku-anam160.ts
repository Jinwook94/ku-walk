import type { Material } from 'three'
import type { RowKit } from './ku-anam138'
import { galleryLevel, galleryWalls, print160, printDesks, stairEnd, suhwoo } from './ku-anam160-layout'

export function drawSuhwoo(kit:RowKit,opaque:Material,glass:Material,floor:Material,h:number){
  const {box,surface,paint,slate,grey,silver,dark,gradient,lettering,lamp}=kit
  const {front:p,left:a,right:b,depth:l,partition:t,door,start,tread,rise,steps}=suhwoo
  const x=(a+b)/2,w=b-a,base=galleryLevel,y=p+l/2
  const white=paint('#f4f4f0'),band=paint('#533e48'),stone=paint('#bcbac0'),steel=paint('#21262e')
  // The glazing on the right faces a shallow concrete forecourt.
  box(grey,x,p/2,-.106,w,p,.224)
  for(const u of [a+2.34,b-1.53,b-.19])box(silver,u,p/2,.013,.099,p,.015)
  for(const u of [a+.11,b-.11])box(stone,u,y,(h+base)/2,.22,l,h-base)
  box(white,x,p+l-.084,(h+base)/2,w,.168,h-base)
  box(stone,x,y,h,w+.08,l+.23,.138)
  box(stone,x,p+.09,(h+3.12)/2,w,.236,h-3.12)
  box(stone,door,p+1.13,h+.515,2.44,2.38,1.32)
  box(slate,door,p+1.13,h+1.215,2.53,2.54,.094)
  for(let i=0;i<=9;i++){
    const u=a+w*i/9,top=i<4?h+1.16:h
    box(grey,u,p-.045,(top+3.19)/2,.018,.042,top-3.19)
  }
  for(let z=3.38;z<h+1.16;z+=.566){
    box(grey,z>h?door:x,p-.067,z,z>h?2.41:w,.026,.013)
  }
  for(const z of [3.62,5.854,7.391,9.964])box(band,x,p-.073,z,w,.061,.175)
  surface(door,p-.114,7.283,1.213,7.86,c=>{
    c.beginPath();c.arc(.606,.607,.583,Math.PI,2*Math.PI);c.lineTo(1.189,7.86);c.lineTo(.023,7.86);c.closePath()
    c.save();c.clip()
    gradient(c,1.213,7.86,'#568098','#1f343d')
    c.fillStyle='#182127'
    for(let i=0;i<6;i++)c.fillRect(0,.58+i*1.386,1.213,.075)
    c.restore();c.strokeStyle='#1d222a';c.lineWidth=.056;c.stroke()
  },.999)
  for(const z of [4.712,8.481]){
    const trim=z>6?silver:steel
    box(trim,x+1.125,p-.112,z,3.952,.126,1.981)
    box(opaque,x+1.125,p-.187,z,3.831,.049,1.822)
    for(const u of [x-.283,x+.186,x+1.544,x+2.765])box(trim,u,p-.232,z,.061,.068,1.835)
  }
  surface(x+1.074,p-.229,6.558,3.753,.977,c=>{
    gradient(c,3.753,.977,'#f7f8fa','#dadae2')
    for(const [u,v,r] of [[.28,.314,.106],[.176,.519,.069],[.521,.644,.06]]){
      c.fillStyle='#ce542f';c.beginPath();c.arc(u,v,r,0,Math.PI*2);c.fill()
    }
    lettering(c,'f',.377,.593,.515,.246,'#384561',true)
    lettering(c,'FUTURE ORANGE',2.122,.387,.288,2.859,'#293440')
    lettering(c,'미래예측컨설팅  (주)퓨처오렌지',2.119,.681,.126,2.754,'#343942')
  })
  box(white,x,p-.094,2.914,w,.253,1.055)
  box(white,x,p-.253,3.441,w+.092,.42,.099)
  surface(door,p-.243,2.919,2.057,.692,c=>{
    lettering(c,'SUHWOO gallery',1.024,.259,.244,1.947,'#24262a')
    lettering(c,'한국미술문화교육연합회',1.315,.51,.097,1.366,'#212327')
  },.996)
  kit.f.box(dark,door,2.302,-p+.343,.749,.069,1.954,-Math.PI/2,-.31)
  surface(door+.553,p-.703,2.194,.693,.118,c=>lettering(c,'서우갤러리',.35,.062,.087,.606,'white'),.999)
  surface(a+.276,p-.172,1.034,.554,1.945,c=>{
    gradient(c,.554,1.945,'#f3efe6','#cacbcb')
    lettering(c,'SUHWOO',.277,.363,.101,.514,'#303038')
    lettering(c,'GALLERY',.277,.481,.103,.514,'#303038')
    c.fillStyle='#a6795c';c.fillRect(.046,.785,.46,.538)
    c.fillStyle='#e9c487';c.beginPath();c.arc(.26,1.015,.146,0,2*Math.PI);c.fill()
    lettering(c,'B1 ↓',.277,1.664,.159,.406,'#293348')
  })
  box(glass,door-.614,p+.562,1.114,.039,1.106,2.217)
  box(silver,door-.564,p+.914,1.034,.043,.04,.586)
  box(slate,door,p+stairEnd+.086,1.56,t-a,.144,3.119)
  for(const u of [a+.315,t-.173]){
    kit.f.box(slate,u,.832+base/2,-p-(start+stairEnd)/2,steps*Math.hypot(tread,rise),.059,.057,-Math.PI/2,Math.atan2(rise,tread))
    for(let i=0;i<steps;i+=4)box(silver,u,p+start+(i+.39)*tread,.379-(i+.5)*rise,.037,.039,.948)
  }
  box(dark,door,p-.665,2.169,1.954,.06,.178)
  for(const u of [door-.808,door+.808])box(white,u,p,1.236,.331,.297,2.472)
  const mid=(t+b)/2
  box(glass,mid,p,1.185,b-t,.062,2.37)
  box(floor,mid,y,-.085,b-t,l,.17)
  box(white,x,y,3.224,w,l,.16)
  for(let i=0;i<=5;i++)box(steel,t+(b-t)*i/5,p-.018,1.195,.065,.128,2.391)
  for(const z of [.089,2.359])box(silver,mid,p,z,b-t,.16,.105)
  box(white,t,y,1.62,.14,l,3.24)
  box(white,door,p+start/2,-.088,t-a,start,.176)
  box(white,door,p+(stairEnd+l)/2,-.077,t-a,l-stairEnd,.154)
  box(slate,x,y,base-.081,w,l,.162)
  box(white,x,p+.066,base/2,w,.132,-base)
  for(let i=0;i<steps;i++){
    const z=p+start+(i+.5)*tread
    box(grey,door,z,-(i+1)*rise-.097,t-a,tread+.002,.194)
    box(silver,door,z-tread/2+.023,-(i+1)*rise,t-a,.043,.013)
  }
  for(const wall of galleryWalls){
    box(white,(wall.left+wall.right)/2,p+(wall.near+wall.far)/2,base/2,wall.right-wall.left,wall.far-wall.near,-base)
  }
  for(const d of [1.39,3.51,5.86,8.74]){
    box(lamp,x+1.089,p+d,-.216,2.78,.076,.047)
    box(lamp,door,p+d,d<stairEnd?2.974:-.21,1.2,.113,.056)
  }
  // Original abstract paintings to indicate the exhibition space.
  for(const [i,[u,d]] of [[door,l-.19],[x,l-.19],[b-1.19,l-.19],[b-1.55,4.67]].entries()){
    box(steel,u,p+d,base+1.49,1.306,.049,1.548)
    surface(u,p+d-.032,base+1.49,1.249,1.494,c=>{
      gradient(c,1.249,1.494,'#f7f0df','#ddd8c8')
      c.fillStyle=['#324761','#b3623b','#a7a475','#768386'][i]
      c.fillRect(.13,.123,.989,1.244)
      c.fillStyle='#ebc88a';c.beginPath();c.arc(.436+i*.108,.571,.236,0,2*Math.PI);c.fill()
      c.fillStyle='#202d41';c.beginPath();c.moveTo(.13,1.152);c.lineTo(1.119,.663+i*.083)
      c.lineTo(1.119,1.367);c.lineTo(.13,1.367);c.fill()
    })
  }
}

export function drawPrint160(kit:RowKit,opaque:Material,glass:Material,floor:Material,h:number){
  const {box,surface,paint,slate,grey,silver,dark,gradient,lettering,lamp}=kit
  const {left:a,right:t,door}=print160,b=-111.15,x=(a+b)/2,w=b-a
  const blue=paint('#466182'),white=paint('#e6e3db'),brown=paint('#795344')
  box(floor,x,3.7,-.093,w,7.4,.186)
  box(blue,x,7.32,h/2,w,.16,h)
  for(const u of [a+.091,t,b-.091])box(blue,u,3.7,h/2,.182,7.4,h)
  box(blue,x,.049,3.294,w,.191,1.874)
  box(white,x,3.7,3.208,w,7.4,.144)
  box(opaque,x,.071,4.988,w-.17,.096,1.584)
  for(let i=0;i<9;i++)box(grey,a+.117+(w-.234)*i/8,-.033,4.991,.049,.098,1.64)
  for(const z of [4.182,5.788])box(slate,x,0,z,w,.172,.098)
  box(silver,x,3.53,h,w+.296,7.988,.131)
  for(let u=a;u<b;u+=.196)box(slate,u,-.398,h+.063,.029,.169,.076)
  box(brown,t+1.075,-.162,3.196,2.221,.238,1.724)
  for(const u of [t+.176,t+1.985])box(brown,u,-.119,1.182,.339,.29,2.371)
  box(opaque,(t+b)/2,0,1.182,b-t,.072,2.372)
  box(glass,(t+b)/2,-.095,1.181,b-t,.044,2.346)
  for(const u of [t+.33,t+1.39,b-.792])box(silver,u,-.149,1.189,.042,.08,2.372)
  box(silver,t+1.24,-.224,1.125,.047,.043,.814)
  surface(t+.864,-.217,1.763,.953,.589,c=>{
    c.fillStyle='#f8db60';c.fillRect(0,0,.953,.589)
    lettering(c,'임대문의',.478,.226,.234,.876,'#a72f2a')
    c.fillStyle='#30528a';c.fillRect(0,.421,.953,.168)
  })
  surface(b-.256,-.202,1.938,.391,.249,c=>{
    c.fillStyle='#213455';c.fillRect(0,0,.391,.249)
    lettering(c,'160',.195,.124,.153,.342,'white')
  })
  for(const u of [a+.104,t-.105])box(white,u,3.7,1.531,.027,7.236,3.062)
  box(white,(a+t)/2,7.175,1.532,t-a,.072,3.066)
  const width=t-a
  surface((a+t)/2,-.216,2.856,width,1.011,c=>{
    gradient(c,width,1.011,'#f7df58','#edca44')
    c.fillStyle='#a63326';c.beginPath();c.arc(width-.41,.504,.272,0,Math.PI*2);c.fill()
    lettering(c,'24',width-.41,.455,.231,.412,'white')
    lettering(c,'시간',width-.41,.663,.091,.302,'white')
    lettering(c,'밤새출력',width/2,.511,.502,2.126,'#262421')
    c.fillStyle='#fcf3bd';c.beginPath();c.arc(.368,.391,.159,0,Math.PI*2);c.fill()
    lettering(c,'☼',.367,.392,.565,.556,'#302c23')
    lettering(c,'≋',.367,.682,.163,.212,'#302c23')
  })
  box(glass,(a+door-.64)/2,0,1.162,door-.64-a,.046,2.324)
  for(const u of [a+.11,door-.64,door+.64])box(silver,u,0,1.184,.078,.095,2.368)
  box(glass,door+.613,.57,1.171,.039,1.144,2.342)
  box(silver,door+.586,.984,1.124,.041,.041,.419)
  surface(a+.244,-.213,1.247,.426,2.172,c=>{
    gradient(c,.426,2.172,'#c7ddef','#80a7cb')
    Array.from('밤새출력').forEach((s,i)=>lettering(c,s,.21,.441+i*.369,.301,.363,'white'))
    lettering(c,'24',.21,1.912,.177,.33,'#25282b')
  })
  const span=door-.64-a-.478
  surface(a+.478+span/2,-.08,.571,span,.976,c=>{
    gradient(c,span,.976,'#f7da51','#e9be3c')
    for(const [i,s] of ['흑백','컬러'].entries()){
      const u=span*(.25+i*.5)
      lettering(c,s,u,.218,.184,span*.403,'#222')
      lettering(c,i?'120원':'35원',u,.613,.335,span*.469,'#952722')
    }
  })
  const vinyl=surface(door+.567,.576,.565,1.062,.967,c=>{
    gradient(c,1.062,.967,'#ffe270','#e9c23d')
    lettering(c,'365일',.532,.351,.242,.882,'#222')
    lettering(c,'24시간',.532,.664,.23,.892,'#952722')
  })
  vinyl.rotation.y=-Math.PI/2
  for(const d of [1.14,3.38,5.92])box(lamp,(a+t)/2,d,3.111,2.38,.174,.051)
  for(const [i,r] of printDesks.entries()){
    const u=(r.left+r.right)/2,d=(r.near+r.far)/2
    if(!i){
      for(let j=0;j<3;j++){
        const z=d+(j-1)*1.483
        box(white,u,z,.543,.941,1.089,1.086)
        for(const height of [.239,.481,.751])box(slate,u+.474,z,height,.027,.607,.046)
        box(dark,u,z,1.091,.957,1.096,.123)
        box(silver,u,z,1.217,.952,1.093,.131)
        box(white,u-.127,z,1.332,.564,.764,.121)
      }
    }else{
      box(white,u,d,.421,r.right-r.left,1.111,.842)
      for(const dx of [-.758,.758]){
        box(dark,u+dx,d,1.294,.854,.083,.493)
        box(slate,u+dx,d-.052,1.294,.797,.023,.439)
        box(silver,u+dx,d,.946,.067,.073,.227)
        box(dark,u+dx,d-.351,.862,.59,.197,.036)
      }
    }
  }
}
