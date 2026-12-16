import { Color } from 'three'
import type { Geography } from './geo'
import type { Wall } from './gwanak-facades'
import type { GeometryBatch, Normal, Vertex } from './meshes'
import { darlingCounter, darlingFloor, darlingMachine, darlingNormal, darlingPoint, darlingTables, darlingWidth, rearShop } from './ku-darling-layout'

export const kuDarlingSigns=[
  {artwork:'kuDarlingSteak',text:'달링스테이크',caption:'Cube Steak · Pizza & Beer',background:'#43494d',ink:'#885247',width:8.42,height:1.04},
  {artwork:'kuDarlingPrint',text:'인쇄와 디자인',caption:'02.957.7744 / 7747',background:'#e2deda',ink:'#262528',width:5.28,height:1.12},
  {artwork:'kuDarlingCafe',text:'CAFE DAILY',caption:'Self Café & Pie',background:'#e0dad7',ink:'#242525',width:2.39,height:1.12},
  {text:'달링스테이크',caption:'MEAT IS ALWAYS RIGHT',background:'#394342',ink:'#ca8e76',width:1.00,height:3.56},
  {text:'후문사 厚文社',caption:'인쇄 · 출력 · 제본',background:'#e3c74a',ink:'#292b22',width:.55,height:.72},
  {text:'CAFE DAILY',caption:'120겹파이 · B1',background:'#d4c2df',ink:'#3c2943',width:.51,height:1.55},
  {artwork:'kuDarlingVinyl',background:'#9eb6d2',ink:'#536780',text:'학회지·디자인·기획',caption:'학회 포스터 · 대형칼라출력',width:3.51,height:.81},
  {artwork:'kuDarlingVinyl',background:'#9eb6d2',ink:'#536780',text:'학회행사 진행전문 업체',caption:'인쇄와 디자인은 고객과 함께 성장합니다.',width:1.04,height:.80},
  {artwork:'kuDarlingAddress',background:'#294269',ink:'#f4f1e8',text:'9',caption:'고려대로27길',width:.32,height:.24},
] as const

const color=(paint:string)=>new Color(paint)
const basalt=color('#49423d'), brick=color('#6f4738'), porcelain=color('#d2ccc2')
const frames=color('#3b4140'), clear=color('#465d63'), paper=color('#c6c0ae')
const panel=color('#8eb7bd'), footer=color('#35477e'), granite=color('#938f84')
const lamp=color('#ffd2a1'), dark=color('#272626'), walnut=color('#62503b')
const ceiling=color('#77756a'), wine=color('#95615e'), tube=color('#e3e0d3')
const up:Normal=[0,1,0],down:Normal=[0,-1,0]

function dinerWindow(wall:Wall,left:number,right:number,low:number,high:number) {
  wall.fixture(left-.07,right+.07,low-.10,low+.057,0,.15,porcelain,21)
  wall.surface(left-.075,right+.075,low,high+.075,frames,.025,6)
  wall.glass(left,right,low+.022,high,clear,2,.055,.75)
  wall.panel((left+right)*.5-.021,(left+right)*.5+.021,low,high,porcelain,.074)
  wall.fixture(left-.10,right+.10,high-.030,high+.101,0,.19,porcelain,21)
}

function diningRoom(wall:Wall,low:number,high:number,left:number,right:number) {
  wall.deck(left,right,low-.06,-4.88,0,walnut,6)
  wall.deck(left,right,high+.02,-4.88,0,ceiling,6,down)
  wall.surface(left,right,low-.06,high+.02,dark,-4.87,6)
  for (const edge of [left,right]) wall.fixture(edge-.041,edge+.043,low-.04,high+.02,-4.86,.052,basalt)
  // The accordion leaves sit folded at the left jamb when the window is open.
  for (let i=0;i<5;i++) {
    const x=left+.023+i*.061
    const sash=wall.segment([x,-.09+i*.028],[x+.24,.54+i*.017])
    sash.glass(0,sash.width,low+.05,high-.08,clear,1,.006,.72)
    sash.fixture(0,.03,low,high,-.024,.022,frames)
    sash.fixture(sash.width-.03,sash.width,low,high,-.023,.023,frames)
    sash.fixture(0,sash.width,low,low+.048,-.022,.023,frames)
  }
  wall.fixture(left,right,low+.27,low+.314,-.08,-.029,frames)
  for(const u of [left+.24,(left+right)*.51,right-.24]) wall.fixture(u-.021,u+.021,low,low+.33,-.083,-.027,frames)
  for (const {left:a,right:b,near,far} of darlingTables) {
    const m=(a+b)*.5
    wall.deck(a,b,low+.65,-far,-near,walnut,6)
    wall.fixture(m-.036,m+.036,low,low+.66,-far+.10,-near-.12,frames)
    wall.fixture(a-.30,a-.062,low+.30,low+.39,-far,-near-.075,wine)
    wall.fixture(b+.063,b+.30,low+.30,low+.39,-far,-near-.075,wine)
    for (const [u,v] of [[a+.13,near+.18],[b-.20,near+.35],[m,far-.15]]) {
      wall.fixture(u-.036,u+.036,low+.65,low+.81,-v-.034,-v+.034,paper)
    }
  }
  for(const [u,v] of [[left+.48,1.2],[(left+right)*.5,2.2],[right-.52,1.56],[right-.59,3.17]]) {
    wall.fixture(u-.014,u+.014,high-.33,high,-v-.014,-v+.014,frames)
    wall.fixture(u-.045,u+.045,high-.404,high-.344,-v-.044,-v+.044,lamp)
  }
}

export function kuDarlingWall(wall:Wall,geo:Geography,bottom:number,sign:number) {
  const {width:w,height:h,normal}=wall
  const street=normal[0]>.86 && normal[2]<-.27 && Math.abs(w-darlingWidth)<.14
  const floor=(u:number)=>darlingFloor(u,(x,z)=>geo.meshHeight(x,z))-bottom
  const base=floor(rearShop.door)
  const signBottom=base+2.26,signTop=base+3.27,third=h-2.30
  if (!street) {
    wall.surface(0,w,0,h,brick,0,21,9.36)
    if(w>4) for(const [center,low] of [[w*.28,base+3.53],[w*.62,base+3.53],[w*.72,third],[w*.32,third+.10]]) {
      dinerWindow(wall,center-.49,center+.49,low,low+.97)
    }
    wall.fixture(0,w,h-.19,h,0,.13,basalt,21)
    return
  }
  const [left,right]=[3.88,7.80]
  const lower=signTop+.072,head=base+5.62
  wall.surface(0,w,head,h,basalt,0,21,9.39)
  wall.surface(0,w,signTop,lower,basalt,0,21,9.39)
  wall.surface(0,left,lower,head,basalt,0,21,9.39)
  wall.surface(right,w,lower,head,basalt,0,21,9.39)
  dinerWindow(wall,.36,1.29,lower+.19,head-.20)
  dinerWindow(wall,1.76,2.64,lower+.17,head-.21)
  diningRoom(wall,lower,head,left,right)
  for (const [a,b] of [[.84,2.28],[4.04,4.64],[6.34,8.06]]) {
    dinerWindow(wall,a,b,third,third+1.41)
  }
  wall.fixture(.13,w-.10,head+.049,head+1.16,.01,.29,frames,21)
  wall.signFace(sign,8.26,1.04,w*.50,head+.586,.298)
  const blade=wall.segment([.88,.15],[.88,1.38])
  blade.fixture(.065,1.19,h-4.15,h-.38,-.08,.08,frames)
  blade.signFace(sign+3,.986,3.59,.61,h-2.24,.089)
  blade.signFace(sign+3,.986,3.59,.61,h-2.24,-.085,false,true)
  wall.fixture(0,w,h-.16,h,.01,.15,basalt,21)
  wall.fixture(0,w,signBottom-.033,signTop+.025,0,.24,porcelain,21)
  wall.signFace(sign+1,5.43,1.03,5.19,(signTop+signBottom)*.5,.246)
  wall.signFace(sign+2,2.29,1.03,1.35,(signTop+signBottom)*.5,.246)
  for (const [a,b] of [[0,.20],[2.48,2.66],[7.79,8.12],[9.28,w]]) {
    wall.fixture(a,b,0,signBottom,0,.13,granite,21,2.9)
  }
  wall.entrance(.22,2.48,floor(1.31),signBottom-.023,.72,dark,granite)
  wall.shopfront(.22,2.48,floor(1.31),signBottom-.028,1.21,1.05,frames,clear,-.64)
  wall.ramp(.26,.85,0,.82,signBottom-.062,signBottom-.30,wine)
  const cafe=wall.segment([1.75,.213],[1.75,1.04])
  cafe.fixture(.02,.79,base+3.19,base+4.89,-.044,.052,porcelain)
  cafe.signFace(sign+5,.74,1.62,.40,base+4.05,.06)
  wall.shopfront(8.12,9.28,floor(8.68),signBottom-.035,8.74,.66,frames,clear,.048)
  const annexFloor=floor(8.68)
  wall.fixture(8.15,9.25,annexFloor+.018,annexFloor+.81,.052,.074,panel)
  wall.signFace(sign+7,1.08,.79,8.70,annexFloor+.42,.076)
  wall.signFace(sign+8,.28,.23,7.96,base+1.72,.139)
  const meterCase=color('#a49b83'), meterFace=color('#d5d1bc'), meterDisplay=color('#6a7066')
  for (const [u,y] of [[7.96,base+2.22],[9.34,annexFloor+1.25]]) {
    wall.fixture(u-.13,u+.13,y-.17,y+.17,.133,.22,meterCase)
    wall.fixture(u-.10,u+.10,y-.13,y+.132,.22,.237,meterFace)
    wall.surface(u-.057,u+.061,y+.011,y+.061,meterDisplay,.239,6)
    const lead=wall.segment([u+.03,.184],[u+.17,.185])
    lead.fixture(.07,.084,y-.39,y-.16,0,.019,frames)
  }
  wall.shopfront(rearShop.left,rearShop.right,base,signBottom-.037,rearShop.door,rearShop.opening,frames,clear,.017,true)
  for (const [a,b] of [[rearShop.left+.028,rearShop.door-rearShop.opening*.5-.045],
    [rearShop.door+rearShop.opening*.5+.052,rearShop.right-.04]]) {
    wall.fixture(a,b,base+.018,base+.71,.017,.048,panel)
    wall.fixture(a,b,base+.71,base+.818,.021,.050,footer)
  }
  wall.signFace(sign+6,3.51,.792,5.99,base+.421,.053)
  const leftPin=rearShop.door-rearShop.opening*.5
  const swing=wall.segment([leftPin-.028,.043],[leftPin-.20,.88])
  swing.shopfront(.011,swing.width-.012,base,signBottom-.335,swing.width*.54,0,frames,clear,.009)
  swing.fixture(.029,swing.width-.029,base+.039,base+.89,-.006,.028,panel)
  swing.fixture(swing.width-.071,swing.width-.04,base+.85,base+1.087,.022,.079,porcelain)
  wall.deck(rearShop.left,rearShop.right,base,-rearShop.far,-.14,granite,8)
  wall.deck(rearShop.left,rearShop.right,base+2.50,-rearShop.far,.02,ceiling,6,down)
  wall.surface(rearShop.left,rearShop.right,base,base+2.5,paper,-rearShop.far,6)
  for (const u of [rearShop.left,rearShop.right]) wall.fixture(u-.041,u+.039,base,base+2.50,-rearShop.far,.035,paper)
  for (const [rect,y] of [[darlingCounter,.99],[darlingMachine,1.28]] as const) {
    const {left,right,near,far}=rect
    wall.fixture(left,right,base,base+y,-far,-near,rect===darlingCounter ? walnut : dark)
    wall.fixture(left-.011,right+.011,base+y,base+y+.082,-far-.025,-near+.035,paper)
  }
  for (const [x,v] of [[6.55,4.14],[5.22,4.30],[3.48,5.70],[5.89,5.76]]) {
    wall.fixture(x-.36,x+.37,base+.985,base+1.24,-v-.24,-v+.18,frames)
    wall.fixture(x-.36,x+.37,base+1.23,base+1.35,-v-.23,-v+.21,paper)
    wall.surface(x-.29,x+.31,base+1.082,base+1.13,frames,-v+.212,6)
  }
  for (const d of [-1.43,-3.04,-5.26]) wall.fixture(3.0,7.35,base+2.40,base+2.462,d-.042,d+.061,tube)
  const stand=rearShop.right-1.35
  wall.fixture(stand-.23,stand+.23,base+.31,base+1.11,.41,.455,frames)
  wall.fixture(stand-.015,stand+.018,base,base+.35,.407,.457,frames)
  wall.fixture(stand-.12,stand+.12,base,base+.025,.32,.54,frames)
  wall.signFace(sign+4,.41,.72,stand,base+.71,.464)
}

export function kuDarlingWalkway(batch:GeometryBatch,geo:Geography) {
  const ground=(x:number,z:number)=>geo.meshHeight(x,z)
  const at=(u:number,d:number,y:number):Vertex=>{const [x,z]=darlingPoint(u,d);return [x,y,z]}
  const [nx,nz]=darlingNormal
  for(let i=0;i<13;i++){
    const a=darlingWidth*i/13,b=darlingWidth*(i+1)/13
    const ya=darlingFloor(a,ground),yb=darlingFloor(b,ground)
    batch.quad(at(a,-.87,ya),at(b,-.87,yb),at(b,.14,yb),at(a,.14,ya),porcelain,up,8,0,b-a,1.01)
    batch.quad(at(a,-.881,ya-.165),at(b,-.881,yb-.165),at(b,-.881,yb),at(a,-.881,ya),granite,[nx,0,nz],21,2.9,b-a,.165)
  }
}
