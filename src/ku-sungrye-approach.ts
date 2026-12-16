import { Color } from 'three'
import { anamSign } from './anam-signs'
import type { Geography } from './geo'
import { Wall } from './gwanak-facades'
import {
  sungryeApproachBench,sungryeApproachRails,sungryeBooth,sungryeKerb,sungryePoint,
} from './ku-sungrye-stop-layout'
import { kuRoadAsphalt,kuRoadPaint,kuSidewalkPavers } from './ku-street-materials'
import type { GeometryBatch,Vertex } from './meshes'
import { tube } from './traffic-fixtures'

type Ground=[number,number]
type Paint=(outline:Ground[],lift:number,pigment:Color,kind:number)=>void
const red=new Color('#965752')
const exposedAsphalt=new Color('#767374')
const grayAsphalt=new Color('#67666a')
const laneAsphalt=new Color('#51565b')
const white=new Color('#ddd8ca')
const curb=new Color('#9a9991')
const pavers=new Color('#a7a39a')
const servicePad=new Color('#929898')
const tactile=new Color('#baa14e')
const rail=new Color('#5e6464')
const shutter=new Color('#848783')
const shutterShade=new Color('#686e6a')
const siding=new Color('#545b5c')
const fascia=new Color('#434b4c')
const windowGlass=new Color('#4a6062')
const aluminum=new Color('#9c9d92')
const poster=new Color('#ab854e')
const paper=new Color('#cdc9bc')
const benchColor=new Color('#898982')

export function drawSungryeApproach(batch:GeometryBatch,geo:Geography,pave:Paint,count:number) {
  const patch=(points:Ground[],lift:number,pigment:Color,kind:number)=>
    pave(points.map(([s,d])=>sungryePoint(s,d)),lift,pigment,kind)
  const slab=(north:number,south:number,near:number,far:number,lift:number,pigment:Color,kind:number)=>
    patch([[north,near],[south,near],[south,far],[north,far]],lift,pigment,kind)

  patch([[-18.75,-16.61],[30.24,-16.56],[30.64,-5.12],[15.58,-4.60],[-18.75,-4.58]],
    .195,red,kuRoadAsphalt)
  patch([[23.68,-13.12],[24.89,-13.22],[25.52,-12.87],[24.83,-12.54],[23.79,-12.77]],
    .199,exposedAsphalt,kuRoadAsphalt)
  patch([[11.72,-10.68],[12.34,-10.62],[12.81,-10.33],[12.06,-10.21]],
    .199,exposedAsphalt,kuRoadAsphalt)
  slab(-18.88,-18.52,-16.53,-1.41,.208,white,kuRoadPaint)
  patch([[30.11,-15.68],[30.96,-15.70],[31.47,-10.24],[30.64,-10.07]],.197,grayAsphalt,kuRoadAsphalt)

  const label=(key:'sungryeSchoolZone'|'sungryeSlowZone',s:number,d:number)=>{
    const at=(u:number,v:number):Vertex=>{
      const [x,z]=sungryePoint(u,v)
      return [x,geo.meshHeight(x,z)+.211,z]
    }
    batch.quad(at(s+1.53,d-1.14),at(s+1.53,d+1.14),at(s-1.53,d+1.14),at(s-1.53,d-1.14),
      white,[0,1,0],15,anamSign(key,count),1,1)
  }
  for(const [s,d] of [[-9.84,-6.43],[-9.73,-11.01],[23.36,-6.58],[22.14,-10.70]]) {
    label('sungryeSchoolZone',s,d)
    label('sungryeSlowZone',s-3.68,d)
  }

  for(const [s,d] of [[39.16,-5.76],[39.86,-8.80],[40.34,-11.98]]) {
    const perimeter:Ground[]=[[s-1.78,d],[s,d-.81],[s+1.78,d],[s,d+.81]]
    for(const [i,[u,v]] of perimeter.entries()) {
      const [nu,nv]=perimeter[(i+1)%perimeter.length]
      patch([[u,v],[nu,nv],[s+(nu-s)*.77,d+(nv-d)*.72],[s+(u-s)*.77,d+(v-d)*.72]],
        .206,white,kuRoadPaint)
    }
  }

  const curbStations:Ground[]=[[15.06,sungryeKerb],[23.89,-2.53],[31.28,-3.71],[43.09,-4.22]]
  for(let i=1;i<curbStations.length;i++) {
    const [north,left]=curbStations[i-1],[south,right]=curbStations[i]
    patch([[north,-7.04],[south,-7.04],[south,right-.17],[north,left-.17]],
      .192,laneAsphalt,4)
    patch([[north,left-.17],[south,right-.17],[south,right],[north,left]],.218,curb,21)
    patch([[north,left],[south,right],[south,2.81],[north,2.81]],.196,pavers,kuSidewalkPavers)
  }
  slab(15.08,38.89,1.97,2.22,.209,tactile,9)
  const {north,south,front,back,roof}=sungryeBooth
  slab(north-.41,south+.61,front-.33,back+.13,.205,servicePad,kuSidewalkPavers)
  slab(22.16,22.47,-1.68,-1.46,.191,shutterShade,6)
  for(let d=-1.67;d< -1.46;d+=.026) slab(22.17,22.46,d,d+.008,.194,aluminum,6)

  const at=(s:number,d:number,y:number):Vertex=>{
    const [x,z]=sungryePoint(s,d)
    return [x,geo.meshHeight(x,z)+.188+y,z]
  }
  const boothBase=geo.meshHeight(...sungryePoint((north+south)*.5,front))+.191
  const end=(s:number,d:number):Vertex=>{
    const [x,z]=sungryePoint(s,d)
    return [x,boothBase,z]
  }
  const west=new Wall(batch,end(north,front),end(south,front),[-.97547,0,.22015],roof)
  const depth=back-front,w=west.width
  west.fixture(0,w,0,.078,-depth,0,siding)
  west.fixture(0,w,.079,roof-.025,-depth,-.033,siding,21)
  west.fixture(-.065,w+.094,roof-.065,roof,-depth-.056,.059,fascia,21)
  west.surface(.07,1.112,.22,roof-.136,fascia,.01,21)
  west.surface(.221,.948,1.25,1.83,windowGlass,.024,22,3.13)
  west.fixture(.202,.970,1.227,1.26,.024,.047,aluminum)
  west.fixture(.200,.970,1.812,1.847,.024,.047,aluminum)
  west.fixture(.194,.225,1.23,1.84,.023,.049,aluminum)
  west.fixture(.932,.964,1.23,1.84,.023,.049,aluminum)
  west.surface(.28,.81,1.36,1.71,poster,.052,6)
  west.surface(.225,.67,.81,.975,paper,.041,6)
  west.fixture(.966,.995,.98,1.112,.019,.066,aluminum)
  west.surface(1.16,w-.052,.11,roof-.12,shutter,.014,21)
  for(let y=.24;y<roof-.12;y+=.062) west.surface(1.18,w-.075,y,y+.013,shutterShade,.025,6)
  west.surface(1.32,w-.18,.22,.40,shutterShade,.03,6)
  for(let y=.23;y<.40;y+=.03) west.surface(1.36,w-.219,y,y+.008,aluminum,.033,6)

  for(const {north,south,depth} of sungryeApproachRails) {
    const top=.97
    tube(batch,at(north,depth,top),at(south,depth,top),.031,rail)
    tube(batch,at(north,depth,.181),at(south,depth,.181),.023,rail)
    for(let s=north;s<south;s+=.30)
      tube(batch,at(s,depth,0),at(s,depth,top),.016,rail)
    tube(batch,at(south,depth,.015),at(south,depth,top+.014),.041,rail)
  }
  const bench=sungryeApproachBench
  const seat=new Wall(batch,at(bench.north,bench.front,0),at(bench.south,bench.front,0),[-.97547,0,.22015],.47)
  seat.fixture(0,seat.width,.379,.447,bench.front-bench.back,0,benchColor,21)
  for(const u of [.105,seat.width-.252]) seat.fixture(u,u+.15,.012,.389,bench.front-bench.back+.065,-.067,curb,21)
}
