import { solbatFourUtility, solbatOneStreetAxis, solbatTwoStreetAxis, solbatTwoUtility } from './naks-shop-layout'
import { solbatPole } from './naks-station-layout'
import { Color } from 'three'
import type { Geography } from './geo'
import type { GeometryBatch, Normal, Vertex } from './meshes'
import { naksLabelKeys, naksLabels, neighborhoodLabels } from './neighborhood-labels'
import { ganggamchanLampPosition, ganggamchanLampRadius, ganggamchanPoleRadius, naksExitSixRubberPosts, naksDaangnRack, naksAlleyDirection, naksAlleyOrigin, naksAlleyWall, naksEightEastCurb, naksExit8Hedge, naksExit8MirrorPole, naksExit8SignPole, naksExitSixBollards, naksExitSixCurb, naksExitSixCurbSpan, naksExitSixTreeBeds, naksExitSixUtility, naksExitTwoBollards, naksExitTwoBox, naksExitTwoForecourt, naksExitTwoLamp, naksFuelCenter, naksFuelDirection, naksFuelParcel, naksFuelPumps, naksNorthForecourt, naksNorthVentPositions, naksVillageStops } from './naks-station-layout'
import { Site } from './sadang-landmarks'
import { naksFuelServices } from './naks-fuel-service'
import { naksStreetLift } from './naks-lift-layout'
import { naks244Bollards, naks244CafeCorner, naks244Median, naks244MedianRail, naks244SignPole, naks244UtilityPole, naks246SignPole, naksExitOneTreeBed, naksExitThreeAxis, naksExitThreeBlocks, naksExitThreeForecourt, naksExitThreePlanters, naksExitThreeRail, naksSeaAnchor, naksSeaForecourt, naksSeaShelter, naksSeaSpeedPost } from './naks-station-layout'

type Ground = [number,number]
type Pave = (polygon:Ground[],height:number,color:Color,kind:number) => void
type Label = keyof typeof naksLabels
const tint=(hex:string)=>new Color(hex)
const white=tint('#ecece1'), paper=tint('#a3a39c'), dark=tint('#323b3a'), asphalt=tint('#63635e')
const stainless=tint('#949a92'), gold=tint('#e6aa24'), yellow=tint('#c6a14e'), curb=tint('#9e9b91')
const teal=tint('#087d80'), fascia=tint('#147d8d'), pale=tint('#ced5d2'), green=tint('#2b6651')
const smoke=tint('#465152'), tile=tint('#292d30'), slate=tint('#44494b'), rubber=tint('#212622')
const redBrick=tint('#967359'), concreteFrame=tint('#b0aba1')
const up:Normal=[0,1,0]
const sign=(offset:number,key:Label)=>offset+neighborhoodLabels.length+naksLabelKeys.indexOf(key)

function board(site:Site,offset:number,key:Label,u:number,v:number,y:number) {
  const {width,height}=naksLabels[key]
  site.front(u-width*.5,u+width*.5,v,y-height*.5,y+height*.5,white,15,sign(offset,key),1)
}

function rectangle(site:Site,a:number,b:number,c:number,d:number) {
  return [site.ground(a,c),site.ground(b,c),site.ground(b,d),site.ground(a,d)]
}

function groundLine(batch:GeometryBatch,geo:Geography,a:Ground,b:Ground,width:number,height:number,color:Color,bottom=-.02) {
  const distance=Math.hypot(b[0]-a[0],b[1]-a[1])
  const nx=(b[1]-a[1])/distance*width*.5, nz=(a[0]-b[0])/distance*width*.5
  const subdivisions=Math.ceil(distance/2.6)
  const at=(i:number,side:number,lift:number):Vertex=>{
    const x=a[0]+(b[0]-a[0])*i/subdivisions+nx*side
    const z=a[1]+(b[1]-a[1])*i/subdivisions+nz*side
    return [x,geo.meshHeight(x,z)+lift,z]
  }
  for(let i=0;i<subdivisions;i++) {
    const a0=at(i,-1,height),a1=at(i,1,height),b0=at(i+1,-1,height),b1=at(i+1,1,height)
    batch.quad(a0,b0,b1,a1,color,up,6,0,distance/subdivisions,width)
    batch.quad(a0,at(i,-1,bottom),at(i+1,-1,bottom),b0,color,[-nx*2/width,0,-nz*2/width],6)
    batch.quad(b1,at(i+1,1,bottom),at(i,1,bottom),a1,color,[nx*2/width,0,nz*2/width],6)
  }
}

export function naksFuelCanopy(batch:GeometryBatch,geo:Geography,offset:number) {
  const [x,z]=naksFuelCenter
  const [c,s]=naksFuelDirection
  const level=geo.meshHeight(x,z)
  const station=new Site(batch,x,z,level,c,s)
  station.box(-8.18,8.18,-8.17,8.17,5.24,5.65,teal)
  station.box(-8.38,8.38,-8.29,8.29,5.60,5.72,pale,20)
  station.box(-8.27,8.27,-8.27,-8.05,4.99,5.59,fascia)
  station.box(-8.27,-8.05,-8.27,8.27,4.99,5.59,teal)
  station.box(8.05,8.27,-8.27,8.27,4.99,5.59,teal)
  station.box(-8.12,8.12,-8.06,8.03,4.94,5.02,pale,20)
  board(station,offset,'fuel',-3.40,-8.283,5.29)
  station.front(-8.21,8.21,-8.275,5.534,5.566,tint('#acd8e0'),34,.63)
  const [lx,lz]=station.ground(-8.275,0)
  board(new Site(batch,lx,lz,level,s,-c),offset,'fuelSide',-3.80,-.012,5.28)
  const [rx,rz]=station.ground(8.276,0)
  const exitSide=new Site(batch,rx,rz,level,-s,c)
  board(exitSide,offset,'fuelSide',2.73,-.011,5.28)
  exitSide.front(-8.20,8.20,-.007,5.534,5.566,tint('#acd8e0'),34,.63)
  for (const u of naksFuelPumps) {
    for (const v of [-1.58,1.58]) {
      station.column(u,v,-.39,4.96,.182,teal)
      station.column(u,v,-.27,.53,.235,stainless)
      station.column(u+.62,v,-.24,.79,.052,gold)
      station.column(u-.62,v,-.24,.79,.052,gold)
    }
    station.box(u-.56,u+.56,-2.14,2.14,-.35,.13,curb,20)
    station.box(u-.45,u+.45,-.54,.54,.12,1.57,pale,20)
    station.box(u-.40,u+.40,-.53,.53,1.49,1.63,teal)
    for (const v of [-.548,.548]) station.box(u-.31,u+.31,v-.015,v+.015,.97,1.41,dark)
    station.box(u-.34,u+.34,-.55,-.528,1.22,1.35,tint('#758888'))
    for(const side of [-1,1]) {
      const hose=[[-.445,1.28],[-.57,.89],[-.64,.52],[-.56,.35],[-.47,.48],[-.45,.86]]
      for(let i=1;i<hose.length;i++) {
        const [a,y]=hose[i-1],[b,h]=hose[i]
        const v=side*.36
        station.face(station.point(u+a-.029,v,y),station.point(u+a+.029,v,y),
          station.point(u+b+.029,v,h),station.point(u+b-.029,v,h),rubber,station.normal(0,side))
      }
    }
    for(const v of [-5.9,5.2]) {
      station.box(u-.62,u+.62,v-.29,v+.29,4.888,4.951,dark)
      station.face(station.point(u-.55,v-.22,4.884),station.point(u+.55,v-.22,4.884),
        station.point(u+.55,v+.22,4.884),station.point(u-.55,v+.22,4.884),white,[0,-1,0],14)
    }
  }
  naksFuelServices(station,offset)
}

function villagePole(batch:GeometryBatch,geo:Geography,x:number,z:number,offset:number,key:Label,rotation:Ground) {
  const site=new Site(batch,x,z,geo.meshHeight(x,z),...rotation)
  site.column(0,0,-.12,2.55,.041,green)
  site.box(-.375,.375,-.054,.06,2.095,2.568,green)
  board(site,offset,key,0,-.056,2.332)
  site.box(-.313,.313,-.066,.04,1.063,1.997,pale,20)
  site.front(-.274,.274,-.071,1.768,1.939,green)
  for(let i=0;i<8;i++) {
    site.front(-.249,.249,-.073,1.711-i*.075,1.724-i*.075,stainless)
  }
}

function bakeryIntersection(batch:GeometryBatch,geo:Geography,pave:Pave,offset:number) {
  const road=tint('#55575c'), sidewalk=tint('#a5a299')
  // Connect the four measured zebra crossings to the centerline pavement.
  pave([
    [-192.6,-17.45],[-162.4,-7.6],[-141.17,1.21],[-135.32,4.20],[-132.8,4.35],
    [-131.73,1.64],[-126.2,-10.1],[-121.6,-8.0],[-123.13,5.70],[-124.23,8.64],
    [-122.95,9.70],[-118.33,11.95],[-93.7,31.1],[-96.9,37.3],[-124.51,25.33],
    [-129.96,22.95],[-132.08,26.02],[-140.4,32.5],[-144.8,30.3],
    [-140.44,22.08],[-139.29,18.39],[-141.58,17.14],[-147.73,14.15],[-195.7,-11.28],
  ],.164,road,4)

  // The relocated stop sits in the paved corner outside the bakery frontage.
  pave([[-159.0,-7.7],[-143.15,-1.75],[-133.1,2.6],[-132.5,3.8],[-134.4,4.15],
    [-141.31,.87],[-158.05,-6.58]],.177,sidewalk,36)
  groundLine(batch,geo,[-159.0,-6.96],[-141.31,.88],.18,.188,curb,.158)
  groundLine(batch,geo,[-134.82,4.09],[-132.71,4.51],.18,.188,curb,.158)
  const tactileLanding=new Site(batch,-138.10,2.65,0,.895,.446)
  pave(rectangle(tactileLanding,-1.35,1.35,-.63,-.30),.194,yellow,9)

  const lane = new Site(batch,-158.3,-3.58,0,-.900,-.435)
  const letters = ['busStopPaintFirst','busStopPaintSecond'] as const
  for(const [index,key] of letters.entries()) {
    const {width,height}=naksLabels[key]
    const center=(index-.5)*1.16
    const [a,b,c,d]=rectangle(lane,center-height*.5,center+height*.5,-width*.5,width*.5)
    const at=([x,z]:Ground):Vertex=>[x,geo.meshHeight(x,z)+.207,z]
    batch.quad(at(a),at(d),at(c),at(b),white,up,37,sign(offset,key),1,1)
  }
}

export function naksStationStreet(batch:GeometryBatch,geo:Geography,pave:Pave,offset:number) {
  pave(naksFuelParcel,.074,asphalt,4)
  const access=new Site(batch,-101.0,-28.6,0,...naksFuelDirection)
  pave(rectangle(access,-9.9,5.9,-6.1,4.6),.082,asphalt,4)
  pave(rectangle(access,5.9,34.6,-3.83,4.2),.124,tint('#8c8a82'),36)
  pave(rectangle(access,6.6,30.1,-2.40,-2.13),.134,yellow,9)
  const alley=new Site(batch,...naksAlleyOrigin,0,...naksAlleyDirection)
  const paint=(l:number,r:number,from:number,to:number,pigment:Color,kind=5,lift=.192) =>
    pave(rectangle(alley,l,r,from,to),lift,pigment,kind)
  // The narrow green walking strip follows the filling-station wall to Bongcheon-ro.
  paint(1.51,4.94,3.78,48.8,tint('#436058'),4,.183)
  paint(1.44,1.54,3.78,46.1,yellow)
  paint(4.88,4.96,5.49,44.1,yellow)
  paint(-3.15,-3.05,6.12,50.08,yellow)
  paint(-5.05,-3.30,8.5,48.9,tint('#88837a'),36,.212)
  groundLine(batch,geo,alley.ground(-3.30,8.5),alley.ground(-3.30,49.0),.20,.218,curb)
  groundLine(batch,geo,alley.ground(4.89,5.8),alley.ground(4.89,46.0),.16,.208,curb)
  const roadText=(key:Label,u:number,v:number)=>{
    const {width,height}=naksLabels[key]
    const [a,b,c,d]=rectangle(alley,u-width*.5,u+width*.5,v-height*.5,v+height*.5)
    const vertex=([x,z]:Ground):Vertex=>[x,geo.meshHeight(x,z)+.205,z]
    batch.quad(vertex(b),vertex(a),vertex(d),vertex(c),white,up,37,sign(offset,key),1,1)
  }
  roadText('streetPaintBo',2.46,17.1)
  roadText('streetPaintHaeng',2.46,18.36)
  roadText('streetPaintRo',2.46,19.62)
  roadText('streetPaintLimit',-.55,20.9)
  roadText('streetPaintZone',-.54,23.18)
  for(const [u,v] of [[2.0,13.6],[-.82,28.9],[1.94,42.4]]) {
    const [x,z]=alley.ground(u,v)
    const cover=new Site(batch,x,z,geo.meshHeight(x,z)+.205)
    const steel=tint('#55524b')
    for(let i=0;i<16;i++) {
      const a=i*Math.PI/8,b=(i+1)*Math.PI/8
      batch.tri(cover.point(0,0,0),cover.point(.33*Math.cos(b),.33*Math.sin(b),0),
        cover.point(.33*Math.cos(a),.33*Math.sin(a),0),steel,up,6)
    }
    for(const l of [-.21,-.12,-.03,.06,.15]) cover.square(l,l+.026,-.198,.198,.003,dark)
  }
  bakeryIntersection(batch,geo,pave,offset)
  const wall=[alley.ground(naksAlleyWall.edge,naksAlleyWall.start),alley.ground(naksAlleyWall.edge,naksAlleyWall.end)] as const
  groundLine(batch,geo,wall[0],wall[1],.26,1.81,pale)
  groundLine(batch,geo,wall[0],wall[1],.32,1.88,teal,1.78)
  villagePole(batch,geo,...naksVillageStops.bakery,offset,'stop',[-.407,.9134])
  villagePole(batch,geo,...naksVillageStops.forecourt,offset,'school',[.897,.442])
  const [px,pz]=alley.ground(3.93,17.5)
  const pole=new Site(batch,px,pz,geo.meshHeight(px,pz),-.90,-.436)
  pole.column(0,0,-.14,6.8,.091,stainless)
  pole.box(-.202,.202,-.052,.036,1.45,1.75,gold)
  board(pole,offset,'parking',0,-.058,1.602)
  const cables=tint('#292e2e')
  for(const [u,level] of [[3.95,6.28],[3.73,5.94],[3.53,5.56]]) {
    let previous:Vertex|undefined
    for(let i=0;i<=10;i++) {
      const [x,z]=alley.ground(u-.035*i,17.5+5.36*i)
      const current:Vertex=[x,geo.meshHeight(x,z)+level-.47*Math.sin(Math.PI*i/10),z]
      if(previous) {
        const lower=([x,y,z]:Vertex):Vertex=>[x,y-.027,z]
        batch.quad(previous,current,lower(current),lower(previous),cables,[.9074,0,.4202],6)
      }
      previous=current
    }
  }
}

export function solbatFourStreet(batch:GeometryBatch,geo:Geography,pave:Pave){
  const frontage=new Site(batch,-67.8,-99.5,0,-.44359,.89623)
  const [north,south]=[-3.3,13.55]
  pave(rectangle(frontage,north,south,-.14,3.38),.145,paper,36)
  pave(rectangle(frontage,north,south,2.04,2.33),.169,yellow,9)
  const near=frontage.ground(north,3.39),far=frontage.ground(south,3.39)
  groundLine(batch,geo,near,far,.16,.187,curb,.045)
  for(const [x,z] of [[-72.6,-98.2],[-76.2,-90.5]]){
    const tree=new Site(batch,x,z,0,-.44359,.89623)
    pave(rectangle(tree,-.40,.40,-.39,.39),.174,tint('#53523d'),6)
  }
  const [px,pz]=solbatFourUtility
  const pole=new Site(batch,px,pz,geo.meshHeight(px,pz),-.44359,.89623)
  pole.column(0,0,.10,.36,.185,curb)
  pole.column(0,0,.28,7.84,.129,pale)
  pole.column(0,0,.27,1.00,.137,dark)
  for(let k=0;k<5;k++){
    const angle=(k+.12)*Math.PI*2/5
    const face=new Site(batch,px+.137*Math.cos(angle),pz+.137*Math.sin(angle),geo.meshHeight(px,pz),
      -Math.sin(angle),Math.cos(angle))
    face.front(-.065,.065,0,.37,.49,gold)
    face.front(-.065,.065,0,.62,.74,gold)
  }
  pole.box(-.17,.18,-.16,.25,2.87,3.32,stainless)
  pole.box(-.042,.043,-.04,1.04,6.12,6.21,stainless)
  pole.box(-.17,.17,.93,1.28,6.030,6.12,stainless)
  pole.square(-.123,.123,.96,1.221,6.022,white)
  for(const [level,lateral] of [[6.00,-.06],[6.24,.026],[6.53,-.08],[7.54,.04]]){
    let previous:Vertex|undefined
    for(let n=0;n<=14;n++){
      const u=n/14,d=30*u-22
      const x=px-.44359*d+lateral,z=pz+.89623*d
      const vertex:Vertex=[x,geo.meshHeight(px,pz)+level-.45*Math.sin(Math.PI*u),z]
      if(previous) {
        const lower=(v:Vertex):Vertex=>[v[0],v[1]-.026,v[2]]
        batch.quad(previous,vertex,lower(vertex),lower(previous),dark,[-.89623,0,-.44359],6)
      }
      previous=vertex
    }
  }
}

export function solbatOneStreet(batch:GeometryBatch,geo:Geography,pave:Pave){
  const face=new Site(batch,-93.7,-87.7,0,...solbatOneStreetAxis)
  const west=6.12
  pave(rectangle(face,-2.18,11.36,-.14,west),.151,paper,36)
  const a=face.ground(-2.18,west),b=face.ground(11.36,west)
  groundLine(batch,geo,a,b,.151,.203,curb,.048)
  pave(rectangle(face,-2.08,11.29,west-.29,west-.08),.175,concreteFrame,20)
  for(const [x,z,width] of [[-91.4,-80.5,.88],[-88,-86.4,.92],[-85,-92,.67]]){
    const tree=new Site(batch,x,z,0,...solbatOneStreetAxis)
    pave(rectangle(tree,-width*.52,width*.49,-width*.49,width*.51),.174,tint('#514d3b'),20)
  }
  const apron:Ground[]=[face.ground(10.91,-1.36),face.ground(10.91,west-.024),
    face.ground(13.8,west-.15),face.ground(14.55,-2.95)]
  pave(apron,.176,concreteFrame,20)
}

export function solbatTwoStreet(batch:GeometryBatch,geo:Geography,pave:Pave){
  const axis=solbatTwoStreetAxis
  const west=new Site(batch,-74.6,-87.5,0,...axis)
  const curbStart=west.ground(-1.55,3.29), curbEnd=west.ground(7.27,3.29)
  pave(rectangle(west,-1.55,7.23,-.10,3.30),.147,paper,36)
  pave(rectangle(west,-1.55,8.60,2.02,2.34),.199,yellow,9)
  groundLine(batch,geo,curbStart,curbEnd,.152,.192,curb,.039)
  const apron:Ground[]=[west.ground(7.15,3.30),west.ground(7.15,.12),[-69.05,-77.52],[-67.10,-75.48],[-74.60,-77.13]]
  const corner:Ground[]=[[-80.57,-82.17],[-77.72,-81.14],[-71.19,-78.01],[-67.10,-76.61],
    [-67.32,-73.36],[-74.14,-74.15],[-82.46,-78.98]]
  pave(corner,.146,redBrick,36)
  pave(apron,.176,concreteFrame,20)
  groundLine(batch,geo,[-82.43,-79.04],[-80.55,-82.14],.14,.184,curb,.062)
  const [x,z]=solbatTwoUtility
  const base=geo.meshHeight(x,z)
  const pole=new Site(batch,x,z,base,...axis)
  pole.column(0,0,.07,.24,.23,curb)
  pole.column(0,0,.19,9.36,.148,pale)
  pole.column(0,0,.23,1.13,.156,dark)
  for(const y of [.34,.57,.81])pole.box(-.114,.114,.084,.137,y,y+.086,gold)
  pole.box(-.77,.77,-.062,.065,8.34,8.45,stainless)
  pole.box(-.65,.68,-.056,.067,8.93,9.03,stainless)
  for(const u of [-.53,-.21,.22,.53]){
    pole.column(u,0,9.02,9.23,.055,smoke)
    pole.column(u,0,8.45,8.64,.044,smoke)
  }
  for(const [offset,h] of [[-.54,9.21],[.23,9.18],[.58,8.61]]){
    let before:Vertex|undefined
    for(let i=0;i<=12;i++){
      const t=i/12
      const a:Vertex=[x+offset-8.3*(t-.30),base+h-.53*Math.sin(Math.PI*t),z+36*(t-.30)]
      if(before){
        const lower=([x,y,z]:Vertex):Vertex=>[x,y-.024,z]
        batch.quad(before,a,lower(a),lower(before),dark,[-.9,0,-.44],6)
      }
      before=a
    }
  }
}

export function solbatAlleyStreet(batch:GeometryBatch,geo:Geography,pave:Pave) {
  const apron=new Site(batch,-33.39,-98.58,0,.898,.439)
  pave(rectangle(apron,-6.31,6.48,-2.34,-.04),.084,tint('#6d6860'),4)
  const stone=tint('#93938a'), insulation=tint('#857d68'), wire=tint('#2b2b28')
  const {x,z,height,radius}=solbatPole
  const site=new Site(batch,x,z,geo.meshHeight(x,z),.898,.439)
  site.column(0,0,-.14,height,radius,stone,20)
  site.box(-.76,.72,-.049,.061,7.46,7.55,stainless)
  site.box(-.44,.44,-.048,.061,7.96,8.04,stainless)
  for(const [u,y] of [[-.67,7.56],[.63,7.56],[-.34,8.05],[.35,8.05]]){
    site.column(u,0,y-.031,y+.18,.044,insulation)
  }
  for(const y of [1.23,1.39,2.14])site.column(0,0,y,y+.044,.130,dark)
  site.box(-.125,.063,.079,.232,2.05,2.42,stone)
  const spans=[
    {start:site.point(-.67,0,7.71),end:[-51.9,geo.meshHeight(-51.9,-111.4)+7.23,-111.4] as Vertex,sag:.50},
    {start:site.point(.63,0,7.71),end:[-9.73,geo.meshHeight(-9.73,-93.91)+6.83,-93.91] as Vertex,sag:.55},
    {start:site.point(-.34,0,8.18),end:[-33.09,geo.meshHeight(-33.09,-112.40)+8.42,-112.40] as Vertex,sag:.43},
    {start:site.point(.35,0,8.18),end:[-32.87,geo.meshHeight(-32.87,-112.26)+8.19,-112.26] as Vertex,sag:.42},
    {start:site.point(-.043,0,5.82),end:[-44.97,geo.meshHeight(-44.97,-104.61)+5.94,-104.61] as Vertex,sag:.42},
  ]
  for(const {start,end,sag} of spans){
    const dx=end[0]-start[0], dz=end[2]-start[2], length=Math.hypot(dx,dz)
    const normal:Normal=[dz/length,0,-dx/length]
    const at=(t:number,lower:number):Vertex=>[start[0]+dx*t,
      start[1]+(end[1]-start[1])*t-4*sag*t*(1-t)-lower,start[2]+dz*t]
    for(let i=0;i<12;i++){
      const a=i/12,b=(i+1)/12
      const [topLeft,topRight,bottomRight,bottomLeft]=[at(a,0),at(b,0),at(b,.031),at(a,.031)]
      batch.quad(topLeft,topRight,bottomRight,bottomLeft,wire,normal,6)
      batch.quad(topRight,topLeft,bottomLeft,bottomRight,wire,[-normal[0],0,-normal[2]],6)
    }
  }
}

export function gateLanePavement(batch:GeometryBatch,geo:Geography,pave:Pave) {
  const roadway=tint('#5e5b58')
  // The bend is paved flush to the brick boundary and the Gate's entry steps.
  pave([[9.63,-83.53],[33.52,-72.07],[39.16,-70.00],[39.58,-67.84],
    [33.47,-69.53],[20.92,-74.82],[15.51,-77.33],[9.02,-80.32]],.128,roadway,4)
  const lane=new Site(batch,29.96,-79.96,0,.898,.440)
  pave(rectangle(lane,-.08,10.17,.68,4.38),.124,roadway,4)
  pave(rectangle(lane,.02,10.19,-.024,.70),.137,tint('#a6a5a1'),36)

  const edge = [[13.0,-80.46],[16.19,-78.89],[18.06,-78.05],[18.44,-77.83],[18.92,-77.39],
    [19.62,-77.04],[20.74,-76.66],[22.49,-75.55],[25.87,-73.89],[28.59,-72.56]] as Ground[]
  for(let i=1;i<edge.length;i++){
    groundLine(batch,geo,edge[i-1],edge[i],.106,.161,yellow,.139)
  }
  groundLine(batch,geo,lane.ground(.30,.81),lane.ground(10,.81),.095,.147,yellow,.130)

  const pavestone=tint('#a69d89')
  const evergreen = new Site(batch,42.90,-60.80,0,.891,.454)
  pave(rectangle(evergreen,-.07,10.60,-4.52,-.035),.144,pavestone,36)
  pave([[39.93,-69.83],[54.99,-62.78],[54.33,-60.02],[44.94,-64.82],[40.63,-65.21],[39.21,-62.37]],.112,roadway,4)
  pave([[42.90,-60.80],[36.20,-47.20],[33.65,-48.23],[39.32,-61.98],[40.63,-65.21],[41.94,-64.12]],
    .143,pavestone,36)
  const evergreenEdge = [[33.84,-48.73],[36.51,-54.28],[38.27,-58.34],[39.24,-61.59],
    [39.72,-63.34],[40.52,-65.21],[41.60,-65.73],[43.59,-65.18],[47.02,-63.46],[53.78,-60.10]] as Ground[]
  for(let i=1;i<evergreenEdge.length;i++){
    const a=evergreenEdge[i-1],b=evergreenEdge[i]
    groundLine(batch,geo,a,b,.184,.156,curb,.009)
    groundLine(batch,geo,[a[0]-.14,a[1]-.18],[b[0]-.14,b[1]-.18],.096,.156,yellow,.144)
  }
  const hansol = new Site(batch,44.0,-74.5,0,.905,.424)
  pave(rectangle(hansol,.04,8.02,.00,2.41),.134,tint('#918b81'),8)
  for(const [from,to] of [[.37,1.47],[2.28,3.45],[4.24,5.49],[6.29,7.49]]){
    pave(rectangle(hansol,from,to,2.39,2.50),.15,yellow,5)
  }

  // In front of Dol Sushi, the carriageway follows the wall beyond the timber deck.
  const sushi=new Site(batch,34.5,-44.0,0,-.467,.884)
  pave(rectangle(sushi,-.04,13.49,.012,2.12),.140,tint('#908578'),36)
  pave([[30.91,-47.67],[32.56,-44.96],[25.58,-32.49],[23.54,-29.42],[20.38,-31.10]],
    .123,roadway,4)
  for(const [left,right] of [[.42,1.83],[2.45,3.92],[6.77,12.91]]){
    groundLine(batch,geo,sushi.ground(left,1.69),sushi.ground(right,1.69),.109,.158,yellow,.145)
  }
}

export function buildNaksStreetLift(batch: GeometryBatch,geo: Geography) {
  const {x,z,angle}=naksStreetLift
  const site=new Site(batch,x,z,geo.rawHeight(x,z),-Math.cos(angle),Math.sin(angle))
  const steel=tint('#a8ada7'), glass=tint('#697f79'), frame=tint('#4b5553')
  site.box(-1.35,1.35,-.47,2.28,-.14,.05,curb,20)
  site.box(-1.24,1.24,.04,2.26,2.93,3.22,steel,20)
  site.box(-1.19,1.19,2.15,2.26,.05,2.96,slate,21)
  site.box(-1.18,1.18,.07,.16,2.35,2.93,frame)
  site.box(-1.17,1.17,.095,.164,.05,2.37,tile)
  for(const side of [-1,1]) {
    const u=side*1.18
    site.box(u-.07,u+.07,.12,2.21,.05,.47,steel,20)
    site.box(u-.025,u+.025,.18,2.17,.47,2.94,glass,22)
    for (const v of [.16,1.17,2.18]) site.box(u-.059,u+.059,v-.038,v+.038,.45,2.94,steel,20)
    site.box(u-.05,u+.05,.13,2.21,1.38,1.434,steel)
    const door=side*.328
    site.box(door-.321,door+.321,.032,.083,.063,2.17,steel,20)
    site.box(door-.098,door+.098,.014,.04,1.10,1.88,glass,17)
    const jamb=side*.773
    site.box(jamb-.103,jamb+.103,-.015,.109,.05,2.27,steel,20)
  }
  site.box(-.876,.876,.003,.108,2.18,2.30,steel,20)
  site.box(-.18,.18,.031,.080,2.40,2.512,dark)
  site.box(-.055,.055,.018,.044,2.446,2.472,pale,34)
  site.box(.900,1.073,.026,.094,.93,1.29,steel)
  site.box(.953,1.021,.012,.036,1.082,1.149,dark)
  site.square(-.76,.76,-.83,-.51,.048,yellow,9)
}

export function naksStationForecourts(batch: GeometryBatch,geo: Geography,pave: Pave,offset:number) {
  const {center,halfLength,halfWidth}=naksExitOneTreeBed
  const cherries=new Site(batch,...center,0,...naksFuelDirection)
  const bed=rectangle(cherries,-halfLength,halfLength,-halfWidth,halfWidth)
  pave(bed,.175,tint('#57513e'),10)
  const border=tint('#a29b89')
  for(let i=0;i<bed.length;i++) {
    groundLine(batch,geo,bed[i],bed[(i+1)%bed.length],.092,.222,border,.139)
  }
  const leaves=tint('#405737'), tops=tint('#577048')
  const profile=[[-.59,.18],[-.49,.41],[-.27,.57],[.10,.61],[.40,.53],[.58,.18]]
  const row=(u:number,full:boolean):Vertex[]=>profile.map(([v,h])=>{
    const [x,z]=cherries.ground(u,v)
    const variation=.05*Math.sin(u*8.7+v*9.9)
    return [x,geo.meshHeight(x,z)+(full ? h+variation : .179),z]
  })
  let prior=row(-halfLength,false)
  const sections=Math.ceil(halfLength*2/.37)
  for(let section=1;section<=sections;section++) {
    const line=row(halfLength*(2*section/sections-1),section<sections)
    for(let i=1;i<profile.length;i++) {
      const [v,h]=profile[i-1], [nextV,nextH]=profile[i]
      const length=Math.hypot(nextV-v,nextH-h), lift=(nextV-v)/length
      const [nx,,nz]=cherries.normal(0,(h-nextH)/length)
      batch.quad(prior[i-1],line[i-1],line[i],prior[i],lift>.68 ? tops : leaves,[nx,lift,nz],28)
    }
    prior=line
  }
  const north = new Site(batch,...naksNorthForecourt,0,...naksFuelDirection)
  pave(rectangle(north,-.6,47.6,.05,8.65),.174,tint('#9a9991'),36)
  pave(rectangle(north,48.1,62.9,-6.75,8.65),.146,tint('#8b8980'),8)
  pave(rectangle(north,63.0,75.75,.05,8.65),.174,tint('#9a9991'),36)
  for (const [x,z] of naksNorthVentPositions) {
    const site = new Site(batch,x,z,geo.meshHeight(x,z),...naksFuelDirection)
    site.box(-.65,.65,-.53,.53,.13,.28,concreteFrame,20)
    site.box(-.57,.57,-.47,.47,.28,1.16,slate,21)
    for(let y=.36;y<1.10;y+=.062) {
      site.face(site.point(.50,.475,y),site.point(-.50,.475,y),site.point(-.50,.475,y+.018),site.point(.50,.475,y+.018),tile,site.normal(0,1))
      site.face(site.point(.575,-.40,y),site.point(.575,.40,y),site.point(.575,.40,y+.018),site.point(.575,-.40,y+.018),tile,site.normal(1,0))
    }
  }

  const south = new Site(batch,...naksExitTwoForecourt,0,...naksFuelDirection)
  pave(rectangle(south,-2.7,38.5,-4.15,.22),.185,tint('#a2a098'),36)
  pave(rectangle(south,-3.0,16.7,-11.50,-3.97),.175,tint('#a5a59b'),36)
  pave(rectangle(south,-.05,3.49,-11.77,-.02),.199,tint('#7b837d'),36)
  pave(rectangle(south,3.55,4.06,-11.30,-5.93),.204,yellow,9)
  pave(rectangle(south,3.83,15.55,-7.32,-6.96),.206,yellow,9)
  groundLine(batch,geo,south.ground(3.50,-11.69),south.ground(16.68,-11.69),.135,.186,curb,.115)
  groundLine(batch,geo,south.ground(-2.99,-11.69),south.ground(-.12,-11.69),.135,.186,curb,.115)

  for(const [x,z] of naksExitTwoBollards) {
    const post=new Site(batch,x,z,geo.meshHeight(x,z)+.185)
    post.column(0,0,-.023,.67,.054,stainless)
    post.column(0,0,.47,.50,.055,pale)
  }
  const [bx,bz]=naksExitTwoBox
  const box=new Site(batch,bx,bz,geo.meshHeight(bx,bz)+.175,...naksFuelDirection)
  const boxRed=tint('#a52f33')
  box.box(-.155,.155,-.144,.144,.012,.87,boxRed)
  box.box(-.161,.161,-.148,.148,.862,.909,tint('#be4649'))
  box.front(-.085,.088,-.146,.769,.795,dark)
  box.front(-.070,.078,-.148,.607,.727,pale,20)

  const [lx,lz]=naksExitTwoLamp
  const lamp=new Site(batch,lx,lz,geo.meshHeight(lx,lz)+.174,...naksFuelDirection)
  lamp.column(0,0,-.14,6.87,.084,stainless)
  lamp.column(0,0,.19,2.35,.115,gold)
  for(const [lo,hi] of [[.25,.35],[.45,.55],[.65,.75]]) lamp.column(0,0,lo,hi,.117,dark)
  lamp.face(lamp.point(-.042,0,6.85),lamp.point(-.042,-.88,7.35),lamp.point(-.042,-.88,7.42),
    lamp.point(-.042,0,6.93),stainless,lamp.normal(-1,0))
  lamp.face(lamp.point(.042,-.88,7.35),lamp.point(.042,0,6.85),lamp.point(.042,0,6.93),
    lamp.point(.042,-.88,7.42),stainless,lamp.normal(1,0))
  lamp.box(-.119,.117,-1.28,-.84,7.339,7.406,stainless)
  lamp.square(-.098,.095,-1.23,-.86,7.336,pale,34)
  lamp.box(-.322,.322,-.141,-.092,2.67,3.490,stainless)
  board(lamp,offset,'naksExitTwoAccessible',0,-.148,3.077)
}

export function naksExitThreePlaza(batch:GeometryBatch,geo:Geography,pave:Pave) {
  const court=new Site(batch,...naksExitThreeForecourt,0,...naksExitThreeAxis)
  const flagstone=tint('#b3aa98'), joint=tint('#958d7f'), limestone=tint('#9b9989')
  const utility=tint('#4e524e'), rail=tint('#a9aeaa'), leaves=tint('#596f3d')
  pave(rectangle(court,.06,30.71,.04,7.54),.174,flagstone,36)
  for(let u=.23;u<=30.6;u+=1.78) {
    pave(rectangle(court,u,u+.021,.24,6.38),.181,joint,6)
  }
  for(let v=.29;v<=6.38;v+=1.48) {
    pave(rectangle(court,.17,30.57,v,v+.022),.181,joint,6)
  }
  pave(rectangle(court,.55,7.33,5.69,6.04),.192,yellow,9)
  pave(rectangle(court,27.21,30.49,6.03,6.35),.192,yellow,9)
  for(const [index,b] of naksExitThreeBlocks.entries()) {
    const [x,z]=court.ground((b.left+b.right)*.5,(b.near+b.far)*.5)
    const box=new Site(batch,x,z,geo.meshHeight(x,z)+.172,...naksExitThreeAxis)
    const l=(b.right-b.left)*.5,d=(b.far-b.near)*.5
    if(index<2) {
      box.box(-l,l,-d,d,.016,.348,limestone,21)
      box.box(-l-.024,l+.024,-d-.021,d+.021,.326,.391,flagstone,21)
      continue
    }
    box.box(-l,l,-d,d,.025,.93,utility,21)
    box.box(-l-.033,l+.038,-d-.03,d+.03,.918,.961,slate)
    for(const u of [-l*.47,0,l*.47]) {
      box.front(u-.013,u+.013,-d-.010,.10,.921,dark)
      for(let y=.385;y<.88;y+=.043) box.front(u-.184,u+.169,-d-.012,y,y+.014,slate)
    }
  }
  for(const f of naksExitThreePlanters) {
    const [x,z]=court.ground(f.u,f.v)
    const pot=new Site(batch,x,z,geo.meshHeight(x,z)+.163,...naksExitThreeAxis)
    const point=(angle:number,radius:number,y:number)=>pot.point(Math.cos(angle)*radius,Math.sin(angle)*radius,y)
    for(let i=0;i<16;i++) {
      const a=i*Math.PI/8,b=(i+1)*Math.PI/8,m=(a+b)*.5
      pot.face(point(a,f.radius*.61,.01),point(b,f.radius*.61,.01),point(b,f.radius,.449),point(a,f.radius,.449),
        limestone,pot.normal(Math.cos(m),Math.sin(m)),21)
      batch.tri(pot.point(0,0,.445),point(a,f.radius,.445),point(b,f.radius,.445),tint('#655a43'),up,10)
    }
    for(let i=0;i<14;i++) {
      const a=i*2.399, radius=f.radius*(.24+(i%5)*.103)
      const u=Math.cos(a)*radius,v=Math.sin(a)*radius
      const tip=.61+(i%4)*.081
      batch.tri(pot.point(u-.074,v-.037,.49),pot.point(u+.094,v+.081,.59),pot.point(u,v,tip),leaves,up,28)
      batch.tri(pot.point(u+.094,v+.081,.59),pot.point(u-.074,v-.037,.49),pot.point(u,v,tip),leaves,up,28)
    }
  }
  const access=naksExitThreeRail
  const [x,z]=court.ground(access.left,access.v)
  const guard=new Site(batch,x,z,geo.meshHeight(x,z)+.187,...naksExitThreeAxis)
  const length=access.right-access.left
  for(let u=0;u<=length+.02;u+=length/6) guard.column(u,0,0,.87,.022,rail)
  guard.box(-.034,length+.034,-.023,.021,.837,.883,rail)
  guard.box(-.006,length+.008,-.019,.017,.325,.348,rail)
}

export function naksSeaApproach(batch:GeometryBatch,geo:Geography,pave:Pave,offset:number) {
  const frame = new Site(batch,...naksSeaForecourt,0,...naksFuelDirection)
  const greenPaint=tint('#80a193'), brick=tint('#986250'), shelterMetal=tint('#645a50')
  const shelterRoof=tint('#786752'), castIron=tint('#4c4843'), paving=tint('#a7a49a')
  const ivory=tint('#d4d5c0')
  pave(rectangle(frame,-15.53,13.16,.08,8.42),.181,paving,36)
  const throat:Ground[]=[frame.ground(-15.01,5.28),frame.ground(-7.38,5.28),
    frame.ground(-7.82,-22.94),frame.ground(-14.60,-22.99)]
  pave(throat,.205,asphalt,4)
  for(const [a,b] of [[throat[0],throat[3]],[throat[1],throat[2]]] as const) {
    groundLine(batch,geo,a,b,.145,.226,curb,.155)
  }
  pave(rectangle(frame,-19.23,-7.44,-22.93,-18.88),.204,asphalt,4)
  for(const u of [-18.66,-16.27,-13.88,-11.49,-9.10]) {
    pave(rectangle(frame,u-.039,u+.039,-22.34,-18.97),.216,white,6)
  }
  pave(rectangle(frame,-7.24,.20,-.01,3.18),.206,brick,36)
  pave(rectangle(frame,.16,8.19,1.28,5.13),.206,greenPaint,20)
  pave(rectangle(frame,.11,8.24,5.08,5.18),.218,ivory,6)
  for(const u of [.16,4.17,8.18]) pave(rectangle(frame,u-.046,u+.046,1.30,5.17),.218,ivory,6)
  for(let v=1.52;v<4.94;v+=.42) for(let u=.37;u<8.08;u+=.46) {
    pave(rectangle(frame,u,u+.106,v,v+.084),.219,ivory,6)
  }
  pave(rectangle(frame,-15.53,12.86,5.59,5.88),.224,yellow,9)
  for(const u of [-13.42,-9.06,-5.92]) pave(rectangle(frame,u-.41,u+.41,4.93,5.26),.219,tint('#656155'),6)

  const anchor=naksSeaAnchor
  const [ax,az]=frame.ground((anchor.left+anchor.right)*.5,(anchor.near+anchor.far)*.5)
  const plinth=new Site(batch,ax,az,geo.meshHeight(ax,az)+.19,...naksFuelDirection)
  const halfWidth=(anchor.right-anchor.left)*.5,halfDepth=(anchor.far-anchor.near)*.5
  plinth.box(-halfWidth,halfWidth,-halfDepth,halfDepth,0,.59,tint('#a38068'),21)
  plinth.box(-halfWidth-.035,halfWidth+.035,-halfDepth-.032,halfDepth+.032,0,.077,tint('#b66247'),20)
  plinth.box(-.124,.124,-.123,.117,.61,2.72,castIron)
  plinth.box(-.70,.70,-.099,.10,2.22,2.41,castIron)
  const arm=[[0,.71],[.36,.64],[.71,.77],[.98,1.05],[1.22,1.54]]
  for(const side of [-1,1]) {
    for(let i=1;i<arm.length;i++) {
      const [a,lo]=arm[i-1],[b,hi]=arm[i]
      plinth.face(plinth.point(a*side,-.129,lo),plinth.point(b*side,-.129,hi),
        plinth.point(b*side,-.129,hi+.184),plinth.point(a*side,-.129,lo+.184),
        castIron,plinth.normal(0,-1))
      plinth.face(plinth.point(a*side,-.129,lo+.184),plinth.point(b*side,-.129,hi+.184),
        plinth.point(b*side,.129,hi+.184),plinth.point(a*side,.129,lo+.184),shelterMetal,up)
    }
    batch.tri(plinth.point(1.22*side,-.126,1.82),plinth.point(.91*side,-.126,1.36),
      plinth.point(1.44*side,-.126,1.39),castIron,plinth.normal(0,-1),6)
  }

  const {left,right,near,far}=naksSeaShelter
  const centerU=(left+right)*.5,centerV=(near+far)*.5
  const [sx,sz]=frame.ground(centerU,centerV)
  const shelter=new Site(batch,sx,sz,geo.meshHeight(sx,sz)+.18,...naksFuelDirection)
  const length=(right-left)*.5,span=(far-near)*.5
  for(const u of [-length,length]) {
    for(const v of [-span,span]) shelter.box(u-.041,u+.041,v-.041,v+.041,0,1.59,shelterMetal)
    shelter.box(u-.047,u+.047,-span,span,1.48,1.579,shelterMetal)
  }
  const roof=(u:number,v:number,lift=0)=>shelter.point(u,v,1.51+.50*(1-(v/span)**2)+lift)
  for(let i=0;i<10;i++) {
    const n=span*(2*i/10-1),f=span*(2*(i+1)/10-1)
    shelter.face(roof(-length-.14,n),roof(length+.14,n),roof(length+.14,f),roof(-length-.14,f),
      shelterRoof,up,20)
    for(const u of [-length,-length*.5,0,length*.5,length]) {
      shelter.face(roof(u-.018,n,.009),roof(u+.018,n,.009),roof(u+.018,f,.009),roof(u-.018,f,.009),
        stainless,up,6)
    }
  }
  for(let u=-length+.31;u<length-.13;u+=.57) {
    for(const v of [-.38,.11]) shelter.column(u,v,0,.48,.018,stainless)
    shelter.box(u-.019,u+.019,-.39,.12,.464,.508,stainless)
  }
  for(const u of [-1.67,-1.03,-.41,.25,1.31]) {
    // The wheel planes and low frame silhouettes remain readable beneath the shelter.
    const tire=tint('#323333'), bikePaint=tint(u>.3?'#b2a383':'#525956')
    for(const v of [-.52,.55]) for(let i=0;i<16;i++) {
      const a=i*Math.PI/8,b=(i+1)*Math.PI/8
      const wheel=(t:number,r:number)=>shelter.point(u,v+Math.cos(t)*r,.285+Math.sin(t)*r)
      shelter.face(wheel(a,.299),wheel(b,.299),wheel(b,.267),wheel(a,.267),tire,shelter.normal(-1,0))
      shelter.face(wheel(b,.299),wheel(a,.299),wheel(a,.267),wheel(b,.267),tire,shelter.normal(1,0))
    }
    const beam=(from:number,low:number,to:number,high:number)=>{
      shelter.face(shelter.point(u,from,low),shelter.point(u,to,high),shelter.point(u,to,high+.030),
        shelter.point(u,from,low+.030),bikePaint,shelter.normal(-1,0),6)
      shelter.face(shelter.point(u,from,low+.030),shelter.point(u,to,high+.030),shelter.point(u,to,high),
        shelter.point(u,from,low),bikePaint,shelter.normal(1,0),6)
    }
    beam(-.52,.285,-.23,.70)
    beam(-.52,.285,.08,.32)
    beam(-.23,.70,.08,.32)
    beam(.08,.32,.39,.75)
    beam(-.23,.70,.39,.75)
    beam(.55,.285,.35,.84)
    shelter.box(u-.08,u+.08,-.34,-.18,.695,.733,tire)
    shelter.box(u-.16,u+.16,.33,.37,.843,.871,tire)
  }
  const [px,pz]=naksSeaSpeedPost
  const post=new Site(batch,px,pz,geo.meshHeight(px,pz)+.18,-.604,.797)
  post.column(0,0,-.06,2.46,.054,stainless)
  const mark=(theta:number,r:number,y:number,v:number)=>post.point(r*Math.cos(theta),v,y+r*Math.sin(theta))
  for(let i=0;i<24;i++) {
    const a=i*Math.PI/12,b=(i+1)*Math.PI/12
    batch.tri(post.point(0,.04,2.17),mark(b,.306,2.17,.04),mark(a,.306,2.17,.04),concreteFrame,post.normal(0,1),6)
    post.face(mark(a,.308,1.48,-.064),mark(b,.308,1.48,-.064),mark(b,.280,1.48,-.086),
      mark(a,.280,1.48,-.086),curb,post.normal(0,-1),6)
    batch.tri(post.point(0,-.142,1.48),mark(a,.280,1.48,-.086),mark(b,.280,1.48,-.086),
      stainless,post.normal(0,-1),28)
  }
  board(post,offset,'naksSeaSpeed50',0,-.067,2.17)
}

export function naks244Corner(batch:GeometryBatch,geo:Geography,pave:Pave,offset:number) {
  const [east,south]=naksFuelDirection
  const corner=new Site(batch,...naks244CafeCorner,0,east,south)
  const paving=tint('#a6a7a0'), charcoal=tint('#373d3d'), guard=tint('#707e72')
  pave(rectangle(corner,-.24,19.60,-2.85,.06),.185,paving,36)
  pave([corner.ground(-.82,1.15),corner.ground(-.22,-1.85),corner.ground(.06,-1.85),
    corner.ground(.08,7.53),corner.ground(-.80,7.53)],.185,paving,36)
  pave(rectangle(corner,.82,18.75,-2.24,-1.89),.198,yellow,9)
  pave(rectangle(corner,1.03,5.21,-2.83,-2.27),.198,yellow,9)
  groundLine(batch,geo,corner.ground(.28,-2.77),corner.ground(19.56,-2.77),.115,.186,curb,.087)
  for(const [x,z] of naks244Bollards) {
    const bollard=new Site(batch,x,z,geo.meshHeight(x,z)+.185)
    bollard.column(0,0,-.074,.81,.062,charcoal)
    for(const y of [.64,.707,.773]) bollard.column(0,0,y,y+.025,.063,pale)
  }

  const [sx,sz]=naks244SignPole
  const signHeight=geo.meshHeight(sx,sz)
  const signPost=new Site(batch,sx,sz,signHeight,east,south)
  signPost.box(-2.52,-.078,-.047,.039,4.89,4.953,stainless)
  signPost.box(-2.48,-.045,-.077,.077,4.48,4.895,pale)
  board(signPost,offset,'naksSideStreet244',-1.261,-.082,4.688)
  const reverse=new Site(batch,sx,sz,signHeight,-east,-south)
  board(reverse,offset,'naksSideStreet244Back',1.261,-.082,4.688)
  signPost.box(-.23,.36,.091,.315,1.998,2.54,charcoal)
  signPost.box(-.273,.362,.093,.144,2.63,3.39,pale)
  board(reverse,offset,'naksLimitEnd244',-.044,-.150,3.008)

  const [ux,uz]=naks244UtilityPole
  const utility=new Site(batch,ux,uz,geo.meshHeight(ux,uz),east,south)
  utility.column(0,0,-.12,7.74,.096,stainless)
  utility.column(0,0,.13,2.13,.127,gold)
  for(const lo of [.18,.46,.74]) utility.column(0,0,lo,lo+.13,.131,charcoal)
  utility.box(-.036,.036,-1.13,-.02,7.52,7.586,stainless)
  utility.box(-.131,.135,-1.27,-.97,7.493,7.574,stainless)
  utility.box(-.039,.038,-1.142,-.037,5.23,5.298,guard)
  utility.column(0,-1.052,4.961,5.218,.118,pale)
  utility.column(0,-1.052,4.900,4.968,.086,dark)

  const island=new Site(batch,0,0,0,east,south)
  const {start,end,radius,offset:across}=naks244Median
  const outline:Ground[]=[]
  for(const [u,phase] of [[end,-Math.PI*.5],[start,Math.PI*.5]]) for(let i=0;i<=10;i++) {
    const q=phase+i*Math.PI/10
    outline.push(island.ground(u+Math.cos(q)*radius,across+Math.sin(q)*radius))
  }
  pave(outline,.210,tint('#647645'),28)
  for(let i=0;i<outline.length;i++) {
    groundLine(batch,geo,outline[i],outline[(i+1)%outline.length],.125,.201,curb,.066)
  }
  for(let u=start+.45;u<end-.7;u+=1.71) {
    const [x,z]=island.ground(u,across)
    const planted=new Site(batch,x,z,geo.meshHeight(x,z)+.209,east,south)
    const low=tint('#557335'), high=tint('#6a863f')
    planted.box(-.85,.86,-.76,.76,0,.44,low,29)
    planted.box(-.88,.88,-.65,.65,.42,.53,high,29)
  }
  const {first,last,spacing,inset,postRadius}=naks244MedianRail
  for(const v of [across-radius+inset,across+radius-inset]) {
    for(let u=first;u<=last+.001;u+=spacing) {
      const [x,z]=island.ground(u,v)
      const segment=new Site(batch,x,z,geo.meshHeight(x,z)+.213,east,south)
      segment.column(0,0,-.03,.74,postRadius,guard)
      if(u+spacing<=last+.001) for(const y of [.18,.43,.68]) {
        segment.box(.018,spacing,-.012,.013,y,y+.024,guard)
      }
    }
  }
}

function exitEightHedge(batch:GeometryBatch,geo:Geography,center:Ground,axis:Ground,from:number,to:number,at:number) {
  const soil=tint('#615c45'), leaves=tint('#425d2c')
  const border = new Site(batch,...center,geo.meshHeight(...center),...axis)
  for(let u=from;u<to;u+=1.16) {
    const end=Math.min(to,u+1.16)
    const [px,pz]=border.ground((u+end)*.5,at)
    const bed=new Site(batch,px,pz,geo.meshHeight(px,pz),...axis)
    const width=(end-u)*.5
    bed.box(-width,width,-.52,.52,.04,.149,tint('#a09b89'),20)
    bed.square(-width,width,-.47,.47,.152,soil)
    const crown=.49+Math.sin(u*2.77)*.045
    for (let i=0;i<12;i++) for(let j=0;j<3;j++) {
      const point=(sector:number,tier:number)=>{
        const az=sector*Math.PI/6, pitch=(tier/3)*Math.PI*.53
        const rounded=Math.pow(Math.max(0,Math.cos(pitch)),.74)
        return bed.point((width+.19)*Math.cos(az)*rounded,.52*Math.sin(az)*rounded,
          .25+crown*Math.sin(pitch))
      }
      const mid=(i+.5)*Math.PI/6, lift=(j+.5)*Math.PI/5.66
      const [nx,,nz]=bed.normal(Math.cos(mid)*Math.cos(lift),Math.sin(mid)*Math.cos(lift))
      bed.face(point(i,j),point(i+1,j),point(i+1,j+1),point(i,j+1),leaves,[nx,Math.sin(lift),nz],29)
    }
  }
}

export function naksEightEastStreet(batch:GeometryBatch,geo:Geography,offset:number,pave:Pave) {
  const {origin,axis,v,beds,mail,cabinets}=naksEightEastCurb
  const site=new Site(batch,...origin,geo.meshHeight(...origin),...axis)
  pave(rectangle(site,-8.24,32.55,.84,v+.54),.173,tint('#b9b0a0'),36)
  pave(rectangle(site,9.91,18.88,1.35,3.63),.185,tint('#b39f92'),36)
  for(const [u,length] of [[-6.65,.67],[8.91,.58],[13.05,.63]]){
    pave(rectangle(site,u,u+length,v+.70,v+.98),.185,tint('#66655e'),20)
    for(let i=.04;i<length-.045;i+=.078){
      pave(rectangle(site,u+i,u+i+.021,v+.719,v+.96),.19,tile,5)
    }
  }
  for(const [from,to] of beds)exitEightHedge(batch,geo,origin,axis,from,to,v)
  const fixture=(u:number)=>{
    const [x,z]=site.ground(u,v)
    return new Site(batch,x,z,geo.meshHeight(x,z),-axis[0],-axis[1])
  }
  for(const [i,{u,halfWidth:w,halfDepth:d}] of cabinets.entries()){
    const utility=fixture(u)
    const finish=tint(i?'#777e78':'#9b9d91')
    utility.box(-w,w,-d,d,.093,.24,curb,20)
    utility.box(-w+.038,w-.038,-d+.044,d-.034,.23,i?1.22:1.01,finish,20)
    const top=i?1.22:1.01
    utility.box(-w,w,-d,d,top-.04,top+.026,finish,20)
    utility.front(-.015,.015,-d+.038,.26,top-.056,slate)
    for(const x of [-w*.14,w*.14])utility.box(x-.018,x+.018,-d+.006,-d+.05,.62,.76,stainless)
    if(i)for(let j=0;j<7;j++){
      const y=.72+j*.051
      utility.front(-w+.13,-.16,-d+.034,y,y+.012,slate)
      utility.front(.18,w-.14,-d+.034,y,y+.012,slate)
    }
  }
  const post=fixture(mail.u),w=mail.halfWidth,d=mail.halfDepth
  const boxRed=tint('#a94142'),capRed=tint('#bb5558')
  post.box(-w,w,-d,d,.16,1.16,boxRed,20)
  post.box(-w+.03,w-.03,-d+.03,d-.03,.12,.195,tint('#733536'),20)
  post.face(post.point(-w-.031,-d-.037,1.13),post.point(w+.031,-d-.037,1.13),
    post.point(w+.031,d+.026,1.29),post.point(-w-.031,d+.026,1.29),capRed,up,20)
  post.front(-w*.83,w*.83,-d-.009,.293,.964,boxRed,20)
  post.front(-w*.68,w*.68,-d-.017,.902,.936,tint('#722f34'))
  board(post,offset,'naksEightPost',0,-d-.024,.708)
}

export function naksExit8Corner(batch:GeometryBatch,geo:Geography,offset:number) {
  const [x,z]=naksExit8SignPole
  const level=geo.meshHeight(x,z)
  const post=new Site(batch,x,z,level,.89685,.44234)
  post.column(0,0,-.08,6.86,.081,stainless)
  post.column(0,0,-.06,1.12,.105,concreteFrame)
  const plate=(c:number,s:number,key:Label,back:Label,y:number)=>{
    const site=new Site(batch,x,z,level,c,s)
    const width=naksLabels[key].width
    site.box(-width-.13,-.085,-.071,.071,y+.25,y+.308,stainless)
    site.box(-width-.095,-.084,-.074,.074,y-.201,y+.205,white)
    site.box(-width-.061,-.111,-.079,.079,y-.177,y+.181,tint('#1b3983'))
    board(site,offset,key,-width*.5-.092,-.085,y)
    const reverse=new Site(batch,x,z,level,-c,-s)
    board(reverse,offset,back,width*.5+.092,-.085,y)
  }
  plate(.712,.702,'naksSideStreet245','naksSideStreet245Back',4.79)
  plate(.89685,.44234,'naksRoad245Main','naksRoad245Main',3.15)
  post.box(-.04,.041,-.75,-.045,5.58,5.66,stainless)
  post.box(-.12,.12,-.83,-.59,5.53,5.64,stainless)
  post.front(-.095,.095,-.834,5.551,5.599,pale,34,.50)

  const hedge=naksExit8Hedge
  exitEightHedge(batch,geo,hedge.center,[.89685,.44234],hedge.left,hedge.right,(hedge.near+hedge.far)*.5)
  const [mx,mz]=naksExit8MirrorPole
  const mirror=new Site(batch,mx,mz,geo.meshHeight(mx,mz),.417,-.909)
  const signalRed=tint('#b64e38')
  mirror.column(0,0,-.1,1.87,.047,signalRed)
  mirror.column(0,0,-.02,.13,.075,signalRed)
  const rim=(angle:number,radius:number,v:number)=>mirror.point(Math.cos(angle)*radius,v,1.74+Math.sin(angle)*radius)
  for(let i=0;i<20;i++) {
    const a=i*Math.PI/10,b=(i+1)*Math.PI/10
    mirror.face(rim(a,.287,-.058),rim(b,.287,-.058),rim(b,.254,-.08),rim(a,.254,-.08),
      signalRed,mirror.normal(0,-1))
    batch.tri(mirror.point(0,-.108,1.74),rim(a,.254,-.08),rim(b,.254,-.08),stainless,mirror.normal(0,-1),28)
    batch.tri(mirror.point(0,-.043,1.74),rim(b,.287,-.046),rim(a,.287,-.046),slate,mirror.normal(0,1),6)
  }
}

export function naks246Corner(batch:GeometryBatch,geo:Geography,pave:Pave,offset:number) {
  const [x,z]=naks246SignPole
  const level=geo.meshHeight(x,z)
  const pole=new Site(batch,x,z,level,...naksFuelDirection)
  pole.column(0,0,-.04,6.39,.082,stainless)
  pole.column(0,0,-.022,1.18,.109,concreteFrame)
  const plate=(orientation:Ground,u:number,y:number,key:Label)=>{
    const site=new Site(batch,x,z,level,...orientation)
    const {width,height}=naksLabels[key]
    site.box(Math.min(0,u),Math.max(0,u),-.044,.039,y-.112,y-.058,stainless)
    site.box(u-width*.5-.038,u+width*.5+.038,-.060,.029,y-height*.5-.027,y+height*.5+.027,white)
    board(site,offset,key,u,-.062,y)
    const reverse=new Site(batch,x,z,level,-orientation[0],-orientation[1])
    board(reverse,offset,key,-u,-.034,y)
  }
  plate([.399,-.917],-1.10,4.68,'naksRoad246')
  plate(naksFuelDirection,.79,3.21,'naksRoad246Main')

  const road=new Site(batch,103.01,73.41,0,.9185,.3954)
  const footway=tint('#a6a39a')
  pave(rectangle(road,-1.87,1.87,-1.29,11.18),.197,asphalt,4)
  pave([road.ground(1.80,-.84),[107.23,75.22],[101.38,86.81],road.ground(1.80,11.12)],.223,footway,36)
  pave(rectangle(road,-3.04,-1.80,-.84,9.80),.223,footway,36)
  for(const flank of [-1,1]) {
    groundLine(batch,geo,road.ground(flank*1.86,-.78),road.ground(flank*1.86,9.76),.091,.244,curb,.137)
  }
  const marking=(key:Label,at:number)=>{
    const {width,height}=naksLabels[key]
    const point=(u:number,v:number):Vertex=>{
      const [x,z]=road.ground(u,v)
      return [x,geo.meshHeight(x,z)+.222,z]
    }
    const l=-width*.5,r=width*.5,n=at-height*.5,s=at+height*.5
    batch.quad(point(r,n),point(l,n),point(l,s),point(r,s),white,up,37,sign(offset,key),1,1)
  }
  marking('naksRoad246Oneway',1.63)
  marking('naksRoad246Speed',5.72)
  pave([road.ground(-.096,2.67),road.ground(.096,2.67),road.ground(.096,4.54),road.ground(-.096,4.54)],.218,white,5)
  pave([road.ground(-.46,4.18),road.ground(.46,4.18),road.ground(0,4.94)],.218,white,5)
  const curbPaint=tint('#c6a34d')
  groundLine(batch,geo,road.ground(1.69,.48),road.ground(1.69,19.5),.102,.204,curbPaint,.191)
}

export function naksExitSixSidewalk(batch:GeometryBatch,geo:Geography,pave:Pave,carriageway:Color) {
  const [east,south]=naksFuelDirection
  const street=new Site(batch,0,0,0,east,south)
  const sidewalk=tint('#989996'), apron=tint('#a8a49a'), soil=tint('#6c6250')
  const warmGranite=tint('#8b8478'), driveway=tint('#777872')
  const paint=(from:number,to:number,far:number,near:number,height:number,pigment:Color,kind:number)=>
    pave(rectangle(street,from,to,far,near),height,pigment,kind)
  const edge=(u:number,v:number,a:number,b:number,width:number,height:number,base:number)=>
    groundLine(batch,geo,street.ground(u,v),street.ground(a,b),width,height,warmGranite,base)
  const fixture=(u:number,v:number) => {
    const [x,z]=street.ground(u,v)
    return new Site(batch,x,z,geo.meshHeight(x,z),east,south)
  }

  const kerb=naksExitSixCurb
  const [start,end]=naksExitSixCurbSpan
  const straight=start+3.5
  paint(straight,end,kerb,-7.5,.177,carriageway,4)
  pave([street.ground(start,-7.68),street.ground(straight,kerb),
    street.ground(straight,-7.5)],.177,carriageway,4)
  pave([street.ground(10,kerb),street.ground(13.1,-12.3),street.ground(13.1,-7.5),
    street.ground(10,-7.5)],.177,carriageway,4)
  paint(straight,end,-17.7,kerb,.188,sidewalk,36)
  paint(-46.5,2.0,-25.9,-17.7,.187,apron,36)
  paint(-46.5,-33.0,-35.2,-25.9,.187,apron,36)
  paint(-33.0,-29.82,-36.0,-17.7,.194,driveway,4)
  paint(2.0,10.0,-24.0,-17.7,.188,sidewalk,36)
  // The 1929 alley crossing sits on the carriageway between the two tiled approaches.
  const mouthWest=1.96, mouthEast=9.19
  const alleyMouth=[
    street.ground(1.22,-27.7),street.ground(7.92,-27.7),
    street.ground(8.83,-21.31),street.ground(8.73,-16.05),street.ground(mouthEast,kerb+.04),
    street.ground(mouthWest,kerb+.04),street.ground(2.33,-16.05),street.ground(2.62,-21.19),
  ]
  pave(alleyMouth,.202,tint('#656461'),4)
  paint(1.94,2.29,-20.48,-16.9,.222,yellow,9)
  paint(8.87,9.22,-20.48,-16.9,.222,yellow,9)
  if (geo.exitSixCorner) {
    const {x,z,ax,az,width}=geo.exitSixCorner
    const point=(u:number,out:number):Ground=>[x+ax*u*width-az*out,z+az*u*width+ax*out]
    // Painted concrete immediately outside the restaurant, before the alley crossing.
    const apron=[point(.23,.02),point(1.012,.02),point(1.017,1.59),point(.94,2.28),point(.24,2.43)]
    pave(apron,.213,tint('#41937b'),20)
  }
  edge(start,-7.68,straight,kerb,.145,.212,.136)
  for(const [from,to] of [[straight,mouthWest],[mouthEast,end]]) {
    paint(from,to,kerb+.08,kerb+.31,.182,tint('#7e7d73'),20)
    edge(from,kerb,to,kerb,.145,.212,.136)
  }
  edge(10,kerb,13.1,-12.3,.145,.212,.136)
  const curbPaint=tint('#b8904a')
  for(let u=straight+.65;u<mouthWest;u+=2.85) {
    paint(u,Math.min(u+1.61,mouthWest),kerb+.27,kerb+.37,.191,curbPaint,5)
  }
  for (const [from,to] of [[-46.3,-33.05],[-30.0,1.9],[9.22,10.4]]) {
    paint(from,to,-17.44,-17.14,.205,yellow,9)
  }

  const hedge=[tint('#415036'),tint('#465838'),tint('#506442')]
  for (const {from,to,far,near} of naksExitSixTreeBeds) {
    paint(from,to,far,near,.235,soil,8)
    edge(from,far,to,far,.109,.276,.17)
    edge(from,near,to,near,.109,.276,.17)
    edge(from,far,from,near,.109,.276,.17)
    edge(to,far,to,near,.109,.276,.17)
    for(let u=from+.44,index=0;u<to-.22;u+=.51,index++) {
      const plant=fixture(u,(far+near)*.5+Math.sin(index*2.18)*.18)
      const height=.29+.075*Math.cos(index*1.73)
      for(let i=0;i<8;i++) {
        const a=i*Math.PI/4,b=(i+1)*Math.PI/4
        const rim=(angle:number,r:number,y:number)=>plant.point(Math.cos(angle)*r,Math.sin(angle)*r,y)
        const middle=(a+b)*.5
        const color=hedge[(i+index)%hedge.length]
        plant.face(rim(a,.35,.235),rim(b,.35,.235),rim(b,.41,height+.21),rim(a,.41,height+.21),
          color,plant.normal(Math.cos(middle),Math.sin(middle)),29)
        batch.tri(rim(a,.41,height+.21),rim(b,.41,height+.21),plant.point(.055,0,height+.31),color,up,29)
      }
    }
  }
  const {u,v,halfWidth,halfDepth}=naksExitSixUtility
  const utility=fixture(u,v)
  const cabinet=tint('#909b9f'), lid=tint('#aeb8ba'), cabinetEdge=tint('#637377')
  utility.box(-halfWidth,halfWidth,-halfDepth,halfDepth,.15,.255,cabinetEdge,20)
  utility.box(-.377,.377,-.271,.271,.249,1.16,cabinet,20)
  utility.box(-.403,.403,-.287,.287,1.158,1.204,lid,20)
  utility.front(-.345,.345,-.275,.287,1.123,cabinetEdge,6)
  utility.front(-.339,.339,-.278,.300,1.109,cabinet,20)
  utility.box(.284,.309,-.298,-.279,.668,.750,cabinetEdge,6)
  utility.box(.290,.306,-.304,-.294,.693,.731,stainless,6)
  for(const i of [0,1,2,3])utility.front(-.268,-.106,-.281,.364+i*.024,.376+i*.024,cabinetEdge)
  for(const [u,v] of naksExitSixRubberPosts) {
    const post=fixture(u,v)
    post.box(-.086,.086,-.075,.075,.164,.503,rubber)
    post.box(-.069,.069,-.068,.067,.50,.534,rubber)
    post.front(-.035,.032,-.076,.427,.475,tile)
    post.box(-.081,.121,-.088,.088,.291,.309,stainless)
    post.box(.092,.118,-.087,-.065,.280,.404,stainless)
    post.box(.117,.161,-.088,-.068,.336,.357,stainless)
  }
  for(const [u,v] of naksExitSixBollards) {
    const post=fixture(u,v)
    post.column(0,0,.15,.89,.049,tile)
    post.column(0,0,.66,.723,.050,yellow)
  }
}

export function naksDaangnDisplay(batch:GeometryBatch,geo:Geography,offset:number) {
  const {x,z,halfWidth:w,halfDepth:d}=naksDaangnRack
  const [east,south]=naksFuelDirection
  const rack=new Site(batch,x,z,geo.meshHeight(x,z)+.17,-east,-south)
  const orange=tint('#de7235'), frame=tint('#4b4843'), paperEdge=tint('#ebe4da')
  const wheel=tint('#363635'), foot=tint('#7a7570')
  rack.box(-w+.017,w-.017,-.066,.052,.228,1.386,frame)
  rack.box(-.324,.324,-.080,.012,1.183,1.505,orange)
  rack.box(-.320,.320,-.080,.012,.277,.435,foot)
  rack.box(-w+.004,w-.004,-d+.002,d-.002,.146,.198,frame)
  for(const u of [-w+.018,w-.018]) {
    rack.box(u-.013,u+.013,-.040,.001,.135,1.511,frame)
    rack.box(u-.018,u+.018,-d+.003,d-.004,.121,.155,foot)
    rack.column(u,d-.047,.024,.134,.042,wheel)
    rack.column(u,-d+.043,.024,.127,.040,wheel)
  }
  board(rack,offset,'naksDaangnMeeting',0,-.083,1.342)

  const leaflets=['naksDaangnLeafletTrade','naksDaangnLeafletMeet','naksDaangnLeafletCheck'] as const
  for(const [row,shelf] of [.582,.890].entries()) {
    rack.box(-.317,.317,-.174,-.025,shelf-.023,shelf+.009,foot)
    rack.box(-.320,.320,-.182,-.170,shelf,shelf+.044,orange)
    for(const [column,u] of [-.203,0,.203].entries()) {
      const key=leaflets[(column+row)%leaflets.length]
      const {width,height}=naksLabels[key]
      const low=shelf+.010, high=low+height
      const bottom=-.157, top=-.089, thickness=.018
      const left=u-width/2, right=u+width/2
      const bl=rack.point(left,bottom,low), br=rack.point(right,bottom,low)
      const tl=rack.point(left,top,high), tr=rack.point(right,top,high)
      const backLeft=rack.point(left,top+thickness,high)
      const backRight=rack.point(right,top+thickness,high)
      const [nx,,nz]=rack.normal(0,-1)
      const slope=(top-bottom)/height
      const length=Math.hypot(1,slope)
      rack.face(br,bl,tl,tr,white,[nx/length,slope/length,nz/length],15,sign(offset,key),1,1)
      rack.face(tl,backLeft,backRight,tr,paperEdge,up)
      rack.face(br,rack.point(right,bottom+thickness,low),backRight,tr,paperEdge,rack.normal(1,0))
      rack.face(rack.point(left,bottom+thickness,low),bl,tl,backLeft,paperEdge,rack.normal(-1,0))
    }
  }
}

export function naksGanggamchanFixtures(batch:GeometryBatch,geo:Geography,offset:number,x:number,z:number,base:number,
                                       dx:number,dz:number,height:number) {
  const site=new Site(batch,x,z,base,dx,dz)
  const sleeveBottom=tint('#dcc032'), sleeveMiddle=tint('#e7b835'), sleeveOrange=tint('#dc7b31')
  const smoothPole=tint('#8c989a'), bracket=tint('#859095')
  function protectiveSleeve(pole:Site,r:number,top:number,rise:number) {
    pole.column(0,0,-.02,top,r,smoothPole)
    const skin=r+.026
    const bands=Array.from({length:18},(_,i)=>{
      const t=i/17
      const color=i<5?sleeveBottom.clone().lerp(sleeveMiddle,i/4)
        :sleeveMiddle.clone().lerp(sleeveOrange,Math.max(0,1-Math.abs(t-.60)*2.4))
      return {lo:.135+(rise-.135)*i/18,hi:.135+(rise-.135)*(i+1)/18,color}
    })
    for(let i=0;i<20;i++) {
      const a=i*Math.PI/10,b=(i+1)*Math.PI/10
      const rim=(t:number,y:number,radius=skin)=>pole.point(Math.cos(t)*radius,Math.sin(t)*radius,y)
      const normal=pole.normal(Math.cos((a+b)*.5),Math.sin((a+b)*.5))
      for(const {lo,hi,color} of bands)pole.face(rim(a,lo),rim(b,lo),rim(b,hi),rim(a,hi),color,normal)
      pole.face(rim(a,rise-.016,skin+.008),rim(b,rise-.016,skin+.008),
        rim(b,rise+.048,skin+.008),rim(a,rise+.048,skin+.008),sleeveOrange,normal,6)
      for(const stripe of [-.67,-.37,-.07,.23]) {
        const lo1=Math.max(.14,stripe+i*.043),lo2=Math.max(.14,stripe+(i+1)*.043)
        const hi1=Math.min(.575,stripe+i*.043+.126),hi2=Math.min(.575,stripe+(i+1)*.043+.126)
        if(hi1<=lo1||hi2<=lo2)continue
        pole.face(rim(a,lo1,skin+.003),rim(b,lo2,skin+.003),rim(b,hi2,skin+.003),rim(a,hi1,skin+.003),dark,normal)
      }
    }
    const decal=new Site(batch,pole.x,pole.z,pole.height,-naksFuelDirection[1],naksFuelDirection[0])
    board(decal,offset,'naksSleeveSymbols',0,-skin-.004,1.01)
  }

  protectiveSleeve(site,ganggamchanPoleRadius,height+1.13,1.89)
  site.box(-.24,.24,-.23,.23,.085,.183,bracket,20)
  const u=1.49,y=height-.61
  site.box(u-.82,u+.82,-.041,.033,y-.225,y+.225,stainless,20)
  for(const support of [u-.53,u+.53])site.box(support-.025,support+.025,-.031,.026,y+.225,height+.085,stainless)
  board(site,offset,'naksGangGamchan',u,-.049,y)
  board(new Site(batch,x,z,base,-dx,-dz),offset,'naksGangGamchan',-u,-.041,y)

  const [east,south]=naksFuelDirection
  const [lx,lz]=ganggamchanLampPosition(x,z)
  const lampHeight=geo.meshHeight(lx,lz)
  const lamp=new Site(batch,lx,lz,lampHeight,east,south)
  protectiveSleeve(lamp,ganggamchanLampRadius,7.12,1.85)
  const tube=(at:number,end:number,y:number,tilt:number,r:number)=>{
    for(let i=0;i<10;i++) {
      const a=i*Math.PI/5,b=(i+1)*Math.PI/5,m=(a+b)*.5
      const rim=(v:number,h:number,t:number)=>lamp.point(Math.cos(t)*r,v,h+Math.sin(t)*r)
      const n=lamp.normal(Math.cos(m),0)
      lamp.face(rim(at,y,a),rim(end,y+tilt,a),rim(end,y+tilt,b),rim(at,y,b),smoothPole,[n[0],Math.sin(m),n[2]])
    }
  }
  tube(0,.73,6.32,.36,.041)
  tube(.73,1.68,6.68,.17,.035)
  tube(1.65,1.94,6.852,.002,.106)
  lamp.box(-.072,.072,1.67,1.92,6.78,6.795,pale,34)
  lamp.box(-.103,.103,-.17,-.09,1.87,2.06,bracket,20)
  const safety=new Site(batch,lx,lz,lampHeight,-south,east)
  board(safety,offset,'naksSleeveZone',-.01,-ganggamchanLampRadius-.057,1.17)
  const headU=-.404,signY=3.66,v=-.034
  const disk=(radius:number,depth:number,pigment:Color,back=false)=>{
    for(let i=0;i<32;i++) {
      const a=i*Math.PI/16,b=(i+1)*Math.PI/16
      const rim=(t:number)=>safety.point(headU+radius*Math.cos(t),depth,signY+radius*Math.sin(t))
      const center=safety.point(headU,depth,signY)
      batch.tri(center,rim(back?b:a),rim(back?a:b),pigment,safety.normal(0,back?1:-1),6)
    }
  }
  const red=tint('#aa3437')
  disk(.337,v+.016,bracket,true)
  disk(.337,v,red)
  disk(.282,v-.004,tint('#255ea1'))
  for(const slope of [-1,1]) {
    const at=(u:number,delta:number)=>safety.point(headU+u,v-.006,signY+u*slope+delta)
    safety.face(at(-.192,-.034),at(.192,-.034),at(.192,.034),at(-.192,.034),red,safety.normal(0,-1))
  }
  board(safety,offset,'naksParkingRestriction',headU,v-.009,signY)
  safety.box(headU-.302,headU+.302,v,.015,2.72,3.32,pale)
  board(safety,offset,'naksTowZone',headU,v-.008,3.018)
  for(const yy of [3.71,3.18,2.88]) {
    safety.box(-.324,.045,-.01,.045,yy-.024,yy+.023,bracket)
    safety.box(-.107,.101,-.105,.105,yy-.044,yy+.042,bracket)
  }
}

export function naksAlleyShopWall(batch:GeometryBatch,start:Vertex,end:Vertex,normal:Normal,base:number,top:number) {
  const w=Math.hypot(end[0]-start[0],end[2]-start[2])
  const at=(u:number,y:number,lip:number):Vertex=>[start[0]+(end[0]-start[0])*u+normal[0]*lip,y,
    start[2]+(end[2]-start[2])*u+normal[2]*lip]
  const strip=(l:number,r:number,b:number,t:number,d:number,pigment:Color,kind=6,repeat=1) =>
    batch.quad(at(l,b,d),at(r,b,d),at(r,t,d),at(l,t,d),pigment,normal,kind,.66,(r-l)*w*repeat,(t-b)*repeat)
  strip(0,1,start[1],top,0,redBrick,23)
  strip(0,1,top-.27,top,.08,concreteFrame,21)
  if(normal[0]<.74 || w<4) return
  strip(.018,.982,base+.16,base+2.78,.042,smoke,16,.65)
  strip(0,1,base+2.79,base+3.15,.18,rubber)
  strip(.025,.975,base+3.08,base+3.135,.186,tint('#cfb16f'),34)
  const columns=Math.max(2,Math.round(w/3.4))
  for(let i=0;i<columns;i++) {
    const l=(i+.10)/columns,r=(i+.89)/columns
    for(const y of [base+4.14,base+7.21]) {
      strip(l,r,y,y+1.72,.036,rubber)
      strip(l+.035/columns,r-.035/columns,y+.09,y+1.63,.059,smoke,22)
      strip((l+r)*.5-.012/columns,(l+r)*.5+.012/columns,y+.07,y+1.65,.075,dark)
      strip(l-.05/columns,r+.049/columns,y-.05,y+.061,.127,concreteFrame,20)
    }
  }
}
