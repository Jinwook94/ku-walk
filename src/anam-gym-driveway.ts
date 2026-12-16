import { Color } from 'three'
import { anamSign } from './anam-signs'
import { gymTrunks, hwajeongDrivewayPoint as at, hwajeongDrivewayX as fx, hwajeongDrivewayZ as fz,
  hwajeongParkingPortal, hwajeongParkingRun as run } from './anam-gym-layout'
import { kuRoadAsphalt } from './ku-street-materials'
import { Wall } from './gwanak-facades'
import type { Geography } from './geo'
import type { GeometryBatch, Normal, Vertex } from './meshes'

type Point = [number,number]
type Surface = (outline:Point[],lift:number,tint:Color,kind:number)=>void
type Box = (x:number,y:number,z:number,w:number,h:number,d:number,tint:Color)=>void
const pavement=new Color('#4b4b50')
const curb=new Color('#b8b2a2')
const cream=new Color('#bbb5a6')
const wallTone=new Color('#aaa491')
const joints=new Color('#777063')
const soil=new Color('#ac9972')
const leaf=new Color('#426338')
const bough=new Color('#574b37')
const fadedWhite=new Color('#dad6bc')
const yellow=new Color('#d3ae53')
const dark=new Color('#282c2a')
const opening=new Color('#161919')

function crown(batch:GeometryBatch,anchor:Vertex,sx:number,sy:number,sz:number,tone:Color) {
  const count=8
  const [x,y,z]=anchor
  const point=(i:number,j:number):Vertex=>{
    const a=i/count*Math.PI*2,b=j*Math.PI/4
    const irregular=1+.10*Math.sin(i*7.6+j*5.9)
    return [x+sx*Math.cos(a)*Math.sin(b)*irregular,y+sy*Math.cos(b),z+sz*Math.sin(a)*Math.sin(b)*irregular]
  }
  for(let j=0;j<4;j++) for(let i=0;i<count;i++) {
    const a=(i+.5)*Math.PI*2/count,b=(j+.5)*Math.PI/4
    const n:Normal=[Math.cos(a)*Math.sin(b),Math.cos(b),Math.sin(a)*Math.sin(b)]
    batch.quad(point(i,j),point(i+1,j),point(i+1,j+1),point(i,j+1),tone,n,6)
  }
}

export function hwajeongDriveway(batch:GeometryBatch,geo:Geography,surface:Surface,box:Box,signOffset:number) {
  const terrain=(x:number,z:number)=>geo.meshHeight(x,z)
  const nx=-fz,nz=fx
  const lift=(u:number,d:number,y:number):Vertex=>{const p=at(u,d);return [p[0],terrain(...p)+y,p[1]]}
  const ribbon=(a:number,b:number,from:number,to:number,height:number,tint:Color,kind:number)=>
    surface([at(a,from),at(b,from),at(b,to),at(a,to)],height,tint,kind)
  ribbon(-2.47,2.52,0,run+.08,.187,pavement,kuRoadAsphalt)
  ribbon(-4.45,-2.55,.01,run+.13,.179,soil,8)
  ribbon(2.59,3.81,0,run,.174,leaf,0)
  for(const u of [-2.57,2.59]) {
    ribbon(u-.16,u+.11,0,run,.237,curb,8)
    ribbon(u*.882-.045,u*.882+.045,0,run-1.1,.213,fadedWhite,5)
  }
  for(let i=0;i<8;i++){
    const u=-2.24+i*.56
    ribbon(u,u+.33,run-3.2,run-2.91,.216,fadedWhite,5)
  }
  for(const u of [-2.41,2.41]){
    ribbon(u-.07,u+.07,1,run,.219,joints,6)
    for(let d=3;d<run;d+=2)ribbon(u-.07,u+.07,d,d+.1,.229,dark,6)
  }

  for(let from=0;from<run-.53;from+=3.25) {
    const to=Math.min(run-.42,from+3.25)
    const height=3.10+from*.011
    const inner=3.85,outer=4.00
    batch.quad(lift(inner,from,.09),lift(inner,to,.09),lift(inner,to,height),lift(inner,from,height),
      wallTone,[-nx,0,-nz],21,2.9,to-from,height)
    batch.quad(lift(inner-.013,from,.095),lift(inner-.013,to,.095),lift(inner-.013,to,.86),lift(inner-.013,from,.86),
      joints,[-nx,0,-nz],21,2.9,to-from,.86)
    batch.quad(lift(inner,from,height),lift(inner,to,height),lift(outer,to,height),lift(outer,from,height),cream,[0,1,0],21)
    // Recessed upper tier behind the roadside planter.
    batch.quad(lift(outer,from,height),lift(outer,to,height),lift(outer,to,height+1.85),lift(outer,from,height+1.85),
      curb,[-nx,0,-nz],21)
    batch.quad(lift(inner-.02,from,.18),lift(inner-.02,from+.03,.18),lift(inner-.02,from+.03,height),lift(inner-.02,from,height),
      joints,[-nx,0,-nz],6)
  }
  for(let d=3;d<run-1;d+=1.1)crown(batch,lift(3.21,d,.44),.49,.32,.65,leaf)
  for(const [i,[u,d]] of gymTrunks.entries()) {
    const [x,z]=at(u,d)
    const y=terrain(x,z)
    if(u>0){
      box(x,y,z,.16,3.68,.16,bough)
      crown(batch,[x,y+3.9,z],1.15,1.76,1.14,leaf)
      continue
    }
    const scale=1-(i%3)*.089
    box(x,y,z,.146,scale*2.58,.15,bough)
    for(const [side,yOffset,r] of [[.22,.8,.66],[-.15,1.36,.73],[.22,1.94,.55],[-.09,2.57,.44]]) {
      crown(batch,[x+side*scale,y+yOffset*scale,z-side*.59],r*scale,.32*scale,r*.83*scale,leaf)
    }
  }

  const base=terrain(...hwajeongParkingPortal)+.17
  const vertex=(u:number,d:number,y:number):Vertex=>{const [x,z]=at(u,run+d);return [x,base+y,z]}
  const face=new Wall(batch,vertex(-3.31,0,0),vertex(3.30,0,0),[-fx,0,-fz],3.73)
  // The portal is visible from above and from the back of the forecourt.
  // Close the outer shell while keeping the lower parking entrance clear.
  face.deck(0,face.width,3.7,-6.63,0,cream,21)
  for(const u of [0,face.width]){
    const flank=face.segment([u,u?-6.63:0],[u,u?0:-6.63])
    flank.surface(0,6.63,-1,3.7,cream,0,21)
    for(let i=1;i<7;i++)flank.surface(i,i+.021,0,3.7,joints,.023,6)
  }
  const rear=face.segment([0,-6.64],[face.width,-6.64])
  rear.surface(0,face.width,-1,3.7,cream,0,21)
  rear.panel(0,face.width,3.52,3.74,curb,.08)
  const wine=new Color('#73303c')
  for(const u of [0,face.width-.85]){
    face.panel(u,u+.85,-.32,3.7,cream,.24,21)
    face.panel(u,u+.85,-.28,.98,wine,.26)
  }
  face.panel(.81,face.width-.83,2.47,3.70,cream,.25,21)
  const mid=face.width/2
  face.signFace(anamSign('hwajeongParking',signOffset),1.98,.72,mid,2.9,.271)
  face.signFace(anamSign('gymOut',signOffset),1.75,.72,mid-1.865,2.9,.271)
  face.signFace(anamSign('gymIn',signOffset),1.75,.72,mid+1.865,2.9,.271)
  for(const u of [1.45,5.16])face.panel(u,u+.025,2.23,2.5,dark,.29)
  face.panel(.9,5.71,2.19,2.27,dark,.31)
  for(let i=0;i<8;i++)face.surface(.9+i*.6,1.2+i*.6,2.19,2.27,yellow,.32,6)
  // A short visible bay only. Stop at the existing rear collision plane.
  face.surface(.79,5.82,-.45,2.5,opening,-6.33,6)
  face.deck(.8,5.81,.058,-6.34,.06,dark,6)
  face.deck(.8,5.81,2.48,-6.34,.06,dark,6,[0,-1,0])
  for(const u of [.84,5.77]){
    const side=face.segment([u,u<mid?-6.34:0],[u,u<mid?0:-6.34])
    side.surface(0,6.34,-.5,2.5,dark,0,6)
    side.panel(3,3.25,0,2.48,wallTone,.15,21)
    side.panel(3,3.25,0,1,wine,.16)
  }
  for(const d of [-1,-3,-5])for(const u of [1.65,3.95]){
    face.deck(u,u+1,2.43,d,d+.1,fadedWhite,13,[0,-1,0])
  }
}
