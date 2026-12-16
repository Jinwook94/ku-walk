import {Color} from 'three'
import type {Geography} from './geo'
import type {GeometryBatch,Vertex} from './meshes'
import {kuRoadAsphalt,kuRoadPaint} from './ku-street-materials'
import {Wall} from './gwanak-facades'
import {campusWorld} from './ku-campus-layout'
import {hallBeds} from './ku-main-hall-lawn-layout'
import type {HallPave} from './ku-hall-garden'
import {cluster} from './ku-forest'
import {tube} from './traffic-fixtures'

const curb=new Color('#bcb29d'),joint=new Color('#827769'),bark=new Color('#524133')
const masonry=['#908676','#a09784','#978f81','#b0a795'].map(c=>new Color(c))
const leaves=['#375020','#50642e','#415622','#617633'].map(c=>new Color(c))
const groundcover=new Color('#849045')
type Point=[number,number]

export function drawHallBeds(batch:GeometryBatch,geo:Geography,pave:HallPave){
  const point=(u:number,v:number,h:number):Vertex=>{
    const [x,z]=campusWorld(u,v)
    return [x,geo.meshHeight(x,z)+h,z]
  }
  // Asphalt wraps the returns and stops at the edge of the rear parking court.
  const path=(points:Point[],h:number,tint:Color,kind:number)=>
    pave(points.map(([u,v])=>campusWorld(u,v)),h,tint,kind)
  const asphalt=new Color('#797570')
  path([[-48.6,201.3],[-40.54,201.3],[-40.54,225.9],[-48.6,225.9]],.182,asphalt,kuRoadAsphalt)
  path([[34.17,198.8],[44.4,198.8],[45.09,224.6],[34.17,224.6]],.182,asphalt,kuRoadAsphalt)
  for(const [u,v,w] of [[34.34,220.27,2.14],[-44.32,217.91,2.84]]){
    const drain=new Color('#413b32')
    path([[u,v],[u+w,v],[u+w,v+.38],[u,v+.38]],.199,drain,6)
    for(let i=0;i<8;i++){
      const z=v+.026+i*.044
      path([[u,z],[u+w,z],[u+w,z+.013],[u,z+.013]],.206,joint,6)
    }
  }
  const white=new Color('#e0dcd2')
  path([[39.98,214.3],[40.15,214.3],[40.15,215.95],[39.98,215.95]],.202,white,kuRoadPaint)
  path([[39.98,215.78],[40.15,215.95],[39.09,215.95],[39.09,215.78]],.202,white,kuRoadPaint)
  path([[38.47,215.86],[39.12,215.51],[39.12,216.21]],.202,white,kuRoadPaint)
  for(const [index,[l,r,a,b,radius]] of hallBeds.entries()){
    const side=index>=4,high=side?.287:.586
    const corners=[[l+radius,a+radius],[r-radius,a+radius],[r-radius,b-radius],[l+radius,b-radius]]
    const ring:Point[]=[]
    for(const [i,[x,z]] of corners.entries()){
      for(let j=0;j<=5;j++){
        const angle=(i+2+j/5)*Math.PI/2
        ring.push([x+radius*Math.cos(angle),z+radius*Math.sin(angle)])
      }
    }
    pave(ring.map(([u,v])=>campusWorld(u,v)),high-.029,groundcover,0)
    for(const [i,[u,v]] of ring.entries()){
      const [x,z]=ring[(i+1)%ring.length],du=x-u,dv=z-v,len=Math.hypot(du,dv)
      const count=Math.ceil(len/.79)
      const at=(t:number)=>point(u+du*t,v+dv*t,high)
      for(let j=0;j<count;j++){
        const p=at(j/count),q=at((j+1)/count)
        const nx=(q[2]-p[2])*count/len,nz=(p[0]-q[0])*count/len
        p[1]=q[1]=(p[1]+q[1])*.5
        const wall=new Wall(batch,p,q,[nx,0,nz],high)
        wall.fixture(-.004,wall.width+.004,-high-.1,-.044,-.18,.011,joint)
        if(!side)for(const k of [0,1]){
          const y=-.09-.182*k
          wall.fixture(.004,wall.width-.004,y-.176,y,-.178,.028,masonry[(i+j+k)%4],21,8.64)
        }
        wall.fixture(.002,wall.width-.002,-.088,.012,-.227,.06,curb,20)
      }
    }
    const n=Math.ceil((side?b-a:r-l)/.69)
    for(let j=0;j<n;j++){
      const t=(j+.5)/n
      const u=side?(l+r)/2+.29*Math.sin(j):l+.49+(r-l-.98)*t
      const v=side?a+.58+(b-a-1.16)*t:b-.52-.17*Math.cos(j)
      cluster(batch,point(u,v,high+.18),.57,.38+.11*Math.cos(j),.55,leaves[(j+index)%4],387+j*15+index)
    }
  }
  // Close-clipped rounded corners, followed by a narrow upright and tiered shrubs.
  for(const [seed,[u,v,r,h]] of [
    [-40.15,202.61,1.29,2.35],[-36.94,202.68,.66,2.12],[-33.28,202.52,.96,1.13],
    [-30.54,202.64,.75,1.61],[-41.52,207.4,.79,1.45],[-41.5,212.66,.93,1.34],
    [33.88,201.47,1.35,2.1],[30.78,201.53,.94,1.22],[27.36,201.5,.98,1.16],
    [24.84,201.49,.74,1.85],[35.4,206.1,.9,2.2],[35.46,212.7,1.03,1.61],
  ].entries()){
    const y=v>205?.28:.55
    tube(batch,point(u,v,y),point(u,v,y+h*.8),.084,bark,.048)
    cluster(batch,point(u,v,y+h*.49),r,h*.54,r,leaves[seed%4],601+seed)
    for(let i=0;i<17;i++){
      const t=i/17,angle=2.4*i+seed,d=.66*r*Math.sin(Math.PI*(.21+t*.74))
      cluster(batch,point(u+d*Math.cos(angle),v+d*Math.sin(angle),y+h*(.23+.59*t)),
        r*.49,h*.225,r*.49,leaves[(i+seed)%3],857+seed*17+i)
    }
  }
}
