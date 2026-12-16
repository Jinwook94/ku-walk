import { Color } from 'three'
import { anamSign } from './anam-signs'
import type { Geography } from './geo'
import { Wall } from './gwanak-facades'
import {
  youthChairs,youthDepth,youthDesk,youthDisplays,youthFloor,youthHeight,youthInnerJamb,youthNormal,
  youthPartition,youthPoint,youthRoom,youthShelves,youthWidth,
} from './ku-seongbuk-youth-layout'
import { kuForecourtAggregate,kuRoadPaint,kuSidewalkPavers } from './ku-street-materials'
import type { GeometryBatch,Vertex } from './meshes'
import { tube } from './traffic-fixtures'

type Ground=[number,number]
type Paint=(outline:Ground[],lift:number,pigment:Color,kind:number)=>void
const brick=new Color('#9f6e58')
const brickDeep=new Color('#865b4f')
const frame=new Color('#3c464d')
const sill=new Color('#55595a')
const blue=['#47738b','#507e97','#436981','#598196','#39647c'].map(hex=>new Color(hex))
const entryGlass=new Color('#506d74')
const lime=new Color('#698749')
const cement=new Color('#a39e94')
const floorTint=new Color('#b1a895')
const ceiling=new Color('#d1ccbd')
const wood=new Color('#805640')
const woodShadow=new Color('#644c40')
const darkBlue=new Color('#3b4c63')
const amber=new Color('#b69b4e')
const paper=new Color('#d4cdbb')
const offWhite=new Color('#c9c9c1')
const greenMetal=new Color('#577367')
const redAsphalt=new Color('#92615d')
const cover=new Color('#91a8a0')
const leaflet=['#b2b795','#ba8c68','#739798','#8a907d','#bbad7e'].map(hex=>new Color(hex))

function curtain(wall:Wall,left:number,right:number,low:number,high:number,bays:number,seed:number) {
  const step=(right-left)/bays
  wall.fixture(left-.035,right+.035,low-.08,high+.063,-.029,.115,frame)
  for(let i=0;i<bays;i++) {
    const l=left+i*step,r=l+step
    wall.surface(l+.032,r-.028,low+.024,high-.028,blue[(i+seed)%blue.length],.137,22,3.13)
    wall.surface(l+.022,r-.024,low+(high-low)*.53,low+(high-low)*.53+.039,frame,.152,6)
    if(i%4===2&&seed>0)
      wall.ramp(l+.045,r-.049,.148,.372,low+1.41,low+.57,blue[0])
  }
}

export function drawSeongbukYouth(batch:GeometryBatch,glazing:GeometryBatch,geo:Geography,count:number) {
  const w=youthWidth,d=youthDepth,h=youthHeight,m=youthRoom
  const base=youthFloor((x,z)=>geo.meshHeight(x,z))
  const at=(u:number,depth:number,y:number):Vertex=>{
    const [x,z]=youthPoint(u,depth)
    return [x,base+y,z]
  }
  const wall=(u:number,n:number,v:number,f:number)=>{
    const a=at(u,n,0),b=at(v,f,0),span=Math.hypot(b[0]-a[0],b[2]-a[2])
    return new Wall(batch,a,b,[(a[2]-b[2])/span,0,(b[0]-a[0])/span],h)
  }
  const front=new Wall(batch,at(0,0,0),at(w,0,0),youthNormal,h)
  const east=wall(0,d,0,0),west=wall(w,0,w,d),rear=wall(w,d,0,d)
  const box=(l:number,r:number,n:number,f:number,y:number,top:number,tint:Color,kind=6)=>
    front.fixture(l,r,y,top,-f,-n,tint,kind)
  const label=(side:Wall,key:Parameters<typeof anamSign>[0],width:number,height:number,u:number,y:number,out:number)=>
    side.signFace(anamSign(key,count),width,height,u,y,out)
  for(const side of [front,east,west,rear]) {
    side.surface(0,side.width,3.09,16.91,brick,0,23,1.32)
    side.fixture(0,side.width,-.36,.056,-.138,.037,cement,21)
    for(const y of [3.26,7.13,10.55,13.76,16.90])
      side.fixture(0,side.width,y-.072,y+.051,-.023,.169,frame,21)
  }
  curtain(front,.086,w-.36,3.36,7.02,9,1)
  curtain(east,.17,east.width-.06,3.36,7.02,10,0)
  curtain(front,5.54,8.39,7.29,10.47,3,1)
  curtain(front,4.92,8.02,10.69,13.66,3,3)
  curtain(front,3.93,6.67,13.87,16.74,3,2)
  for(const [y,l,r,seed] of [[7.31,4.85,7.04,2],[10.69,3.82,9.98,3],[13.87,6.51,8.47,1]]) {
    curtain(east,l,r,y,y+2.87,Math.ceil(r-l),seed)
    curtain(east,2.41,3.15,y,y+2.87,1,0)
  }
  for(const side of [rear,west]) {
    side.surface(0,side.width,.071,3.125,brickDeep,0,23,1.32)
    for(const y of [4.08,7.81,11.16,14.42]) curtain(side,1.07,side.width*.47,y,y+1.70,3,0)
  }

  const upperFront=wall(.04,2.76,6.73,2.76),upperEast=wall(.04,d-.03,.04,2.76)
  const upperNorth=wall(6.73,2.76,6.73,d-.03),upperRear=wall(6.73,d-.03,.04,d-.03)
  for(const side of [upperFront,upperEast,upperNorth,upperRear]) {
    side.surface(0,side.width,16.91,19.38,brick,0,23,1.32)
    side.fixture(0,side.width,19.32,19.45,-.11,.12,frame)
  }
  curtain(upperFront,.34,3.15,17.04,19.22,3,0)
  front.deck(0,w,16.92,-d,0,sill,20)
  front.deck(.04,6.73,19.39,-d+.03,-2.76,sill,20)
  box(.06,2.75,7.28,d-.07,19.31,h,brick,23)
  box(.02,2.79,7.23,d-.03,h-.095,h,frame,21)
  for(const [l,r,n,f,y] of [[.06,w-.09,.093,2.69,16.96],[6.78,w-.08,2.76,d-.085,16.96]]) {
    for(const depth of [n,f]) {
      tube(batch,at(l,depth,y+.96),at(r,depth,y+.96),.019,frame)
      for(let u=l;u<r;u+=.189) tube(batch,at(u,depth,y),at(u,depth,y+.96),.010,frame)
    }
    for(const u of [l,r]) {
      tube(batch,at(u,n,y+.96),at(u,f,y+.96),.019,frame)
      for(let depth=n;depth<f;depth+=.19) tube(batch,at(u,depth,y),at(u,depth,y+.96),.010,frame)
    }
  }
  label(east,'youthStacked',2.61,1.18,8.66,15.13,.021)

  front.fixture(0,w,2.62,3.19,-.08,.46,brick,23,1.32)
  front.fixture(.78,8.20,2.785,3.078,.429,.516,frame,21)
  label(front,'youthMain',7.16,.445,4.47,2.94,.526)
  east.fixture(east.width-1.53,east.width-.13,2.73,3.04,-.028,.132,frame)
  label(east,'youthStacked',1.20,.59,east.width-.82,2.905,.142)
  box(.72,1.27,0,2.44,0,2.64,lime,21)
  for(const [l,r] of [[.17,.72],[3.54,4.42],[4.50,5.61],[5.69,6.84],[6.92,8.50]]) {
    front.translucentPane(glazing,l+.029,r-.026,.072,2.59,entryGlass,.026,.26)
    front.fixture(l-.017,l+.022,.057,2.64,.018,.082,frame)
  }
  for(const u of [m.doorLeft,m.doorRight,w-.33]) front.fixture(u-.03,u+.033,.035,2.63,-.022,.077,frame)
  front.fixture(.10,w-.33,2.59,2.66,-.044,.100,frame)
  for(const [l,r] of [[.12,.72],[3.54,w-.33]]) front.fixture(l,r,.988,1.037,.022,.091,frame)
  const vestibule=wall(.11,1.44,w-.30,1.44)
  vestibule.fixture(.65,1.18,.04,2.64,-.067,.041,lime,21)
  for(const u of [1.21,3.10]) vestibule.fixture(u-.025,u+.028,.037,2.43,-.024,.055,frame)
  vestibule.fixture(1.21,3.17,2.37,2.64,-.025,.052,frame)
  for(let i=0;i<8;i++) {
    const u=.21+i*1.285,r=Math.min(u+1.225,east.width-.07)
    if(r<=u) break
    east.translucentPane(glazing,u,r,.19,2.563,entryGlass,.027,.35)
    east.fixture(u-.026,u+.032,.041,2.575,-.047,.084,frame)
    east.fixture(u,r,.014,.191,-.032,.043,frame)
  }
  east.fixture(0,east.width,2.56,2.73,-.07,.123,frame)
  east.fixture(0,east.width,.91,.963,-.044,.106,frame)
  front.deck(.07,w-.08,-.008,-m.depth,0,floorTint,21)
  front.deck(.05,w-.08,m.soffit,-m.depth,0,ceiling,6,[0,-1,0])
  box(.02,.13,.15,m.depth,.006,.10,cement,21)
  box(w-.21,w-.06,.13,m.depth,.008,m.soffit,cement,21)
  box(.10,w-.10,m.depth-.08,m.depth+.07,.011,m.soffit,cement,21)
  box(youthPartition.left,youthPartition.right,youthPartition.near,youthPartition.far,.002,2.63,lime,21)
  box(youthInnerJamb.left,youthInnerJamb.right,youthInnerJamb.near,youthInnerJamb.far,0,2.62,frame)
  const guide=wall(1.324,1.98,1.324,.48)
  label(guide,'youthGuide',1.03,.77,.72,1.65,.008)
  for(const n of [.67,1.76,2.62]) front.deck(1.60,2.93,.009,-n-.31,-n,amber,45)
  for(const u of [1.17,3.18,5.48,7.65]) for(const d of [2.83,5.12,6.91])
    box(u-.19,u+.19,d-.036,d+.033,m.soffit-.047,m.soffit-.009,ceiling,14)

  const desk=youthDesk
  for(const u of [desk.left+.036,desk.right-.10]) for(const d of [desk.near+.052,desk.far-.11])
    box(u,u+.064,d,d+.067,.011,.736,offWhite)
  box(desk.left+.029,desk.right-.039,desk.near+.048,desk.near+.08,.613,.719,offWhite)
  box(desk.left-.057,desk.right+.058,desk.near-.042,desk.far+.046,.711,.762,offWhite,21)
  for(const chair of youthChairs) {
    const {left:l,right:r,near:n,far:f}=chair
    box(l,r,n,f,.397,.449,frame)
    box(l,r,f-.074,f,.44,.80,frame)
    for(const u of [l+.048,r-.045]) for(const d of [n+.042,f-.049]) {
      box(u-.022,u+.022,d-.020,d+.021,.052,.41,offWhite)
      box(u-.036,u+.036,d-.029,d+.029,.008,.071,frame)
    }
  }
  const display=youthDisplays
  box(display.left,display.right,display.near,display.far,.032,.86,darkBlue,21)
  for(let u=display.left+.31,i=0;u<display.right-.27;u+=.47,i++) {
    box(u-.14,u+.13,.57,.86,.856,.879,leaflet[i%leaflet.length])
    box(u-.112,u+.105,.39,.44,.86,1.12,leaflet[(i+2)%leaflet.length])
  }
  box(8.213,8.25,5.46,6.49,.71,2.39,wood,2)
  box(6.15,7.18,7.218,7.26,.72,1.97,wood,2)
  const media=wall(8.21,2.42,8.21,.58)
  media.fixture(.17,1.68,.64,2.16,-.096,.057,wood,21)
  label(media,'youthMedia',1.43,1.31,.927,1.40,.064)
  for(const [i,s] of youthShelves.entries()) {
    box(s.left,s.right,s.near,s.far,0,.12,woodShadow,21)
    for(const y of [.19,.65,1.12,1.57,2.02,2.45,2.81])
      box(s.left,s.right,s.near,s.far,y,y+.043,wood,21)
    const length=i===0?s.far-s.near:s.right-s.left
    for(let p=.03,k=0;p<=length-.04;p+=.54,k++) {
      const u=i===0?s.left:s.left+p,d=i===0?s.near+p:s.near
      box(u,i===0?s.right:u+.033,d,i===0?d+.037:s.far,.13,2.81,wood,21)
      for(const level of [.701,1.615,2.071]) {
        if((k+Math.round(level*4))%3===1) continue
        box(u+.054,u+.193,d+.089,d+.148,level,level+.22,leaflet[(k+Math.round(level))%leaflet.length])
      }
    }
  }
}

export function drawYouthAlley(batch:GeometryBatch,geo:Geography,pave:Paint,count:number) {
  const slab=(l:number,r:number,n:number,f:number,y:number,tint:Color,kind:number)=>
    pave([youthPoint(l,n),youthPoint(r,n),youthPoint(r,f),youthPoint(l,f)],y,tint,kind)
  slab(-19.30,16.61,-4.91,-1.66,.187,redAsphalt,4)
  slab(-19.30,16.61,-4.891,-4.75,.195,amber,kuRoadPaint)
  slab(-19.30,16.61,-1.88,-1.74,.195,amber,kuRoadPaint)
  slab(-19.30,16.61,-7.23,-4.91,.192,cement,kuSidewalkPavers)
  slab(-.94,youthWidth+.44,-1.65,-.03,.196,brickDeep,kuSidewalkPavers)
  slab(-2.98,-.014,-.10,youthDepth-.26,.195,brickDeep,kuSidewalkPavers)
  slab(1.66,2.94,-.69,-.22,.201,amber,45)
  slab(-19.20,16.12,-7.36,-7.18,.202,brick,kuForecourtAggregate)
  const at=(u:number,d:number,y:number):Vertex=>{
    const [x,z]=youthPoint(u,d)
    return [x,geo.meshHeight(x,z)+y,z]
  }
  for(const [u,key] of [[-12.82,'youthRoadOneWay'],[-15.20,'youthRoadDirection']] as const) {
    batch.quad(at(u-1.10,-4.36,.206),at(u-1.10,-2.21,.206),at(u+1.10,-2.21,.206),at(u+1.10,-4.36,.206),
      paper,[0,1,0],15,anamSign(key,count),1,1)
  }
  slab(-9.89,-7.42,-3.43,-3.20,.208,paper,kuRoadPaint)
  pave([youthPoint(-7.83,-3.84),youthPoint(-6.77,-3.31),youthPoint(-7.83,-2.81)],.208,paper,kuRoadPaint)
  const fence=new Wall(batch,at(-18.4,-7.16,.126),at(15.32,-7.16,.126),[.17706,0,.9842],2.65)
  fence.fixture(0,fence.width,-.05,.48,-.11,.11,brickDeep,21,1.32)
  fence.fixture(0,fence.width,.43,.57,-.10,.10,offWhite,21)
  for(const y of [.58,1.47]) fence.fixture(0,fence.width,y-.025,y+.04,-.027,.024,greenMetal)
  for(let u=.10;u<fence.width-.02;u+=.216) fence.fixture(u-.009,u+.01,.58,1.48,-.015,.019,greenMetal)
  for(let u=-18.4;u<=15.33;u+=2.38) {
    tube(batch,at(u,-7.10,.56),at(u,-7.10,2.56),.038,greenMetal)
    tube(batch,at(u,-5.54,.19),at(u,-5.54,2.31),.035,greenMetal)
    for(const [n,f,y,h] of [[-7.20,-6.72,2.48,2.64],[-6.72,-6.10,2.64,2.58],[-6.10,-5.48,2.58,2.33]]) {
      const left=at(u,n,y),right=at(Math.min(u+2.38,15.33),n,y)
      batch.quad(left,right,at(Math.min(u+2.38,15.33),f,h),at(u,f,h),cover,[0,1,0],22,.61)
      tube(batch,left,at(u,f,h),.021,greenMetal)
    }
  }
}
