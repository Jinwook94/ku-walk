import { Color } from 'three'
import type { Wall } from './gwanak-facades'
import type { GeometryBatch, Normal } from './meshes'
import { bukBench, bukCeiling, bukDoor, bukEntry, bukFirst, bukFloor, bukHalf, bukHall, bukRise, bukRoom,
  bukSecond, bukService, bukStreet, bukTables, bukTop, bukTurn } from './naks-bukgyeong-layout'

const plaster=new Color('#d4c8b8'), terrazzo=new Color('#736b61'), metal=new Color('#7b7772')
const steel=new Color('#98918a'), red=new Color('#9e241c'), yellow=new Color('#d6b525')
const oak=new Color('#916039'), upholstery=new Color('#5d2527'), chalk=new Color('#e9e3dc')
const tile=new Color('#a3a09a'), glass=new Color('#9babab'), black=new Color('#38332b')
const light=new Color('#f3eadd'), chrome=new Color('#bdb7a9')
const down:Normal=[0,-1,0]

export function bukSideEntry(wall:Wall,offset:number,glazing:GeometryBatch) {
  const {left,right,floor,lintel}=bukEntry
  wall.panel(.02,3.31,2.81,3.55,yellow,.225)
  wall.panel(.02,3.31,.24,2.81,yellow,.100)
  wall.naksSign('naksDuckCorner',offset,1.67,3.16,.245)
  wall.panel(left-.075,left+.03,.20,lintel,metal,.103)
  wall.panel(right-.04,right+.065,.26,lintel,metal,.103)
  wall.panel(left-.075,right+.065,lintel-.067,lintel+.031,metal,.103)
  wall.deck(left,right,floor,-bukEntry.far,-bukEntry.near,terrazzo,20)
  const entryLeaf=wall.segment([right-.04,-.03],[right-.17,-.92])
  entryLeaf.translucentPane(glazing,.036,entryLeaf.width-.041,floor+.09,2.73,glass,.004)
  for(const u of [.018,entryLeaf.width-.021])entryLeaf.fixture(u-.018,u+.019,floor,2.77,-.018,.024,metal)
  for(const y of [floor+.045,2.741])entryLeaf.fixture(.005,entryLeaf.width-.006,y-.036,y+.035,-.025,.024,metal)
  entryLeaf.fixture(entryLeaf.width-.14,entryLeaf.width-.106,1.07,1.43,.025,.082,chrome)
  wall.side(right,floor,lintel,-bukTurn.far,0,-1,plaster,42)
  wall.side(left,floor,3.38,-bukFirst.far,0,1,plaster,42)
  wall.side(bukSecond.left,bukHalf,bukCeiling,-bukTurn.far,-bukTop.near,1,plaster,42)
  wall.side(bukTurn.right,bukHalf,bukCeiling,-bukTurn.far,-bukTurn.near,-1,plaster,42)
  wall.surface(bukTurn.left,bukTurn.right,floor,bukCeiling,plaster,-bukTurn.far,42)
  wall.deck(bukTurn.left,bukTurn.right,bukHalf,-bukTurn.far,-bukTurn.near,terrazzo,20)
  wall.deck(bukTop.left,bukTop.right,bukFloor,-bukTop.far,-bukTop.near,terrazzo,20)
  wall.deck(bukTop.left,bukTop.right,bukCeiling,-bukTop.far,-bukTop.near,chalk,42,down)
  for(const [flight,base,direction,rail] of [[bukFirst,floor,1,bukFirst.left],[bukSecond,bukHalf,-1,bukSecond.right]] as const) {
    for(let i=0;i<flight.steps;i++) {
      const d=direction>0?flight.near+i*flight.tread:flight.far-(i+1)*flight.tread
      const height=base+(i+1)*bukRise
      wall.fixture(flight.left,flight.right,height-bukRise,height,-d-flight.tread,-d,terrazzo,20)
      wall.deck(flight.left,flight.right,height+.007,-d-.028,-d,metal,42)
      if(i%2===0)wall.fixture(rail-.021,rail+.021,height,height+.89,-d-.13,-d-.087,steel,42)
      const backY=height+.90+(direction>0?bukRise:0),frontY=height+.90+(direction<0?bukRise:0)
      wall.ramp(rail-.028,rail+.028,-d-flight.tread,-d,backY,frontY,metal)
    }
  }
  wall.segment([bukTop.right,-bukTop.near],[bukTop.left,-bukTop.near])
    .surface(0,bukTop.right-bukTop.left,bukFloor,bukCeiling,plaster,0,42)
  wall.side(bukTop.right,bukFloor,bukCeiling,-bukTop.far,-bukTop.near,-1,plaster,42)
  wall.side(bukTop.left,bukFloor,bukCeiling,-bukDoor.near,-bukTop.near,1,plaster,42)
  wall.side(bukTop.left,bukFloor,bukCeiling,-bukTop.far,-bukDoor.far,1,plaster,42)
  // Gray service door and the open, sign-covered red restaurant door.
  wall.panel(bukTop.left+.32,bukTop.right-.085,bukFloor+.014,bukFloor+2.07,steel,-bukTop.near-.041)
  wall.fixture(bukTop.right-.20,bukTop.right-.157,bukFloor+1.02,bukFloor+1.07,-bukTop.near-.115,-bukTop.near-.054,chrome,42)
  const portal=wall.segment([bukTop.left,-bukDoor.near],[bukTop.left,-bukDoor.far])
  for(const x of [.015,portal.width-.018])portal.fixture(x-.034,x+.034,bukFloor,bukFloor+2.15,-.041,.044,red,42)
  portal.fixture(0,portal.width,bukFloor+2.10,bukFloor+2.19,-.041,.041,red,42)
  portal.deck(0,portal.width,bukFloor,-.10,.07,terrazzo,20)
  const door=portal.segment([.025,0],[.17,-.89])
  door.fixture(.015,door.width-.014,bukFloor+.012,bukFloor+2.065,-.036,.031,chalk,42)
  door.naksSign('naksBukgyeongDoor',offset,door.width*.5,bukFloor+1.06,.044)
  door.naksSign('naksBukgyeongDoor',offset,door.width*.5,bukFloor+1.06,-.049,false,true)
  door.fixture(door.width-.10,door.width-.06,bukFloor+1.00,bukFloor+1.08,.03,.077,chrome,42)
}

export function bukDiningRoom(wall:Wall,offset:number) {
  for(const {left,right,near,far} of [bukStreet,bukRoom,bukHall]) {
    wall.deck(left,right,bukFloor,-far,-near,tile,20)
    wall.deck(left,right,bukCeiling,-far,-near,chalk,42,down)
    for(let u=left+.60;u<right;u+=.60)wall.deck(u-.003,u+.003,bukFloor+.006,-far,-near,metal,6)
    for(let d=near+.60;d<far;d+=.60)wall.deck(left,right,bukFloor+.006,-d-.003,-d+.003,metal,6)
  }
  wall.surface(bukStreet.left,bukRoom.right,bukFloor,bukCeiling,chalk,-bukStreet.far,42)
  wall.side(bukRoom.right,bukFloor,bukCeiling,-bukRoom.far,-bukRoom.near,-1,plaster,42)
  wall.surface(bukRoom.left,bukRoom.right,bukFloor,bukCeiling,plaster,-bukRoom.near,42)
  wall.side(bukStreet.right,bukFloor,bukCeiling,-bukRoom.near,-bukHall.far,-1,plaster,42)
  wall.surface(bukHall.left,bukHall.right,bukFloor,bukCeiling,plaster,-bukHall.far,42)
  wall.segment([bukHall.right,-bukHall.near],[bukHall.left,-bukHall.near]).surface(0,bukHall.right-bukHall.left,bukFloor,bukCeiling,plaster,0,42)
  wall.side(bukHall.right,bukFloor+2.16,bukCeiling,-bukDoor.far,-bukDoor.near,-1,plaster,42)
  wall.side(bukStreet.left,bukFloor,bukFloor+.88,-bukStreet.far,0,1,oak,42)
  wall.fixture(bukBench.left,bukBench.right,bukFloor+.35,bukFloor+.48,-bukBench.far,-bukBench.near,upholstery,42)
  wall.fixture(bukBench.left,bukBench.left+.144,bukFloor+.47,bukFloor+.89,-bukBench.far,-bukBench.near,upholstery,42)
  for(const {left,right,near,far} of bukTables) {
    wall.fixture(left,right,bukFloor+.714,bukFloor+.755,-far,-near,oak,42)
    for(const x of [left+.073,right-.073])for(const d of [near+.074,far-.074]) {
      wall.fixture(x-.019,x+.019,bukFloor,bukFloor+.72,-d-.021,-d+.021,black,42)
    }
    const center=(left+right)*.5
    for(const d of [near+.14,far-.14])wall.round(center,-d,bukFloor+.754,bukFloor+.785,.095,.082,chalk,chalk,42)
    wall.fixture(center-.083,center+.077,bukFloor+.755,bukFloor+.89,-(near+far)*.5-.071,-(near+far)*.5+.071,chrome,42)
    const chairs = right-left>.78 ? [near+.24,far-.22] : [(near+far)*.5]
    for(const d of chairs) {
      const x=right+.274
      wall.fixture(x-.185,x+.172,bukFloor+.408,bukFloor+.462,-d-.185,-d+.185,black,42)
      wall.fixture(x+.15,x+.19,bukFloor+.63,bukFloor+.82,-d-.168,-d+.168,oak,42)
      for(const a of [x-.15,x+.143])for(const b of [d-.147,d+.151]) {
        wall.fixture(a-.016,a+.018,bukFloor,bukFloor+(a>x?.70:.431),-b-.016,-b+.018,oak,42)
      }
    }
  }
  wall.fixture(bukService.left,bukService.right,bukFloor,bukFloor+.99,-bukService.far,-bukService.near,steel,42)
  wall.fixture(bukService.left,bukService.right,bukFloor+.95,bukFloor+1.02,-bukService.far,-bukService.near,chrome,42)
  wall.fixture(6.14,7.01,bukFloor+1.71,bukFloor+2.58,-10.22,-7.71,oak,42)
  const menu=wall.segment([6.15,-7.96],[6.15,-9.92])
  menu.naksSign('naksBukgyeongMenu',offset,menu.width*.5,bukFloor+2.12,.013)
  for(const u of [1.12,3.02,5.38]) {
    wall.fixture(u-.017,u+.017,bukCeiling-.037,bukCeiling,-12.55,-(u>1.5?5.3:.30),steel,42)
    for(let d=u>1.5?6:1;d<12.45;d+=1.48) {
      wall.round(u,-d,bukCeiling-.15,bukCeiling-.036,.065,.067,light,chrome,34)
    }
  }
}
