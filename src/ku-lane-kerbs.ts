import { Color } from 'three'
import { kuAnamExit2 } from './ku-anam-exit2-layout'
import { Wall } from './gwanak-facades'
import { bankCornerPoles, laneStreetTrees, politicalCuPoint, politicalCuRail } from './ku-political-lane-layout'
import type { GeometryBatch, Vertex } from './meshes'
import { tube } from './traffic-fixtures'

type Ground=(x:number,z:number)=>number
type Point=[number,number]
const steel=new Color('#939a97'),bright=new Color('#c1c4bd'),rail=new Color('#717976')
const granite=new Color('#a69886'),glass=new Color('#9fb3a6'),dark=new Color('#363b3a')
const black=new Color('#22282a'),trim=new Color('#5d6260')

// The large grate has glass along the carriageway and at each short end.
// The shop-facing edge is open, with low steel posts between the sections.
export function cuVent(batch:GeometryBatch,glazing:GeometryBatch,ground:Ground) {
  const {start,end,depth,halfWidth:r}=politicalCuRail
  const span=end-start
  const [ax,az]=politicalCuPoint(start,depth),[bx,bz]=politicalCuPoint(end,depth)
  const y=Math.max(ground(ax,az),ground(bx,bz))+kuAnamExit2.lift
  const frame=new Wall(batch,[ax,y,az],[bx,y,bz],[(az-bz)/span,0,(bx-ax)/span],1.1)
  frame.fixture(0,span,-.24,.36,-r,r,granite,8)
  frame.fixture(0,span,.36,.40,-r,r,rail)
  frame.deck(.035,span-.035,.405,-r+.042,r-.042,dark,6)
  for(let u=.055;u<span-.04;u+=.055)
    frame.deck(u,u+.017,.411,-r+.043,r-.043,steel,6)
  for(let d=-r+.10;d<r-.06;d+=.093)
    frame.deck(.04,span-.04,.414,d,d+.012,rail,6)
  function panel(wall:Wall,n:number){
    for(let i=0;i<n;i++){
      const a=wall.width*i/n,b=wall.width*(i+1)/n
      wall.translucentPane(glazing,a+.022,b-.022,.445,1.018,glass,0)
      wall.fixture(a+.022,b-.022,1.018,1.027,-.009,.009,rail)
      for(const u of (i===0 ? [a,b] : [b])){
        wall.fixture(u-.024,u+.024,.366,1.034,-.031,.031,steel)
        wall.fixture(u-.027,u+.027,1.032,1.045,-.033,.033,bright)
      }
    }
  }
  panel(frame.segment([0,r-.03],[span,r-.03]),7)
  for(const u of [0,span]) panel(frame.segment([u,-r+.025],[u,r-.025]),2)
  for(let i=1;i<7;i++){
    const u=i*span/7
    frame.fixture(u-.017,u+.017,.413,.431,-r,r,bright)
    frame.fixture(u-.029,u+.029,.40,.96,-r,-r+.058,steel)
    frame.fixture(u-.05,u+.05,.416,.44,-r-.01,-r+.11,rail)
  }
  const east=frame.segment([span,-r],[span,r])
  east.fixture(.08,.56,.47,.88,-.015,.013,bright)
  for(let n=0;n<8;n++)east.surface(.12,n===0 ? .32 : .52,.802-n*.037,.812-n*.037,trim,.017,6)
  frame.fixture(span-1.57,span-1.22,.54,.73,r-.042,r+.033,bright)
  for(let n=0;n<3;n++)frame.surface(span-1.53,span-1.25,.59+n*.039,.603+n*.039,dark,r+.036,6)
}

export function bankKerb(batch:GeometryBatch,ground:Ground) {
  for(const [i,{point:[x,z]}] of bankCornerPoles.entries()){
    const y=ground(x,z)+kuAnamExit2.lift
    const p=(h:number):Vertex=>[x,y+h,z]
    const stem=(a:number,b:number,r:number,c:Color,top=r)=>tube(batch,p(a),p(b),r,c,top,12)
    stem(0,.052,.16,steel)
    stem(.052,.25,.109,rail,.086)
    stem(.25,i===0 ? 6.92 : 2.32,i===0 ? .078 : .051,dark,.046)
    for(const h of [.26,.63,.75,1.18,1.25])stem(h,h+.032,.081,steel)
    const post=new Wall(batch,p(0),[x+1,y,z],[0,0,1],3)
    if(i===0){
      const arm=post.segment([0,-.04],[0,-.94])
      arm.fixture(.04,.9,2.31,2.52,-.03,.03,steel)
      arm.fixture(0,.91,2.50,2.54,-.04,.04,rail)
      post.fixture(-.10,.10,.35,1.33,.055,.19,steel)
      for(let j=0;j<7;j++)post.surface(-.074,.074,.46+.033*j,.471+.033*j,trim,.193,6)
    }else{
      post.fixture(-.21,.21,.54,2.14,-.08,.06,black)
      post.surface(-.175,.175,1.24,1.81,trim,.063,6)
      post.surface(-.144,.144,1.31,1.75,bright,.065,6)
      post.surface(-.12,.12,.84,.95,rail,.064,6)
    }
  }
}

export function laneTreePits(pave:(outline:Point[],lift:number,tint:Color,kind:number)=>void) {
  for(const {point:[x,z]} of laneStreetTrees){
    const rect=(a:number,b:number,c:number,d:number,h:number,tint:Color)=>{
      const p=(u:number,v:number):Point=>[x+u+.044*v,z+v-.044*u]
      pave([p(a,c),p(b,c),p(b,d),p(a,d)],kuAnamExit2.lift+h-.196,tint,6)
    }
    rect(-.54,.54,-.38,.38,.207,rail)
    rect(-.51,.51,-.35,.35,.210,black)
    for(let i=-12;i<=12;i++){
      const u=i*.039,cut=Math.sqrt(Math.max(0,.218**2-u*u))
      rect(u-.009,u+.009,-.34,-cut,.214,trim)
      rect(u-.009,u+.009,cut,.34,.214,trim)
    }
    for(const v of [-.23,.23]) rect(-.5,.5,v-.012,v+.012,.217,steel)
  }
}
