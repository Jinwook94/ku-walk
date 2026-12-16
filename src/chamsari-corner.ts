import type { Group } from 'three'
import { createRowKit,type RowKit } from './ku-anam138'
import { cornerFrame,seven,pub,run,rise,landing,steps } from './chamsari-corner-layout'

// September 2026. _vXaDf0TuIU_E_NaffXUzA and DAsg7P7bweWFX7wnl89FzA
// show the two faces of the wraparound fascia and the asymmetric upper windows.
function frontage(k:RowKit,west:boolean){
  const {box,surface,lettering,gradient,random,paint,dark,silver,glass,red,lamp}=k
  const w=west?10:11,end=west?6.74:11
  const pink=paint('#bf817b'),black=paint('#282326'),cream=paint('#e0ddd1')
  box(pink,w/2,.21,8.1,w,.36,9.34)
  surface(w/2,.018,8.1,w,9.34,c=>{
    gradient(c,w,9.34,'#dba6a1','#b87574')
    for(let j=0;j<117;j++)for(let i=-1;i<56;i++){
      c.fillStyle=random()<.5?'#ffe4dc21':'#772f3222'
      c.fillRect(i*.21+(j%2)*.105,j*.08,.201,.073)
    }
  },1,1,85)
  box(cream,w/2,0,12.82,w,.24,.12)
  function windowBay(u:number,y:number,b:number,h:number,n:number,offset=.08){
    box(black,u,-offset,y,b,.12,h)
    for(let i=0;i<n;i++){
      const a=u-b/2+(i+.5)*b/n
      surface(a,-offset-.065,y,b/n-.07,h-.11,c=>{
        gradient(c,b/n,h,'#394245',y<5?'#6c6050':'#605858')
        if(y<5) {
          c.strokeStyle='#ffebc9';c.lineWidth=.024;c.beginPath()
          c.moveTo(.09,.37);c.lineTo(.61,.045);c.stroke()
        }
      },1,1,95)
      box(glass,a,-offset-.086,y,b/n-.07,.02,h-.12)
    }
    box(silver,u,-offset-.078,y-h/2,b+.07,.22,.04)
  }
  if(west){
    windowBay(2.03,8.63,1.62,1.45,2,.35)
    for(const y of [7.72,7.85,9.45])box(pink,2.03,-.22,y,1.91,.57,.12)
    windowBay(5.27,8.19,.6,1.31,1)
    windowBay(8.03,8.61,1.76,1.58,2)
    windowBay(4.94,11.65,3.24,1.92,3)
    windowBay(8.14,11.65,1.58,1.83,2)
    windowBay(3.4,4.68,5.94,2.32,4)
    windowBay(8.29,4.77,1.43,2,2)
  }else{
    windowBay(8.46,8.56,1.84,1.62,2)
    windowBay(4.49,8.28,1.46,.72,1)
    windowBay(2.14,8.6,1.41,1.83,2)
    windowBay(6.91,4.7,6.91,2.31,5)
    box(black,2.01,-.08,4.69,1.36,.21,1.98)
    for(let i=0;i<16;i++)box(red,2.01,-.2,3.82+i*.113,1.29,.07,.068)
  }
  const left=west?0:3.02,right=west?6.84:11,b=right-left,u=(left+right)/2
  for(const a of [left+.18,right-.18])box(red,a,-.155,4.64,.37,.34,2.38)
  box(red,u,-.2,6.49,b,.45,1.38)
  surface(u,-.431,6.49,b,1.36,c=>{
    gradient(c,b,1.36,'#bf3947','#951a29')
    c.strokeStyle='#efaaa1';c.lineWidth=.017;c.strokeRect(.055,.055,b-.11,1.25)
    c.beginPath();c.arc(b*.2,.64,.49,0,Math.PI*2);c.stroke()
    lettering(c,'春',b*.2,.66,.67,1,'#fff1dd')
    lettering(c,'춘 리 마 라 탕',b*.6,.55,.78,b*.57,'#fff3ed')
    lettering(c,'CHUN-LI  MALATANG',b*.6,1.08,.19,b*.48,'#fff1ed')
  })
  surface(u,-.229,3.99,b-.76,.73,c=>{
    gradient(c,b,.73,'#332528','#171718')
    for(const [i,t] of ['마라탕','마라샹궈','꿔바로우','마라반'].entries()){
      const a=(b-.76)/4
      for(let j=0;j<85;j++){
        const r=Math.sqrt(random())*.263,v=random()*6.28
        c.fillStyle=['#ce5428','#eda45a','#eee39d','#667d38'][j%4]
        c.beginPath();c.arc(a*i+.33+r*Math.cos(v),.35+r*Math.sin(v),.04,0,6.29);c.fill()
      }
      lettering(c,t,a*i+a*.68,.38,.18,a-.7,'#ffecd1')
    }
  })
  box(dark,end/2,-.17,3.09,end,.52,1.18)
  surface(end/2,-.438,3.09,end,1.02,c=>{
    gradient(c,end,1.02,'#f7f4eb','#c6c4be')
    for(const [i,col] of ['#e57837','#136344','#c73028'].entries()){
      c.fillStyle=col;c.fillRect(0,.119+i*.317,end,.167)
    }
    c.fillStyle='#eeeeea';c.fillRect(end/2-.89,0,1.78,1.02)
    lettering(c,'7',end/2,.561,1.02,1.19,'#e34623')
    c.fillStyle='#eeeeea';c.fillRect(end/2-.49,.43,.98,.22)
    lettering(c,'ELEVEN',end/2,.55,.2,1,'#125638')
  })
  const stop=west?6.72:8.52
  box(cream,stop/2,.064,.39,stop,.16,1.15)
  box(glass,stop/2,.06,1.74,stop,.05,1.53)
  for(let i=0;i<=4;i++)box(silver,.045+i*(stop-.09)/4,0,1.27,.088,.14,2.54)
  for(const y of [.94,2.39])box(silver,stop/2,0,y,stop,.17,.064)
  for(let i=0;i<3;i++)box(lamp,1.5+i*2.7,1.25,2.54,1.62,.09,.036)
  if(!west){
    box(cream,10.72,.05,1.26,.56,.19,2.6)
    for(const a of [8.49,10.48]){
      box(silver,a,.04,1.27,.09,.21,2.56)
      box(glass,a,.65,1.24,.04,1.23,2.45)
      box(silver,a,.65,2.46,.07,1.25,.07)
    }
    box(paint('#687080'),9.49,-.61,2.42,2.38,1.23,.09)
    box(silver,9.49,-.23,-.07,2,.54,.14)
    box(black,7.79,-.24,.68,.88,.51,1.36)
    surface(7.79,-.51,1.23,.88,.24,c=>{
      c.fillStyle='#f9f9ed';c.fillRect(0,0,.88,.24)
      lettering(c,'신한은행 ATM',.44,.12,.145,.81,'#a12127')
    })
  }
}

function aisles(k:RowKit){
  const {box,ivory,silver,grey,lamp,paint,red,green,gold,dark,random}=k
  box(ivory,5.5,3.36,-.07,11,6.72,.14)
  box(ivory,5.5,3.36,2.72,11,6.72,.16)
  box(grey,5.5,6.68,1.35,11,.1,2.7)
  box(ivory,.07,3.36,1.35,.14,6.72,2.7)
  const items=[red,green,gold,ivory,paint('#415b87'),paint('#cd6422')]
  for(const [i,{left,right,near,far}] of seven.plan.obstacles.entries()){
    const w=right-left,l=far-near,x=(right+left)/2,z=(near+far)/2
    if(i===1){
      box(grey,x,z,.45,w,l,.9);box(dark,x,z,1.12,.42,.16,.42)
      continue
    }
    box(silver,x,z,.13,w,l,.26)
    const along=w>l
    for(let j=0;j<(i===2||i===3?5:7);j++){
      const y=.26+j*.25
      box(ivory,x,z,y,w,l,.04)
      for(let a=.1;a<Math.max(w,l)-.06;a+=.153){
        const h=.135+random()*.083
        box(items[Math.floor(random()*items.length)],along?left+a:x,along?z:near+a,y+.02+h/2,
          along?.126:w*.91,along?l*.91:.126,h)
      }
    }
  }
  for(const z of [1.75,3.75,5.59])box(lamp,5.44,z,2.61,9.4,.09,.045)
}

function basement(k:RowKit){
  const {box,wood,dark,red,grey,ivory,lamp,surface,lettering,gradient}=k
  const y=pub.base-seven.base,bottom=y-steps*rise
  box(grey,8.36,landing/2,y-.14,3.28,landing,.28)
  for(let i=0;i<steps;i++){
    const d=landing+run*i,h=y-rise*(i+1)
    box(grey,8.36,d+run/2,h-.11,3,run,.22)
    box(ivory,8.36,d+.022,h+.004,3,.042,.009)
  }
  for(const u of [6.79,9.93]){
    box(wood,u,5.5,(bottom+2.66)/2,.14,11,2.66-bottom)
    for(let i=0;i<5;i++)box(red,u===6.79?6.89:9.83,1+i,1-i*.56,.066,.61,.96)
  }
  box(dark,8.36,5.85,.87,3,.11,3.52)
  box(wood,8.36,8.38,bottom-.08,3.03,5.06,.16)
  box(dark,8.36,10.92,bottom+1.52,3.28,.16,3.1)
  box(dark,8.36,8.39,bottom+2.68,3,5.1,.14)
  for(const u of [7.4,9.39])for(const d of [7,8.57,10]){
    box(wood,u,d,bottom+.76,.74,.94,.086)
    box(dark,u,d,bottom+.37,.16,.16,.74)
    box(lamp,u,d,bottom+2.52,.25,.25,.21)
  }
  box(dark,8.36,-.24,3.31,3.28,.56,2.03)
  box(grey,8.36,-.42,4.37,3.41,.91,.12)
  surface(8.36,-.53,3.31,3.27,2,c=>{
    gradient(c,3.27,2,'#58595e','#30323a')
    lettering(c,'★',1.64,.61,.99,1,'#e04c32')
    lettering(c,'별난주점',1.64,1.37,.56,2.56,'white')
    lettering(c,'B1F   고대점',1.64,1.82,.18,1.72,'#eee5cb')
  })
  for(const u of [6.94,9.77]){
    box(red,u,-.06,1,.32,.28,2.6)
    surface(u,-.21,1,.31,2.48,c=>{
      gradient(c,.31,2.48,'#961f1b','#bc4327')
      for(const [i,t] of [...'별난주점'].entries())lettering(c,t,.155,.38+i*.52,.26,.29,'white')
    })
  }
}

export function addChamsariCorner(world:Group){
  const west=createRowKit(world,cornerFrame),north=createRowKit(world,seven)
  west.g.name=pub.name;north.g.name=seven.name
  west.g.position.y=north.g.position.y=seven.base
  frontage(west,true);frontage(north,false)
  const {box,wall}=west
  box(wall,5,10.93,6,10,.14,13.6)
  box(wall,9.93,5.5,6,.14,11,13.6)
  box(wall,5,5.5,12.71,10,11,.14)
  box(wall,5,5.5,3.02,10,11,.8)
  // Projecting stack above the corner, seen when turning in from the station.
  box(west.silver,-.39,-.24,7.61,.89,.18,5.6)
  for(const [y,h,bg,title,sub] of [
    [9.38,2.22,'#dfa553','별난주점','B1F'],[7.53,1.36,'#f2ede3','7 ELEVEN','24시편의점'],
    [5.45,2.72,'#be3848','춘리마라탕','2F']
  ] as const){
    west.surface(-.39,-.34,y,.86,h,c=>{
      c.fillStyle=bg;c.fillRect(0,0,.86,h)
      const ink=y===5.45?'white':'#332124'
      if(h>2)[...title].forEach((t,i)=>west.lettering(c,t,.43,.24+i*.39,.34,.79,ink))
      else west.lettering(c,title,.43,.52,.43,.78,'#19624b')
      west.lettering(c,sub,.43,h-.28,.218,.81,ink)
    })
  }
  box(west.dark,-.21,-.21,3.09,.44,.44,1.18)
  for(const [i,m] of [west.red,west.green,west.gold].entries()){
    box(m,-.21,-.21,2.77+i*.317,.46,.46,.17)
  }
  aisles(north);basement(west)
  const kits=[west,north]
  for(const k of kits)k.f.attach(k.g)
  return {dispose(){for(const k of kits){world.remove(k.g);for(const r of k.resources)r.dispose()}}}
}
