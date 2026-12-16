import {Color} from 'three'
import {Wall} from './gwanak-facades'
import type {Geography} from './geo'
import type {GeometryBatch,Vertex} from './meshes'
import {mainServicePoint,serviceTrees,serviceLight} from './ku-main-service-layout'
import {hallTree,type HallPave} from './ku-hall-garden'
import {cluster} from './ku-forest'
import {tube} from './traffic-fixtures'
import {kuRoadAsphalt,kuForecourtAggregate} from './ku-street-materials'

const curb=new Color('#b9af99'),iron=new Color('#373831'),tar=new Color('#898078')
const foliage=['#455d2a','#364922','#6b7d31','#506332'].map(c=>new Color(c))
type Point=[number,number]

export function drawServiceGarden(batch:GeometryBatch,geo:Geography,pave:HallPave){
  const at=(u:number,d:number,h:number):Vertex=>{
    const [x,z]=mainServicePoint(u,d)
    return [x,geo.meshHeight(x,z)+h,z]
  }
  const patch=(ring:Point[],lift:number,color:Color,kind:number)=>
    pave(ring.map(([u,d])=>mainServicePoint(u,d)),lift,color,kind)
  // Diagonal concrete apron between the two rooflines and the asphalt fork.
  // Terrain clipping uses triangle fans. Keep every panel convex.
  patch([[26,1],[28.05,1],[28.05,5.22],[26,5.22]],.186,tar,kuRoadAsphalt)
  patch([[28.05,6.68],[39.9,2.55],[40.6,4.2],[37.2,11.7],[33,13],[29,8.4]],.186,tar,kuRoadAsphalt)
  patch([[39.9,-.55],[40.6,-.55],[40.6,4.2],[39.9,2.55]],.186,tar,kuRoadAsphalt)
  const concrete=new Color('#aba092')
  patch([[28.05,-1.24],[34.3,-1.24],[34.3,-.55],[28.05,-.55]],.198,concrete,kuForecourtAggregate)
  patch([[28.05,-.55],[39.9,-.55],[39.9,1.25],[28.05,5.19]],.198,concrete,kuForecourtAggregate)
  patch([[28.05,5.19],[39.9,1.25],[39.9,2.55],[28.05,6.68]],.198,new Color('#bdb2a1'),kuForecourtAggregate)
  const ring=(u:number,d:number,r:number,h:number,color:Color)=>{
    const points:Point[]=Array.from({length:24},(_,i)=>[u+r*Math.cos(i*Math.PI/12),d+r*Math.sin(i*Math.PI/12)])
    patch(points,h,color,6)
  }
  ring(36.6,6.39,.35,.205,iron)
  ring(36.6,6.39,.317,.211,new Color('#835b45'))
  ring(36.6,6.39,.267,.216,new Color('#674938'))
  for(let i=0;i<8;i++){
    const d=6.39+(i-3.5)*.06,w=Math.sqrt(.065-(d-6.39)**2)
    patch([[36.6-w,d],[36.6+w,d],[36.6+w,d+.017],[36.6-w,d+.017]],.221,iron,6)
  }
  const edge:Point[]=[[40.54,-.55],[40.54,4.2],[37.18,11.72],[37.05,13.4]]
  for(let i=1;i<edge.length;i++){
    const [a,b]=edge[i-1],[c,d]=edge[i],n=Math.ceil(Math.hypot(c-a,d-b)/.97)
    const x=(c-a)/n,z=(d-b)/n
    for(let j=0;j<n;j++){
      const u=a+x*j,v=b+z*j
      const start=at(u,v,.27),end=at(u+x,v+z,.27),span=Math.hypot(x,z)
      const wall=new Wall(batch,start,end,[(end[2]-start[2])/span,0,(start[0]-end[0])/span],1)
      wall.fixture(0,wall.width-.009,-.21,.018,-.1,.1,curb,20)
      cluster(batch,at(u+z*.8,v-x*.8,.62),.85,.59+.15*Math.sin(j),.85,foliage[j%4],804+j+i*32)
    }
  }
  for(const [u,d,h,seed] of serviceTrees){
    hallTree(batch,at(u,d,0),h,seed)
    for(let j=0;j<6;j++){
      const a=seed+j*2.4
      cluster(batch,at(u+1.1*Math.cos(a),d+1.2*Math.sin(a),1.25+j*.46),1.55,1.44,1.7,foliage[(j+seed)%4],seed*29+j)
    }
  }
  const lamp=(y:number)=>at(...serviceLight,y)
  tube(batch,lamp(0),lamp(2.58),.053,iron,.034)
  tube(batch,lamp(2.51),lamp(2.63),.06,iron,.14)
  const globe=new Color('#e7e5d9')
  for(let i=0;i<8;i++){
    const a=i*Math.PI/8,b=(i+1)*Math.PI/8
    tube(batch,lamp(2.79-.2*Math.cos(a)),lamp(2.79-.2*Math.cos(b)),.2*Math.sin(a),globe,.2*Math.sin(b),16)
  }
}
