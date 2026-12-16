import { Color } from 'three'
import { Wall } from './gwanak-facades'
import { anamSign } from './anam-signs'
import { hanaPlazaNormal, hanaPlazaPoint } from './ku-hana-plaza-layout'
import { drawSpreadingPine } from './pruned-pines'
import { tube } from './traffic-fixtures'
import { hanaCampusBoard, hanaRearTread, hanaGsPines, hanaGsAisles, hanaGsBankStairs, hanaGsBase, hanaGsCounter, hanaGsDoor, hanaGsFridges, hanaGsGrade,
  hanaGsPlantBeds, hanaGsRoom, hanaGsSeats, hanaGsStairs, hanaGsTread } from './ku-hana-gs-layout'
import type { GeometryBatch, Normal, Vertex } from './meshes'

const retaining=new Color('#9c9c92')
const cap=new Color('#b6b3a6')
const joints=new Color('#77796f')
const groundTiles=new Color('#9c9a8f')
const storeTiles=new Color('#bfb8a8')
const soil=new Color('#565644')
const hedge=new Color('#555e3a')
const siding=new Color('#222825')
const awning=new Color('#2b7987')
const black=new Color('#282c2b')
const glass=new Color('#607576')
const paper=new Color('#f1eadb')
const shelf=new Color('#b1aba0')
const indoors=new Color('#c9bea7')
const ceiling=new Color('#bfa47f')
const coolerLight=new Color('#d2e7df')
const packets=[paper,new Color('#ad653c'),new Color('#7c8455')]
const down:Normal=[0,-1,0]
const up:Normal=[0,1,0]
const campusNormal:Normal=[-hanaPlazaNormal[0],0,-hanaPlazaNormal[2]]

export function hanaGsShopMesh(batch:GeometryBatch,glazing:GeometryBatch|undefined,ground:(x:number,z:number)=>number,offset:number) {
  const base=hanaGsBase(ground),grade=hanaGsGrade(ground)-base
  const flat=(u:number,d:number,y:number):Vertex=>{
    const [x,z]=hanaPlazaPoint(u,d)
    return [x,base+y,z]
  }
  const frame=new Wall(batch,flat(0,0,0),flat(1,0,0),hanaPlazaNormal,grade+2.7)
  const {left,right,top,landing,treads}=hanaGsStairs
  const door=hanaGsDoor,room=hanaGsRoom

  for(let i=0;i<treads;i++) {
    const near=top+(landing-top)*i/treads,far=top+(landing-top)*(i+1)/treads
    const y=hanaGsTread(i,ground)-base
    frame.fixture(left,right,y-.18,y,near,far,groundTiles,45)
    frame.fixture(left,right,y-.015,y+.006,near+.019,near+.073,cap)
    for(const u of [left+.68,right-.68]) frame.fixture(u-.027,u+.027,y-.006,y+.005,near+.07,far-.04,joints)
  }
  frame.deck(left,right,.005,landing,room.near+.035,groundTiles,45)
  for(const u of [left-.037,right+.037]) {
    const shared=u<left
    let prev:number=top
    let lastY=grade+.34
    for(const [d,y] of [[top+.68,grade+.37],[-13.62,grade+(shared?.78:.39)],[room.near,grade+(shared?1.12:.39)]]) {
      const length=d-prev,side=shared?1:-1
      const wall=frame.segment([u,prev],[u,d])
      wall.face([[0,-.13],[length,-.13],[length,y],[0,lastY]],.006,retaining,21)
      wall.face([[0,lastY],[length,y],[length,y+.085],[0,lastY+.085]],.025,cap,21)
      batch.quad(flat(u,prev,lastY+.084),flat(u,d,y+.084),
        flat(u-side*.16,d,y+.084),flat(u-side*.16,prev,lastY+.084),cap,up,21)
      for(let s=.32;s<length;s+=.72) wall.surface(s,s+.008,.14,y-.031,joints,.01,6)
      prev=d
      lastY=y
    }
  }
  const bank=hanaGsBankStairs
  // The wide treads share the same cross-slope datum with the collision surface.
  const bankStone=new Color('#898884')
  for(let i=0;i<bank.treads;i++) {
    const near=bank.bottom+(bank.top-bank.bottom)*i/bank.treads,far=bank.bottom+(bank.top-bank.bottom)*(i+1)/bank.treads
    const y=hanaRearTread(i,ground)-base
    frame.fixture(bank.left,bank.right,grade-.09,y,near,far,retaining,21)
    frame.deck(bank.left,bank.right,y+.008,near,far,bankStone,21)
    for(let x=bank.left+.92;x<bank.right;x+=.92) frame.deck(x,x+.009,y+.014,near,far,joints,6)
    frame.fixture(bank.left,bank.right,y-.021,y+.017,near,near+.052,cap)
  }
  frame.fixture(bank.left,bank.right,grade-.11,grade+bank.rise,bank.top,room.near,retaining,21)

  const rail=(t:number):Vertex=>flat(bank.left+.058,bank.bottom+(bank.top-bank.bottom)*t,
    hanaRearTread(0,ground)-base+.82+(hanaRearTread(bank.treads-1,ground)-hanaRearTread(0,ground))*t)
  tube(batch,rail(0),rail(1),.027,shelf,.027,8)
  for(const t of [.03,.46,.95]) {
    const [x,y,z]=rail(t)
    tube(batch,[x,y-.84,z],[x,y,z],.019,shelf,.019,7)
  }
  for(const [i,[u,d,h]] of hanaGsPines.entries()) {
    const [x,z]=hanaPlazaPoint(u,d)
    drawSpreadingPine(batch,[x,ground(x,z)+.27,z],h,i+1)
  }
  for(const [a,b,c,d] of hanaGsPlantBeds) {
    const y=ground(...hanaPlazaPoint((a+b)*.5,(c+d)*.5))-base
    frame.fixture(a,b,y-.13,y+.27,c,d,cap,21)
    frame.deck(a+.09,b-.09,y+.28,c+.10,d-.09,soil,0)
    for(let u=a+.30;u<b-.21;u+=.50) {
      for(let v=c+.33;v<d-.26;v+=.62) {
        const variation=Math.sin(u*4.45+v*6.73)
        const high=y+.82+variation*.12
        const shade=hedge.clone().multiplyScalar(.66+variation*.18)
        tube(batch,flat(u,v,y+.25),flat(u,v,high-.19),.38,shade,.43,6)
        tube(batch,flat(u,v,high-.19),flat(u+.09*variation,v,high),.43,shade,.015,6)
      }
    }
  }

  const fascia=new Wall(batch,flat(0,door.at,0),flat(1,door.at,0),campusNormal,2.52)
  const storefrontGlass=new Wall(glazing ?? batch,flat(0,door.at,0),flat(1,door.at,0),campusNormal,2.52)
  fascia.fixture(door.left,door.right,2.21,2.79,-.025,.218,siding)
  for(const [a,b] of [[door.left+.24,12.52],[14.96,door.right-.22]]) {
    fascia.fixture(a,b,2.38,2.52,.216,.246,awning)
    fascia.surface(a,b,2.36,2.40,paper,.25,6)
  }
  fascia.signFace(anamSign('hanaGsCampus',offset),2.06,.45,13.75,2.48,.255)
  // Pale blue light strips run continuously under the two dark fascia panels.
  for(const [a,b] of [[door.left+.24,12.52],[14.96,door.right-.22]]) {
    fascia.surface(a,b,2.397,2.506,coolerLight,.253,6)
    for(const u of [a+.68,a+1.36]) fascia.surface(u,u+.012,2.37,2.52,siding,.255,6)
  }
  const canopyStart=-10.02,canopyEnd=-11.15
  const canopyY=(t:number)=>2.27-.22*t*t
  for(let i=0;i<7;i++) {
    const a=i/7,b=(i+1)/7,d=canopyStart+(canopyEnd-canopyStart)*a,e=canopyStart+(canopyEnd-canopyStart)*b
    const y=canopyY(a),z=canopyY(b)
    batch.quad(flat(door.left,d,y),flat(door.right,d,y),flat(door.right,e,z),flat(door.left,e,z),
      awning,[0,.9,-.44],6)
    for(let u=door.left+.16;u<door.right;u+=1.10) {
      batch.quad(flat(u,d,y+.012),flat(u+.036,d,y+.012),flat(u+.036,e,z+.012),flat(u,e,z+.012),
        siding,[0,.9,-.44],6)
    }
  }
  for(const [a,b] of [[door.left,door.openLeft],[door.openRight,door.right]]) {
    storefrontGlass.surface(a,b,.18,2.22,glass,.038,38,.27)
    fascia.fixture(a,b,1.14,1.255,.027,.059,awning)
  }
  for(const u of [door.left,11.49,door.openLeft,door.openRight,15.93,door.right]) {
    fascia.fixture(u-.028,u+.028,.02,2.23,.009,.084,black)
  }
  for(const u of [door.openLeft+.047,door.openRight-.048]) {
    frame.side(u,.106,2.02,door.at+.048,door.at+1.08,u<door.openLeft+.20?-1:1,glass,22,1.65)
    frame.fixture(u-.029,u+.029,.057,2.10,door.at+1.066,door.at+1.114,black)
    frame.fixture(u-.028,u+.028,1.00,1.21,door.at+.97,door.at+1.044,paper)
    for(const y of [.10,2.046]) frame.fixture(u-.027,u+.027,y,y+.058,door.at+.052,door.at+1.10,black)
  }
  fascia.fixture(door.left,door.right,2.15,2.24,.00,.084,siding)
  fascia.surface(10.59,11.25,.21,1.58,awning,.063,6)
  // The window posters sit outside the glass, clear of the open centre aisle.
  for(const [x,y,w,h,tint] of [[11.42,.58,.78,.52,glass],[15.11,.72,.79,.49,siding],
    [16.15,.58,.65,.66,awning]] as const) {
    fascia.surface(x,x+w,y,y+h,tint,.067,6)
    fascia.surface(x+.05,x+w-.05,y+.055,y+.19,paper,.071,6)
    for(let j=0;j<4;j++) {
      const p=x+.08+j*(w-.12)/4
      fascia.surface(p,p+.077,y+.22,y+h-.09,packets[j%packets.length],.075,6)
    }
  }
  // The freestanding Pilates offer is at the shared edge of the two flights.
  const {u,d,width,height}=hanaCampusBoard
  const foot=ground(...hanaPlazaPoint(u,d))-base+.046
  const board=new Wall(batch,flat(u-width/2,d,foot),flat(u+width/2,d,foot),campusNormal,height)
  board.fixture(-.04,width+.04,0,.112,-.19,.19,siding)
  board.fixture(0,width,.1,height,-.03,.03,black)
  board.surface(.022,width-.022,.15,height-.027,paper,.036,6)
  board.signFace(anamSign('hanaPilatesOffer',offset),width-.095,.42,width/2,height-.385,.049)
  board.surface(.11,width-.11,.79,1.20,joints,.042,6)
  for(let i=0;i<3;i++) board.surface(.18,width-.18,.88+i*.116,.91+i*.116,paper,.051,6)
  for(let i=0;i<4;i++) board.surface(.16,width-.16,.37+i*.091,.39+i*.091,joints,.051,6)
  board.signFace(anamSign('hanaPlazaPilates',offset),width-.12,.085,width/2,.234,.056)

  frame.deck(room.left,room.right,.01,room.near,room.far,storeTiles,45)
  frame.deck(room.left,room.right,2.49,room.near,room.far,ceiling,44,down)
  frame.side(room.left,-.05,2.52,room.near,room.far,1,indoors,21)
  frame.side(room.right,-.05,2.52,room.near,room.far,-1,indoors,21)
  frame.surface(room.left,room.right,-.05,2.53,indoors,room.far,21)
  for(const u of [8.1,11.45,14.74,18.31,21.03]) frame.deck(u,u+.085,2.467,-8.19,-1.91,paper,14,down)
  const [fridgeLeft,fridgeRight,fridgeFront,fridgeBack]=hanaGsFridges
  frame.fixture(fridgeLeft,fridgeRight,.03,2.16,fridgeBack-.066,fridgeBack,black)
  frame.fixture(fridgeLeft,fridgeRight,.03,.16,fridgeFront,fridgeBack,siding)
  frame.fixture(fridgeLeft,fridgeRight,2.04,2.18,fridgeFront,fridgeBack,siding)
  const coldGlass=new Wall(glazing ?? batch,flat(0,fridgeFront,0),flat(-1,fridgeFront,0),campusNormal,2.2)
  for(let u=fridgeLeft+.09;u<fridgeRight-.18;u+=.67) {
    coldGlass.surface(-u-.62,-u,.19,2.045,glass,.015,38,.19)
    frame.fixture(u-.021,u+.021,.12,2.13,fridgeFront-.033,fridgeFront+.018,black)
    frame.fixture(u+.504,u+.536,.91,1.22,fridgeFront-.073,fridgeFront-.027,paper)
    for(const y of [.24,.63,1.01,1.39,1.78]) {
      frame.fixture(u,u+.64,y-.028,y,fridgeFront+.074,fridgeBack,paper)
      frame.fixture(u+.024,u+.62,y-.001,y+.020,fridgeFront+.076,fridgeFront+.119,coolerLight,14)
      for(let j=0;j<4;j++) {
        const at=u+.12+j*.13
        const tint=packets[(j+Math.floor(u*4+y*10))%packets.length]
        frame.round(at,fridgeFront+.25,y,y+.22,.049,.047,tint)
        frame.round(at,fridgeFront+.25,y+.22,y+.249,.034,.032,tint)
      }
    }
  }
  for(const [a,b,c,d] of hanaGsAisles) {
    frame.fixture((a+b)*.5-.036,(a+b)*.5+.036,.07,1.58,c,d,black)
    for(const y of [.10,.40,.71,1.02,1.34]) {
      frame.fixture(a,b,y-.032,y,c,d,shelf)
      for(let v=c+.08;v<d-.12;v+=.21) {
        const swatch=packets[Math.floor((v-c)*5+y*10)%3]
        for(const u of [a+.045,b-.205]) frame.fixture(u,u+.15,y,y+.167,v,v+.14,swatch)
      }
    }
  }
  const [c0,c1,c2,c3]=hanaGsCounter
  frame.fixture(c0,c1,.02,.97,c2,c3,siding)
  frame.fixture(c0-.042,c1+.04,.97,1.045,c2-.052,c3+.05,cap)
  frame.fixture(c1-.47,c1-.16,1.045,1.35,c2+.16,c2+.34,black)
  const [s0,s1,s2,s3]=hanaGsSeats
  frame.fixture(s0,s1,.81,.875,s2,s3,cap)
  for(let u=s0+.36;u<s1-.08;u+=.72) {
    frame.round(u,s3+.26,.018,.42,.075,.071,siding)
    frame.round(u,s3+.26,.42,.46,.23,.23,awning)
  }
}
