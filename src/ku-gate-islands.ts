import { Color } from 'three'
import type { GeometryBatch, Vertex, Normal } from './meshes'
import type { Geography } from './geo'
import { campusWorld } from './ku-campus-layout'
import { gateIslands } from './ku-gate-forecourt'
import { kuGatePaint, kuRiverbedMaterial } from './ku-street-materials'
import { drawClippedCrown } from './ku-library-walk'

type Point=readonly [number,number]
type Pave=(outline:[number,number][],lift:number,color:Color,kind:number)=>void
const yellow=new Color('#e5ad3a'), stone=new Color('#bab7af'), side=new Color('#625f58')
const straw=new Color('#ad966f'), joint=new Color('#6c6960')
const soilBands=Array.from({length:14},(_,i)=>straw.clone().multiplyScalar(.26+.74/(1+Math.exp((i-3.6)*1.18))))
const hedgeTints=[
  ['#68712e','#5c6829','#697529','#606a2e'],
  ['#6b623a','#6a6635','#625d34','#645d35'],
].map(row=>row.map(t=>new Color(t)))
const world=([u,v]:Point)=>campusWorld(u,v)
const lerp=([a,b]:Point,[c,d]:Point,t:number):Point=>[a+(c-a)*t,b+(d-b)*t]

export function drawGateIslands(batch:GeometryBatch,geo:Geography,pave:Pave) {
  const vertex=(p:Point,h:number):Vertex=>{
    const [x,z]=world(p)
    return [x,geo.meshHeight(x,z)+h,z]
  }
  const stripe=(a:Point,b:Point,width=.14)=>{
    const u=b[0]-a[0],v=b[1]-a[1],k=.5*width/Math.hypot(u,v)
    const edge=([x,y]:Point,s:number)=>campusWorld(x-s*k*v,y+s*k*u)
    pave([edge(a,1),edge(b,1),edge(b,-1),edge(a,-1)],.208,yellow,kuGatePaint)
  }
  const run=(points:Point[])=>points.slice(1).forEach((p,i)=>stripe(points[i],p))
  run([[-17.05,-15.07],[-17.47,-15.59],[-23.91,-22.67],[-24.91,-23.52],[-11.04,-23.05],[-13.32,-20.42]])
  run([[16.01,-12.14],[15.89,-14.26],[15.53,-15.09],[9.11,-22.56],[7.22,-24.35],
    [25.96,-23.71],[25.96,-22.7]])
  for(const s of [-1,1]){
    for(let i=0;i<(s<0 ? 10 : 13);i++){
      const u=s*((s<0 ? 12.18 : 8.88)+i*1.27)
      const v=(s<0 ? -22.67 : -24.59)+u*.034
      stripe([u,v],[u+.38*s,v+(s<0 ? .72 : 1.07)],.145)
    }
  }

  for(const [index,ring] of gateIslands.entries()){
    const center:Point=index ? [16.49,-20.13] : [-17.16,-19.52]
    for(const [i,a] of ring.entries()){
      const b=ring[(i+1)%ring.length], du=b[0]-a[0], dv=b[1]-a[1]
      const length=Math.hypot(du,dv), n=Math.ceil(length/1.07)
      const sign=index ? -1 : 1
      const [x,z]=world(a), [px,pz]=campusWorld(a[0]+sign*dv/length,a[1]-sign*du/length)
      const normal:Normal=[px-x,0,pz-z]
      // Contact shade is darkest below the trimmed crown and tapers toward the granite.
      const soil=(point:Point,t:number)=>world(lerp(point,center,t))
      for(const [k,tint] of soilBands.entries()){
        const t=k/soilBands.length,next=(k+1)/soilBands.length
        pave([soil(a,t),soil(b,t),soil(b,next),soil(a,next)],.319,tint,kuRiverbedMaterial)
      }
      const inner=([u,v]:Point)=>campusWorld(u-sign*dv*.158/length,v+sign*du*.158/length)
      for(let j=0;j<n;j++){
        const p=lerp(a,b,j/n), q=lerp(a,b,(j+1)/n-.012/length), r=lerp(a,b,(j+1)/n)
        pave([world(p),world(q),inner(q),inner(p)],.346,stone,6)
        pave([world(q),world(r),inner(r),inner(q)],.34,joint,6)
        batch.quad(vertex(p,.165),vertex(q,.165),vertex(q,.346),vertex(p,.346),side,normal,6)
        batch.quad(vertex(q,.165),vertex(r,.165),vertex(r,.34),vertex(q,.34),joint,normal,6)
      }
    }
    // Pruned shrubs leave an exposed apron of dry grass along the curb.
    const tip:Point=index ? [16.26,-16.98] : [-17.13,-17.55]
    const left:Point=index ? [12.94,-21.02] : [-20.08,-20.56]
    const right:Point=index ? [20.72,-20.71] : [-14.82,-20.35]
    let seed=index*53
    for(let row=0;row<=5;row++){
      const a=lerp(tip,left,row/5),b=lerp(tip,right,row/5)
      const count=Math.ceil(Math.hypot(a[0]-b[0],a[1]-b[1])/.80)
      for(let j=0;j<=count;j++){
        const p=lerp(a,b,j/(count||1))
        const h=.325+.026*Math.sin(seed*3.8)
        drawClippedCrown(batch,vertex(p,.60),.88+.035*Math.cos(seed),h,seed++,false,hedgeTints[index],1.23)
      }
    }
  }
}
