import { Color } from 'three'
import type { Geography } from './geo'
import type { GeometryBatch, Normal, Vertex } from './meshes'
import { Wall } from './gwanak-facades'
import { tube } from './traffic-fixtures'
import { kuRoadAsphalt, kuSidewalkPavers } from './ku-street-materials'
import {
  alumniColumnDepth, alumniColumns, alumniDatum, alumniDesk, alumniHall as plan, alumniParkingBooth,
  alumniPoint, alumniStepOffset,
} from './ku-alumni-hall-layout'

const limestone = new Color('#bcb9af')
const plinth = new Color('#9d9b94')
const trim = new Color('#d2cec0')
const joint = new Color('#97978c')
const skyGlass = new Color('#55828a')
const darkGlass = new Color('#37505a')
const metal = new Color('#344147')
const asphalt = new Color('#636269')
const paving = new Color('#a5a29c')
const ivory = new Color('#d8caba')
const cream = new Color('#eee7d8')
const darkWood = new Color('#765343')
const white = new Color('#e5e4dd')
const blue = new Color('#3682bd')
const amber = new Color('#d5a137')
const red = new Color('#a73931')
const up:Normal=[0,1,0],down:Normal=[0,-1,0]

type Pave = (outline:[number,number][],lift:number,tint:Color,kind:number)=>void

export function drawAlumniHall(batch:GeometryBatch,transparent:GeometryBatch|undefined,geo:Geography,sign:number) {
  const ground=(x:number,z:number)=>geo.meshHeight(x,z)
  const base=alumniDatum(ground)
  const at=(u:number,d:number,y:number):Vertex=>{
    const [x,z]=alumniPoint(u,d)
    return [x,base+y,z]
  }
  const [ox,oz]=alumniPoint(0,0)
  const normal=(u:number,d:number):Normal=>{
    const [x,z]=alumniPoint(u,d)
    return [x-ox,0,z-oz]
  }
  const front=normal(0,-1),back=normal(0,1),left=normal(-1,0),right=normal(1,0)
  const wall=(u:number,d:number,a:number,b:number,n:Normal,target=batch)=>
    new Wall(target,at(u,d,0),at(a,b,0),n,plan.eaves)
  const block=(l:number,r:number,a:number,b:number,y:number,head:number,tint:Color,kind=21)=>
    wall(0,0,1,0,front).fixture(l,r,y,head,-b,-a,tint,kind,1)
  const deck=(l:number,r:number,a:number,b:number,y:number,tint:Color,n=up,kind=21)=>
    batch.quad(at(l,a,y),at(r,a,y),at(r,b,y),at(l,b,y),tint,n,kind,0,r-l,b-a)

  function windows(face:Wall,start:number,end:number,upperRows:readonly number[],bays:number) {
    const spacing=(end-start)/bays
    for(let i=0;i<bays;i++){
      const x=start+(i+.5)*spacing,l=x-.52,r=x+.52
      for(const y of upperRows){
        face.fixture(l-.102,r+.102,y-.11,y+1.50,-.24,.025,joint,21,1)
        face.surface(l,r,y,y+1.38,metal,.032,6)
        face.glass(l+.049,r-.049,y+.047,y+1.34,skyGlass,2,.044,.32)
        face.fixture(l-.12,r+.12,y-.125,y-.055,-.16,.095,trim,21,1)
      }
    }
  }
  function groundWindow(face:Wall,center:number,half:number,sill:number) {
    const shoulder=2.59,cap=3.11
    const l=center-half,r=center+half
    face.glass(l,r,sill,shoulder,darkGlass,3,.10,.27)
    for(let i=0;i<10;i++) {
      const a=l+(r-l)*i/10,b=l+(r-l)*(i+1)/10
      const height=(x:number)=>shoulder+(cap-shoulder)*Math.sqrt(Math.max(0,1-((x-center)/half)**2))
      const ya=height(a),yb=height(b)
      face.face([[a,shoulder-.022],[b,shoulder-.022],[b,yb],[a,ya]],.105,darkGlass,22,.27)
      face.face([[a,ya],[b,yb],[b,yb+.13],[a,ya+.13]],.134,trim,21,1)
    }
    face.fixture(l-.12,l,sill,shoulder,-.09,.16,trim,21,1)
    face.fixture(r,r+.12,sill,shoulder,-.09,.16,trim,21,1)
  }

  const frontage=wall(0,0,plan.width,0,front)
  const gableLeft=plan.entry-5.30,gableRight=plan.entry+5.30
  const archBottom=6.22,archShoulder=13.42,archTip=15.08
  const stemHalf=.87,archHalf=2.17
  frontage.surface(0,plan.lobbyLeft,-2.59,3.31,limestone,0,21,1)
  frontage.surface(plan.lobbyRight,plan.width,-2.59,3.31,limestone,0,21,1)
  for(const x of [2.99,7.49,30.02,35.0,40.04,44.53]) groundWindow(frontage,x,1.20,.33)
  frontage.surface(0,plan.width,3.11,archBottom,limestone,0,21,1)
  frontage.surface(0,plan.entry-stemHalf,archBottom,archShoulder,limestone,0,21,1)
  frontage.surface(plan.entry+stemHalf,plan.width,archBottom,archShoulder,limestone,0,21,1)
  frontage.surface(0,plan.entry-archHalf,archShoulder,plan.eaves,limestone,0,21,1)
  frontage.surface(plan.entry+archHalf,plan.width,archShoulder,plan.eaves,limestone,0,21,1)
  frontage.surface(plan.entry-archHalf,plan.entry+archHalf,archTip+.23,plan.eaves,limestone,0,21,1)
  frontage.glass(plan.entry-stemHalf,plan.entry+stemHalf,archBottom,archShoulder,darkGlass,8,-.18,.51)
  frontage.fixture(plan.entry-stemHalf-.14,plan.entry-stemHalf,archBottom,archShoulder,-.19,.082,trim,21,1)
  frontage.fixture(plan.entry+stemHalf,plan.entry+stemHalf+.14,archBottom,archShoulder,-.19,.082,trim,21,1)
  for(let i=0;i<16;i++) {
    const a=-1+i/8,b=a+.125,u=plan.entry+a*archHalf,v=plan.entry+b*archHalf
    const top=(x:number)=>archShoulder+(archTip-archShoulder)*Math.sqrt(Math.max(0,1-x*x))
    const y=top(a),z=top(b)
    frontage.face([[u,archShoulder],[v,archShoulder],[v,z],[u,y]],-.16,darkGlass,22,.42)
    frontage.face([[u,y],[v,z],[v,z+.20],[u,y+.20]],.078,trim,21,1)
    frontage.face([[u,y+.20],[v,z+.20],[v,archTip+.25],[u,archTip+.25]],0,limestone,21,1)
    if(i%2===0) {
      const middle=archShoulder+.64
      frontage.face([[plan.entry-.025,middle],[plan.entry+.025,middle],[u+.025,y],[u-.025,y]],-.127,metal)
    }
    frontage.face([[u,y+.20],[v-.029,z+.20],[v-.029,z+.37],[u,y+.37]],.091,trim,21,8.2)
  }
  frontage.fixture(plan.entry-archHalf,plan.entry+archHalf,archShoulder-.037,archShoulder+.039,-.18,-.115,metal)
  for(const d of [-.44,.44]) frontage.surface(plan.entry+d-.032,plan.entry+d+.032,archBottom,archShoulder,metal,-.151,6)

  const windowRows=[4.48,7.67,10.82,13.95]
  windows(frontage,1.33,plan.entry-2.58,windowRows,6)
  windows(frontage,plan.entry+2.81,plan.width-1.37,windowRows,8)
  const peak=plan.eaves+3.42
  frontage.face([[gableLeft,plan.eaves],[gableRight,plan.eaves],[plan.entry+.01,peak],[plan.entry-.01,peak]],0,limestone,21,1)
  for(const [a,b,y,z] of [[gableLeft,plan.entry,plan.eaves,peak],[plan.entry,gableRight,peak,plan.eaves]]) {
    frontage.face([[a,y-.024],[b,z-.024],[b,z+.268],[a,y+.268]],.11,trim,21,1)
    frontage.face([[a,y+.216],[b,z+.216],[b,z+.309],[a,y+.309]],.137,plinth,21,1)
  }
  frontage.signFace(sign,5.45,.58,plan.entry,16.54,.099)
  for(const face of [frontage,wall(0,0,0,plan.depth,left),wall(plan.width,0,plan.width,plan.depth,right),
    wall(0,plan.depth,plan.width,plan.depth,back)]){
    face.fixture(0,face.width,plan.eaves-.31,plan.eaves+.015,-.21,.19,trim,21,1)
    face.fixture(0,face.width,plan.eaves-.63,plan.eaves-.51,-.08,.11,plinth,21,1)
    if(face===frontage) continue
    face.surface(0,face.width,-2.55,plan.eaves,limestone,0,21,1)
    face.surface(0,face.width,-2.55,.35,plinth,.046,21,1)
    windows(face,1.33,face.width-1.20,windowRows,Math.round(face.width/3.25))
    const openings=Math.round(face.width/7.1)
    for(let i=0;i<openings;i++) groundWindow(face,(i+.5)*face.width/openings,Math.min(1.76,face.width/openings*.29),.32)
  }
  deck(0,plan.width,0,plan.depth,plan.eaves-.025,plinth,up,6)
  for (const [l,r] of [[0,4.85],[plan.width-5.5,plan.width]]) {
    block(l,r,0,plan.depth,plan.eaves-.03,plan.eaves+.53,limestone)
    frontage.fixture(l-.05,r+.05,plan.eaves+.47,plan.eaves+.63,-.14,.15,trim,21,1)
  }
  const gableBack=wall(gableLeft,3.75,gableRight,3.75,back)
  gableBack.face([[0,plan.eaves],[gableBack.width,plan.eaves],[gableBack.width*.5,peak],[gableBack.width*.5-.028,peak]],0,limestone,21,1)
  for(const [a,b,y,z,n] of [[gableLeft,plan.entry,plan.eaves,peak,left],[plan.entry,gableRight,peak,plan.eaves,right]] as const) {
    const slope=3.42/(plan.entry-gableLeft),norm=Math.hypot(slope,1)
    batch.quad(at(a,0,y),at(b,0,z),at(b,3.75,z),at(a,3.75,y),plinth,[n[0]*slope/norm,1/norm,n[2]*slope/norm],6)
  }

  const canopy=wall(plan.canopyLeft,plan.canopyEdge,plan.canopyRight,plan.canopyEdge,front)
  canopy.fixture(0,canopy.width,3.17,4.79,-4.97,.075,limestone,21,1)
  canopy.fixture(-.13,canopy.width+.13,4.69,4.91,-5.0,.16,trim,21,1)
  canopy.fixture(-.065,canopy.width+.065,3.13,3.27,-4.97,.112,trim,21,1)
  for(let u=.28;u<canopy.width-.18;u+=.45) canopy.fixture(u,u+.10,4.53,4.70,-.025,.19,trim,21,1)
  for(let i=0;i<12;i++) {
    const a=-1+i/6,b=a+1/6-.009,center=canopy.width*.5
    const u=center+a*3.12,v=center+b*3.12
    const arch=(x:number)=>3.18+.73*Math.sqrt(Math.max(0,1-x*x))
    canopy.face([[u,arch(a)],[v,arch(b)],[v,arch(b)+.29],[u,arch(a)+.29]],.083,trim,21,8.2)
  }
  for(const u of alumniColumns) {
    tube(batch,at(u,alumniColumnDepth,0),at(u,alumniColumnDepth,3.16),.408,trim,.383,20)
    tube(batch,at(u,alumniColumnDepth,0),at(u,alumniColumnDepth,.23),.454,plinth,.454,20)
    tube(batch,at(u,alumniColumnDepth,3.01),at(u,alumniColumnDepth,3.18),.462,trim,.462,20)
  }
  const lobbyGlass=wall(0,0,plan.width,0,front,transparent ?? batch)
  const l=plan.entry-plan.doorwayHalf,r=plan.entry+plan.doorwayHalf
  for(const [a,b] of [[plan.lobbyLeft,l],[r,plan.lobbyRight]]) {
    lobbyGlass.surface(a,b,.16,2.62,skyGlass,.028,22,.31)
    frontage.fixture(a,b,0,.145,-.086,.068,metal)
    for(let u=a;u<=b;u+=1.14) frontage.fixture(u-.027,u+.027,.085,2.71,-.075,.087,metal)
  }
  lobbyGlass.surface(plan.lobbyLeft,plan.lobbyRight,2.68,3.1,darkGlass,.041,22,.39)
  frontage.fixture(plan.lobbyLeft,plan.lobbyRight,2.59,2.705,-.12,.093,metal)
  for(const u of [l,r]) {
    frontage.fixture(u-.044,u+.044,0,2.65,-.095,.10,metal)
    const openLeaf=wall(u,.12,u,1.51,u===l?right:left,transparent ?? batch)
    openLeaf.surface(.034,1.34,.075,2.48,skyGlass,.012,22,.34)
    wall(u,.12,u,1.51,u===l?right:left).fixture(1.31,1.39,.03,2.51,-.037,.046,metal)
  }
  frontage.fixture(plan.lobbyLeft,plan.lobbyRight,3.10,3.35,-.32,.075,ivory,21,1)

  const tread=(plan.landing-plan.firstStep)/4
  for(let i=0;i<4;i++) {
    const a=plan.firstStep+tread*i,b=a+tread,y=alumniStepOffset((a+b)*.5)
    block(plan.lobbyLeft,plan.lobbyRight,a,b,-1.11,y,trim)
  }
  deck(plan.lobbyLeft,plan.lobbyRight,plan.landing,plan.lobbyBack,.004,paving,up,kuSidewalkPavers)
  deck(plan.lobbyLeft,plan.lobbyRight,0,plan.lobbyBack,3.18,cream,down,6)
  block(plan.lobbyLeft-.16,plan.lobbyLeft,0,plan.lobbyBack,0,3.19,ivory)
  block(plan.lobbyRight,plan.lobbyRight+.16,0,plan.lobbyBack,0,3.19,ivory)
  block(plan.lobbyLeft,plan.lobbyRight,plan.lobbyBack,plan.lobbyBack+.13,0,3.19,darkWood)
  block(alumniDesk.left,alumniDesk.right,alumniDesk.near,alumniDesk.far,0,1.05,darkWood,6)
  block(alumniDesk.left-.032,alumniDesk.right+.032,alumniDesk.near-.03,alumniDesk.far+.035,1.05,1.12,cream)
  for(const y of [3.22,4.24,5.28]) deck(plan.lobbyLeft+.35,plan.lobbyRight-.35,y,y+.11,3.166,white,down,6)
}

export function drawAlumniForecourt(batch:GeometryBatch,geo:Geography,pave:Pave) {
  const ground=(x:number,z:number)=>geo.meshHeight(x,z)
  const at=(u:number,d:number,y:number):Vertex=>{
    const [x,z]=alumniPoint(u,d)
    return [x,y,z]
  }
  const pad=(l:number,r:number,a:number,b:number,lift:number,ink:Color,kind=kuSidewalkPavers)=>
    pave([alumniPoint(l,a),alumniPoint(r,a),alumniPoint(r,b),alumniPoint(l,b)],lift,ink,kind)
  pad(-15.6,34.4,-30.57,-6.29,.227,asphalt,kuRoadAsphalt)
  pad(-15.6,0,-6.32,4.43,.223,asphalt,kuRoadAsphalt)
  pad(-2.27,34.9,-7.75,-6.31,.232,paving)
  pad(12.95,25.14,-9.16,-6.30,.237,paving)
  pad(8.18,31.1,-35.1,-30.53,.214,asphalt,kuRoadAsphalt)
  const stripe=(l:number,r:number,a:number,b:number,ink=white)=>pad(l,r,a,b,ink===blue ? .255 : .246,ink,5)
  for(const [l,r,a,b,count] of [[-14.7,7.85,-29.31,-23.80,8],[4.26,19.95,-19.1,-13.49,6],
    [4.26,19.95,-13.49,-8.30,6],[22.33,32.72,-27.85,-22.71,4],[-14.55,-9.48,-18.22,-5.72,5]]) {
    if (b-a>r-l) {
      for(let i=0;i<=count;i++) stripe(l,r,a+(b-a)*i/count,a+(b-a)*i/count+.091)
      stripe(r-.09,r,a,b)
    } else {
      for(let i=0;i<=count;i++) stripe(l+(r-l)*i/count,l+(r-l)*i/count+.091,a,b)
      stripe(l,r,b-.091,b)
    }
  }
  stripe(24.89,27.44,-22.80,-22.71,blue)
  stripe(24.89,24.98,-27.85,-22.71,blue)
  stripe(27.35,27.44,-27.85,-22.71,blue)

  function rectangularFixture(l:number,r:number,a:number,b:number,y:number,head:number,tint:Color) {
    const [x,z]=alumniPoint(0,-1),[fx,fz]=alumniPoint(0,0)
    const wall=new Wall(batch,at(0,0,y),at(1,0,y),[x-fx,0,z-fz],head-y)
    wall.fixture(l,r,0,head-y,-b,-a,tint,21,1)
  }
  const slopeEdge=-15.48
  for (const [near,far] of [[-29.3,-23.7],[-20.24,-13.12],[-12.98,-6.45],[-6.28,1.4]]) {
    for (let d=near;d<far;d+=1.7) {
      const e=Math.min(d+1.7,far)
      const gradeA=ground(...alumniPoint(slopeEdge,d)),gradeB=ground(...alumniPoint(slopeEdge,e))
      for (const [y,h,tint] of [[-.12,.28,plinth],[.28,.60,limestone],[.60,.85,plinth]] as const) {
        const [ox,oz]=alumniPoint(0,0),[ex,ez]=alumniPoint(1,0)
        batch.quad(at(slopeEdge,d,gradeA+y),at(slopeEdge,e,gradeB+y),at(slopeEdge,e,gradeB+h),
          at(slopeEdge,d,gradeA+h),tint,[ex-ox,0,ez-oz],21,1,e-d,h-y)
      }
    }
  }

  const booth=alumniParkingBooth
  const bu=(booth.left+booth.right)*.5,bd=(booth.near+booth.far)*.5
  const grade=ground(...alumniPoint(bu,bd))+.14
  rectangularFixture(booth.left,booth.right,booth.near,booth.far,grade-.20,grade+.85,limestone)
  rectangularFixture(booth.left,booth.right,booth.near,booth.far,grade+.85,grade+2.19,darkGlass)
  rectangularFixture(booth.left-.10,booth.right+.10,booth.near-.12,booth.far+.12,grade+2.17,grade+2.32,trim)
  rectangularFixture(12.82,13.36,-30.01,-29.56,grade-.23,grade+1.01,amber)
  tube(batch,at(13.12,-29.83,grade+.87),at(13.12,-29.83,grade+3.17),.049,white,.038,8)
  for(const h of [1.40,2.04,2.66]) tube(batch,at(13.12,-29.83,grade+h),at(13.12,-29.83,grade+h+.28),.054,red,.052,8)
}
