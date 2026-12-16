import {Color} from 'three'
import {Wall} from './gwanak-facades'
import type {ScienceContext} from './ku-sci-types'
import {cluster} from './ku-forest'
import {hallTree} from './ku-hall-garden'
import {tube} from './traffic-fixtures'
import {poles,trees,type Point} from './ku-natural-02-layout'
import {scienceIndex,scienceSlot} from './ku-sci-signs'
import {kuRoadAsphalt,kuRoadPaint,kuLaneCover,kuForecourtAggregate} from './ku-street-materials'
import type {Vertex} from './meshes'

const asphalt=new Color('#676362'),stone=new Color('#bbb6ad'),iron=new Color('#464546')
const amber=new Color('#ecb22e'),black=new Color('#242425'),green=new Color('#55683c')
export function street({geo,tile,pave}:ScienceContext){
  const at=([x,z]:Point,h:number):Vertex=>[x,geo.meshHeight(x,z)+h,z]
  const fork:Point=[-593.3,700.9]
  // Aprons meet 01's east approach and the 03 court short of the junction.
  const apron=(p:Point[],lift:number)=>pave(tile(...p[0]),p,lift,new Color('#948f89'),kuForecourtAggregate)
  apron([[-616,669],[-608,671.8],[-594,682],[-595,697],[-618,696]],.142)
  apron([[-596,681],[-581,682],[-581,703],[-596,704]],.145)
  apron([[-603,695],[-588,702],[-612,739],[-622,734]],.149)
  apron([[-592,698],[-555.92,726],[-555.92,733],[-597,704]],.153)
  apron([[-556,730.2],[-542,730.2],[-542,735],[-556,735]],.155)
  function lane(a:Point,b:Point,r:number,lift:number){
    const d=Math.hypot(b[0]-a[0],b[1]-a[1]),u=(b[0]-a[0])/d,v=(b[1]-a[1])/d
    const p=(s:number,t:number):Point=>[a[0]+s*u-t*v,a[1]+s*v+t*u]
    function strip(l:number,h:number,start:number,end:number,y:number,col:Color,kind=kuRoadPaint){
      pave(tile(...a),[p(start,l),p(end,l),p(end,h),p(start,h)],lift+y,col,kind)
    }
    strip(-r,r,-.12,d,0,asphalt,kuRoadAsphalt)
    if(d<5)return
    for(const side of [-1,1]){
      const edge=side*(r-.19)
      strip(edge-.18,edge+.18,3.3,d-.4,.007,stone,20)
      strip(edge-.045,edge+.045,3.6,d-.5,.015,amber)
      for(let i=5;i<d-1;i+=12.8){
        strip(edge-.14,edge+.14,i,i+.59,.021,iron,20)
        for(let j=0;j<8;j++)strip(edge-.1,edge+.1,i+.04+j*.067,i+.067+j*.067,.028,black,20)
      }
    }
    for(let s=6;s<d;s+=19){
      const ring=Array.from({length:16},(_,j)=>p(s+Math.cos(j*Math.PI/8)*.36,.42+Math.sin(j*Math.PI/8)*.36))
      pave(tile(...a),ring,lift+.023,iron,kuLaneCover)
    }
  }
  lane(fork,[-587.7,679.3],2.79,.183)
  lane(fork,[-607.3,689.9],1.96,.185)
  lane([-607.3,689.9],[-610.4,686.1],1.88,.187)
  lane(fork,[-619.6,742.8],2.45,.189)
  lane(fork,[-555.2,731.8],2.43,.191)
  // Rc0 speed marking, oriented for traffic arriving from the north.
  const mark=(x:number,z:number,w:number,h:number)=>{
    const corner=(u:number,v:number):Point=>[-589.9-u*.968-v*.251,687.1-u*.251+v*.968]
    pave(tile(-590,687),[corner(x,z),corner(x+w,z),corner(x+w,z+h),corner(x,z+h)],.216,new Color('#ebe8db'),kuRoadPaint)
  }
  for(const x of [-.86,.12]){
    mark(x,-.95,.72,.12)
    mark(x,.83,.72,.12)
    mark(x+.59,-.83,.13,1.66)
  }
  mark(-.86,-.06,.59,.12)
  mark(.12,-.83,.13,1.66)
  const garden=new Wall(tile(-584,682),at([-585.3,683.1],0),at([-580,683.2],0),[-.019,0,1],2)
  garden.fixture(0,5.3,-.45,1.28,-.22,.04,stone,23,4)
  garden.fixture(0,5.3,1.28,1.37,-.27,.09,iron)
  for(let j=0;j<7;j++)cluster(tile(-584,682),at([-584.8+j*.7,682.53],1.48),.62,.74,.63,green,100+j)
  // Short masonry wall, metal rail and hedge on the dead-end approach.
  const rail=new Wall(tile(-613,682),at([-612,687.2],0),at([-612.9,680.4],0),[.991,0,-.131],2)
  rail.fixture(0,rail.width,-.6,.62,-.11,.12,stone,23,4)
  for(let i=0;i<5;i++){
    const u=i*1.65
    rail.fixture(u,u+.17,.61,1.62,-.12,.14,stone)
    if(i<4){
      rail.fixture(u+.17,u+1.65,1.41,1.46,-.03,.03,iron)
      for(let j=1;j<10;j++)rail.fixture(u+.17+j*.145,u+.2+j*.145,.6,1.42,-.018,.018,iron)
    }
  }
  for(const [i,p] of poles.entries()){
    const batch=tile(...p)
    tube(batch,at(p,0),at(p,9.4),.17,stone,.096)
    for(let j=0;j<6;j++)tube(batch,at(p,.26+j*.17),at(p,.43+j*.17),.173,j%2?black:amber)
    const [x,z]=p
    for(const h of [6.4,8.6])tube(batch,at([x-.68,z],h),at([x+.68,z],h),.052,iron)
    tube(batch,at(p,5.6),[x+.72,at(p,5.7)[1],z],.035,iron)
    tube(batch,[x+.56,at(p,5.68)[1],z],[x+.89,at(p,5.68)[1],z],.093,stone)
    if(i===0){
      const w=new Wall(batch,at([x+.12,z],0),at([x+.12,z+1.85],0),[-1,0,0],5)
      w.fixture(0,1.85,4.25,4.68,0,.08,new Color('#294674'))
      w.signFace(scienceSlot(w.scienceSignBase,scienceIndex('안암로9가길','#fff9ed')).style,1.73,.32,.925,4.46,.092)
      tube(batch,at([x-.18,z],2.42),at([x-.21,z],2.42),.36,new Color('#ce5627'),.36,18)
      const mirror=new Color('#889ca4')
      const rim=(a:number):Vertex=>[x-.22,at(p,2.42)[1]+.327*Math.cos(a),z+.327*Math.sin(a)]
      for(let j=0;j<18;j++)batch.tri(at([x-.22,z],2.42),rim((j+1)*Math.PI/9),rim(j*Math.PI/9),mirror,[-1,0,0],22,.15)
    }
  }
  for(const [i,j] of [[0,1],[1,2],[1,3],[2,3],[3,4],[0,5],[5,6]]){
    const a=poles[i],b=poles[j]
    for(const [offset,h] of [[-.48,8.6],[0,8.6],[.48,8.6],[.09,6.37],[.17,6.24]]){
      const wire=(t:number):Vertex=>[a[0]+(b[0]-a[0])*t+offset,
        at(a,h)[1]*(1-t)+at(b,h)[1]*t-1.46*t*(1-t),a[1]+(b[1]-a[1])*t]
      for(let k=0;k<5;k++)tube(tile(...a),wire(k/5),wire((k+1)/5),h>8?.014:.026,black,h>8?.014:.026,4)
    }
  }
  // The green verge opposite the dark steel shop ends at the white building.
  const hedge=new Wall(tile(-578,708),at([-580.1,707.16],0),at([-576.64,710.02],0),[-.637,0,.771],2)
  hedge.fixture(0,hedge.width,-.3,.49,0,.19,stone)
  for(let j=0;j<8;j++){
    const p:Point=[-580+j*.45,706.97+j*.38]
    cluster(tile(...p),at(p,.87),.57,.68,.52,green,160+j)
    if(j%2===0)hedge.fixture(j*.55,j*.55+.14,.4,1.35,0,.2,stone)
  }
  for(const [x,z,h] of trees){
    hallTree(tile(x,z),at([x,z],0),h,Math.round(-x*10))
  }
}
