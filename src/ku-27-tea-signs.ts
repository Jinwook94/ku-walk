import type {RowKit} from './ku-anam138'
import {teaBase as y} from './ku-27-tea-layout'

export function teaSigns(k:RowKit){
  const {box,paint,surface,gradient,lettering,silver,ivory,green,lamp,random}=k
  function seal(c:CanvasRenderingContext2D,x:number,z:number,r:number){
    c.save();c.translate(x,z)
    c.strokeStyle='#382820';c.lineWidth=.012
    for(const scale of [1,.88]){
      c.beginPath()
      for(let i=0;i<8;i++){
        const a=(i+.5)*Math.PI/4
        c.lineTo(Math.cos(a)*scale*r,Math.sin(a)*scale*r)
      }
      c.closePath();c.stroke()
    }
    lettering(c,'별',-r*.28,-r*.16,r*.69,r*.63,'#281f15')
    lettering(c,'채',r*.29,r*.19,r*.69,r*.63,'#281f15')
    c.restore()
  }
  surface(6.33,-.407,y+2.981,5.06,.824,c=>{
    gradient(c,5.06,.824,'#ccbda4','#fff2cc')
    lettering(c,'Cafe BYEOLCHAE.',.86,.634,.158,1.48,'#292017')
    lettering(c,'향기롭고 편안한 비밀공간',3.89,.304,.149,2.13,'#261d19')
    seal(c,2.29,.399,.351)
  },1,1,202)
  const cream=paint('#e6d3ae')
  box(cream,8.67,-.78,y+4.61,.19,1.46,.94)
  for(const dir of [-1,1]){
    const blade=surface(8.67+dir*.101,-.78,y+4.61,1.46,.94,c=>{
      gradient(c,1.46,.94,'#ede7e4','#d8caba')
      seal(c,.73,.379,.317)
      lettering(c,'CAFE BYEOLCHAE',.73,.805,.083,1.24,'#322520')
    })
    blade.rotation.y=dir*Math.PI/2
  }
  const maroon=paint('#692436')
  for(const [u,a,b,t] of [[1.04,3.29,2.17,1.64],[6.28,6.87,5.09,1.47]]){
    box(maroon,u,-.149,y+a,b,.29,t)
    surface(u,-.302,y+a,b,t,c=>{
      gradient(c,b,t,'#a8a17b','#d5c58a')
      const mid=b/2
      c.fillStyle='#812239';c.beginPath();c.ellipse(mid,t*.47,.693,.382,0,0,Math.PI*2);c.fill()
      lettering(c,'龍抄手',mid,t*.48,.522,1.58,'#fff9e6')
      lettering(c,'四川料理',.541,.152,.108,.941,'#281d1e')
      c.fillStyle='#731c31';c.fillRect(0,t-.192,b,.192)
      lettering(c,'사천매운요리',.458,t-.092,.128,.818,'#f3d789')
      lettering(c,'T. 922-7991',b-.5,t-.092,.126,.945,'#f8e9d3')
      for(let j=0;j<44;j++){
        c.fillStyle='#46342a10';c.fillRect(random()*b,0,.012,.35*random())
      }
    },1,1,185)
  }
  box(green,2.95,-.18,y+3.32,1.79,.29,1.64)
  surface(2.95,-.341,y+3.32,1.82,1.66,c=>{
    gradient(c,1.82,1.66,'#34482d','#1e3925')
    for(let j=0;j<2300;j++){
      c.fillStyle=['#50763c','#28482c','#39612b','#78924d','#153528'][j%5]
      c.beginPath();c.ellipse(random()*1.82,random()*1.66,.048,.019,random()*Math.PI,0,Math.PI*2);c.fill()
    }
    c.strokeStyle='#eee9cc';c.lineWidth=.016
    c.beginPath();c.arc(.92,.722,.644,.42,Math.PI*2-.42);c.stroke()
    c.beginPath();c.moveTo(.56,.92);c.bezierCurveTo(.86,.81,.69,.411,.943,.467)
    c.bezierCurveTo(1.22,.51,1.04,.87,1.328,.961);c.lineTo(.56,.92);c.stroke()
    lettering(c,'☾  ✧',.987,.309,.194,.437,'#fff7dc')
    lettering(c,'나비잠안마의자',.91,1.247,.183,1.56,'#fffbe2')
  },1,1,205)
  for(const x of [2.34,3.58]){
    box(silver,x,-.39,y+4.23,.052,.74,.044)
    box(lamp,x,-.747,y+4.197,.243,.156,.071)
  }
  box(ivory,3.912,-.279,y+1.09,.51,.183,2.18)
  surface(3.912,-.38,y+1.09,.51,2.18,c=>{
    gradient(c,.51,2.18,'#fbf1ea','#d8b5b0')
    lettering(c,'24시 무인',.255,.554,.081,.44,'#493532')
    lettering(c,'안마의자 카페',.255,.664,.076,.46,'#493532')
    lettering(c,'B1',.255,1.154,.17,.384,'#563d37')
    lettering(c,'나비잠',.255,1.93,.087,.44,'#553636')
  },1,1,199)
  // Vary the dishes on the two freestanding boards.
  for(const [x,t,b] of [[.083,2.38,.46],[4.88,1.56,.68]]){
    box(silver,x,-.36,y+t/2,b+.051,.107,t)
    surface(x,-.422,y+t/2,b,t,c=>{
      gradient(c,b,t,'#fffaef',x<1?'#c2d4a5':'#f1ded4')
      lettering(c,x<1?'용초수':'CAFE 별채',b/2,.129,.119,b*.95,'#3a241d')
      for(let i=0;i<8;i++){
        const a=b*(i%2?.73:.27),z=.324+Math.floor(i/2)*(t-.27)*.25
        c.fillStyle='#dcc9b0';c.beginPath();c.arc(a,z,.086,0,Math.PI*2);c.fill()
        for(let j=0;j<24;j++){
          const r=.066*random()
          c.fillStyle=['#ab5c38','#70392b','#808146'][j%3]
          c.fillRect(a+r*Math.cos(j),z+r*Math.sin(j),.016,.013)
        }
        c.fillStyle='#603322';c.fillRect(a-.065,z+.107,.13,.013)
      }
    },1,1,189)
  }
}

// Half shutter on the Dongdong side, then an open access below the lintel.
export function drawSideDrive(k:RowKit){
  const {box,paint,surface,gradient,lettering,grey,dark,silver,ivory,red,gold,slate}=k
  const stone=paint('#b9ada1')
  box(stone,1.46,3.8,y+3.36,2.93,7.6,1.87)
  box(dark,1.46,2.2,y+1.22,2.9,.07,2.44)
  box(slate,1.46,1.11,y-.11,2.91,2.31,.21)
  for(const x of [.084,2.83])box(grey,x,1.1,y+1.22,.167,2.24,2.47)
  for(const x of [.51,1.41,2.31]){
    box(x===2.31?silver:slate,x,1.47,y+.39,.61,.73,.75)
    box(dark,x,1.47,y+.789,.68,.79,.057)
    for(const side of [-1,1])box(dark,x+side*.21,1.33,y+.053,.082,.14,.11)
  }
  box(grey,1.49,.56,y+.026,1.83,.84,.035)
  // The yellow stair runs along the side of No. 20, clear of the driveway.
  const steel=paint('#b68a32'),rise=.21,run=.25
  for(let j=0;j<16;j++){
    const z=1.36+j*run,h=(j+1)*rise
    box(slate,5.44,z,y+h-.032,.73,run,.062)
    box(steel,5.44,z-.118,y+h-.021,.76,.031,.057)
    if(j%3===0)box(steel,5.1,z,y+h+.39,.039,.039,.79)
  }
  const theta=Math.atan2(rise,run),length=16*Math.hypot(run,rise)
  for(const x of [5.1,5.77]){
    for(const [lift,t] of [[.02,.139],[.89,.045]]){
      k.f.box(steel,x,y+8*rise+lift,-(1.36+7.5*run),length,t,.057,Math.PI/2,theta)
    }
  }
  box(slate,5.44,5.79,y+3.312,.76,1.12,.096)
  box(steel,5.1,5.77,y+4.16,.047,1.18,.048)
  for(const u of [5.1,5.77])box(steel,u,6.31,y+1.99,.059,.059,4.29)
  box(steel,5.44,6.31,y+4.16,.74,.052,.052)
  box(dark,5.78,5.79,y+4.41,.083,1.04,2.11)
  box(grey,5.72,5.79,y+4.38,.043,.95,2.05)
  box(silver,5.68,5.44,y+4.27,.073,.048,.26)
  for(let j=0;j<15;j++)box(j===5?gold:j===9?red:grey,1.46,-.083,y+1.19+j*.086,2.79,.113,.078)
  box(ivory,1.46,-.097,y+3.393,2.94,.26,1.91)
  surface(1.46,-.237,y+3.393,2.94,1.91,c=>{
    gradient(c,2.94,1.91,'#ddd8cf','#bab4aa')
    lettering(c,'주 유 소',1.12,.43,.528,1.89,'#211f20')
    for(const [i,s] of ['COFFEE FOOD','ALL KINDS OF','DRINK'].entries())lettering(c,s,1.06+.39*i,.84+i*.214,.156,1.34,'#753524')
    lettering(c,'술·이·있·는 곳',2.11,1.701,.19,1.48,'#201e1b')
  },1,1,164)
  box(stone,4.367,.366,y+2.77,2.91,.86,.712)
  box(stone,3.026,3.81,y+1.23,.19,7.6,2.56)
  for(let i=0;i<4;i++)box(slate,2.94+i*.93,-.074,y+2.77,.014,.049,.67)
  box(ivory,4.18,.38,y+3.656,1.36,.78,1.07)
  box(dark,4.19,-.038,y+3.688,1.12,.085,.91)
  for(let i=0;i<12;i++)box(grey,4.19,-.092,y+3.287+i*.074,1.12,.021,.012)
  for(const x of [2.92,5.61])box(silver,x,.186,y+1.294,.073,.064,2.59)
  surface(3.028,-.069,y+1.92,.31,.236,c=>{
    gradient(c,.31,.236,'#314c78','#203059')
    lettering(c,'20',.155,.119,.142,.271,'white')
  })
}
