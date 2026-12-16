import type {RowKit} from './ku-anam138'
import type {LaneBuilding} from './gaeunsa-lanes-layout'

// W4 follows the long masonry side. The entrance faces the short return
// at u=w. The shadowed drive and lobby terminate inside the collision ring.
export function drawCareHome(k:RowKit,b:LaneBuilding){
  const {box,paint,surface,lettering,wood,slate,dark,grey,ivory,silver,gold,red,lamp}=k
  const {w,d,y}=b
  const brick=paint('#686461'),timber=paint('#653b26'),pane=paint('#24302f')
  box(brick,(w-2)/2,d/2,y-.9,w-2,d,8.4)
  box(brick,w/2,d/2,y+4.02,w,d,1.6)
  box(timber,w/2,d/2,y+5.84,w-.92,d-.92,2.06)
  box(brick,w/2,d/2,y+8.22,w-1,d-1,2.84)
  box(timber,w/2,d/2,y+10.46,w-4,d-4,1.72)
  for(const h of [6.68,11.3]){
    const inset=h>10?1.5:0
    for(let i=0;i<4;i++){
      const step=i*.32
      box(i===0?wood:slate,w/2,d/2,y+h+i*.21,w+1.4-2*(inset+step),d+1.4-2*(inset+step),.24)
    }
    for(const s of [-1,1]){
      const u=w/2+s*(w/2-inset),v=d/2+s*(d/2-inset)
      box(dark,u,v,y+h+.35,1.66,1.66,.19)
      box(dark,u,d-v,y+h+.35,1.66,1.66,.19)
      for(let i=.1;i<w-2*inset;i+=.38)box(dark,i+inset,v+s*.66,y+h+.13,.19,.27,.17)
      for(let i=.1;i<d-2*inset;i+=.38)box(dark,u+s*.66,i+inset,y+h+.13,.27,.19,.17)
    }
  }
  for(let i=0;i<13;i++){
    const u=i*3+1.5
    box(pane,u,-.05,y+1.59,1.06,.13,2.28)
    for(const a of [-.29,0,.29])box(grey,u+a,-.15,y+1.59,.04,.08,2.28)
    for(const a of [-.6,.2,.69])box(grey,u,-.15,y+1.59,1.06,.08,.05)
    if(i>0){
      box(ivory,u-1.5,-.06,y+1.55,1.28,.13,1.94)
      box(wood,u-1.5,-.14,y+1.55,1.08,.06,1.78)
      for(const a of [-1,1])box(ivory,u-1.5,-.18,y+1.55,.095,.05,1.36,a*.54)
    }
    for(const [v,h] of [[.45,5.78],[1.98,10.39]]){
      box(pane,u,v,y+h,1.89,.12,1.33)
      box(wood,u,v-.11,y+h,.14,.18,1.46)
    }
  }
  for(const h of [3.18,4.87,9.66])box(silver,w/2,-.08,y+h,w,.22,.14)
  for(let i=0;i<7;i++){
    const v=i*3+1.5
    box(pane,w-.43,v,y+5.7,.15,2.52,1.34)
    box(wood,w-.26,v,y+5.7,.33,.13,1.42)
    box(wood,w-.26,v-1.36,y+5.7,.33,.29,1.72)
    if(i>0&&i<6)box(pane,w-1.98,v,y+10.42,.12,1.92,1.32)
  }
  box(brick,w-1,1,y+1.22,2,2,4)
  box(dark,w-2,5,y+.98,.15,6,4.4)
  for(const v of [8,13,20.6])box(ivory,w-1,v,y+1.25,2,.48,4)
  for(let i=0;i<9;i++){
    const v=8.8+i*1.34,u=i<4?w-1.87:w-.25
    box(pane,u,v,y+1.33,.17,1.32,3.46)
    box(slate,u+.12,v-.6,y+1.33,.1,.08,3.46)
    box(silver,u+.12,v,y+2.41,.1,1.34,.06)
  }
  box(lamp,w-1,10.55,y+3.1,.22,2.71,.07)
  box(gold,w-.24,2.39,y+.53,.45,.44,1.28)
  box(ivory,w-.24,5,y+.95,.09,5.11,.12)
  for(let i=0;i<7;i++)box(red,w-.18,2.83+i*.72,y+.95,.04,.28,.12)
  for(const v of [7.7,14,14.65]){
    box(dark,w-.24,v,y+.05,.42,.42,.1)
    box(red,w-.24,v,y+.46,.23,.23,.8)
    box(ivory,w-.24,v,y+.68,.25,.25,.09)
  }
  for(let i=0;i<3;i++){
    surface(w+.04,3.5+i*7,y+4.03,7,1.54,c=>{
      c.fillStyle='#ebdcc4';c.fillRect(0,0,7,1.54)
      c.strokeStyle='#944d36';c.lineWidth=.04
      c.strokeRect(.05,.05,6.9,1.44)
      for(let j=0;j<34;j++)for(const h of [.16,1.36])c.strokeRect(.15+j*.2,h,.12,.07)
      for(let j=0;j<5;j++){
        const x=.73+j*1.34
        c.beginPath();c.moveTo(x,1.27);c.lineTo(x,.93);c.stroke()
        for(let p=0;p<5;p++){
          const a=p*2*Math.PI/5
          c.beginPath();c.arc(x+.123*Math.sin(a),.88+.123*Math.cos(a),.081,0,2*Math.PI);c.stroke()
        }
      }
      if(i===1)lettering(c,'승가원행복마을',4.84,.49,.41,3.49,'#32221c')
    },1,1,112).rotation.y=Math.PI/2
  }
}
