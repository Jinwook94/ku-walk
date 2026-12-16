import type {Group} from 'three'
import {createRowKit,type RowKit} from './ku-anam138'
import {point5,row,shop5,w,l,y,door,tables,seats,boards,plants} from './chamsari-jipsin-layout'

function upper(k:RowKit,a:number,windows:number[]){
  const {box,dark,silver,surface}=k
  surface(a/2,-.012,y+8.023,a,9.106,c=>{
    k.gradient(c,a,9.106,'#cec6c0','#ebe2d7')
    for(let i=0;i<18000;i++){
      c.fillStyle=k.random()<.5?'#30242510':'#fff9ed32'
      c.fillRect(k.random()*a,k.random()*9.106,.023,.031)
    }
    c.fillStyle='#92878387'
    for(let i=0;i<9.106;i+=.506)c.fillRect(0,i,a,.013)
    for(let i=0;i<a;i+=a/9)c.fillRect(i,0,.012,9.106)
  },1,1,97)
  for(const z of [4.723,7.744,10.765])for(const u of windows){
    box(dark,u,-.068,y+z,1.424,.121,1.624)
    surface(u,-.135,y+z,1.321,1.517,c=>{
      k.gradient(c,1.321,1.517,'#48666b','#a7d6d3')
      c.fillStyle='#39323d60';c.fillRect(k.random()>.5?.66:0,0,.66,1.517)
      for(let i=0;i<30;i++){c.fillStyle='#ffeeda10';c.fillRect(k.random()*1.31,0,.014,1.52)}
    },1,1,87)
    box(dark,u,-.155,y+z,.058,.06,1.59)
    for(const s of [-1,1])box(k.slate,u,-.113,y+z+s*.821,1.667,.228,.072)
  }
  box(silver,a/2,-.056,y+12.139,a,.121,.209)
  box(dark,a/2,-.053,y+13.427,a,.108,1.71)
  for(let i=0;i<10;i++)box(k.slate,(i+.5)*a/10,-.121,y+13.419,a/10-.048,.05,1.479)
  box(k.wood,a/2,-.137,y+14.393,a+.227,.313,.163)
}
function frontage(k:RowKit,a:number,side:boolean){
  const {box,dark,glass,surface,lettering:text}=k
  const trim=k.paint('#472a1e'),blue=k.paint('#3657bd')
  function wall(u:number,b:number){
    box(trim,u,.102,y+1.373,b,.2,2.746)
    surface(u,-.006,y+1.373,b,2.746,c=>{
      c.fillStyle='#bdad96';c.fillRect(0,0,b,2.746)
      for(let j=0;j<31;j++)for(let i=-(j%2)*.109;i<b;i+=.218){
        c.fillStyle=['#6b4330','#583f31','#8f5940','#77513a','#9a715b'][Math.floor(k.random()*5)]
        c.fillRect(i,j*.091,.205,.079)
        c.fillStyle='#f7dfc733';c.fillRect(i,j*.091,.203,.009)
      }
    },1,1,129)
  }
  if(side)wall(a/2,a)
  else{
    wall((door-.628)/2,door-.628);wall((a+door+.628)/2,a-door-.628)
    box(trim,door,.086,y+2.463,1.256,.173,.566)
    for(const s of [-1,1])box(trim,door+s*.662,-.036,y+1.107,.08,.105,2.214)
    for(const d of [.183,1.315])box(trim,door+.586,d,y+1.068,.065,.081,2.136)
    box(trim,door+.586,.749,y+.254,.065,1.211,.508)
    box(trim,door+.586,.749,y+2.066,.065,1.211,.14)
    box(glass,door+.547,.749,y+1.274,.018,1.062,1.492)
    box(k.silver,door+.482,1.196,y+.989,.046,.032,.398)
  }
  for(const u of side?[5.664,7.947]:[1.217,6.137]){
    const b=side?1.765:u<2?1.431:3.481
    box(trim,u,-.052,y+1.426,b,.104,1.517)
    for(let i=0;i<4;i++){
      const v=u+(i-1.5)*b/4
      box(dark,v,-.115,y+1.408,b/4-.062,.025,1.336)
      box(glass,v,-.139,y+1.408,b/4-.077,.017,1.322)
      box(trim,v,-.162,y+1.725,b/4,.043,.049)
    }
  }
  const aw=side?1.231:2.043
  k.f.box(k.grey,a/2,y+3.124,.336,1.236,.079,a+.092,Math.PI/2,.936)
  for(let i=.042;i<a;i+=.081)k.f.box(k.silver,i,y+3.146,.369,1.237,.031,.021,Math.PI/2,.936)
  k.f.box(blue,a/2,y+2.578,aw/2,aw+.053,.044,a-.102,Math.PI/2,.338/aw)
  box(blue,a/2,-aw,y+2.339,a-.116,.051,.161)
  box(k.silver,a/2,-aw-.031,y+2.415,a-.087,.038,.042)
  if(side){
    surface(a-2.281,-.781,y+3.119,3.937,.573,c=>{
      text(c,'짚신매운갈비찜',1.973,.352,.479,3.865,'#39342b')
      text(c,'짚신매운갈비찜',1.948,.313,.472,3.865,'#faf4de')
    },.999)
    surface(a-1.613,-.049,y+7.941,1.432,8.07,c=>{
      k.gradient(c,1.432,8.07,'#96375a','#d3688c')
      for(const [i,t] of ['짚신','매운갈비찜','매운맛','100%','70%','50%','보통맛 30%','달콤한맛 20%','순한맛 10%'].entries())
        text(c,t,.716,.663+i*.731,i===0?.548:.293,1.273,'#fff2df')
      for(let i=0;i<4;i++){c.fillStyle=i===2?'#194537':'#eee7db';c.fillRect(.095+i*.335,7.015,.279,.914);c.fillRect(.166+i*.335,6.75,.127,.327)}
    },1,1,130)
    box(trim,1.326,-.061,y+1.144,2.121,.14,2.29)
    for(let i=0;i<6;i++)box(dark,.486+i*.334,-.14,y+1.622,.295,.025,1.106)
    for(const [u,b] of [[3.634,1.727],[6.809,.503],[9.677,1.374]])surface(u,-.177,y+1.424,b,1.719,c=>{
      c.fillStyle='#eedbc1';c.fillRect(0,0,b,1.719);text(c,'짚신매운갈비찜',b/2,.202,.192,b-.059,'#39291c')
      for(let i=0;i<4;i++){
        const x=b*(.266+i%2*.469),z=.752+Math.floor(i/2)*.607
        for(const [r,color] of [[.22,'#38271d'],[.172,'#a73616'],[.085,'#dd9941']] as const){
          c.fillStyle=color;c.beginPath();c.ellipse(x,z,b*r,r*1.289,0,0,Math.PI*2);c.fill()
        }
      }
    })
  }else{
    surface(6.029,-2.089,y+2.141,5.521,.534,c=>{
      c.scale(5.521/5.831,.534/.804)
      k.gradient(c,5.831,.804,'#f1f5ff','#91cbeb')
      text(c,'고대생 응원 프로젝트',1.481,.164,.277,2.711,'#1c2442')
      text(c,'3 + 1 = 26,700원 !!',4.334,.189,.284,2.678,'#b12c3a')
      text(c,'도서관 · 연구실 지키는 안암의 등불들아, 고기 먹고 힘내자!',2.921,.43,.182,5.572,'#833037')
      text(c,'넷이 와서 3인분만 시켜봐! 1인분 공짜 배 안 고프게!',2.921,.669,.151,5.282,'white')
    })
  }
}
function patio(k:RowKit){
  const {box,round,dark,surface,lettering:text}=k
  box(k.paint('#536839'),w/2,-1.79,y-.225,w,2.814,.142)
  box(k.tile,w/2,-.192,y-.128,w,.384,.256)
  box(dark,9.663,.018,y+.946,1.493,.146,1.892)
  box(k.ivory,8.913,-1.234,y+.207,.612,.753,.722)
  for(const u of seats){
    const n=u>7?7:1
    for(let i=0;i<n;i++){
      const b=y+.277+i*.056
      box(k.red,u,-.539,b,.448,.448,.061)
      box(k.red,u,-.331,b+.386,.431,.057,.112)
      for(const s of [-1,1]){
        box(k.red,u+s*.183,-.331,b+.189,.063,.055,.383)
        for(const t of [-1,1])box(k.red,u+s*.184,-.539+t*.186,b-.213,.042,.04,.426)
      }
    }
  }
  for(const u of boards){
    box(dark,u,-2.225,y-.123,.801,.526,.061)
    box(dark,u,-2.225,y+.82,.791,.062,1.908)
    surface(u,-2.264,y+.82,.767,1.867,c=>{
      k.gradient(c,.767,1.867,'#fffade','#ecdb6e')
      text(c,'삼겹살',.384,.189,.164,.622,'#e35237')
      text(c,'200g',.384,.419,.153,.641,'#e35237')
      text(c,'8,900',.384,.618,.16,.646,'#e35237')
      c.fillStyle='#2d1d14';c.beginPath();c.ellipse(.381,1.045,.363,.293,0,0,Math.PI*2);c.fill()
      c.translate(.382,1.039);c.rotate(.337)
      for(let i=-3;i<=3;i++){c.fillStyle='#ef9282';c.fillRect(-.212,i*.057,.433,.055);c.fillStyle='#ffcfc4';c.fillRect(-.212,i*.057,.433,.018)}
      c.rotate(-.337);text(c,'돼지나라',0,.527,.128,.616,'#faf2de')
    })
  }
  for(let i=0;i<3;i++)box(i?k.ivory:k.wood,5.266,-1.221,y-.037+i*.234,.416,.48,.224)
  for(const d of plants){
    box(k.tile,-2.749,d,y+.004,.53,.53,.355)
    for(let i=0;i<12;i++)round(i%3?k.leaf:k.green,-2.749+.168*Math.sin(i*2),d+.153*Math.cos(i*2),y+.393,.097,.457+k.random()*.38)
  }
  box(k.wood,.182,-.236,y+2.011,.433,.443,.474)
  surface(.182,-.463,y+2.011,.399,.45,c=>text(c,'辛',.199,.229,.352,.379,'white'),.999)
}
function room(k:RowKit){
  const {box,round,dark,wood,red,silver}=k
  box(k.tile,w/2,l/2,y-.194,w,l,.388)
  box(k.wall,w/2,l/2,y+8.531,w,l,11.578)
  box(k.wood,w-.091,l/2,y+1.376,.182,l,2.752)
  box(k.ivory,w/2,l-.097,y+1.376,w,.194,2.752)
  box(wood,w/2,9.634,y+.501,w,1.967,1.002)
  box(silver,w/2,9.634,y+1.036,w,1.967,.072)
  const stew=k.paint('#ae421d')
  k.surface(w/2,l-.205,y+1.93,5.726,.83,c=>{
    k.gradient(c,5.726,.83,'#432722','#2f1812')
    k.lettering(c,'짚신매운갈비찜',2.863,.219,.265,3.22,'#eedcca')
    k.lettering(c,'돼지갈비찜     소갈비찜     삼겹살     계란찜     볶음밥',2.863,.591,.186,5.484,'#f3e7cc')
  })
  for(const u of [.833,7.156]){
    box(dark,u,9.585,y+1.188,1.434,.677,.256)
    for(let j=0;j<4;j++)for(let i=0;i<2;i++)round(k.ivory,u-.51+j*.339,9.452+i*.282,y+1.341,.129,.107)
  }
  for(const [u,d] of tables){
    box(wood,u,d,y+.736,1.452,.838,.082)
    box(dark,u,d,y+.35,.417,.523,.7)
    round(dark,u,d,y+.813,.244,.072)
    round(stew,u,d,y+.857,.203,.029)
    round(silver,u,d,y+2.227,.087,1.028)
    round(silver,u,d,y+1.713,.208,.137)
    for(const a of [-1,1])for(const b of [-1,1]){
      round(red,u+a*.363,d+b*.734,y+.437,.213,.081)
      round(dark,u+a*.363,d+b*.734,y+.207,.148,.413)
      round(k.ivory,u+a*.526,d+b*.202,y+.823,.086,.092)
    }
  }
  for(const u of [2.978,6.021])for(const d of [1.346,4.385,7.395])box(k.lamp,u,d,y+2.704,.243,1.322,.074)
}
export function addJipsin(world:Group){
  const k=createRowKit(world,row)
  const [x,z]=point5(0,l),side=createRowKit(world,{x,z,ax:0,az:1,width:1})
  room(k);patio(k);frontage(k,w,false);frontage(side,l,true)
  upper(k,w,[1.911,4.451,6.923]);upper(side,l,[1.329,3.867,6.187])
  for(const h of [3.704,6.725,9.746]){
    side.box(k.silver,1.325,-.451,y+h,2.569,.941,.122)
    for(let i=0;i<5;i++)side.box(k.slate,1.325,-.909,y+h+.141+i*.204,2.565,.055,.11)
    for(const u of [.132,2.52])side.box(k.grey,u,-.914,y+h+.504,.082,.082,1.008)
  }
  for(const m of [k,side]){m.g.name=shop5.name;m.f.attach(m.g)}
  return {dispose(){for(const m of [k,side]){world.remove(m.g);for(const r of m.resources)r.dispose()}}}
}
