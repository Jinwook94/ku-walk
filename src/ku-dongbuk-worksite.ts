import { Color } from 'three'
import { anamSign } from './anam-signs'
import type { Geography } from './geo'
import { Wall } from './gwanak-facades'
import { jongam39Normal,jongam39Point,jongam39Screens } from './ku-jongam39-layout'
import {
  dongbukApron,dongbukBoardDepth,dongbukBooth,dongbukFenceEnd,dongbukOffice,dongbukRestArea,dongbukScreenEnd,dongbukShelter,
} from './ku-dongbuk-worksite-layout'
import { kuForecourtAggregate,kuRoadAsphalt,kuRoadPaint,kuSidewalkPavers } from './ku-street-materials'
import type { GeometryBatch,Vertex } from './meshes'
import { tube } from './traffic-fixtures'

type Ground=[number,number]
type Paint=(outline:Ground[],lift:number,tint:Color,kind:number)=>void
const zinc=new Color('#a5a7a6')
const paleSteel=new Color('#babbba')
const channel=new Color('#777f80')
const shadow=new Color('#5f666a')
const white=new Color('#cac9bd')
const stain=new Color('#a69d8a')
const dirt=new Color('#9b917e')
const pavement=new Color('#a49e8e')
const glass=new Color('#566875')
const rust=new Color('#845e4f')
const blue=new Color('#54788c')
const mesh=new Color('#9a9d8f')
const wire=new Color('#717973')
const orange=new Color('#cf633f')
const cavity=new Color('#5e564c')
const pink=new Color('#c68888')
const pinkShadow=new Color('#9f7174')
const yellow=new Color('#c5a355')
const rustDeck=new Color('#8b584e')
const deckJoint=new Color('#67554b')
const granite=new Color('#9b9a8e')
const bench=new Color('#75665b')
const wood=new Color('#845f50')
const shrubTints=['#627048','#526748','#6a7650','#506246'].map(hex=>new Color(hex))
const railColors=['#d3a547','#6c9a93','#6f9059','#ca8662','#83a6a1','#c38670'].map(hex=>new Color(hex))

export function drawDongbukWorksite(batch:GeometryBatch,geo:Geography,count:number,pave:Paint) {
  const [x,z]=jongam39Point(46.1,-1.1)
  const base=geo.meshHeight(x,z)+.12
  const at=(u:number,d:number,y:number):Vertex=>{
    const [x,z]=jongam39Point(u,d)
    return [x,base+y,z]
  }
  const sloped=(u:number,d:number,y:number):Vertex=>{
    const [x,z]=jongam39Point(u,d)
    return [x,geo.meshHeight(x,z)+y,z]
  }
  const side=(left:number,near:number,right:number,far:number)=> {
    const a=at(left,near,0),b=at(right,far,0),span=Math.hypot(b[0]-a[0],b[2]-a[2])
    return new Wall(batch,a,b,[(a[2]-b[2])/span,0,(b[0]-a[0])/span],5.2)
  }
  const slab=(l:number,r:number,n:number,f:number,lift:number,pigment:Color,kind:number)=>
    pave([jongam39Point(l,n),jongam39Point(r,n),jongam39Point(r,f),jongam39Point(l,f)],lift,pigment,kind)
  const rail=(a:[number,number,number],b:[number,number,number],radius:number,tint:Color)=>
    tube(batch,at(...a),at(...b),radius,tint)
  const signs=(wall:Wall,key:Parameters<typeof anamSign>[0],width:number,height:number,center:number,y:number,out:number)=>
    wall.signFace(anamSign(key,count),width,height,center,y,out)

  const screenNear=jongam39Screens[1].near
  slab(23.07,39.14,screenNear-2.47,screenNear-.08,.185,rustDeck,4)
  for(let l=23.17;l<39.08;l+=1.14) {
    slab(l,l+.021,screenNear-2.43,screenNear-.12,.188,deckJoint,4)
    for(const d of [screenNear-1.79,screenNear-1.14,screenNear-.53]) slab(l,Math.min(l+1.14,39.12),d,d+.019,.188,deckJoint,4)
  }
  slab(23.09,39.17,screenNear-.34,screenNear-.25,.204,yellow,kuRoadPaint)
  slab(35.16,56.68,-8.81,dongbukBoardDepth+.64,.193,shadow,kuRoadAsphalt)
  slab(37.24,dongbukFenceEnd,dongbukBoardDepth,5.94,.139,dirt,kuForecourtAggregate)
  const rest=dongbukRestArea
  slab(rest.left,rest.right,rest.road+.23,rest.bed,.198,pavement,kuSidewalkPavers)
  slab(56.42,rest.right,rest.road,rest.road+.23,.219,white,21)

  const link=side(dongbukScreenEnd,screenNear,37.28,screenNear)
  link.fixture(0,link.width,.01,2.06,-.22,0,white,21)
  link.fixture(0,link.width,.025,.24,-.222,.018,stain,21)
  signs(link,'dongbukAccess',2.31,.71,link.width*.49,1.36,.019)
  const returnPanel=side(37.28,screenNear,37.28,dongbukBoardDepth)
  returnPanel.fixture(0,returnPanel.width,.006,2.03,-.16,.018,white,21)

  const gate=side(37.19,dongbukBoardDepth,dongbukFenceEnd,dongbukBoardDepth)
  const north=side(dongbukFenceEnd,dongbukBoardDepth,dongbukFenceEnd,7.54)
  north.fixture(0,north.width,.015,3.17,-.14,.011,white,21)
  north.fixture(0,north.width,.05,.24,-.15,.026,stain,21)
  for(let u=.51;u<north.width-.13;u+=.68)
    north.fixture(u,u+.018,.13,3.14,-.015,.038,paleSteel,21)
  for(const height of [.28,1.43,2.59,3.18]) north.fixture(0,north.width,height-.027,height+.028,-.018,.059,channel)
  gate.fixture(0,gate.width,.015,.42,-.15,.024,zinc,21)
  for(let u=.14;u<gate.width;u+=1.81) {
    gate.fixture(u-.026,u+.029,.034,2.31,-.04,.068,channel)
    if(u+1.61>=gate.width) continue
    gate.face([[u,.43],[u+1.61,2.21],[u+1.61,2.16],[u,.38]],.026,wire)
  }
  for(const height of [.45,1.36,2.22]) gate.fixture(0,gate.width,height-.025,height+.025,-.042,.055,channel)
  for(let s=37.34;s<dongbukFenceEnd;s+=.215) rail([s,dongbukBoardDepth,.459],[s,dongbukBoardDepth,2.20],.007,mesh)
  for(const [u,key] of [[1.55,'dongbukCaution'],[4.58,'dongbukProtective'],[8.88,'dongbukCaution']] as const) {
    gate.fixture(u-.49,u+.49,1.68,2.205,.023,.082,yellow)
    signs(gate,key,.94,.47,u,1.945,.087)
  }

  const container=(l:number,r:number,n:number,f:number,low:number,top:number)=>{
    const front=side(l,n,r,n),end=side(r,n,r,f)
    front.fixture(0,r-l,low,top,n-f,.016,zinc,21)
    for(const wall of [front,end]) {
      for(let u=.21;u<wall.width-.18;u+=.31) wall.fixture(u,u+.027,low+.102,top-.10,.016,.069,paleSteel,21)
      for(const y of [low+.04,top-.054]) wall.fixture(0,wall.width,y-.037,y+.036,-.017,.10,channel,21)
      for(const u of [.026,wall.width-.11]) wall.fixture(u,u+.095,low,top,-.02,.115,channel,21)
    }
    return {front,end}
  }

  const lower=container(39.76,48.75,-1.52,5.66,.16,2.58)
  lower.front.fixture(.82,1.85,.23,2.12,.072,.139,channel,21)
  lower.front.fixture(.906,1.777,.27,2.073,.131,.163,zinc,21)
  signs(lower.front,'dongbukNotice',.67,.72,1.34,1.52,.171)
  lower.front.fixture(2.48,3.61,.86,1.81,.074,.135,paleSteel)
  lower.front.surface(2.56,3.53,.95,1.72,glass,.139,22,3.13)
  lower.front.fixture(3.02,3.08,.94,1.73,.135,.159,paleSteel)
  lower.front.fixture(4.30,5.20,.20,2.18,.068,.144,shadow,21)

  const office=dongbukOffice
  const upper=container(office.left,office.right,office.near,office.far,office.base,office.top)
  upper.front.fixture(.22,1.23,2.64,4.83,.089,.152,channel,21)
  upper.front.surface(.30,1.15,2.70,4.76,shadow,.157,21)
  upper.front.surface(.38,1.07,3.84,4.61,glass,.164,22,3.13)
  upper.front.fixture(.98,1.032,3.41,3.55,.149,.186,paleSteel)
  for(const u of [1.35,3.40,5.06]) {
    upper.end.fixture(u,u+.91,3.29,4.32,.073,.155,paleSteel,21)
    upper.end.surface(u+.079,u+.84,3.37,4.24,glass,.164,22,3.13)
    upper.end.fixture(u+.43,u+.467,3.33,4.25,.158,.183,paleSteel)
  }

  const landingLeft=office.left-1.29,landingRight=office.left+1.39,landingNear=-2.91,landingFar=-1.25
  const landing=side(landingLeft,landingNear,landingRight,landingNear)
  landing.fixture(0,landing.width,2.69,2.80,landingNear-landingFar,.048,channel)
  landing.ramp(-.14,landing.width+.16,-1.83,.14,5.19,4.94,zinc)
  for(const u of [landingLeft+.06,landingRight-.14]) {
    rail([u,landingNear,2.79],[u,landingNear,4.96],.035,rust)
    rail([u,landingNear,2.80],[u,landingNear,3.69],.027,blue)
  }
  for(const y of [3.19,3.68]) rail([landingLeft,landingNear,y],[landingRight,landingNear,y],.031,blue)
  const bottom=office.right+1.09,steps=13,rise=2.69/steps,run=(bottom-landingRight)/steps
  const flight=side(landingRight,landingNear,bottom,landingNear)
  for(let i=0;i<steps;i++) {
    const y=2.69-i*rise
    flight.fixture(i*run,(i+1)*run,y-.044,y,-1.07,-.045,channel,21)
    flight.surface(i*run,(i+1)*run,y-.043,y-.021,paleSteel,-.040,6)
  }
  for(const d of [landingNear+.035,landingNear+1.08]) {
    rail([landingRight,d,2.68],[bottom,d,0],.032,channel)
    rail([landingRight,d,3.70],[bottom,d,1.01],.031,blue)
    for(let i=0;i<=steps;i+=3) rail([landingRight+run*i,d,2.69-rise*i],[landingRight+run*i,d,3.70-rise*i],.022,blue)
  }

  const booth=dongbukBooth
  const tent=side(booth.left,booth.near,booth.right,booth.near)
  tent.fixture(0,tent.width,.13,1.75,booth.near-booth.far,.01,pinkShadow,21)
  tent.fixture(.12,tent.width-.11,.20,1.61,-.032,.019,glass,21)
  for(const u of [.11,(tent.width-.08)*.5,tent.width-.13]) tent.fixture(u,u+.065,.16,1.72,-.023,.043,pink,21)
  const peak=at((booth.left+booth.right)*.5,(booth.near+booth.far)*.5,booth.top)
  const corners=[at(booth.left-.05,booth.near-.05,1.712),at(booth.right+.05,booth.near-.05,1.712),
    at(booth.right+.05,booth.far+.04,1.712),at(booth.left-.05,booth.far+.04,1.712)]
  for(const [i,corner] of corners.entries()) batch.tri(corner,corners[(i+1)%4],peak,pink,[0,1,0],6)

  const {left,right,near,far,height}=dongbukApron
  const barrierWidth=1.26
  for(let l=left,i=0;l<right-.21;l+=barrierWidth,i++) {
    const r=Math.min(l+barrierWidth-.022,right)
    const wall=new Wall(batch,sloped(l,near,.099),sloped(r,near,.099),jongam39Normal,height)
    const w=wall.width,tint=i%4<2?orange:white
    wall.fixture(0,w,.02,.101,near-far,.015,tint,21)
    wall.fixture(.031,w-.021,.11,height-.062,near-far+.038,-.069,tint,21)
    wall.fixture(.043,w-.034,height-.098,height-.004,near-far+.05,-.051,tint,21)
    for(const u of [w*.29,w*.68]) {
      wall.surface(u-.034,u+.034,.179,.65,stain,-.057,21)
      wall.disc(u,.459,-.056,.046,cavity)
    }
    for(const u of [.099,w-.11]) wall.fixture(u-.047,u+.043,.116,.655,-.081,-.012,tint,21)
  }
  const turn=side(56.31,-8.94,56.31,-7.18)
  turn.fixture(0,turn.width,.048,.79,-.27,.18,orange,21)
  turn.fixture(0,turn.width,.015,.084,-.31,.22,orange,21)
  const pedestrian=side(54.11,-5.75,54.77,-5.75)
  pedestrian.fixture(0,pedestrian.width,0,1.27,-.11,.06,white,21)
  signs(pedestrian,'dongbukPedestrian',.53,.79,.33,.74,.069)

  for(const [wall,depth] of [[side(57.15,.79,67.93,.79),1.53],[side(65.46,-.22,67.93,-.22),1.02]] as const) {
    wall.fixture(0,wall.width,.03,1.09,-depth,0,granite,21)
    wall.fixture(-.052,wall.width+.052,1.064,1.132,-depth-.035,.035,paleSteel,21)
    for(let row=0;row<4;row++) {
      const y=.10+row*.238
      wall.surface(0,wall.width,y,y+.011,stain,.02,6)
      for(let u=.21+(row%2)*.31;u<wall.width-.12;u+=.66)
        wall.surface(u,u+.011,y,y+.237,stain,.02,6)
    }
  }
  const bed=side(57.02,.56,66.24,.56)
  for(let u=.42,i=0;u<bed.width-.34;u+=.46,i++) {
    const tint=shrubTints[i%shrubTints.length]
    bed.round(u,.27,.13,.49+(i%4)*.078,.33,.30,tint,shrubTints[(i+1)%shrubTints.length])
    bed.round(u+.13,.15,.32,.77+(i%3)*.06,.22,.17,tint)
  }
  for(const [u,d,y] of [[65.82,.34,.13],[67.56,.62,.25],[58.73,1.26,1.04]] as const) {
    const shrub=side(u-.62,d,u+.62,d)
    shrub.round(.62,0,y,y+.91,.45,.53,shrubTints[1],shrubTints[2])
    shrub.round(.61,-.035,y+.65,y+1.22,.51,.17,shrubTints[0],shrubTints[3])
  }

  for(const [i,tint] of railColors.entries()) {
    const u=55.81+i*.87
    rail([u,.72,.10],[u,.72,1.73+(i%3)*.16],.073,tint)
  }
  rail([55.68,.80,2.23],[61.54,.80,2.23],.090,wood)
  for(const u of [55.79,61.35]) rail([u,.80,.02],[u,.80,2.29],.062,wood)

  const canopy=dongbukShelter
  for(const u of [canopy.left,canopy.right]) for(const d of [canopy.near,canopy.far])
    rail([u,d,.085],[u,d,canopy.height],.056,wood)
  const shade=side(canopy.left,canopy.near,canopy.right,canopy.near)
  shade.fixture(0,shade.width,2.37,2.49,-.105,.059,wood,21)
  shade.ramp(.012,shade.width-.013,canopy.near-canopy.far,0,2.41,2.29,zinc)
  for(let u=.12;u<shade.width;u+=.48)
    rail([canopy.left+u,canopy.near,2.39],[canopy.left+u,canopy.far,2.46],.028,wood)
  const seat=side(64.41,-1.79,64.41,-.27)
  seat.fixture(0,seat.width,.397,.456,-.49,0,bench,21)
  seat.fixture(.08,.24,.092,.407,-.41,-.063,channel)
  seat.fixture(seat.width-.24,seat.width-.08,.092,.407,-.41,-.063,channel)
}
