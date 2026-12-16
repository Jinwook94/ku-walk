import { Color } from 'three'
import type { Wall } from './gwanak-facades'
import type { GeometryBatch, Normal } from './meshes'
import { siloBooth,siloBoothBench,siloBoothDoor,siloCeiling,siloEntry,siloFloor,siloLanding,siloMachine,
  siloStairs,siloStep,siloStepDepth } from './naks-shop-layout'

const stone=new Color('#a9a79a'), grout=new Color('#777969'), steel=new Color('#8a918e')
const charcoal=new Color('#292b28'), glass=new Color('#536a65'), plaster=new Color('#c4b692')
const rubber=new Color('#3e403d'), yellow=new Color('#dfbb78'), red=new Color('#7e2936')
const wood=new Color('#553b41'), pale=new Color('#e4dfc8'), blue=new Color('#437db0')
const down:Normal=[0,-1,0]

function sillDoor(wall:Wall,glazing:GeometryBatch,left:number,right:number) {
  const pivot=(left+right)*.51,head=2.17,low=siloEntry.floor
  wall.fixture(left-.022,right+.044,head,head+.087,-.055,.105,steel)
  for(const u of [left,right,pivot])wall.fixture(u-.027,u+.019,low,head,-.052,.085,steel)
  wall.translucentPane(glazing,pivot+.026,right-.030,low+.068,head-.025,glass,.032,.31)
  wall.fixture(pivot+.091,pivot+.121,.91,1.17,.082,.116,steel)
  wall.fixture(pivot,right,low+.043,low+.076,.052,.082,steel)
  const open=wall.segment([left+.046,.026],[left+.085,-.83])
  open.translucentPane(glazing,.036,open.width-.029,low+.072,head-.037,glass,.013,.17)
  for(const x of [.024,open.width-.021])open.fixture(x-.019,x+.022,low+.02,head,-.019,.047,steel)
  for(const y of [low+.062,head-.018])open.fixture(.025,open.width-.019,y-.017,y+.018,-.019,.044,steel)
  open.fixture(open.width-.127,open.width-.099,.91,1.17,.037,.066,steel)
}

export function siloEntrance(wall:Wall,offset:number,glazing:GeometryBatch) {
  const w=wall.width,l=w*siloEntry.left,r=w*siloEntry.right
  for(const [a,b] of [[l-.21,l],[r,r+.23]]){
    wall.fixture(a,b,0,2.34,-.036,.137,stone,21,.86)
    for(let y=.23;y<2.21;y+=.295)wall.panel(a,b,y,y+.012,grout,.141)
  }
  wall.fixture(l-.23,r+.28,2.47,2.94,.018,.135,red)
  wall.naksSign('naksSilo',offset,(l+r)*.50,2.715,.161)
  wall.fixture(r+.075,r+.456,.112,1.76,.091,.159,yellow)
  wall.naksSign('naksSiloRate',offset,r+.267,.924,.167)
  for(const u of [l+.042,r-.069]){
    wall.round(u,.13,2.998,3.121,.083,.015,charcoal)
    wall.fixture(u-.014,u+.013,3.09,3.20,-.016,.143,charcoal)
  }
  sillDoor(wall,glazing,l,r)
  wall.deck(l,r,siloEntry.floor,-siloEntry.far,.18,stone,20)
  const a=w*siloStairs.left,b=w*siloStairs.right
  for(let i=0;i<siloStairs.steps;i++){
    const depth=siloStairs.near+siloStepDepth*i,next=depth+siloStepDepth
    const y=siloStep(i),y0=i?siloStep(i-1):siloEntry.floor
    wall.deck(a,b,y,-next,-depth,rubber,20)
    wall.fixture(a,b,y,y0,-depth-.016,-depth+.011,stone,42)
    wall.deck(a,b,y+.009,-depth-.039,-depth+.007,steel,42)
  }
  for(const [edge,side] of [[a,1],[b,-1]]){
    wall.side(edge,siloFloor,2.22,-siloStairs.far,0,side,plaster,42)
    wall.stairRail(edge+(side>0?.062:-.062),-siloStairs.far+.103,-siloStairs.near-.04,siloFloor+.92,siloEntry.floor+.91,steel)
  }
  wall.deck(a,b,2.22,-3.588,.01,stone,42,down)
  wall.fixture(a,b,siloCeiling,2.22,-3.625,-3.588,plaster,42)
  wall.deck(a,b,siloCeiling,-siloStairs.far,-3.588,plaster,42,down)
}

export function siloLowerRoom(wall:Wall,offset:number) {
  const w=wall.width
  for(const area of [siloLanding,siloBooth,siloBoothDoor]){
    const l=w*area.left,r=w*area.right
    wall.deck(l,r,siloFloor,-area.far,-area.near,rubber,20)
    wall.deck(l,r,siloCeiling,-area.far,-area.near,plaster,42,down)
  }
  const a=w*siloLanding.left,b=w*siloLanding.right, door=w*siloBoothDoor.right
  wall.surface(a,door,siloFloor,siloCeiling,plaster,-siloLanding.far,42)
  wall.side(a,siloFloor,siloCeiling,-siloLanding.far,-siloLanding.near,1,plaster,42)
  wall.surface(w*siloStairs.right,b,siloFloor,siloCeiling,plaster,-siloLanding.near,42)
  wall.naksSign('naksSiloHouseRules',offset,w*.213,siloFloor+1.43,-siloLanding.far+.014)
  for(const [near,far] of [[siloBooth.near,siloBoothDoor.near],[siloBoothDoor.far,siloLanding.far]]){
    wall.fixture(b,door,siloFloor,siloCeiling,-far,-near,wood,42)
  }
  wall.fixture(b,door,siloFloor+1.98,siloCeiling,-siloBoothDoor.far,-siloBoothDoor.near,wood,42)
  for(const d of [-siloBoothDoor.near,-siloBoothDoor.far])wall.fixture(b-.023,door+.021,siloFloor,siloFloor+2.04,d-.029,d+.039,steel,42)
  const l=w*siloBooth.left,r=w*siloBooth.right
  wall.side(r,siloFloor,siloCeiling,-siloBooth.far,-siloBooth.near,-1,wood,42)
  wall.surface(l,r,siloFloor,siloCeiling,wood,-siloBooth.far,42)
  wall.fixture(l,r,siloFloor,siloCeiling,-siloBooth.near-.054,-siloBooth.near,wood,42)
  const seat=w*siloBoothBench.left
  wall.fixture(seat,r,siloFloor+.04,siloFloor+.43,-siloBoothBench.far,-siloBoothBench.near,red,42)
  wall.fixture(r-.17,r,siloFloor+.38,siloFloor+.91,-siloBoothBench.far,-siloBoothBench.near,red,42)
  const ml=w*siloMachine.left,mr=w*siloMachine.right,d=-siloMachine.far
  wall.fixture(ml,mr,siloFloor+.06,siloFloor+.73,d,-siloMachine.near,red,42)
  const screen=wall.segment([ml-.13,-siloBooth.near-.105],[mr+.13,-siloBooth.near-.105])
  screen.fixture(0,screen.width,siloFloor+1.04,siloFloor+1.86,-.027,.044,charcoal,42)
  screen.panel(.04,screen.width-.04,siloFloor+1.09,siloFloor+1.81,blue,.052,34)
  screen.naksSign('naksSiloMonitor',offset,screen.width*.5,siloFloor+1.45,.063)
  const controls=wall.segment([ml+.029,d-.014],[mr-.029,d-.014])
  controls.panel(.019,controls.width-.021,siloFloor+.18,siloFloor+.64,charcoal,.019)
  controls.panel(controls.width*.355,controls.width*.644,siloFloor+.36,siloFloor+.564,blue,.024,34)
  for(const fraction of [.16,.25,.75,.84]){
    const u=controls.width*fraction
    for(const y of [.35,.41,.47,.53]){
      controls.panel(u-.018,u+.018,siloFloor+y,siloFloor+y+.026,pale,.028,34)
    }
  }
  wall.fixture(r-.11,r-.065,siloFloor+.77,siloCeiling-.11,-siloBooth.near-.38,-siloBooth.near-.33,blue,34)
  for(const [x,z] of [[w*.219,-5.22],[w*.487,-4.19]]){
    wall.round(x,z,siloCeiling-.103,siloCeiling-.023,.121,.121,charcoal)
    wall.ceilingRing(x,z,siloCeiling-.109,.092,.091,pale,34)
  }
}
