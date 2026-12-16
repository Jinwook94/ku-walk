import { campusWorld } from './ku-campus-layout'
import { Color } from 'three'
import { Wall } from './gwanak-facades'
import type { Geography } from './geo'
import type { GeometryBatch, Normal, Vertex } from './meshes'
import { drawPrunedPine } from './pruned-pines'
import { tube } from './traffic-fixtures'
import {
  businessCourtBench, businessCourtPines, businessCourtPosts, businessCourtStone, businessCourtTopiary, mainHallCourtPoint,
} from './ku-business-court-layout'

const bark=new Color('#674c3b'),tips=new Color('#755949')
const foliage=['#263624','#344b2b','#486030','#536f39'].map(hex=>new Color(hex))
const white=new Color('#e4e2da'),granite=new Color('#585958'),steel=new Color('#99968a')
const cord=new Color('#b1b2a9'),lens=new Color('#dedbc1')

function tallPine(batch:GeometryBatch,origin:Vertex,h:number,seed:number) {
  const at=(x:number,z:number,y:number):Vertex=>[origin[0]+x,origin[1]+y,origin[2]+z]
  const stem=(t:number)=>at(.51*t*Math.sin(seed+t*2.5),.48*t*Math.cos(seed+t*2),h*t)
  for(let i=0;i<8;i++) tube(batch,stem(i/8),stem((i+1)/8),.23-.023*i,bark,.207-.023*i,8)
  // Thin trunks with separated, horizontally spreading tiers high above the walk.
  for(let i=0;i<14;i++) {
    const a=seed+i*2.40,t=.45+.53*i/13
    const r=(1.36+.82*Math.sin(seed+3.47*i))*(i>11?.51:1)
    const x=r*Math.cos(a),z=r*Math.sin(a),y=t*h
    const fork=at(x*.58,z*.58,y-.60)
    tube(batch,stem(t-.08),fork,.074,bark,.038,5)
    for(let j=-1;j<=1;j++) {
      const u=x+j*.54*Math.sin(a),v=z-j*.54*Math.cos(a),b=y+.23*Math.sin(i*3+j)
      const mid=at(u,v,b)
      tube(batch,fork,mid,.045,tips,.012,5)
      const top=at(u,v,b+.47),bottom=at(u,v,b-.27)
      const rim=(k:number)=>{
        const angle=k*Math.PI/4,rad=.83+.23*Math.sin(k*4+i+j)
        return at(u+rad*Math.cos(angle),v+rad*Math.sin(angle),b+.14*Math.cos(3*angle+i))
      }
      for(let k=0;k<8;k++) {
        const p=rim(k),q=rim(k+1),angle=(k+.5)*Math.PI/4
        const n:Normal=[.54*Math.cos(angle),.84,.54*Math.sin(angle)]
        batch.tri(q,p,top,foliage[1+(k+i+seed)%3],n,29)
        batch.tri(p,q,bottom,foliage[(k+seed)%2],[0,-1,0],29)
      }
    }
  }
}

export function drawBusinessGarden(batch:GeometryBatch,geo:Geography) {
  function point(u:number,d:number,h:number):Vertex {
    const [x,z]=mainHallCourtPoint(u,d)
    return [x,geo.meshHeight(x,z)+h,z]
  }
  for(const [i,[u,v,h]] of [[228.89,80.34,4.85],[228.43,83.13,3.38]].entries()){
    const [x,z]=campusWorld(u,v)
    drawPrunedPine(batch,[x,geo.meshHeight(x,z)+.08,z],h,i+7)
  }
  for(const [i,[u,d,h]] of businessCourtPines.entries()) tallPine(batch,point(u,d,.02),h,i+1)
  for(const [i,[u,d,h]] of businessCourtTopiary.entries()) drawPrunedPine(batch,point(u,d,.08),h,i)
  for(const u of [-2.31,2.31]) {
    let last:Vertex|undefined
    for(const d of businessCourtPosts) {
      const foot=point(u,d,.14),head=point(u,d,.72)
      tube(batch,foot,head,.044,steel)
      tube(batch,point(u,d,.44),point(u,d,.61),.048,lens)
      if(last) {
        let prev=last
        for(let i=1;i<=8;i++) {
          const t=i/8
          const next:Vertex=[last[0]*(1-t)+head[0]*t,last[1]*(1-t)+head[1]*t-.22*Math.sin(t*Math.PI),last[2]*(1-t)+head[2]*t]
          tube(batch,prev,next,.012,cord,.012,4)
          prev=next
        }
      }
      last=head
    }
  }
  const [u,d]=businessCourtStone,[x,y,z]=point(u,d,.16)
  const [a,b]=mainHallCourtPoint(u+1,d)
  const outward:Normal=[z-b,0,a-x]
  const bench=businessCourtBench,base=point(bench.u,bench.d,.13)
  const seat=new Wall(batch,base,[base[0]+a-x,base[1],base[2]+b-z],outward,1)
  seat.fixture(-bench.half,bench.half,-.14,.39,-bench.depth,bench.depth,steel,21)
  seat.fixture(-bench.half,bench.half,.39,.44,-bench.depth,bench.depth,white,21)
  const plinth=new Wall(batch,[x,y,z],[a,y,b],outward,2)
  plinth.fixture(-1.39,1.39,-.13,.07,-1.04,1.04,granite,21)
  plinth.fixture(-1.25,1.25,.07,.12,-.92,.92,steel)
  plinth.fixture(1.57,1.86,0,.18,.76,.98,granite)
  const rings=[[.12,.52,0],[.31,.68,-.03],[.83,.63,-.1],[1.31,.49,-.14],[1.62,.35,-.13],[1.79,.17,-.08],[1.82,.001,-.05]]
  function sample(i:number,k:number):Vertex {
    const [h,r,offset]=rings[i],angle=k*Math.PI/9
    return [x+offset+r*Math.cos(angle),y+h,z+r*.83*Math.sin(angle)]
  }
  function normal(i:number,k:number):Normal {
    const a=k*Math.PI/9,p=(i-1)*.285
    return [Math.cos(p)*Math.cos(a),Math.sin(p),Math.cos(p)*Math.sin(a)]
  }
  for(let i=0;i<rings.length-1;i++) for(let k=0;k<18;k++) {
    batch.quad(sample(i,k),sample(i+1,k),sample(i+1,k+1),sample(i,k+1),white,
      [normal(i,k),normal(i+1,k),normal(i+1,k+1),normal(i,k+1)],6)
  }
}
