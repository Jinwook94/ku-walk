import { drawLyceumLobby } from './ku-lyceum-lobby'
import { Color } from 'three'
import { Wall } from './gwanak-facades'
import type { GeometryBatch, Normal, Vertex } from './meshes'
import type { entranceFrame } from './stations'
import type { Geography } from './geo'
import { lyceumThird, kuStationOne, lyceumPorch, stationApronY, stationLinkA, stationLinkB, stationLinkHeight, stationLinkDepth } from './ku-station-court-layout'

const bronze=new Color('#814238')
const red=new Color('#ab5144')
const roof=new Color('#c8bba9')
const steel=new Color('#9c9f99')
const glass=new Color('#72868a')
const frame=new Color('#394347')
const up:Normal=[0,1,0]
const down:Normal=[0,-1,0]

export function stationOneCanopy(batch:GeometryBatch,glazing:GeometryBatch,entrance:ReturnType<typeof entranceFrame>,geo:Geography) {
  const {fx,fz,local}=entrance
  const {half,depth}=kuStationOne
  const front:Normal=[fx,0,fz]
  const span=half-.12,landing=local(0,.13,0)[1]
  const forecourt=(u:number,v:number):Vertex=>{
    const [x,,z]=local(u,0,v)
    return [x,stationApronY(u,v,landing,(px,pz)=>geo.meshHeight(px,pz)),z]
  }
  const stone=new Color('#9b968a'),tactile=new Color('#dab237')
  for(let i=0;i<16;i++) {
    const l=-span+2*span*i/16,r=l+span/8
    for(const [a,b] of [[0,.41],[.41,.81],[.81,.88],[.88,kuStationOne.apron]]) {
      batch.quad(forecourt(l,a),forecourt(r,a),forecourt(r,b),forecourt(l,b),
        a===.41 ? tactile : stone,up,a===.41 ? 9 : 8,0,r-l,b-a)
    }
  }
  // The surveyed slope falls across the station. Close the exposed edges down to grade.
  for(const side of [-1,1]) {
    const u=side*span
    for(const [a,b] of [[-depth,0],[0,.88],[.88,kuStationOne.apron]]) {
      const p=a<0 ? local(u+side*.08,.71,a) : forecourt(u,a),q=a<0 ? local(u+side*.08,.71,b) : forecourt(u,b)
      const low=(v:Vertex):Vertex=>[v[0],Math.min(v[1],geo.meshHeight(v[0],v[2]))-.22,v[2]]
      const high=(v:Vertex):Vertex=>[v[0],Math.max(v[1],geo.meshHeight(v[0],v[2])+.24),v[2]]
      batch.quad(low(p),low(q),high(q),high(p),stone,[side*fz,0,-side*fx],21)
    }
    batch.quad(local(u+side*.006,-3.5,-depth),local(u+side*.006,-3.5,0),local(u+side*.006,.706,0),local(u+side*.006,.706,-depth),frame,[-side*fz,0,side*fx],6)
  }
  batch.quad(local(-half,-3.41,-depth+.08),local(half,-3.41,-depth+.08),
    local(half,-.94,-depth+.08),local(-half,-.94,-depth+.08),new Color('#222827'),front,6)
  batch.quad(local(-half,-.98,-depth+.04),local(half,-.98,-depth+.04),local(half,.72,-depth+.04),local(-half,.72,-depth+.04),stone,front,21)
  batch.quad(local(-half,.72,-depth),local(half,.72,-depth),local(half,2.74,-depth),local(-half,2.74,-depth),glass,front,22,.35)
  const header=new Wall(batch,local(-half,0,.34),local(half,0,.34),front,3.2)
  header.fixture(0,2*half,2.20,2.78,-.22,0,bronze)
  header.fixture(half-1.38,half+1.38,2.13,2.77,-.04,.02,frame)
  header.fixture(-.19,2*half+.19,2.78,2.89,-depth-.65,.18,red)
  const ridge=3.24
  for(const side of [-1,1]) {
    const u=side*half
    const normal:Normal=[side*fz,0,-side*fx]
    const wall=new Wall(batch,local(u,0,.34),local(u,0,-depth),normal,ridge)
    const length=wall.width
    if(side>0) {
      wall.fixture(.21,length,-2.74,.06,-.012,.073,stone,21,1)
      for(const y of [-1.94,-1.47,-1,-.53,-.06]) wall.surface(.22,length,y,y+.026,frame,.082,6)
    }
    wall.fixture(0,length,2.19,2.8,-.13,.09,bronze)
    wall.fixture(0,length,2.67,2.75,-.05,.13,red)
    for(let i=0;i<6;i++) {
      const a=length*i/6,b=length*(i+1)/6
      wall.fixture(a,a+.066,.68,2.26,-.05,.069,red)
      wall.translucentPane(glazing,a+.066,b,.72,2.19,glass,.01,.26)
      for(const y of [.98,1.44,1.93]) wall.surface(a,b,y,y+.026,bronze,.065,6)
      for(let j=0;j<5;j++) wall.surface(a+j*.23,a+j*.23+.024,2.27,2.65,red,.096,6)
    }
    wall.fixture(length-.08,length,.68,2.26,-.08,.06,bronze)
    wall.fixture(0,length,.70,.77,-.13,.13,steel)
    const e=u+side*.23
    batch.quad(local(0,ridge,.55),local(e,2.90,.55),local(e,2.9,-depth-.34),local(0,ridge,-depth-.34),roof,up,6)
    for(let i=0;i<=9;i++) {
      const d=.55-i*(depth+.89)/9
      batch.quad(local(0,ridge+.015,d),local(e,2.92,d),local(e,2.92,d-.032),local(0,ridge+.015,d-.032),steel,up,6)
    }
  }
  header.face([[-.23,2.89],[2*half+.23,2.89],[half,ridge],[half,ridge]],.21,roof)
  batch.quad(local(-half,2.77,.34),local(half,2.77,.34),local(half,2.77,-depth),local(-half,2.77,-depth),roof,down,6)
}

// Endpoints land inside the two mapped wings. The pavement remains open underneath.
export function stationGlassLink(batch:GeometryBatch) {
  const a:Vertex=[...stationLinkA],b:Vertex=[...stationLinkB]
  const length=Math.hypot(b[0]-a[0],b[2]-a[2])
  const normal:Normal=[(a[2]-b[2])/length,0,(b[0]-a[0])/length]
  const face=new Wall(batch,a,b,normal,stationLinkHeight)
  const h=stationLinkHeight,depth=stationLinkDepth
  face.fixture(0,length,0,h,-depth,0,glass,22,.37)
  face.fixture(0,length,0,.28,-depth-.12,.12,steel)
  face.fixture(0,length,h-.32,h+.04,-depth-.12,.12,roof,21)
  face.fixture(0,length,.28,1.29,-depth,.02,new Color('#93b2b8'),22,.47)
  const back=(p:Vertex):Vertex=>[p[0]-normal[0]*depth,p[1],p[2]-normal[2]*depth]
  batch.quad(a,b,back(b),back(a),frame,down,6)
  for(const d of [0,-depth]) {
    for(let i=0;i<=14;i++) {
      const u=i*length/14
      face.fixture(u-.031,u+.031,.21,h-.21,d-.079,d+.082,steel)
    }
    for(const y of [1.29,1.62,3.9,6.93]) face.fixture(0,length,y,y+.054,d-.052,d+.053,steel)
  }
}

export function stationLyceumFront(batch:GeometryBatch,wall:Wall,sign:number) {
  const {width:w,height:h}=wall
  const {left,right,head}=lyceumPorch
  const stone=new Color('#c4bbad'),shadow=new Color('#766f66'),pale=new Color('#d4cbbf')
  const base=-1.54
  wall.surface(0,left,base,head,stone,0,21,1)
  wall.surface(right,w,base,head,stone,0,21,1)
  wall.surface(0,w,head,h,stone,0,21,1)
  drawLyceumLobby(batch,wall)
  drawLyceumLobby(batch,wall.raisedBy(lyceumThird-lyceumPorch.floor),true)
  for(const x of [left-.15,right]) wall.fixture(x,x+.15,0,head,-.06,.074,pale,21)
  wall.fixture(0,7.04,head,head+.16,-.12,.09,pale,21)
  wall.fixture(7.04,w,3.6,13.67,-.03,.42,stone,21,1)
  for(let y=4.02;y<h-.25;y+=.37) {
    const front=y<13.67 ? .43 : .012
    wall.surface(0,7.04,y,y+.012,shadow,.025,6)
    if(y<13.67) wall.surface(7.04,w,y,y+.012,shadow,front+.022,6)
  }
  for(const u of [2.05,4.78,8.44,11.31,14.18]) {
    for(const floor of [0,1,2]) {
      if(floor===0 && u<7) continue
      const y=.52+floor*3.99
      const d=u>7 && floor>0 ? .43 : .02
      wall.fixture(u-.76,u+.76,y-.08,y+2.63,d-.04,d+.043,shadow,21)
      wall.glass(u-.665,u+.665,y,y+2.56,glass,2,d+.051,.44)
      for(const x of [u-.73,u+.68]) wall.fixture(x,x+.054,y,y+2.56,d+.05,d+.157,pale)
      wall.fixture(u-.78,u+.78,y-.12,y-.025,d,d+.18,pale)
    }
  }
  wall.fixture(7.04,w,13.67,h-.36,-.07,.08,glass,22,.42)
  for(let i=0;i<=9;i++) {
    const u=7.04+i*(w-7.04)/9
    wall.fixture(u-.036,u+.036,13.67,h-.26,0,.15,steel)
  }
  for(const y of [13.68,14.38,16.27]) wall.fixture(7.04,w,y,y+.11,.07,.18,steel)
  wall.signFace(sign,6.19,.58,3.54,h-1.26,.048)
  wall.fixture(0,w,h-.33,h+.015,-.24,.16,pale,21)
}

// The station-facing end of LG-POSCO has three tall blind panels rather than rows of paired windows.
export function stationPoscoEnd(wall:Wall) {
  const {width:w,height:h}=wall
  const stone=new Color('#aaa79c'),ashlar=new Color('#c7c5bb')
  const seam=new Color('#918d82'),recess=new Color('#777971')
  const split=w-11.25
  wall.surface(split,w,0,h,stone,0,21,8)
  for(let bay=0;bay<4;bay++) {
    const a=split*bay/4,b=split*(bay+1)/4
    // The lounge spans the middle window bays. Retain the stone reveals
    // around the actual openings instead of adding an opaque backing.
    if(bay>0) {
      wall.surface(a,b,6.83,h,stone,0,21,8)
      for(const [l,r] of [[a,a+.52],[b-.52,b]]) wall.fixture(l,r,0,6.83,-.48,.08,stone,21,8)
      for(const [lo,hi] of [[0,.74],[3.11,4.46]]) wall.fixture(a+.51,b-.51,lo,hi,-.48,.075,ashlar,21,1)
    } else wall.surface(a,b,0,h,stone,0,21,8)
    for(let i=0;i<5;i++) {
      const y=.74+i*3.72
      if(bay>0 && i<2) {
        for(const x of [a+.45,b-.45,(a+b)/2]) wall.fixture(x-.07,x+.07,y,y+2.37,-.07,.19,ashlar,21)
        for(const t of [0,.79,1.58,2.37]) wall.fixture(a+.5,b-.5,y+t-.029,y+t+.029,-.04,.14,frame)
        continue
      }
      wall.fixture(a+.38,b-.38,y-.16,y+2.52,.01,.11,ashlar,21,1)
      wall.glass(a+.52,b-.52,y,y+2.37,glass,3,.13,.47)
      wall.fixture((a+b)/2-.07,(a+b)/2+.07,y,y+2.37,.12,.19,ashlar,21)
    }
    wall.fixture(a,a+.30,0,h-.48,0,.22,stone,21,8)
  }
  const bay=(w-split)/3
  for(let i=0;i<3;i++) {
    const a=split+i*bay,b=a+bay,mid=(a+b)/2
    for(const [lo,hi] of [[.18,7.38],[8.28,15.39],[16.06,h-.86]]) {
      wall.fixture(a+.18,b-.18,lo,hi,.01,.072,recess,21)
      wall.surface(a+.41,b-.41,lo+.11,hi-.24,ashlar,.086,21,1)
      for(let y=lo+.62;y<hi-.27;y+=.53) wall.surface(a+.41,b-.41,y,y+.014,seam,.101,6)
      if(i===1) {
        for(let y=lo+.35;y<hi-.67;y+=3.59) wall.glass(mid-.26,mid+.26,y,Math.min(y+1.52,hi-.29),glass,3,.118,.25)
      }
    }
  }
  for(let i=0;i<=3;i++) {
    const u=split+i*bay-(i===3?.27:0)
    wall.fixture(u-.23,u+.23,0,h-.5,-.06,.30,stone,21,8)
    for(let y=.11;y<h-.64;y+=.34) wall.fixture(u-.22,u+.22,y,y+.305,.29,.37,stone,21,8)
  }
  for(const y of [7.44,15.41]) {
    wall.fixture(split,w,y,y+.57,.025,.23,stone,21,8)
    wall.fixture(split,w,y+.56,y+.69,.02,.34,ashlar,21)
  }
  wall.fixture(0,w,h-.52,h+.05,-.18,.28,ashlar,21,1)
}
