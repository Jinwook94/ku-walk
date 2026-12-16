import type {ScienceContext} from './ku-sci-types'
import {armPost,armZ,boothX,boothZ,center,islandOffset} from './ku-sci-a-layout'
import {frame,panel,pigment} from './ku-sci-a-shapes'

export function checkpoint({tile,geo}:ScienceContext){
  const batch=tile(boothX,boothZ)
  const k=frame(batch,boothX,boothZ,.99494,-.10049)
  const top=geo.meshHeight(boothX,boothZ)+.44
  const charcoal='#343837'
  k.box('#636461',0,0,top-.81,1.45,5.8,.81)
  k.box('#454646',0,.65,top,1.25,3.48,1)
  k.box('#3c616e',0,.65,top+1,1.25,3.48,1.4)
  for(const u of [-.64,.64])for(const v of [-1.1,.65,2.4])k.box(charcoal,u,v,top,.088,.085,3.18)
  k.box('#354447',0,.65,top+2.4,1.41,3.62,.19)
  // Blue barrel canopy and the transverse ribs visible from both approaches.
  for(let i=-2;i<2;i++){
    const y=(u:number)=>top+3.35-.092*u*u
    panel(batch,'#5995a5',k.at(i,-2.65,y(i)),k.at(i+1,-2.65,y(i+1)),
      k.at(i+1,2.98,y(i+1)),k.at(i,2.98,y(i)))
    for(const v of [-2.65,-1.1,.65,2.4,2.98])k.stroke(charcoal,v,i,y(i)-.046,i+1,y(i+1)-.046,.093)
  }
  for(const u of [-2,2])k.box(charcoal,u,.165,top+2.86,.094,5.64,.14)
  for(const v of [-2.58,2.74]){
    k.box('#792335',0,v,top,1.28,.15,1.25)
    for(const side of [-1,1])for(let i=0;i<4;i++)k.face(i?'#b9af98':'#f4efe0',0,v+side*.081,top+1.03-i*.15,i?.76:1,.042)
  }
  // The dark windows, vertical reader and shield face the uphill approach.
  for(const sign of [-1,1]){
    const v=sign*1.79+.65
    k.face('#25383d',0,v,top+1,.98,1.29,22)
    k.face('#c6c3b5',0,v+sign*.02,top+1,.054,1.29)
  }
  k.box('#3a403f',0,-1.72,top,.25,.25,3.18)
  k.face('#8c2335',0,-1.87,top+2,.94,1.07)
  k.face('#e7dfcd',0,-1.9,top+2.16,.72,.5)
  batch.tri(k.at(-.36,-1.9,top+2.16),k.at(.36,-1.9,top+2.16),k.at(0,-1.9,top+1.93),pigment('#e7dfcd'),[-.1,0,-.995],6)
  for(let j=0;j<5;j++)k.face('#e7dfcd',j*.144-.288,-1.9,top+2.79,.095,.124)
  // A06 faces a closed vehicle arm. Keep the walkway behind the pedestal open.
  const arm=frame(batch,armPost,armZ)
  const h=geo.meshHeight(armPost,armZ)
  arm.box('#e1dfda',0,0,h,.36,.48,1.26)
  arm.box('#b9b8b0',0,0,h+1.26,.39,.5,.058)
  const reach=armPost-center(armZ)-islandOffset-.81
  arm.box('#eae5da',-reach/2,0,h+.98,reach,.1,.114)
  for(const v of [-.054,.054])for(let j=0;j<3;j++)arm.face('#a43232',-.54-j*.76,v,h+.98,.32,.113)
}
