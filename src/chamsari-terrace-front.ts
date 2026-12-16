import type {RowKit} from './ku-anam138'
import {floor as y,menus} from './chamsari-terrace-layout'

function eaves(k:RowKit,a:number,b:number,h:number){
  const w=b-a,m=(a+b)/2,n=Math.ceil(w/.242)
  const tile=k.paint('#393849'),ridge=k.paint('#555361')
  // Box length follows the pitch, from the exposed lower edge into the wall.
  for(let j=0;j<3;j++){
    const d=-.707+j*.265,t=h+j*.139
    k.f.box(tile,m,t,-d,.336,.063,w,Math.PI/2,.474)
    for(let i=0;i<n;i++)k.f.box(ridge,a+(i+.5)*w/n,t+.047,-d,.345,.084,.081,Math.PI/2,.474)
  }
  k.surface(m,-.887,h-.021,w,.187,c=>{
    for(let i=0;i<n;i++){
      c.save();c.translate((i+.5)*w/n,.091)
      c.fillStyle='#454452';c.beginPath();c.arc(0,0,.089,0,6.284);c.fill()
      c.strokeStyle='#aaa7a3';c.lineWidth=.006;c.stroke()
      c.fillStyle='#ccc6c3'
      for(let j=0;j<8;j++){
        c.rotate(Math.PI/4);c.beginPath();c.ellipse(.047,0,.024,.012,0,0,6.284);c.fill()
      }
      c.restore()
    }
  },.999)
}
function timber(k:RowKit,a:number,b:number){
  const w=b-a,m=(a+b)/2
  k.box(k.wood,m,.036,y+3.264,w,.202,1.795)
  k.surface(m,-.076,y+3.264,w,1.798,c=>{
    c.fillStyle='#302422';c.fillRect(0,0,w,1.798)
    for(let j=0;j<3;j++)for(let i=-1;i<w/.221;i++){
      const x=i*.221+j*.084,z=j*.599
      c.fillStyle=['#6e5b4f','#645348','#80695b','#756357'][Math.floor(k.random()*4)]
      c.fillRect(x,z,.215,.593)
      for(let t=0;t<20;t++){
        c.fillStyle=t%2?'#1c14121f':'#ebe6cd16'
        c.fillRect(x+.211*k.random(),z+.164*k.random(),.004,.417*k.random())
      }
    }
    const shade=c.createLinearGradient(0,0,0,1.798)
    shade.addColorStop(0,'#100d11ed');shade.addColorStop(.58,'#100d1100');shade.addColorStop(1,'#21191a91')
    c.fillStyle=shade;c.fillRect(0,0,w,1.798)
  },1,1,153)
  k.box(k.tile,m,-.135,y+4.148,w,.415,.324)
  eaves(k,a,b,y+2.337);eaves(k,a,b,y+3.946)
}
function counter(k:RowKit){
  const {box,surface,lettering,wood,dark,glass,silver}=k
  box(wood,-3.493,.066,y+.438,4.872,.193,.876)
  box(dark,-3.518,.038,y+2.266,4.96,.174,.302)
  box(silver,-3.482,-.116,y+.904,4.938,.515,.056)
  for(const u of [-5.884,-4.719,-3.972,-3.239,-1.139])box(dark,u,.011,y+1.57,.084,.151,1.309)
  box(glass,-3.614,.043,y+1.529,4.389,.027,1.226)
  box(dark,-5.12,-.217,y+.956,.689,.419,2.166)
  surface(-5.12,-.433,y+1.534,.542,.814,c=>{
    k.gradient(c,.542,.814,'#eff0ec','#bac9d5')
    for(let j=0;j<4;j++)for(let i=0;i<3;i++){
      c.fillStyle=['#ca7b39','#9f4024','#dc9944'][(i+j)%3];c.fillRect(.02+i*.171,.054+j*.166,.155,.095)
    }
    lettering(c,'주문하기',.271,.744,.067,.461,'#242531')
  })
  box(k.grey,-5.12,-.445,y+.884,.362,.067,.083)
  box(glass,-2.296,-.353,y+1.284,2.061,.033,.702)
  for(const t of [.965,1.666])box(silver,-2.296,-.134,y+t,2.115,.503,.035)
  for(const a of [-3.341,-1.251])box(silver,a,-.34,y+1.316,.033,.035,.694)
  for(let i=0;i<9;i++)box(wood,-2.302,-.058,y+1.707+i*.054,2.048,.039,.047)
  const lime=k.paint('#65a027')
  box(lime,-1.474,-.461,y+.053,.557,.467,.385)
  for(const a of [-1.578,-1.369])box(dark,a,-.699,y+.119,.128,.026,.051)
  for(let i=0;i<3;i++)box(lime,-1.474,-.702,y-.062+i*.043,.559,.023,.021)
  box(dark,-1.491,-.478,y+.331,.384,.28,.194,-.26)
  const bread=k.paint('#ce8534')
  for(let i=0;i<33;i++)box(i%3?bread:k.gold,-3.209+i%11*.176,-.198,y+1.032+Math.floor(i/11)*.072,.148,.208,.078,k.random()*.5)
  box(wood,-4.876,-.901,y+2.673,1.984,.087,.55)
  surface(-4.876,-.951,y+2.673,1.933,.512,c=>{
    k.gradient(c,1.933,.512,'#b37343','#955733')
    lettering(c,'봉구가래떡볶이',.981,.173,.219,1.774,'#241b18')
    lettering(c,'자연에서 온 100% 우리쌀 떡볶이     고대점',.966,.389,.063,1.739,'#291b14')
  })
}
function board(k:RowKit,u:number,d:number,i:number){
  const {box,dark,surface,lettering}=k
  const h=i===4?1.899:1.056
  for(const s of [-1,1])box(dark,u+.261*s,d,y+h/2-.267,.036,.388,h+.22)
  box(dark,u,d,y+h/2-.154,.553,.052,h)
  surface(u,d-.031,y+h/2-.154,.531,h-.026,c=>{
    k.gradient(c,.531,h,i===4?'#ac2825':i%3?'#232127':'#fae9df',i%3?'#201b1c':'#c99c93')
    const color=i%3?'#ffda8c':'#481819'
    lettering(c,['가래떡볶이','봉구떡볶이','안주','하이볼','점심 특선','비테라스','안주','하이볼','비테라스','안주'][i],.266,.12,.091,.503,color)
    for(let j=0;j<2;j++){
      const z=.374+j*.392
      c.fillStyle='#e1dbcf';c.beginPath();c.ellipse(.26,z,.217,.162,0,0,6.284);c.fill()
      for(let t=0;t<73;t++){
        const a=k.random()*6.283,r=Math.sqrt(k.random())
        c.fillStyle=['#953617','#cc6117','#f1b968','#7c4925','#678b35'][t%5]
        c.fillRect(.243+.167*r*Math.sin(a),z-.016+.119*r*Math.cos(a),.043,.034)
      }
    }
    if(i===4){
      lettering(c,'개시',.265,.351,.178,.43,'#fff9ec')
      c.fillStyle='#282024';c.fillRect(.01,.538,.511,1.301)
      for(const [j,text] of ['대낮 하이볼','파전 콤보','모듬 해산물'].entries())
        lettering(c,text,.265,.861+j*.287,.092,.484,'#fff4c9')
    }
  },1,1,182)
}
export function drawWing(k:RowKit,side:number,length:number){
  const {box,wood,dark,glass}=k
  const a=side<0?-length:1.035,b=side<0?-1.035:length,w=b-a,m=(a+b)/2
  timber(k,a,b)
  const l=side<0?.972:.555
  box(wood,m,-l/2,y-.51,w,l,.738)
  for(let i=1;i<l/.131;i++)box(dark,m,-i*.131,y-.14,w,.009,.005)
  if(side<0)counter(k)
  else{
    box(wood,m,.073,y+.108,w,.146,.432)
    box(glass,m,.064,y+1.366,w,.028,2.098)
    for(let i=0;i<=3;i++)box(dark,a+i*w/3,.06,y+1.364,.058,.144,2.114)
    for(const h of [.296,2.351])box(dark,m,.056,y+h,w,.154,.063)
    k.surface(2.991,.037,y+1.666,.52,.52,c=>{
      c.strokeStyle='#ffedcc';c.lineWidth=.021;c.shadowColor='#ffbd67';c.shadowBlur=9
      c.beginPath();c.arc(.26,.26,.219,0,Math.PI*2);c.stroke()
    },.932)
    box(wood,m,.343,y+.813,w,.469,.086)
  }
  menus.forEach(([s,t,d],i)=>{if(s===side)board(k,s*t,-d,i)})
}
