import { namhyeonStopCenter, namhyeonStopPoint, stopLength, stopDepth } from './namhyeon-street-layout'
import { Color } from 'three'
import type { Geography } from './geo'
import { Wall } from './gwanak-facades'
import type { GeometryBatch, Normal, Vertex } from './meshes'

type Ground=[number,number]
type Pave=(outline:Ground[],lift:number,pigment:Color,kind:number)=>void
const asphalt=new Color('#5e6063')
const pavers=new Color('#92958f')
const stone=new Color('#bbb5a6')
const tactile=new Color('#c2a04e')
const soil=new Color('#51543d')
const hedge=new Color('#586b43')
const coal=new Color('#363c3a')
const frameTrim=new Color('#584e45')
const glass=new Color('#749598')

// The first two ordinates follow the mapped outer yellow line. The third is the
// distance to the shop apron. Breaks preserve the mouths of the local streets.
const kerbs=[
  [1029.9,92.20,5.30],[1050,88.52,5.93],[1065,85.78,8.44],[1078,83.49,9.79],
  [1093,81.08,9.73],[1108,78.68,9.52],[1114.7,77.61,8.34],[1123.77,76.70,8.93],
  [1130,76.36,9.53],[1143,74.75,9.36],[1162,72.37,9.32],[1170.13,71.52,8.93],
  [1176.46,70.86,9.59],[1190,69.54,10.62],[1205,68.16,9.73],[1218,67.21,9.24],
  [1233,66.13,9.33],[1244,65.72,8.67],[1249.0,64.88,5.21],
  [1266.53,66.36,6.41],[1274.40,66.10,3.10],[1306.31,65.01,3.59],
  [1315.90,65.11,7.27],[1316.80,64.71,8.08],[1344.1,64.18,9.41],
  [1368.53,63.70,11.45],[1389.51,66.49,12.15],
] as const

const plantRuns:readonly (readonly [number,number])[]=[
  [1044,1052],[1062,1071],[1082,1088],[1102,1110],[1126,1135],
  [1141,1146],[1152,1158],[1162,1167],[1180,1192],[1201,1207],
  [1349,1356],[1357.3,1365.5],[1373,1380],[1380.8,1385],
]

export function namhyeonSouthStreet(
  geo:Geography,tile:(x:number,z:number)=>GeometryBatch,
  pave:(batch:GeometryBatch,outline:Ground[],lift:number,pigment:Color,kind:number)=>void,
) {
  for(let i=1;i<kerbs.length;i++){
    const [ax,az,aw]=kerbs[i-1],[bx,bz,bw]=kerbs[i]
    const batch=tile(ax,az)
    const edge=(t:number,d:number):Ground=>[ax+(bx-ax)*t,az+(bz-az)*t+d]
    const surf:Pave=(outline,h,pigment,kind)=>pave(batch,outline,h,pigment,kind)
    const quad=(from:number,to:number,near:number,far:number,lift:number,pigment:Color,kind:number)=>
      surf([edge(from,near),edge(to,near),edge(to,far),edge(from,far)],lift,pigment,kind)
    const alley=(ax===1114.7&&bx===1123.77)||(ax===1170.13&&bx===1176.46)||
      (ax===1249&&bx===1266.53)||(ax===1306.31&&bx===1315.90)
    quad(0,1,-2.85,.01,.177,asphalt,4)
    surf([edge(0,0),edge(1,0),edge(1,bw),edge(0,aw)],alley?.191:.227,alley?asphalt:pavers,alley?4:36)
    if(alley) continue
    quad(0,1,.012,.23,.268,stone,20)
    const tactileAt=ax>=1274.4&&ax<1306.31?1.21:ax>1205?2.42:2.86
    quad(0,1,tactileAt,tactileAt+.255,.246,tactile,9)
    const length=Math.hypot(bx-ax,bz-az)
    const normal:Normal=[(bz-az)/length,0,(ax-bx)/length]
    const point=(t:number,d:number,y:number):Vertex=>{
      const [x,z]=edge(t,d)
      return [x,geo.meshHeight(x,z)+y,z]
    }
    batch.quad(point(0,.012,.176),point(1,.012,.176),point(1,.012,.268),point(0,.012,.268),stone,normal,20)
    for(const [low,high] of plantRuns) {
      const start=Math.max(ax,low),end=Math.min(bx,high)
      if(end<=start) continue
      quad((start-ax)/(bx-ax),(end-ax)/(bx-ax),.35,1.71,.281,soil,20)
      for(let x=start+.24;x<end-.19;x+=.43){
        const t=(x-ax)/(bx-ax),delta=Math.min(1,t+.085)
        const barrier=new Wall(batch,point(t,1.02,.278),point(delta,1.02,.278),normal,.67)
        barrier.round(.02,0,.045,.39+.085*Math.sin(x*1.4),.38,.35,hedge,hedge,29)
        barrier.leaves(.01,.12,.13,.36,.30)
      }
    }
  }
}

export function namhyeonStop(batch:GeometryBatch,glazing:GeometryBatch,geo:Geography,signOffset:number) {
  const y=geo.meshHeight(...namhyeonStopCenter)+.249
  const at=(u:number,d:number):Vertex=>{
    const [x,z]=namhyeonStopPoint(u,d)
    return [x,y,z]
  }
  const wall=new Wall(batch,at(0,0),at(stopLength,0),[-.0774,0,-.997],2.55)
  const w=stopLength,d=stopDepth
  for(const u of [.049,w-.051])for(const z of [.06,d-.06]) {
    wall.fixture(u-.051,u+.052,-.10,2.45,z-.044,z+.044,coal)
  }
  wall.fixture(-.10,w+.105,2.39,2.521,-.094,d+.116,coal,20)
  wall.fixture(.08,w-.09,.20,2.35,.013,.087,coal)
  for(let y=.30;y<2.33;y+=.117) wall.panel(.13,w-.14,y,y+.02,frameTrim,.093)
  for(const u of [0,w]) {
    const glassEnd=wall.segment([u,.082],[u,d-.079])
    glassEnd.translucentPane(glazing,.012,glassEnd.width-.016,.24,2.36,glass,.026,.19)
    glassEnd.fixture(.025,glassEnd.width-.025,.173,.22,.016,.043,coal)
  }
  wall.fixture(.42,3.01,.408,.482,.126,.54,stone)
  for(const u of [.66,2.64])wall.fixture(u-.042,u+.042,0,.41,.244,.45,coal)
  wall.fixture(.18,w-.20,1.11,2.15,.089,.151,coal)
  wall.naksSign('namhyeonBusName',signOffset,w*.50,1.88,.179)
  wall.naksSign('namhyeonBusNumber',signOffset,w*.50,1.40,.179)
}
