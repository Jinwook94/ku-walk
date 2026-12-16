import {drawHallJunction} from './ku-hall-junction'
import {forkLamp} from './ku-hall-junction-layout'
import {timberSeat} from './ku-main-hall-lawn-layout'
import {Wall} from './gwanak-facades'
import {drawHallSigns} from './ku-hall-signs'
import {drawTigerGarden} from './ku-tiger-garden'
import {Color} from 'three'
import type {Geography} from './geo'
import type {GeometryBatch,Vertex} from './meshes'
import {campusWorld,campusYaw} from './ku-campus-layout'
import {cluster} from './ku-forest'
import {hallTree,type HallPave} from './ku-hall-garden'
import {kuRoadAsphalt,kuRoadPaint,kuSidewalkPavers} from './ku-street-materials'
import {tube} from './traffic-fixtures'

const tar=new Color('#888380'),stripe=new Color('#ebe7dd'),yellow=new Color('#dcaa39')
const curb=new Color('#bbb6a8'),pavers=new Color('#a57e6d'),iron=new Color('#334442')
const rubber=new Color('#383735')
const drain=new Color('#514e47'),glass=new Color('#f8ebcf')
const foliage=['#405b29','#688038','#4d652c','#768942'].map(c=>new Color(c))
const center=132.1,half=3.35,south=center-half,north=center+half
// Stations along the hall drive, estimated from the adjacent September 2026 panoramas.
const zebras=[32,117.7,162.35],humps=[37.3,63.5,75.4,127.2]
export function drawHallDrive(batch:GeometryBatch,geo:Geography,pave:HallPave){
  const point=(u:number,v:number,h:number):Vertex=>{
    const [x,z]=campusWorld(u,v)
    return [x,geo.meshHeight(x,z)+h,z]
  }
  const rect=(a:number,b:number,c:number,d:number,h:number,tint:Color,kind=kuRoadPaint)=>
    pave([campusWorld(a,c),campusWorld(b,c),campusWorld(b,d),campusWorld(a,d)],h,tint,kind)
  rect(-36,153,south,north,.184,tar,kuRoadAsphalt)
  // Leave clearance over the underlying footpath where it meets the road crown.
  rect(153,165,south,north,.199,tar,kuRoadAsphalt)
  for(const [a,b] of [[-36,-26],[-20,16],[24,155]])rect(a,b,north-.23,north-.12,.204,stripe)
  rect(-36,155,south+.12,south+.23,.204,stripe)
  for(const [a,b] of [[-36,-26],[-20,15],[25,30],[39,61],[66,73.8],[77,115],[120,125],[129,160.5]])
    rect(a,b,center-.062,center+.062,.204,yellow)
  for(const u of zebras){
    for(let i=0;i<10;i++){
      const v=south+.19+i*.64
      rect(u-1.7,u+1.7,v,v+.34,.211,stripe)
    }
    rect(u-3.6,u-3.28,south+.2,center,.211,stripe)
    if(u<160)rect(u+3.28,u+3.6,center,north-.2,.211,stripe)
  }
  for(const u of humps){
    const w=(half*2-.44)/15
    for(let i=0;i<15;i++)rect(u-1.42,u+1.42,south+.22+i*w,south+.22+(i+1)*w,.217,i%2?(u===humps[0]?rubber:stripe):yellow)
  }
  for(const u of [-15,49,142]){
    const v=center+(u===142?-1.6:1.6)
    rect(u-1.3,u+.45,v-.064,v+.064,.208,stripe)
    pave([campusWorld(u+.42,v-.36),campusWorld(u+1.37,v),campusWorld(u+.42,v+.36)],.21,stripe,kuRoadPaint)
  }
  drawHallJunction(batch,geo,pave)
  drawHallSigns(batch,geo)
  // Dropped curb and a T-shaped tactile route to the rear entrance.
  rect(115.8,119.6,125.6,south,.28,pavers,kuSidewalkPavers)
  rect(115.8,119.6,south-.25,south,.282,curb,20)
  const ochre=new Color('#d8a339')
  for(let i=0;i<8;i++){
    const u=116.5+i*.3
    for(const v of [125.62,128.11])rect(u,u+.294,v,v+.294,.343,ochre,6)
    if(i===3||i===4){
      rect(u,u+.294,125.92,128.11,.341,ochre,6)
      for(let j=0;j<4;j++)rect(u+.036+j*.069,u+.064+j*.069,125.92,128.11,.349,yellow,6)
    }
  }
  for(const u of [76.3,85.7,125.82]){
    rect(u,u+.39,north-.6,north,.218,drain,6)
    for(let j=0;j<9;j++)rect(u+.02,u+.37,north-.57+.063*j,north-.55+.063*j,.224,curb,6)
  }
  drawTigerGarden(batch,geo,pave)
  const face=[Math.sin(campusYaw),0,Math.cos(campusYaw)] as const
  for(const [a,b] of [[-36,30],[34,61],[66,115.8],[119.6,155]]){
    rect(a,b,south-3.15,south,.30,b<35?curb:pavers,b<35?20:kuSidewalkPavers)
    for(let u=a;u<b;u+=1.25){
      const e=Math.min(u+1.24,b)
      if(e<=u)continue
      rect(u,e,south-.24,south,.324,curb,20)
      batch.quad(point(u,south,.16),point(e,south,.16),point(e,south,.324),point(u,south,.324),
        curb,[-face[0],0,-face[2]],20)
    }
    for(let u=a+3;u<b-.8;u+=12){
      rect(u,u+.65,south,south+.31,.218,drain,6)
      for(let i=1;i<10;i++)rect(u+i*.063,u+i*.063+.023,south+.015,south+.29,.228,curb,6)
    }
  }
  for(const u of [-21,5,25,46,70,95,112,136,forkLamp[0]]){
    const p=(h:number,d=0)=>point(u+d,u===forkLamp[0]?forkLamp[1]:south-.64,h)
    tube(batch,p(.12),p(.63),.13,iron,.085)
    tube(batch,p(.6),p(4.03),.075,iron,.048)
    for(const d of [-.42,.42]){
      tube(batch,p(3.65),p(3.95,d),.038,iron)
      tube(batch,p(3.95,d),p(4.1,d),.076,iron,.15,6)
      tube(batch,p(4.1,d),p(4.49,d),.14,glass,.21,6)
      tube(batch,p(4.49,d),p(4.68,d),.27,iron,.025,6)
    }
  }
  // Open the hedge at the monument, the timber stair and the road junction.
  for(const [a,b] of [[26,74],[96,118],[127,156]]){
    for(let u=a;u<b;u+=1.13){
      const seed=Math.floor(u*107)
      cluster(batch,point(u,136.58+.38*Math.sin(u),.57),.91,.65+.24*Math.cos(u),.88,foliage[seed%4],seed)
    }
    for(let u=a+1;u<b;u+=6.4)if(u<120 || u>131)hallTree(batch,point(u,138.9+Math.sin(u),0),9+2*Math.sin(u),Math.floor(u))
  }
  for(const [a,b] of [[89,110],[125,146]]){
    for(let u=a;u<b;u+=1.42)
      cluster(batch,point(u,124.6,.72),1.05,.77,.84,foliage[Math.floor(u)%4],Math.floor(32*u))
    for(let u=a+1;u<b;u+=7.6)
      hallTree(batch,point(u,124.1,0),7.1+Math.sin(u),Math.floor(u))
  }
  for(let i=0;i<15;i++){
    const u=100+i*3.9
    if(u>118 && u<132)continue
    hallTree(batch,point(u,140.1+Math.sin(i),0),10.5+Math.cos(i)*1.9,378+i)
    cluster(batch,point(u,137.7,1.51),2.1,1.78,1.63,foliage[i%4],781+i)
  }
  // The stair leaves the road at a timber apron under the tree canopy.
  const ground=point(121.6,135.97,.23)[1]
  const landing=geo.surfaceHeight(...campusWorld(121.6,135.97),ground) ?? ground
  const lip=(u:number):Vertex=>{
    const [x,z]=campusWorld(u,135.85)
    return [x,landing+.006,z]
  }
  for(let i=0;i<32;i++){
    const u=119.31+i*.143,r=u+.14
    batch.quad(point(u,135.56,.219),point(r,135.56,.219),lip(r),lip(u),
      new Color(i%2?'#815b46':'#8d664e'),[0,1,0],21,8.55)
  }
  rect(114,132,north,135.58,.214,curb,20)
  rect(114,119.36,135.58,135.83,.216,curb,20)
  rect(123.84,132,135.58,135.83,.216,curb,20)
  // The short slatted seat faces the open side of the bottom landing.
  const seat=timberSeat,c=Math.cos(seat.angle),s=Math.sin(seat.angle)
  const end=(d:number):Vertex=>{
    const [x,z]=campusWorld(seat.u+d*c,seat.v+d*s)
    return [x,landing,z]
  }
  const a=end(-seat.half),b=end(seat.half)
  const bench=new Wall(batch,a,b,[(a[2]-b[2])/(2*seat.half),0,(b[0]-a[0])/(2*seat.half)],1)
  const wood=new Color('#795237'),slat=new Color('#926446')
  for(const x of [.16,bench.width-.16]){
    for(const d of [-.144,.144])bench.fixture(x-.026,x+.026,0,.394,d-.026,d+.026,iron)
    bench.fixture(x-.035,x+.035,.346,.397,-.209,.209,iron)
    bench.fixture(x-.03,x+.03,.375,.79,-.216,-.17,iron)
  }
  for(let i=0;i<5;i++){
    const d=-seat.depth+i*.087
    bench.fixture(0,bench.width,.397,.438,d,d+.081,i%2?wood:slat,21,8.55)
  }
  for(const h of [.565,.688])bench.fixture(0,bench.width,h,h+.114,-.169,-.132,slat,21,8.55)
  // Understorey and upper canopy flank the diagonal ascent.
  for(let i=0;i<13;i++)for(const side of [-1,1]){
    const u=121.6+1.22*i-side*1.59,v=135.85+.79*i+side*2.47
    if(v<136.4)continue
    const seed=637+i*2+side
    cluster(batch,point(u,v,1.04),1.16,1.18+.35*Math.cos(i),1.27,foliage[seed%4],seed)
    if(i%3===1){
      hallTree(batch,point(u-side*.76,v+side*1.2,0),10.4+Math.sin(i),seed)
      cluster(batch,point(u,v,4.4),2.3,1.68,2.23,foliage[(i+1)%4],seed+41)
    }
  }
  for(let i=0;i<8;i++){
    const u=116.6+1.24*i,v=138.1+i*.79
    cluster(batch,point(u,v,1.87),1.52,1.64,1.39,foliage[(i+2)%4],870+i)
    cluster(batch,point(u+.23,v,3.85),1.8,1.55,1.45,foliage[i%4],891+i)
  }
  for(const [u,v] of [[118.25,138.2],[130.4,137.8],[119.5,144],[123,145.5],[131,148],[133,151]]){
    hallTree(batch,point(u,v,0),11,Math.floor(u))
    for(let k=0;k<4;k++)
      cluster(batch,point(u+.76*Math.cos(k*1.6),v+.81*Math.sin(k*1.6),.65),.89,.78,.94,foliage[k],k+Math.floor(u))
  }
  for(const u of [35,39,43]){
    const p=(h:number)=>point(u,126.97,h)
    tube(batch,p(.22),p(.78),.39,drain,.45,8)
    cluster(batch,p(1.04),.45,.43,.45,foliage[u%4],u)
  }
}
