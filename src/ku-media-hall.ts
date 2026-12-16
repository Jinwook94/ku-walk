import { cinemaCourt } from './ku-cinema-court'
import { drawClippedCrown } from './ku-library-walk'
import { kuRoadAsphalt, kuRoadPaint } from './ku-street-materials'
import { mediaLobbyMesh } from './ku-media-lobby'
import { mediaLobbyDatum } from './ku-media-lobby-layout'
import { kuMediaEntryMesh } from './ku-media-entry'
import { Color, ShapeUtils, Vector2 } from 'three'
import { kuCinemaSignIndex } from './anam-signs'
import { tube } from './traffic-fixtures'
import { Wall } from './gwanak-facades'
import { cinemaJunction, cinemaJunctionLift, kuCinemaDatum, kuCinemaDecks, kuCinemaDoorSill, kuCinemaEdge, kuCinemaLabels, kuCinemaLane, kuCinemaLaneBollards,
  kuCinemaNormal, kuCinemaPoint, kuCinemaRails } from './ku-media-hall-layout'
import type { Geography } from './geo'
import type { GeometryBatch, Normal, Vertex } from './meshes'

type Ring = readonly (readonly [number,number])[]

const tower: Ring = [[-415.5,309.7],[-404,309.9],[-394.1,314.9],[-378.9,327.5],
  [-378.6,345.4],[-412.7,346],[-415.5,331]]
const sunshades: Ring = [[-415.8,311.8],[-402.4,311.9],[-399,318.2],[-399,340.7],[-415.3,341]]
const podium: Ring = [[-415.8,308.8],[-404,307.8],[-404.1,311.3],[-394.1,311.5],[-394.2,317.6],
  [-386.7,317.9],[-377.1,326],[-377.2,336.1],[-371.2,340.3],[-371.1,351.6],[-378.5,351.8],
  [-378.4,357.5],[-402.1,357.9],[-402.2,349.7],[-411.4,349.9],[-411.5,344.7],[-415.2,344.8]]
const cinema: Ring = [kuCinemaEdge[0],kuCinemaEdge[1],[-404,307.8],[-415.8,309.7],[-427.1,299.6],[-421.7,293.5]]
const stone = new Color('#aaa9a0')
const glass = new Color('#416b82')
const clearGlass = new Color('#547a89')
const mullion = new Color('#879fa9')
const metal = new Color('#454d52')
const shade = new Color('#6a6c62')
const wood = new Color('#644841')
const doorGlass = new Color('#343133')
const dark = new Color('#25282a')
const stringer = new Color('#46474b')
const steelEdge = new Color('#6d625e')
const railSteel = new Color('#8a8a83')
const treadEdge = new Color('#4a3d38')
const pavers = new Color('#96948b')
const lanePavers = new Color('#92979b')
const laneEdging = new Color('#a5a49a')
const bollardSteel = new Color('#77766e')
const bollardRed = new Color('#9c4535')
const bollardGold = new Color('#caac53')
const bollardOrange = new Color('#c96344')
const roof = new Color('#585d5d')
const up:Normal = [0,1,0]
const down:Normal = [0,-1,0]

function shell(batch:GeometryBatch,ring:Ring,bottom:number,top:number,decorate:(wall:Wall,index:number)=>void, soffit=false) {
  const contour=ring.map(([x,z])=>new Vector2(x,z))
  const orientation=Math.sign(ShapeUtils.area(contour))
  const vertex=({x,y}:Vector2,height:number):Vertex=>[x,height,y]
  for(const [a,b,c] of ShapeUtils.triangulateShape(contour,[])) {
    batch.tri(vertex(contour[a],top),vertex(contour[b],top),vertex(contour[c],top),roof,up,21)
    if(soffit) batch.tri(vertex(contour[c],bottom),vertex(contour[b],bottom),vertex(contour[a],bottom),dark,down,6)
  }
  for(const [i,[x,z]] of ring.entries()) {
    const [qx,qz] = ring[(i+1)%ring.length]
    const width=Math.hypot(qx-x,qz-z)
    const n:Normal=[(qz-z)/width*orientation,0,(x-qx)/width*orientation]
    decorate(new Wall(batch,[x,bottom,z],[qx,bottom,qz],n,top-bottom),i)
  }
}

function podiumWall(wall:Wall,low=0) {
  const {width,height} = wall
  wall.surface(0,width,low,height,stone,0,21,1)
  const bays = Math.max(1,Math.round(width/1.92))
  const span = width/bays
  for(let i=0;i<bays;i++) {
    const left=i*span+.19,right=(i+1)*span-.19
    wall.surface(left,right,Math.max(low,1.05),height-.52,clearGlass,.026,31,3.25)
    wall.panel(left-.11,left+.035,Math.max(low,.12),height,stone,.176,21)
    for (const y of [2.44,4.47,5.94,7.75,9.26]) {
      if(y>=low) wall.surface(left,right,y,y+.092,stone,.061,6)
    }
  }
  wall.panel(0,width,height-.34,height,shade,.28)
}

function towerWall(wall:Wall) {
  const {width,height} = wall
  wall.surface(0,width,0,height,glass,0,31,3.15)
  const fins=Math.max(2,Math.round(width/.88))
  for (let i=0;i<=fins;i++) {
    const x=width*i/fins
    wall.panel(x-.045,x+.045,0,height,mullion,.205)
  }
  wall.panel(0,width,height-.17,height,mullion,.15)
}

function louverWall(wall:Wall) {
  const {width,height} = wall
  wall.surface(0,width,0,height,glass,0,31,3.13)
  for (let y=.74;y<height-.19;y+=1.54) {
    wall.panel(-.08,width+.08,y,y+.115,shade,.63)
  }
  wall.panel(-.24,width+.24,height-.52,height,metal,.76)
}

export function kuMediaHallMesh(batch:GeometryBatch,geo:Geography,height:number,glazing:GeometryBatch|undefined) {
  const base = geo.rawHeight(-399.1,324)-.24
  const top=base+height
  const datum=kuCinemaDatum((x,z)=>geo.meshHeight(x,z))
  const sill=datum+kuCinemaDoorSill
  const terrain=(x:number,z:number)=>geo.meshHeight(x,z)
  const lobbyHeader=mediaLobbyDatum(terrain)+5.63-(base-2.6)
  shell(batch,podium,base-2.6,base+9.9,(wall,i)=>{
    if(i!==5) {
      podiumWall(wall,i===6||i===7 ? lobbyHeader : 0)
      return
    }
    const edge=wall.width-4.45
    podiumWall(wall.segment([0,0],[edge,0]))
    podiumWall(wall.segment([edge,0],[wall.width,0]),lobbyHeader)
  })
  shell(batch,tower,base+8.5,top,towerWall)
  shell(batch,sunshades,base+10.1,top-3,louverWall,true)
  const glassPavilion:Ring=[[-402.7,340.3],[-380,340.1],[-379.9,352],[-402.6,352.4]]
  shell(batch,glassPavilion,base+9.7,top-3.1,wall=>{
    const {width,height}=wall
    wall.surface(0,width,0,height,glass,0,31,3.1)
    for(let u=.35;u<width;u+=1.35) wall.panel(u,u+.25,.03,height-.64,stone,.18,21)
    wall.panel(-.26,width+.26,height-.7,height,shade,.78)
  },true)

  // The cinema's wood volume projects over the path on concrete piers.
  const cinemaBottom=sill-.32
  shell(batch,cinema,cinemaBottom,cinemaBottom+10.9,(wall,i)=>{
    const {width,height}=wall
    if(i!==0) {
      wall.surface(0,width,0,height,wood,0,44)
    } else {
      wall.surface(0,width,3.14,height,wood,0,44)
      wall.surface(9.51,width,0,3.14,wood,0,44)
      wall.surface(0,7.74,0,3.14,wood,0,44)
      wall.fixture(7.74,9.51,2.72,3.14,-.54,-.008,dark)
      wall.fixture(7.74,7.87,0,2.72,-.54,.002,dark)
      wall.fixture(9.38,9.51,0,2.72,-.54,.002,dark)
      wall.surface(7.87,9.38,0,2.72,dark,-.55,6)
      wall.surface(7.94,9.31,.29,2.58,doorGlass,-.49,6)
      for (const u of [7.95,8.625,9.30]) wall.panel(u-.024,u+.024,.29,2.58,metal,-.46)
      for (const y of [.29,2.55]) wall.panel(7.94,9.31,y,y+.03,metal,-.46)
      for (const u of [8.53,8.72]) wall.fixture(u-.013,u+.013,1.16,1.36,-.457,-.425,railSteel)
      for (const center of [8.08,9.01]) {
        wall.deck(center-.072,center+.072,2.716,-.37,-.22,stone,14,down)
      }
      for(const [i,label] of kuCinemaLabels.entries()) {
        const index=kuCinemaSignIndex(geo.data.storefronts?.length ?? 0)+i
        wall.signFace(index,label.width,label.height,width*.218,height-.74-i*1.12,.038)
      }
    }
    wall.fixture(0,width,height-.115,height+.025,-.09,.085,metal)
    // A slim metal guard sits above the timber cladding, set back from the cap.
    const guard=wall.segment([0,-.16],[width,-.16])
    for (const y of [height+.13,height+.35]) guard.fixture(0,width,y,y+.03,-.014,.021,railSteel)
    const posts=Math.ceil(width/1.2)
    for (let n=0;n<=posts;n++) {
      const u=n*width/posts
      guard.fixture(u-.014,u+.014,height,height+.38,-.014,.016,railSteel)
    }
  },true)

  for (const [u,d] of [[3.3,-2.7],[9.9,-3.1],[15,-3.4]]) {
    const ring:Ring=[kuCinemaPoint(u-.44,d-.49),kuCinemaPoint(u+.44,d-.49),
      kuCinemaPoint(u+.44,d+.49),kuCinemaPoint(u-.44,d+.49)]
    const ground=Math.min(...ring.map(([x,z])=>geo.meshHeight(x,z)))
    shell(batch,ring,ground-.21,cinemaBottom,wall=>wall.surface(0,wall.width,0,wall.height,stone,0,21))
  }
  cinemaStairs(batch,datum)
  kuMediaEntryMesh(batch,terrain)
  mediaLobbyMesh(batch,glazing ?? batch,terrain,geo.data.storefronts?.length ?? 0)
}

export function kuCinemaApproach(
  batch:GeometryBatch,geo:Geography,
  paint:(outline:[number,number][],lift:number|((x:number,z:number)=>number),tint:Color,kind:number)=>void,
) {
  cinemaCourt(batch,(x,z)=>geo.meshHeight(x,z),paint)
  const patch=(left:number,right:number,near:number,far:number)=>[kuCinemaPoint(left,near),
    kuCinemaPoint(right,near),kuCinemaPoint(right,far),kuCinemaPoint(left,far)]
  const {left,right,start,end,near,far,base}=cinemaJunction
  const asphalt=new Color('#918787'),white=new Color('#d8d4c9'),gold=new Color('#d9a743')
  paint(patch(left,right,start,near),base,asphalt,kuRoadAsphalt)
  paint(patch(left,right,far,end),base,asphalt,kuRoadAsphalt)
  // Split every paint band at the same depth stations as the speed hump.
  // This keeps both edges of each stripe on the crown even where terrain folds.
  const paintHeight=(x:number,z:number)=>cinemaJunctionLift(x,z)+.009
  for(let i=0;i<10;i++) {
    const a=near+(far-near)*i/10,b=near+(far-near)*(i+1)/10
    paint(patch(left,right,a,b),cinemaJunctionLift,asphalt,kuRoadAsphalt)
    if(b>42.74) paint(patch(left+1.61,left+1.72,Math.max(42.74,a),b),paintHeight,white,kuRoadPaint)
    for(let j=0;j<16;j++) {
      const u=-2.71+j*.36
      paint(patch(u,u+.36,a,b),paintHeight,j%2 ? white : gold,kuRoadPaint)
    }
  }
  // The white edge line sweeps into the right-hand garage turn.
  const bend=(angle:number,r:number)=>kuCinemaPoint(left+r*Math.sin(angle),42.74-r*Math.cos(angle))
  for(let i=0;i<12;i++) {
    const a=i*Math.PI/24,b=(i+1)*Math.PI/24
    paint([bend(a,1.61),bend(b,1.61),bend(b,1.72),bend(a,1.72)],paintHeight,white,kuRoadPaint)
  }
  paint(patch(left+1.61,left+1.72,far,end),base+.012,white,kuRoadPaint)
  // Planting along the stone facade, with a break for the side path.
  for(const [from,to] of [[24.7,31.9],[34.1,40.7]]) {
    paint(patch(4.37,6.41,from,to),.124,new Color('#745e48'),0)
    paint(patch(4.18,4.37,from,to),.225,laneEdging,21)
    for(let i=0;i<7;i++) {
      const d=from+(i+.5)*(to-from)/7
      const [x,z]=kuCinemaPoint(4.96+.18*Math.sin(i*7),d)
      drawClippedCrown(batch,[x,geo.meshHeight(x,z)+.59,z],.80,.54+.09*Math.cos(i*5),i+7)
    }
  }
  paint(patch(right,4.18,34.1,40.7),base,asphalt,kuRoadAsphalt)
  paint(patch(1.9,9.3,12.56,20.8),.083,pavers,8)
  paint(patch(5.25,9.3,4,12.56),.083,pavers,8)
  for(let i=1;i<kuCinemaLane.length;i++) {
    const from=kuCinemaLane[i-1],to=kuCinemaLane[i]
    paint([
      kuCinemaPoint(from.right,from.depth),kuCinemaPoint(from.left,from.depth),
      kuCinemaPoint(to.left,to.depth),kuCinemaPoint(to.right,to.depth),
    ],.124,lanePavers,8)
    for (const edge of ['right','left'] as const) {
      const u=from[edge],v=to[edge],offset=edge==='left' ? .13 : -.13
      const a=kuCinemaPoint(u,from.depth),b=kuCinemaPoint(v,to.depth)
      paint([a,b,kuCinemaPoint(v+offset,to.depth),kuCinemaPoint(u+offset,from.depth)],.132,laneEdging,21)
      const lip=(point:[number,number],y:number):Vertex=>[point[0],geo.meshHeight(...point)+y,point[1]]
      const dx=b[0]-a[0],dz=b[1]-a[1],length=Math.hypot(dx,dz)
      const [start,end,side]=edge==='left' ? [a,b,1] as const : [b,a,-1] as const
      batch.quad(lip(start,.026),lip(end,.026),lip(end,.129),lip(start,.129),
        laneEdging,[-dz/length*side,0,dx/length*side],21,1,length,.10)
    }
  }
  for(const {point:[x,z],radius,height,flexible} of kuCinemaLaneBollards) {
    const floor=geo.meshHeight(x,z)+.07
    const post=(from:number,to:number,width:number,tint:Color,kind=6)=>
      tube(batch,[x,floor+from,z],[x,floor+to,z],width,tint,width,kind)
    post(0,height,radius,flexible ? bollardOrange : bollardSteel,flexible ? 6 : 7)
    if(flexible) {
      post(0,.045,radius+.026,bollardOrange)
      for(const y of [.43,.61]) post(y,y+.061,radius+.003,laneEdging)
    } else {
      post(height-.19,height-.135,radius+.004,bollardRed)
      post(height-.135,height-.086,radius+.004,bollardGold)
      post(height-.045,height+.004,radius+.008,railSteel,7)
    }
  }
}

function cinemaStairs(batch:GeometryBatch,datum:number) {
  const [a,b]=kuCinemaEdge
  const wall=new Wall(batch,[a[0],datum,a[1]],[b[0],datum,b[1]],kuCinemaNormal,kuCinemaDoorSill)
  for(const {left,right,near,far,rise} of kuCinemaDecks) {
    const beam=.21
    wall.deck(left,right,rise,near,far,wood,44)
    wall.deck(left,right,rise-beam,near,far,stringer,6,down)
    wall.side(left,rise-beam,rise,near,far,-1,stringer)
    wall.side(right,rise-beam,rise,near,far,1,stringer)
    const back=wall.segment([left,near],[right,near])
    const front=wall.segment([right,far],[left,far])
    back.surface(0,right-left,rise-beam,rise,treadEdge,0,6)
    front.surface(0,right-left,rise-beam,rise,treadEdge,0,6)
  }
  for(const {from:[u,d,low],to:[v,e,high]} of kuCinemaRails) {
    const rail=wall.segment([u,d],[v,e])
    const posts=Math.ceil(rail.width/.16)
    const [startX,startZ]=kuCinemaPoint(u,d),[endX,endZ]=kuCinemaPoint(v,e)
    const railPoint=(t:number,h:number):Vertex=>
      [startX+(endX-startX)*t,datum+low+(high-low)*t+h,startZ+(endZ-startZ)*t]
    for(let i=0;i<=posts;i++) {
      const t=i/posts
      tube(batch,railPoint(t,.015),railPoint(t,1.015),.013,railSteel,.013,6)
    }
    tube(batch,railPoint(0,1.02),railPoint(1,1.02),.029,steelEdge,.029,6)
    const inside=wall.segment([v,e],[u,d])
    for(const [bottom,top,tint] of [[-.26,.084,stringer],[.065,.097,steelEdge]] as const) {
      rail.face([[0,low+bottom],[rail.width,high+bottom],[rail.width,high+top],[0,low+top]],.051,tint)
      inside.face([[0,high+bottom],[inside.width,low+bottom],[inside.width,low+top],[0,high+top]],.041,tint)
    }
  }
}
