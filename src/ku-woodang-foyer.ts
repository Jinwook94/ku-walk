import { Color } from 'three'
import { Wall } from './gwanak-facades'
import { anamSign } from './anam-signs'
import type { GeometryBatch, Normal, Vertex } from './meshes'
import { lobbyForward, mediaLobbyPoint, woodangLanding, woodangLobbyEntry,
  woodangLobbyFixtures, woodangLobbyFront, woodangLobbyRoom } from './ku-media-lobby-layout'

const wallColor=new Color('#b8b5aa')
const floorStone=new Color('#b1ada0')
const darkStone=new Color('#575954')
const ceiling=new Color('#d4d0c0')
const orangeWood=new Color('#a36846')
const wood=new Color('#624535')
const red=new Color('#703039')
const slate=new Color('#3e4643')
const glass=new Color('#7d9c9e')
const aluminum=new Color('#a5a8a0')
const paper=new Color('#e0e0d6')
const up:Normal=[0,1,0]
const down:Normal=[0,-1,0]
const towardPlaza:Normal=[lobbyForward[2],0,-lobbyForward[0]]

export function woodangFoyerMesh(batch:GeometryBatch,glazing:GeometryBatch|undefined,ground:(x:number,z:number)=>number,signOffset:number) {
  const base=woodangLanding(ground)
  const [left,right,near,far]=woodangLobbyRoom
  const entry=woodangLobbyEntry,f=woodangLobbyFront
  const point=(u:number,d:number,y:number):Vertex=>{
    const [x,z]=mediaLobbyPoint(u,d)
    return [x,y+base,z]
  }
  const room=new Wall(batch,point(0,0,0),point(1,0,0),lobbyForward,5.56)
  room.deck(left,entry.inner,.02,near,far,floorStone,45)
  room.deck(entry.inner-.03,f.u+.30,.023,entry.left,entry.right,floorStone,45)
  const apron=new Wall(batch,point(0,0,0),point(0,1,0),towardPlaza,2.1)
  apron.ramp(f.d-2.7,f.d+2.7,f.u+.15,36.28,.026,ground(...mediaLobbyPoint(36.28,f.d))+.068-base,floorStone)
  // The square inserts in the polished floor sit diagonally between the large tiles.
  for(let u=22.05;u<28.9;u+=2.06) for(let d=-18.75;d<-6.25;d+=2.16) {
    batch.quad(point(u-.13,d,.027),point(u,d-.13,.027),point(u+.13,d,.027),point(u,d+.13,.027),darkStone,up,6)
  }
  room.deck(left,right,5.59,near,far,ceiling,6,down)
  for(const [a,b] of [[near,-17.59],[-8.68,far]]) room.deck(left,right,2.99,a,b,ceiling,6,down)
  for(const [d,side] of [[near,1],[far,-1]] as const) {
    const wall=room.segment([left,d],[entry.inner,d])
    wall.surface(0,wall.width,.01,5.57,wallColor,.006,21)
    wall.fixture(0,wall.width,0,.111,-.05,.05,darkStone)
    wall.surface(0,wall.width,2.94,3.15,slate,.074*side,6)
    for(let u=left+.67;u<entry.inner;u+=1.66) {
      room.deck(u-.085,u+.085,2.979,d+side*.76-.085,d+side*.76+.085,paper,14,down)
    }
  }
  const hallEnd=new Wall(batch,point(left,near,0),point(left,far,0),towardPlaza,5.52)
  hallEnd.surface(0,5.37,0,5.55,wallColor,.003,21)
  hallEnd.surface(9.27,hallEnd.width,0,5.55,wallColor,.003,21)
  hallEnd.surface(5.37,9.27,3.09,5.55,wallColor,.003,21)
  hallEnd.fixture(0,hallEnd.width,2.92,3.10,-.06,.16,slate)
  for(const [u,d] of [[23.8,-17.4],[23.8,-8.8],[27.6,-17.4],[27.6,-8.8]]) {
    room.deck(u-.078,u+.078,2.977,d-.078,d+.078,paper,14,down)
  }

  for(let i=0;i<20;i++) {
    const curve=(t:number)=>22.42-.85*Math.sin(t*Math.PI)
    const t=i/20,v=(i+1)/20,d=near+(far-near)*t,e=near+(far-near)*v
    const section=new Wall(batch,point(curve(t),d,0),point(curve(v),e,0),towardPlaza,5.55)
    section.surface(0,section.width,3.00,4.36,wallColor,.013,21)
    section.fixture(0,section.width,2.91,3.11,-.105,.105,slate)
    section.fixture(0,section.width,4.33,4.41,-.045,.048,paper)
    section.fixture(0,section.width,5.04,5.10,-.061,.064,paper)
    section.fixture(0,.037,4.37,5.07,-.033,.040,paper)
    for(const [u,x] of [[0,section.width],[section.width,0]]) {
      section.face([[u,4.45],[x,4.99],[x,5.035],[u,4.495]],.056,paper)
    }
  }

  // Two inner doors flank the frosted notice panel seen from the lobby.
  const inner=new Wall(batch,point(entry.inner,0,0),point(entry.inner,-1,0),towardPlaza,5.4)
  const innerGlass=new Wall(glazing ?? batch,point(entry.inner,0,0),point(entry.inner,-1,0),towardPlaza,5.4)
  const min=-entry.right,max=-entry.left,a=-entry.middleRight,b=-entry.middleLeft
  for(const u of [min,min+.56,a,b,max-.54,max]) inner.fixture(u-.039,u+.039,.012,3.09,-.035,.058,aluminum)
  for(const y of [.075,2.36,3.05]) inner.fixture(min,max,y-.018,y+.031,-.028,.051,aluminum)
  inner.surface(a,b,.13,1.35,glass,.011,22,1.55)
  innerGlass.surface(a,b,1.35,2.34,glass,.013,38,.24)
  innerGlass.surface(min,max,2.37,3.06,glass,.008,38,.17)
  innerGlass.surface(min,min+.56,.11,2.34,glass,.014,38,.18)
  innerGlass.surface(max-.54,max,.11,2.34,glass,.014,38,.18)
  inner.surface(a+.10,b-.10,1.48,2.04,paper,.043,6)
  inner.surface(a+.18,b-.18,1.61,1.91,slate,.05,6)
  for(const u of [min+.59,max-.59]) {
    inner.side(u,.062,2.32,-1.03,.036,u<13?-1:1,glass,22,1.6)
    inner.fixture(u-.030,u+.031,.024,2.34,-1.06,-1.012,aluminum)
    for(const y of [.065,2.29]) inner.fixture(u-.031,u+.031,y,y+.045,-1.06,.01,aluminum)
    inner.fixture(u-.037,u+.038,.99,1.21,-1.014,-.926,aluminum)
  }
  room.deck(entry.inner-.84,entry.inner-.05,.035,entry.left,entry.right,darkStone,35)

  for(const [a,b,c,d] of woodangLobbyFixtures.slice(1,5)) room.fixture(a,b,.024,2.985,c,d,wallColor,21)
  room.fixture(25.61,28.08,.07,1.02,-19.6,-18.03,orangeWood,44)
  room.fixture(25.56,28.11,1.01,1.09,-19.64,-17.98,wood,44)
  room.fixture(26.02,28.49,.032,2.88,-20.28,-20.12,orangeWood,44)
  room.surface(26.24,27.7,1.02,2.21,glass,-20.073,22,1.54)
  const banner=room.segment([22.39,-18.86],[22.39,-16.19])
  banner.surface(0,banner.width,3.24,5.09,red,.034,6)
  banner.signFace(anamSign('woodangFoyerDonor',signOffset),2.28,.35,banner.width*.50,4.11,.047)
  banner.surface(.13,banner.width-.13,.51,3.18,wood,.024,44)
  banner.surface(.27,banner.width-.27,1.13,2.42,paper,.031,6)

  const board=new Wall(batch,point(26.72,-7.48,0),point(26.72,-8.83,0),towardPlaza,2.44)
  board.fixture(.035,1.32,.45,2.09,-.025,.068,slate)
  board.fixture(.15,1.22,.085,.52,-.19,.045,aluminum)
  board.surface(.107,1.25,.60,1.93,paper,.077,6)
  for(let y=.72;y<1.8;y+=.115) board.surface(.202,1.16,y,y+.016,slate,.080,6)
}
