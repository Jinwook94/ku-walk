import { Color } from 'three'
import { anamSign } from './anam-signs'
import type { Geography } from './geo'
import { Wall } from './gwanak-facades'
import { dongwonCenter, dongwonDepth, dongwonFloor, dongwonLanding, dongwonMarker, dongwonOut,
  dongwonPoint, dongwonRamp, dongwonRampStart, dongwonTreads, dongwonWidth } from './ku-dongwon-layout'
import type { GeometryBatch, Normal, Vertex } from './meshes'

const granite=new Color('#a8a8a1')
const trim=new Color('#b9b9b1')
const mortar=new Color('#858681')
const roof=new Color('#545754')
const metal=new Color('#292e2e')
const bronze=new Color('#786148')
const glass=new Color('#43565e')
const foyer=new Color('#323532')
const paving=new Color('#aaa8a0')
const forecourt=new Color('#98938a')
const joints=new Color('#7e7b73')
const masonry=8.2
const eaves=10.7

function panel(wall:Wall,u:number,half:number,low:number,top:number,depth:number,columns:number,rows:number) {
  wall.surface(u-half-.08,u+half+.08,low-.105,top+.07,trim,depth,20)
  wall.surface(u-half,u+half,low,top,metal,depth+.021,6)
  wall.glass(u-half+.05,u+half-.05,low+.055,top-.045,glass,3,depth+.031,.63)
  for(let i=1;i<columns;i++) {
    const x=u-half+2*half*i/columns
    wall.surface(x-.028,x+.028,low,top,metal,depth+.057,6)
  }
  for(let i=1;i<rows;i++) {
    const y=low+(top-low)*i/rows
    wall.surface(u-half,u+half,y-.025,y+.025,metal,depth+.057,6)
  }
}

function pointed(wall:Wall,u:number,half:number,y:number,rise:number,d:number,tint:Color,kind:number) {
  const curve=(t:number)=>y+rise*Math.sqrt(Math.max(0,1-((t+.37)/1.37)**2))/.963
  for(const side of [-1,1]) for(let i=0;i<8;i++) {
    const a=i/8,b=(i+1)/8,x=u+side*a*half,z=u+side*b*half
    wall.face([[x,y],[z,y],[z,curve(b)],[x,curve(a)]],d,tint,kind)
  }
}

function pairedArch(wall:Wall,u:number,half:number) {
  wall.surface(u-half,u+half,5.85,8.44,trim,.045,20)
  pointed(wall,u,half,8.44,1.34,.045,trim,20)
  wall.surface(u-half+.10,u+half-.10,5.99,8.43,mortar,.061,20)
  pointed(wall,u,half-.10,8.43,1.16,.061,mortar,20)
  for(const side of [-1,1]) {
    const x=u+side*half*.45,w=half*.36
    wall.surface(x-w,x+w,6.03,6.79,trim,.085,20)
    panel(wall,x,w,6.83,8.19,.084,2,4)
    pointed(wall,x,w+.07,8.19,.79,.084,trim,20)
    pointed(wall,x,w,8.19,.69,.112,metal,6)
    pointed(wall,x,w-.049,8.19,.58,.121,glass,22)
    wall.surface(x-.033,x+.033,8.17,8.75,metal,.138,6)
  }
  wall.disc(u,9.1,.085,.127,trim)
  wall.fixture(u-half-.09,u+half+.09,5.83,5.96,0,.22,trim,20)
}

function pier(wall:Wall,u:number,bottom:number,top:number,half:number,projection:number) {
  wall.fixture(u-half,u+half,bottom,top-.16,-.09,projection,granite,21,masonry)
  wall.fixture(u-half-.07,u+half+.07,top-.23,top-.09,-.09,projection+.065,trim,20)
  wall.face([[u-half,top-.09],[u+half,top-.09],[u,top+.23],[u,top+.23]],projection+.013,trim,20)
}

function parapet(wall:Wall,left:number,right:number,y:number,depth:number,span:number) {
  wall.fixture(left,right,y-.15,y,-.21,depth,trim,20)
  const count=Math.max(2,Math.round((right-left)/span))
  const step=(right-left)/count
  for(let i=0;i<count;i++) {
    const u=left+(i+.5)*step
    wall.fixture(u-step*.29,u+step*.29,y,y+.25,-.23,depth,granite,21,masonry)
    wall.fixture(u-step*.31,u+step*.31,y+.22,y+.29,-.25,depth+.034,trim,20)
  }
}

function entry(batch:GeometryBatch,wall:Wall,geo:Geography,terrain:(x:number,z:number)=>number) {
  const mid=dongwonCenter,floor=dongwonFloor(terrain)
  const landing=dongwonLanding,ramp=dongwonRamp,marker=dongwonMarker
  wall.entrance(mid-1.55,mid+1.55,0,2.74,.42,mortar,paving)
  wall.surface(mid-1.53,mid+1.53,0,2.73,metal,-.39,6)
  wall.glass(mid-1.46,mid+1.46,2.29,2.65,foyer,2,-.36,.67)
  for(const side of [-1,1]) {
    const u=mid+side*.43
    wall.surface(u-.399,u+.399,.02,2.24,bronze,-.34,6)
    wall.glass(u-.365,u+.365,.062,2.205,foyer,4,-.32,1.04)
    const handle=u-side*.20
    wall.fixture(handle-.025,handle+.025,.93,1.31,-.315,-.225,bronze)
    const sidelights=[mid+side*.87,mid+side*1.46]
    wall.glass(Math.min(...sidelights),Math.max(...sidelights),.04,2.23,foyer,4,-.367,.65)
    const s=mid+side*1.69
    wall.fixture(s-.04,s+.04,1.90,2.26,.29,.48,metal)
    wall.fixture(s-.083,s+.083,1.96,2.13,.435,.535,glass,22)
  }

  wall.deck(landing.left,landing.right,0,0,landing.front,paving,20)
  let high=0
  for(const {d,y} of dongwonTreads(terrain)) {
    wall.surface(landing.left,landing.right,y-floor,high,d===landing.front?trim:paving,d,20)
    wall.deck(landing.left,landing.right,y-floor,d,d+.252,paving,20)
    high=y-floor
  }
  const start=dongwonRampStart(terrain)-floor
  const rampLength=ramp.end-ramp.start
  const rise=-start/rampLength
  const length=Math.hypot(1,rise)
  const normal:Normal=[-dongwonOut[1]*rise/length,1/length,dongwonOut[0]*rise/length]
  const at=(u:number,d:number,y:number):Vertex=>{
    const [x,z]=dongwonPoint(u,d)
    return [x,floor+y,z]
  }
  const sloped=(back:number,front:number,lift:number,tint:Color)=>{
    batch.quad(at(ramp.start,front,start+lift),at(ramp.end,front,lift),
      at(ramp.end,back,lift),at(ramp.start,back,start+lift),tint,normal,21,0,rampLength,front-back)
  }
  sloped(ramp.back,ramp.front,0,paving)
  sloped(ramp.front,ramp.front+.16,.34,trim)
  for(const [d,direction] of [[ramp.front,-1],[ramp.front+.16,1]]) {
    batch.quad(at(ramp.start,d,start-.24),at(ramp.end,d,-.24),
      at(ramp.end,d,.34),at(ramp.start,d,start+.34),granite,[dongwonOut[0]*direction,0,dongwonOut[1]*direction],21,masonry,rampLength,.58)
  }
  wall.fixture(marker.left,marker.right,-1.45,.76,marker.back,marker.front,granite,20)
  wall.fixture(marker.left-.035,marker.right+.035,.75,.84,marker.back-.045,marker.front+.045,trim,20)
  for(let u=marker.left+.75;u<marker.right;u+=.75)
    wall.surface(u-.006,u+.006,-1.25,.75,mortar,marker.front+.001,6)
  wall.signFace(anamSign('dongwonMarker',geo.data.storefronts?.length??0),4.73,.58,
    (marker.left+marker.right)*.5,.316,marker.front+.016)
}

function drawApproach(batch:GeometryBatch,terrain:(x:number,z:number)=>number) {
  const edge=(u:number)=>3.15+2.7*Math.max(0,1-Math.abs(u-dongwonCenter)/11.5)
  const at=(u:number,d:number,lift:number):Vertex=>{
    const [x,z]=dongwonPoint(u,d)
    return [x,terrain(x,z)+lift,z]
  }
  for(let u=-1.6;u<dongwonWidth+1.1;u+=.73) {
    const v=u+.73
    for(let section=0;section<6;section++) {
      const near=section/6,far=(section+1)/6
      batch.quad(at(u,edge(u)*far,.071),at(v,edge(v)*far,.071),at(v,edge(v)*near,.071),at(u,edge(u)*near,.071),
        forecourt,[0,1,0],20,0,.73,(edge(u)+edge(v))/12)
      if(section===0) continue
      batch.quad(at(u,edge(u)*near+.006,.074),at(v,edge(v)*near+.006,.074),
        at(v,edge(v)*near-.006,.074),at(u,edge(u)*near-.006,.074),joints,[0,1,0],6)
      if(section<5) batch.quad(at(u-.006,edge(u)*far,.074),at(u+.006,edge(u)*far,.074),
        at(u+.006,edge(u)*near,.074),at(u-.006,edge(u)*near,.074),joints,[0,1,0],6)
    }
  }
}

export function drawDongwon(batch:GeometryBatch,geo:Geography) {
  const terrain=(x:number,z:number)=>geo.meshHeight(x,z)
  const floor=dongwonFloor(terrain)
  const at=(u:number,d:number):Vertex=>{
    const [x,z]=dongwonPoint(u,d)
    return [x,floor,z]
  }
  const w=dongwonWidth,mid=dongwonCenter,tower=2.54
  const wall=new Wall(batch,at(0,0),at(w,0),[dongwonOut[0],0,dongwonOut[1]],eaves)
  wall.surface(0,w,3.06,eaves,granite,0,21,masonry)
  wall.fixture(0,w,3.38,3.64,-.05,.21,trim,20)
  wall.fixture(0,w,5.47,5.68,-.05,.17,trim,20)
  wall.fixture(mid-tower,mid+tower,5.62,12.37,-1.33,.32,granite,21,masonry)
  wall.fixture(mid-tower-.18,mid+tower+.18,6.51,6.78,.03,.62,trim,20)
  wall.fixture(mid-tower-.20,mid+tower+.20,6.73,6.90,.09,.75,trim,20)
  for(const u of [mid-.63,mid+.63]) panel(wall,u,.58,6.93,10.78,.33,2,9)
  parapet(wall,mid-tower,mid+tower,12.37,.38,1.09)
  for(const [left,right] of [[.28,mid-tower-.04],[mid+tower+.04,w-.28]]) {
    const step=(right-left)/6
    parapet(wall,left,right,eaves,.13,1.12)
    for(let i=0;i<6;i++) pairedArch(wall,left+(i+.5)*step,step*.414)
    for(let i=0;i<=6;i++) pier(wall,left+i*step,5.63,eaves+.19,.155,.18)
  }

  // Lower glazing sits behind the dressed granite piers and the continuous lintel.
  const lowerBay=w/9
  for(let i=0;i<=9;i++) {
    const u=i*lowerBay
    pier(wall,u,-1.5,3.72,.36,.32)
    if(i===9) break
    const l=u+.36,r=u+lowerBay-.36,center=(l+r)*.5
    wall.surface(l,r,-1.5,.07,granite,0,21,masonry)
    wall.surface(l,r,2.77,3.12,granite,-.28,21,masonry)
    wall.fixture(l-.05,r+.05,2.75,3.1,-.28,.23,trim,20)
    wall.side(l,.04,2.75,-.40,.018,1,mortar,20)
    wall.side(r,.04,2.75,-.40,.018,-1,mortar,20)
    if(i===4) {
      wall.surface(l,mid-1.53,.03,2.79,granite,-.31,21,masonry)
      wall.surface(mid+1.53,r,.03,2.79,granite,-.31,21,masonry)
    } else {
      wall.fixture(l,r,.06,.22,-.38,.096,trim,20)
      panel(wall,center,(r-l)*.49,.23,2.71,-.33,3,1)
    }
  }
  for(let u=.4;u<w;u+=.65) wall.fixture(u-.065,u+.065,3.24,3.43,.175,.25,trim,20)
  drawApproach(batch,terrain)
  entry(batch,wall,geo,terrain)

  const depth=dongwonDepth
  wall.deck(0,w,eaves-.10,-depth,0,roof,20)
  const returns=[
    wall.segment([0,-depth],[0,0]),
    wall.segment([w,0],[w,-depth]),
    wall.segment([w,-depth],[0,-depth]),
  ]
  for(const face of returns) {
    face.surface(0,face.width,-1.2,eaves,granite,0,21,masonry)
    parapet(face,0,face.width,eaves,.11,1.1)
    const count=Math.round(face.width/3.7)
    for(let i=0;i<count;i++) {
      const u=face.width*(i+.5)/count
      panel(face,u,.66,3.47,5.38,.026,2,4)
      panel(face,u,.66,7.04,8.85,.026,2,4)
      pointed(face,u,.74,8.84,.73,.026,trim,20)
      pointed(face,u,.60,8.84,.60,.042,metal,6)
      pointed(face,u,.56,8.84,.54,.061,glass,22)
    }
  }
}
