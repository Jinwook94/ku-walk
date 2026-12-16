import { Color } from 'three'
import { Wall } from './gwanak-facades'
import { anamSign } from './anam-signs'
import type { Geography } from './geo'
import type { GeometryBatch, Normal, Vertex } from './meshes'
import { tube } from './traffic-fixtures'
import { kuRoadAsphalt, kuRoadPaint } from './ku-street-materials'
import { politicalParking, politicalParkingFloor, politicalParkingPoint, politicalParkingWallTop } from './ku-political-parking-layout'

const color=(s:string)=>new Color(s)
const asphalt=color('#858180')
const concrete=color('#a7a298')
const beige=color('#a3a091')
const stone=color('#b8b2a4')
const stain=color('#797366')
const earth=color('#7b785e')
const steel=color('#a4a19a')
const gold=color('#ddb347')
const yellow=color('#d7ae49')
const white=color('#d8d6ca')
const charcoal=color('#413d38')
const black=color('#202224')
const blue=color('#3a5e7c')
const red=color('#a93440')
const paper=color('#ebdfd0')
const indicator=color('#e3c578')
const ribColors=['#aca596','#beb6a4','#a39c8c','#b4ad9b','#999385'].map(color)
const leafColors=['#474b34','#5a5f3b','#6d6d43','#818055','#3b422b'].map(color)
const up:Normal=[0,1,0]
const down:Normal=[0,-1,0]

export function drawPoliticalParking(batch:GeometryBatch,geo:Geography,
                                     pave:(outline:[number,number][],lift:number,tint:Color,kind:number)=>void) {
  const {start,portal,inside,edge,curb,outer,clearance,lintel}=politicalParking
  const terrain=(x:number,z:number)=>geo.meshHeight(x,z)
  const height=(d:number)=>politicalParkingFloor(d,terrain)
  const point=(u:number,d:number,y:number):Vertex=>{
    const [x,z]=politicalParkingPoint(u,d)
    return [x,height(d)+y,z]
  }
  const rect=(l:number,r:number,a:number,b:number,y:number,tint:Color,kind:number,normal:Normal=up)=>
    batch.quad(point(l,a,y),point(r,a,y),point(r,b,y),point(l,b,y),tint,normal,kind,0,r-l,b-a)
  const vector=(u:number,d:number):Normal=>{
    const [x,z]=politicalParkingPoint(u,d),[ax,az]=politicalParkingPoint(0,0)
    return [x-ax,0,z-az]
  }
  const front=vector(0,-1),right=vector(1,0),left=vector(-1,0)
  const sideFace=(u:number,a:number,b:number,bottom:number,top:number,tint:Color,normal:Normal,kind=6,style=0)=>{
    const [from,to]=normal===left ? [b,a] : [a,b]
    batch.quad(point(u,from,bottom),point(u,to,bottom),point(u,to,top),point(u,from,top),
      tint,normal,kind,style,b-a,top-bottom)
  }

  // Road paint and both striped kerbs use the same segmented grade as the deck.
  const daylight=(station:number)=>.065+.935*Math.exp(-Math.max(0,station-portal)/4.1)
  const knots=[start,start+.63,start+1.25,start+2.1,8.25,12.5,17,21.6,portal]
  for(let i=1;i<knots.length;i++) {
    const a=knots[i-1],b=knots[i]
    rect(-edge,edge,a,b,0,asphalt,kuRoadAsphalt)
    rect(-.064,.064,a,b,.012,gold,kuRoadPaint)
    for(const side of [-1,1]) {
      const u=side*(edge-.14)
      rect(u-.042,u+.042,a,b,.013,white,kuRoadPaint)
    }
  }
  for(let a=portal;a<inside-.01;a+=.57) {
    const b=Math.min(inside,a+.57),light=daylight((a+b)*.5)
    rect(-edge,edge,a,b,0,concrete.clone().multiplyScalar(light+.048),kuRoadAsphalt)
    rect(-.064,.064,a,b,.012,gold.clone().multiplyScalar(light),kuRoadPaint)
  }
  for(const side of [-1,1]) {
    const u=side*edge,v=side*curb,n=side<0 ? right : left
    for(let d=start,i=0;d<inside;d+=.32,i++) {
      const b=Math.min(inside,d+.32)
      const tint=(i%2===0 ? yellow : charcoal).clone().multiplyScalar(daylight(d))
      rect(Math.min(u,v),Math.max(u,v),d,b,.131,tint,6)
      sideFace(u,d,b,-.045,.133,tint,n)
      // The alternating stripes run diagonally across the exposed curb face.
      const next=Math.min(inside,b+.108)
      if(next>b) {
        const inset=u-side*.003
        batch.tri(point(inset,b,.133),point(inset,next,.003),point(inset,b,.003),tint,n,6)
      }
    }
  }

  // The uphill side is cast concrete. Its cap and the slim metal loops track
  // the changing bank height instead of being level with the ramp.
  const wallPoint=(side:number,d:number,h:number,offset=0):Vertex=>{
    const [x,z]=politicalParkingPoint(side*(curb+offset),d)
    return [x,politicalParkingWallTop(side,d,terrain)+h,z]
  }
  for(const side of [-1,1]) {
    const n=side<0 ? right : left
    for(let a=start;a<portal-.01;a+=.72) {
      const b=Math.min(portal,a+.72)
      const baseA=point(curb*side,a,.12),baseB=point(curb*side,b,.12)
      const crownA=wallPoint(side,a,0),crownB=wallPoint(side,b,0)
      const pigment=side<0 ? beige : stone
      if (side<0) {
        batch.quad(baseA,baseB,crownB,crownA,pigment,n,21,2.9,b-a,crownB[1]-baseB[1],crownA[1]-baseA[1])
      } else {
        batch.quad(baseB,baseA,crownA,crownB,pigment,n,21,1,b-a,crownA[1]-baseA[1],crownB[1]-baseB[1])
      }
      batch.quad(wallPoint(side,a,0,-.038),wallPoint(side,b,0,-.038),
        wallPoint(side,b,0,outer-curb+.05),wallPoint(side,a,0,outer-curb+.05),stone,up,21)
      const [from,to]=side<0 ? [a,b] : [b,a]
      batch.quad(wallPoint(side,from,-.085),wallPoint(side,to,-.085),
        wallPoint(side,to,0),wallPoint(side,from,0),concrete,n,21)
    }
  }
  // The narrow upright ribs are cast into the left wall. The damp bands under
  // its cap extend down the recessed joints between ribs.
  for(let a=start+.019,i=0;a<portal-.12;a+=.132,i++) {
    const b=Math.min(portal-.022,a+.086+(i%4)*.009)
    const footA=point(-curb+.019,a,.132),footB=point(-curb+.019,b,.132)
    const topA=wallPoint(-1,a,-.082,-.019),topB=wallPoint(-1,b,-.082,-.019)
    const rib=ribColors[(i*7+Math.floor(i/6))%ribColors.length]
    batch.quad(footA,footB,topB,topA,rib,right,21,2.9,b-a,topB[1]-footB[1],topA[1]-footA[1])
    const jointTop=wallPoint(-1,b+.017,-.081,-.002)
    const run=Math.min(.39+(i*17%13)*.079,topB[1]-footB[1])
    batch.quad(topB,jointTop,[jointTop[0],jointTop[1]-run,jointTop[2]],
      [topB[0],topB[1]-run*.82,topB[2]],stain,right,6)
  }

  for(let d=start+.5;d<portal-.38;d+=.54) {
    const y=.78
    const path=[[0,.038],[0,.58],[.047,.71],[.106,y],[.26,y],[.331,.715],[.36,.63],[.36,.045]]
    for(let i=1;i<path.length;i++) {
      const [a,last]=path[i-1],[b,next]=path[i]
      tube(batch,wallPoint(-1,d+a,last,.155),wallPoint(-1,d+b,next,.155),.013,steel,.013,6)
    }
    tube(batch,wallPoint(-1,d,y,.156),wallPoint(-1,Math.min(portal,d+.54),y,.156),.016,steel,.016,7)
    tube(batch,wallPoint(-1,d,.034,.155),wallPoint(-1,Math.min(portal,d+.54),.11,.155),.012,steel,.012,6)
  }

  for(const side of [-1,1]) {
    const n=side<0 ? right : left
    for(let a=portal;a<inside-.01;a+=.78) {
      const b=Math.min(inside,a+.78)
      const dim=daylight((a+b)*.5)
      sideFace(side*curb,a,b,.12,clearance,concrete.clone().multiplyScalar(dim),n,21,2.9)
      sideFace(side*(curb-.014),a,b,.94,1.02,yellow.clone().multiplyScalar(dim),n)
      sideFace(side*(curb-.015),a,b,1.017,1.10,blue.clone().multiplyScalar(dim),n)
      rect(-curb,curb,a,b,clearance,black.clone().lerp(concrete,.10*dim),6,down)
    }
  }
  const a=point(0,portal,0),b=point(1,portal,0)
  const frame=new Wall(batch,a,b,front,clearance+lintel)
  frame.fixture(-outer,-curb,-.14,clearance+.12,-.44,.05,concrete,21)
  frame.fixture(curb,outer,-.14,clearance+.12,-.44,.05,concrete,21)
  frame.fixture(-outer,outer,clearance,clearance+lintel,-1.80,.09,stone,21,.57)
  frame.fixture(-outer,outer,clearance+.41,clearance+.57,-1.26,.141,earth,21)
  const sign=(key:Parameters<typeof anamSign>[0])=>anamSign(key,geo.data.storefronts?.length ?? 0)
  frame.signFace(sign('politicalParkingKu'),1.13,.41,-1.38,clearance+.294,.106)
  frame.signFace(sign('politicalParkingGarage'),1.63,.25,.066,clearance+.263,.109)
  frame.face([[1.27,clearance+.515],[2.13,clearance+.515],[1.701,clearance-.207],[1.27,clearance+.515]],.181,red)
  frame.face([[1.403,clearance+.432],[2.000,clearance+.432],[1.701,clearance-.083],[1.403,clearance+.432]],.187,paper)
  frame.signFace(sign('politicalParkingSlow'),.53,.275,1.701,clearance+.248,.191)
  warning(frame,2.77,clearance+.27)

  // Irregular vine growth spills over the lintel on the left of the lettering.
  for (const [center,span,drop] of [[-3.26,.42,.38],[-2.57,.69,.66],[-1.98,.57,.54],[-1.13,.44,.22],[.35,1.06,.08],[2.14,.72,.16]]) {
    for(let i=0;i<Math.ceil(span*108);i++) {
      const phase=i*2.39996
      const spread=Math.sqrt((i+.5)/Math.ceil(span*108))
      const u=center+Math.cos(phase)*span*spread
      const y=clearance+lintel+.19+Math.sin(phase)*(.23+drop*.55)*spread-drop*.42
      const size=.025+(i*31%9)*.005
      const depth=.169+.10*(.5+.5*Math.cos(phase*.641))
      frame.face([[u-size,y],[u+size*.18,y-size*.63],[u+size,y+size*.28],[u-size*.28,y+size*.76]],
        depth,leafColors[(i*7+Math.floor(i/9))%leafColors.length])
    }
  }

  for(let i=0;i<8;i++) {
    const d=portal+1.05+i*2.47,y=clearance-.04
    rect(-2.66,-2.26,d-.063,d+.063,y,white.clone().multiplyScalar(1-i*.07),14,down)
    rect(2.36,2.76,d-.063,d+.063,y,white.clone().multiplyScalar(1-i*.07),14,down)
  }
  const endA=point(-curb,inside,0),endB=point(curb,inside,0)
  batch.quad(endA,endB,point(curb,inside,clearance),point(-curb,inside,clearance),black,front,6)

  for(let u=-outer+.10;u<=outer-.03;u+=.52) {
    tube(batch,point(u,portal+.52,clearance+lintel),point(u,portal+.52,clearance+lintel+1.04),.015,steel,.015,6)
  }
  for(const y of [.28,1.05]) {
    tube(batch,point(-outer,portal+.52,clearance+lintel+y),point(outer,portal+.52,clearance+lintel+y),.025,steel)
  }
  for(const u of [.26,2.11]) frame.fixture(u-.14,u+.13,clearance+lintel+.49,clearance+lintel+.81,-.51,-.475,indicator)
  const bed=[politicalParkingPoint(-outer-.045,start+1.1),politicalParkingPoint(-outer-.042,portal-.3),
    politicalParkingPoint(-outer-3.2,portal-.3),politicalParkingPoint(-outer-3.08,start+1.6)]
  pave(bed,.067,earth,4)

  // A white works hoarding follows the east side of the photographed ramp.
  for(let a=start+.3;a<portal+.52;a+=1.45) {
    const b=Math.min(portal+.52,a+1.436)
    sideFace(curb+.075,a,b,.14,3.89,paper,left,21,1)
    sideFace(curb+.069,a,a+.029,.14,3.89,beige,left)
    sideFace(curb+.071,a,b,3.85,3.92,stone,left)
  }
  for(const [i,d] of [10.5,16.11,21.78].entries()) {
    const a=point(curb+.061,d+1,0),b=point(curb+.061,d,0)
    const board=new Wall(batch,a,b,left,4)
    board.panel(-.53,1.35,.44,2.62,white,.012)
    board.signFace(sign('politicalParkingWorks'),1.75,.42,.41,2.33,.017)
    const c=i===0 ? beige : i===1 ? blue : steel
    board.panel(-.40,1.23,.82,1.97,c,.022)
    for(let u=-.31;u<1.18;u+=.25) {
      board.panel(u,u+.012,.86,1.91,white,.030)
    }
    for(let y=.91;y<1.92;y+=.146) board.panel(-.36,1.18,y,y+.011,white,.031)
  }
}

function warning(face:Wall,u:number,y:number) {
  const radius=.303
  const p=(angle:number,r:number):[number,number]=>[u+Math.cos(angle)*r,y+Math.sin(angle)*r]
  for(let i=0;i<24;i++) {
    const a=i*Math.PI/12,b=(i+1)*Math.PI/12
    face.face([[u,y],p(a,radius),p(b,radius),[u,y]],.175,paper)
    face.face([p(a,radius),p(b,radius),p(b,radius-.045),p(a,radius-.045)],.179,red)
  }
  for(const side of [-1,1]) {
    const x=u+side*.12
    for(let i=0;i<12;i++) {
      const a=i*Math.PI/6,b=(i+1)*Math.PI/6
      const w=(t:number,r:number):[number,number]=>[x+Math.cos(t)*r,y-.062+Math.sin(t)*r]
      face.face([w(a,.058),w(b,.058),w(b,.037),w(a,.037)],.181,black)
    }
  }
  const at=([dx,dy]:[number,number]):[number,number]=>[u+dx,y+dy]
  const ink=(points:[[number,number],[number,number],[number,number],[number,number]])=>{
    const [a,b,c,d]=points
    const area=points.reduce((sum,[x,z],i)=>{
      const [nextX,nextZ]=points[(i+1)%points.length]
      return sum+x*nextZ-nextX*z
    },0)
    face.face(area>=0 ? [at(a),at(b),at(c),at(d)] : [at(d),at(c),at(b),at(a)],.184,black)
  }
  ink([[-.143,-.056],[-.084,-.008],[.037,-.026],[.094,-.066]])
  ink([[.083,-.084],[.111,-.076],[.084,.039],[.056,.042]])
  ink([[.064,.027],[.082,.044],[.127,.035],[.128,.018]])
  ink([[-.044,-.071],[.016,-.059],[-.024,.028],[-.060,.024]])
  ink([[-.060,.013],[-.015,.006],[.039,.077],[-.007,.095]])
  ink([[.001,.061],[.057,.013],[.096,.036],[.033,.082]])
  const head:[number,number]=[.023,.117]
  for(let i=0;i<10;i++) {
    const vertex=(n:number):[number,number]=>[head[0]+Math.cos(n*Math.PI/5)*.029,head[1]+Math.sin(n*Math.PI/5)*.029]
    ink([head,vertex(i),vertex(i+1),head])
  }
  face.face([[u-.221,y+.188],[u-.191,y+.222],[u+.216,y-.178],[u+.184,y-.215]],.187,red)
}
