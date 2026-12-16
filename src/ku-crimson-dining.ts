import { anamSign } from './anam-signs'
import { Color } from 'three'
import type { Geography } from './geo'
import type { GeometryBatch, Normal, Vertex } from './meshes'
import { Wall } from './gwanak-facades'
import { alumniPoint } from './ku-alumni-hall-layout'
import { tube } from './traffic-fixtures'
import {
  crimsonBench, crimsonCafe, crimsonColumns, crimsonCounters, crimsonEntry, crimsonFirstStair,
  crimsonFloor, crimsonHall, crimsonHallDoor, crimsonKiosks, crimsonPrivateRoom, crimsonSecondStair, crimsonStairOffset,
  crimsonStalls, crimsonTables, crimsonTop, crimsonTurn, crimsonVestibule,
} from './ku-crimson-dining-layout'

const crimson = new Color('#8c3549')
const wine = new Color('#712a3b')
const white = new Color('#eee8de')
const wallTile = new Color('#d4cdc0')
const floor = new Color('#bdb6aa')
const teak = new Color('#a67858')
const darkTeak = new Color('#76523c')
const shadow = new Color('#403b39')
const chairColors = [new Color('#7c7770'),new Color('#9a8478'),new Color('#9b958d')]
const lamp = new Color('#fff1cf')
const black = new Color('#33393b')
const nickel = new Color('#a5a9a7')
const clear = new Color('#68919e')
const ivoryWall = new Color('#dbcdbd')
const green = new Color('#356b52')
const cyan = new Color('#71a6ae')
const redScreen = new Color('#a2314b')
const up:Normal=[0,1,0],down:Normal=[0,-1,0]

export function drawCrimsonDining(batch:GeometryBatch,glazing:GeometryBatch|undefined,geo:Geography,storefrontCount:number) {
  const sign=(key:Parameters<typeof anamSign>[0])=>anamSign(key,storefrontCount)
  const ground=(x:number,z:number)=>geo.meshHeight(x,z)
  const top=crimsonTop(ground),hallY=crimsonFloor(ground)
  const at=(u:number,d:number,y:number):Vertex=>{
    const [x,z]=alumniPoint(u,d)
    return [x,y,z]
  }
  const [ox,oz]=alumniPoint(0,0)
  const normal=(u:number,d:number):Normal=>{
    const [x,z]=alumniPoint(u,d)
    return [x-ox,0,z-oz]
  }
  const front=normal(0,-1),back=normal(0,1),left=normal(-1,0),right=normal(1,0)
  const wall=(u:number,d:number,v:number,e:number,y:number,n:Normal,target=batch)=>
    new Wall(target,at(u,d,y),at(v,e,y),n,3.4)
  const form=wall(0,0,1,0,hallY,front)
  const box=(l:number,r:number,a:number,b:number,low:number,high:number,tint:Color,kind=6,style=1)=>
    form.fixture(l,r,low,high,-b,-a,tint,kind,style)
  const deck=(l:number,r:number,a:number,b:number,y:number,tint:Color,n=up,kind=45)=>
    batch.quad(at(l,a,y),at(r,a,y),at(r,b,y),at(l,b,y),tint,n,kind,0,r-l,b-a)

  const {left:l,right:r,near:a,far:b,door,half,outer}=crimsonEntry
  const apex=at((l+r)*.5,(a+b)*.5,top+3.56)
  const corners=[[l,a],[r,a],[r,b],[l,b]] as const
  for(const [[u,d],[v,e]] of corners.map((point,i)=>[point,corners[(i+1)%4]] as const)) {
    const A=at(u,d,top+1.48),B=at(v,e,top+1.48)
    const dx=B[0]-A[0],dz=B[2]-A[2],span=Math.hypot(dx,dz)
    const n:Normal=[-dz/span*.59,.807,dx/span*.59]
    const roof=glazing ?? batch
    roof.tri(A,B,apex,clear,n,22,.30)
    tube(batch,A,apex,.037,black,.027,8)
    tube(batch,A,B,.039,black,.039,8)
    const edge=wall(u,d,v,e,top,normal((u+v)/2-(l+r)/2,(d+e)/2-(a+b)/2))
    const glazedEdge=wall(u,d,v,e,top,edge.normal,glazing ?? batch)
    if (d===a && e===a) {
      // The new vestibule occupies the opening in the pyramid's low south face.
      for (const [start,end] of [[0,door-half-l],[door+half-l,edge.width]]) {
        edge.fixture(start,end,-.44,.47,-.076,.075,wallTile,21,1)
        glazedEdge.surface(start,end,.47,1.47,clear,.018,22,.32)
        edge.fixture(start,end,.413,.479,-.027,.037,black)
      }
    } else {
      edge.fixture(0,edge.width,-.44,.47,-.076,.075,wallTile,21,1)
      glazedEdge.surface(0,edge.width,.47,1.47,clear,.018,22,.32)
      edge.fixture(0,edge.width,.413,.479,-.027,.037,black)
    }
    for(let i=1;i<7;i++){
      const t=i/7,pu=u+(v-u)*t,pd=d+(e-d)*t,low=at(pu,pd,top+1.48)
      tube(batch,low,apex,.024,black,.021,7)
      if(d!==a || e!==a || Math.abs(pu-door)>half) tube(batch,at(pu,pd,top+.45),low,.025,black,.025,7)
    }
  }
  const vestibule=wall(door-half-.20,outer,door+half+.20,outer,top,front)
  vestibule.fixture(0,vestibule.width,2.27,2.53,-1.62,.104,black)
  vestibule.signFace(sign('crimsonPyramid'),1.47,.218,vestibule.width*.5,2.389,.114)
  for(const side of [door-half-.12,door+half+.12]){
    const wing=wall(side,outer,side,a+.54,top,side<door?left:right)
    const glass=wall(side,outer,side,a+.54,top,wing.normal,glazing ?? batch)
    glass.surface(.03,wing.width-.05,.085,2.28,clear,.03,22,.35)
    wing.fixture(-.025,.044,0,2.33,-.044,.055,black)
    wing.fixture(wing.width-.045,wing.width+.025,0,2.33,-.044,.055,black)
    wing.fixture(0,wing.width,.034,.10,-.031,.047,black)
  }
  deck(door-half-.16,door+half+.16,outer-.33,crimsonFirstStair.near,top,wallTile)
  deck(l+.14,door-half-.16,a,crimsonFirstStair.near,top,wallTile)
  deck(door+half+.16,r-.12,a,crimsonFirstStair.near,top,wallTile)

  const first=crimsonFirstStair,second=crimsonSecondStair
  const turnY=top-first.treads*first.rise
  const below=hallY-top
  const upperForm=wall(0,0,1,0,top,front)
  const stairs=(run:typeof first|typeof second,alongDepth:boolean)=>{
    const interval=alongDepth ? (run.far-run.near)/run.treads : (run.right-run.left)/run.treads
    const start=alongDepth ? run.near : run.left
    for(let i=0;i<run.treads;i++){
      const a=start+i*interval,b=a+interval
      const l=alongDepth?run.left:a,r=alongDepth?run.right:b
      const u=alongDepth?a:run.near,v=alongDepth?b:run.far
      const offset=crimsonStairOffset((l+r)*.5,(u+v)*.5)
      upperForm.fixture(l,r,below-.17,offset,-v,-u,wallTile,45)
      if(alongDepth) upperForm.deck(l,r,offset+.008,-u-.038,-u,shadow,6)
      else upperForm.deck(l,l+.035,offset+.008,-v,-u,shadow,6)
    }
    for(const side of [-1,1]){
      const edge=alongDepth ? (side<0?run.left:run.right) : (side<0?run.near:run.far)
      const point=(span:number,offset:number)=>alongDepth ? at(edge,span,offset) : at(span,edge,offset)
      const end=alongDepth?run.far:run.right
      const y0=alongDepth?top:turnY,y1=alongDepth?turnY:hallY
      for(const rise of [.34,.89]) tube(batch,point(start,y0+rise),point(end,y1+rise),.025,nickel,.025,8)
      for(let i=0;i<=5;i++){
        const t=i/5,d=start+(end-start)*t,y=y0+(y1-y0)*t
        tube(batch,point(d,y),point(d,y+.91),.023,nickel,.021,8)
      }
    }
  }
  stairs(first,true)
  stairs(second,false)
  deck(crimsonTurn.left,crimsonTurn.right,crimsonTurn.near,crimsonTurn.far,turnY,floor)
  for(const [u,n] of [[first.left,right],[first.right,left]] as const){
    const frame=wall(u,first.near,u,crimsonTurn.far,top,n)
    frame.surface(0,frame.width,below-.20,.45,wine,-.032,45)
  }
  const endWall=wall(crimsonTurn.left,crimsonTurn.far,crimsonTurn.right,crimsonTurn.far,top,front)
  endWall.surface(0,endWall.width,below-.2,.31,crimson,0,45)
  const inSecond=wall(second.left,second.near,second.right,second.near,hallY,back)
  const outSecond=wall(second.left,second.far,second.right,second.far,hallY,front)
  for(const face of [inSecond,outSecond]) face.surface(0,face.width,-.17,4.10,crimson,0,45)
  deck(second.left+.58,second.right,second.near,second.far,turnY+2.34,white,down)
  for(const u of [-2.55,-.04,1.9]) deck(u-.115,u+.115,second.near+.27,second.far-.21,turnY+2.322,lamp,down,41)

  const lobby=crimsonVestibule,room=crimsonHall
  deck(lobby.left,lobby.right,lobby.near,lobby.far,hallY,floor)
  deck(lobby.left,lobby.right,lobby.near,lobby.far,hallY+room.height,white,down)
  box(lobby.left-.12,lobby.left,crimsonSecondStair.far,lobby.far,0,room.height,crimson,45)
  box(lobby.left,lobby.right,lobby.near-.12,lobby.near,0,room.height,ivoryWall,45)
  box(lobby.right,lobby.right+.12,lobby.near,lobby.far,0,room.height,crimson,45)
  const lobbySide=wall(lobby.right-.013,lobby.near,lobby.right-.013,lobby.far,hallY,left)
  lobbySide.signFace(sign('crimsonDining'),3.40,.84,lobbySide.width*.51,1.74,.014)
  const entranceWall=wall(room.left,room.near,room.right,room.near,hallY,back)
  entranceWall.surface(0,crimsonHallDoor.left-room.left,0,room.height,crimson,0,45)
  entranceWall.surface(crimsonHallDoor.right-room.left,entranceWall.width,0,room.height,crimson,0,45)
  entranceWall.fixture(crimsonHallDoor.left-room.left,crimsonHallDoor.right-room.left,2.39,room.height,-.066,.11,teak)
  for(const u of [crimsonHallDoor.left,crimsonHallDoor.right])
    box(u-.038,u+.038,room.near-.09,room.near+.09,0,2.46,black)
  deck(room.left,room.right,room.near,room.far,hallY,floor)
  deck(room.left,room.right,room.near,room.far,hallY+room.height,white,down)
  box(room.left-.14,room.left,room.near,room.far,0,room.height,wine,45)
  box(room.right,room.right+.14,room.near,room.far,0,room.height,wallTile,45)
  box(room.left,room.right,room.far,room.far+.11,0,room.height,wallTile,45)
  for(const u of [6.52,12.48,18.43,24.39,30.34,36.29,42.20]) {
    deck(u-.40,u+.40,1.14,20.24,hallY+room.height-.013,lamp,down,41)
    for(let d=2.17;d<20;d+=2.26)
      deck(u+.79,u+.98,d,d+.18,hallY+room.height-.031,white,down,41)
  }

  for(const u of [8.68,13.38,18.08,22.78,27.48,32.18,36.88]) {
    const d=8.35
    const y=hallY+room.height
    tube(batch,at(u,d,y-.26),at(u,d,y),.009,nickel,.009,6)
    tube(batch,at(u,d,y-.44),at(u,d,y-.26),.194,white,.069,16)
    for(let edge=0;edge<16;edge++) {
      const a=edge*Math.PI/8,b=(edge+1)*Math.PI/8
      const rim=(angle:number)=>at(u+Math.cos(angle)*.183,d+Math.sin(angle)*.183,y-.442)
      batch.tri(at(u,d,y-.442),rim(a),rim(b),lamp,down,41)
    }
  }

  function kiosk(d:number) {
    box(2.64,3.14,d-.215,d+.215,0,.12,nickel)
    box(2.69,2.98,d-.184,d+.184,.12,1.61,white)
    const screen=wall(3.003,d-.185,3.003,d+.185,hallY,right)
    screen.fixture(.011,.360,1.03,1.598,-.042,.048,black)
    screen.surface(.045,.321,1.067,1.556,white,.057,41)
    for(const [y,tint] of [[1.14,redScreen],[1.29,green],[1.42,cyan]] as const) screen.surface(.064,.303,y,y+.063,tint,.061,41)
  }
  crimsonKiosks.forEach(kiosk)
  for(const [u,d] of crimsonColumns){
    box(u-.26,u+.26,d-.26,d+.26,0,2.36,darkTeak,46,2.7)
    box(u-.29,u+.29,d-.29,d+.29,2.35,room.height,white,45)
    const face=wall(u+.262,d-.205,u+.262,d+.205,hallY,right)
    face.fixture(.01,.398,1.0,1.92,-.024,.055,black)
    face.surface(.032,.378,1.03,1.89,green,.064,41)
  }

  for(const [i,{center,sign:key}] of crimsonStalls.entries()){
    const c=crimsonCounters[i]
    box(c.left,c.right,c.near,c.far,0,.97,white,45)
    box(c.left-.08,c.right+.08,c.near-.082,c.far+.073,.96,1.018,wallTile,45)
    const bar=wall(c.left,c.near,c.right,c.near,hallY,front)
    bar.surface(.05,bar.width-.05,.81,.862,lamp,.018,41)
    const photographed=key==='crimsonPho' || key==='crimsonTokyo'
    const panel=wall(c.left,c.near+.36,c.right,c.near+.36,hallY,front)
    if(photographed) {
      bar.surface(.04,bar.width-.04,.075,.81,wallTile,.011,45,2.4)
      bar.signFace(sign('crimsonReturn'),.47,.13,1.22,.929,.018)
      bar.signFace(sign('crimsonPickup'),.51,.13,bar.width-.47,.929,.018)
      const fascia=wall(c.left,c.near+.32,c.right,c.near+.32,hallY,front)
      fascia.fixture(0,fascia.width,2.061,2.17,-.022,.102,white)
      fascia.surface(.04,fascia.width-.04,2.173,2.199,lamp,.088,41)
      const shelfLeft=c.left+.11,shelfRight=c.left+1.24
      for(const u of [shelfLeft,shelfRight]) for(const d of [c.near+.19,c.near+.65])
        box(u-.018,u+.018,d-.018,d+.018,1.015,1.92,nickel)
      for(const y of [1.024,1.315,1.61,1.903])
        box(shelfLeft,shelfRight,c.near+.17,c.near+.67,y,y+.027,shadow)
    } else {
      for(let u=.18;u<bar.width;u+=.18) bar.surface(u-.008,u+.008,.14,.81,darkTeak,.011,6)
    }
    box(c.left,c.right,c.near+.34,c.far,1.96,2.12,nickel)
    panel.surface(0,panel.width,2.115,room.height,white,0,45)
    const width=key==='crimsonTokyo' ? 1.79 : 2.63
    if(photographed) panel.signFace(sign(key),width,.455,panel.width*.708,2.428,.112)
    else panel.signFace(sign(key),width,.40,panel.width*.52,2.39,.031)
    box(c.left-.10,c.left+.10,c.near,c.far,0,room.height,wallTile,45)
    box(c.right-.095,c.right+.095,c.near,c.far,0,room.height,wallTile,45)
    box(center-1.53,center-.20,18.82,19.44,0,.84,nickel)
    box(center+.22,center+1.74,19.29,19.97,.14,1.31,nickel)
    box(center-.64,center+.24,19.33,19.79,1.53,2.18,shadow)
    for (const u of [center-.77,center+.63]) deck(u-.22,u+.22,17.03,17.27,hallY+room.height-.046,lamp,down,41)
  }

  const privateRoom=crimsonPrivateRoom
  box(privateRoom.left-.055,privateRoom.left+.055,privateRoom.near,privateRoom.doorNear,0,room.height,white,45)
  box(privateRoom.left-.055,privateRoom.left+.055,privateRoom.doorFar,privateRoom.far,0,room.height,white,45)
  box(privateRoom.left,privateRoom.right,privateRoom.far-.051,privateRoom.far+.051,0,room.height,crimson,45)
  const cafe=crimsonCafe
  box(cafe.left,cafe.right,cafe.near,cafe.far,0,.99,teak,46)
  box(cafe.left-.03,cafe.right+.03,cafe.near-.035,cafe.far+.025,.99,1.062,white,45)
  box(cafe.left+.85,cafe.right-.12,cafe.near+.52,cafe.near+1.22,1.063,1.58,nickel)
  const cafePanel=wall(cafe.right,cafe.near,cafe.right,cafe.far,hallY,right)
  cafePanel.fixture(0,cafePanel.width,2.15,2.60,-.045,.083,crimson)
  cafePanel.signFace(sign('crimsonCafe'),2.43,.392,cafePanel.width*.52,2.374,.087)

  for(const [i,{u,d,length,chairs}] of crimsonTables.entries()){
    const tabletop=length*.5
    box(u-tabletop,u+tabletop,d-.41,d+.41,.724,.771,teak)
    for(const du of [-tabletop+.14,tabletop-.14]) for(const dd of [-.29,.29])
      box(u+du-.029,u+du+.029,d+dd-.027,d+dd+.027,0,.73,black)
    for(const side of [-1,1]) for(let j=0;j<chairs;j++){
      const x=u-tabletop+length*(j+.5)/chairs,z=d+side*.626
      const tint=chairColors[(i+j)%chairColors.length]
      box(x-.203,x+.203,z-.157,z+.157,.407,.483,tint)
      box(x-.211,x+.211,z+side*.17-.035,z+side*.17+.035,.45,.84,tint)
      for(const sign of [-1,1]){
        const x0=x+sign*.144
        box(x0-.017,x0+.017,z-.112,z-.083,0,.427,black)
        box(x0-.017,x0+.017,z+.092,z+.121,0,.427,black)
      }
    }
  }
  box(crimsonBench.left,crimsonBench.right,crimsonBench.near,crimsonBench.far,.33,.49,darkTeak)
  box(crimsonBench.left,crimsonBench.right,crimsonBench.near,crimsonBench.near+.091,.46,.84,crimson)
}
