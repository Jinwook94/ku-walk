import { Wall } from './gwanak-facades'
import type { Geography } from './geo'
import { anamSign } from './anam-signs'
import { drawClippedCrown } from './ku-library-walk'
import { Color } from 'three'
import type { GeometryBatch,Normal,Vertex } from './meshes'
import { tube } from './traffic-fixtures'
import { kuCampusBlockPavers,kuRoadAsphalt } from './ku-street-materials'
import { tigerKerb,tigerDirectory,tigerStops,tigerStopDepth,gateBank,gateRampRail,politicalGatePoint as p,uphillBeds,uphillEdge,uphillPoint } from './ku-political-gate-layout'

type Point=[number,number]
type Pave=(polygon:Point[],lift:number,tint:Color,kind:number)=>void
type Ground=(x:number,z:number)=>number
const up:Normal=[0,1,0]
const granite=new Color('#9c9991'),cap=new Color('#c0bcae'),joint=new Color('#635e57')
const stainless=new Color('#b0afa7'),paving=new Color('#898680'),soil=new Color('#574e3e')
const brick=new Color('#955c4f'),asphalt=new Color('#62605e')

// Follow the terrain at both ends of each stone rather than stepping the
// cap along the hill. The cross-section is centred on the collision line.
function coping(batch:GeometryBatch,ground:Ground,a:Point,b:Point,half:number,ha:number,hb:number,deep:boolean){
  const dx=b[0]-a[0],dz=b[1]-a[1],len=Math.hypot(dx,dz)
  const nx=dz/len,nz=-dx/len
  const y0=ground(...a),y1=ground(...b)
  const at=(s:number,w:number,h:number):Vertex=>[a[0]+dx*s+nx*w,y0+(y1-y0)*s+h,a[1]+dz*s+nz*w]
  const h=(s:number)=>ha+(hb-ha)*s
  const r=half+.03
  for(const side of [-1,1]){
    const normal:Normal=[nx*side,0,nz*side]
    const face=(s:number,t:number,w:number,lo:number,hi:number,tint:Color)=>{
      const l=side===1?s:t,k=side===1?t:s
      batch.quad(at(l,w*side,h(l)+lo),at(k,w*side,h(k)+lo),at(k,w*side,h(k)+hi),
        at(l,w*side,h(l)+hi),tint,normal,21,1,(t-s)*len,hi-lo)
    }
    face(0,1,half,-Math.max(ha,hb)-.12,-.086,granite)
    face(0,1,r,-.09,0,cap)
    if(deep){
      for(let j=0;j<5;j++){
        const y=-.104-j*.397
        face(0,1,half+.003,y-.011,y,joint)
        for(let x=j%2?.42:.84;x<len-.01;x+=.84)face(x/len,(x+.011)/len,half+.004,y-.397,y,joint)
      }
    }
  }
  batch.quad(at(0,-r,ha),at(1,-r,hb),at(1,r,hb),at(0,r,ha),cap,up,21,1,len,r*2)
  for(const s of [0,1]){
    const sign=s===0?-1:1
    batch.quad(at(s,-r,-.04),at(s,r,-.04),at(s,r,h(s)),at(s,-r,h(s)),granite,
      [dx/len*sign,0,dz/len*sign],21,1,r*2,h(s))
  }
}

export function gateWalk(batch:GeometryBatch,ground:Ground,pave:Pave){
  for(let i=1;i<gateBank.length;i++){
    const [a,b,l]=gateBank[i-1],[c,d,r]=gateBank[i]
    coping(batch,ground,p(a,b),p(c,d),.16,l,r,true)
  }
  const post=(u:number,d:number,h:number):Vertex=>{
    const [x,z]=p(u,d)
    return [x,ground(x,z)+h,z]
  }
  for(let i=1;i<gateRampRail.length;i++){
    const [a,b]=gateRampRail[i-1],[c,d]=gateRampRail[i]
    for(const h of [.73,1.12])tube(batch,post(a,b,h),post(c,d,h),.029,stainless,.029,9)
    for(const t of i===1?[0,.5,1]:[.5,1]){
      const u=a+(c-a)*t,v=b+(d-b)*t
      tube(batch,post(u,v,.14),post(u,v,1.12),.025,stainless,.025,8)
      tube(batch,post(u,v,.217),post(u,v,.262),.078,granite,.063,8)
    }
  }
  // Join the gate apron to the turn below the hall stair.
  pave([p(2.73,8.48),p(4.19,8.92),p(9.93,10.62),p(10.15,14.96),p(2.73,15.9)],.212,paving,kuCampusBlockPavers)
  pave([p(2.43,6.77),p(3.02,6.77),p(3.02,9.18),p(2.43,9.18)],.225,brick,kuCampusBlockPavers)
  const strip=(a:number,b:number,l:number,r:number,y:number,tint:Color,kind:number)=>{
    pave([uphillPoint(l,a),uphillPoint(r,a),uphillPoint(r,b),uphillPoint(l,b)],y,tint,kind)
  }
  strip(14.26,66.25,-uphillEdge,uphillEdge,.211,asphalt,kuRoadAsphalt)
  for(const {side,start,end,width} of uphillBeds){
    const near=uphillEdge*side,far=(uphillEdge+width)*side
    strip(start,end,Math.min(near,far),Math.max(near,far),.252,soil,4)
    const rim=(offset:number,d:number)=>uphillPoint(near+offset*side,d)
    for(let d=start;d<end;d+=1.18){
      const last=Math.min(end,d+1.18)
      if(last-d>.02)coping(batch,ground,rim(.08,d),rim(.08,last-.009),.065,.337,.337,false)
    }
    for(const d of [start,end])coping(batch,ground,rim(.08,d),rim(width,d),.063,.337,.337,false)
  }
}

export function drawTigerBend(batch:GeometryBatch,geo:Geography,pave:Pave){
  const point=uphillPoint,ground=(x:number,z:number)=>geo.meshHeight(x,z)
  const labels=geo.data.storefronts?.length??0
  const at=(u:number,d:number,y:number):Vertex=>{
    const [x,z]=point(u,d)
    return [x,ground(x,z)+y,z]
  }
  const white=new Color('#e1ddce'),yellow=new Color('#d9a431'),charcoal=new Color('#464640')
  const shaded=new Color('#565751'),bronze=new Color('#77746a')
  const facing:Normal=[.751,0,-Math.sqrt(1-.751**2)]
  function wall(u:number,d:number){
    const start=at(u,d,.206),end=at(u+1,d,.206)
    end[1]=start[1]
    return new Wall(batch,start,end,facing,3.3)
  }
  // The new surface meets both the uphill lane and the splayed Tiger Plaza patio.
  for(let i=1;i<tigerKerb.length;i++){
    const [a,b]=tigerKerb[i-1],[c,e]=tigerKerb[i]
    pave([point(a,b),point(2.13,b),point(2.13,e),point(c,e)],.211,asphalt,kuRoadAsphalt)
    pave([point(a,b),point(a-1.5,b),point(c-1.5,e),point(c,e)],.299,soil,4)
    const count=Math.ceil((e-b)/.86)
    for(let j=0;j<count;j++){
      const t=j/count,s=(j+1)/count
      const l=a+(c-a)*t,r=a+(c-a)*s,y=b+(e-b)*t,z=b+(e-b)*s
      coping(batch,ground,point(l-.11,y),point(r-.11,z-.008),.093,.61,.61,false)
      drawClippedCrown(batch,at((l+r)/2-.81,(y+z)/2,.74),.67,.38,i*11+j,true)
    }
  }
  for(let d=66.25;d<92.5;d+=1.02){
    const end=Math.min(92.5,d+1.02)
    coping(batch,ground,point(2.18,d),point(2.18,end-.008),.078,.359,.359,false)
    drawClippedCrown(batch,at(2.49,d+.45,.56),.49,.315,Math.round(d),true)
  }
  pave([point(2.15,66.25),point(2.77,66.25),point(2.77,92.5),point(2.15,92.5)],.27,soil,4)
  pave([point(-5.86,81.65),point(2.13,81.65),point(2.13,93.5),point(-7.36,93.5)],.181,asphalt,kuRoadAsphalt)
  pave([point(-7.36,93.5),point(2.13,93.5),point(7.56,99.6),point(-10,100.1)],.18,asphalt,kuRoadAsphalt)
  // The narrow slab drains toward the service road at the corner of the glass wall.
  pave([point(-5.86,81.65),point(-4.29,81.65),point(-3.01,83.69),point(-5.95,82.1)],.246,cap,20)
  for(const [r,lift,tint] of [[.296,.257,shaded],[.256,.262,bronze]] as const){
    pave(Array.from({length:24},(_,i)=>point(-4.64+r*Math.cos(i*Math.PI/12),82.18+r*Math.sin(i*Math.PI/12))),lift,tint,6)
  }
  for(const u of tigerStops){
    const w=wall(u,tigerStopDepth)
    w.fixture(-.236,.236,-.1,.088,-.24,.24,charcoal)
    for(let i=0;i<4;i++){
      const y=.088+i*.107
      w.fixture(-.23,.23,y,y+.106,-.23,.23,yellow)
      w.fixture(-.232,.232,y+.078,y+.107,-.233,.233,shaded)
    }
    w.fixture(-.224,.224,.516,.544,-.224,.224,cap,20)
  }
  // The stencil reads from the Tiger Plaza approach, looking down the hill.
  const stencil=(u:number,d:number)=>at(-.27-u,80.25-d,.237)
  batch.quad(stencil(-2.05,-.64),stencil(2.05,-.64),stencil(2.05,.64),stencil(-2.05,.64),
    white,up,15,anamSign('bendStencil',labels),1,1)
  const mark=(points:number[][])=>pave(points.map(([u,d])=>point(u-.27,d+75.86)),.238,white,48)
  mark([[-.128,-1.58],[.128,-1.58],[.128,.63],[-.128,.63]])
  mark([[-.72,.42],[.72,.42],[0,1.46]])
  for(const dir of [-1,1])mark([[-.91,-.88*dir],[-.91,-.63*dir],[.91,.88*dir],[.91,.63*dir]])

  const w=wall(...tigerDirectory)
  w.fixture(-.46,.46,-.14,.23,-.19,.19,granite,23,4)
  w.fixture(-.418,.418,.23,2.98,-.139,.139,bronze)
  w.fixture(-.376,.376,.31,2.76,.14,.151,new Color('#adc1be'),22,1.72)
  for(const x of [-.409,.381])w.fixture(x,x+.028,.21,2.98,.12,.17,stainless)
  for(const h of [.26,.84,1.29,1.74,2.19,2.79])w.fixture(-.385,.385,h,h+.019,.145,.179,stainless)
  w.signFace(anamSign('bendDirectory',labels),.794,.155,0,2.874,.174)
  for(const [key,y] of [['bendSecond',2.52],['bendFirst',2.33]] as const)
    w.signFace(anamSign(key,labels),.155,.14,.236,y,.179)
  // Matching recessed metal back and mounting bolts on the downhill approach.
  w.fixture(-.37,.37,.32,2.75,-.15,-.139,shaded)
  for(const x of [-.328,.328])for(const y of [.42,1.24,2.67]){
    w.fixture(x-.016,x+.016,y-.016,y+.016,-.174,-.15,stainless)
  }
  for(const [key,y] of [['tigerEdiya',1.972],['tigerMoms',1.521],['tigerEmart',1.074]] as const){
    w.fixture(-.37,.37,y-.197,y+.197,.15,.163,cap)
    w.signFace(anamSign(key,labels),.637,.157,0,y,.18)
  }
}
