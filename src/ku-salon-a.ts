import { Color } from 'three'
import type { anamSign } from './anam-signs'
import { Wall } from './gwanak-facades'
import {
  politicalBankParkingOut, politicalBankParkingPoint, politicalSalonFurniture, politicalSalonMirrors,
  politicalSalonRoom, politicalSalonStairs,
} from './ku-political-lane-layout'
import { kuForecourtAggregate } from './ku-street-materials'
import type { GeometryBatch, Vertex } from './meshes'
import { tube } from './traffic-fixtures'

type Labels=(key:Parameters<typeof anamSign>[0])=>number
const ink=(hex:string)=>new Color(hex)
const white=ink('#ddd8cc'), ceramic=ink('#aba39a'), timber=ink('#ab8e68')
const shade=ink('#302c28'), olive=ink('#857968')
const mirror=ink('#7f9090'), gleam=ink('#e2dece'), lamp=ink('#f2dbac'), woodTrim=ink('#b39a78')
const liquid=['#655477','#bcaec5','#605b49','#a88679','#787347'].map(ink)

export function drawSalonRoom(batch:GeometryBatch,glass:GeometryBatch|undefined,base:number,sign:Labels) {
  const room=politicalSalonRoom,s=politicalSalonStairs
  const {counter,receptionShelves,productIsland,lounge,secondLounge}=politicalSalonFurniture
  const level=s.upper
  const at=(u:number,d:number,h:number):Vertex=>{
    const [x,z]=politicalBankParkingPoint(u,-d)
    return [x,base+h,z]
  }
  const wall=new Wall(batch,at(0,0,0),at(room.right,0,0),[...politicalBankParkingOut],room.soffit)
  wall.deck(room.left,room.right,level,-room.depth,s.inside,ceramic,45)
  wall.deck(room.left,room.right,room.soffit,-room.depth,0,white,20,[0,-1,0])
  wall.side(room.left,level,room.soffit,-room.depth,0,1,olive,20)
  wall.side(room.right,level,room.soffit,-room.depth,0,-1,white,20)
  wall.surface(room.left,room.right,level,room.soffit,white,-room.depth,20)
  wall.surface(room.left,s.entryStart,level,room.soffit,olive,-1.12,20)
  wall.surface(s.entryEnd,room.right,level,room.soffit,olive,-1.12,20)
  wall.surface(s.entryStart,s.entryEnd,level+2.14,room.soffit,olive,-1.12,20)
  for(const [l,r] of [[s.entryStart-.044,s.entryStart+.031],[s.entryEnd-.031,s.entryEnd+.044]]) {
    wall.fixture(l,r,level,level+2.16,-1.18,-1.04,shade,6)
  }
  wall.fixture(s.entryStart,s.entryEnd,level+2.12,level+2.18,-1.18,-1.04,shade,6)
  if(glass) {
    wall.translucentPane(glass,s.entryStart-.59,s.entryStart+.011,level+.069,level+2.10,mirror,-1.085,.20)
  }
  wall.fixture(s.entryStart-.09,s.entryStart-.049,level+.91,level+1.27,-1.071,-1.005,shade,6)
  wall.signFace(sign('politicalSalonReceipt'),1.32,.322,4.69,level+2.26,-1.105)

  const box=(l:number,r:number,b:number,t:number,near:number,far:number,color:Color,kind=20)=>
    wall.fixture(l,r,level+b,level+t,-far,-near,color,kind)
  const p=(u:number,d:number,h:number)=>at(u,d,level+h)
  box(counter.left,counter.right,0,1.08,counter.near,counter.far,white)
  box(counter.left-.043,counter.right+.043,1.06,1.12,counter.near-.043,counter.far+.045,timber)
  box(4.33,4.65,1.13,1.51,2.21,2.30,shade,6)
  box(4.40,4.59,1.09,1.17,2.19,2.36,shade,6)
  const shelfFace=wall.segment([receptionShelves.right,-receptionShelves.near],
    [receptionShelves.right,-receptionShelves.far])
  const shelf= (board:Wall,l:number,r:number,offset:number)=>{
    board.fixture(l,r,level+.16,level+2.03,-.185,.049,timber,20)
    board.surface(l+.021,r-.021,level+.63,level+1.92,white,.057,20)
    for(const [i,h] of [.68,1.08,1.49,1.89].entries()) {
      board.fixture(l+.02,r-.02,level+h-.023,level+h,-.003,.121,gleam,6)
      for(let x=l+.12;x<r-.095;x+=.133) {
        const color=liquid[(i+offset+Math.floor(x*9))%liquid.length]
        board.fixture(x,x+.062,level+h+.006,level+h+.119,.071,.114,color,20)
        board.fixture(x+.012,x+.052,level+h+.119,level+h+.141,.080,.105,timber,6)
      }
    }
  }
  for(const u of [.11,1.25,2.39]) shelf(shelfFace,u,u+.94,1)
  const island=wall.segment([productIsland.left,-productIsland.near],[productIsland.right,-productIsland.near])
  box(productIsland.left,productIsland.right,0,.62,productIsland.near,productIsland.far,timber)
  shelf(island,.04,island.width-.04,3)

  for(const [l,r,d] of [[3.53,4.44,2.04],[4.44,5.49,2.04],[5.49,6.34,2.04]]) {
    box(l,r,2.36,2.53,d,d+.88,shade,6)
    wall.deck(l+.035,r-.036,level+2.352,-d-.849,-d-.037,lamp,19,[0,-1,0])
  }
  for(const [u,d] of [[lounge.left+1.50,lounge.near+1.18],[secondLounge.left+1.68,secondLounge.near+1.10]]) {
    box(u-.61,u+.61,.73,.78,d-.51,d+.51,shade)
    tube(batch,p(u,d,.011),p(u,d,.74),.047,shade)
    tube(batch,p(u,d,.010),p(u,d,.034),.255,shade)
    for(const [du,dd] of [[-.93,-.55],[.95,-.47],[0,.82]]) {
      const cu=u+du, cd=d+dd
      box(cu-.23,cu+.23,.42,.54,cd-.22,cd+.22,shade)
      box(cu-.233,cu+.233,.53,.89,cd+.17,cd+.245,shade)
      for(const dx of [-.20,.20]) {
        box(cu+dx-.019,cu+dx+.019,.04,.51,cd-.195,cd-.149,timber)
        box(cu+dx-.019,cu+dx+.019,.04,.56,cd+.144,cd+.195,timber)
        box(cu+dx-.033,cu+dx+.033,.64,.684,cd-.213,cd+.225,timber)
      }
    }
  }

  for(const d of [5.45,8.42]) {
    box(4.20,room.right,2.61,room.soffit-level,d,d+.25,white)
  }
  box(4.68,12.01,2.65,2.69,7.30,7.37,white)
  for(const u of politicalSalonMirrors) {
    const d=7.65
    box(u-.43,u+.43,.16,2.68,d+.33,d+.42,timber)
    wall.panel(u-.343,u+.343,level+.86,level+2.38,mirror,-d-.321,6)
    wall.face([[u-.343,level+1.01],[u-.343,level+1.23],[u+.343,level+2.05],[u+.343,level+1.84]],
      -d-.316,gleam,6)
    box(u-.39,u+.39,.83,.878,d+.15,d+.405,woodTrim)
    box(u-.33,u+.33,.46,.602,d-.65,d-.16,shade)
    box(u-.33,u+.33,.60,1.16,d-.67,d-.57,shade)
    for(const delta of [-.36,.36]) box(u+delta-.029,u+delta+.029,.61,.816,d-.67,d-.19,shade)
    tube(batch,p(u,d-.40,.035),p(u,d-.40,.56),.058,shade)
    tube(batch,p(u,d-.40,.012),p(u,d-.40,.040),.270,shade)
    tube(batch,p(u,d-.28,2.67),p(u,d-.28,2.49),.017,shade)
    tube(batch,p(u,d-.28,2.53),p(u,d-.28,2.45),.042,gleam)
  }
  const divider=wall.segment([12.51,-5.06],[12.51,-5.87])
  divider.fixture(0,divider.width,level,room.soffit,-.24,.24,timber,20)
  divider.signFace(sign('politicalSalonReceipt'),.73,.259,.39,level+1.52,.248)
}
