import { Color } from 'three'
import { Wall } from './gwanak-facades'
import { tube } from './traffic-fixtures'
import type { GeometryBatch,Vertex } from './meshes'
import { drawClippedCrown } from './ku-library-walk'
import { kuRoadAsphalt } from './ku-street-materials'
import { cinemaCourtDatum,cinemaCourtLamp,cinemaCourtMouth,cinemaCourtPosts,cinemaCourtSteps,
  cinemaCourtWall,cinemaCourtWallStart,kuCinemaNormal,kuCinemaPoint as p } from './ku-media-hall-layout'

type Ground=(x:number,z:number)=>number
type Paint=(outline:[number,number][],lift:number,tint:Color,kind:number)=>void
const tint=(value:string)=>new Color(value)
const stone=tint('#a49f98'),lip=tint('#c6bfb4'),dark=tint('#343737'),steel=tint('#b8bcc2')
const yellow=tint('#ebd278'),glass=tint('#35454c'),soil=tint('#635546'),brick=tint('#77786b')
const axis=(batch:GeometryBatch,u:number,d:number,y:number)=>{
  const [x,z]=p(u,d),[a,b]=p(u+1,d)
  return new Wall(batch,[x,y,z],[a,y,b],kuCinemaNormal,4)
}
function stairs(batch:GeometryBatch,ground:Ground){
  const {left:l,right:r,landing,top,bottom,count,rise}=cinemaCourtSteps
  const y=cinemaCourtDatum(ground),w=axis(batch,0,0,y)
  const run=(bottom-top)/count,h=count*rise
  const v=(u:number,d:number,height:number):Vertex=>{
    const [x,z]=p(u,d)
    return [x,y+height,z]
  }
  const rail=(a:Vertex,b:Vertex,radius=.025)=>tube(batch,a,b,radius,steel,radius,8)
  for(let i=0;i<count;i++){
    const d=bottom-i*run,t=(i+1)*rise
    w.fixture(l,r,-.17,t,d-run,d,stone,21,3.3)
    w.fixture(l-.009,r+.009,t-.034,t+.002,d-.045,d+.013,lip)
    w.deck(l+.05,r-.05,t+.005,d-.072,d-.05,dark,6)
  }
  w.fixture(l,10.43,h-.18,h,landing,top,stone,21,3.3)
  for(const u of [l,r]){
    for(const offset of [.08,.61,.98]){
      rail(v(u,bottom,.07+offset),v(u,top,h+offset),offset===.98?.038:.022)
      if(u===l)rail(v(u,top,h+offset),v(u,landing,h+offset))
      if(u===l)rail(v(l,landing,h+offset),v(r,landing,h+offset))
    }
    for(const step of [0,3,6,9,12,13]){
      const d=bottom-step*run
      rail(v(u,d,step*rise),v(u,d,step*rise+1.04),.032)
    }
    for(const d of [landing+.06,top-.08]){
      rail(v(u,d,-.06),v(u,d,h+.99),.044)
      w.round(u,d,-.08,.22,.096,.086,stone)
    }
  }
  rail(v(l,(landing+top)/2,h),v(l,(landing+top)/2,h+.99))
  const door=w.segment([10.22,landing],[10.22,top])
  const face=door.normal[0]<0?door:w.segment([10.22,top],[10.22,landing])
  face.fixture(0,2,h-.13,h+2.63,-.28,0,stone,21,3.3)
  face.surface(.15,1.85,h,h+2.43,dark,.01,6)
  for(const c of [.59,1.41]){
    face.glass(c-.385,c+.385,h+.17,h+2.1,glass,1,.026,1.55)
    face.surface(c-.385,c+.385,h+2.17,h+2.37,glass,.03,22)
    const handle=c<1?.91:1.09
    face.fixture(handle-.015,handle+.015,h+.86,h+1.24,.026,.077,steel)
  }
  face.fixture(-.08,2.08,h+2.49,h+2.63,0,.36,lip)
}

export function cinemaCourt(batch:GeometryBatch,ground:Ground,paint:Paint){
  const patch=(l:number,r:number,a:number,b:number,y:number,c:Color,kind=6)=>
    paint([p(l,a),p(r,a),p(r,b),p(l,b)],y,c,kind)
  const mouth=cinemaCourtMouth
  patch(1.26,11.2,mouth,34.1,.142,tint('#878384'),kuRoadAsphalt)
  const tile=[tint('#a4a39f'),tint('#969595'),tint('#a6a7a4'),tint('#9b9994')]
  paint([p(5.11,3.42),p(10.46,3.42),p(10.41,mouth),p(3.31,mouth)],.201,brick,6)
  for(let j=0;j<31;j++){
    const a=mouth-(j+1)*.625,b=a+.616
    const edge=a>14?cinemaCourtWall(a)+.21:5.19
    for(let i=0;i<11;i++){
      const r=10.42-i*.645
      const l=Math.max(edge,r-.637)
      if(l>=r)break
      patch(l,r,a,b,.211,i===4?brick:tile[(i*3+j*5+i*j)%4])
    }
  }
  for(const d of [mouth-.29,11.39]){
    patch(7.18,7.83,d-.212,d+.212,.216,dark)
    for(let i=0;i<15;i++)patch(7.19+i*.043,7.203+i*.043,d-.21,d+.21,.222,steel)
    patch(7.18,7.83,d-.012,d+.012,.223,steel)
  }
  const cover=axis(batch,0,0,ground(...p(9.44,21.56)))
  cover.round(9.44,21.56,.17,.229,.247,.247,dark)
  for(let i=0;i<4;i++)cover.round(9.44,21.56,.229+i*.002,.231+i*.002,.222-i*.044,.222-i*.044,i%2?dark:brick)
  for(const [i,u] of cinemaCourtPosts.entries()){
    const w=axis(batch,u,mouth,ground(...p(u,mouth))+.204)
    for(let j=0;j<5;j++){
      const a=.208-.011*j
      w.fixture(-a,a,.084*j,.084*(j+1),-a,a,stone,21,3.3)
      if(i!==1)for(const side of [-1,1])w.surface(side*.108-.034,side*.108+.034,j*.084,(j+1)*.084,yellow,a+.002,6)
    }
    w.deck(-.16,.16,.422,-.16,.16,lip,6)
  }
  // Stacked fieldstone retaining the planted strip between the two paths.
  for(let i=0;i<18;i++){
    const d=cinemaCourtWallStart+(mouth-cinemaCourtWallStart)*(i+.5)/18,u=cinemaCourtWall(d)
    const base=ground(...p(u,d)),w=axis(batch,u,d,base)
    const h=1.34-.039*i
    for(let j=0;j<6;j++){
      const r=.174+.034*Math.sin(i*5+j*13)
      w.fixture(-.22,r,j*h/6+.066,(j+1)*h/6+.056,-.205,.205,(i+j)%3?brick:stone,21,9.35)
    }
    w.fixture(-.46,.206,h+.06,h+.115,-.205,.205,soil)
    drawClippedCrown(batch,xyz(u-.32,d,base+h+.35),.58,.54+.13*Math.sin(i),i+2,true)
  }
  for(let i=0;i<7;i++){
    const d=12.66-i*1.245
    drawClippedCrown(batch,xyz(5.78,d,ground(...p(5.78,d))+.84),.66,.79,i+16,true)
  }
  const rear=axis(batch,0,3.91,ground(...p(7,3.91)))
  rear.fixture(5.36,9.84,0,3.36,-.18,.16,dark)
  for(let i=0;i<6;i++){
    const u=5.4+i*.74
    rear.surface(u,u+.709,.15,2.06,i>3?glass:stone,.181,6)
    rear.surface(u,u+.709,2.1,3.31,glass,.181,22)
  }
  for(const u of [6.78,6.91])rear.fixture(u,u+.025,.91,1.21,.18,.24,steel)
  const [u,d]=cinemaCourtLamp
  const lamp=axis(batch,u,d,ground(...p(u,d)))
  lamp.round(0,0,0,.43,.112,.086,steel)
  lamp.round(0,0,.43,3.67,.058,.044,steel)
  lamp.round(0,0,3.63,3.77,.059,.16,dark)
  for(let i=0;i<10;i++){
    const a=i*Math.PI/10,b=(i+1)*Math.PI/10
    lamp.round(0,0,3.98-.249*Math.cos(a),3.98-.249*Math.cos(b),.25*Math.sin(a),.25*Math.sin(b),lip)
  }
  stairs(batch,ground)
}

function xyz(u:number,d:number,y:number):Vertex{
  const [x,z]=p(u,d)
  return [x,y,z]
}
