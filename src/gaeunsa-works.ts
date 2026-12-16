import type {RowKit} from './ku-anam138'
import {creamArm,creamRear,bollards,screenDepth,worksEnd} from './gaeunsa-works-layout'

export function drawGaeunsaWorks(k:RowKit){
  const {box,round,paint,dark,red,silver,gold,surface,random}=k
  const zinc=paint('#bdbbc0'),tarp=paint('#ccc7b9'),brick=paint('#884941'),blue=paint('#3e5774')
  // The arm sits inside the parking entrance, clear of the CREAM stairs.
  box(dark,creamArm.u-1.48,creamArm.d,30.51,.29,.26,1.02)
  box(red,creamArm.u-1.48,creamArm.d,31.01,.31,.27,.14)
  box(k.ivory,creamArm.u,creamArm.d,30.97,creamArm.span,.097,.095)
  for(let i=0;i<5;i++)box(red,creamArm.u-1.09+i*.57,creamArm.d,30.97,.19,.103,.099)
  const {u,d,span}=creamRear
  box(k.slate,u,d+1.41,33.17,span,2.82,6.43)
  box(dark,u,d-.04,31.28,span-.44,.12,2.53)
  for(const side of [-1,1])box(k.grey,u+.76*side,d-.12,31.19,1.48,.08,2.36)
  for(let i=0;i<8;i++)box(silver,u,d-.1,34.49+i*.102,1.05,.14,.059)
  // A corrugated sheet and then a shorter fabric screen along the western footway.
  box(zinc,15,0,32.12,30,.173,4.56)
  for(let i=0;i<3;i++)surface(5+i*10,-.092,32.12,10,4.56,c=>{
    const shade=c.createLinearGradient(0,0,0,4.56)
    shade.addColorStop(0,'#c9c8c8');shade.addColorStop(.81,'#b7b6b5');shade.addColorStop(1,'#999692')
    c.fillStyle=shade;c.fillRect(0,0,10,4.56)
    for(let j=0;j<160;j++){
      const x=j/16
      c.fillStyle='rgba(42,41,49,'+(.04+random()*.083)+')';c.fillRect(x,0,.017,4.56)
      c.fillStyle='#ffffff29';c.fillRect(x+.018,0,.012,4.56)
      if(j%16===0){
        c.fillStyle='#49485255';c.fillRect(x,0,.012,4.56)
        for(const y of [.24,2.19,4.24])c.fillRect(x+.032,y,.019,.021)
      }
    }
    for(let j=0;j<1900;j++){
      c.fillStyle='#3f382916';c.fillRect(random()*10,4.56-random()**4*3.96,.009,.015+random()*.034)
    }
  },1,1,122)
  box(zinc,.06,7.99,32.11,.122,16,4.55)
  box(brick,.024,8,30.72,.128,16,1.48)
  box(zinc,worksEnd/2,16,32.12,worksEnd,.13,4.56)
  box(tarp,worksEnd,8,31.32,.13,16,3.28)
  box(tarp,41.95,screenDepth/2,31.32,.13,screenDepth,3.28)
  box(tarp,36,0,31.32,12,.119,3.28)
  box(blue,36,-.064,30.316,12,.031,.541)
  for(let i=0;i<=6;i++){
    box(silver,30+i*2,-.104,31.36,.043,.043,3.32)
    if(i<6)box(silver,31+i*2,-.101,31.59,3.06,.036,.033,i%2?.86:-.86)
  }
  box(red,26.93,-.108,31.36,.69,.032,.432)
  for(const t of bollards){
    const base=30.13-Math.max(0,t-19)*.014
    round(dark,t,-1.88,base+.383,.069,.766)
    round(silver,t,-1.88,base+.399,.065,.753)
    round(gold,t,-1.88,base+.761,.074,.065)
  }
  round(dark,2.82,-1.89,34.12,.108,8.29)
  round(red,3.68,-1.83,30.439,.093,.642)
  for(const h of [30.174,30.545,30.721])round(red,3.68,-1.83,h,.121,.045)
  box(red,3.68,-1.83,30.561,.357,.104,.108)
  round(gold,3.68,-1.83,30.79,.042,.08)
}
