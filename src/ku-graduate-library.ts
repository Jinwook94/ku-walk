import { Color } from 'three'
import type { Geography } from './geo'
import type { GeometryBatch, Normal, Vertex } from './meshes'
import { Wall } from './gwanak-facades'
import { kuSidewalkPavers } from './ku-street-materials'
import {
  graduateLibraryDatum, graduateLibraryPoint, graduatePorch, graduatePortals, graduateTower,
} from './ku-graduate-library-layout'

const stone = new Color('#aba598')
const quoin = new Color('#a0998c')
const carved = new Color('#c1b7a4')
const recess = new Color('#777265')
const vault = new Color('#777267')
const wood = new Color('#50483e')
const sash = new Color('#353b38')
const glass = new Color('#3e5356')
const roughGranite = 8.2
const slate = new Color('#555960')
const up:Normal = [0,1,0]
const down:Normal = [0,-1,0]

function gothicHeight(x:number,half:number,shoulder:number,tip:number) {
  const t=Math.abs(x)/half
  return shoulder+(tip-shoulder)*Math.sqrt(Math.max(0,1-(.56+.44*t)**2))/Math.sqrt(1-.56**2)
}

function gothicOpening(wall:Wall,center:number,half:number,sill:number,shoulder:number,tip:number,depth:number,glazed:boolean) {
  const left=center-half,right=center+half
  const trim=Math.min(.22,half*.26)
  wall.fixture(left-trim,left,sill,shoulder,-depth,.065,carved,21,1)
  wall.fixture(right,right+trim,sill,shoulder,-depth,.065,carved,21,1)
  if(glazed) {
    wall.entrance(left,right,sill,shoulder,depth,recess,carved)
    wall.glass(left+.03,right-.03,sill+.032,shoulder,glass,2,-depth+.017,.32)
    wall.fixture(left-trim-.05,right+trim+.05,sill-.15,sill-.031,-.29,.15,carved,21,1)
  }
  for(let i=0;i<12;i++) {
    const a=left+2*half*i/12,b=left+2*half*(i+1)/12
    const ya=gothicHeight(a-center,half,shoulder,tip),yb=gothicHeight(b-center,half,shoulder,tip)
    wall.face([[a,ya+trim],[b,yb+trim],[b,tip+trim+.08],[a,tip+trim+.08]],0,stone,21,roughGranite)
    wall.face([[a,ya],[b,yb],[b,yb+trim],[a,ya+trim]],.068,carved,21,1)
    if(glazed) wall.face([[a,shoulder-.015],[b,shoulder-.015],[b,yb],[a,ya]],-depth+.018,glass,22,.38)
    else {
      for (const inset of [.045,.11,.173]) {
        wall.face([[a,ya+inset],[b,yb+inset],[b,yb+inset+.021],[a,ya+inset+.021]],.073,recess,6)
      }
      wall.face([[a,ya-.085],[b,yb-.085],[b,yb],[a,ya]],-depth,recess,21,1)
    }
  }
  if(glazed) wall.fixture(center-.048,center+.048,sill,tip-.11,-depth,.016,carved,21,1)
}

function rectangularWindow(wall:Wall,center:number,half:number,bottom:number,head:number) {
  const a=center-half,b=center+half
  wall.fixture(a-.08,b+.08,bottom-.08,head+.10,-.12,.047,carved,21,1)
  wall.glass(a,b,bottom,head,glass,2,.059,.29)
  wall.fixture(a-.15,b+.15,bottom-.145,bottom-.035,-.1,.105,carved,21,1)
}

export function drawGraduateLibrary(batch:GeometryBatch,geo:Geography,sign:number) {
  const terrain=(x:number,z:number)=>geo.meshHeight(x,z)
  const base=graduateLibraryDatum(terrain)
  const world=(u:number,d:number,y:number):Vertex=>{
    const [x,z]=graduateLibraryPoint(u,d)
    return [x,base+y,z]
  }
  const [ox,oz]=graduateLibraryPoint(0,0)
  const normal=(u:number,d:number):Normal=>{
    const [x,z]=graduateLibraryPoint(u,d)
    const length=Math.hypot(x-ox,z-oz)
    return [(x-ox)/length,0,(z-oz)/length]
  }
  const front=normal(0,-1),back=normal(0,1),west=normal(-1,0),east=normal(1,0)
  const wall=(u:number,d:number,v:number,e:number,n:Normal,h:number)=>
    new Wall(batch,world(u,d,0),world(v,e,0),n,h)
  const deck=(l:number,r:number,a:number,b:number,y:number,color:Color, kind=21,n=up)=>
    batch.quad(world(l,a,y),world(r,a,y),world(r,b,y),world(l,b,y),color,n,kind,1,r-l,b-a)
  const block=(l:number,r:number,a:number,b:number,low:number,high:number,color:Color,kind=21)=>
    wall(0,0,1,0,front,graduateTower.top).fixture(l,r,low,high,-b,-a,color,kind,1)

  function crenellations(face:Wall,datum:number,step:number) {
    const count=Math.max(1,Math.round(face.width/step))
    for(let i=0;i<count;i++) {
      const a=(i+.13)*face.width/count,b=(i+.65)*face.width/count
      face.fixture(a,b,datum,datum+.48,-.17,.19,quoin,21,roughGranite)
      face.fixture(a-.04,b+.04,datum+.45,datum+.53,-.21,.22,carved,21,1)
    }
  }

  function portalFace(face:Wall,door:number) {
    const {width:w}=face,h=graduateTower.wallTop,left=door-graduatePortals.half,right=door+graduatePortals.half
    face.surface(0,left,-.76,4.15,stone,0,21,roughGranite)
    face.surface(right,w,-.76,4.15,stone,0,21,roughGranite)
    gothicOpening(face,door,graduatePortals.half,0,2.31,3.88,.67,false)
    face.fixture(0,w,4.12,4.35,-.09,.23,carved,21,1)
    face.surface(0,w,4.35,h,stone,0,21,roughGranite)
    const count=w>10.5 ? 5 : 4
    const spacing=(w-2.24)/count
    for(let i=0;i<count;i++) {
      const x=1.12+(i+.5)*spacing
      rectangularWindow(face,x,spacing*.286,4.52,6.80)
      const half=spacing*.35
      face.surface(x-half,x+half,7.13,9.96,recess,.024,21,1)
      gothicOpening(face,x,half,7.13,8.85,9.55,-.042,true)
      rectangularWindow(face,x,spacing*.29,10.98,12.94)
      rectangularWindow(face,x,spacing*.245,14.15,16.06)
      face.fixture(x-spacing*.489,x-spacing*.445,4.34,9.91,-.06,.16,carved,21,1)
    }
    for(const y of [6.92,10.15,13.48,17.33]) face.fixture(0,w,y,y+.14,-.1,.16,carved,21,1)
    crenellations(face,h,1.35)
  }

  const tower=graduateTower
  portalFace(wall(tower.left,0,tower.right,0,front,tower.wallTop),graduatePortals.front-tower.left)
  portalFace(wall(tower.right,0,tower.right,tower.back,east,tower.wallTop),graduatePortals.side)
  for(const face of [wall(tower.left,0,tower.left,tower.back,west,tower.wallTop),
    wall(tower.left,tower.back,tower.right,tower.back,back,tower.wallTop)]) {
    face.surface(0,face.width,-.75,tower.wallTop,stone,0,21,roughGranite)
    for(let u=2;u<face.width-1;u+=1.85) for(const y of [5.10,8.42,11.6,14.56]) rectangularWindow(face,u,.34,y,y+1.55)
    crenellations(face,tower.wallTop,1.38)
  }
  deck(tower.left,tower.right,0,tower.back,tower.wallTop-.07,slate,6)

  // Three visible octagonal turrets and the inner tower corner rise above the parapet.
  for(const [u,d,r] of [[-8.77,-.20,1.47],[1.63,.07,1.49],[1.63,10.29,1.48],[-8.67,11.62,1.30]]) {
    const ring=Array.from({length:8},(_,i)=>{
      const angle=(i+.5)*Math.PI/4
      return [u+r*Math.cos(angle),d+r*Math.sin(angle)] as const
    })
    for(const [[a,b],[c,e]] of ring.map((p,i)=>[p,ring[(i+1)%ring.length]] as const)){
      const turret=wall(a,b,c,e,normal((a+c)/2-u,(b+e)/2-d),tower.top)
      turret.surface(0,turret.width,-.75,tower.top,quoin,0,21,roughGranite)
      for(const y of [4.27,8.72,13.03,17.13]) turret.fixture(-.04,turret.width+.04,y,y+.13,-.11,.14,carved,21,1)
      const x=turret.width*.5
      if(turret.normal[0]+turret.normal[2]>-.23) for(const y of [3.16,6.59,10.77,15.63,17.98]) rectangularWindow(turret,x,.15,y,y+.91)
      crenellations(turret,tower.top,.70)
      batch.tri(world(u,d,tower.top-.04),world(a,b,tower.top-.04),world(c,e,tower.top-.04),slate,up,6)
    }
  }

  function plainWing(face:Wall,h:number,rows:readonly number[]) {
    face.surface(0,face.width,-2.6,h,stone,0,21,roughGranite)
    const bays=Math.max(1,Math.round(face.width/2.29))
    for(let i=0;i<bays;i++) {
      const x=(i+.5)*face.width/bays
      for(const y of rows) rectangularWindow(face,x,.43,y,y+1.34)
    }
    for(const y of [1.27,4.63,7.51,h-.16]) face.fixture(0,face.width,y,y+.145,-.12,.13,carved,21,1)
  }

  const southLeft=-46.85,southRight=-8.90,southFront=-.76,southBack=13.44,southTop=11.91
  plainWing(wall(southLeft,southFront,southRight,southFront,front,southTop),southTop,[1.73,4.88,7.77,10.10])
  plainWing(wall(southLeft,southBack,southRight,southBack,back,southTop),southTop,[1.73,4.88,7.77,10.10])
  plainWing(wall(southLeft,southFront,southLeft,southBack,west,southTop),southTop,[1.73,4.88,7.77,10.10])
  deck(southLeft,southRight,southFront,southBack,southTop,slate,6)

  const libraryLeft=-11.88,libraryRight=.28,libraryNear=12.64,libraryEnd=44.74,wingTop=12.66
  const bayFace=wall(libraryRight,libraryNear,libraryRight,libraryEnd,east,wingTop)
  const bays=8,span=bayFace.width/bays
  for(let i=0;i<bays;i++) {
    const low=i*span,high=(i+1)*span,x=(low+high)*.5,half=1.16,a=x-half,b=x+half
    bayFace.surface(low,high,-.9,5.17,stone,0,21,roughGranite)
    bayFace.surface(low,a,5.17,wingTop,stone,0,21,roughGranite)
    bayFace.surface(b,high,5.17,wingTop,stone,0,21,roughGranite)
    gothicOpening(bayFace,x,half,5.18,8.14,10.21,.36,true)
    bayFace.surface(a,b,10.50,wingTop,stone,0,21,roughGranite)
    rectangularWindow(bayFace,x,.66,1.33,4.05)
    bayFace.fixture(low+.035,low+.43,-.80,11.98,-.14,.48,quoin,21,roughGranite)
    bayFace.fixture(low-.06,low+.49,1.32,1.56,-.18,.52,carved,21,1)
    bayFace.fixture(low-.05,low+.51,5.12,5.33,-.15,.52,carved,21,1)
    bayFace.fixture(low+.08,low+.37,11.97,13.35,-.17,.42,carved,21,1)
  }
  for(const y of [1.15,4.87,11.31,12.52]) bayFace.fixture(0,bayFace.width,y,y+.14,-.13,.24,carved,21,1)
  crenellations(bayFace,wingTop,2.05)

  plainWing(wall(libraryLeft,libraryNear,libraryLeft,54.70,west,wingTop),wingTop,[2.16,5.28,8.62,10.66])
  function pitchedRoof(l:number,r:number,a:number,b:number,eaves:number,rise:number) {
    const ridge=(l+r)*.5
    const n=(side:number):Normal=>{
      const horizontal=normal(side,0),slope=2*rise/(r-l),length=Math.hypot(1,slope)
      return [horizontal[0]*slope/length,1/length,horizontal[2]*slope/length]
    }
    batch.quad(world(l,a,eaves),world(ridge,a,eaves+rise),world(ridge,b,eaves+rise),world(l,b,eaves),slate,n(-1),2)
    batch.quad(world(ridge,a,eaves+rise),world(r,a,eaves),world(r,b,eaves),world(ridge,b,eaves+rise),slate,n(1),2)
  }
  pitchedRoof(libraryLeft,libraryRight,libraryNear,libraryEnd,wingTop-.11,2.65)

  // The end pavilion has a cross gable and a three-light projecting oriel.
  const endL=-9.48,endR=2.07,endNear=44.65,endFar=55.27,endTop=14.18
  const gable=wall(endR,endNear,endR,endFar,east,endTop)
  gable.surface(0,gable.width,-1.05,endTop,stone,0,21,roughGranite)
  const mid=gable.width/2
  gable.face([[0,endTop],[gable.width,endTop],[mid,endTop+3.07],[mid-.025,endTop+3.07]],0,stone,21,roughGranite)
  for(const u of [mid-1.26,mid,mid+1.26]) {
    rectangularWindow(gable,u,.44,1.17,4.02)
    rectangularWindow(gable,u,.37,12.08,13.71)
  }
  gable.fixture(mid-2.17,mid+2.17,5.02,11.16,-.21,.83,carved,21,1)
  gable.fixture(mid-2.33,mid+2.33,4.94,5.25,-.30,.91,carved,21,1)
  const oriel=wall(endR+.84,endNear,endR+.84,endFar,east,endTop)
  for(const u of [mid-1.28,mid,mid+1.28]) gothicOpening(oriel,u,.52,5.49,8.96,10.17,-.032,true)
  for(const u of [.30,gable.width-.53]) {
    gable.fixture(u-.32,u+.32,-.67,endTop+.83,-.24,.51,quoin,21,roughGranite)
    gable.fixture(u-.22,u+.22,endTop+.81,endTop+1.48,-.18,.42,carved,21,1)
    gable.fixture(u-.10,u+.10,endTop+1.48,endTop+1.74,-.08,.26,carved,21,1)
  }
  plainWing(wall(endL,endFar,endR,endFar,back,endTop),endTop,[1.55,5.03,8.41,11.49])
  plainWing(wall(endL,54.70,endL,57.72,west,wingTop),wingTop,[2.16,5.28,8.62,10.66])
  plainWing(wall(endL,57.72,-.61,57.72,back,wingTop),wingTop,[2.16,5.28,8.62,10.66])
  deck(endL,-.61,55.27,57.72,wingTop,slate,6)
  const endWest=wall(endL,endNear,endL,endFar,west,endTop)
  endWest.surface(0,endWest.width,wingTop-.08,endTop,stone,0,21,roughGranite)
  endWest.face([[0,endTop],[endWest.width,endTop],[mid,endTop+3.07],[mid-.025,endTop+3.07]],0,stone,21,roughGranite)
  const pavilionSouth=wall(libraryRight,libraryEnd,endR,libraryEnd,front,endTop)
  pavilionSouth.surface(0,pavilionSouth.width,-.9,endTop,stone,0,21,roughGranite)
  const gableRidge=(endNear+endFar)*.5
  for(const [a,b,yA,yB,n] of [[endNear,gableRidge,endTop,endTop+3.07,front],[gableRidge,endFar,endTop+3.07,endTop,back]] as const){
    const slope=3.07/(gableRidge-endNear),scale=Math.hypot(1,slope)
    batch.quad(world(endL,a,yA),world(endR,a,yA),world(endR,b,yB),world(endL,b,yB),slate,[n[0]*slope/scale,1/scale,n[2]*slope/scale],2)
  }

  const porch=graduatePorch
  deck(porch.left,porch.right,porch.front,porch.back,.003,carved,21)
  deck(porch.left,porch.right,porch.front,porch.back,4.0,vault,21,down)
  block(porch.left-.10,porch.left,porch.front,porch.back,0,4.02,vault)
  block(porch.left,porch.right,porch.back,porch.back+.14,0,4.03,vault)
  const inside=wall(porch.left,porch.back-.015,porch.right,porch.back-.015,front,4.03)
  const door=inside.width*.47
  inside.fixture(door-1.05,door+1.05,0,2.44,-.018,.10,wood,6)
  inside.fixture(door-.026,door+.026,.14,2.33,.099,.13,sash)
  inside.glass(door-.97,door+.97,.82,2.33,glass,3,.137,.21)

  const marker = wall(-.13,-2.06,1.74,-2.06,front,1.0)
  const markerBase=terrain(...graduateLibraryPoint(.80,-2.06))-base
  marker.fixture(0,marker.width,markerBase-.06,markerBase+.72,-.24,.065,carved,21,1)
  marker.fixture(-.023,marker.width+.023,markerBase+.707,markerBase+.738,-.26,.086,carved,21,1)
  marker.signFace(sign,1.47,.34,marker.width*.5,markerBase+.435,.073)

  const stairHalf=graduatePortals.half+.31
  for(let tread=0;tread<4;tread++) {
    const a=tread*.37,b=Math.min(1.43,a+.37),y=-tread*.105
    block(graduatePortals.front-stairHalf,graduatePortals.front+stairHalf,-b,-a,-.55,y,carved)
    block(porch.right+a,porch.right+b,graduatePortals.side-stairHalf,graduatePortals.side+stairHalf,-.55,y,carved)
  }
  deck(porch.right+1.43,porch.right+2.4,graduatePortals.side-stairHalf,graduatePortals.side+stairHalf,-.315,carved,kuSidewalkPavers)
}

export function graduateLibraryPaving(pave:(outline:[number,number][],lift:number,ink:Color,kind:number)=>void) {
  const tarmac = new Color('#8d8a84')
  const paved = new Color('#aaa69c')
  const ribbon = (l:number,r:number,a:number,b:number,lift:number,ink:Color) =>
    pave([graduateLibraryPoint(l,a),graduateLibraryPoint(r,a),
      graduateLibraryPoint(r,b),graduateLibraryPoint(l,b)],lift,ink,kuSidewalkPavers)
  // The forecourt wraps around the turret and carries on past the reading-room wing.
  ribbon(-12.5,8.8,-6.23,-1.05,.172,paved)
  ribbon(3.04,7.56,-1.12,13.63,.173,paved)
  ribbon(7.52,12.33,-1.14,44.54,.159,tarmac)
  ribbon(7.52,13.31,44.49,57.68,.169,tarmac)
  ribbon(2.78,7.55,43.15,55.62,.188,paved)
}
