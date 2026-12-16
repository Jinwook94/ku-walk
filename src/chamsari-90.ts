import {DoubleSide,Mesh,Shape,ShapeGeometry,type Group,type Material} from 'three'
import {createRowKit,type RowKit} from './ku-anam138'
import {bonFrame,cabinets90,dining90,flight,lens90,tables90} from './chamsari-90-layout'

function facade(k:RowKit){
  const {box,paint,dark,glass,lamp,surface,lettering,gradient,silver}=k
  const limestone=paint('#d2caba'),jade=paint('#59715a')
  const {doorLeft:l,doorRight:r}=lens90.plan
  for(const [a,b] of [[0,l],[r,10.2]]){
    box(glass,(a+b)/2,.055,1.34,b-a,.035,2.49)
    box(dark,(a+b)/2,.06,.105,b-a,.13,.21)
    for(const u of [a+.06,(a+b)/2,b-.06])box(silver,u,.01,1.36,.075,.13,2.69)
    for(const y of [.52,.91,1.3,1.69]){
      box(silver,(a+b)/2,.29,y,b-a-.25,.32,.035)
      for(let u=a+.32;u<b-.24;u+=.34){
        box(dark,u,.21,y+.062,.24,.072,.095)
        for(const x of [u-.059,u+.059])box(silver,x,.168,y+.064,.087,.01,.057)
      }
    }
  }
  for(const u of [l,r]){
    box(glass,u,.55,1.28,.04,1,2.52)
    box(silver,u,.97,1.31,.054,.056,2.54)
    box(dark,u,.69,1.16,.071,.05,.57)
  }
  box(dark,5.1,0,3,10.2,.33,1.12)
  surface(5.1,-.174,3,10.2,1.11,c=>{
    gradient(c,10.2,1.11,'#36363b','#28292b')
    lettering(c,'고 대 안 경',3.22,.56,.78,4.4,'#ebe7df')
    lettering(c,'LENS.ME',8.21,.57,.68,3.1,'#eef4f1')
    c.lineWidth=.049;c.strokeStyle='#eef2f1'
    for(const x of [5.85,6.36]){
      c.beginPath();c.ellipse(x,.58,.217,.153,0,0,Math.PI*2);c.stroke()
    }
    c.beginPath();c.moveTo(6.06,.54);c.lineTo(6.14,.54);c.stroke()
  })
  for(const [a,b] of [[3.29,3.92],[5.86,7.11],[9.11,11.68]]){
    box(limestone,5.1,.09,(a+b)/2,10.2,.19,b-a)
    for(let u=.59;u<10.2;u+=1.01)box(silver,u,-.012,(a+b)/2,.012,.01,b-a)
    for(let y=a+.57;y<b;y+=.57)box(silver,5.1,-.011,y,10.2,.012,.014)
  }
  for(const [a,b] of [[0,.48],[5.35,5.83],[9.68,10.2]])box(limestone,(a+b)/2,.11,7.55,b-a,.213,8.02)
  for(const y of [4.9,8.12])for(const [a,b] of [[.48,5.35],[5.83,9.68]]){
    const x=(a+b)/2
    box(glass,x,.036,y,b-a,.041,1.99)
    box(jade,x,.11,y+.85,b-a,.054,.26)
    for(const u of [a,(a+b)/2,b])box(silver,u,.016,y,.053,.137,2)
    for(const h of [y-1,y+1])box(silver,x,-.06,h,b-a+.13,.24,.073)
    if(y>7){
      box(dark,x,.47,y,b-a,.11,2.08)
      surface(x,.397,y,b-a,1.95,c=>{
        gradient(c,b-a,1.95,'#355366','#576668')
        for(const t of [.25,.75])lettering(c,'本',(b-a)*t,.99,.48,.61,'#92a97d')
      })
    }else box(lamp,x,1.13,5.91,2.21,.16,.045)
  }
  box(jade,5.1,-.09,6.48,9.02,.19,.186)
  surface(5.1,-.211,6.46,5.12,.57,c=>{
    gradient(c,5.12,.57,'#9e9a89','#a8a598')
    lettering(c,'본죽 & 비빔밥 Café',2.56,.302,.487,4.92,'#314724')
  })
}

export function addBonCorner(world:Group){
  const east=createRowKit(world,bonFrame),front=createRowKit(world,lens90)
  const {g,box,paint,surface,gradient,lettering,grey,slate,wood,dark,ivory,lamp,silver,glass}=east
  g.name='고려대로 90 · 본죽 출입구';front.g.name='고대안경 · 대각선 전면'
  g.position.y=flight.base;front.g.position.y=lens90.base
  const stone=paint('#c7bcb1'),lime=paint('#81a12e'),cream=paint('#ede4d2')
  const y=lens90.base-flight.base,top=dining90-flight.base
  // East kit axes are north, up and east. Use the diagonal boundary for
  // all five slabs so that neither the street nor the stairwell is capped.
  function slab(points:number[][],level:number,m:Material){
    const shape=new Shape()
    points.forEach(([a,b],i)=>i?shape.lineTo(b,a):shape.moveTo(b,a))
    const geometry=new ShapeGeometry(shape)
    geometry.rotateX(-Math.PI/2)
    const material=m.clone();material.side=DoubleSide
    const mesh=new Mesh(geometry,material)
    mesh.position.y=level
    g.add(mesh);east.resources.push(geometry,material)
  }
  const outline=[[0,0],[8.16,0],[8.16,8.8],[0,2.68]]
  const downstairs=[[0,2.12],[8.16,2.12],[8.16,8.8],[0,2.68]]
  slab(downstairs,y,ivory);slab(downstairs,top-.19,cream)
  slab([[0,2.12],[6.11,2.12],[6.11,0],...outline.slice(1)],top,wood)
  slab(outline,top+2.92,ivory);slab(outline,y+11.67,grey)
  box(stone,.062,4.08,5.88,.124,8.16,12.5)
  // Recessed service windows and conduit on the uphill side.
  for(const a of [3.48,6.68]){
    box(slate,-.023,a,2.04,.11,1.15,1.19)
    box(silver,-.09,a,2.04,.045,.053,1.18)
    box(stone,-.092,a,1.42,.23,1.29,.095)
    for(const d of [-.27,.27])box(glass,-.098,a+d,2.04,.023,.47,1.07)
  }
  for(const a of [1.16,1.22,1.28,1.34])box(slate,-.054,a,1.78,.032,.032,3.71)
  box(slate,-.11,1.26,2.5,.23,.53,.17)
  box(silver,-.064,1.56,5.37,.11,.11,10.89)
  box(stone,4.39,8.1,5.88,8.78,.12,12.5)
  box(stone,2.12,4.08,1.82,.134,8.16,3.85)
  box(wood,2.12,3.12,top+.53,.14,6.24,1.06)
  for(const h of [3.55,6.47,9.55])box(silver,.012,4.08,h,.035,8.16,.022)
  for(let a=.86;a<8;a+=1.05)box(silver,.002,a,6,.029,.023,12)
  for(const [l,r,n,f] of cabinets90){
    const b=(n+f)/2,a=(l+r)/2
    box(wood,b,a,y+.42,f-n,r-l,.84)
    box(glass,b,a,y+1.05,f-n,r-l,.42)
    box(silver,b,a,y+1.27,f-n,r-l,.03)
  }
  box(wood,2.19,4.71,y+1.79,.06,6.27,1.39)
  for(let i=0;i<5;i++){
    const h=y+1.13+i*.274
    box(cream,2.32,4.71,h,.23,6.24,.022)
    for(let a=1.93;a<7.62;a+=.294)box(dark,2.36,a,h+.08,.08,.17,.076)
  }
  for(const [a,b] of tables90){
    box(wood,b,a,top+.72,.57,.92,.086)
    box(slate,b,a,top+.36,.11,.15,.72)
    for(const side of [-1,1]){
      box(wood,b+side*.42,a,top+.23,.28,.79,.46)
      box(cream,b,a+side*.25,top+.799,.16,.16,.067)
    }
    box(lamp,b,a,top+2.41,.32,.32,.18)
    box(dark,b,a,top+2.72,.02,.02,.52)
  }
  box(grey,1.11,.365,-.08,2.04,.73,.16)
  box(grey,1.11,-.115,-.09,1.55,.23,.18)
  box(cream,1.11,-.22,.001,1.55,.026,.005)
  for(let i=0;i<flight.count;i++){
    const a=flight.start+(i+.5)*flight.run,h=(i+1)*flight.rise
    box(grey,1.11,a,h-.108,2,flight.run,.216)
    box(cream,1.11,a-.101,h+.003,1.98,.046,.006)
    if(i%4===1)box(silver,.21,a,h+.42,.052,.052,.84)
  }
  const pitch=Math.atan(flight.rise/flight.run)
  east.f.box(silver,.21,top/2+.96,-3.42,6.55,.056,.056,Math.PI/2,pitch)
  for(const [a,b] of [[0,.39],[1.93,2.68]])box(lime,(a+b)/2,0,1.47,b-a,.29,3.18)
  box(lime,1.34,-.06,3.19,2.68,.28,1.22)
  box(glass,1.89,.49,1.28,.036,.92,2.56)
  box(silver,1.9,.95,1.28,.064,.067,2.56)
  surface(1.34,-.21,3.19,2.67,1.21,c=>{
    gradient(c,2.67,1.21,'#83a32d','#587718')
    lettering(c,'본죽 & 비빔밥',1.34,.47,.386,2.58,'white')
    lettering(c,'고려대점',1.73,.92,.184,1.32,'#eae3cb')
  })
  for(const y of [5.36,8.57]){
    box(glass,1.38,.041,y,1.55,.048,2.1)
    for(const u of [.3,2.34])box(stone,u,.07,y,.58,.15,3.04)
    for(const h of [y-1.29,y+1.28])box(stone,1.34,.06,h,2.68,.16,.53)
  }
  box(stone,1.34,.06,11.1,2.68,.16,2.05)
  box(dark,.34,-.6,5.42,.112,1.25,1.87)
  for(const side of [-1,1])surface(.34+side*.072,-.6,5.42,1.24,1.86,c=>{
    gradient(c,1.24,1.86,'#7a2635','#4a2029')
    lettering(c,'본죽',.62,.63,.47,1.15,'white')
    lettering(c,'비빔밥',.62,1.14,.33,1.15,'white')
    c.fillStyle='#7c9f31';c.fillRect(0,1.49,1.24,.37)
    lettering(c,'2F',.62,1.68,.24,1.08,'white')
  }).rotation.y=side*Math.PI/2
  facade(front)
  const kits=[east,front]
  for(const k of kits)k.f.attach(k.g)
  return {dispose(){for(const k of kits){world.remove(k.g);for(const r of k.resources)r.dispose()}}}
}
