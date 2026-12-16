import { Color } from 'three'
import { Wall } from './gwanak-facades'
import { anamSign } from './anam-signs'
import type { GeometryBatch, Normal } from './meshes'
import { piVilleAxis, piVilleBase, piVilleContainers, piVilleCourt, piVilleCross, piVilleDecks, piVilleForecourt,
  piVilleFlights, piVilleLandings, piVilleModuleBounds, piVillePoint, piVilleStairs, piVilleUpperRails, storey } from './ku-piville-layout'

const paint = {
  silver:new Color('#bdbeb8'), red:new Color('#a33232'),
  burgundy:new Color('#73382e'), orange:new Color('#cf6823'),
}
const metal=new Color('#aeb3af')
const darkMetal=new Color('#62656a')
const rubber=new Color('#333938')
const glass=new Color('#425b5e')
const wood=new Color('#554338')
const pavers=new Color('#a29a90')
const retainingStone=new Color('#a29e92')
const up:Normal=[0,1,0]
const down:Normal=[0,-1,0]
const towardDepth:Normal=[-piVilleCross,0,-piVilleAxis]
const towardLength:Normal=[piVilleAxis,0,-piVilleCross]
const opposite=(normal:Normal):Normal=>[-normal[0],0,-normal[2]]

export function piVilleMesh(batch:GeometryBatch,ground:(x:number,z:number)=>number,signOffset:number) {
  const base=piVilleBase(ground)
  function face(u:number,d:number,endU:number,endD:number,y:number,normal:Normal) {
    const [x,z]=piVillePoint(u,d),[endX,endZ]=piVillePoint(endU,endD)
    return new Wall(batch,[x,base+y,z],[endX,base+y,endZ],normal,storey)
  }
  function beam(wall:Wall,left:number,low:number,right:number,high:number,depth:number,tint=metal,width=.07) {
    const length=Math.hypot(right-left,high-low)
    const x=width*(high-low)/length,y=width*(right-left)/length
    wall.face([[left-x,low+y],[left+x,low-y],[right+x,high-y],[right-x,high+y]],depth,tint)
  }
  function panel(wall:Wall,tint:Color,opening:'doors'|'glazed'|'steel') {
    const w=wall.width,high=storey-.14
    if(opening==='glazed') {
      wall.surface(.13,w-.13,.21,high-.08,glass,-.038,22,1.3)
      wall.surface(.13,w-.13,.21,.28,rubber,.006,6)
      wall.surface(.13,w-.13,high-.17,high-.08,rubber,.006,6)
      const frames=Math.max(2,Math.round(w/1.1))
      for(let i=0;i<=frames;i++) {
        const u=.13+i*(w-.26)/frames
        wall.fixture(u-.021,u+.021,.22,high-.074,-.06,.033,darkMetal)
      }
    } else {
      wall.surface(.105,w-.105,.14,high,tint,0,6)
      const shade=tint.clone().multiplyScalar(.68)
      const lit=tint.clone().multiplyScalar(1.13)
      for(let u=.20;u<w-.16;u+=.258) {
        wall.surface(u,u+.033,.14,high,shade,.014,6)
        wall.surface(u+.033,u+.086,.14,high,lit,.025,6)
      }
      if(opening==='doors') {
        wall.surface(w*.5-.016,w*.5+.016,.16,high-.025,rubber,.037,6)
        for(const u of [w*.18,w*.41,w*.59,w*.82]) {
          wall.fixture(u-.021,u+.021,.18,high-.032,.029,.082,tint)
          for(const y of [.31,1.20,high-.21]) wall.fixture(u-.064,u+.064,y,y+.06,.055,.097,tint)
        }
      }
    }
    for(const u of [.06,w-.06]) wall.fixture(u-.054,u+.054,.025,storey,-.046,.050,tint)
    for(const y of [.037,high]) wall.fixture(0,w,y,y+.111,-.031,.044,tint)
  }
  function slab(u:number,d:number,endU:number,endD:number,y:number,tint:Color,kind=6,thickness=.12,body=tint,sideKind=kind) {
    const wall=face(u,endD,endU,endD,y,towardDepth)
    wall.fixture(0,wall.width,-thickness,0,d-endD,0,body,sideKind)
    wall.deck(0,wall.width,.004,d-endD,0,tint,kind,up)
  }
  function rails(wall:Wall,tint:Color) {
    for(const y of [.22,.44,.66,.88,1.08]) wall.fixture(0,wall.width,y,y+.027,-.014,.014,tint)
    const supports=Math.ceil(wall.width/1.55)
    for(let i=0;i<=supports;i++) {
      const u=i*wall.width/supports
      wall.fixture(u-.023,u+.023,0,1.13,-.028,.028,tint)
    }
  }

  const court=piVilleCourt
  const stairs=piVilleStairs
  slab(court.left,court.near,court.right,court.far,storey,pavers,8,storey+.15,retainingStone,21)
  rails(face(court.right,court.near,court.left,court.near,storey,opposite(towardDepth)),metal)
  rails(face(court.left,court.far,court.right,court.far,storey,towardDepth),metal)
  rails(face(court.right,court.far,court.right,court.near,storey,towardLength),metal)
  rails(face(court.left,stairs.far,court.left,court.far,storey,opposite(towardLength)),metal)
  const going=(stairs.right-stairs.left)/stairs.treads
  for(let i=0;i<stairs.treads;i++) {
    const x=stairs.left+i*going,y=(i+1)*storey/stairs.treads
    slab(x,stairs.near,x+going,stairs.far,y,pavers,8,y+.17,retainingStone,21)
  }
  for(const d of [stairs.near,stairs.far]) {
    const rail=face(stairs.left,d,stairs.right,d,0,towardDepth)
    for(const y of [.36,.69,1.02]) beam(rail,0,y,rail.width,y+storey,.016,metal,.019)
    for(let i=0;i<=4;i++) {
      const u=i*rail.width/4,y=i*storey/4
      rail.fixture(u-.025,u+.025,y,y+1.08,-.027,.027,metal)
    }
  }

  for(const module of piVilleContainers) {
    const {direction,paint:key,end,glazedSide,level}=module
    const [u,d,endU,endD]=piVilleModuleBounds(module),y=level*storey,tint=paint[key]
    const south=face(endU,d,u,d,y,opposite(towardDepth))
    const north=face(u,endD,endU,endD,y,towardDepth)
    const west=face(u,d,u,endD,y,opposite(towardLength))
    const east=face(endU,endD,endU,d,y,towardLength)
    const side=glazedSide?'glazed':'steel'
    panel(south,tint,direction==='along'?side:end)
    panel(north,tint,direction==='along'?side:end)
    panel(west,tint,direction==='along'?end:side)
    panel(east,tint,direction==='along'?end:side)
    north.deck(0,north.width,storey-.018,d-endD,0,tint,6)
    north.deck(0,north.width,.018,d-endD,0,tint,6,down)
  }

  // Exposed steel on the auditorium carries the staggered cantilevers.
  for(const [u,endU,level] of [[6.6,18.79,0],[0,12.19,1],[0,12.19,2],[6.6,18.79,3]]) {
    for(const [a,b,d,n] of [[u,endU,9.752,towardDepth],[endU,u,0,opposite(towardDepth)]] as const) {
      const wall=face(a,d,b,d,level*storey,n)
      const spacing=wall.width/4
      for(let i=0;i<=4;i++) wall.fixture(i*spacing-.061,i*spacing+.061,0,storey,-.044,.144,metal)
      for(let i=0;i<4;i++) {
        const low=i%2===0?.14:storey-.12,high=storey+.02-low
        beam(wall,i*spacing,low,(i+1)*spacing,high,.151)
      }
      for(const y of [.041,storey-.055]) wall.fixture(-.069,wall.width+.069,y-.045,y+.045,0,.153,metal)
    }
  }

  for(const [i,[u,d,endU,endD,level]] of piVilleDecks.entries()) {
    const y=level*storey
    slab(u,d,endU,endD,y,wood,7,.17)
    if(i>=2) {
      const joists=face(u,endD,endU,endD,y,towardDepth)
      for(let at=.16;at<joists.width;at+=.51) {
        joists.fixture(at-.031,at+.031,-.29,-.17,d-endD,0,darkMetal)
      }
      for(const offset of [0,(d-endD)*.5,d-endD]) {
        joists.fixture(0,joists.width,-.35,-.17,offset-.043,offset+.043,metal)
      }
      continue
    }
    rails(face(endU,d,u,d,y,opposite(towardDepth)),metal)
    rails(face(u,endD,endU,endD,y,towardDepth),metal)
    if(level===4) rails(face(u,d,u,endD,y,opposite(towardLength)),metal)
  }

  const stairSteel=new Color('#777673')
  const oxidized=new Color('#785547')
  for(const [u,d,endU,endD,level] of piVilleLandings) {
    slab(u,d,endU,endD,level*storey,stairSteel,45,.13,darkMetal,6)
  }
  for(const {start,end,near,far,bottom,treads} of piVilleFlights) {
    const going=(end-start)/treads,rise=storey/(2*treads)
    for(let i=0;i<treads;i++) {
      const a=start+i*going,b=a+going,y=bottom+(i+1)*rise
      slab(Math.min(a,b),near,Math.max(a,b),far,y,stairSteel,45,.13,darkMetal,6)
      const lip=face(a,near,a,far,y,going>0?opposite(towardLength):towardLength)
      lip.fixture(.045,lip.width-.045,-.035,.009,-.011,.016,metal)
    }
    for(const d of [near+.07,far-.07]) {
      const stringer=face(start,d,end,d,bottom,towardDepth)
      beam(stringer,0,-.13,stringer.width,storey*.5-.13,.004,darkMetal,.12)
    }
  }

  for(const [u,d,endU,endD,bottom,top=bottom] of piVilleUpperRails) {
    const normal=towardRail(u,d,endU,endD)
    const wall=face(u,d,endU,endD,bottom,normal)
    const tint=bottom>=3*storey-.02 && d<6 && endD<6 ? paint.burgundy : metal
    if(top===bottom) {
      rails(wall,tint)
      continue
    }
    const rise=top-bottom
    for(const y of [.24,.47,.70,.92,1.08]) beam(wall,0,y,wall.width,rise+y,.009,tint,.018)
    for(let i=0;i<=3;i++) {
      const u=i*wall.width/3,y=i*rise/3
      wall.fixture(u-.021,u+.021,y,y+1.10,-.024,.024,tint)
      wall.fixture(u-.045,u+.046,y-.012,y+.036,-.047,.047,oxidized)
    }
  }

  function towardRail(u:number,d:number,endU:number,endD:number):Normal {
    if(u===endU) return d>endD?towardLength:opposite(towardLength)
    return u<endU?towardDepth:opposite(towardDepth)
  }

  const gallery=face(18.792,4.876,18.792,2.438,storey*3,towardLength)
  for(const u of [.13,1.14,2.16]) gallery.fixture(u-.028,u+.029,.04,2.33,-.019,.077,darkMetal)
  for(const y of [.075,2.29]) gallery.fixture(.10,2.19,y,y+.06,-.019,.079,darkMetal)
  for(const u of [1.04,1.24]) gallery.fixture(u-.019,u+.020,1.01,1.28,.076,.123,metal)

  const letters=anamSign('piVille',signOffset)
  const landmark=face(29.72,12.35,29.72,7.24,storey*4,towardLength)
  landmark.fixture(0,landmark.width,1.18,3.85,-.13,.18,paint.burgundy)
  landmark.signFace(letters,4.71,1.52,landmark.width*.5,2.55,.192)
  const roofBoard=face(12.9,-.01,6.61,-.01,storey*4,opposite(towardDepth))
  roofBoard.fixture(0,roofBoard.width,0,2.23,-2.41,.072,paint.red)
  roofBoard.signFace(letters,5.81,1.25,roofBoard.width*.5,1.15,.087)
  slab(6.6,0,12.9,2.438,storey*4+2.24,paint.burgundy)
}

export function piVilleApproach(paintGround:(outline:[number,number][],lift:number,pigment:Color,kind:number)=>void) {
  const [u,d,endU,endD]=piVilleForecourt
  paintGround([piVillePoint(u,d),piVillePoint(endU,d),piVillePoint(endU,endD),piVillePoint(u,endD)],.14,pavers,8)
}
