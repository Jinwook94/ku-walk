import { Color } from 'three'
import { anamSign } from './anam-signs'
import type { Geography } from './geo'
import { Wall } from './gwanak-facades'
import {
  jongam45Annex,jongam45Depth,jongam45Floor,jongam45Height,jongam45Normal,jongam45Point,
  jongam45Porch,jongam45Ramp,jongam45RampLevel,jongam45SideWall,jongam45Steps,jongam45TreadLevel,jongam45Width,
} from './ku-jongam45-layout'
import { kuRoadPaint,kuSidewalkPavers } from './ku-street-materials'
import type { GeometryBatch,Vertex } from './meshes'
import { tube } from './traffic-fixtures'

type Ground=[number,number]
type Paint=(outline:Ground[],lift:number,tint:Color,kind:number)=>void
const plaster=new Color('#c4c3b8')
const plasterGray=new Color('#a5a7a3')
const coping=new Color('#cfcdc1')
const shadow=new Color('#a29a87')
const slate=new Color('#5b655e')
const glass=new Color('#71888c')
const darkGlass=new Color('#526264')
const blueGlass=new Color('#52636a')
const gold=new Color('#b7a575')
const frame=new Color('#a2a598')
const boardBlue=new Color('#42638d')
const navy=new Color('#294565')
const stone=new Color('#8d8b80')
const charcoal=new Color('#565851')
const polishedSteel=new Color('#8b9086')
const redBrick=new Color('#875f53')
const paver=new Color('#a49f91')
const yellow=new Color('#c0a14e')
const white=new Color('#d9d6cb')
const red=new Color('#ad5c56')
const blue=new Color('#526f99')

export function drawJongam45(batch:GeometryBatch,geo:Geography,count:number,pave:Paint) {
  const base=jongam45Floor((x,z)=>geo.meshHeight(x,z))
  const w=jongam45Width,d=jongam45Depth,h=jongam45Height
  const at=(u:number,depth:number,y:number):Vertex=>{
    const [x,z]=jongam45Point(u,depth)
    return [x,base+y,z]
  }
  const edge=(u:number,n:number,v:number,f:number)=>{
    const a=at(u,n,0),b=at(v,f,0),span=Math.hypot(b[0]-a[0],b[2]-a[2])
    return new Wall(batch,a,b,[(a[2]-b[2])/span,0,(b[0]-a[0])/span],h)
  }
  const front=new Wall(batch,at(0,0,0),at(w,0,0),jongam45Normal,h)
  const north=edge(w,0,w,d),south=edge(0,d,0,0),rear=edge(w,d,0,d)
  const box=(l:number,r:number,n:number,f:number,y:number,top:number,tint:Color,kind=6)=>
    front.fixture(l,r,y,top,-f,-n,tint,kind)
  const label=(side:Wall,key:Parameters<typeof anamSign>[0],width:number,height:number,u:number,y:number,out:number)=>
    side.signFace(anamSign(key,count),width,height,u,y,out)
  const pipe=(a:[number,number,number],b:[number,number,number],radius:number,tint=polishedSteel)=>
    tube(batch,at(...a),at(...b),radius,tint)
  const window=(side:Wall,l:number,r:number,lo:number,hi:number,tint:Color,offset=.076)=>{
    side.fixture(l-.038,r+.038,lo-.036,hi+.046,offset-.048,offset,frame,21)
    side.surface(l,r,lo,hi,tint,offset+.012,22,.73)
    const mid=(l+r)*.5
    side.surface(mid-.027,mid+.027,lo,hi,frame,offset+.019,6)
    side.fixture(l-.071,r+.071,lo-.088,lo-.032,offset-.055,offset+.060,coping,21)
  }

  for(const side of [front,north,south,rear]) {
    side.surface(0,side.width,-.37,3.41,plaster,0,21)
    side.fixture(.02,side.width-.026,-.39,.923,-.071,.028,plasterGray,21)
  }
  north.surface(0,north.width,3.41,4.37,plaster,0,21)
  south.surface(0,south.width,3.41,4.37,plaster,0,21)
  rear.fixture(0,w,3.42,4.28,-.14,.22,coping,21)
  box(0,w,2.23,d,4.24,4.35,coping,21)
  box(1.10,w,1.69,10.77,4.31,h,plaster,21)
  box(1.00,w+.055,1.63,10.90,h-.10,h,coping,21)

  const second=edge(1.10,1.69,w,1.69)
  for(const [l,r] of [[.69,2.34],[4.71,6.82],[9.92,11.63]]) window(second,l,r,4.35,5.68,darkGlass)
  second.fixture(.0,second.width,5.87,6.55,-.016,.54,plaster,21)
  second.fixture(.0,second.width,5.814,5.875,-.028,.543,shadow,21)
  second.fixture(3.87,8.26,6.13,6.68,.517,.572,slate,21)
  label(second,'jongam45Led',4.17,.39,6.067,6.405,.586)
  for(const side of [north,south]) {
    for(const [l,r] of [[2.37,4.34],[6.11,7.76],[9.26,11.19]]) window(side,l,r,1.41,2.81,glass)
    side.fixture(1.67,10.76,4.32,h-.09,-.014,0,plaster,21)
  }
  window(rear,2.51,4.94,1.31,2.72,glass)
  window(rear,8.41,10.03,1.31,2.71,darkGlass)
  for(const [l,r] of [[.71,2.81],[3.23,5.13],[5.18,6.91],[7.02,9.17],[9.42,11.32],[11.61,13.25]])
    window(front,l,r,1.03,2.91,r>11?glass:darkGlass,.113)
  for(const [l,r,key] of [[3.23,5.14,'jongam45Window'],[5.18,6.91,'jongam45Window'],[7.02,9.17,'jongam45Window']] as const) {
    front.surface(l,r,1.05,2.77,navy,.148,6)
    front.surface(l,r,1.71,2.75,blueGlass,.150,6)
    label(front,key,.61,.48,(r+l)*.5,2.12,.149)
  }
  front.fixture(0,w,3.16,4.28,-.11,.55,plaster,21)
  front.fixture(0,w,3.104,3.167,-.11,.555,shadow,21)
  front.fixture(3.82,9.81,3.23,4.091,.532,.624,navy)
  label(front,'jongam45Police',4.76,.70,7.13,3.665,.632)
  const emblemU=4.68,emblemY=3.66
  front.disc(emblemU,emblemY,.636,.14,gold)
  for(const direction of [-1,1]) for(let i=0;i<3;i++) {
    const u=emblemU+direction*.12,y=emblemY+.02-i*.061,tip=direction*(.33-i*.049)
    front.face([[u,y],[u+tip,y+.13],[u+tip*.77,y+.029],[u,y-.047]],.637,gold)
  }
  front.disc(12.75,2.69,.091,.184,frame)
  label(front,'jongam45Number',.277,.29,12.75,2.689,.105)
  for(const u of [2.22,6.90,11.58]) pipe([u,2.44,h-.06],[u,2.44,h+1.83],.023)

  const flag=(u:number,tint:Color)=>{
    const n=2.44,top=h+1.77
    batch.quad(at(u,n,top-.62),at(u+.84,n+.19,top-.68),at(u+.84,n+.18,top-.055),at(u,n,top),tint,jongam45Normal,6)
  }
  flag(2.22,blue)
  flag(6.90,white)
  flag(11.58,blue)
  const flagMark=edge(7.00,2.453,7.71,2.62)
  flagMark.disc(.29,h+1.459,.010,.100,red)
  flagMark.disc(.303,h+1.417,.016,.068,blue)
  for(const [u,y] of [[.111,1.60],[.48,1.61],[.14,1.31],[.51,1.31]]) {
    for(let k=0;k<3;k++) flagMark.surface(u-.024,u+.024,h+y+k*.021,h+y+k*.021+.009,charcoal,.025,6)
  }

  const p=jongam45Porch,r=jongam45Ramp,s=jongam45Steps
  box(p.left,p.right,p.near,p.far,-.16,p.top,stone,23)
  front.deck(p.left,p.right,p.top+.005,-p.far,-p.near,coping,21)
  for(let u=p.left+.56;u<p.right;u+=.56) front.deck(u,u+.011,p.top+.009,.01,3.10,plasterGray,6)
  const slopeFace=edge(r.left,r.near,r.right,r.near)
  const rise=(r.right-r.left)
  for(let u=0;u<rise-.035;u+=.31) {
    const end=Math.min(u+.31,rise)
    const low=jongam45RampLevel(r.left+u),high=jongam45RampLevel(r.left+end)
    slopeFace.face([[u,-.074],[end,-.074],[end,high],[u,low]],.028,stone,23,4.24)
    batch.quad(at(r.left+u,r.near,low),at(r.left+end,r.near,high),
      at(r.left+end,r.far,high),at(r.left+u,r.far,low),coping,[0,1,0],21)
  }
  const run=(s.right-s.left)/s.count
  for(let i=0;i<s.count;i++) box(s.left+i*run,s.left+(i+1)*run,s.near,s.far,-.081,jongam45TreadLevel(i),stone,21)
  for(const depth of [r.near,r.far]) {
    for(const top of [.48,.86]) pipe([r.left,depth,r.bottom+top],[r.right,depth,p.top+top],.027)
    for(let u=r.left;u<=r.right;u+=.76) {
      const y=jongam45RampLevel(u)
      pipe([u,depth,y],[u,depth,y+.87],.022)
    }
  }
  for(const y of [.209,.855]) pipe([r.right,p.near,p.top+y],[p.right,p.near,p.top+y],.024)
  for(let u=r.right;u<=p.right;u+=.42) pipe([u,p.near,p.top],[u,p.near,p.top+.858],.014)
  pipe([s.left,s.near,p.top+.86],[s.right,s.near,s.bottom+.858],.028)
  pipe([s.left,s.near,p.top],[s.left,s.near,p.top+.86],.026)
  pipe([s.right,s.near,s.bottom],[s.right,s.near,s.bottom+.86],.026)
  const wall=jongam45SideWall
  box(wall.left,wall.right,wall.near,wall.far,-.234,wall.top,plaster,21)
  box(wall.left-.05,wall.right+.05,wall.near,wall.far,wall.top-.06,wall.top+.021,coping,21)

  const area=([u,n]:Ground)=>jongam45Point(u,n)
  const paveLocal=(points:Ground[],lift:number,tint:Color,kind:number)=>
    pave(points.map(area),lift,tint,kind)
  paveLocal([[-7.12,-6.86],[12.91,-6.86],[13.30,-3.27],[-7.12,-3.27]],.196,paver,kuSidewalkPavers)
  paveLocal([[12.91,-6.86],[15.81,-6.45],[17.11,-5.43],[17.77,-3.94],[15.26,-3.06],[13.30,-3.27]],
    .196,paver,kuSidewalkPavers)
  paveLocal([[15.26,-3.06],[17.77,-3.94],[17.77,-.94],[15.90,-.92]],.196,paver,kuSidewalkPavers)
  for(const [a,b] of [
    [[-6.31,-6.86],[12.91,-6.86]],[[12.91,-6.86],[15.81,-6.45]],[[15.81,-6.45],[17.11,-5.43]],
    [[17.11,-5.43],[17.77,-3.94]],[[17.77,-3.94],[17.77,-.94]],
  ] as [Ground,Ground][]) {
    const [u,d]=a,[v,e]=b
    paveLocal([[u-.072,d-.089],[v-.072,e-.089],[v+.074,e+.090],[u+.074,d+.090]],.23,coping,21)
    paveLocal([[u-.087,d-.31],[v-.087,e-.31],[v+.012,e-.212],[u+.012,d-.212]],.204,yellow,kuRoadPaint)
  }
  paveLocal([[14.90,-5.05],[16.37,-4.83],[16.26,-4.30],[14.82,-4.47]],.206,yellow,45)
  paveLocal([[15.55,-4.45],[16.23,-4.33],[15.99,-3.52],[15.38,-3.67]],.208,yellow,9)

  const signPole=14.0,signDepth=-5.36
  pipe([signPole,signDepth,.09],[signPole,signDepth,4.61],.044,charcoal)
  const sign=edge(signPole-.49,signDepth,signPole+.49,signDepth)
  sign.fixture(0,sign.width,3.01,4.04,-.039,.034,coping,21)
  label(sign,'jongam45Restricted',.92,.96,.49,3.532,.041)
  sign.fixture(.25,.73,1.88,2.46,-.037,.039,boardBlue,21)
  label(sign,'jongam45SafeSpeed',.44,.52,.49,2.171,.046)
}

export function drawJongam45Annex(batch:GeometryBatch,geo:Geography) {
  const a=jongam45Annex
  const base=geo.meshHeight(...jongam45Point(a.right,a.near))+.168
  const at=(u:number,d:number,y:number):Vertex=>{
    const [x,z]=jongam45Point(u,d)
    return [x,base+y,z]
  }
  const edge=(u:number,n:number,v:number,f:number)=>{
    const p=at(u,n,0),q=at(v,f,0),span=Math.hypot(q[0]-p[0],q[2]-p[2])
    return new Wall(batch,p,q,[(p[2]-q[2])/span,0,(q[0]-p[0])/span],a.height)
  }
  const front=edge(a.left,a.near,a.right,a.near),south=edge(a.left,a.far,a.left,a.near)
  for(const wall of [front,south,edge(a.right,a.near,a.right,a.far),edge(a.right,a.far,a.left,a.far)]) {
    wall.surface(0,wall.width,-.35,a.height,redBrick,0,23,1.32)
    for(const y of [.84,3.50,5.68]) wall.fixture(0,wall.width,y,y+.287,-.05,.130,coping,21)
    wall.fixture(-.07,wall.width+.07,a.height-.271,a.height,-.08,.254,plasterGray,21)
    for(let u=.19;u<wall.width-.13;u+=.21) wall.surface(u,u+.011,a.height-.242,a.height-.059,shadow,.262,6)
    for(const y of [1.54,4.13]) for(const u of [1.17,wall.width-2.40]) {
      wall.fixture(u,u+1.20,y,y+.91,-.024,.064,frame,21)
      wall.surface(u+.062,u+1.142,y+.065,y+.839,glass,.074,22,3.13)
      wall.surface(u+.596,u+.625,y+.06,y+.85,coping,.083,6)
    }
  }
  front.deck(0,front.width,a.height-.19,a.near-a.far,0,slate,20)
  front.ramp(.45,front.width-.34,.021,.98,2.24,2.10,boardBlue)
  front.fixture(.45,front.width-.34,1.985,2.112,.952,1.005,boardBlue)
}
