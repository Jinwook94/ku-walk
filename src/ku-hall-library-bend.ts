import {anamSign} from './anam-signs'
import {Color} from 'three'
import type {Geography} from './geo'
import type {GeometryBatch,Normal,Vertex} from './meshes'
import {Wall} from './gwanak-facades'
import {campusWorld,campusYaw} from './ku-campus-layout'
import {tube} from './traffic-fixtures'
import {hallTree,type HallPave} from './ku-hall-garden'
import {cluster} from './ku-forest'
import {drawSpreadingPine} from './pruned-pines'
import {kuCampusBlockPavers,kuRoadAsphalt,kuRoadPaint,kuSidewalkPavers,kuTactileDots,kuTactileGuide} from './ku-street-materials'
import {bendPoint,bendU,bendV,forkAxis,libraryBend,libraryGinkgo,libraryGlobe,librarySeatCenters,librarySign,libraryTimber} from './ku-hall-junction-layout'

type UV=[number,number]
const paving=new Color('#9e9ca0'),edge=new Color('#bcb9b0'),seam=new Color('#6b6869')
const sand=new Color('#bd9f75'),red=new Color('#ad7969'),gold=new Color('#dfa82e')
const metal=new Color('#44463f'),white=new Color('#ebe7da'),wood=new Color('#80573e')
const steel=new Color('#949890'),ash=new Color('#645043'),leaf=new Color('#56662b')

export function drawLibraryBend(batch:GeometryBatch,geo:Geography,pave:HallPave){
  const at=(u:number,v:number,h=0):Vertex=>{
    const [x,z]=campusWorld(u,v)
    return [x,geo.meshHeight(x,z)+h,z]
  }
  const patch=(ring:UV[],h:number,tint:Color,kind=kuCampusBlockPavers)=>
    pave(ring.map(([u,v])=>campusWorld(u,v)),h,tint,kind)
  const rect=(l:number,r:number,a:number,b:number,h:number,tint:Color,kind=kuCampusBlockPavers)=>
    patch([[l,a],[r,a],[r,b],[l,b]],h,tint,kind)
  const front:Normal=[Math.sin(campusYaw),0,Math.cos(campusYaw)]
  const {start,width}=libraryBend
  // The drain separates the asphalt ascent from the block-paved shared court.
  const apron=forkAxis(153.37)
  patch([[apron-6.43,153.37],[apron+3.65,153.37],[bendU,bendV],[bendU,165.1],[163.7,165.1]],.226,paving)
  patch([[apron+3.65,153.37],[bendU,153.37],[bendU,bendV]],.226,paving)
  rect(145.2,163.7,157.53,164.79,.222,paving)
  rect(163.65,164.49,157.53,164.79,.214,paving)
  // The narrower northbound asphalt joins the existing Old Law street.
  patch([[175.03,165.1],[179.54,165.1],[179.48,180.44],[175,180.44]],.269,new Color('#807b78'),kuRoadAsphalt)
  for(const u of [175.22,179.2])rect(u,u+.09,165.12,180.45,.281,white,kuRoadPaint)
  rect(170.42,175.04,165.1,180.45,.282,paving)
  rect(179.49,181.82,165.1,180.45,.295,paving)
  rect(181.82,184.29,165.1,174.51,.223,paving)
  for(const u of [174.91,179.49])rect(u,u+.138,165.12,180.43,.303,edge,20)
  rect(176.95,177.14,172.19,174.1,.284,white,kuRoadPaint)
  patch([[176.69,174.07],[177.4,174.07],[177.04,174.93]],.286,white,kuRoadPaint)
  // Checkerboard strips and a narrow valley gutter run through the square.
  for(let i=0;i<12;i++)for(let j=0;j<20;j++){
    const u=175.02+i*.373,v=156.96+j*.401
    if((i+j)%2===0)rect(u,u+.37,v,v+.398,.242,new Color('#838389'))
  }
  for(const u of [174.84,179.56])rect(u,u+.093,158.6,165.1,.25,seam,20)
  // A continuous tactile strip wraps the curve, with two perpendicular spurs.
  const polar=(i:number,d:number)=>bendPoint(i*Math.PI/108,d)
  for(let i=0;i<54;i++){
    const band=(a:number,b:number,h:number,tint:Color,kind:number)=>
      patch([polar(i,a),polar(i+1,a),polar(i+1,b),polar(i,b)],h,tint,kind)
    band(0,.174,.313,edge,20)
    const a=polar(i,0),b=polar(i+1,0)
    batch.quad(at(...a,.143),at(...b,.143),at(...b,.314),at(...a,.314),edge,[0,1,0],20)
    band(.174,.49,.307,gold,kuTactileDots)
    for(let j=0;j<3;j++){
      const low=.49+j*.92
      band(low,j===2?width:low+.92,.29,(Math.floor(i/4)+j)%2?sand:red,kuCampusBlockPavers)
    }
    if(i===12||i===13||i===40||i===41)band(.49,2.66,.308,gold,kuTactileGuide)
    if((i>=10&&i<=15)||(i>=38&&i<=43))band(2.39,2.69,.313,gold,kuTactileDots)
    if(a[1]<153.37)patch([a,b,[forkAxis(start)+3.46,153.37]],.207,new Color('#888380'),kuRoadAsphalt)
  }
  rect(bendU-2.8,bendU,156.07,bendV,.222,paving)
  const cover=bendPoint(.77,1.53)
  for(const [r,h,tint] of [[.52,.309,edge],[.398,.316,metal],[.344,.321,new Color('#834f38')]] as const){
    patch(Array.from({length:28},(_,i)=>[cover[0]+r*Math.cos(i*Math.PI/14),cover[1]+r*Math.sin(i*Math.PI/14)]),h,tint,6)
  }
  // The front parking bays start at about v=167. Keep their blue paint exposed.
  rect(bendU,216.2,156.02,bendV,.29,edge,kuSidewalkPavers)
  rect(bendU,216.2,bendV,165.68,.229,new Color('#958c80'),kuRoadAsphalt)
  rect(184.24,bendU,165.1,165.68,.227,paving)
  for(let i=0;i<31;i++){
    const u=bendU+i
    rect(u,u+.988,bendV-.164,bendV,.335,seam,20)
  }
  for(const [i,u] of libraryGinkgo.entries()){
    rect(u-.61,u+.61,158.16,159.09,.315,ash,6)
    hallTree(batch,at(u,158.62),9.6+.77*Math.sin(i),94+i)
    for(let j=0;j<4;j++)cluster(batch,at(u+.8*Math.cos(j*1.57),158.62+.79*Math.sin(j*1.57),4.35+j*.52),1.61,1.9,1.64,new Color('#8e9a31'),221+i*7+j)
  }
  // The western island has clipped hedges, spreading pines and a one-way sign.
  for(const [i,[u,v,h]] of [[166.11,167,6.88],[170.12,168.53,6.23],[164.92,173.07,7],[169.9,176.72,6.28]].entries())
    drawSpreadingPine(batch,at(u,v),h,i+4)
  for(let i=0;i<13;i++)cluster(batch,at(163.23+i*.74,165.74,.54),.62,.51,.62,leaf,463+i)
  const [su,sv]=librarySign
  const sign=new Wall(batch,at(su-.41,sv),at(su+.41,sv),front,2.3)
  tube(batch,at(su,sv),at(su,sv,2.28),.043,steel)
  sign.fixture(0,.82,1.69,2.29,-.036,.04,white,6)
  sign.signFace(anamSign('kuLawGateOneWay',geo.data.storefronts?.length ?? 0),.79,.22,.41,1.8,.047)
  sign.surface(.018,.802,1.92,2.27,new Color('#214a88'),.045,6)
  sign.surface(.105,.548,2.057,2.138,white,.051,6)
  sign.face([[.519,1.964],[.72,2.096],[.519,2.222],[.519,1.964]],.052,white)
  const lamp=(y:number,d=0)=>at(libraryGlobe[0]+d,libraryGlobe[1],y)
  tube(batch,lamp(.01),lamp(3.52),.067,steel,.044)
  tube(batch,lamp(3.52),lamp(3.66,-.38),.047,steel)
  tube(batch,lamp(3.66,-.38),lamp(3.5,-.6),.042,steel)
  for(let i=0;i<10;i++){
    const a=Math.PI*i/10,b=Math.PI*(i+1)/10
    tube(batch,lamp(3.25-.245*Math.cos(a),-.6),lamp(3.25-.245*Math.cos(b),-.6),
      .245*Math.sin(a),white,.245*Math.sin(b),16)
  }
  const d=libraryTimber
  const floor=at(d.left,d.far,.365)[1]
  const deck=(u:number,v:number,h=0):Vertex=>{
    const [x,z]=campusWorld(u,v)
    return [x,floor+h,z]
  }
  const base=new Wall(batch,deck(d.left,d.far),deck(d.right,d.far),front,1.04)
  const depth=d.far-d.near
  base.fixture(0,base.width,-1.47,-.04,0,depth,greyStone,20)
  for(let i=0;i<24;i++)base.deck(0,base.width,0,i*depth/24,(i+1)*depth/24-.005,i%2?ash:wood,21)
  for(const [a,b] of [[[d.left,d.far],[d.left,d.near]],[[d.left,d.near],[d.right,d.near]],[[d.right,d.near],[d.right,d.far]]] as const){
    const l=deck(...a),r=deck(...b),span=Math.hypot(r[0]-l[0],r[2]-l[2])
    const wall=new Wall(batch,l,r,[(r[2]-l[2])/span,0,(l[0]-r[0])/span],1.12)
    const n=Math.ceil(wall.width/1.55)
    for(let i=0;i<=n;i++){
      const u=i*wall.width/n
      wall.fixture(u-.054,u+.054,0,1.08,-.054,.054,ash)
    }
    for(const h of [.35,.69,.96])wall.fixture(0,wall.width,h,h+.079,-.045,.045,wood)
  }
  for(const u of librarySeatCenters){
    const x=u-d.left
    for(const a of [x-.93,x+.93])for(const z of [2.41,2.85])base.fixture(a-.038,a+.038,0,.43,z,z+.074,metal)
    for(let j=0;j<6;j++)base.fixture(x-1.12,x+1.12,.43,.49,2.34+.104*j,2.435+.104*j,wood,21,8.55)
    for(let j=0;j<3;j++)base.fixture(x-1.12,x+1.12,.56+j*.126,.67+j*.126,2.92,2.98,wood,21,8.55)
    for(const a of [x-.93,x+.93])base.fixture(a-.034,a+.034,.41,.94,2.964,3.03,metal)
  }
}
const greyStone=new Color('#8b867a')
