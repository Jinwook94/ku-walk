import type {RowKit} from './ku-anam138'
import {frontage} from './chamsari-glazing'
import {burgerWidth as w,burgerEntry,burgerCones,burgerFurniture,langFrame,langBase as y} from './chamsari-lang-layout'

function sandwich(c:CanvasRenderingContext2D,x:number,z:number,size:number){
  c.save();c.translate(x,z);c.scale(size,size)
  for(const [i,color] of ['#c87725','#65301f','#e3a51d','#a4361b','#55832b','#e69035'].entries()){
    const z=.26-i*.089
    const layer=c.createLinearGradient(0,z-.139,0,z+.087)
    layer.addColorStop(0,i===5?'#ffd598':color);layer.addColorStop(.47,color);layer.addColorStop(1,'#51281a')
    c.fillStyle=layer;c.beginPath();c.ellipse(0,z,.45,i===5?.185:.094,0,0,6.284);c.fill()
    if(i===2||i===4){
      c.fillStyle=color;c.beginPath();c.moveTo(-.452,z)
      for(let j=0;j<22;j++)c.lineTo(-.45+j*.042,z+.059+(i===4?.045*Math.sin(j*7.71):j===14?.128:0))
      c.lineTo(.452,z);c.fill()
    }
  }
  c.fillStyle='#ffda93'
  for(let j=0;j<11;j++)c.fillRect(.293*Math.cos(j*2),-.252+.069*Math.sin(j),.039,.021)
  c.restore()
}
function brand(k:RowKit){
  const {box,ivory,surface,gradient,lettering}=k
  const green='#1e7755'
  box(ivory,w/2,-.061,y+3.136,w+.064,.349,1.407)
  surface(w/2,-.248,y+3.136,w,1.388,c=>{
    gradient(c,w,1.388,'#f9f7f1','#eae6e0')
    lettering(c,'수 제 버 거 전 문 점',1.022,.381,.112,1.183,'#343532')
    lettering(c,'고대안암점',w-.365,1.243,.093,.537,'#2b2828')
    c.fillStyle=green;c.beginPath();c.arc(.246,.663,.199,Math.PI,2*Math.PI);c.fill()
    c.fillRect(.046,.696,.4,.114);lettering(c,'New York',.246,.749,.058,.321,'white')
    for(let j=5;j>=0;j--)lettering(c,'NEW YORK BURGER',2.242+j*.006,.662+j*.012,.372,3.502,j?'#104430':green)
  })
  const blade=surface(-.022,-.589,y+4.431,1.041,2.25,c=>{
    gradient(c,1.041,2.25,'#fcfbfa','#e2dfda')
    lettering(c,'수제버거 전문점',.52,.157,.094,.912,'#45433d')
    lettering(c,'New York',.52,.456,.158,.917,green)
    Array.from('뉴욕버거').forEach((s,i)=>lettering(c,s,.52,.814+.365*i,.302,.394,green))
  })
  blade.rotation.y=-Math.PI/2
  const high=surface(-.015,-.634,y+7.608,1.138,3.695,c=>{
    gradient(c,1.138,3.695,'#dfad32','#c4921e')
    for(const [i,s] of ['作','品','86','생','맥','주'].entries())lettering(c,s,.569,.308+i*.551,.487,.974,'#f5dcc0')
  })
  high.rotation.y=-Math.PI/2
  for(const sign of [blade,high]){
    const {width,height}=sign.geometry.parameters
    box(k.slate,.061,-sign.position.z,sign.position.y,.131,width+.063,height+.057)
    const reverse=sign.clone()
    reverse.position.x=.143;reverse.rotation.y=Math.PI/2;k.g.add(reverse)
  }
  surface(w/2,-.066,33.811,w-.13,1.562,c=>{
    lettering(c,'그룹활동을 위한',.721,.351,.138,1.149,'#fff4d6')
    lettering(c,'스터디룸',.721,.706,.309,1.182,'#fff4d6')
    lettering(c,'02-926-3001',.721,1.004,.137,1.142,'#fff4d6')
    lettering(c,'24H',3.254,.579,.407,1.081,'white')
    lettering(c,'OPEN',3.254,1.034,.317,1.063,'white')
  },.986)
}
function entrance(k:RowKit){
  const {box,ivory,grey,dark,surface,lettering,gradient}=k
  frontage(k,.234,w-.214,burgerEntry,y,y+2.457)
  for(const u of [.112,w-.112])box(ivory,u,.013,y+1.273,.234,.312,2.55)
  box(grey,w/2,-.298,y-.283,w-.224,.596,.342)
  box(dark,burgerEntry,-.276,y-.105,.972,.459,.014)
  for(const u of [.687,1.453,3.623]){
    const width=u>3?.506:.713
    surface(u,.042,y+1.076,width,2.046,c=>{
      gradient(c,width,2.046,'#211e1e','#d2a680')
      for(let j=0;j<39;j++){c.fillStyle='#301b199a';c.fillRect(0,j*.049,width,.012)}
    })
    surface(u,-.011,y+.529,width*.881,.792,c=>{
      gradient(c,width,.796,u<1?'#eab64e':'#206949',u<1?'#bc631f':'#104532')
      sandwich(c,width*.44,.308,width*.763)
      lettering(c,'NEW YORK',width*.44,.661,.079,width*.738,'#fff5ca')
    })
  }
  for(let j=0;j<6;j++)box(grey,1.023,.009,y+2.136+j*.054,1.552,.174,.024)
  surface(1.436,-.044,y+1.014,.664,1.72,c=>{
    gradient(c,.664,1.72,'#efaf33','#fffdf5')
    lettering(c,'미니버거',.332,.182,.127,.594,'#fff')
    sandwich(c,.33,.735,.562)
    lettering(c,'NEW YORK',.332,1.124,.101,.603,'#186047')
    lettering(c,'2,900',.332,1.459,.232,.575,'#b62c28')
  })
  surface(3.611,-.031,y+1.187,.416,.401,c=>{
    c.fillStyle='#efeddf';c.fillRect(0,0,.416,.401)
    lettering(c,'뉴욕버거',.208,.114,.071,.371,'#282829')
    lettering(c,'고대안암점',.208,.282,.058,.363,'#394646')
  })
}
function side(k:RowKit){
  const {box,surface,ivory,silver,glass,dark,lettering}=k
  box(k.grey,16.204,.081,y+1.856,1.255,.154,3.712)
  surface(16.192,-.025,y+3.324,1.249,.783,c=>{
    c.fillStyle='#975738';c.fillRect(0,0,1.249,.783)
    for(let i=0;i<8;i++)for(let j=-1;j<7;j++){
      c.fillStyle=k.random()<.5?'#b06743':'#af6848'
      c.fillRect((j+i%2*.5)*.214,i*.098,.204,.088)
    }
  })
  surface(16.204,-.017,y+1.331,1.114,2.517,c=>{
    k.gradient(c,1.114,2.517,'#413d39','#938d83')
    for(let j=0;j<521;j++){
      c.fillStyle=j%2?'#fffada17':'#201f232b';c.fillRect(k.random()*1.104,k.random()*2.49,.027,.036)
    }
    c.fillStyle='#c8ceca';c.fillRect(0,1.019,.421,1.481)
  })
  for(let j=0;j<=4;j++)box(silver,15.644+j*.279,-.048,y+1.324,.027,.058,2.52)
  box(silver,16.204,-.05,y+2.075,1.161,.066,.041)
  box(ivory,16.204,-.039,y+2.807,1.203,.178,.365)
  box(ivory,17.375,.026,y+1.864,1.065,.165,3.732)
  box(glass,17.371,-.086,y+1.438,.912,.033,.874)
  surface(17.371,-.118,y+1.508,.935,1.039,c=>{
    k.gradient(c,.936,1.039,'#252020','#111211')
    c.fillStyle='#efece5';c.fillRect(0,0,.935,.165)
    lettering(c,'NEW YORK BURGER',.47,.082,.081,.899,'#1f6247')
    c.fillStyle='#b4deed';c.fillRect(0,.174,.502,.862)
    sandwich(c,.249,.637,.46)
  })
  for(const t of [1.021,1.935])box(silver,17.371,-.121,y+t,.971,.119,.044)
  for(const t of [2.222,2.573])box(k.grey,17.829,-.147,y+t,.184,.162,.218)
  k.round(ivory,16.053,-1.232,y+.17,.153,.396)
  for(let i=0;i<8;i++)box(k.leaf,16.053+.098*Math.sin(i),-1.232+.104*Math.cos(i),y+.684,.083,.064,.723,.46*Math.sin(i))
  box(k.paint('#2c63a4'),15.727,-.308,y+.169,.291,.322,.384)
}
function eastWall(k:RowKit){
  const {box,surface,lettering,ivory}=k
  box(ivory,2.293,-.043,y+1.899,4.593,.125,3.79)
  surface(2.314,-.113,y+1.856,4.593,3.718,c=>{
    c.fillStyle='#b2aca8';c.fillRect(0,0,4.593,3.718)
    for(let i=0;i<39;i++)for(let j=-1;j<23;j++){
      c.fillStyle=k.random()<.5?'#dedbd4':'#e3dfd9'
      c.fillRect((j+i%2*.5)*.216,i*.098,.208,.09)
    }
  },1,1,120)
  surface(2.227,-.147,y+1.611,3.845,1.518,c=>{
    k.gradient(c,3.845,1.518,'#20201f','#574939')
    sandwich(c,.773,.627,1.386)
    lettering(c,'THE',2.542,.401,.283,1.386,'#f6e9dc')
    lettering(c,'CHEEEESE',2.542,.832,.334,2.343,'#f6e9dc')
    c.fillStyle='#f1ede7';c.fillRect(0,1.153,3.845,.371)
    lettering(c,'NEW YORK BURGER    SINCE 2012',1.457,1.345,.133,2.741,'#14141b')
  })
  box(ivory,2.28,-.239,y+2.486,4.479,.481,.129)
}
export function drawBurger(main:RowKit,south:RowKit,front:RowKit,east:RowKit){
  brand(front);entrance(front);side(south);eastWall(east)
  const {box,round,wall,wood,red,ivory,silver,lamp}=main
  box(wall,14.432,16.827,y+1.868,7.511,.142,3.736)
  for(const [a,b,l,r] of burgerFurniture){
    const u=(a+b)/2,d=(l+r)/2
    box(wood,u,d,y+.459,b-a,r-l,.918)
    box(silver,u,d,y+.954,b-a,r-l,.072)
    for(let j=0;j<3;j++)round(ivory,u+(j-1)*.193,d,y+1.114,.069,.228)
  }
  for(const u of [12.32,14.582,16.718])box(lamp,u,18.457,y+3.668,.292,.679,.057)
  for(const [i,[x,z]] of burgerCones.entries()){
    const u=z-langFrame.z,d=x-langFrame.x
    box(red,u,d,y-.077,.453,.434,.102)
    for(let j=0;j<8;j++)round(j===5?ivory:red,u,d,y+.022+.083*j,.184-j*.016,.085)
    if(i<2){
      const sign=main.surface(u+(i===0?.084:0),d+(i===0?.084:.119),y+.721,.36,.491,c=>{
        c.fillStyle='#b52a27';c.fillRect(0,0,.36,.491)
        c.fillStyle='#f7f2eb';c.fillRect(.023,.025,.314,.445)
        main.lettering(c,'주차금지',.18,.094,.069,.302,'#a72128')
        main.lettering(c,'P',.18,.301,.183,.231,'#1b1d22')
        c.strokeStyle='#ba292a';c.lineWidth=.02;c.beginPath();c.arc(.18,.297,.13,0,6.284)
        c.moveTo(.09,.206);c.lineTo(.269,.387);c.stroke()
      })
      sign.rotation.y=i===0?Math.PI*.75:Math.PI
    }
  }
}
