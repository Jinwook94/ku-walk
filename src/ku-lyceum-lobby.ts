import { campusLocal, campusWorld, poscoSecondPlan } from './ku-campus-layout'
import { atrium } from './ku-lyceum-atrium-layout'
import { drawPoscoLounge } from './ku-posco-lounge'
import { Color } from 'three'
import type { Wall } from './gwanak-facades'
import type { GeometryBatch, Vertex } from './meshes'
import { lyceumNear, lyceumThird, lyceumLifts, lyceumLobby, lyceumPorch, lyceumPorchPoint } from './ku-station-court-layout'

// KUBS news 666, photos 3–4. The lift bank and glazing follow the photos.
// The depth and spacing are estimates inside the surveyed exterior footprint.
const granite=new Color('#aaa79e'), tile=new Color('#c8c4b8'), grout=new Color('#787772')
const trim=new Color('#373937'), metal=new Color('#9a9e99'), steel=new Color('#787f7d')
const tactile=new Color('#d5b452'), amber=new Color('#ffc366'), light=new Color('#fffae4')
const navy=new Color('#304455'), glass=new Color('#526663')

export function drawLyceumLobby(batch:GeometryBatch,wall:Wall,upper=false) {
  const {left,right,depth,head}=lyceumPorch
  const floor=upper?lyceumThird:lyceumPorch.floor
  const {right:end,back,door,half}=lyceumLobby
  const at=(u:number,d:number,y:number):Vertex=>{
    const [x,z]=lyceumPorchPoint(u,d)
    return [x,floor+y,z]
  }
  const flat=(l:number,r:number,a:number,b:number,y:number,color:Color,kind=6)=>{
    batch.quad(at(l,a,y),at(r,a,y),at(r,b,y),at(l,b,y),color,[0,y>=head-.1?-1:1,0],kind,0,r-l,b-a)
  }
  for(const [a,b,r] of upper ? [[depth,back,end]] : [[0,depth,right],[depth,back,end]]) {
    flat(left,r,a,b,0,tile,20)
    flat(left,r,a,b,head,tile)
    for(let d=a+.76;d<b;d+=.76) flat(left,r,d,d+.014,.004,grout)
    for(let u=left+.76;u<r;u+=.76) flat(u,u+.014,a,b,.004,grout)
    for(let d=a+.8;d<b;d+=1.54) for(let u=left+1;u<r;u+=2.2) {
      flat(u-.25,u+.25,d-.25,d+.25,head-.02,metal)
      flat(u-.21,u+.21,d-.21,d+.21,head-.03,light)
    }
  }
  const sideDoor=wall.segment([end,-depth],[end,-back])
  const [a,b]=atrium.opening
  for(const [l,r,h] of [[0,a-depth,0],[b-depth,back-depth,0],[a-depth,b-depth,2.83]]) {
    sideDoor.fixture(l,r,h,head,-.04,.04,granite,21,1)
  }
  for(const x of [a-depth,b-depth]) sideDoor.fixture(x-.042,x+.042,0,2.86,-.086,.086,steel)
  if (upper) {
    wall.fixture(left,end,0,head,-depth,-depth+.12,granite,21,1)
    wall.segment([left,-6.02],[left,-depth]).surface(0,6.02-depth,0,head,granite,0,21,1)
    drawLink(batch,wall)
    drawPoscoLounge(batch,wall)
  } else {
    for(const [l,r] of [[left,left+.17],[right-.17,right],[right,end]]) {
      wall.fixture(l,r,0,head,-depth-.05,-depth+.05,granite,21,1)
    }
    wall.shopfront(left+.16,right-.16,.02,head-.27,door,half*2,metal,glass,-depth+.06,true)
    wall.fixture(left,right,head-.27,head,-depth-.05,-depth+.08,steel)
    // The shopfront trim faces the street. Give the inner frame its own depth.
    for(const x of [left+.16,door-half,door+half,right-.16]) {
      wall.fixture(x-.035,x+.035,.02,head-.27,-depth-.035,-depth+.035,metal)
    }
    wall.fixture(left+.16,right-.16,head-.69,head-.63,-depth-.04,-depth+.04,metal)
    for(const x of [door-half-.5,door+half+.5]) {
      wall.fixture(x-.28,x+.28,1.15,1.25,-depth+.028,-depth+.05,tile)
      wall.fixture(x-.21,x+.21,1.56,1.91,-depth+.025,-depth+.05,navy)
      wall.fixture(x-.28,x+.28,1.15,1.25,-depth+.065,-depth+.09,tile)
      wall.fixture(x-.21,x+.21,1.56,1.91,-depth+.07,-depth+.09,navy)
      for(let i=0;i<4;i++) wall.fixture(x-.15,x+.15,1.6+i*.07,1.62+i*.07,-depth+.09,-depth+.095,tile)
    }
    for(const [x,a,b] of [[left,0,back],[right,depth,0]]) {
      const side=wall.segment([x,-b],[x,-a])
      side.surface(0,side.width,0,head,granite,0,21,1)
      side.fixture(0,side.width,0,.16,-.035,.025,trim)
      for(let h=.58;h<head;h+=.58) side.surface(0,side.width,h,h+.012,grout,.011,6)
    }
  }
  for(const [a,b] of [[left,2.34],[3.78,4.92],[6.36,end]]) {
    wall.fixture(a,b,0,head,-back-.008,-back,granite,21,1)
    wall.fixture(a,b,0,.16,-back,-back+.04,trim)
  }
  wall.fixture(left,end,2.30,head,-back-.008,-back,granite,21,1)
  flat(left,end,back-.49,back-.27,.011,trim)
  for(const x of lyceumLifts) {
    for(const a of [x-.88,x+.72]) wall.fixture(a,a+.16,0,2.32,-back-.008,-back+.055,metal)
    wall.fixture(x-.88,x+.88,2.30,2.72,-back,-back+.055,metal)
    wall.fixture(x-.67,x+.67,2.38,2.63,-back+.055,-back+.08,trim)
    for(const [u,y,w,h] of [[-.13,2.43,.028,.15],[-.04,2.43,.026,.15],[-.04,2.56,.1,.02],[-.04,2.50,.08,.02]]) {
      wall.surface(x+u,x+u+w,y,y+h,amber,-back+.09,6)
    }
    const call=x+(x<4?1:-1)
    wall.fixture(call-.065,call+.065,.93,1.31,-back,-back+.08,metal)
    wall.disc(call,1.13,-back+.087,.036,trim)
    wall.disc(call,1.24,-back+.087,.019,amber)
    for(let i=-1;i<=1;i++) {
      const u=x+i*.305
      flat(u-.15,u+.15,back-.81,back-.51,.018,tactile)
      for(let j=-2;j<=2;j++) for(let k=-2;k<=2;k++) {
        const d=back-.66+k*.056
        flat(u+j*.056-.013,u+j*.056+.013,d-.013,d+.013,.027,amber)
      }
    }
  }
  if(upper) {
    for(const x of lyceumLifts) for(const y of [2.43,2.50,2.56]) wall.surface(x-.21,x-.13,y,y+.02,amber,-back+.091,6)
  } else for(const x of lyceumLifts) {
    wall.surface(x-.18,x-.13,2.535,2.56,amber,-back+.091,6)
    wall.surface(x-.17,x-.066,2.43,2.445,amber,-back+.091,6)
  }
  wall.fixture(4.15,4.55,2.46,2.80,-back,-back+.066,navy)
  wall.surface(4.18,4.52,2.49,2.77,tile,-back+.074,6)
  wall.surface(4.33,4.38,2.53,2.72,trim,-back+.082,6)
  if(upper) {
    for(const y of [2.53,2.61,2.70]) wall.surface(4.25,4.35,y,y+.025,trim,-back+.083,6)
  } else wall.surface(4.29,4.34,2.675,2.70,trim,-back+.083,6)
  if(!upper) wall.surface(4.29,4.42,2.525,2.545,trim,-back+.083,6)
  wall.fixture(6.92,7.91,1.15,1.99,-back,-back+.073,navy)
  wall.surface(6.96,7.87,1.19,1.89,tile,-back+.08,6)
  for(let i=0;i<6;i++) wall.surface(7.04,7.79,1.25+i*.10,1.27+i*.10,grout,-back+.09,6)
}

function drawLink(batch:GeometryBatch,wall:Wall) {
  const at=(u:number,d:number,h:number):Vertex=>{
    const [x,z]=lyceumPorchPoint(u,d)
    return [x,lyceumThird+h,z]
  }
  const slab=(l:number,r:number,a:number,b:number,span:number,y:number,tint:Color)=>{
    batch.quad(at(l,a,y),at(r,b,y),at(r,b+span,y),at(l,a+span,y),tint,[0,y>2?-1:1,0],20,0,r-l,span)
  }
  for(const [l,r] of [[-21.42,-16],[-16,0],[0,1.46]]) {
    const a=lyceumNear(l),b=lyceumNear(r)
    slab(l,r,a,b,3.50,0,tile)
    slab(l,r,a,b,3.50,-.23,grout)
    slab(l,r,a,b,3.50,2.81,tile)
    if(l===-16) for(let i=0;i<8;i++) {
      const u=l+1+i*2,d=lyceumNear(u)+1.75
      slab(u-.24,u+.24,d-.52,d-.60,1.12,2.78,light)
    }
    for(const offset of [0,3.5]) {
      const rail=wall.segment([l,-a-offset],[r,-b-offset])
      const w=rail.width
      if(l===-16) {
        rail.fixture(0,w,-.24,.18,-.08,.08,granite,21,1)
        for(const h of [.43,.76,1.10]) rail.fixture(0,w,h,h+.052,-.036,.036,metal)
        for(let i=0;i<=12;i++) rail.fixture(i*w/12-.035,i*w/12+.035,.15,1.13,-.035,.035,steel)
      } else if(!(l===-21.42 && offset)) rail.fixture(0,w,-.24,2.85,-.06,.06,granite,21,1)
    }
  }
  for(const u of [-.64,1.44]) {
    const entry=wall.segment([u,-6.02],[u,-9.52])
    entry.shopfront(0,3.5,.01,2.84,1.75,2.08,metal,glass,0,true)
    for(const x of [.32,3.18]) entry.fixture(x-.21,x+.21,1.28,1.36,-.023,.023,new Color('#902838'))
    for(const x of [.71,2.79]) entry.fixture(x-.032,x+.032,0,2.46,-.04,.04,steel)
    for(let j=0;j<3;j++) slab(u-.27+j*.25,u-.03+j*.25,6.89,6.89,1.76,.012,tactile)
  }
  // The gallery and the angled link meet at the same elevation. End the
  // centre strip at the gallery boundary and retain both narrow side strips.
  const [left,front,right]=poscoSecondPlan.gallery
  const edge=(d:number,limit=Infinity)=>{
    const a=at(-21.42,d,0),b=at(-17.12,d,0)
    const [u,v]=campusLocal(a[0],a[2]),[end,w]=campusLocal(b[0],b[2])
    const cut=(x:number):Vertex=>{
      const [px,pz]=campusWorld(x,Math.min(limit,v+(w-v)*(x-u)/(end-u)))
      return [px,lyceumThird,pz]
    }
    return [a,cut(left),cut(right),b]
  }
  const near=edge(12.08),far=edge(17.36)
  const join=edge(17.36,front)
  batch.quad(near[0],near[1],far[1],far[0],tile,[0,1,0],20)
  batch.quad(near[1],near[2],join[2],join[1],tile,[0,1,0],20)
  batch.quad(near[2],near[3],far[3],far[2],tile,[0,1,0],20)
  slab(-21.42,-17.12,12.08,12.08,5.28,2.84,tile)
  const side=wall.segment([-17.12,-12.08],[-17.12,-17.36])
  side.fixture(0,side.width,0,2.85,-.05,.05,granite,21,1)
  wall.fixture(-17.12,-16,0,2.84,-12.12,-12.04,granite,21,1)
  wall.shopfront(-21.42,-17.12,0,2.84,-18.86,2.34,metal,glass,-12.08,true)
  for(const [l,r] of [[-21.42,-19.89],[-17.83,-16.52]]){
    wall.fixture(l,r,0,2.85,-17.43,-17.36,granite,21,1)
    wall.fixture(l,r,0,.17,-17.36,-17.32,trim)
  }
  wall.fixture(-19.89,-17.83,2.52,2.85,-17.43,-17.36,granite,21,1)
  for(const u of [-20.87,-17.77]) {
    wall.fixture(u,u+.83,.86,2.15,-17.36,-17.27,navy)
    wall.surface(u+.05,u+.78,.92,2.09,tile,-17.26,6)
    for(let j=0;j<8;j++) wall.surface(u+.14,u+.68,1.06+.11*j,1.08+.11*j,grout,-17.25,6)
  }
}

// Split only the landing bays. The existing upper glazed storeys remain above the walk.
export function linkPortal(wall:Wall,base:number,left:number,right:number) {
  const y=lyceumThird-base
  wall.surface(left,right,0,y,granite,0,21,1)
  wall.surface(left,right,y+2.79,wall.height,granite,0,21,1)
  for(const x of [left,right-.12]) wall.fixture(x,x+.12,y,y+2.8,-.15,.14,metal)
}
