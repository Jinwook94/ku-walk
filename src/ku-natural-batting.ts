import type {RowKit} from './ku-anam138'

// September 2026, looking south beside 삼성통닭. The rear depth is estimated.
// Share the lot boundary's local frame so that the shop streamer owns the nets.
export function battingCage(k:RowKit,base:number){
  const steel=k.paint('#157457'),canvas=k.paint('#258f81'),net=k.paint('#19624f',.76)
  const vinyl=k.paint('#c1d4d6',.25),crease=k.paint('#e3ece8',.33),body=k.paint('#11141b')
  const box=(m:Parameters<RowKit['box']>[0],u:number,d:number,h:number,w:number,l:number,t:number)=>
    k.box(m,23.68-u,-2.35-d,base+h,w,l,t)
  const front=(u:number,d:number,h:number,w:number,t:number,draw:Parameters<RowKit['surface']>[5])=>{
    const panel=k.surface(23.68-u,-2.35-d,base+h,w,t,draw,.995)
    panel.rotation.y=Math.PI
  }
  box(k.slate,5,6,2.4,6,12,.25)
  box(k.slate,1,7.59,2.4,2,8.82,.25)
  box(k.green,5,6,2.54,6,12,.05)
  box(k.green,1,7.59,2.54,2,8.82,.05)
  box(k.wall,4,11.92,1.1,8,.16,2.6)
  for(const u of [.07,2.14,5.02,7.93]){
    for(const d of [.12,4,8,11.88])box(steel,u,d,3.54,.1,.1,7.2)
    box(steel,u,6,7.08,.07,12,.08)
    for(const h of [3.53,5.14,7])box(steel,u,6,h,.046,12,.05)
    for(let d=.2;d<12;d+=.23)box(net,u,d,4.8,.016,.016,4.5)
    for(let h=2.7;h<7;h+=.24)box(net,u,6,h,.014,12,.014)
  }
  for(let u=.2;u<8;u+=.23)box(net,u,6,7,.015,12,.015)
  for(let d=.2;d<12;d+=.24)box(net,4,d,7,8,.015,.015)
  for(const d of [.15,11.88]){
    for(let u=d<1?2.1:.23;u<8;u+=.23)box(net,u,d,4.83,.014,.014,4.5)
    for(let h=2.7;h<7;h+=.23)box(net,d<1?5:4,d,h,d<1?6:8,.014,.014)
  }
  // A stair opening through the front bay and the rail that wraps the landing.
  for(const u of [.2,1.8]){
    for(const h of [.17,1.25])k.f.box(steel,23.68-u,base+h+1.104,3.93,3.85,.077,.076,-Math.PI/2,.654)
  }
  for(let j=0;j<13;j++){
    const d=.14+j*.24,h=.29+j*.184
    box(steel,1,d,h,1.64,.26,.084)
    box(k.silver,1,d-.125,h+.033,1.6,.03,.018)
    for(const u of [.2,1.8]){
      if(j%2===0)box(steel,u,d,h+.45,.04,.04,.96)
    }
  }
  for(let u=1.9;u<8;u+=.26)box(steel,u,.02,3.04,.036,.036,1)
  box(steel,4.9,.02,3.55,6.2,.06,.07)
  for(let i=0;i<24;i++){
    const u=2.125+i*.25,d=-.16+.034*Math.sin(i*1.7)
    box(vinyl,u,d,3.64,.25,.015,2.45)
    box(crease,u,d-.018,3.65,i%6?.016:.04,.02,2.46)
  }
  for(const h of [2.45,3.59,4.78])box(k.silver,5,-.22,h,6,.04,.046)
  for(let j=0;j<32;j++)box(canvas,.125+j*.25,-.08,4.94-.08*Math.sin(j*Math.PI/8)**2,.254,.56,.45)
  box(canvas,.14,.78,3.65,.12,1.76,2.49)
  front(7.47,-.34,4.28,.84,.84,c=>{
    for(const [r,color] of [[.42,'#29398b'],[.36,'#fff6df'],[.31,'#b33339']] as const){
      c.fillStyle=color;c.beginPath();c.arc(.42,.42,r,0,Math.PI*2);c.fill()
    }
    k.lettering(c,'야구장',.42,.42,.18,.55,'#fff7ea')
  })
  box(k.wall,7.55,.18,1.19,.94,.72,2.44)
  box(k.ivory,7.55,.16,2.76,.93,.51,.65)
  front(7.55,-.11,2.76,.89,.6,c=>{
    c.fillStyle='#6e777c';c.beginPath();c.arc(.3,.3,.26,0,Math.PI*2);c.fill()
    c.fillStyle='#cfd3cc'
    for(let j=0;j<16;j++)c.fillRect(.04,.053+j*.032,.52,.012)
    k.lettering(c,'LG',.74,.14,.115,.21,'#a62d44')
  })
  // Recessed parking under the deck.
  box(body,5.97,2.58,.83,1.9,4.54,.82)
  box(k.dark,5.97,2.78,1.42,1.76,2.79,.62)
  box(k.slate,5.97,1.39,1.45,1.65,.035,.44)
  for(const u of [5.18,6.76]){
    for(const d of [1,4.1])box(k.dark,u,d,.52,.38,.62,.7)
    box(k.silver,u,.28,.91,.31,.06,.11)
  }
  for(let j=0;j<24;j++)box(k.grey,5.41+j*.049,.28,.75,.016,.04,.3)
}

// The yellow van parked lengthwise against the east corner in September 2026.
export function snackVan(k:RowKit,base:number){
  const yellow=k.paint('#efe16a'),trim=k.paint('#b4a437'),window=k.paint('#2c373b')
  const box=(m:Parameters<RowKit['box']>[0],u:number,d:number,h:number,w:number,l:number,t:number)=>
    k.box(m,-11.83-d,3.6-u,base+h,l,w,t)
  box(k.dark,2.17,1,.62,4.22,1.78,.32)
  box(yellow,2.17,1,.99,4.32,1.92,.65)
  box(yellow,2.86,1,1.83,2.95,1.95,1.8)
  box(window,.77,1,1.72,1.23,1.82,.85)
  box(yellow,.8,1,2.2,1.44,1.96,.2)
  for(const u of [.15,1.26])box(yellow,u,1,1.71,.09,1.94,.9)
  for(let i=0;i<7;i++)box(yellow,.17+i*.19,1,2.32+i*.056,.25,1.96,.19)
  for(const d of [.04,1.96]){
    box(k.silver,.02,d,1,.09,.12,.22)
    box(k.dark,.91,d,1.16,.24,.08,.05)
    box(trim,2.9,d,2.31,2.88,.09,.07)
    for(const u of [.78,3.61]){
      for(const [r,m] of [[.36,k.dark],[.2,k.silver],[.08,k.slate]] as const){
        const depth=d+(d<1?-1:1)*(.06-r*.1)
        for(let i=0;i<8;i++)k.f.box(m,-11.83-depth,base+.55,u-3.6,r*1.96,r*.39,.14,Math.PI/2,i*Math.PI/8)
      }
    }
  }
  for(const u of [1.36,1.61,3.97,4.24])box(trim,u,.009,1.58,.022,.04,1.78)
  box(trim,2.85,.008,.84,2.9,.042,.046)
  for(let j=0;j<8;j++)box(k.ivory,2.04+j*.21,-.07,1.56,.13,.13,.21)
  box(window,2.77,0,1.85,1.95,.08,.81)
  for(const u of [1.8,2.29,3.24,3.73])box(trim,u,-.06,1.85,.036,.06,.81)
  box(k.silver,2.77,-.12,1.44,2.04,.34,.055)
  box(yellow,2.77,-.23,2.31,2.17,.54,.06)
  const sign=k.surface(-11.82,.77,base+2.53,2.78,.36,c=>{
    c.fillStyle='#ecdd6e';c.fillRect(0,0,2.78,.36)
    k.lettering(c,'Friend Shop',1.39,.18,.29,2.38,'#352f2c',true)
  })
  sign.rotation.y=Math.PI/2
}
