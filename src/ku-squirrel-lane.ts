import { Color } from 'three'
import { anamSign, oldLawSignIndex } from './anam-signs'
import type { Geography } from './geo'
import { Wall } from './gwanak-facades'
import { exchangeAlong, exchangeDepth, exchangeFloor, exchangeOut, exchangePoint, exchangeWidth,
  printWorksAlong, printWorksDepth, printWorksOut, printWorksPoint, printWorksWidth,
  squirrelBench, squirrelStairs, squirrelTreads } from './ku-squirrel-lane-layout'
import { kuForecourtAggregate, kuRoadAsphalt } from './ku-street-materials'
import type { GeometryBatch, Normal, Vertex } from './meshes'
import { tube } from './traffic-fixtures'

const cream=new Color('#d0cec1')
const paleStone=new Color('#c2bdb0')
const ashlar=new Color('#a9a398')
const dark=new Color('#373b38')
const glass=new Color('#455756')
const aluminum=new Color('#96978d')
const silver=new Color('#a1a6a4')
const stone=new Color('#a6a39a')
const asphalt=new Color('#777475')
const rust=new Color('#82574a')
const charcoal=new Color('#575654')
const slate=new Color('#66645e')
const timber=new Color('#504039')
const concrete=new Color('#b3b0a5')
const cement=new Color('#92918a')
const ink=new Color('#dbd9cf')
const white=new Color('#fff')
const blue=new Color('#224e79')
const up:Normal=[0,1,0]
const ashlarStyle=8.2
type Point = (u:number,d:number)=>[number,number]
type Ground = (x:number,z:number)=>number

function onGrade(point:Point,terrain:Ground,lift:number) {
  return (u:number,d:number):Vertex=>{
    const [x,z]=point(u,d)
    return [x,terrain(x,z)+lift,z]
  }
}

function apron(batch:GeometryBatch,point:Point,terrain:Ground,left:number,right:number,back:number,front:number,tint:Color,kind:number,lift=.06) {
  const at=onGrade(point,terrain,lift)
  for(let u=left;u<right;u+=.71) {
    const b=Math.min(u+.71,right)
    for(let d=back;d<front;d+=.63) {
      const f=Math.min(d+.63,front)
      batch.quad(at(u,f),at(b,f),at(b,d),at(u,d),tint,up,kind,0,b-u,f-d)
    }
  }
}

function officeWindow(wall:Wall,u:number,low:number,width:number,height:number,blocked=false) {
  const l=u-width*.5,r=u+width*.5,top=low+height
  wall.entrance(l,r,low,top,.19,paleStone,paleStone)
  wall.surface(l,r,low,top,dark,-.163,6)
  wall.glass(l+.037,r-.036,low+.043,top-.042,glass,1,-.141,.35)
  wall.surface(u-.026,u+.026,low,top,dark,-.12,6)
  if(blocked) wall.surface(l+.07,u-.039,low+.13,top-.12,new Color('#898b83'),-.125,20)
}

function exchangeWall(batch:GeometryBatch,geo:Geography,terrain:Ground) {
  const base=exchangeFloor(terrain),w=exchangeWidth,depth=exchangeDepth,h=6.51
  const at=(u:number,d:number):Vertex=>{
    const [x,z]=exchangePoint(u,d)
    return [x,base,z]
  }
  const front=new Wall(batch,at(0,0),at(w,0),[exchangeOut[0],0,exchangeOut[1]],h)
  const sw=front.segment([0,0],[0,-depth]),ne=front.segment([w,-depth],[w,0])
  const rear=front.segment([0,-depth],[w,-depth])
  for(const face of [sw,ne,rear]) {
    face.surface(0,face.width,-.8,h,face===sw?paleStone:cream,0,20)
    face.fixture(0,face.width,h-.055,h+.016,-.055,.073,charcoal,20)
  }
  const bays=[
    {u:1.5,width:1.66,low:.23,top:2.41,covered:true},
    {u:4.55,width:1.42,low:.94,top:2.46},
    {u:7.97,width:1.64,low:.90,top:2.46},
    {u:11.34,width:1.48,low:.92,top:2.47},
    {u:14.50,width:1.78,low:.24,top:2.48,door:true},
  ]
  let cursor=0
  for(const bay of bays) {
    const {u,width,low,top}=bay,l=u-width*.5,r=u+width*.5
    front.surface(cursor,l,-.60,3.87,cream,0,20)
    front.surface(l,r,-.60,low,cream,0,20)
    front.surface(l,r,top,3.87,cream,0,20)
    if(bay.covered) {
      front.surface(l,r,low,top,cream,-.008,20)
      for(const edge of [l,r]) front.surface(edge-.006,edge+.006,low,top,paleStone,.006,6)
      front.surface(l,r,top-.009,top,paleStone,.008,6)
    } else if(bay.door) {
      front.entrance(l,r,low,top,.28,dark,concrete)
      front.shopfront(l,r,low,top,u,1.58,dark,glass,-.23)
      front.signFace(anamSign('exchangeNotice',geo.data.storefronts?.length ?? 0),.36,.49,u-1.21,1.62,.021)
      const labels=geo.data.storefronts?.length ?? 0
      front.signFace(anamSign('exchangePaper',labels),.53,.23,u+.31,1.51,-.189)
      front.signFace(anamSign('exchangeCctv',labels),.34,.13,u+.25,1.72,-.19)
      front.signFace(anamSign('exchangeCooling',labels),.22,.11,u+.50,1.26,-.19)
    } else {
      officeWindow(front,u,low,width,top-low,true)
    }
    cursor=r
  }
  front.surface(cursor,w,-.60,3.87,cream,0,20)
  front.surface(0,w,5.46,h,cream,0,20)
  cursor=0
  for(const {u} of bays) {
    const half=.81
    front.surface(cursor,u-half,3.87,5.46,cream,0,20)
    officeWindow(front,u,3.88,half*2,1.58)
    cursor=u+half
  }
  front.surface(cursor,w,3.87,5.46,cream,0,20)
  front.fixture(0,w,-.21,.15,-.01,.041,cement,20)
  for(const u of [1.50,14.50]) {
    front.fixture(u-1.47,u+1.42,2.61,2.77,-.01,1.02,cream,20)
    front.fixture(u-1.48,u+1.43,2.66,2.79,1.00,1.049,rust,20)
    front.deck(u-.99,u+.99,.19,-.13,.31,concrete,20)
    front.fixture(u-1.07,u+1.04,.07,.13,.26,.56,concrete,20)
  }
  front.fixture(-.045,w+.045,h-.05,h+.035,-.04,.082,charcoal,20)
  front.deck(-.018,w+.018,h,-depth,.0,charcoal,20)

  // The west return has large square cladding panels around its single upper window.
  for(let y=.05;y<h;y+=.66) sw.surface(0,sw.width,y,y+.009,ashlar,.01,6)
  for(let u=.31;u<sw.width;u+=.79) sw.surface(u,u+.009,.05,h,ashlar,.011,6)
  sw.surface(3.06,4.53,3.96,5.44,dark,.032,6)
  sw.glass(3.11,4.48,4.0,5.40,glass,1,.055,.52)
  sw.surface(3.81,3.86,4.0,5.40,dark,.067,6)
  for(const face of [rear,ne]) for(let u=1.24;u<face.width-.55;u+=3.01) {
    face.glass(u-.48,u+.48,3.87,5.18,glass,1,.036,.32)
  }
}

function drawSquirrelStairs(batch:GeometryBatch,terrain:Ground) {
  const s=squirrelStairs,k=squirrelBench,t=squirrelTreads(terrain)
  const at=(u:number,d:number,y:number):Vertex=>{
    const [x,z]=exchangePoint(u,d)
    return [x,y,z]
  }
  const wall=new Wall(batch,at(s.left,0,0),at(s.right,0,0),[exchangeOut[0],0,exchangeOut[1]],t.high)
  for(let i=0;i<s.count;i++) {
    const near=s.foot-i*t.step,far=near-t.step,y=t.low+(i+1)*t.rise
    wall.deck(0,wall.width,y,far,near,concrete,kuForecourtAggregate)
    wall.surface(0,wall.width,y-t.rise,y,stone,near,20)
    wall.deck(.06,wall.width-.06,y+.003,near-.088,near-.037,dark,20)
    wall.surface(.035,wall.width-.035,y-.039,y-.014,dark,near+.004,6)
    for(const side of [
      wall.segment([0,near],[0,far]),
      wall.segment([wall.width,far],[wall.width,near]),
    ]) side.surface(0,side.width,y-.62,y+.075,paleStone,0,20)
  }
  wall.deck(0,wall.width,t.high,s.end,s.top,concrete,kuForecourtAggregate)
  for(const u of [s.left+.04,s.right-.04]) {
    const rail=(d:number)=>t.low+(t.high-t.low)*Math.min(1,(s.foot-d)/(s.foot-s.top))+.91
    const sections=[s.foot,s.foot-1.56,s.foot-3.1,s.foot-4.64,s.foot-6.37,s.top,s.end]
    for(let i=0;i<sections.length-1;i++) {
      const d=sections[i],e=sections[i+1]
      tube(batch,at(u,d,rail(d)),at(u,e,rail(e)),.035,silver)
      tube(batch,at(u,d,rail(d)-.83),at(u,d,rail(d)),.024,silver)
      for(const fraction of [.17,.34,.51,.68,.85]) {
        const p=d+(e-d)*fraction
        tube(batch,at(u,p,rail(p)-.73),at(u,p,rail(p)-.04),.0105,silver)
      }
    }
    tube(batch,at(u,s.end,t.high),at(u,s.end,t.high+.93),.024,silver)
  }

  const terrace=new Wall(batch,at(s.left-5.28,0,0),at(s.left-.09,0,0),
    [exchangeOut[0],0,exchangeOut[1]],t.high)
  const foliage=new Color('#647a39')
  for(let i=0;i<5;i++) {
    const near=-.38-i*1.67,far=near-1.67,level=t.low+.35+i*.55
    terrace.fixture(0,terrace.width,level-.65,level,far,near,paleStone,20)
    terrace.fixture(-.045,terrace.width+.045,level-.043,level+.041,near-.16,near+.026,concrete,20)
    terrace.fixture(.11,terrace.width-.11,level,level+.26,near-1.09,near-.155,foliage,71)
    for(let u=.30;u<terrace.width-.26;u+=.38)
      terrace.round(u,near-.49,level+.02,level+.43+(Math.round(u*37)%4)*.027,.27,.19,foliage,foliage,71)
  }
  for(let i=0;i<=19;i++) {
    const u=s.left-.1-i*.258
    tube(batch,at(u,s.end+.04,t.high-.05),at(u,s.end+.04,t.high+.89),.017,silver)
  }
  tube(batch,at(s.left-5.01,s.end+.04,t.high+.89),at(s.left-.10,s.end+.04,t.high+.89),.031,silver)
  const deck=new Wall(batch,at(-3.89,0,0),at(0,0,0),[exchangeOut[0],0,exchangeOut[1]],1)
  const floor=terrain(...exchangePoint(-2,.13))+.14
  for(let d=-1.77;d<.41;d+=.13) deck.deck(0,3.89,floor,d,d+.121,timber,20)
  deck.surface(0,3.89,floor-.29,floor,timber,.415,20)
  const bench=new Wall(batch,at(k.left,k.front,0),at(k.right,k.front,0),[exchangeOut[0],0,exchangeOut[1]],1)
  for(let d=k.back-k.front;d<0;d+=.087) bench.deck(.015,bench.width-.015,floor+.44,d,d+.069,timber,20)
  for(const u of [.19,bench.width-.19]) bench.fixture(u-.032,u+.032,floor,floor+.443,k.back-k.front,-.027,dark)
  for(const y of [.63,.77,.90]) bench.fixture(.039,bench.width-.039,floor+y,floor+y+.062,k.back-k.front,k.back-k.front+.041,timber)
}

function drawLaneMarks(batch:GeometryBatch,geo:Geography,terrain:Ground) {
  const at=onGrade(exchangePoint,terrain,.208)
  const sign=oldLawSignIndex(geo.data.storefronts?.length ?? 0)+2
  for(const u of [-2.38,18.3]) {
    batch.quad(at(u-1.12,4.66),at(u-1.12,.89),at(u+1.25,.89),at(u+1.25,4.66),white,up,15,sign,1,1)
  }
  for(const start of [-8.78,19.8]) {
    const end=start+3.3
    for(const d of [3.52,4.61])
      batch.quad(at(start,d),at(end,d),at(end,d+.067),at(start,d+.067),ink,up,5)
    for(let u=start;u<end-.35;u+=.68)
      batch.quad(at(u,3.55),at(u+.071,3.55),at(u+.43,4.61),at(u+.35,4.61),ink,up,5)
  }
}

export function drawExchange(batch:GeometryBatch,geo:Geography) {
  const terrain=(x:number,z:number)=>geo.meshHeight(x,z)
  exchangeWall(batch,geo,terrain)
  drawSquirrelStairs(batch,terrain)
  apron(batch,exchangePoint,terrain,-9.4,19.8,.039,5.3,asphalt,kuRoadAsphalt,.069)
  drawLaneMarks(batch,geo,terrain)
}

function ironWindow(wall:Wall,u:number,y:number,width:number,height:number) {
  const l=u-width*.5,r=u+width*.5
  wall.surface(l-.055,r+.055,y-.044,y+height+.045,paleStone,.015,20)
  wall.surface(l,r,y,y+height,dark,.027,6)
  wall.glass(l+.038,r-.038,y+.03,y+height-.037,glass,1,.04,.30)
  wall.surface(l+.05,r-.05,y+.13,y+height-.25,aluminum,.055,20)
  for(let i=1;i<5;i++) {
    const x=l+width*i/5
    wall.fixture(x-.012,x+.012,y,y+height,.045,.084,dark)
  }
  for(const h of [y+.11,y+height*.32,y+height*.84])
    wall.fixture(l,r,h-.013,h+.013,.051,.091,dark)
  wall.fixture(l-.066,r+.066,y-.085,y-.018,0,.12,paleStone,20)
}

function printDoor(wall:Wall,u:number,w:number,h:number,shutter=false) {
  const left=u-w*.5,right=u+w*.5
  wall.fixture(left-.15,left,0,h+.14,-.04,.105,paleStone,20)
  wall.fixture(right,right+.15,0,h+.14,-.04,.105,paleStone,20)
  wall.fixture(left,right,h,h+.14,-.04,.105,paleStone,20)
  wall.entrance(left,right,.028,h,.21,dark,stone)
  wall.surface(left,right,.04,h,dark,-.16,6)
  wall.glass(left+.04,right-.04,.57,h-.08,glass,2,-.136,.3)
  if(shutter) {
    wall.surface(left,right,h*.63,h-.025,charcoal,-.11,20)
    for(let y=h*.64;y<h-.025;y+=.067) wall.surface(left,right,y,y+.013,dark,-.093,6)
  } else {
    for(let i=1;i<=7;i++) {
      const x=left+w*i/8
      wall.fixture(x-.012,x+.012,1.10,h-.04,-.13,-.108,dark)
    }
    wall.fixture(right-.21,right-.17,.92,1.09,-.12,-.063,aluminum)
  }
  wall.deck(left-.04,right+.04,.09,-.17,.18,concrete,20)
}

function drawSlateRoof(batch:GeometryBatch,at:(u:number,d:number,h:number)=>Vertex,width:number,depth:number,eaves:number,peak:number) {
  const center=-depth*.5,normalizer=Math.hypot(depth*.5,peak-eaves)
  const rows=Math.ceil(normalizer/.19),reach=width+.20
  for(const sign of [-1,1]) for(let i=0;i<rows;i++) {
    const edge=(i/rows)*depth*.5,end=((i+1)/rows)*depth*.5
    const y=peak-(peak-eaves)*i/rows,h=peak-(peak-eaves)*(i+1)/rows
    const z=center+sign*edge,d=center+sign*end
    const normal:Normal=[printWorksOut[0]*sign*(peak-eaves)/normalizer,depth*.5/normalizer,printWorksOut[1]*sign*(peak-eaves)/normalizer]
    const tint=slate.clone().multiplyScalar(.89+(i%6)*.027)
    batch.quad(at(-.16,z,y),at(reach,z,y),at(reach,d,h),at(-.16,d,h),tint,normal,20,0,reach+.16,.19)
    batch.quad(at(-.16,d,h+.012),at(reach,d,h+.012),at(reach,d-sign*.023,h+.019),at(-.16,d-sign*.023,h+.019),
      charcoal,normal,20,0,reach+.16,.026)
  }
}

export function drawPrintWorks(batch:GeometryBatch,geo:Geography) {
  const terrain=(x:number,z:number)=>geo.meshHeight(x,z)
  const w=printWorksWidth,depth=printWorksDepth,eaves=3.62,peak=6.02
  const floor=terrain(...printWorksPoint(w+.30,-depth*.43))+.04
  const at=(u:number,d:number,y:number):Vertex=>{
    const [x,z]=printWorksPoint(u,d)
    return [x,y+floor,z]
  }
  const long=new Wall(batch,at(0,0,0),at(w,0,0),[printWorksOut[0],0,printWorksOut[1]],peak)
  const ne=long.segment([w,-depth],[w,0]),sw=long.segment([0,0],[0,-depth]),rear=long.segment([0,-depth],[w,-depth])
  for(const face of [long,ne,sw,rear]) {
    const door=face===long ? w*.45 : face.width*.50
    const width=face===long ? 1.83 : .96
    const height=face===long ? 2.54 : 2.07
    const hasDoor=face===long || face===ne
    face.surface(0,hasDoor?door-width*.5:face.width,-.87,eaves,ashlar,0,21,ashlarStyle)
    if(hasDoor) {
      face.surface(door+width*.5,face.width,-.87,eaves,ashlar,0,21,ashlarStyle)
      face.surface(door-width*.5,door+width*.5,height,eaves,ashlar,0,21,ashlarStyle)
      printDoor(face,door,width,height,face===long)
    }
    face.fixture(0,face.width,-.22,.07,-.02,.095,paleStone,20)
    const offsets=face===long?[1.38,8.56]:face===rear?[2.14,6.63,9.57]:[1.23,face.width-1.30]
    for(const u of offsets) ironWindow(face,u,.59,.61,1.68)
  }
  for(const face of [ne,sw]) {
    const m=face.width*.5
    face.face([[0,eaves],[face.width,eaves],[m,peak],[m,peak]],0,ashlar,21,ashlarStyle)
    face.face([[0,eaves-.06],[m,peak-.061],[m,peak+.055],[0,eaves+.10]],.061,paleStone,20)
    face.face([[m,peak-.061],[face.width,eaves-.06],[face.width,eaves+.10],[m,peak+.055]],.061,paleStone,20)
    face.surface(m-.23,m+.23,3.77,4.51,paleStone,.032,20)
    face.face([[m-.23,4.51],[m+.23,4.51],[m,4.84],[m,4.84]],.032,paleStone,20)
    face.surface(m-.14,m+.14,3.87,4.50,dark,.064,6)
    face.face([[m-.14,4.50],[m+.14,4.50],[m,4.69],[m,4.69]],.066,dark)
    face.glass(m-.095,m+.095,3.94,4.46,glass,1,.080,.18)
  }
  drawSlateRoof(batch,at,w,depth,eaves,peak)
  tube(batch,at(-.09,.065,eaves-.031),at(w+.09,.065,eaves-.031),.047,charcoal)
  tube(batch,at(w-.10,.09,.03),at(w-.10,.087,eaves-.064),.034,charcoal)
  long.signFace(anamSign('printWorksPlaque',geo.data.storefronts?.length ?? 0),.43,.38,w-.64,1.56,.078)

  apron(batch,printWorksPoint,terrain,-.13,w+2.02,.03,3.45,asphalt,kuRoadAsphalt,.071)
  apron(batch,printWorksPoint,terrain,w+.10,w+4.78,-depth,3.45,asphalt,kuRoadAsphalt,.071)
  const feet=[.31,2.10,4.07,5.88,8.06,10.03]
  for(let i=0;i<feet.length-1;i++) {
    const a=feet[i],b=feet[i+1],d=.94
    const warning=new Color(i===2?'#d65b3e':'#d9a743')
    const railAt=(u:number,h:number)=>{
      const [x,z]=printWorksPoint(u,d)
      return [x,terrain(x,z)+h,z] as Vertex
    }
    for(let j=0;j<3;j++) {
      const u=a+(b-a)*j/3,v=a+(b-a)*(j+1)/3
      tube(batch,railAt(u,.24),railAt(v,.69),.013,warning)
      tube(batch,railAt(u,.69),railAt(v,.24),.013,warning)
    }
    tube(batch,railAt(a,.06),railAt(a,.78),.037,warning)
  }
  const u=w+1.04,d=-depth+1.48
  const [x,z]=printWorksPoint(u,d),base=terrain(x,z)
  tube(batch,[x,base+.056,z],[x,base+1.95,z],.024,aluminum)
  tube(batch,[x,base+.022,z],[x,base+.073,z],.20,stone,.17)
  const [a,b]=printWorksPoint(u-.08,d+.58),[c,f]=printWorksPoint(u-.08,d-.58)
  const signs=new Wall(batch,[a,base,b],[c,base,f],[printWorksAlong[0],0,printWorksAlong[1]],2.35)
  signs.disc(.58,1.79,.138,.219,blue)
  signs.disc(.58,1.79,.145,.174,white)
  signs.signFace(anamSign('printWorksTurn',geo.data.storefronts?.length ?? 0),.258,.258,.58,1.787,.153)
  signs.disc(.58,1.10,.092,.32,aluminum)
  signs.disc(.58,1.10,.10,.291,new Color('#777771'))
}
