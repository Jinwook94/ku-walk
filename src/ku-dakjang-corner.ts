import { Color,Vector3 } from 'three'
import type { GeometryBatch,Vertex } from './meshes'
import { Wall } from './gwanak-facades'
import { tube } from './traffic-fixtures'
import { drawClippedCrown } from './ku-library-walk'
import { kuCampusBlockPavers } from './ku-street-materials'
import { dakjangBed as bed,dakjangCorner as gate,dakjangPlaneTrees,dakjangPoint,dakjangSurface } from './ku-dakjang-layout'

const rockTones=['#635f60','#868488','#716d71','#727274','#88868a'].map(c=>new Color(c))
const dirt=new Color('#605843'),wood=new Color('#806653'),iron=new Color('#494e50')
const concrete=new Color('#b7b4ad'),block=new Color('#b1aea7')

export function drawCourtCorner(batch:GeometryBatch,ground:(x:number,z:number)=>number) {
  const at=(u:number,d:number,lift:number):Vertex=>{
    const [x,z]=dakjangPoint(u,d)
    return [x,ground(x,z)+lift,z]
  }
  const paving=(u:number,d:number):Vertex=>{
    const [x,z]=dakjangPoint(u,d)
    return [x,(dakjangSurface(x,z,ground)??ground(x,z)+.24)+.004,z]
  }
  for(let i=0;i<4;i++) {
    const a=-.8+i*.36,b=a+.36
    batch.quad(paving(.002,a),paving(.002,b),paving(gate.post-.002,b),paving(gate.post-.002,a),
      block,[0,1,0],kuCampusBlockPavers,0,b-a,gate.post)
  }
  const [x,z]=dakjangPoint(0,0),[a,b]=dakjangPoint(1,0)
  const bench=new Wall(batch,at(gate.bench,0,0),at(gate.bench,5,0),[a-x,0,b-z],1)
  for(const d of gate.blocks) bench.fixture(d-.13,d+.13,.02,.52,-.19,.19,concrete,21)
  for(const d of [gate.benchStart+.31,gate.benchEnd-.31]) {
    bench.fixture(d-.054,d+.054,.035,.493,-.15,.15,iron)
    bench.fixture(d-.11,d+.11,.44,.5,-.21,.21,iron)
  }
  for(let i=0;i<4;i++) bench.fixture(gate.benchStart,gate.benchEnd,.5,.56,-.22+i*.115,-.115+i*.115,wood,20)

  // Irregular angular granite blocks retain the raised soil around the two planes.
  const facet=(p:Vertex,q:Vertex,r:Vertex,tint:Color)=>{
    const n=new Vector3().subVectors(new Vector3(...q),new Vector3(...p))
      .cross(new Vector3().subVectors(new Vector3(...r),new Vector3(...p))).normalize()
    batch.tri(p,q,r,tint,[n.x,n.y,n.z],73,0)
  }
  const center=at(bed.u,bed.d,.61)
  const rim=(i:number)=>at(bed.u+(bed.rx-.22)*Math.cos(i*Math.PI/8),bed.d+(bed.rz-.22)*Math.sin(i*Math.PI/8),.58)
  for(let i=0;i<16;i++) {
    batch.tri(center,rim(i+1),rim(i),dirt,[0,1,0],0)
    const angle=i*Math.PI/8,c=Math.cos(angle),s=Math.sin(angle)
    const u=bed.u+(bed.rx-.29)*c,d=bed.d+(bed.rz-.27)*s
    const h=.81+.14*Math.sin(i*4.1)+.06*Math.cos(i*2.2)
    const tint=rockTones[i%rockTones.length]
    const corner=(j:number,layer:number):Vertex=>{
      const t=j*Math.PI/3+.32*Math.sin(i)+.07*layer*Math.cos(i+j)
      const scale=(1+.154*Math.sin(3.8*j+i)+.047*Math.cos(i+layer*j))*(layer===2?.73:1)
      const out=.34*Math.cos(t)*scale,along=.55*Math.sin(t)*scale
      return at(u+c*out-s*along,d+s*out+c*along,[.06,h-.125,h][layer]+.081*Math.sin(j+i))
    }
    for(let j=0;j<6;j++) {
      for(let k=0;k<2;k++) {
        const l=corner(j,k),r=corner(j+1,k),t=corner(j,k+1),v=corner(j+1,k+1)
        facet(l,t,r,tint)
        facet(r,t,v,tint)
      }
      facet(corner(j,2),at(u,d,h+.035),corner(j+1,2),tint)
    }
    if(i%3!==1) drawClippedCrown(batch,at(u-.34*c,d-.34*s,.73),.39,.25,i)
  }
  for(const {d,diameter} of dakjangPlaneTrees) {
    const base=at(bed.u,d,.54)
    tube(batch,base,at(bed.u,d,1.05),diameter*.56,dirt,diameter*.405,10)
    for(let i=0;i<7;i++) {
      const t=i*2.4
      tube(batch,at(bed.u,d,.97),at(bed.u+.62*Math.cos(t),d+.62*Math.sin(t),.61),.135,dirt,.039,6)
    }
  }
}
