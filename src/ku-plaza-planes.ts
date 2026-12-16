import { Color } from 'three'
import type { GeometryBatch, Normal, Vertex } from './meshes'
import { tube } from './traffic-fixtures'
import { plazaPlanes } from './ku-wisteria-layout'

const edging=['#d4d0c4','#bdbbb0','#ccc9bf','#c8c3b5'].map(hex=>new Color(hex))
const dirt=new Color('#69533b'), root=new Color('#57442e')
const up:Normal=[0,1,0]

export function plazaTreeWells(batch:GeometryBatch,terrain:(x:number,z:number)=>number) {
  for(const tree of plazaPlanes) {
    const {x,z,diameter,yaw,lift}=tree
    const base=terrain(x,z)+lift
    summerCrown(batch,tree,base)
    const at=(angle:number,r:number,dy:number):Vertex=>[x+r*Math.cos(angle),base+dy,z+r*Math.sin(angle)]
    const normal=(angle:number):Normal=>[Math.cos(angle),0,Math.sin(angle)]
    // Short, pale granite blocks around the soil, with the lower face
    // carried into the uneven paving rather than floating on downhill edges.
    for(let i=0;i<20;i++) {
      const a=yaw+i*Math.PI/10,b=a+Math.PI/10,c=b-.009
      const shade=edging[i%4]
      batch.tri([x,base+.03,z],at(b,.87,.03),at(a,.87,.03),dirt,up,6)
      batch.quad(at(a,.86,.15),at(b,.86,.15),at(b,1.04,.15),at(a,1.04,.15),edging[1],up,20)
      batch.quad(at(a,.86,.156),at(c,.86,.156),at(c,1.04,.156),at(a,1.04,.156),shade,up,20)
      batch.quad(at(a,1.04,-.14),at(a,1.04,.15),at(b,1.04,.15),at(b,1.04,-.14),shade,normal((a+b)/2),20)
      batch.quad(at(a,.86,.025),at(b,.86,.025),at(b,.86,.15),at(a,.86,.15),edging[1],normal((a+b)/2+Math.PI),20)
    }
    for(let i=0;i<7;i++) {
      const angle=yaw+i*.90
      tube(batch,at(angle,diameter*.33,.28),at(angle+.13,.57,.065),.105,root,.062,6)
      tube(batch,at(angle+.13,.57,.065),at(angle-.04,.8,.026),.062,root,.014,6)
    }
  }
}

// The scanned branches retain the fine outer twigs. Fill out the upright,
// dense summer crowns seen in Ga_vqCLkV9f1DcAfOz0oIg at -49 and -25 degrees.
const foliage=['#345022','#446026','#55732b','#698333','#78923c'].map(hex=>new Color(hex))
function summerCrown(batch:GeometryBatch,tree:typeof plazaPlanes[number],base:number) {
  const {x,z,height,width,depth,yaw}=tree
  let state=Math.floor(yaw*2311)
  const rand=()=>((state=Math.imul(state,1664525)+1013904223>>>0)/4294967296)
  for(let i=0;i<48;i++) {
    const angle=i*2.39996+yaw,t=(i+.5)/48
    const span=(.285+.10*rand())*Math.sqrt(1-(2*t-1)**2)
    const h=height*(.33+t*.54),r=.103+.064*rand()
    const cx=x+Math.cos(angle)*span*width+h*tree.leanX
    const cz=z+Math.sin(angle)*span*depth+h*tree.leanZ
    const cy=base+h
    const points=(j:number)=>Array.from({length:8},(_,k):[Vertex,Normal]=>{
      const a=k*Math.PI/4+angle,lat=j*Math.PI/4
      const dx=Math.cos(a)*Math.cos(lat),dz=Math.sin(a)*Math.cos(lat),dy=Math.sin(lat)
      const size=r*(.8+.4*rand())
      const vertical=dy*(Math.abs(j)===2?r:size)
      return [[cx+dx*size*width,cy+vertical*height,cz+dz*size*depth],[dx,dy,dz]]
    })
    let lower=points(-2)
    for(let j=-1;j<=2;j++) {
      const upper=points(j)
      for(let k=0;k<8;k++) {
        const next=(k+1)%8
        const [p,a]=lower[k],[q,b]=upper[k],[s,c]=upper[next],[v,d]=lower[next]
        const tint=foliage[Math.min(4,Math.floor((t+.5)*1.8+rand()+j*.69))]
        batch.quad(p,q,s,v,tint,[a,b,c,d],81,1.41)
      }
      lower=upper
    }
  }
}
