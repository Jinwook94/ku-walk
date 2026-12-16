import {Color} from 'three'
import type {Geography} from './geo'
import type {GeometryBatch,Vertex} from './meshes'
import {Wall} from './gwanak-facades'
import {westHallPoint as p} from './ku-liberal-arts-layout'
import {poemCenter,poemRadius,gardenRandom} from './ku-forest-layout'
import {cluster} from './ku-forest'
import {tube} from './traffic-fixtures'

type Point=[number,number]
type Pave=(polygon:Point[],lift:number,tint:Color,kind:number)=>void
const granite=new Color('#dfded4'),rim=new Color('#bab7ac'),base=new Color('#47474a')
const turf=new Color('#79874b'),asphalt=new Color('#9b978d')
const foliage=['#48612a','#62813c','#345926','#849448'].map(x=>new Color(x))
const petals=['#cb4873','#e794aa','#ad2e53'].map(x=>new Color(x))

export function drawWestGarden(batch:GeometryBatch,geo:Geography,pave:Pave){
  const random=gardenRandom(420)
  const [x,z]=poemCenter,y=geo.meshHeight(x,z)
  const at=(h:number):Vertex=>[x,y+h,z]
  for(const [bottom,top,r] of [[-.68,.44,poemRadius],[.44,.57,2.24],[.57,.71,2.09]]){
    tube(batch,at(bottom),at(top),r,base,r,40)
    const point=(i:number):Vertex=>[x+Math.cos(i*Math.PI/20)*r,y+top,z+Math.sin(i*Math.PI/20)*r]
    for(let i=0;i<40;i++)batch.tri(at(top),point(i+1),point(i),top>.6?base:rim,[0,1,0],20)
  }
  const slab=new Wall(batch,[x-2,y,z],[x+2,y,z],[0,0,1],3)
  slab.fixture(.06,3.94,.71,.95,-.45,.45,base,20)
  for(const [a,b,h] of [[.17,1.13,2.68],[1.15,1.81,2.92],[1.83,3.83,2.51]]){
    slab.fixture(a,b,.95,h,-.27,.27,granite,20)
  }
  function shrub([a,b]:Point,size:number,bloom=false){
    const h=geo.meshHeight(a,b)+.32
    cluster(batch,[a,h,b],size,size*.72,size,foliage[Math.floor(random()*4)],Math.floor(random()*99999))
    if(bloom)for(let i=0;i<6;i++){
      const az=random()*6.28,r=size*random()*.77
      cluster(batch,[a+r*Math.cos(az),h+.62*Math.sqrt(size*size-r*r),b+r*Math.sin(az)],.087,.063,.089,petals[i%3],i+17,6,0)
    }
  }
  for(let i=0;i<56;i++){
    const a=i*Math.PI/28,r=2.98+random()*.47
    if(Math.cos(a)>.65)continue
    shrub([x+r*Math.sin(a),z+r*Math.cos(a)],.46+random()*.3,true)
  }
  function panel(u:number,v:number,w:number,d:number,lift:number,c:Color,kind:number){
    pave([p(u,v),p(w,v),p(w,d),p(u,d)],lift,c,kind)
  }
  function lawn(u:number,v:number,w:number,d:number){
    panel(u,v,w,d,.119,rim,20)
    panel(u+.16,v+.16,w-.16,d-.16,.132,turf,0)
  }
  // Keep a paved strip along the courtyard windows and across both entrances.
  for(const [a,b] of [[15,26.7],[40.7,49.6]]){
    panel(a,-39,b,-15,.066,asphalt,47)
    lawn(a+1.65,-32,b-1.86,-17)
    for(let i=0;i<8;i++)shrub(p(a+2.25,-31+i*.72),.42)
  }
  panel(15,-43,42,-34.1,.074,asphalt,47)
  panel(17.95,-55.6,20.7,-41,.082,asphalt,47)
  panel(-.5,.01,66,5.45,.07,rim,20)
  for(const [a,b] of [[1,10],[18,28],[36,49]]){
    lawn(a,5.5,b,8.65)
    for(let u=a+.41;u<b-.32;u+=.68)shrub(p(u,6.45+random()*.28),.58,u<10)
  }
}
