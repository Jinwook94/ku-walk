import { Color } from 'three'
import { rounded } from './civic-sites'
import type { Geography } from './geo'
import type { Wall } from './gwanak-facades'
import type { GeometryBatch, Normal } from './meshes'
import { kyungdongRear as rear, kyungdongDiningFloor as floor } from './naks-shop-layout'
import { Site } from './sadang-landmarks'
import { kyungdongF45Interior } from './naks-kyungdong-f45'
import { kyungdongF45 } from './naks-shop-layout'

const granite=new Color('#353636'), black=new Color('#252828'), mortar=new Color('#585956')
const silver=new Color('#b3b9b6'), chrome=new Color('#9da8ab'), stone=new Color('#a69f94')
const cream=new Color('#ded6c6'), oak=new Color('#a48362'), glass=new Color('#647e81')
const pale=new Color('#f0e5c6'), green=new Color('#4d6442'), leafTips=new Color('#647645')
const down:Normal=[0,-1,0]
const lit=42

export function kyungdongRearFacade(wall:Wall,offset:number,glazing?:GeometryBatch) {
  const w=wall.width,{left,right,doorLeft:a,doorRight:b,threshold,head}=rear
  const {doorLeft:gymLeft,doorRight:gymRight,threshold:gymThreshold}=kyungdongF45
  wall.surface(0,gymLeft,-1.51,3.20,granite,0,21,.86)
  wall.surface(gymRight,left,-1.51,3.20,granite,0,21,.86)
  wall.surface(gymLeft,gymRight,2.19,3.20,granite,0,21,.86)
  wall.surface(gymLeft,gymRight,-1.51,gymThreshold,granite,0,21,.86)
  wall.surface(right,w,-1.51,3.20,granite,0,21,.86)
  wall.surface(left,right,head,3.21,granite,0,21,.86)
  wall.surface(left,right,-1.55,threshold,granite,0,21,.86)
  staircaseFacade(wall,offset)
  kyungdongF45Interior(wall,offset)
  wall.fixture(left-.15,right+.13,2.34,3.18,.043,.247,black)
  wall.naksSign('naksDaebakRear',offset,(left+right)*.5,2.776,.260)
  for(const u of [left+.23,a,b,24.76,26.31,27.91,right-.12]) {
    wall.fixture(u-.034,u+.030,threshold,head,.023,.207,black)
  }
  for(const [start,end] of [[left+.24,a-.03],[b+.03,right-.13]]) {
    if(glazing) wall.translucentPane(glazing,start,end,threshold+.11,head-.032,glass,.169,.29)
    else wall.surface(start,end,threshold+.11,head-.032,glass,.169,22,.64)
    for(const y of [threshold+.025,.54,1.445,head-.042]) wall.fixture(start,end,y,y+.035,.118,.205,black)
  }
  wall.fixture(left,right,head-.044,head+.023,.065,.222,black)
  for(const [start,end] of [[left+.24,a-.03],[b+.03,right-.13]]) {
    wall.surface(start,end,2.041,head-.046,granite,.085,21,.74)
  }
  wall.naksSign('naksDaebakFood',offset,left+.97,1.155,.210)
  wall.deck(a,b,threshold,-.78,.34,stone,20)
  wall.side(b-.008,threshold+.045,head-.048,-.80,.14,-1,glass,22,.49)
  for(const y of [threshold+.024,head-.049]) wall.fixture(b-.029,b+.013,y,y+.034,-.80,.16,black)
  wall.fixture(b-.04,b+.03,1.05,1.472,-.741,-.702,chrome)
  for(const [i,u] of [w-.38,w-.675].entries()) {
    wall.round(u,.318,.188,2.77-i*.14,.127,.127,chrome,silver,20)
    for(let y=.295;y<2.57;y+=.109) wall.round(u,.318,y,y+.019,.133,.133,silver,chrome)
    wall.round(u,.318,2.478-i*.115,2.81-i*.115,.139,.096,silver,chrome,20)
  }
  wall.fixture(w-.836,w-.217,.109,.269,.11,.404,silver,20)
  wall.fixture(w-.05,w+.087,.94,3.79,.242,.39,black)
  wall.naksSign('naksDaebakBlade',offset,w+.040,2.59,.398)
  diningRoom(wall,offset)
}

function staircaseFacade(wall:Wall,offset:number) {
  const fasciaLeft=9.74,fasciaRight=19.49
  wall.fixture(fasciaLeft,fasciaRight,2.19,3.16,.045,.298,black)
  wall.naksSign('naksKyungdongRearF45',offset,16.16,2.75,.308)
  wall.naksSign('naksF45Basement',offset,14.16,2.65,.311)
  wall.naksSign('naksF45NationalPension',offset,16.21,2.274,.315)
  wall.naksSign('naksKyungdongRearGym',offset,11.89,2.72,.309)
  for(const u of [10.03,13.41,14.86,17.61,19.26]) {
    wall.fixture(u-.061,u+.061,-.28,2.35,.101,.272,granite,21)
  }
  for(const [a,b] of [[10.15,13.29],[13.54,14.84],[17.62,19.12]]) {
    wall.fixture(a,b,-.32,.21,.110,.245,granite,21)
    wall.surface(a,b,.22,2.183,glass,.192,22,1.3)
    wall.surface(a,b,1.63,1.666,black,.218,6)
    wall.fixture(a,b,.093,.152,.25,.47,mortar,21)
  }
  wall.fixture(1.14,19.86,3.17,3.49,.04,.46,granite,21)
  wall.fixture(1.10,19.89,3.47,3.54,.035,.49,stone,20)
}

function diningRoom(wall:Wall,offset:number) {
  const {left,right,threshold,soffit,depth,aisle,stair,tables,selfBar}=rear
  const end=stair.start+stair.count*stair.tread
  wall.deck(aisle.left,aisle.right,threshold,-stair.start,.01,stone,20)
  for(let i=0;i<stair.count;i++) {
    const d=stair.start+i*stair.tread,high=threshold-(i+1)*stair.rise
    wall.fixture(aisle.left,aisle.right,high-.145,high,-d-stair.tread,-d,stone,20)
    wall.fixture(aisle.left+.018,aisle.right-.018,high,high+.011,-d-.029,-d-.003,silver)
  }
  wall.deck(left,right,floor,-depth,-end+.003,stone,20)
  wall.deck(aisle.left,aisle.right,soffit+.01,-aisle.far,.052,cream,lit,down)
  wall.deck(left,right,soffit,-depth,-aisle.far,cream,lit,down)
  for(const [u,facing] of [[aisle.left,1],[aisle.right,-1]]) {
    wall.side(u,floor,soffit+.07,-aisle.far,0,facing,oak,lit)
    for(let d=.24;d<aisle.far-.08;d+=.166) wall.fixture(u-.034,u+.035,floor+.91,soffit+.045,-d-.024,-d,oak,lit)
  }
  wall.side(left,floor,soffit,-depth,-aisle.far,1,cream,lit)
  wall.side(right,floor,soffit,-depth,-aisle.far,-1,cream,lit)
  wall.surface(left,right,floor,soffit,cream,-depth,lit)
  wall.naksSign('naksDaebakMenu',offset,(left+right)*.5,1.227,-depth+.03)
  for(let d=1.08;d<depth-.19;d+=1.17) {
    for(const u of [21.13,23.06,25.16,27.40,28.81]) {
      if(d<aisle.far && (u<aisle.left+.03 || u>aisle.right-.03)) continue
      wall.ceilingRing(u,-d,soffit-.012,.086,.043,pale,34)
      wall.deck(u-.059,u+.059,soffit-.011,-d-.049,-d+.05,pale,34,down)
    }
  }
  for(const u of [23.81,26.45]) {
    wall.fixture(u-.14,u+.14,floor,soffit,-5.30,-5.04,cream,lit)
    wall.fixture(u-.14,u+.14,floor,soffit,-10.68,-10.42,cream,lit)
  }
  for(const {left:l,right:r,near,far} of tables) {
    const x=(l+r)*.5,z=-(near+far)*.5
    wall.fixture(x-.632,x+.632,floor+.676,floor+.741,z-.405,z+.408,oak,lit)
    wall.fixture(x-.31,x+.31,floor+.738,floor+.775,z-.25,z+.25,black)
    wall.round(x,z,floor+.771,floor+.801,.220,.234,black,silver)
    for(const u of [x-.468,x+.468]) {
      wall.fixture(u-.028,u+.026,floor,floor+.682,z-.34,z-.284,black)
      wall.fixture(u-.028,u+.026,floor,floor+.682,z+.283,z+.34,black)
    }
    for(const d of [z-.655,z+.653]) {
      wall.round(x,d,floor+.05,floor+.421,.225,.216,black,black)
      wall.fixture(x-.177,x+.177,floor+.48,floor+.73,d-.025,d+.025,black)
    }
    wall.fixture(x+.426,x+.528,floor+.744,floor+.783,z-.271,z-.09,silver)
    wall.fixture(x+.50,x+.546,floor+.782,floor+.956,z-.265,z-.095,black)
    wall.side(x+.496,floor+.808,floor+.936,z-.251,z-.106,-1,new Color('#6288b9'),34,.3)
  }
  const bar=selfBar
  wall.fixture(bar.left,bar.right,floor,floor+.893,-bar.far,-bar.near,chrome)
  for(let i=0;i<4;i++) {
    const d=-bar.near-.34-i*.48
    wall.fixture(bar.left+.23,bar.right-.24,floor+.887,floor+.908,d-.181,d+.180,
      i%2===0 ? green : new Color('#a95336'),lit)
  }
  wall.naksSign('naksDaebakSelf',offset,bar.right-.44,1.39,-bar.far-.015)
}

type Ground=[number,number]
type Pavement=(outline:Ground[],lift:number,color:Color,kind:number)=>void

export function kyungdongRearPaving(batch:GeometryBatch,geo:Geography,pave:Pavement) {
  const point=(u:number,v:number):Ground=>[rear.x+rear.ax*u-rear.az*v,rear.z+rear.az*u+rear.ax*v]
  const strip=(l:number,r:number,n:number,s:number,lift:number,tint:Color,kind:number)=>{
    pave([point(l,n),point(r,n),point(r,s),point(l,s)],lift,tint,kind)
  }
  const facadeBase=geo.rawHeight(-30.5,30.75)-.24
  for(let u=1.49;u<19.68;u+=.60) {
    const [x,z]=point(u,.25)
    const planter=new Site(batch,x,z,facadeBase+3.49,rear.ax,rear.az)
    const rise=.26+.072*Math.sin(u*2.7)
    rounded(planter,0,-.064,.63*rise,.41,.31,rise,green,.87,9,5,29)
    rounded(planter,.153,.032,.74*rise,.20,.20,rise*.77,leafTips,1,8,5,29)
  }
  const sidewalk=new Color('#a39d90'), seams=new Color('#848177')
  strip(.16,29.56,.036,11.45,.153,sidewalk,36)
  for(let u=.32;u<29.49;u+=.88) strip(u,u+.013,.07,11.42,.159,seams,6)
  for(let v=.33;v<11.44;v+=.73) strip(.21,29.52,v,v+.012,.159,seams,6)
  strip(19.72,29.35,7.52,7.86,.171,new Color('#c5a354'),9)
  strip(rear.doorLeft-.19,rear.doorRight+.21,.527,.694,.169,granite,6)
  for(let u=rear.doorLeft-.153;u<rear.doorRight+.16;u+=.060) {
    strip(u,u+.019,.541,.675,.173,chrome,6)
  }
}
