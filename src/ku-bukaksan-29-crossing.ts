import { Color, ShapeUtils, Vector2 } from 'three'
import { anamSign } from './anam-signs'
import type { Geography } from './geo'
import { Wall } from './gwanak-facades'
import { bukaksan29JunctionPoint, bukaksan29JunctionPosts } from './ku-bukaksan-29-crossing-layout'
import { kuRoadAsphalt, kuRoadPaint, kuSidewalkPavers } from './ku-street-materials'
import type { GeometryBatch, Vertex } from './meshes'
import { tube } from './traffic-fixtures'

type Ground=[number,number]
type Pave=(outline:Ground[],lift:number,tint:Color,kind:number)=>void
const bitumen=new Color('#8c5553')
const brickPavers=new Color('#658070')
const kerb=new Color('#a5a195')
const warmYellow=new Color('#c7a545')
const paint=new Color('#e8e4d6')
const drain=new Color('#55534b')
const iron=new Color('#676459')
const concrete=new Color('#908f84')
const whiteMetal=new Color('#a39f94')
const mirrorBack=new Color('#a27764')
const mirrorGlass=new Color('#989e92')
const busGreen=new Color('#4c7f66')

export function drawBukaksan29Junction(batch:GeometryBatch,geo:Geography,storefrontCount:number,pave:Pave) {
  const point=bukaksan29JunctionPoint
  const shape=(a:number,b:number,c:number,d:number):Ground[]=>[[a,c],[b,c],[b,d],[a,d]]
  const ground=(outline:Ground[],lift:number,tint:Color,kind:number)=>
    pave(outline.map(([e,n])=>point(e,n)),lift,tint,kind)
  const line=(a:Ground,b:Ground,width:number,tint=paint,lift=.221)=>{
    const [dx,dz]=[b[0]-a[0],b[1]-a[1]]
    const length=Math.hypot(dx,dz)
    const nx=-dz*width*.5/length,nz=dx*width*.5/length
    ground([[a[0]+nx,a[1]+nz],[b[0]+nx,b[1]+nz],[b[0]-nx,b[1]-nz],[a[0]-nx,a[1]-nz]],lift,tint,kuRoadPaint)
  }

  const asphaltOutline:Ground[]=[
    [-3.62,-8.60],[2.38,-8.60],[2.72,-5.04],[3.22,-3.80],[4.40,-2.93],[6.0,-2.81],[11.0,-2.88],
    [11.0,2.94],[5.95,2.91],[4.34,3.06],[3.36,3.68],[2.98,4.83],[2.94,22.75],
    [-2.84,22.75],[-2.86,5.08],[-3.22,3.97],[-4.09,3.27],[-5.46,2.91],[-13.0,2.97],
    [-13.0,-2.86],[-5.12,-2.86],[-3.94,-3.35],[-3.62,-4.39],
  ]
  for(const face of ShapeUtils.triangulateShape(asphaltOutline.map(([x,z])=>new Vector2(x,z)),[])) {
    ground(face.map(i=>asphaltOutline[i]),.192,bitumen,kuRoadAsphalt)
  }

  for(const [sx,sz] of [[1,1],[-1,1],[1,-1],[-1,-1]]) {
    const corner=(u:number,v:number):Ground=>[u*sx+(sz<0?-.18:0),v*sz]
    const patch=([a,b,c,d]:[number,number,number,number],lift:number,tint:Color,kind:number)=>
      ground(shape(a,b,c,d).map(([u,v])=>corner(u,v)),lift,tint,kind)
    const curb:Ground[]=[[2.96,7.0],[2.96,5.08],[3.16,4.36],[3.69,3.70],[4.40,3.22],[5.39,3.02],[7.12,3.02]]
    const inner=curb.slice(1,-1)
    const outer:Ground[]=[[3.25,7.00],[3.25,5.08],[3.43,4.49],[3.89,3.91],[4.56,3.49],[5.39,3.32],[7.12,3.32]]
    const farEdge:Ground[]=[[4.25,7.0],[4.25,5.08],[4.41,4.88],[4.72,4.71],[5.02,4.49],[5.39,4.35],[7.12,4.35]]
    ground([...outer,...farEdge.slice().reverse()].map(([u,v])=>corner(u,v)),.207,brickPavers,kuSidewalkPavers)
    for(let i=0;i<curb.length-1;i++) {
      ground([curb[i],curb[i+1],outer[i+1],outer[i]].map(([u,v])=>corner(u,v)),.224,kerb,21)
    }
    for(let i=0;i<inner.length-1;i++) {
      const [a,b]=inner[i], [c,d]=inner[i+1]
      line(corner(a-.15,b-.17),corner(c-.15,d-.17),.12,warmYellow,.234)
    }
    patch([3.36,3.93,5.09,6.51],.217,warmYellow,45)
  }

  // The near approach has a stop line, shark teeth and a no-entry legend on the grey surface.
  ground(shape(-3.04,2.13,-11.00,-10.64),.203,paint,kuRoadPaint)
  for(const e of [-2.13,-.88,.37,1.62]) {
    ground([[e-.34,-9.49],[e+.34,-9.49],[e,-8.88]],.210,paint,kuRoadPaint)
  }
  ground(shape(-.93,-.62,-2.27,2.24),.230,paint,kuRoadPaint)
  ground(shape(-2.05,.66,-.24,.19),.231,paint,kuRoadPaint)
  const textIndex=anamSign('bukaksan29NoEntry',storefrontCount)
  const textVertex=(x:number,y:number):Vertex=>{
    // This word reads from the junction looking south, as photographed.
    const [px,pz]=point(1.97-x*5.08,-12.28-y*3.93)
    return [px,geo.meshHeight(px,pz)+.213,pz]
  }
  for(let i=0;i<8;i++) {
    const a=i/8,b=(i+1)/8
    batch.tri(textVertex(a,0),textVertex(b,0),textVertex(b,1),paint,[0,1,0],15,textIndex,[[a,0],[b,0],[b,1]])
    batch.tri(textVertex(a,0),textVertex(b,1),textVertex(a,1),paint,[0,1,0],15,textIndex,[[a,0],[b,1],[a,1]])
  }
  line([-1.19,-18.27],[-.09,-19.66],.16)
  line([-.09,-18.27],[-1.19,-19.66],.16)
  ground(shape(-.73,-.53,-18.04,-16.79),.207,paint,kuRoadPaint)
  ground(shape(-.79,-.48,-22.23,-20.05),.206,paint,kuRoadPaint)
  ground([[-1.11,-22.23],[-.17,-22.23],[-.63,-24.55]],.206,paint,kuRoadPaint)

  const at=(e:number,n:number,lift:number):Vertex=>{
    const [x,z]=point(e,n)
    return [x,geo.meshHeight(x,z)+lift,z]
  }
  for(const [e,n] of [[-.82,-6.96],[1.08,1.42],[4.1,-.34],[-4.63,-2.41]]) {
    const c=at(e,n,.251)
    for(let i=0;i<18;i++) {
      const a=i*Math.PI/9,b=(i+1)*Math.PI/9
      const p=at(e+.295*Math.cos(a),n+.295*Math.sin(a),.251)
      const q=at(e+.295*Math.cos(b),n+.295*Math.sin(b),.251)
      batch.tri(c,p,q,drain,[0,1,0],21)
    }
    for(let i=-4;i<=4;i++) ground(shape(e-.21,e+.21,n+i*.049,n+i*.049+.011),.257,iron,6)
  }

  const post=(p:readonly [number,number],height:number,radius:number,tint:Color)=>
    tube(batch,at(...p,.07),at(...p,height),radius,tint,radius*.84,12)
  const {mirror,bus,streetSign}=bukaksan29JunctionPosts
  post(mirror,4.16,.086,concrete)
  const mirrorFace=new Wall(batch,at(mirror[0]+.29,mirror[1]-.26,0),at(mirror[0]+.29,mirror[1]+.27,0),[.961,0,-.278],4.2)
  mirrorFace.disc(.26,2.44,.059,.28,mirrorBack)
  mirrorFace.disc(.26,2.44,.068,.248,mirrorGlass)
  mirrorFace.glass(.08,.44,2.345,2.545,mirrorGlass,1,.075,.31)

  post(streetSign,4.94,.092,concrete)
  const street=new Wall(batch,at(streetSign[0]-.11,streetSign[1]-.18,0),at(streetSign[0]+1.30,streetSign[1]-.18,0),[.279,0,.961],5)
  street.fixture(0,1.40,3.69,4.04,-.036,.028,whiteMetal)
  street.signFace(anamSign('bukaksan29NamePlate',storefrontCount),1.38,.32,.70,3.871,.035)

  post(bus,3.54,.062,busGreen)
  const marker=new Wall(batch,at(bus[0]-.25,bus[1]-.05,0),at(bus[0]+.26,bus[1]-.05,0),[.279,0,.961],4)
  marker.fixture(.015,.494,2.03,3.52,-.043,.047,busGreen)
  marker.signFace(anamSign('bukaksan29Bus',storefrontCount),.444,1.42,.255,2.774,.054)
}
