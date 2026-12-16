import { Color } from 'three'
import { Wall } from './gwanak-facades'
import { drawPrunedPine } from './pruned-pines'
import { tube } from './traffic-fixtures'
import { kuForecourtAggregate, kuRoadPaint, kuSidewalkPavers } from './ku-street-materials'
import { libraryEntryArchHalfWidth,libraryEntryDoorHalfWidth,libraryEntryFloor,libraryEntryFront,
  libraryEntryGround,libraryEntryHalfWidth,libraryEntryNormal,libraryEntryPines,libraryEntryPoint,libraryEntryRack,libraryEntryStepStarts,
  libraryEntryThreshold,libraryLobbyThreshold } from './ku-library-entry-layout'
import type { GeometryBatch, Normal, Vertex } from './meshes'

export const kuCentralCrownHeight = 3.55

const granite = new Color('#aeadab')
const dressed = new Color('#b7b6af')
const trim = new Color('#c4c0b6')
const shadowedStone = new Color('#8e8b83')
const glass = new Color('#415052')
const metal = new Color('#252b2b')
const interior = new Color('#75726a')
const floorStone = new Color('#8a8982')
const up:Normal=[0,1,0]
const down:Normal=[0,-1,0]

export function drawCentralLibraryEntry(batch:GeometryBatch,roof:number,terrain:(x:number,z:number)=>number) {
  const floor=libraryEntryFloor(terrain)
  const ground=libraryEntryGround(terrain)-floor
  const vertex=(u:number,depth:number,height:number):Vertex=>{
    const [x,z]=libraryEntryPoint(u,depth)
    return [x,floor+height,z]
  }
  const half=libraryEntryHalfWidth
  const station=(u:number)=>half+u
  const crown=roof+kuCentralCrownHeight-floor
  const wall=new Wall(batch,vertex(-half,0,0),vertex(half,0,0),[...libraryEntryNormal],crown)
  const clear=libraryEntryArchHalfWidth
  const middle=2.20
  const front=libraryEntryFront
  const archDepth=.46
  const spring=2.55
  const peak=4.12
  const cap=4.72
  const archY=(t:number)=>{
    const offset=Math.abs(t)
    return spring+(peak-spring)*Math.sqrt(Math.max(0,1-t*t))-.64*(1-offset)*offset
  }
  const limits=[[-half,-middle],[middle,half]] as const
  for (const [a,b] of limits) {
    wall.fixture(station(a),station(b),ground-.32,crown-.37,-3.3,front,granite,21,8)
    wall.fixture(station(a)-.04,station(b)+.04,ground+.03,.43,-.12,front+.11,dressed,21,1)
    wall.fixture(station(a)-.06,station(b)+.06,.45,.59,-.12,front+.15,trim,21,1)
    wall.fixture(station(a)-.07,station(b)+.07,crown-.49,crown-.31,-3.37,front+.095,trim,21,1)
    for (let i=0;i<4;i++) {
      const x=a+i*(b-a)/4+.095
      wall.fixture(station(x),station(x+(b-a)/4-.29),crown-.34,crown,-3.31,front+.045,granite,21,8)
    }
  }

  const insideL=station(-middle), insideR=station(middle)
  wall.fixture(insideL,insideR,cap,crown-.62,-3.3,-.34,granite,21,8)
  wall.fixture(insideL,insideR,crown-.88,crown-.60,-3.36,-.04,trim,21,1)
  const visionTop=crown-1.27
  const spacing=(visionTop-cap-.30)/4
  for(let story=0;story<4;story++) {
    const y=cap+.23+story*spacing
    const head=y+spacing*.67
    for(let pane=0;pane<3;pane++) {
      const x=half+1.03*(pane-1)
      roundTowerLight(wall,x,y,head,story===3)
    }
    wall.fixture(insideL,insideR,head+.06,head+.13,-.36,-.16,trim,21,1)
  }
  for(const u of [-1.65,-.53,.53,1.65]) {
    wall.fixture(station(u)-.117,station(u)+.117,cap+.10,crown-.39,-.37,.09,dressed,21,1)
  }
  wall.fixture(insideL,insideR,4.49,cap,-.39,.57,dressed,21,1)
  wall.fixture(insideL,insideR,4.47,4.55,.46,.69,trim,21,1)
  for(let i=0;i<14;i++) {
    const x=insideL+.105+i*.308
    wall.face([[x,4.57],[x+.07,4.55],[x+.16,4.62],[x+.08,4.66]],.583,shadowedStone,21,1)
    wall.face([[x+.08,4.64],[x+.16,4.61],[x+.25,4.68],[x+.17,4.70]],.583,trim,21,1)
  }
  wall.fixture(insideL,station(-clear),ground-.13,spring,-1.82,archDepth,dressed,21,1)
  wall.fixture(station(clear),insideR,ground-.13,spring,-1.82,archDepth,dressed,21,1)
  for(const u of [-1,1]) {
    const a=station(u<0 ? -clear-.25 : clear),b=a+.25
    wall.fixture(a,b,0,spring,.38,.62,trim,21,1)
    wall.fixture(a-.022,b+.022,0,.20,.36,.69,dressed,21,1)
  }
  for(let i=0;i<20;i++) {
    const t=i/10-1,q=(i+1)/10-1
    const a=clear*t,b=clear*q
    const y=archY(t),h=archY(q)
    const lowA=station(a),lowB=station(b)
    const highA=station((clear+.25)*t),highB=station((clear+.25)*q)
    wall.face([[lowA,y],[lowB,h],[highB,h+.26*(1-Math.abs(q))],[highA,y+.26*(1-Math.abs(t))]],.62,
      i%3===0 ? trim : dressed,21,1)
    wall.face([[highA,y+.26*(1-Math.abs(t))],[highB,h+.26*(1-Math.abs(q))],
      [highB,4.48],[highA,4.48]],archDepth,granite,21,8)
    batch.quad(vertex(a,-1.83,y),vertex(b,-1.83,h),vertex(b,.62,h),vertex(a,.62,y),shadowedStone,down,21,1)
  }
  wall.surface(insideL,station(-clear-.25),spring,4.48,granite,archDepth,21,8)
  wall.surface(station(clear+.25),insideR,spring,4.48,granite,archDepth,21,8)

  // The open doorway connects the stone recess to the first-floor lobby.
  wall.surface(insideL,insideR,2.60,4.45,shadowedStone,libraryEntryThreshold-.025,21,1)
  wall.shopfront(station(-clear),station(clear),0,2.61,half,2*libraryEntryDoorHalfWidth,metal,glass,libraryEntryThreshold,true)
  for (const [a,b] of [[-clear,-clear+.08],[clear-.08,clear]]) {
    wall.fixture(station(a),station(b),0,2.62,libraryLobbyThreshold,libraryEntryThreshold,interior,21,1)
  }
  wall.deck(station(-clear),station(clear),2.60,libraryLobbyThreshold,libraryEntryThreshold,interior,21,down)
  wall.surface(half-.20,half+.20,2.42,2.53,new Color('#53745a'),libraryLobbyThreshold+.06,19,.3)
  wall.deck(half-1.82,half+1.82,0,libraryLobbyThreshold,libraryEntryStepStarts[2],floorStone,21,up)
  for (let i=0;i<libraryEntryStepStarts.length;i++) {
    const depth=libraryEntryStepStarts[i]
    const y=ground+.14*(i+1)
    if(i<2) wall.deck(half-1.82,half+1.82,y,libraryEntryStepStarts[i+1],depth,dressed,21,up)
    wall.surface(half-1.82,half+1.82,y-.14,y,shadowedStone,depth,21,1)
  }
}

function roundTowerLight(wall:Wall,x:number,bottom:number,top:number,rounded:boolean) {
  const half=.325
  const spring=top-(rounded ? .32 : 0)
  wall.fixture(x-half-.07,x+half+.07,bottom-.105,bottom,-.33,-.15,trim,21,1)
  wall.glass(x-half,x+half,bottom,spring,glass,1,-.313,.37)
  if (!rounded) return
  for(let i=0;i<10;i++) {
    const a=i/5-1,b=(i+1)/5-1
    wall.face([[x+a*half,spring],[x+b*half,spring],[x+b*half,spring+.32*Math.sqrt(Math.max(0,1-b*b))],
      [x+a*half,spring+.32*Math.sqrt(Math.max(0,1-a*a))]],-.307,glass,22,.37)
  }
}

type Point = [number,number]

const pavers = new Color('#a09b8f')
const aggregate = new Color('#aaa599')
const plantingBed = new Color('#726d52')
const curb = new Color('#a7a398')
const parkingBlue = new Color('#327eb9')
const paint = new Color('#e7e6db')
const rackRed = new Color('#af3935')

export function drawLibraryEntryCourt(batch:GeometryBatch,terrain:(x:number,z:number)=>number,
  surface:(outline:Point[],lift:number,tint:Color,kind:number)=>void) {
  const fill=(outline:Point[],lift:number,tint:Color,kind:number)=>
    surface(outline.map(([u,d])=>libraryEntryPoint(u,d)),lift,tint,kind)
  const rect=(a:number,b:number,near:number,far:number,lift:number,tint:Color,kind:number)=>
    fill([[a,near],[a,far],[b,far],[b,near]],lift,tint,kind)
  rect(-24.2,37.4,.30,5.30,.081,pavers,kuSidewalkPavers)
  rect(-25.1,37.1,5.29,11.35,.063,aggregate,kuForecourtAggregate)
  for(const [a,b] of [[-23.3,-5.43],[5.58,36.8]]) {
    rect(a,b,.38,3.29,.101,plantingBed,0)
    rect(a,b,3.26,3.47,.143,curb,21)
  }
  const at=(u:number,d:number,lift:number):Vertex=>{
    const [x,z]=libraryEntryPoint(u,d)
    return [x,terrain(x,z)+lift,z]
  }
  libraryEntryPines.forEach(([u,d,height],i)=>drawPrunedPine(batch,at(u,d,.105),height,i))
  const left=-21.1, right=-5.93, near=3.52, far=7.92
  rect(left,right,near,far,.098,parkingBlue,kuRoadPaint)
  rect(left,right,near,near+.095,.105,paint,kuRoadPaint)
  rect(left,right,far-.095,far,.105,paint,kuRoadPaint)
  const stroke=(a:Point,b:Point,width:number)=>{
    const du=b[0]-a[0],dd=b[1]-a[1],gain=width/(2*Math.hypot(du,dd))
    const x=-dd*gain,z=du*gain
    fill([[a[0]-x,a[1]-z],[a[0]+x,a[1]+z],[b[0]+x,b[1]+z],[b[0]-x,b[1]-z]],.109,paint,kuRoadPaint)
  }
  for (const [a,b] of [[left,left+1.60],[right-1.28,right]]) {
    for(let t=0;t<5;t++) {
      const d=near+.80+t*.81
      stroke([a,d],[b,d-.65],.095)
    }
  }
  const pitch=(right-1.28-left-1.60)/4
  for(let i=0;i<=4;i++) {
    const u=left+1.60+i*pitch
    rect(u-.047,u+.047,near,far,.106,paint,kuRoadPaint)
    if(i===4) break
    const center=u+pitch*.42,d=5.88
    const head:Point=[center+.18,d-1.03]
    fill(Array.from({length:12},(_,s)=>[head[0]+.116*Math.cos(s*Math.PI/6),head[1]+.116*Math.sin(s*Math.PI/6)]),.109,paint,kuRoadPaint)
    stroke([center+.18,d-.82],[center+.24,d-.25],.105)
    stroke([center+.24,d-.25],[center+.61,d-.25],.105)
    stroke([center+.61,d-.25],[center+.86,d+.09],.105)
    stroke([center+.21,d-.60],[center+.64,d-.60],.105)
    const arc=(a:number):Point=>[center-.10+.49*Math.cos(a),d-.19+.49*Math.sin(a)]
    for(let j=0;j<15;j++) stroke(arc(.48+j*.28),arc(.48+(j+1)*.28),.105)
  }
  const rack=libraryEntryRack
  for(let i=0;i<rack.count;i++) {
    const x=rack.first+i*rack.pitch,d=rack.depth
    const y=i<2 ? .65 : .79
    const a=at(x-rack.span,d,.105), b=at(x-rack.span*.62,d,y), c=at(x+rack.span*.62,d,y), e=at(x+rack.span,d,.105)
    tube(batch,a,b,.026,rackRed,.026,8)
    tube(batch,b,c,.026,rackRed,.026,8)
    tube(batch,c,e,.026,rackRed,.026,8)
  }
}
