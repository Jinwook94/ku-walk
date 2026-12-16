import { Color } from 'three'
import type { GeometryBatch, Vertex } from './meshes'
import { dakjangPoint, dakjangExit, dakjangHump, dakjangIsland, dakjangRoadLift, dakjangRoadFurniture, dakjangRoadStations } from './ku-dakjang-layout'
import { drawSpreadingPine } from './pruned-pines'
import { Wall } from './gwanak-facades'
import { tube } from './traffic-fixtures'
import { kuRoadAsphalt, kuRoadPaint, kuCampusBlockPavers } from './ku-street-materials'

type Ground = [number,number]
type Paint = (outline:Ground[],lift:number,color:Color,kind:number)=>void

const asphalt = new Color('#686b6d')
const line = new Color('#e0e0d7')
const pavers = new Color('#a7a8a4')
const curb = new Color('#b0afaa')
const yellow = new Color('#c3a344')
const bareSteel = new Color('#a1a29e')
const burgundy = new Color('#753e45')
const orange = new Color('#ad5034')
const dark=new Color('#393835')
const ochre = new Color('#d2a13c')

export function dakjangStreetPaving(paint:Paint) {
  function lane(p:Ground,q:Ground,width=.11,lift=.204,tint=line,kind=kuRoadPaint) {
    const du=q[0]-p[0],dd=q[1]-p[1],length=Math.hypot(du,dd),a=-dd/length*width*.5,b=du/length*width*.5
    paint([dakjangPoint(p[0]+a,p[1]+b),dakjangPoint(q[0]+a,q[1]+b),dakjangPoint(q[0]-a,q[1]-b),dakjangPoint(p[0]-a,p[1]-b)],lift,tint,kind)
  }
  // Join the last surveyed corner stones to the red crossing on the west.
  const p=dakjangPoint
  const approach:Ground[]=[[-272.6,269.84],[-269.3,270.5],[-265.7,271],p(-6.89,-18.19)]
  paint([...approach,p(-6.89,-6.34),[-262.12,280.2],[-271.93,279]],.182,asphalt,kuRoadAsphalt)
  for(let i=1;i<approach.length;i++) {
    const a=approach[i-1],b=approach[i]
    paint([[a[0],a[1]+.13],[b[0],b[1]+.13],[b[0],b[1]+.24],[a[0],a[1]+.24]],.204,line,kuRoadPaint)
  }
  for(let i=1;i<dakjangRoadStations.length;i++) {
    const a=dakjangRoadStations[i-1],b=dakjangRoadStations[i]
    paint([dakjangPoint(a.u,a.near),dakjangPoint(b.u,b.near),dakjangPoint(b.u,b.far),dakjangPoint(a.u,a.far)],.184,asphalt,kuRoadAsphalt)
    if(a.u>=-6.89 && b.u<=51.4) {
      const stripe=(j:number):Ground=>{
        const s=dakjangRoadStations[j],prev=dakjangRoadStations[j-1]??s,next=dakjangRoadStations[j+1]??s
        const scale=.17/Math.hypot(next.far-prev.far,next.u-prev.u)
        return [s.u-(next.far-prev.far)*scale,s.far+(next.u-prev.u)*scale]
      }
      lane(stripe(i-1),stripe(i))
      lane([a.u,a.far-.21],[b.u,b.far-.21],.25,.248,curb,21)
      paint([dakjangPoint(a.u,a.far-.28),dakjangPoint(b.u,b.far-.28),
        dakjangPoint(b.u,b.far-2.20),dakjangPoint(a.u,a.far-2.20)],.254,pavers,kuCampusBlockPavers)
    }
  }
  // Carry the paving across to the mapped end of the Democracy Plaza footway.
  paint([p(-6.89,-18.19),p(-6.2,-17.9),p(-5.5,-16.55),p(-4.7,-15.32),p(0,-14.42),
    p(3.06,-14.36),p(3.06,-19.95),p(-4,-19.95),[-262.55,267.5]],.248,pavers,kuCampusBlockPavers)
  paint(dakjangIsland.outline.map(([u,d])=>p(u,d)),.277,new Color('#80804c'),0)
  for(const [i,pt] of dakjangIsland.outline.entries())
    lane([...pt],[...dakjangIsland.outline[(i+1)%dakjangIsland.outline.length]],.09,.284,curb,21)
  for(const [a,b] of [[-2,1.2],[6.3,9.6],[14.9,18.1],[23.5,26.6],[32,34.7],[48.1,50.4]]) {
    lane([a,-8.92+(a+3)*.022],[b,-8.92+(b+3)*.022],.125)
  }
  // Stop marking and painted turn where the parking crossing meets the campus lane.
  const {left,right}=dakjangExit
  lane([left-1.55,-8.45],[right+1.13,-8.45],.205)
  lane([right-.34,-10.38],[right+1.01,-9.34],.14)
  lane([right+1.01,-10.38],[right-.34,-9.34],.14)
  for(const [a,b] of [
    [[left-2.05,-9.77],[left+1.07,-9.77]],
    [[left+1.07,-9.77],[left+2.25,-9.49]],
    [[left+2.25,-9.49],[left+3.11,-8.94]],
    [[left+3.11,-8.94],[left+2.43,-8.99]],
    [[left+3.11,-8.94],[left+2.84,-9.55]],
  ] as [Ground,Ground][]) lane(a,b,.12)
  for(const [a,b] of [[.25,38.18],[45.86,50.15]]) {
    lane([a,-2.63],[b,-2.61],.19,.247,curb,21)
  }
  for(const [a,b] of [[35.37,38.2],[45.72,48.6]]) {
    lane([a,-2.04],[b,-2.04],.29,.254,yellow,8)
  }
}

export function dakjangStreetFurniture(batch:GeometryBatch,terrain:(x:number,z:number)=>number) {
  drawPineIsland(batch,terrain)
  const point=(u:number,d:number,h:number):Vertex=>{
    const [x,z]=dakjangPoint(u,d)
    return [x,terrain(x,z)+h,z]
  }
  for(const {u,d} of dakjangRoadFurniture.plates) {
    const a=point(u,d,0),b=point(u+1,d,0)
    const [x,z]=dakjangPoint(0,-1),[x0,z0]=dakjangPoint(0,0)
    const wall=new Wall(batch,a,b,[x-x0,0,z-z0],2.2)
    tube(batch,point(u,d,.06),point(u,d,1.64),.034,bareSteel,.034,8)
    wall.fixture(-.39,.39,1.09,1.97,-.036,.037,burgundy)
    wall.fixture(-.35,.35,1.05,1.11,-.035,.036,burgundy)
    wall.fixture(-.35,.35,1.96,2.01,-.035,.036,burgundy)
    wall.fixture(-.09,.09,1.24,1.30,-.045,-.03,bareSteel)
  }
  for(const {u,d} of dakjangRoadFurniture.bollards) {
    tube(batch,point(u,d,.092),point(u,d,.145),.101,orange,.085,8)
    tube(batch,point(u,d,.143),point(u+.045,d,.89),.041,orange,.036,8)
    for(const y of [.31,.61,.76]) tube(batch,point(u+.024,d,y),point(u+.031,d,y+.066),.042,line,.040,8)
  }
  const {start,end,near,far,stripes}=dakjangHump
  const bands=18,step=(end-start)/bands,width=(near-far)/stripes
  for(let i=0;i<bands;i++) {
    const a=start+i*step,b=a+step
    const y=dakjangRoadLift(a)+.006,h=dakjangRoadLift(b)+.006
    for(let j=0;j<stripes;j++) {
      const l=far+width*j,r=l+width
      const p=point(a,l,y),q=point(b,l,h),s=point(a,r,y)
      const slope=(q[1]-p[1])/step,cross=(s[1]-p[1])/width
      const len=Math.hypot(1,slope,cross)
      batch.quad(p,s,point(b,r,h),q,j%2 ? line : ochre,
        [-(slope*(q[0]-p[0])/step+cross*(s[0]-p[0])/width)/len,1/len,
          -(slope*(q[2]-p[2])/step+cross*(s[2]-p[2])/width)/len],kuRoadPaint,0,width,step)
    }
    for(const d of [near,far]) {
      const [x,z]=dakjangPoint(a,d),[qx,qz]=dakjangPoint(a,d+(d===near?1:-1))
      batch.quad(point(a,d,.18),point(b,d,.18),point(b,d,h),point(a,d,y),asphalt,[qx-x,0,qz-z],kuRoadAsphalt)
    }
  }
}

// The planted island sits between the bicycle racks and the lamp at the bend.
// The two benches face the pedestrian approach to the SK colonnade.
function drawPineIsland(batch:GeometryBatch,terrain:(x:number,z:number)=>number) {
  const at=(u:number,d:number,h:number):Vertex=>{
    const [x,z]=dakjangPoint(u,d)
    return [x,terrain(x,z)+h,z]
  }
  const granite=new Color('#b9b5ab'),seat=new Color('#d2cec3'),iron=new Color('#584641')
  const [x,,z]=at(0,0,0),[a,,b]=at(0,1,0)
  const panel=(u:number,d:number,h:number)=>new Wall(batch,at(u,d,h),at(u+1,d,h),[a-x,0,b-z],1)
  const {pine,benches,benchEdge,halfLength}=dakjangIsland
  for(const center of benches) {
    const wall=panel(center,benchEdge,.254)
    wall.fixture(-halfLength,halfLength,.02,.39,-.21,.21,granite,21)
    wall.fixture(-halfLength-.025,halfLength+.025,.39,.47,-.234,.234,seat,21)
    for(const offset of [-.71,.71]) wall.fixture(offset-.13,offset+.13,-.12,.04,-.18,.18,curb,21)
  }
  drawSpreadingPine(batch,at(pine.u,pine.d,.30),3.83,3,'multi')
  const plaque=panel(pine.u-.45,pine.d+.79,.299)
  plaque.fixture(-.26,.26,0,.14,-.12,.12,granite,21)
  plaque.ramp(-.28,.28,-.14,.14,.34,.145,iron)
  plaque.ramp(-.244,.244,-.12,.12,.338,.17,new Color('#454444'))
  for(const [u,d] of [[-3.71,-14.19],[4.05,-13.38]]) {
    const center=at(u,d,.268)
    const ring=(i:number,r:number,h:number):Vertex=>{
      const [x,z]=dakjangPoint(u+Math.cos(i*Math.PI/12)*r,d+Math.sin(i*Math.PI/12)*r)
      return [x,center[1]+h,z]
    }
    for(let i=0;i<24;i++) {
      batch.tri(center,ring(i,.31,0),ring(i+1,.31,0),iron,[0,1,0],6)
      batch.quad(ring(i,.31,0),ring(i+1,.31,0),ring(i+1,.347,.003),ring(i,.347,.003),dark,[0,1,0],6)
    }
    const hatch=panel(u,d,.271)
    for(let i=-4;i<=4;i++) {
      const r=Math.sqrt(.277**2-(i*.058)**2)
      hatch.deck(-r,r,.002,i*.058-.007,i*.058+.007,dark,6)
    }
  }
  // Cast grates set into the gutter, just below the top of the kerb.
  for(const [u,d] of [[-5.45,-14.67],[5.1,-11.91]]) {
    const drain=panel(u,d,.198)
    drain.deck(-.35,.35,0,-.115,.115,dark,6)
    for(let i=-6;i<=6;i++) drain.deck(i*.052-.01,i*.052+.01,.004,-.11,.11,bareSteel,6)
  }
}
