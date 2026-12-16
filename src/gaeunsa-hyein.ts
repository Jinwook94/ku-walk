import type {RowKit} from './ku-anam138'
import {finishes} from './gaeunsa-stop'
import {stopFloor as y} from './gaeunsa-stop-layout'
import {pokeRise,curbPosts,dining} from './gaeunsa-hyein-layout'

const second=y+pokeRise
function restaurant(k:RowKit){
  const {box,round,wood,ivory,silver,dark,lamp,slate,paint}=k
  const lettuce=paint('#82aa47'),pepper=paint('#b73c1d'),oak=paint('#c19863')
  box(slate,3.35,7.85,y-.18,6.7,15.7,.36)
  box(ivory,2.47,7.85,second-.112,4.94,15.7,.224)
  box(ivory,5.82,1.69,second-.112,1.76,3.38,.224)
  box(ivory,5.82,12.44,second-.112,1.76,6.52,.224)
  box(dark,3.35,15.63,y+3.42,6.7,.14,6.84)
  box(ivory,.056,7.85,y+3.42,.112,15.7,6.84)
  box(slate,6.644,7.85,y+1.71,.112,15.7,3.42)
  box(ivory,6.644,10.15,second+1.71,.112,11.1,3.42)
  box(slate,4.94,7.85,y+1.71,.145,15.7,3.42)
  box(ivory,4.94,5.785,second+1.71,.145,11.57,3.42)
  box(ivory,4.94,14.68,second+1.71,.145,2.03,3.42)
  box(dark,5.82,15.03,second+1.56,1.76,.19,3.12)
  for(let i=0;i<19;i++){
    const d=3.38+.305*(i+.5),h=y+.18*(i+1)
    box(slate,5.81,d,h-.093,1.68,.309,.186)
    box(silver,5.81,d-.134,h+.006,1.68,.036,.012)
    box(wood,5.16,d,h+.915,.061,.33,.064)
    if(i%2===0)box(silver,5.16,d,h+.443,.032,.032,.91)
  }
  for(const h of [y,second]){
    const cafe=h===second
    for(let j=0;j<4;j++){
      box(lamp,2.54,1.15+j*3.5,h+3.103,3.14,.079,.041)
      if(cafe||j===0||j===3)box(lamp,5.79,1.16+j*3.5,h+3.103,.68,.114,.045)
    }
    for(const {u,d} of dining){
      box(dark,u,d,h+.39,.173,.38,.78)
      box(cafe?oak:silver,u,d,h+.793,1.46,.79,.07)
      for(const s of [-1,1]){
        box(cafe?ivory:wood,u,d+s*.739,h+.444,1.4,.386,.079)
        box(cafe?oak:dark,u,d+s*.894,h+.428,1.39,.073,.856)
        round(cafe?ivory:dark,u+.357*s,d,h+.872,.169,.089)
        round(cafe?lettuce:pepper,u+.357*s,d,h+.923,.154,.016)
        round(ivory,u+.567*s,d+.243,h+.904,.057,.15)
      }
    }
    box(cafe?oak:slate,2.48,14.47,h+.521,4.85,1.48,1.04)
    box(ivory,2.48,14.47,h+1.081,4.86,1.53,.082)
    box(dark,.81,12.71,h+.51,1.5,1.96,1.02)
    for(let j=0;j<6;j++)round(silver,.68+.69*j,14.21,h+1.15,.183,.086)
  }
}

export function drawHyein(k:RowKit,side:RowKit){
  k.g.name='개운사길 28 · 혜인'
  side.g.name='포케올데이 남측 창'
  const {box,round,silver,dark,grey,slate,ivory,lamp,paint,surface,lettering,random}=k
  const {storefront,tiles,board,pane,opaque,marble}=finishes(k)
  const flank=finishes(side)
  const granite=paint('#4a423c'),white=paint('#e7e6e2')
  restaurant(k)
  drawShutter(k)
  storefront(.09,4.87,2.68,.67,dark)
  for(const [u,w] of [[.28,.56],[4.76,.89],[6.64,.12]])box(granite,u,.046,y+1.55,w,.23,3.1)
  box(granite,3.35,0,y+2.951,6.7,.24,.862)
  for(const [u,w,h] of [[3.35,6.7,.862],[4.76,.89,2.52],[.28,.56,2.52]]){
    surface(u,-.125,h===.862?y+2.951:y+1.26,w,h,c=>{
      c.fillStyle='#494342';c.fillRect(0,0,w,h)
      for(let i=0;i<w*h*2100;i++){
        c.fillStyle=random()>.45?'#eacdb82e':'#17130f57'
        c.fillRect(random()*w,random()*h,.005+random()*.02,.006+random()*.012)
      }
      c.fillStyle='#282426'
      for(let j=.63;j<h;j+=.63)c.fillRect(0,j,w,.008)
      for(let i=.89;i<w;i+=.89)c.fillRect(i,0,.007,h)
    },1,1,138)
  }
  board(4.78,-.164,y+1.831,.34,.27,'#19263a','#fff','28')
  surface(5.541,-.14,y+2.96,1.36,.61,c=>lettering(c,'혜 인',.68,.312,.383,1.22,'#deb167'),.99)
  for(const u of [4.59,6.26]){
    box(dark,u,-.221,y+3.04,.081,.21,.072)
    round(white,u,-.34,y+3.01,.082,.122)
    round(lamp,u,-.34,y+2.946,.081,.009)
  }
  surface(2.64,-.182,y+2.91,3.77,.686,c=>{
    k.gradient(c,3.77,.686,'#b2b1b0','#77787e')
    c.fillStyle='#1b1d24';c.beginPath();c.arc(.388,.34,.315,0,Math.PI*2);c.fill()
    c.fillStyle='#f9efdb';c.beginPath();c.arc(.388,.34,.237,0,Math.PI*2);c.fill()
    lettering(c,'제육',.388,.34,.146,.387,'#a93125')
    lettering(c,'제 제 집',1.747,.34,.474,1.882,'#c7c5e3')
    c.fillStyle='#ecebe9';c.fillRect(2.83,.153,.81,.389)
    lettering(c,'제육볶음 전문점',3.235,.275,.094,.751,'#c15335')
    lettering(c,'고려대직영점',3.235,.437,.084,.714,'#33313c')
  })
  for(let j=0;j<14;j++)box(j%2?slate:dark,2.46,-.114-j*.086,y+2.52-j*.019,4.08,.093,.048)
  const awning=surface(2.46,-.678,y+2.44,4.09,1.267,c=>k.gradient(c,4.09,1.267,'#38383a','#6e6b65'))
  awning.rotation.x=-Math.PI/2+.213
  board(2.46,-1.316,y+2.137,4.11,.271,'#19181a','#f2f2ed','직접 볶은 제육 한 접시                         제제집')
  board(.38,-.759,y+.87,.56,1.74,'#e6e2db','#ac3c31','제 육','제제집')
  for(const u of [1.36,3.92])board(u,-.121,y+1.27,.642,.416,'#f2efe7','#5c413a','제제집','고려대직영점')
  for(const [i,kit] of [k,side].entries()){
    const w=i?4.6:6.7
    kit.box(pane,w/2,.047,second+1.388,w,.063,2.776)
    for(let j=0;j<=(i?4:6);j++)kit.box(dark,w*j/(i?4:6),0,second+1.39,.042,.116,2.78)
    for(const h of [.04,2.714])kit.box(dark,w/2,0,second+h,w,.117,.089)
  }
  for(const [i,u] of [1.01,5.69].entries()){
    surface(u,-.081,second+1.145,1.945,2.11,c=>{
      k.gradient(c,1.945,2.11,'#e2ecba','#eddaef')
      for(const [x,v] of [[.12,.6],[1.81,1.24],[.32,1.71]]){
        c.fillStyle='#f9efef';c.beginPath();c.ellipse(x,v,.639,.501,0,0,Math.PI*2);c.fill()
        for(let j=0;j<314;j++){
          const angle=random()*Math.PI*2,r=Math.sqrt(random())
          c.fillStyle=['#ea9079','#d75854','#f6dfc5','#9ca847','#655033','#b52638'][j%6]
          c.fillRect(x+.539*r*Math.cos(angle)-.041,v+.394*r*Math.sin(angle)-.043,.078,.073)
        }
      }
      const words=i?['Delivery','Take out']:['Poke','Salad','Wrap','Soup','Drinks']
      words.forEach((word,j)=>lettering(c,word,.98,(i?.79:.46)+.276*j,.133,.831,'#221f25'))
      c.fillStyle='#262029';c.fillRect(.952,0,.032,2.11)
    },1,1,122)
  }
  surface(3.35,-.123,second+3.083,6.7,.712,c=>{
    k.gradient(c,6.7,.712,'#cbc5ba','#aba499')
    c.fillStyle='#ec882b';c.beginPath();c.arc(1.34,.22,.092,0,Math.PI*2);c.fill()
    c.fillStyle='#14785b';c.beginPath();c.arc(1.34,.34,.228,0,Math.PI);c.fill()
    lettering(c,'Poke all day',3.28,.363,.556,3.402,'#edeff4')
    c.fillStyle='#1d885e';c.fillRect(5.18,.349,1.33,.267)
    lettering(c,'Poke&Salad',5.845,.48,.144,1.224,'white')
  })
  box(grey,3.35,.03,second+3.086,6.7,.227,.719)
  flank.board(2.66,-.08,second+2.998,2.38,.523,'#ebeadf','#27724c','Poke all day')
  // The north bays step back twice. Keep the front roof edges separate.
  for(const [i,start] of [0,2.36,3.37].entries()){
    const h=y+6.84+2.92*i,w=6.7-start
    box(marble,start+w/2,7.85,h+1.46,w,15.7,2.92)
    tiles(start+w/2,h+1.46,w,2.92,1.21,'#d5d4d1')
    flank.tiles(7.85,h+1.46,15.7,2.92,1.21,'#e5e3e0')
    for(const u of i?[4.87]:[1.73,4.87]){
      const width=u===1.73?1.48:1.86
      box(dark,u,-.051,h+1.33,width+.144,.094,1.5)
      box(opaque,u,-.127,h+1.33,width,.083,1.354)
      box(dark,u,-.179,h+1.33,.046,.04,1.376)
      if(i===0)for(let j=0;j<4;j++)box(dark,u,-.293,h+.664+j*.149,width+.19,.04,.039)
    }
    for(let j=0;j<4;j++)flank.sash(5.56+j*2.76,h+1.38,1.33,1.47,false)
  }
  for(const u of curbPosts){
    round(silver,u,-3.08,y+.363,.073,.746)
    round(k.gold,u,-3.08,y+.678,.076,.081)
  }
  for(const d of [1.25,2.86])box(ivory,5.87,d,y+2.982,.445,.067,.058)
}

function drawShutter(k:RowKit){
  const {box,round,paint,silver,dark,grey,ivory,surface,random}=k
  const brick=paint('#813e30'),pipe=paint('#793d34'),shutter=paint('#205547')
  box(brick,9.165,2.58,y+3.09,3.99,3.92,6.18)
  surface(9.165,.612,y+1.68,3.99,3.36,c=>{
    c.fillStyle='#744b3e';c.fillRect(0,0,3.99,3.36)
    for(let j=0;j<35;j++)for(let i=0;i<17;i++){
      c.fillStyle=['#924435','#72382b','#7b392c','#833d32'][Math.floor(random()*4)]
      c.fillRect(i*.26-j%2*.13,j*.1,.248,.088)
    }
  },1,1,95)
  box(dark,9.49,.568,y+1.206,2.91,.144,2.48)
  for(let j=0;j<26;j++)box(shutter,9.49,.49,y+.026+j*.092,2.78,.065,.088)
  box(ivory,9.49,.48,y+2.619,2.93,.195,.321)
  box(grey,9.165,.571,y+4.74,3.99,.124,2.89)
  for(let j=0;j<5;j++)box(dark,7.21+j*.975,.445,y+4.74,.072,.085,2.92)
  for(const h of [3.37,4.73,6.13])box(dark,9.165,.449,y+h,4.02,.112,.074)
  for(let j=0;j<3;j++){
    const u=7.27+j*.225
    round(pipe,u,.414,y+1.42,.031,2.84)
    box(pipe,(u+10.9)/2,.416,y+2.8+j*.086,10.9-u,.052,.053)
    box(silver,u,.35,y+1.57+.29*j,.169,.144,.231)
    box(dark,u,.271,y+1.59+.29*j,.117,.02,.067)
  }
  box(ivory,7.99,.284,y+4.16,1.12,.54,.85)
  for(let j=0;j<13;j++)box(silver,7.96,.005,y+3.83+j*.054,.946,.034,.029)
  box(grey,8.03,.244,y+3.678,1.34,.731,.096)
}
