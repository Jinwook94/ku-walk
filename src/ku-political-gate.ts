import { gateWalk } from './ku-political-gate-walk'
import { paintPedestrianLane } from './ku-pedestrian-lane'
import { gateNotices, gateUtilities, pier } from './ku-political-gate-details'
import { Color } from 'three'
import type { Geography } from './geo'
import type { GeometryBatch, Normal, Vertex } from './meshes'
import { Wall } from './gwanak-facades'
import { tube } from './traffic-fixtures'
import { kuPoliticalGatePavers } from './ku-street-materials'
import { paintPoliticalCrossing } from './ku-political-crossing'
import { anamSign } from './anam-signs'
import {
  gateWallDatum, wallCoping, wallCourse, wallReturn, wallPlinth,
  gateBin, gateSidewalk, gateSidewalkRise, politicalGateDatum, politicalGateHoops, politicalGateLandingEnd, politicalGatePiers,
  politicalGatePoint, politicalGatePole, politicalLanePole, politicalGateSteps, politicalGateWall, politicalGateWidth,
} from './ku-political-gate-layout'

type Point=[number,number]
type Pave=(region:Point[],lift:number,color:Color,kind:number)=>void

const up:Normal=[0,1,0]
const granite=new Color('#a09e90')
const edging=new Color('#b6b2a2')
const rough=new Color('#8b8576')
const fluting=new Color('#6e6960')
const walk=new Color('#82817e')
const chalk=new Color('#ddd8cb')
const yellow=new Color('#efb62e')
const metal=new Color('#989e9b')
const dark=new Color('#494949')

function stepStone(batch:GeometryBatch,geo:Geography,pave:Pave) {
  const ground=(x:number,z:number)=>geo.meshHeight(x,z)
  const datum=politicalGateDatum(ground)
  const a=politicalGatePoint(0,0),b=politicalGatePoint(1,0)
  const inward=politicalGatePoint(0,1)
  const face:Normal=[a[0]-inward[0],0,a[1]-inward[1]]
  const frame=new Wall(batch,[a[0],datum,a[1]],[b[0],datum,b[1]],face,3.6)
  const edge=politicalGateWidth
  for (const step of politicalGateSteps) {
    frame.fixture(-edge,edge,-.20,step.rise,-step.far,-step.near,granite,21,1)
    frame.surface(-edge,edge,step.rise-.034,step.rise,edging,-step.near+.002,6)
    for (let u=-edge+.61;u<edge;u+=.72) frame.deck(u-.008,u+.008,step.rise+.004,-step.far,-step.near,fluting,6)
  }
  const rise=politicalGateSteps.at(-1)!.rise
  frame.fixture(-edge,edge,-.21,rise,-politicalGateLandingEnd,-politicalGateSteps.at(-1)!.far,granite,21,1)
  const far=politicalGateLandingEnd+1.25
  const top=(u:number,d:number):Vertex=>{
    const [x,z]=politicalGatePoint(u,d)
    return [x,d===far ? ground(x,z)+.16 : datum+rise,z]
  }
  batch.quad(top(-edge,politicalGateLandingEnd),top(edge,politicalGateLandingEnd),top(edge,far),top(-edge,far),walk,up,8)
  const pad=(l:number,r:number,n:number,f:number)=>[politicalGatePoint(l,n),politicalGatePoint(r,n),
    politicalGatePoint(r,f),politicalGatePoint(l,f)]
  // The grey entrance fan interrupts the red edge blocks before the steps.
  pave(pad(-3.16,3.33,-3.5,-.478),.222,walk,kuPoliticalGatePavers)
  pave(pad(2.40,4.06,-3.53,-1.12),.222,walk,kuPoliticalGatePavers)
  pave(pad(3.10,3.79,-3.46,-3.08),.231,dark,6)
  for(let i=0;i<14;i++) {
    const u=3.11+i*.05
    pave(pad(u,u+.018,-3.46,-3.08),.236,metal,6)
  }
  for(const d of [-3.46,-3.28,-3.10]) pave(pad(3.1,3.79,d,d+.02),.237,metal,6)
  pave(pad(-2.65,3.11,far,14.3),.215,walk,kuPoliticalGatePavers)
  frame.fixture(2.27,3.23,-.20,.438,-2.54,.87,edging,21,1)
  frame.fixture(-3.19,-2.29,-.22,.435,-2.58,-.36,edging,21,1)

  for (const u of politicalGatePiers) pier(frame,u)
  // Slotted drain directly behind the top step.
  frame.deck(-edge,edge,rise+.009,-1.82,-1.63,dark,6)
  for(let i=0;i<76;i++){
    const u=-edge+i*.06
    frame.deck(u,u+.022,rise+.014,-1.82,-1.63,metal,6)
  }
  for(const d of [1.63,1.72,1.81])frame.deck(-edge,edge,rise+.016,-d-.01,-d+.01,metal,6)
  for (const u of politicalGateHoops) {
    let previous:Vertex|undefined
    for (const [depth,y] of [[1.94,0],[1.94,.56],[2.00,.70],[2.12,.76],[2.26,.76],[2.40,.69],[2.47,.56],[2.47,0]]) {
      const [x,z]=politicalGatePoint(u,depth)
      const current:Vertex=[x,datum+rise+y,z]
      if (previous) tube(batch,previous,current,.031,metal,.031,8)
      previous=current
    }
  }

  const marker=(u:number,d:number):Vertex=>{
    const [x,z]=politicalGatePoint(u,d)
    return [x,ground(x,z)+.234,z]
  }
  const orange=new Color('#cd814b')
  for (let i=0;i<32;i++) {
    const a=i*Math.PI*2/32,b=(i+1)*Math.PI*2/32
    const circle=(v:number,r:number)=>marker(.56+Math.cos(v)*r,-2.06+Math.sin(v)*r)
    batch.quad(circle(a,.84),circle(b,.84),circle(b,1.02),circle(a,1.02),orange,up,5)
  }
  // The crossed wheel emblem sits inside the orange circle on the pavement.
  for(const [x,y,radius] of [[.23,-2.26,.219],[.91,-2.26,.219]]) {
    for(let i=0;i<16;i++) {
      const a=i*Math.PI/8,b=(i+1)*Math.PI/8
      const p=(v:number,r:number)=>marker(x+Math.cos(v)*r,y+Math.sin(v)*r)
      batch.quad(p(a,radius-.05),p(b,radius-.05),p(b,radius),p(a,radius),orange,up,5)
    }
  }
  const stroke=(a:number,b:number,c:number,d:number)=>{
    const scale=.025/Math.hypot(d-b,c-a),du=(d-b)*scale,dv=(a-c)*scale
    batch.quad(marker(a-du,b-dv),marker(c-du,d-dv),marker(c+du,d+dv),marker(a+du,b+dv),orange,up,5)
  }
  stroke(.23,-2.26,.56,-2.26)
  stroke(.23,-2.26,.39,-1.97)
  stroke(.56,-2.26,.35,-1.87)
  stroke(.30,-1.87,.45,-1.87)
  stroke(.39,-1.97,.79,-1.97)
  stroke(.56,-2.26,.79,-1.97)
  stroke(.91,-2.26,.74,-1.81)
  stroke(.74,-1.81,.88,-1.81)
  batch.quad(marker(-.06,-2.65),marker(-.17,-2.54),marker(1.22,-1.48),marker(1.10,-1.41),orange,up,5)
}

// Cantilever over the CU side of the alley, facing approaching pedestrians.
function laneSign(batch:GeometryBatch,geo:Geography,x:number,y:number,z:number) {
  const at=(u:number,h:number,d=0):Vertex=>[x+.915*u+.403*d,y+h,z-.403*u+.915*d]
  const face=new Wall(batch,at(0,0),at(1,0),[.403,0,.915],5)
  const labels=geo.data.storefronts?.length ?? 0
  const enamel=new Color('#ce302a')
  tube(batch,at(0,.18),at(0,1.24),.144,dark)
  for(const h of [.29,.60,.91]) tube(batch,at(0,h),at(0,h+.13),.147,yellow)
  for(const h of [2.9,3.76,4.83,5.26]) tube(batch,at(0,h),at(0,h+.063),.142,metal)
  tube(batch,at(0,4.86),at(1.96,4.86),.039,metal)
  tube(batch,at(0,5.28),at(1.46,4.86),.023,metal)
  tube(batch,at(1.53,3.55),at(1.53,4.86),.032,metal)
  face.disc(1.53,4.32,.045,.48,metal)
  face.disc(1.53,4.32,.054,.46,chalk)
  face.disc(1.53,4.32,.063,.442,enamel)
  face.surface(1.174,1.886,4.22,4.42,dark,.071,6)
  face.signFace(anamSign('bukaksan29NoEntry',labels),.69,.19,1.53,4.32,.077)
  face.fixture(1.095,1.965,3.50,3.79,.015,.064,metal,6)
  face.signFace(anamSign('kuLawGateOneWay',labels),.834,.258,1.53,3.645,.07)
  face.fixture(.13,.49,3.01,3.48,-.14,.13,granite,6)
  face.surface(.16,.46,3.04,3.45,metal,.136,6)
}

function parkingBay(batch:GeometryBatch,geo:Geography,pave:Pave) {
  const p=politicalGatePoint
  pave([p(2.39,-3.18),p(6.66,-3.75),p(6.66,-2.39),p(3.14,-.45),p(2.39,-.86)],.214,walk,kuPoliticalGatePavers)
  const frame=(u:number,d:number,angle:number,lift:number)=>{
    const [x,z]=p(u,d),[bx,bz]=p(u+Math.cos(angle),d+Math.sin(angle))
    const y=geo.meshHeight(x,z)+lift
    return new Wall(batch,[x,y,z],[bx,y,bz],[bz-z,0,x-bx],1)
  }
  const bin=frame(gateBin.u,gateBin.d,gateBin.angle+Math.PI,.217)
  const green=new Color('#128750'),lid=new Color('#e6e8e2')
  bin.fixture(-.38,.38,0,.08,-.21,.21,dark)
  bin.fixture(-.405,.405,.07,.845,-.23,.23,green)
  bin.fixture(-.414,.414,.842,.868,-.241,.241,dark)
  bin.fixture(-.425,.425,.863,.911,-.248,.248,lid)
  for(const u of [-.399,.399]){
    bin.fixture(u-.009,u+.009,.074,.84,-.237,.237,metal)
    bin.fixture(u-.012,u+.012,.56,.582,-.11,.11,edging)
  }
  bin.fixture(-.33,.33,.799,.835,.23,.242,metal)
  // The inscriptions are too small to read from the panoramas.
  for(const [y,w] of [[.63,.138],[.56,.213],[.51,.203],[.46,.16]]){
    bin.surface(-w,w,y,y+.015,lid,.233,6)
  }
  const [start,end]=gateSidewalk
  const du=end[0]-start[0],dd=end[1]-start[1],length=Math.hypot(du,dd)
  for(let i=0;i<6;i++){
    const curb=frame(start[0]+du*i/6,start[1]+dd*i/6,Math.atan2(dd,du),0)
    curb.fixture(0,length/6-.008,.15,gateSidewalkRise+.014,-.044,.125,edging,21,1)
  }
  pave(gateSidewalk.map(([u,d])=>p(u,d)),gateSidewalkRise,walk,kuPoliticalGatePavers)
}

function boundaries(batch:GeometryBatch,geo:Geography) {
  const datum=gateWallDatum((x,z)=>geo.meshHeight(x,z))
  const joint=new Color('#746c63')
  const blocks=['#c4b6ae','#bfb2a8','#bfb5ab','#b9ada6','#bcaea4'].map(v=>new Color(v))
  for(let i=1;i<politicalGateWall.length;i++) {
    const [u,d]=politicalGateWall[i-1],[v,e]=politicalGateWall[i]
    const [x,z]=politicalGatePoint(u,d)
    const [bx,bz]=politicalGatePoint(v,e)
    const span=Math.hypot(bx-x,bz-z),width=span/6
    const wall=new Wall(batch,[x,datum,z],[bx,datum,bz],[(z-bz)/span,0,(bx-x)/span],3.1)
    wall.fixture(0,span,-.17,wallPlinth,-.207,.207,granite,21,1)
    wall.fixture(0,span,wallPlinth,wallCoping,-.167,.167,joint)
    for(let row=0;row<6;row++){
      const h=wallPlinth+row*wallCourse
      for(let col=0;col<=6;col++){
        const left=(col-(row%2)*.5)*width
        if(left>=span-.001)break
        const tint=blocks[(col*3+row+i)%blocks.length]
        wall.fixture(Math.max(left,0)+.006,Math.min(left+width,span)-.006,h+.006,h+wallCourse-.006,-.182,.182,tint,21,1)
      }
    }
    for(let col=0;col<6;col++){
      wall.fixture(col*width+.004,(col+1)*width-.004,wallCoping,wallCoping+.07,-.218,.218,edging,21,1)
    }
    if(i===2){
      for(let row=0;row<2;row++){
        const h=wallCoping+row*wallCourse
        wall.fixture(span-wallReturn,span,h+.004,h+wallCourse,-.185,.185,blocks[row],21,1)
      }
    }
  }
  gateNotices(batch,(x,z)=>geo.meshHeight(x,z))

  const [x,z]=politicalGatePoint(...politicalGatePole)
  const y=geo.meshHeight(x,z),base=(h:number):Vertex=>[x,y+h,z]
  tube(batch,base(-.12),base(8.17),.132,rough,.09)
  gateUtilities(batch,(px,pz)=>geo.meshHeight(px,pz))
  const [bx,bz]=politicalLanePole
  const by=geo.meshHeight(bx,bz)
  tube(batch,[bx,by,bz],[bx,by+8.46,bz],.127,rough,.083)
  laneSign(batch,geo,bx,by,bz)
  for (const gain of [0,.26,.57]) {
    const middle:Vertex=[(bx+x)*.5,y+6.4+gain,(bz+z)*.5]
    tube(batch,base(7.54+gain),middle,.009,dark,.009,4)
    tube(batch,middle,[bx,by+7.8+gain,bz],.009,dark,.009,4)
  }
}

export function drawPoliticalGate(batch:GeometryBatch,geo:Geography,pave:Pave) {
  paintPedestrianLane(batch,geo,pave)
  paintPoliticalCrossing(pave)
  stepStone(batch,geo,pave)
  gateWalk(batch,(x,z)=>geo.meshHeight(x,z),pave)
  parkingBay(batch,geo,pave)
  boundaries(batch,geo)
}
