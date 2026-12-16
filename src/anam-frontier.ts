import {Color} from 'three'
import {Wall} from './gwanak-facades'
import type {Geography} from './geo'
import type {GeometryBatch,Vertex,Normal} from './meshes'
import {anamSign} from './anam-signs'
import {canopyPosts,pillars,portico,stops} from './anam-frontier-layout'

export const frontierStone=new Color('#d1ccca')
const joint=new Color('#989799'),metal=new Color('#595653'),trim=new Color('#dddede')
const blue=new Color('#6188a3'),shadow=new Color('#313a42'),copper=new Color('#875346')
const panes=['#607585','#70838d','#8b9ca4','#aec0ca','#7a8e9e'].map(s=>new Color(s))

export function dormWall(w:Wall,old:boolean,x:number,end:number,base:number,offset:number){
  const {width,height,normal}=w
  const {west,east,ceiling}=portico
  const soffit=ceiling-base
  const u=(px:number)=>width*(px-x)/(end-x)
  const a=old || Math.abs(end-x)<1 ? 0 : Math.max(0,Math.min(u(west),u(east)))
  const b=old || Math.abs(end-x)<1 ? 0 : Math.min(width,Math.max(u(west),u(east)))
  // Clip both long elevations to the same passage, including the split south edge.
  const opening=b>a
  w.surface(0,width,opening?soffit:-14,height,frontierStone,0,21,.58)
  if(opening){
    w.surface(0,a,-14,soffit,frontierStone,0,21,.58)
    w.surface(b,width,-14,soffit,frontierStone,0,21,.58)
  }
  w.panel(-.04,width+.04,height-.18,height+.08,metal,.29)
  w.panel(0,width,height-.33,height-.17,trim,.19)
  const entrance=old && normal[2]>.95
  const door=entrance?u(-572):-10
  const count=Math.max(1,Math.round(width/(old?2.68:3.82)))
  const step=width/count
  const floors=old?5:7
  const ground=old?-.48:soffit-3.36
  const rise=(height-.39-ground)/floors
  for(let i=0;i<count;i++){
    const center=step*(i+.5),l=center-step*(old?.31:.382),r=2*center-l
    const cut=opening && i*step<b && (i+1)*step>a
    const bottom=cut?soffit:ground
    const stair=!old && ((normal[2]<-.99 && i===count-2) || (normal[0]>.99 && i===1))
    if(i>0)w.surface(i*step-.011,i*step+.011,bottom,height,joint,.009,6)
    if(stair){
      w.surface(l,r,bottom,height-.36,blue,.06,6)
      for(const t of [l,center,r])w.panel(t-.047,t+.047,bottom,height-.36,trim,.135)
    }
    for(let j=cut?1:0;j<floors;j++){
      const y=ground+j*rise,top=y+rise-.39,sill=y+(old?.66:.87)
      if(stair){
        for(const v of [y+.04,y+.64,top])w.panel(l,r,v,v+.06,trim,.122)
        continue
      }
      if(!j && Math.abs(center-door)<3.35)continue
      w.surface(i*step,(i+1)*step,y+.18,y+.2,joint,.011,6)
      w.surface(l-.08,r+.08,sill-.08,top+.09,shadow,.034,6)
      const split=l+(r-l)*.235
      const tint=panes[(i*13+j*7+i*j)%panes.length]
      w.surface(l,r,sill,top,tint,.056,6)
      w.surface(l,r,top-.27,top,blue,.062,6)
      for(const t of [l,split,r])w.surface(t-.027,t+.027,sill,top,metal,.081,6)
      w.surface(l,r,top-.32,top-.27,metal,.087,6)
      w.panel(l-.11,r+.11,sill-.15,sill-.069,joint,.154)
      if(!old && (i*11+j*3)%7===2){
        const leaf=w.segment([l,.09],[split-.08,.49])
        leaf.surface(0,leaf.width,sill,top-.32,panes[1],0,6)
        for(const t of [0,leaf.width])leaf.panel(t-.023,t+.023,sill,top-.32,metal,.055)
        for(const v of [sill,top-.38])leaf.panel(0,leaf.width,v,v+.06,metal,.055)
      }
    }
  }
  if(entrance){
    w.panel(0,width,2.74,2.97,copper,.12)
    w.panel(door-3.47,door+3.47,2.36,2.96,copper,1.08)
    w.surface(door-3.3,door+3.3,-1,2.36,shadow,.12,6)
    for(let i=-3;i<3;i++){
      const t=door+i*1.1
      w.surface(t+.036,t+1.064,-.64,2.31,panes[2],.15,6)
      w.panel(t,t+.04,-.65,2.31,trim,.19)
      w.surface(t,t+1.1,.46,.55,trim,.195,6)
    }
    for(const s of [-1,1])w.panel(door+s*.14-.025,door+s*.14+.025,.19,1.21,metal,.26)
    w.signFace(anamSign('dormOne',offset),1.23,.56,door+4.25,.83,.21)
  }
}

type Box=(batch:GeometryBatch,x:number,y:number,z:number,w:number,h:number,d:number,tint:Color)=>void
type Pave=(batch:GeometryBatch,geo:Geography,points:[number,number][],lift:number,tint:Color,kind:number)=>void
export function frontierCourt(batch:GeometryBatch,geo:Geography,box:Box,pave:Pave){
  const {west,east,ceiling:y}=portico
  function slab(l:number,r:number,a:number,b:number,lift:number,color:Color){
    pave(batch,geo,[[l,a],[r,a],[r,b],[l,b]],lift,color,8)
  }
  slab(west,east,-138.7,-121.47,.134,new Color('#b1aca6'))
  slab(-576.35,-567.65,-151,-138.7,.193,new Color('#c8bdb4'))
  slab(-616,-589.7,-164.42,-161.81,.186,new Color('#a39e9a'))
  slab(-618,-594.24,-161.81,-157.55,.185,new Color('#646369'))
  for(const z of [-161.78,-157.72])slab(-618,-594.24,z,z+.13,.197,joint)
  slab(-594.24,-589.7,-161.81,-148.8,.185,new Color('#a9a6a3'))
  slab(-594.24,-592,-148.8,-144.64,.185,new Color('#a9a6a3'))
  slab(-592,-525,-148.8,-144.64,.184,new Color('#aaa5a4'))
  for(const z of [-148.77,-144.83])slab(-592,-525,z,z+.18,.191,joint)
  for(let x=-582;x<east;x++)slab(x,x+.017,-138.66,-121.5,.141,joint)
  for(let z=-138;z<=-122;z++)slab(west,east,z,z+.016,.141,joint)
  for(const x of [-575.87,-568.25])slab(x,x+.15,-150.98,-138.7,.201,joint)
  for(const x of [-582.6,-577.5,-572.5,-567.5,-562.5]){
    slab(x,x+1,-135,-134,.145,joint)
    slab(x+.09,x+.91,-134.91,-134.09,.15,frontierStone)
  }
  const south=(x:number)=>x< -577.9?-121.7-(x+577.9)*1.2/36.8:-121.7-(x+577.9)*1.1/53.3
  const north=(x:number)=>-136.3-(x+596.1)*2.4/76.2
  const point=(x:number,z:number):Vertex=>[x,y,z]
  for(const x of [west,east]){
    const wall=new Wall(batch,point(x,north(x)),point(x,south(x)),[x===west?1:-1,0,0],0)
    wall.surface(0,wall.width,-12,0,frontierStone,0,21,.58)
    for(let u=1;u<wall.width;u++)wall.surface(u,u+.016,-10,0,joint,.008,6)
  }
  const bright=new Color('#fff5d0'),gold=new Color('#d2a245')
  for(let x=west;x<east;x++){
    const far=north(x),near=south(x)
    batch.quad(point(x,far),point(x+1,north(x+1)),point(x+1,south(x+1)),point(x,near),trim,[0,-1,0],6)
    box(batch,x,y-.022,(far+near)/2,.018,.024,near-far,joint)
    for(let z=-136;z<=-123;z++){
      box(batch,x+.5,y-.024,z,1,.026,.019,joint)
      if(x%4===0 && z%4===0)box(batch,x+.5,y-.049,z+.5,.42,.05,.42,bright)
    }
  }
  // Skylight between the two solid bands. Keep the opening clear to the sky.
  for(const x of [-575.3,-568.7]){
    box(batch,x,y-.31,-144,2.13,.36,14,metal)
    batch.quad([x-1.06,y-.31,-151],[x+1.06,y-.31,-151],[x+1.06,y-.31,-137],[x-1.06,y-.31,-137],joint,[0,-1,0],6)
    box(batch,x,y+.05,-144,.14,.13,14,trim)
  }
  for(let z=-150;z<=-138;z+=2)box(batch,-572,y-.13,z,4.56,.2,.091,metal)
  function drum(x:number,z:number,r:number,lo:number,hi:number,c:Color){
    const n=16
    const normal=(i:number):Normal=>[Math.cos(i*2*Math.PI/n),0,Math.sin(i*2*Math.PI/n)]
    const at=(i:number,h:number):Vertex=>[x+r*normal(i)[0],h,z+r*normal(i)[2]]
    for(let i=0;i<n;i++){
      const a=normal(i),b=normal(i+1)
      batch.quad(at(i,lo),at(i+1,lo),at(i+1,hi),at(i,hi),c,[a,b,b,a],6)
      batch.tri(at(i,hi),at(i+1,hi),[x,hi,z],c,[0,1,0],6)
    }
  }
  for(const {x,z,r} of [...pillars,...canopyPosts]){
    const foot=geo.meshHeight(x,z)
    drum(x,z,r-.04,foot-.32,y,frontierStone)
    drum(x,z,r,foot-.28,foot+.27,joint)
    for(let v=y-.86;v>foot+.28;v-=.84)drum(x,z,r-.035,v,v+.018,joint)
  }
  for(const {x,z,r} of stops){
    const foot=geo.meshHeight(x,z)
    drum(x,z,r,foot-.08,foot+.57,joint)
    drum(x,z,r+.004,foot+.36,foot+.43,gold)
  }
}
