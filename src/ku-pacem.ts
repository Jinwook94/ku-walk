import { Color } from 'three'
import { anamSign } from './anam-signs'
import { Wall } from './gwanak-facades'
import type { GeometryBatch, Vertex } from './meshes'
import { tube } from './traffic-fixtures'
import {
  hairAndGunDoorway, pacemCeiling, pacemDoorway, pacemEntry, pacemFloor, pacemFurnishings, pacemNormal,
  pacemPoint, pacemRoom, pacemStepHeight, pacemStreetLevel, pacemWindows,
} from './ku-dolchae-ii-layout'

const tile = new Color('#c3c1b5')
const plaster = new Color('#dddcd0')
const concrete = new Color('#b4b2a9')
const tan = new Color('#897664')
const wood = new Color('#977554')
const oak = new Color('#aa8c63')
const edge = new Color('#675a48')
const white = new Color('#e4e2d6')
const curtain = new Color('#ddd9c9')
const coolGlass = new Color('#829c90')
const steel = new Color('#a1a294')
const dark = new Color('#353a34')
const wicker = new Color('#9d8260')
const lamp = new Color('#fbecd6')
const foliage = new Color('#5d7749')
const green = new Color('#779252')
const flowers = ['#faf1cf','#dbaaaf','#f0ccaf','#dfd9ea','#eb928e'].map(tint=>new Color(tint))

export function drawPacemShop(batch:GeometryBatch,storefrontCount:number) {
  const at=(u:number,d:number,y:number):Vertex=>{
    const [x,z]=pacemPoint(u,d)
    return [x,pacemFloor+y,z]
  }
  const wall=new Wall(batch,at(0,0,0),at(1,0,0),pacemNormal,3.6)
  const box=(left:number,right:number,near:number,far:number,low:number,high:number,tint:Color,kind=6,style=0)=>
    wall.fixture(left,right,low,high,-far,-near,tint,kind,style)
  const floor=(left:number,right:number,near:number,far:number,y:number,tint:Color,kind=6)=>
    wall.deck(left,right,y,-far,-near,tint,kind)
  const wallSide=(u:number,a:number,b:number,low:number,high:number,tint:Color)=>{
    box(u-.062,u+.062,a,b,low,high,tint)
  }
  const {left,right,threshold,tread,steps,landing}=pacemEntry
  const entryY=pacemStreetLevel-pacemFloor,roomTop=pacemCeiling-pacemFloor
  box(left,right,-.64,threshold,entryY-.14,entryY,tan,23,4)
  for(let i=0;i<steps;i++) {
    const a=threshold+tread*i,b=a+tread,y=pacemStepHeight(i)-pacemFloor
    box(left,right,a,b,y-.185,y,tile,45)
    box(left+.025,right-.025,a-.012,a+.025,y-.020,y+.019,steel)
  }
  floor(left,right,threshold+tread*steps,landing,0,tile,45)
  const salonNear=hairAndGunDoorway.near,salonFar=hairAndGunDoorway.far
  box(left-.026,left,-.055,salonNear,-.1,3.31,tan,23,1.32)
  box(left-.026,left,salonFar,landing,-.1,3.31,tan,23,1.32)
  box(left-.026,left,salonNear,salonFar,2.16,3.31,tan,23,1.32)
  const salonFrame=wall.segment([left,-salonFar],[left,-salonNear])
  salonFrame.fixture(-.032,.031,-.015,2.16,-.057,.057,wood)
  salonFrame.fixture(salonFrame.width-.031,salonFrame.width+.031,-.015,2.16,-.057,.057,wood)
  salonFrame.fixture(-.032,salonFrame.width+.032,2.084,2.165,-.057,.057,wood)
  salonFrame.signFace(anamSign('hairAndGunSuite',storefrontCount),.42,.21,.46,2.30,.064)
  const directory=wall.segment([left,-.69],[left,-.045])
  directory.signFace(anamSign('sevenColorLanding',storefrontCount),.53,.26,.33,entryY+1.27,.022)
  wallSide(right,.034,pacemDoorway.near,-.10,3.31,plaster)
  wallSide(right,pacemDoorway.far,landing,-.10,3.31,plaster)
  box(left-.04,right+.055,landing-.025,landing+.065,-.09,3.30,plaster)
  floor(left-.12,right+.07,0,landing,3.41,concrete)
  const doorFrame=wall.segment([right,-pacemDoorway.near],[right,-pacemDoorway.far])
  doorFrame.fixture(-.052,.037,-.019,2.15,-.050,.058,wood)
  doorFrame.fixture(doorFrame.width-.031,doorFrame.width+.048,-.019,2.15,-.050,.058,wood)
  doorFrame.fixture(-.041,doorFrame.width+.04,2.085,2.171,-.045,.048,wood)
  const innerLeaf=doorFrame.segment([.035,0],[.035,-.77])
  innerLeaf.glass(.03,.74,.16,2.02,coolGlass,1,.029,.36)
  for(const u of [.028,.737]) innerLeaf.fixture(u-.012,u+.019,.045,2.07,0,.031,wood)
  box(left+.08,left+.121,threshold-.40,landing-.52,entryY+.63,entryY+.674,dark)

  const room=pacemRoom,w=pacemWindows
  floor(room.left,room.right,room.near,room.far,0,tile,45)
  wall.deck(room.left,room.right,roomTop,-room.far,-room.near,concrete,6,[0,-1,0])
  wallSide(room.right,room.near,room.far,0,roomTop,plaster)
  wallSide(room.left,room.near,pacemDoorway.near,0,roomTop,plaster)
  wallSide(room.left,pacemDoorway.far,room.far,0,roomTop,plaster)
  box(room.left,room.right,room.far-.08,room.far+.015,0,roomTop,plaster)
  box(room.left,room.right,room.near-.027,room.near+.034,0,1.075,plaster)
  box(room.left,room.right,room.near-.027,room.near+.034,2.066,roomTop,plaster)
  for (const [a,b] of [[room.left,w[0].left],[w[0].right,w[1].left],[w[1].right,room.right]]) {
    box(a,b,room.near-.029,room.near+.035,1.075,2.066,plaster)
  }
  for (const [i,{left,right}] of w.entries()) {
    box(left-.074,right+.081,room.near-.021,room.near+.22,1.038,1.10,white)
    box(left-.049,right+.057,room.near-.017,room.near+.077,2.019,2.075,white)
    for (const a of [left,right]) box(a-.023,a+.023,room.near-.025,room.near+.075,1.075,2.066,white)
    const curtainEnd=i===0?right:left+.14
    for (let a=i===0?left+.014:left+.02;a<curtainEnd;a+=.105) {
      const d=.14+.035*Math.sin(a*113)
      box(a,a+.051,d,d+.050,.82,2.13,curtain,26)
    }
  }

  const openWindow=wall.segment([w[1].right-.033,-room.near-.01],[w[1].right-.033,-room.near-.42])
  for(const u of [.012,openWindow.width-.017]) openWindow.fixture(u-.01,u+.012,1.107,2.021,-.017,.019,dark)
  for(const y of [1.102,2.015]) openWindow.fixture(.012,openWindow.width-.01,y,y+.024,-.016,.019,dark)
  tube(batch,at(10.73,.07,1.69),at(10.73,.093,1.69),.137,green,.129,6)
  tube(batch,at(10.73,.096,1.692),at(10.727,.101,1.766),.007,dark,.006,5)
  tube(batch,at(10.73,.097,1.692),at(10.782,.102,1.714),.007,dark,.006,5)

  const {table,chairs,cooler,wrapping,shelf,counter,frontCabinet}=pacemFurnishings
  const desk=(l:number,r:number,a:number,b:number,y:number)=>{
    box(l,r,a,b,y-.068,y,oak,47)
    box(l+.055,r-.055,a+.043,b-.043,y-.166,y-.068,wood)
    for(const u of [l+.105,r-.105]) for(const d of [a+.108,b-.108]) {
      tube(batch,at(u,d,.018),at(u,d,y-.108),.039,wood,.028,7)
    }
  }
  desk(table.left,table.right,table.near,table.far,.763)
  desk(wrapping.left,wrapping.right,wrapping.near,wrapping.far,.824)
  desk(counter.left,counter.right,counter.near,counter.far,.915)
  for(const [i,chair] of chairs.entries()) {
    const {left:l,right:r,near:a,far:b}=chair
    desk(l,r,a,b,.439)
    const x=i%2===0?l+.042:r-.042
    box(x-.023,x+.023,a+.037,b-.023,.884,.935,wood)
    for(let d=a+.067;d<b-.045;d+=.071) box(x-.018,x+.018,d,d+.019,.454,.898,wood)
  }

  box(cooler.left,cooler.right,cooler.near,cooler.far,.02,1.98,white)
  box(cooler.left+.02,cooler.right+.034,cooler.near+.027,cooler.far-.04,1.70,1.84,steel)
  const coldFace=wall.segment([cooler.right,-cooler.far+.05],[cooler.right,-cooler.near-.04])
  coldFace.panel(.073,coldFace.width-.064,.28,1.681,coolGlass,.018,22)
  coldFace.fixture(.12,.155,.73,1.29,.022,.067,white)
  coldFace.fixture(.08,coldFace.width-.07,.084,.239,.005,.04,steel,26)
  for(const [a,b] of [[0,.378],[.724,.767],[1.11,1.14]]) box(shelf.left,shelf.right,shelf.near,shelf.far,a,b,wicker,47)
  box(shelf.left+.039,shelf.right,shelf.near,shelf.near+.048,0,1.21,wicker)
  box(shelf.left+.039,shelf.right,shelf.far-.048,shelf.far,0,1.21,wicker)
  box(frontCabinet.left,frontCabinet.right,frontCabinet.near,frontCabinet.far,.025,.605,white)
  box(frontCabinet.left-.025,frontCabinet.right+.025,frontCabinet.near,frontCabinet.far+.052,.606,.642,white)

  for(const d of [1.20,3.13,5.13]) {
    box(room.left+.32,room.right-.22,d-.024,d+.025,roomTop-.046,roomTop-.009,steel)
    for(const u of [10.19,11.14,12.31]) {
      const top=roomTop-.058
      tube(batch,at(u,d,top),at(u,d,top-.13),.052,white,.060,8)
      tube(batch,at(u,d,top-.13),at(u,d,top-.156),.056,lamp,.055,10)
    }
  }

  const bouquet=(u:number,d:number,y:number,seed:number,blooms:number)=>{
    tube(batch,at(u,d,y),at(u,d,y+.185),.064,steel,.086,9)
    for(let i=0;i<blooms;i++) {
      const angle=(seed+i*.618)*Math.PI*2
      const radius=.035+(i%5)*.021
      const du=radius*Math.cos(angle),dd=radius*Math.sin(angle)
      const tip=y+.265+.039*(i%4)
      tube(batch,at(u,d,y+.064),at(u+du,d+dd,tip),.008,foliage,.006,5)
      tube(batch,at(u+du,d+dd,tip-.012),at(u+du,d+dd,tip+.027),.035,flowers[(i+seed)%flowers.length],.024,7)
      if(i%2===0) {
        batch.tri(at(u+du*.35,d+dd*.35,y+.18),at(u+du-.05,d+dd+.046,y+.232),
          at(u+du+.027,d+dd-.013,y+.196),green,[0,1,0],6)
      }
    }
  }
  bouquet(11.26,2.13,.763,3,11)
  bouquet(11.36,2.40,.763,0,7)
  bouquet(11.94,.18,1.11,1,12)
  bouquet(12.42,.16,1.11,3,8)
  bouquet(12.81,1.03,.825,2,9)
  bouquet(12.86,4.09,.767,4,9)
  bouquet(10.31,5.92,.918,1,7)
  for (const [u,d] of [[10.35,.31],[12.36,.33]]) {
    const y=1.91
    tube(batch,at(u,d,roomTop-.035),at(u,d,y+.115),.009,wicker,.009,6)
    tube(batch,at(u,d,y),at(u,d,y+.105),.054,wicker,.080,7)
    for(let i=0;i<5;i++) {
      const du=Math.cos(i*1.21)*.13,dd=Math.sin(i*1.21)*.12
      tube(batch,at(u,d,y+.085),at(u+du,d+dd,y-.12-i*.012),.011,foliage,.019,6)
    }
  }

  const innerNotice=doorFrame.segment([.18,-.09],[1.01,-.09],1.41)
  innerNotice.signFace(anamSign('pacemInteriorDoor',storefrontCount),.60,.22,.44,.22,.028)
}
