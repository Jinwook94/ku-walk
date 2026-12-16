import { Color } from 'three'
import { anamSign } from './anam-signs'
import type { Geography } from './geo'
import { Wall } from './gwanak-facades'
import { bugaksanWallEastEnd } from './ku-bugaksan-wall-layout'
import type { GeometryBatch, Normal, Vertex } from './meshes'
import { tube } from './traffic-fixtures'
import {
  jongamHouseFence, jongamJunctionCabinet, jongamJunctionFixtures, jongamJunctionWall, jongamWallCap, jongamWallCrest, jongamWallRetreat,
} from './ku-jongam-junction-layout'

type Point = [number,number]
type Pave = (outline:Point[],lift:number,ink:Color,kind:number)=>void
const up:Normal=[0,1,0]
const brick=new Color('#785046')
const eave=new Color('#785d4f')
const sill=new Color('#ada99f')
const frame=new Color('#3e504d')
const glass=new Color('#486a66')
const mint=new Color('#6b9b92')
const fence=new Color('#98958c')
const support=new Color('#5b6a76')
const joints=new Color('#475760')
const rock=new Color('#75766a')
const rail=new Color('#594e49')
const concrete=new Color('#a29e90')
const sidewalk=new Color('#969891')
const drain=new Color('#454b45')
const redCurb=new Color('#9a4237')
const copper=new Color('#ad5436')
const chrome=new Color('#aeb6b2')
const yellow=new Color('#c79f37')
const charcoal=new Color('#323733')
const roadBlue=new Color('#225282')

export function jongamJunctionHomeWall(wall:Wall,foot:number) {
  const {width:w,height:h,normal}=wall
  const floor=Math.max(0,foot)
  wall.surface(0,w,0,h,brick,0,23,1.32)
  wall.fixture(0,w,h-.42,h-.14,-.08,.20,eave,23,1.32)
  wall.fixture(0,w,h-.15,h+.105,-.09,.32,eave)
  wall.surface(0,w,0,floor+.48,sill,.019,21,1)
  if(w<.55) return
  const streetFace=normal[2]>.55 && w>7
  const bays=Math.max(1,Math.round(w/(streetFace?2.66:4.1)))
  const span=w/bays
  for(let floorIndex=0;floorIndex<3;floorIndex++) {
    const y=floor+1.16+floorIndex*2.68
    const low=y+.02,high=Math.min(h-.48,y+1.49)
    const front=streetFace?.265:.086
    for(let i=0;i<bays;i++) {
      const center=span*(i+.5)
      const half=Math.min(span*.39,streetFace?1.27:w<2.56?.38:.83)
      const a=center-half,b=center+half
      if(streetFace) wall.fixture(a-.095,b+.095,low-.11,high+.08,-.033,front,frame)
      wall.glass(a,b,low,high,streetFace?mint:glass,2,front+.013,.64)
      wall.fixture(a-.11,b+.11,low-.105,low-.046,-.03,front+.095,sill,21,1)
      wall.fixture(a-.10,b+.10,high+.012,high+.082,-.029,front+.066,sill,21,1)
      wall.fixture(center-.024,center+.024,low,high,front+.015,front+.06,frame)
      if (streetFace && i%2===0 && floorIndex<2) {
        wall.fixture(b-.57,b+.16,y-.34,y+.19,front+.041,front+.33,concrete)
        wall.surface(b-.46,b+.07,y-.255,y+.101,drain,front+.338,26)
      }
    }
    if(streetFace) wall.fixture(span*.12,w-span*.10,y-.31,y-.20,-.025,.28,sill,21,1)
  }
  if(streetFace && w>9) {
    // The turquoise arched cover sits behind the edge of the roof.
    const radius=1.20,mid=w*.23
    const near=-.62,far=-3.95,base=h+.24
    const arcs=Array.from({length:9},(_,i)=>{
      const angle=i*Math.PI/8
      return [mid+radius*Math.cos(angle),base+.71*Math.sin(angle)] as const
    })
    for(let i=1;i<arcs.length;i++) {
      const [a,y]=arcs[i-1],[b,z]=arcs[i]
      const sash=wall.segment([a,near],[b,near],0)
      sash.face([[0,y],[sash.width,z],[sash.width,z+.035],[0,y+.035]],.025,frame)
      const incline=wall.segment([a,near],[a,far],0)
      const across=b-a
      incline.ramp(0,incline.width,across,0,z,y,mint)
    }
  }
}

function fenceWall(batch:GeometryBatch,geo:Geography) {
  for(let i=1;i<jongamHouseFence.length;i++) {
    const [ax,az]=jongamHouseFence[i-1],[bx,bz]=jongamHouseFence[i]
    const w=Math.hypot(bx-ax,bz-az)
    const normal:Normal=[(az-bz)/w,0,(bx-ax)/w]
    const count=Math.ceil(w/.22)
    const point=(t:number,y:number,d=0):Vertex=>{
      const x=ax+(bx-ax)*t,z=az+(bz-az)*t
      return [x+normal[0]*d,geo.meshHeight(x,z)+y,z+normal[2]*d]
    }
    for(let k=0;k<count;k++) {
      const start=k/count,end=(k+1)/count
      batch.quad(point(start,-.11),point(end,-.11),point(end,.77),point(start,.77),brick,normal,23,1.32,w/count,.88)
      const length=end-start
      const middle=(start+end)/2
      const l=start+.06*length,r=end-.06*length
      batch.quad(point(l,.74,.019),point(r,.74,.019),point(r,1.28,.019),point(l,1.28,.019),fence,normal,6)
      batch.tri(point(l,1.28,.019),point(r,1.28,.019),point(middle,1.42,.019),fence,normal,6)
    }
    for(const [lo,hi] of [[.68,.77],[.95,1.015],[1.18,1.23]]) {
      batch.quad(point(0,lo,.032),point(1,lo,.032),point(1,hi,.032),point(0,hi,.032),lo<.8?eave:rail,normal,6)
    }
  }
}

function drawJunctionWall(batch:GeometryBatch,geo:Geography,pave:Pave) {
  for (const [index,{ax,az,bx,bz,width,tx,tz,startOffset,endOffset}] of jongamJunctionWall.entries()) {
    const point=(u:number,d:number):Point=>{
      const f=u/width
      return [ax+tx*u+(startOffset[0]+(endOffset[0]-startOffset[0])*f)*d,
        az+tz*u+(startOffset[1]+(endOffset[1]-startOffset[1])*f)*d]
    }
    const foot=(u:number)=>geo.meshHeight(...point(u,0))+.035
    const at=(u:number,d:number,y:number):Vertex=>{
      const [x,z]=point(u,d)
      return [x,foot(u)+y,z]
    }
    const crest=(u:number)=>jongamWallCrest(ax+tx*u)
    const normal:Normal=[tz,0,-tx]
    const count=Math.ceil(width/1.78)
    for(let i=0;i<count;i++) {
      const b=(i+1)*width/count
      const a=Math.max(i*width/count,(bugaksanWallEastEnd-ax)/tx)
      if (a>=b) continue
      const ca=crest(a),cb=crest(b)
      batch.quad(at(a,0,-.20),at(b,0,-.20),at(b,0,jongamWallCap),at(a,0,jongamWallCap),support,normal,21,2.9,b-a,jongamWallCap)
      batch.quad(at(a,-.018,-.15),at(a+.084,-.018,-.15),at(a+.084,-.018,jongamWallCap),at(a,-.018,jongamWallCap),joints,normal,6)
      batch.quad(at(a,-.08,jongamWallCap),at(b,-.08,jongamWallCap),at(b,.90,jongamWallCap),at(a,.90,jongamWallCap),concrete,up,21)
      batch.quad(at(a,.90,jongamWallCap),at(b,.90,jongamWallCap),at(b,jongamWallRetreat,cb),at(a,jongamWallRetreat,ca),
        rock,normal,21,8.3,b-a,(ca+cb)*.5-jongamWallCap)
      batch.quad(at(a,jongamWallRetreat,ca),at(b,jongamWallRetreat,cb),at(b,jongamWallRetreat+.23,cb),at(a,jongamWallRetreat+.23,ca),concrete,up,21)
      for(let bar=0;bar<7;bar++) {
        const u=a+(b-a)*bar/7
        const y=crest(u)
        tube(batch,at(u,jongamWallRetreat+.07,y),at(u,jongamWallRetreat+.07,y+.94),bar===0?.035:.014,rail,.014,5)
      }
      for(const y of [.19,.88]) {
        tube(batch,at(a,jongamWallRetreat+.07,ca+y),at(b,jongamWallRetreat+.07,cb+y),.03,rail,.03,5)
      }
    }
    pave([point(0,-.76),point(width,-.76),point(width,-.02),point(0,-.02)],.217,sidewalk,25)
    pave([point(0,-.93),point(width,-.93),point(width,-.81),point(0,-.81)],.203,yellow,5)
    if(index===3) {
      pave([point(0,-.83),point(4.8,-.83),point(4.8,-.66),point(0,-.66)],.243,redCurb,6)
    }
    if(index===1) {
      const drainAt=width*.65
      pave([point(drainAt,-5.18),point(drainAt+.19,-5.18),point(drainAt+.19,-.80),point(drainAt,-.80)],.211,drain,6)
      for(let v=-5.13;v<-.88;v+=.115) {
        pave([point(drainAt+.012,v),point(drainAt+.178,v),point(drainAt+.178,v+.022),point(drainAt+.012,v+.022)],.217,chrome,6)
      }
    }
    if(index===jongamJunctionWall.length-1) {
      batch.quad([bx,foot(width)-.18,bz],at(width,.90,-.18),at(width,.90,jongamWallCap),[bx,foot(width)+jongamWallCap,bz],
        support,[tx,0,tz],21)
    }
  }
}

function drawJunctionFixtures(batch:GeometryBatch,geo:Geography) {
  const [{point:[px,pz]},...mirrors]=jongamJunctionFixtures
  const base=geo.meshHeight(px,pz)+.13
  const pole=(height:number,x=0,z=0):Vertex=>[px+x,base+height,pz+z]
  tube(batch,pole(0),pole(8.37),.136,concrete,.073,10)
  tube(batch,pole(5.33),pole(5.64,.25,-1.24),.039,charcoal,.031,8)
  tube(batch,pole(5.61,.23,-1.18),pole(5.62,.28,-1.38),.091,charcoal,.045,8)
  const placards=[
    {label:'jongamJunctionBukaksan',x:-.96,z:-.13,fwd:[1,0]},
    {label:'jongamJunctionJongam',x:.10,z:-.72,fwd:[.33,-.944]},
  ] as const
  const count=geo.data.storefronts?.length ?? 0
  for(const {label,x,z,fwd:[dx,dz]} of placards) {
    const plate=new Wall(batch,pole(3.50,x-dx*.77,z-dz*.77),pole(3.50,x+dx*.77,z+dz*.77),[dz,0,-dx],.37)
    plate.fixture(0,1.54,-.015,.375,-.034,.024,roadBlue)
    plate.signFace(anamSign(label,count),1.53,.38,.77,.18,.030)
    plate.signFace(anamSign(label,count),1.53,.38,.77,.18,-.039,false,true)
  }
  for(const [offset,sag] of [[-.28,1.12],[.30,.86],[.01,1.53]]) {
    const cable=(t:number)=>pole(7.55+offset+t*.69-(sag+1)*t*(1-t),-17.2*t,-2.0*t+offset)
    for(let i=0;i<9;i++) tube(batch,cable(i/9),cable((i+1)/9),.013,charcoal,.013,5)
  }

  const [cx,cz]=jongamJunctionCabinet
  const y=geo.meshHeight(cx,cz)+.22
  const cabinet=new Wall(batch,[cx-.41,y,cz-.27],[cx+.41,y,cz-.27],[0,0,-1],1.17)
  cabinet.fixture(0,.82,0,1.11,-.41,0,concrete)
  cabinet.fixture(-.018,.838,1.08,1.15,-.431,.024,chrome)
  cabinet.fixture(.08,.74,.10,1.06,-.013,.037,support)
  cabinet.fixture(.31,.51,.63,.71,.039,.051,sill)
  cabinet.fixture(.65,.683,.61,.76,.05,.073,charcoal)
  for(const [index,{point:[x,z]}] of mirrors.entries()) {
    const floor=geo.meshHeight(x,z)+.19
    const front=index===0?-.69:.49
    const right=Math.sqrt(1-front*front)
    const normal:Normal=[front,0,-right]
    tube(batch,[x,floor,z],[x,floor+2.01,z],.053,copper,.044,8)
    const circle=(angle:number,r:number,lift:number):Vertex=>{
      const s=r*Math.cos(angle)
      return [x+s*right+(lift+.07)*front,floor+2.01+r*Math.sin(angle),z+s*front-(lift+.07)*right]
    }
    for(let i=0;i<24;i++) {
      const a=i*Math.PI/12,b=(i+1)*Math.PI/12
      batch.quad(circle(a,.344,0),circle(b,.344,0),circle(b,.309,.020),circle(a,.309,.020),copper,normal,6)
      batch.tri(circle(0,0,.070),circle(a,.309,.020),circle(b,.309,.020),chrome,normal,28)
    }
  }
}

export function drawJongamJunction(batch:GeometryBatch,geo:Geography,pave:Pave) {
  drawJunctionWall(batch,geo,pave)
  fenceWall(batch,geo)
  drawJunctionFixtures(batch,geo)
}
