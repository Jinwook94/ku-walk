import type {ScienceContext} from './ku-sci-types'
import {bridgePoint,bridgeY,deck,planter} from './ku-sci-a-layout'
import {frame,panel,pigment} from './ku-sci-a-shapes'

export function drawBridge({geo,tile,pave}:ScienceContext){
  const batch=tile(-751,482),c=Math.cos(.534),s=Math.sin(.534)
  const {at,box}=frame(batch,-751,482,-c,s)
  const terrain=(x:number,z:number)=>geo.meshHeight(x,z)
  const top=(u:number,v:number,lift=0)=>at(u,-v,bridgeY(u,v,terrain)+lift)
  for(let u=-24;u<25;u++){
    // The crossfall varies in v only. The longitudinal surface and rails
    // are linear between the two spring lines and their respective landings.
    const end=u===-24?-7:u===-7?7:u===7?25:undefined
    const next=u===-7?7:u< -7&&(u+24)%3===0?Math.min(u+3,-7):u>=7&&(u-7)%3===0?u+3:undefined
    if(next!==undefined)for(const [l,r] of [[-6,-3],[-3,3],[3,6]]){
      panel(batch,l===-3?'#bcbab5':'#b19885',top(u,l),top(next,l),top(next,r),top(u,r))
    }
    for(const v of [-5.91,5.91]){
      const base=bridgeY(u,v,terrain)
      panel(batch,'#566268',at(u-.03,-v,base),at(u+.03,-v,base),at(u+.03,-v,base+1.15),at(u-.03,-v,base+1.15))
      panel(batch,'#556164',at(u,-v-.03,base),at(u,-v+.03,base),at(u,-v+.03,base+1.15),at(u,-v-.03,base+1.15))
      if(end===undefined)continue
      for(const lift of [.29,.64,1.11])panel(batch,'#798588',top(u,v,lift),top(end,v,lift),top(end,v,lift+.052),top(u,v,lift+.052))
      if(u< -7||u>=7)panel(batch,'#aca99f',at(u,-v,31),at(end,-v,31),top(end,v),top(u,v))
    }
  }
  // Twin lanterns share the south parapet line and its collision envelope.
  for(const u of [-10,1]){
    const y=bridgeY(u,5.91,terrain)
    box('#405654',u,-5.91,y,.13,.13,3.72)
    box('#395050',u,-5.91,y+3.65,.75,.075,.08)
    for(const side of [-1,1]){
      const a=u+.34*side
      box('#334343',a,-5.91,y+3.72,.09,.09,.19)
      box('#dcd7b8',a,-5.91,y+3.91,.21,.21,.31)
      box('#324547',a,-5.91,y+4.22,.31,.31,.082)
      for(const edge of [-.102,.102])box('#364745',a+edge,-6.018,y+3.91,.03,.03,.31)
    }
  }
  box('#b7b3aa',0,0,deck-.47,14,12,.455)
  for(const sign of [-1,1]){
    box('#aaa69b',sign*6.46,0,32,1.12,12,deck-32-.48)
    box('#c7c2b7',0,sign*5.94,deck-.86,14,.31,.85)
    const wall=frame(batch,...bridgePoint(sign*5.88,0),s,c)
    for(let k=0;k<6;k++)wall.face('#716e67',0,0,deck-1.22-k*.7,12,.064)
    if(sign===1)for(let i=-5;i<=5;i+=2.5)box('#aca99e',i,0,deck-.83,.33,11.8,.34)
    for(const h of [.22,.45,.7])box('#8c8984',0,sign*6.104,deck-h,14,.025,.027)
  }
  for(let j=-4;j<=4;j+=2)box('#989991',0,j,deck-.855,11.8,.34,.38)
  for(let v=-20;v<14;v+=8){
    const end=Math.min(v+8,14)
    const ribbon=(a:number,b:number,h:number,color:string,kind:number)=>
      pave(batch,[bridgePoint(a,v),bridgePoint(a,end),bridgePoint(b,end),bridgePoint(b,v)],h,pigment(color),kind)
    ribbon(-3.7,3.7,.141,'#686667',4)
    for(const side of [-1,1]){
      ribbon(3.7*side,5.91*side,.213,'#a98881',8)
      ribbon(3.62*side,3.78*side,.232,'#ccc7bd',6)
      ribbon(3.29*side,3.38*side,.163,'#e0e1da',6)
    }
  }
  // The raised bed curls around the northeast abutment, leaving the
  // lower sidewalk and the northern edge of the turn clear.
  const bed=(u:number,v:number,lift:number)=>at(u,-v,terrain(...bridgePoint(u,v))+lift)
  for(let i=0;i<planter.length;i++){
    const [u,v]=planter[i],[U,V]=planter[(i+1)%planter.length]
    const h=i<2?.76:1.12,H=(i+1)%planter.length<2?.76:1.12
    panel(batch,'#bdb6ac',bed(u,v,-.24),bed(U,V,-.24),bed(U,V,H),bed(u,v,h))
    batch.tri(bed(u,v,h),bed(U,V,H),bed(-8,9,1.18),pigment('#655c40'),[0,1,0],6)
  }
  for(let i=0;i<7;i++){
    const u=-7.28-(i%2)*1.57-(i>4?.57:0),v=7.04+i*.73
    const y=terrain(...bridgePoint(u,v))+1
    const shrub=frame(batch,...bridgePoint(u,v),Math.cos(i),Math.sin(i))
    const height=y+.75+.31*Math.sin(i*4)
    const edge=(j:number,upper:boolean)=>{
      const angle=j*Math.PI/3,radius=upper?.78:1.04
      return shrub.at(Math.cos(angle)*radius,Math.sin(angle)*radius,upper?height+.13*Math.cos(2*angle+i):y-.4)
    }
    for(let j=0;j<6;j++){
      const tint=['#536337','#445435','#69733e'][(i+Math.floor(j/3))%3]
      panel(batch,tint,edge(j,false),edge(j+1,false),edge(j+1,true),edge(j,true))
      batch.tri(edge(j+1,true),edge(j,true),shrub.at(.06,.1,height+.19),pigment(tint),[0,1,0],81,1)
    }
  }
  // The two leaning trunks grow inside the solid planter. Alternate the
  // heights and aspect of the needle clusters to break up the sky line.
  for(const [u,v,lean,height] of [[-8,7.5,.69,5.4],[-9.2,8.6,-.18,4.48]]){
    const y=terrain(...bridgePoint(u,v))+1
    const branch=frame(batch,...bridgePoint(u,v),-c,s)
    const p=(t:number,x=0,z=0)=>branch.at(t*lean+x,z-t*.2,y+t*height)
    for(const [a,b] of [[.12,0],[0,.12]]){
      panel(batch,'#5b4537',p(0,-a,-b),p(0,a,b),p(1,a*.2,b*.2),p(1,-a*.2,-b*.2))
    }
    for(let j=0;j<14;j++){
      const t=.32+j*.046,angle=j*2.4+u,r=(1.3-t)*1.5
      const x=r*Math.cos(angle),z=r*Math.sin(angle)
      panel(batch,'#604835',p(t-.12,-.039),p(t-.12,.039),p(t,x+.02,z),p(t,x-.02,z))
      const tip=p(t+.091,x,z)
      for(let i=0;i<5;i++){
        const edge=(k:number)=>p(t-.023,x+.65*Math.cos(k*2*Math.PI/5+angle),z+.51*Math.sin(k*2*Math.PI/5+angle))
        batch.tri(edge(i),tip,edge(i+1),pigment(['#536637','#40552d','#68773e'][(i+j)%3]),[0,1,0],81,1.41)
      }
    }
  }
  // Recessed shutter bays, fixtures and the narrow raised walk beside the lane.
  for(const v of [-4,0,4]){
    box('#343839',5.838,-v,34.35,.1,3.45,3.77)
    const shutter=frame(batch,...bridgePoint(5.77,v),s,c)
    for(let i=0;i<7;i++)shutter.face('#4a4b46',0,0,35+i*.4,3.43,.028)
    for(const u of [-3.75,1.25])box('#ded7b1',u,-v-.82,deck-.72,.28,.29,.23)
  }
}
