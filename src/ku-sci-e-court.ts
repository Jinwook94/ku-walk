import {crown} from './ku-sci-e-foliage'
import {cluster} from './ku-forest'
import {tube} from './traffic-fixtures'
import {kuRoadPaint} from './ku-street-materials'
import type {ScienceContext} from './ku-sci-types'
import {courtBeds,courtVents,world,normal} from './ku-sci-e-layout'
import {box,color,ground,steel,stone,trim,vertex,wall} from './ku-sci-e-geometry'

// From E01 the drive splits under the bridge. Its short uphill branch
// runs along Industry and the level branch passes both banks of louvres.
export function innerCourt(ctx:ScienceContext){
  for(let i=0;i<10;i++){
    const a=-60+i,b=a+1
    const y=ground(ctx,a,-209.4),h=ground(ctx,b,-209.4)
    const p=(u:number,v:number,t:number)=>vertex(u,v,(u===a?y:h)+t)
    const batch=ctx.tile(...world(a,-209.4))
    batch.quad(p(a,-209.72,-.33),p(a,-209.72,.66),p(b,-209.72,.66),p(b,-209.72,-.33),
      color(trim),normal(0,-1),6)
    batch.quad(p(b,-209.4,-.33),p(b,-209.4,.66),p(a,-209.4,.66),p(a,-209.4,-.33),
      color(stone),normal(0,1),6)
    batch.quad(p(a,-209.72,.66),p(a,-209.4,.66),p(b,-209.4,.66),p(b,-209.72,.66),
      color(trim),[0,1,0],6)
    tube(batch,p(a,-209.46,.98),p(b,-209.46,.98),.033,color('#73433a'),.033,5)
    if(i%2===0)tube(batch,p(a,-209.46,.65),p(a,-209.46,.98),.025,color(steel),.025,5)
  }
  // Same coping seen from the uphill side, with a closed rail end.
  const y=ground(ctx,-50,-209.4)
  const end=ctx.tile(...world(-50,-209.4))
  tube(end,vertex(-50,-209.46,y+.65),vertex(-50,-209.46,y+.98),.025,color(steel),.025,5)
  box(ctx,[-50.1,-49.9,-209.72,-209.4],y-.1,y+.68,stone)
  // Both banks are embedded in the wooded slope. The second sits beyond
  // the central patch of rock, visible by turning back towards the tunnel.
  for(const [start,end,bays] of courtVents){
    const u=-54.85
    const s=wall(ctx,[u,start],[u,end])
    const width=(s.w-.42)/bays
    box(ctx,[-57.5,u,start,end],34.4,36.96,'#999992')
    s.panel(.08,s.w-.08,35.17,36.61,'#414b50',.014)
    for(let i=0;i<bays;i++){
      const a=.21+i*width
      s.face(a-.04,a+.04,35.16,36.65,trim,.088)
      for(let j=0;j<12;j++){
        const h=35.22+j*.115
        s.face(a+.04,a+width-.04,h,h+.069,'#747e81',.063)
      }
    }
    s.panel(0,s.w,36.94,37.05,trim,.08,-1.6)
  }
  // Low kerb, drain and edge stripe on the wooded side only.
  for(let v=-201;v< -166;v+=2){
    const batch=ctx.tile(...world(-54.5,v))
    const p=(u:number,t:number,d:number)=>vertex(u,t,ground(ctx,u,t)+d)
    batch.quad(p(-54.49,v,0),p(-54.49,v,.16),p(-54.49,v+2,.16),p(-54.49,v+2,0),
      color(trim),normal(1,0),6)
    for(const [u,w,d,tint] of [[-54.69,.2,.16,stone],[-54.46,.29,.035,'#868580'],[-54.02,.08,.025,'#d7d6ce']] as const){
      batch.quad(p(u,v,d),p(u,v+2,d),p(u+w,v+2,d),p(u+w,v,d),color(tint),[0,1,0],kuRoadPaint)
    }
  }
  for(let i=0;i<9;i++){
    const v=-192.1+i*.83,u=-55.4-.35*Math.sin(i),h=ground(ctx,u,v)
    const batch=ctx.tile(...world(u,v))
    if(i===2||i===5)cluster(batch,vertex(u,v,h+.23),.69,1.02,.76,color('#817e76'),i+7,73,0)
    crown(batch,vertex(u+.25,v,h+.43),.66,.65+i%3*.18,.93,color(['#485a32','#596630','#374b30'][i%3]),i+81)
  }
  // The intervening patch rises to the treetops behind both enclosures.
  // Keep the foliage above the grilles and off the drive.
  for(let i=0;i<15;i++){
    const v=-200+i*2.23,u=-56.55+.31*Math.sin(i*1.4)
    const batch=ctx.tile(...world(u,v))
    const y=Math.max(37.4,ground(ctx,u,v))
    const h=1.46+.53*Math.cos(i*2.36)
    crown(batch,vertex(u,v,y+h*.41),1.41,h,1.7,color(['#424d32','#3d512e','#4e602f'][i%3]),i+157)
    if(i<6||i%3===0){
      const top=y+2.1+.52*Math.sin(i)
      crown(batch,vertex(u-.6,v+.48,top),2.08,2.67,1.97,color(i%2?'#405638':'#354b31'),177+i)
    }
  }
  // Low planting pocket next to the bridge pier. The parking row
  // begins past its rounded end, on the far side of the tree.
  for(let i=0;i<4;i++){
    const v=-206.6+i*1.05,x=-42.8+.12*(i-1.5)**2
    const batch=ctx.tile(...world(x,v))
    crown(batch,vertex(x+.74,v+.5,35.12),.89,.52,.88,color(i%2?'#6f743e':'#5a6539'),205+i)
    box(ctx,[x,x+.19,v,v+1.05],34.76,35.04,trim)
  }
  // The low railing ends before the service door and the striped bays.
  const rail=ctx.tile(...world(-42,-182))
  for(let i=0;i<8;i++){
    const v=-187.2+i*1.54
    tube(rail,vertex(-42.2,v,34.8),vertex(-42.2,v,35.52),.034,color(steel),.034,5)
  }
  for(const h of [35.1,35.49])tube(rail,vertex(-42.2,-187.2,h),vertex(-42.2,-176.42,h),.034,color(steel),.034,5)
  // Short planting beds at the end of the parking row, with a break
  // between them so people can turn from the aisle into the underpass.
  for(const [a,b,g,h] of courtBeds){
    box(ctx,[a,b,g,h],34.76,34.97,trim)
    box(ctx,[a+.11,b-.11,g+.11,h-.11],34.97,35,'#6e7140')
  }
  for(let i=0;i<8;i++){
    const u=-40.8-i*.91,v=-174.46+.25*Math.cos(i*4)
    crown(ctx.tile(...world(u,v)),vertex(u,v,35.24),.68,.48,.63,color(i%2?'#687337':'#465d32'),261+i)
  }
  // Galvanised exhaust duct on the return wall, between the windows.
  const duct=ctx.tile(...world(-40.52,-190.8))
  tube(duct,vertex(-40.52,-190.8,34.65),vertex(-40.52,-190.8,51.25),.38,color('#969798'),.38,9)
  for(let j=0;j<10;j++){
    const y=35.6+j*1.68
    tube(duct,vertex(-40.52,-190.8,y),vertex(-40.52,-190.8,y+.08),.41,color(steel),.41,9)
  }
}
