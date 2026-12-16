import { basket,foulDistance } from './ku-free-throw'
import { Color } from 'three'
import type { GeometryBatch, Vertex } from './meshes'
import { drawCourtCorner } from './ku-dakjang-corner'
import { kuCampusBlockPavers,kuTactileGuide } from './ku-street-materials'
import { Wall } from './gwanak-facades'
import { tube } from './traffic-fixtures'
import { dakjangCorner, dakjang, dakjangFrames, dakjangBooth, dakjangHoops, dakjangExit, dakjangExitLift, dakjangPlanters, dakjangPoint, dakjangLabels } from './ku-dakjang-layout'

type Point = [number,number]
type Paint = (outline:Point[],lift:number,color:Color,kind:number)=>void
const blue = new Color('#789ea9')
const key = new Color('#7396a3')
const tape = new Color('#e8e8db')
const green = new Color('#4b7135')
const wire = new Color('#73994e')
const steel = new Color('#a7a8a5')
const white = new Color('#e7e8df')
const tile = new Color('#a8a9a4')
const red = new Color('#a86057')
const rampFloor = new Color('#56595a')
const burgundy = new Color('#6c3e43')
const pot = new Color('#666366')
const leaf = new Color('#42592d')
const roof = new Color('#343839')
const glass = new Color('#86a9a5')
const yellow = new Color('#cda944')
const orange = new Color('#a83e28')

function rect(paint:Paint,l:number,r:number,n:number,f:number,lift:number,color:Color,kind=4) {
  paint([dakjangPoint(l,n),dakjangPoint(r,n),dakjangPoint(r,f),dakjangPoint(l,f)],lift,color,kind)
}

function arc(paint:Paint,u:number,d:number,r:number,a:number,b:number) {
  const point=(angle:number,radius:number)=>dakjangPoint(u+radius*Math.cos(angle),d+radius*Math.sin(angle))
  const steps=Math.ceil((b-a)*r/.44)
  for(let i=0;i<steps;i++) {
    const first=a+(b-a)*i/steps,last=a+(b-a)*(i+1)/steps
    paint([point(first,r-.037),point(last,r-.037),point(last,r+.037),point(first,r+.037)],.116,tape,5)
  }
}

export function dakjangPaving(paint:Paint) {
  const {width,depth,lift}=dakjang
  rect(paint,0,width,0,depth,lift,blue)
  for(const center of [9.59,27.83]) {
    const l=center-7.5,r=center+7.5,near=3.37,far=31.68,middle=(near+far)*.5
    for(const y of [near,middle,far]) rect(paint,l,r,y-.037,y+.037,.116,tape,5)
    for(const x of [l,r]) rect(paint,x-.037,x+.037,near,far,.116,tape,5)
    for(const side of [1,-1]) {
      const edge=side===1?near:far
      const freeThrow=edge+side*foulDistance,lo=Math.min(edge,freeThrow),hi=Math.max(edge,freeThrow)
      rect(paint,center-2.4,center+2.4,lo,hi,.104,key)
      rect(paint,center-2.4,center+2.4,freeThrow-.037,freeThrow+.037,.116,tape,5)
      for(const x of [center-2.4,center+2.4]) rect(paint,x-.037,x+.037,lo,hi,.116,tape,5)
      const turn=side===1?0:Math.PI
      arc(paint,center,freeThrow,1.8,turn,turn+Math.PI)
      const join=edge+side*3.39
      arc(paint,center,edge+side*1.17,6.75,turn+.335,turn+Math.PI-.335)
      for(const x of [center-6.37,center+6.37]) {
        rect(paint,x-.037,x+.037,Math.min(edge,join),Math.max(edge,join),.116,tape,5)
      }
    }
    arc(paint,center,middle,1.8,0,Math.PI*2)
  }
  rect(paint,-5.6,0,-.8,6.6,.14,tile,kuCampusBlockPavers)
  rect(paint,-2.34,0,6.6,19.6,.14,tile,kuCampusBlockPavers)
  rect(paint,-5.6,dakjangCorner.post,-2.64,-.8,.240,tile,kuCampusBlockPavers)
  rect(paint,dakjangCorner.post,37.96,-2.64,-.19,.240,tile,kuCampusBlockPavers)
  rect(paint,-5.6,37.92,-2.35,-2.05,.256,yellow,kuTactileGuide)
  const {left,right}=dakjangExit
  rect(paint,left-.5,right+.4,-5.56,1.27,.206,red)
  for(let u=left+.50;u<right-.3;u+=.77) rect(paint,u,u+.36,-5.21,-1.17,.232,tape,5)
}

export function dakjangFixtures(batch:GeometryBatch,ground:(x:number,z:number)=>number,labelOffset:number) {
  const point=(u:number,d:number,y:number):Vertex=>{
    const [x,z]=dakjangPoint(u,d)
    return [x,ground(x,z)+y,z]
  }
  const bar=(a:Vertex,b:Vertex,r:number,color:Color)=>tube(batch,a,b,r,color,r,6)
  const pole=(u:number,d:number,lo:number,hi:number,r:number,color:Color)=>bar(point(u,d,lo),point(u,d,hi),r,color)
  const wall=(u:number,d:number)=>{
    const a=point(u,d,0),b=point(u+1,d,0)
    const [x,z]=dakjangPoint(0,-1),[x0,z0]=dakjangPoint(0,0)
    return new Wall(batch,a,b,[x-x0,0,z-z0],5)
  }
  const {width,depth,gateLeft,gateRight}=dakjang
  function fence(u:number,d:number,eu:number,ed:number,height:number) {
    const length=Math.hypot(eu-u,ed-d)
    const at=(t:number,y:number)=>point(u+(eu-u)*t,d+(ed-d)*t,y)
    const bays=Math.ceil(length/2.45)
    for(let i=0;i<=bays;i++) bar(at(i/bays,.04),at(i/bays,height+.06),.037,green)
    for(let y=.23;y<height;y+=.13) bar(at(0,y),at(1,y),.005,wire)
    for(let s=.09;s<length;s+=.135) bar(at(s/length,.18),at(s/length,height),.005,wire)
    for(const y of [.18,height]) bar(at(0,y),at(1,y),.021,green)
  }
  drawCourtCorner(batch,ground)
  fence(dakjangCorner.post,0,gateLeft,0,1.82)
  fence(gateRight,0,width,0,1.82)
  fence(0,dakjangCorner.side,0,depth,3.2)
  fence(width,0,width,depth,3.2)
  fence(0,depth,width,depth,3.2)

  for(const {u,d} of dakjangHoops) {
    const side=d<10?1:-1,board=d+side*basket.boardOffset,rim=board+side*basket.rimOffset
    pole(u,d,.02,3.37,.117,steel)
    bar(point(u,d,3.22),point(u,board,3.48),.067,white)
    bar(point(u,d,2.64),point(u,board,3.39),.037,white)
    for(const x of [u-.89,u+.89]) bar(point(x,board,3.03),point(x,board,4.06),.033,white)
    for(const [span,y] of [[.89,3.03],[.89,4.06],[.30,3.21],[.30,3.68]] as const) {
      bar(point(u-span,board,y),point(u+span,board,y),.024,white)
    }
    for(const x of [u-.30,u+.30]) bar(point(x,board,3.21),point(x,board,3.68),.019,white)
    for(let i=0;i<20;i++) {
      const a=i*Math.PI/10,b=(i+1)*Math.PI/10
      const ring=(t:number,r:number,h:number)=>point(u+Math.cos(t)*r,rim+Math.sin(t)*r,h)
      bar(ring(a,basket.radius,basket.height),ring(b,basket.radius,basket.height),basket.tube,orange)
      if(i%2===0) bar(ring(a,.22,3.133),ring(b,.128,2.78),.009,white)
    }
  }

  for(const [frameIndex,[l,r]] of dakjangFrames.entries()) {
    const rail=-1.045,outer=wall(l,rail),width=r-l
    const base=ground(...dakjangPoint(l,rail))
    function tie(u:number,h:number,depth:number):Vertex {
      const [x,z]=dakjangPoint(l+u,rail-depth)
      return [x,base+h,z]
    }
    for(const x of [0,width]) {
      for(const d of [-.081,.081]) outer.fixture(x+d-.027,x+d+.027,.014,4.48,-.073,.073,steel)
      for(let y=.18;y<4.4;y+=.31) outer.fixture(x-.092,x+.092,y,y+.032,-.081,.084,steel)
    }
    outer.fixture(-.10,width+.10,4.41,4.448,-.055,.055,steel)
    for(let row=0;row<5;row++) {
      const index=frameIndex*5+row,label=dakjangLabels[index]
      outer.signFace(labelOffset+index,label.width,label.height,width*.5,label.centerY,label.depth)
      for(const side of [-1,1]) for(const end of [-1,1]) {
        const y=label.centerY+end*(label.height*.5-.035)
        bar(tie(width*.5+side*label.width*.5,y,label.depth),
          tie(width*.5+side*width*.5,y+end*.08,.072),.009,white)
      }
    }
  }

  const kiosk=wall(dakjangBooth.u,dakjangBooth.d)
  kiosk.fixture(-.63,.63,.01,.46,-.55,.55,roof)
  kiosk.fixture(-.61,.61,.46,2.27,-.54,.53,glass)
  kiosk.fixture(-.64,.64,2.21,2.43,-.57,.57,roof)
  // Arched rain hood with a projecting lip and two exposed triangular braces.
  const hoodPoint=(angle:number,d:number):Vertex=>point(
    dakjangBooth.u+.74*Math.sin(angle),dakjangBooth.d+d,2.41+.25*Math.cos(angle))
  for(let i=0;i<12;i++) {
    const a=(i-6)*Math.PI/12,b=(i-5)*Math.PI/12
    const edge=hoodPoint(a,-.91),next=hoodPoint(b,-.91)
    const slope=Math.atan2(.25*Math.sin((a+b)/2),.74*Math.cos((a+b)/2))
    const [dx,dz]=dakjangPoint(1,0),[x,z]=dakjangPoint(0,0)
    batch.quad(edge,hoodPoint(a,.64),hoodPoint(b,.64),next,roof,
      [(dx-x)*Math.sin(slope),Math.cos(slope),(dz-z)*Math.sin(slope)],6)
    bar(edge,next,.023,steel)
  }
  for(const side of [-1,1]) {
    const x=dakjangBooth.u+side*.61
    bar(point(x,dakjangBooth.d-.51,2.04),point(x,dakjangBooth.d-.90,2.52),.023,steel)
    kiosk.fixture(side*.46-.018,side*.46+.018,.46,2.22,.53,.565,steel)
  }
  kiosk.fixture(-.46,.46,1.90,2.18,.53,.57,tile)
  kiosk.fixture(-.44,.44,.47,1.89,.535,.56,new Color('#628e8d'))
  kiosk.fixture(-.37,.37,.55,1.78,.56,.58,new Color('#88acab'))
  kiosk.fixture(-.415,-.38,.93,1.21,.576,.61,roof)
  bar(point(dakjangBooth.u,dakjangBooth.d-.58,2.32),point(dakjangBooth.u,dakjangBooth.d-.63,2.32),.086,white)
  kiosk.fixture(-.065,.065,2.26,2.38,.612,.63,white)
  kiosk.fixture(-.54,.53,1.12,1.18,.525,.55,white)
  for(const u of [-.61,.61]) kiosk.fixture(u-.025,u+.025,.45,2.27,-.55,.55,steel)

  const {left,right}=dakjangExit
  const mouth=wall(left,-.16),span=right-left
  for(const u of [0,span]) {
    mouth.fixture(u-.09,u+.09,.05,2.68,-.13,.13,steel)
    mouth.fixture(u-.13,u+.13,.02,.74,-.90,-.14,tile,21)
  }
  const stations=16
  for(let i=0;i<stations;i++) {
    const a=dakjangExit.near+(dakjangExit.far-dakjangExit.near)*i/stations
    const b=dakjangExit.near+(dakjangExit.far-dakjangExit.near)*(i+1)/stations
    const ya=dakjangExitLift(a),yb=dakjangExitLift(b)
    batch.quad(point(left,a,ya),point(right,a,ya),point(right,b,yb),point(left,b,yb),rampFloor,[0,1,0],4)
    for(const u of [left,right]) {
      const [nx,nz]=dakjangPoint(u===left?1:-1,0),[x0,z0]=dakjangPoint(0,0)
      batch.quad(point(u,a,ya),point(u,b,yb),point(u,b,.43),point(u,a,.43),tile,[nx-x0,0,nz-z0],21)
    }
  }
  const far=dakjangExit.far
  const [nx,nz]=dakjangPoint(0,-1),[x0,z0]=dakjangPoint(0,0)
  batch.quad(point(left,far,dakjangExitLift(far)),point(right,far,dakjangExitLift(far)),
    point(right,far,.25),point(left,far,.25),roof,[nx-x0,0,nz-z0],6)
  mouth.fixture(0,span,2.37,2.97,-.13,.13,burgundy)
  const exitLabel=dakjangLabels[15]
  mouth.signFace(labelOffset+15,exitLabel.width,exitLabel.height,span*.5,exitLabel.centerY,exitLabel.depth)
  const mid=span*.5
  for(const side of [-1,1]) {
    const anchor=mid+side*1.29
    mouth.fixture(anchor-.014,anchor+.014,2.12,2.38,-.12,-.09,steel)
    for(let i=0;i<7;i++) {
      const x=mid+side*(.93+i*.128)
      mouth.fixture(x-.026,x+.026,1.97,2.16,-.04,-.008,roof)
    }
  }
  mouth.fixture(mid-1.78,mid+1.78,1.97,2.16,-.15,-.045,yellow)

  for(const u of dakjangPlanters) {
    const planter=wall(u,-4.4)
    planter.fixture(-.69,.69,.18,.57,-.38,.38,roof)
    planter.fixture(-.71,.71,.56,.61,-.40,.40,pot)
    for(const side of [-1,1]) {
      for(let i=0;i<12;i++) {
        const x=-.665+i*.112
        const face=side*.39
        planter.fixture(x,x+.101,.21,.55,face-.011,face+.011,i%3 ? pot : tile)
      }
      planter.fixture(-.14,.14,.29,.49,side*.406-.005,side*.406+.005,white)
      planter.fixture(-.047,.047,.37,.45,side*.415-.005,side*.415+.005,burgundy)
    }
    for(const offset of [-.31,.30]) {
      const x=u+offset
      pole(x,-4.4,.6,.89,.047,pot)
      for(let i=0;i<8;i++) {
        const a=i*2.4,r=i===0 ? 0 : .19
        const center=point(x+Math.cos(a)*r,-4.4+Math.sin(a)*r,.97+.06*Math.sin(i*4))
        const shade=leaf.clone().multiplyScalar(.73+(i%4)*.17)
        tube(batch,point(x,-4.4,.69),center,.10,shade,.18,6)
        tube(batch,center,point(x+Math.cos(a)*r*.74,-4.4+Math.sin(a)*r*.74,1.57-r*1.35+.06*Math.sin(i)),.18,shade,.025,6)
      }
    }
  }
  const cone=dakjangPlanters[2]
  const foot=wall(cone,-4.98)
  foot.fixture(-.18,.18,.18,.22,-.18,.18,roof)
  const ring=(h:number)=>point(cone,-4.98,h)
  tube(batch,ring(.22),ring(.68),.145,orange,.035,12)
  tube(batch,ring(.46),ring(.54),.092,white,.073,12)
}
