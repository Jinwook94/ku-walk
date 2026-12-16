import { Color } from 'three'
import { anamSign } from './anam-signs'
import type { GeometryBatch,Normal } from './meshes'
import { sportsCenter as s } from './ku-sports-center-layout'
import { at,padSurface,wall } from './ku-sports-center-mesh'
import { sportsDryWashLift,sportsShowerStalls,sportsWashMirror,sportsWashRooms,sportsWetWashLift,type SportsWash } from './ku-sports-wash-layout'
import { tube } from './traffic-fixtures'

const ceramic=new Color('#bcb4a8')
const floorTile=new Color('#c8c6bb')
const ceiling=new Color('#d8d4c6')
const porcelain=new Color('#e3e3db')
const concrete=new Color('#b7b6ad')
const frame=new Color('#575956')
const metal=new Color('#727b7c')
const nickel=new Color('#b0b4ae')
const frost=new Color('#a6b8b7')
const light=new Color('#f8efe0')
const charcoal=new Color('#383b3b')
const basinBottom=new Color('#989f99')
const basinGlaze=new Color('#c6ccc3')
const up:Normal=[0,1,0],down:Normal=[0,-1,0]
const tile=69
const head=2.55

function solid(batch:GeometryBatch,a:number,b:number,c:number,d:number,y:number,h:number,color:Color,kind=6) {
  const p=wall(batch,a,d,b,d,y,h,-1)
  p.fixture(0,p.width,0,h,c-d,0,color,kind)
}

function tiledWall(batch:GeometryBatch,a:number,c:number,b:number,d:number,y:number,h=head) {
  const p=wall(batch,a,c,b,d,y,h)
  p.surface(0,p.width,0,h,ceramic,0,tile)
  return p
}

function line(batch:GeometryBatch,u:number,d:number,y:number,v:number,f:number,z:number,r:number,paint=nickel) {
  tube(batch,at(u,d,y),at(v,f,z),r,paint,r,10)
}

function doorOnSide(batch:GeometryBatch,glazing:GeometryBatch,u:number,d:number,width:number,y:number,facing:number,frosted:boolean) {
  const a=d-width*.5,b=d+width*.5
  const gate=wall(batch,u,a,u,b,y,2.17,facing)
  for(const v of [.018,gate.width-.018]) gate.fixture(v-.026,v+.026,0,2.18,-.057,.047,metal)
  gate.fixture(0,gate.width,2.142,2.199,-.055,.047,metal)
  const leaf=wall(batch,u,a,u+.71*facing,a+.083,y,2.138,1)
  if(frosted){
    leaf.translucentPane(glazing,.019,leaf.width-.021,.055,2.106,frost,.013,.61)
    for(const p of [.017,leaf.width-.02]) leaf.fixture(p-.018,p+.019,.030,2.133,-.018,.022,metal)
  }else{
    leaf.fixture(0,leaf.width,.038,2.130,-.022,.026,frame)
  }
  leaf.fixture(leaf.width-.105,leaf.width-.078,.88,1.01,-.042,.066,nickel)
}

function wallWithGap(batch:GeometryBatch,u:number,a:number,b:number,d:number,width:number,y:number) {
  tiledWall(batch,u,a,u,d-width*.5,y)
  tiledWall(batch,u,d+width*.5,u,b,y)
  const lintel=wall(batch,u,d-width*.5,u,d+width*.5,y,head)
  lintel.surface(0,lintel.width,2.16,head,ceramic,0,tile)
}

function vanity(batch:GeometryBatch,r:SportsWash,y:number) {
  const a=r.left+.045,b=a+.51,c=r.sinkFar,d=r.sinkNear
  const rim=y+.843
  const group=[c+(d-c)*.27,c+(d-c)*.73]
  solid(batch,a,b-.018,c,d,y+.594,.126,concrete,tile)
  const side=wall(batch,b,c,b,d,y+.592,.25)
  side.fixture(0,side.width,0,.255,-.097,0,concrete,tile)
  let start:number=c
  for(const mid of group){
    const inner=mid-.16,outer=mid+.16
    padSurface(batch,a,b,start,inner,rim,porcelain)
    padSurface(batch,a,a+.135,inner,outer,rim,porcelain)
    padSurface(batch,b-.056,b,inner,outer,rim,porcelain)
    const a0=at(a+.135,inner,rim),a1=at(a+.135,outer,rim),b0=at(b-.056,inner,rim),b1=at(b-.056,outer,rim)
    const p0=at(a+.19,inner+.048,rim-.108),p1=at(a+.19,outer-.048,rim-.108)
    const q0=at(b-.109,inner+.048,rim-.108),q1=at(b-.109,outer-.048,rim-.108)
    for(const points of [[a0,b0,q0,p0],[b0,b1,q1,q0],[b1,a1,p1,q1],[a1,a0,p0,p1]] as const){
      const [p,q,r]=points
      const ax=q[0]-p[0],ay=q[1]-p[1],az=q[2]-p[2]
      const bx=r[0]-p[0],by=r[1]-p[1],bz=r[2]-p[2]
      const normal:Normal=[ay*bz-az*by,az*bx-ax*bz,ax*by-ay*bx]
      const facing=normal[1]<0?-1:1
      const length=Math.hypot(...normal)
      batch.quad(...points,basinGlaze,[normal[0]*facing/length,normal[1]*facing/length,normal[2]*facing/length],6)
    }
    padSurface(batch,a+.19,b-.109,inner+.048,outer-.048,rim-.108,basinBottom)
    line(batch,a+.27,mid,rim-.108,a+.27,mid,rim-.102,.027,metal)
    line(batch,a+.072,mid,rim,a+.072,mid,rim+.159,.019)
    line(batch,a+.072,mid,rim+.151,a+.221,mid,rim+.151,.015)
    line(batch,a+.221,mid,rim+.151,a+.221,mid,rim+.122,.015)
    line(batch,a+.076,mid+.084,rim,a+.076,mid+.084,rim+.058,.013)
    start=outer
  }
  padSurface(batch,a,b,start,d,rim,porcelain)
  const spec=sportsWashMirror(r)
  const mirror=wall(batch,spec.u,spec.far,spec.u,spec.near,y,2.40)
  mirror.fixture(0,mirror.width,spec.low-.046,spec.high+.054,-.026,.013,frame)
  mirror.glass(.025,mirror.width-.026,spec.low,spec.high,frost,1,.026,2.84)
  mirror.surface(.022,mirror.width-.024,spec.low-.063,spec.low-.043,light,.033,34,.65)
  mirror.surface(.022,mirror.width-.024,spec.high+.050,spec.high+.078,light,.033,34,.65)
  for(const p of [-.09,.07]) mirror.surface(0,mirror.width,spec.low+p,spec.low+p+.009,nickel,.031,6)
}

export function toiletFixture(batch:GeometryBatch,u:number,d:number,y:number) {
  solid(batch,u-.13,u+.14,d-.171,d+.17,y+.008,.31,porcelain)
  solid(batch,u-.21,u-.09,d-.18,d+.18,y+.29,.348,porcelain)
  const outer=.259,inner=.173,top=y+.425
  for(let i=0;i<16;i++){
    const a=i*Math.PI/8,b=(i+1)*Math.PI/8
    const p=(angle:number,r:number,h:number)=>at(u+Math.cos(angle)*r,d+Math.sin(angle)*r*.81,h)
    batch.quad(p(a,outer,top-.035),p(b,outer,top-.035),p(b,inner,top),p(a,inner,top),porcelain,up,6)
    batch.tri(at(u,d,top-.114),p(a,inner,top),p(b,inner,top),basinBottom,up,6)
  }
}

function toiletPartitions(batch:GeometryBatch,r:SportsWash,y:number) {
  const front=r.left+1.16
  const pitch=(r.wetEnd-r.wetStart)/r.toiletCount
  for(let i=0;i<r.toiletCount;i++){
    const a=r.wetStart+i*pitch,b=a+pitch,t=(a+b)*.5
    solid(batch,r.left,front,a-.026,a+.032,y+.05,2.18,metal)
    // The opaque polished doors leave a small kick gap as in the completed room.
    const door=wall(batch,front,a+.022,front,b-.022,y,2.22)
    door.fixture(.021,door.width-.031,.061,2.18,-.034,.013,frame)
    door.fixture(door.width-.112,door.width-.085,.946,1.042,.015,.056,nickel)
    toiletFixture(batch,r.left+.48,t,y)
  }
  solid(batch,r.left,front,r.wetEnd-.027,r.wetEnd+.028,y+.05,2.18,metal)
  if(r.floor===1){
    const strip=tiledWall(batch,r.toiletRight-.059,r.wetEnd+.04,r.toiletRight-.059,r.wetStart+.3,y)
    for(let i=.46;i<strip.width-.35;i+=.79){
      strip.fixture(i-.142,i+.142,.53,.974,-.012,.191,porcelain)
      strip.fixture(i-.12,i+.12,.603,.659,.181,.205,concrete)
      strip.fixture(i-.027,i+.027,.984,1.025,0,.061,nickel)
    }
  }
}

function showerPartitions(batch:GeometryBatch,glazing:GeometryBatch,r:SportsWash,base:number) {
  const y=base+sportsWetWashLift,dry=base+sportsDryWashLift
  for(const stall of sportsShowerStalls(r)){
    const {left:a,right:b,far:c,near:d,edge,side}=stall
    padSurface(batch,a,b,c,d,y,floorTile,tile)
    solid(batch,a,b,c-.024,c+.025,y,head,ceramic,tile)
    solid(batch,a,b,d-.020,d+.022,y,head,ceramic,tile)
    const opening=wall(batch,edge,c,edge,d,y,head,side)
    const center=(d-c)*.5,left=center-stall.width*.5,right=center+stall.width*.5
    opening.fixture(0,left,0,head,-.036,.029,ceramic,tile)
    opening.fixture(right,opening.width,0,head,-.036,.029,ceramic,tile)
    opening.fixture(left,right,2.17,head,-.037,.030,ceramic,tile)
    if(stall.open) doorOnSide(batch,glazing,edge,stall.door,stall.width,y,-side,true)
    else{
      opening.translucentPane(glazing,left+.021,right-.024,.045,2.154,frost,.012,.64)
      for(const u of [left+.01,right-.01]) opening.fixture(u-.025,u+.025,.032,2.179,-.030,.028,nickel)
      opening.fixture(left,right,2.154,2.193,-.030,.031,nickel)
      opening.fixture(right-.104,right-.074,.920,1.032,-.031,.060,nickel)
    }
    const back=side===1?a+.082:b-.082
    const mid=(c+d)*.5
    line(batch,back,mid,y+1.07,back,mid,y+2.06,.016)
    line(batch,back,mid,y+2.055,back+side*.22,mid,y+2.055,.017)
    line(batch,back+side*.22,mid,y+2.026,back+side*.22,mid,y+2.059,.067,nickel)
    line(batch,back,mid-.105,y+1.108,back,mid+.102,y+1.108,.020)
    const centerU=(a+b)*.5
    padSurface(batch,centerU-.10,centerU+.10,d-.281,d-.081,y+.007,metal)
    for(let u=centerU-.070;u<centerU+.077;u+=.033) padSurface(batch,u,u+.008,d-.258,d-.102,y+.010,charcoal)
    const ledge=wall(batch,back,mid-.27,back,mid+.25,y,head,side)
    ledge.fixture(.025,ledge.width-.02,.829,.897,-.022,.092,porcelain)
    if(stall.open){
      const p=wall(batch,edge,stall.door-.366,edge,stall.door+.364,y,dry-y)
      p.surface(0,p.width,0,dry-y,ceramic,0,tile)
    }
  }
}

function drawWash(batch:GeometryBatch,glazing:GeometryBatch,r:SportsWash,base:number,count:number) {
  const y=base+sportsDryWashLift,c=r.far,d=r.hall
  padSurface(batch,r.left,r.right,c,d,y+head,ceiling,tile,down,1)
  padSurface(batch,r.left,r.toiletRight,c,d,y,floorTile,tile)
  padSurface(batch,r.toiletRight,r.vestibuleRight,r.wetEnd,d,y,floorTile,tile)
  padSurface(batch,r.vestibuleRight,r.aisleRight,c,d,y,floorTile,tile)
  tiledWall(batch,r.left,d,r.left,c,y)
  tiledWall(batch,r.left,c,r.right,c,y)
  tiledWall(batch,r.right,c,r.right,d,y)
  const front=wall(batch,r.left,d,r.right,d,base,2.80,-1)
  const entrance=r.entry-r.left,span=r.entrySpan*.5
  front.surface(0,entrance-span,0,2.80,concrete,0,67)
  front.surface(entrance+span,front.width,0,2.80,concrete,0,67)
  front.surface(entrance-span,entrance+span,2.188,2.80,concrete,0,67)
  for(const a of [entrance-span,entrance+span]) front.fixture(a-.032,a+.031,0,2.197,-.055,.038,frame)
  front.fixture(entrance-span-.028,entrance+span+.028,2.152,2.208,-.053,.041,frame)
  front.fixture(entrance+.78,entrance+1.25,1.34,1.67,-.011,.041,charcoal)
  front.signFace(anamSign(r.floor===1?'sportsMenWash':'sportsWomenWash',count),.430,.21,entrance+1.012,1.51,.047)
  batch.quad(at(r.entry-span,d-.34,y),at(r.entry+span,d-.34,y),at(r.entry+span,d+.16,base),at(r.entry-span,d+.16,base),floorTile,up,tile)
  wallWithGap(batch,r.toiletRight,c,d,r.sideDoor,r.sideDoorWidth,y)
  // The wet bays form the north end of the wall on this side of the changing vestibule.
  wallWithGap(batch,r.vestibuleRight,r.wetEnd,d,r.sideDoor,r.sideDoorWidth,y)
  doorOnSide(batch,glazing,r.toiletRight,r.sideDoor,r.sideDoorWidth,y,-1,false)
  doorOnSide(batch,glazing,r.vestibuleRight,r.sideDoor,r.sideDoorWidth,y,1,true)
  vanity(batch,r,y)
  toiletPartitions(batch,r,y)
  showerPartitions(batch,glazing,r,base)
  for(const u of [(r.toiletRight+r.left)*.5,(r.aisleRight+r.vestibuleRight)*.5]){
    for(let v=c+.83;v<d-.4;v+=1.45) {
      const lightY=y+head-.014
      padSurface(batch,u-.070,u+.070,v-.067,v+.067,lightY,light,34,down,.87)
      line(batch,u,v,lightY-.004,u,v,lightY+.016,.091,porcelain)
    }
  }
}

export function drawSportsWashRooms(batch:GeometryBatch,glazing:GeometryBatch,count:number) {
  drawWash(batch,glazing,sportsWashRooms[0],s.floor,count)
  drawWash(batch,glazing,sportsWashRooms[1],s.secondFloor,count)
}
