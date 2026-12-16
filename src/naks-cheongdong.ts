import { Color } from 'three'
import type { Wall } from './gwanak-facades'
import type { GeometryBatch, Normal } from './meshes'
import { artbox } from './naks-shop-layout'
import { hongkong, hongCeiling, hongDoorPoints, hongFloor, hongStairEnd } from './naks-cheongdong-layout'

const black=new Color('#30353a'), warmGray=new Color('#8d867a'), granite=new Color('#a39f96')
const ivory=new Color('#ece7dc'), white=new Color('#deddd9'), metal=new Color('#8a8e8e')
const red=new Color('#a12c2a'), trimRed=new Color('#792d2d'), brown=new Color('#6c5040')
const concrete=new Color('#7f7b72'), stairStone=new Color('#b5aea0'), leather=new Color('#393534')
const brass=new Color('#c5aa72'), glass=new Color('#aeb6b4'), charcoal=new Color('#474344')
const light=new Color('#ffe9c2'), whiteLight=new Color('#fffbeb'), interior=42
const up:Normal=[0,1,0],down:Normal=[0,-1,0]
const merchandise=['#cf9aaf','#88aeb5','#ceb065','#e3d0bd','#a97179','#9aac8b','#c58b59','#777d9e'].map(tint=>new Color(tint))

type Display={left:number;right:number;near:number;far:number}

function displayRack(wall:Wall,area:Display,floor:number,rows:number,seed:number) {
  const {width:w}=wall
  const left=area.left*w,right=area.right*w,back=-area.far,front=-area.near
  const height=.31+rows*.34,mid=(left+right)*.5
  wall.fixture(mid-.027,mid+.027,floor+.15,floor+height,back,front,black,interior)
  for (let d=back+.03;d<=front-.02;d+=1.14) {
    for(const side of [left+.024,right-.024])wall.fixture(side-.025,side+.025,floor,floor+height,d-.027,d+.027,black,interior)
  }
  for(let row=0;row<rows;row++) {
    const y=floor+.19+row*.34
    wall.fixture(left,right,y-.065,y,back,front,white,interior)
    for(let d=back+.11,i=0;d<front-.126;d+=.245,i++) {
      for (const [side,edge] of [[left+.024,mid-.045],[mid+.045,right-.024]]) {
        const tone=merchandise[(seed+row*3+i+(side>mid?3:0))%merchandise.length]
        const high=y+.13+((seed+i*3+row)%7)*.021
        wall.fixture(side,edge,y,high,d-.094,d+.086,tone,interior)
        if ((i+row)%3!==1) wall.fixture(side-.003,edge+.003,high-.063,high-.032,d-.097,d+.088,ivory,interior)
      }
    }
  }
  wall.fixture(left,right,floor+height-.035,floor+height,back,front,black,interior)
}

function artboxShop(wall:Wall,offset:number,glazing:GeometryBatch) {
  const {width:w}=wall
  const {left,right,doorLeft,doorRight,floor,soffit,depth,landing,racks,islands,columns,checkout,wallShelves}=artbox
  const l=left*w,r=right*w,a=doorLeft*w,b=doorRight*w
  const ceiling=soffit-.31
  wall.surface(0,l,0,soffit,granite,0,21,.62)
  wall.surface(r,w,0,soffit,granite,0,21,.62)
  wall.surface(l,r,0,floor,granite,0,21,.65)
  wall.panel(.12,w-.14,soffit-.56,soffit+.58,white,.325,21)
  wall.naksSign('naksArtbox1922',offset,w*.510,soffit+.016,.350)
  wall.panel(.13,w-.12,soffit-.60,soffit-.545,black,.345)
  for(const [start,end] of [[l,a],[b,r]]) {
    const panes=Math.round((end-start)/1.29)
    for(let i=0;i<=panes;i++) {
      const u=start+(end-start)*i/panes
      wall.fixture(u-.027,u+.027,floor,soffit-.55,-.048,.058,black)
    }
    wall.translucentPane(glazing,start+.025,end-.025,floor+.105,soffit-.59,glass,.009)
    wall.fixture(start,end,floor+.029,floor+.108,-.05,.054,black)
  }
  wall.fixture(l,r,soffit-.685,soffit-.623,-.12,.064,metal)
  // The entry clears the carriage of each glass leaf to the inside of its jamb.
  for(const [pivot,toward] of [[a,-1],[b,1]]) {
    const door=wall.segment([pivot,0],[pivot+toward*.13,-1.07])
    door.translucentPane(glazing,.029,door.width-.03,floor+.10,soffit-.739,glass,0)
    for(const u of [.025,door.width-.025]) door.fixture(u-.022,u+.022,floor,soffit-.701,-.029,.028,metal)
    for(const y of [floor+.045,soffit-.730]) door.fixture(0,door.width,y-.041,y+.014,-.027,.026,metal)
    door.fixture(door.width-.115,door.width-.073,floor+.88,floor+1.28,-.053,.055,black)
  }
  wall.deck(l,r,floor,-depth,landing.depth,new Color('#c8c0ab'),20)
  wall.ramp(a-.67,b+.65,landing.depth,landing.depth+landing.run,floor,floor-landing.rise,granite)
  wall.deck(l,r,ceiling,-depth,-.12,white,interior,down)
  wall.side(l,floor,ceiling,-depth,0,1,white,interior)
  wall.side(r,floor,ceiling,-depth,0,-1,warmGray,interior)
  wall.surface(l,r,floor,ceiling,white,-depth,interior)
  wall.surface(l,r,floor+.02,floor+.15,black,-depth+.011,6)
  for(let u=l+1.5;u<r;u+=3.32) {
    wall.fixture(u-.113,u+.113,ceiling-.208,ceiling,-depth,0,white,interior)
    wall.deck(u-.113,u+.113,ceiling-.216,-depth,0,white,interior,down)
  }
  for(let d=-.64;d>-depth;d-=2.74) {
    wall.deck(l,r,ceiling-.216,d-.11,d+.11,white,interior,down)
    for(let u=l+.79;u<r-.13;u+=1.52)wall.ceilingRing(u,d-.65,ceiling-.032,.112,.111,whiteLight,34)
  }
  for(const column of columns) {
    wall.fixture(column.left*w,column.right*w,floor,ceiling,-column.far,-column.near,white,interior)
    wall.fixture(column.left*w-.016,column.right*w+.016,floor,floor+1.66,-column.far-.014,-column.near+.014,black,interior)
  }
  racks.forEach((rack,i)=>displayRack(wall,rack,floor,5,i))
  islands.forEach((rack,i)=>displayRack(wall,rack,floor,3,i+4))
  const shelfL=wallShelves.left*w,shelfR=wallShelves.right*w
  wall.fixture(shelfL,shelfR,floor,floor+2.06,-wallShelves.far,-wallShelves.far+.072,black,interior)
  for(let row=0;row<5;row++) {
    const y=floor+.26+row*.345
    wall.fixture(shelfL,shelfR,y-.045,y,-wallShelves.far,-wallShelves.near,white,interior)
    for(let u=shelfL+.09,i=0;u<shelfR-.25;u+=.28,i++) {
      const tone=merchandise[(Math.floor(i/3)+row*3)%merchandise.length]
      const high=y+.13+(i%5)*.027
      wall.fixture(u,u+.239,y,high,-wallShelves.far+.075,-wallShelves.near-.045,tone,interior)
      wall.surface(u+.022,u+.215,high-.10,high-.069,ivory,-wallShelves.near-.043,interior)
    }
  }
  wall.fixture(checkout.left*w,checkout.right*w,floor,floor+.93,-checkout.far,-checkout.near,ivory,interior)
  wall.fixture(checkout.left*w-.04,checkout.right*w+.03,floor+.92,floor+.975,-checkout.far-.03,-checkout.near+.03,black,interior)
  for(const u of [checkout.left*w+.49,checkout.right*w-.50]) {
    wall.fixture(u-.15,u+.15,floor+.975,floor+1.27,-checkout.near-.30,-checkout.near-.22,black,interior)
    wall.surface(u-.122,u+.122,floor+1.01,floor+1.23,glass,-checkout.near-.217,34)
  }
  wall.naksSign('naksArtboxCheckout',offset,(checkout.left+checkout.right)*w*.5,floor+2.03,-depth+.011)
}

function stairEntrance(wall:Wall,offset:number,glazing:GeometryBatch) {
  const {portal,stairs,landing,room}=hongkong,w=wall.width
  const l=portal.left*w,r=portal.right*w,a=stairs.left*w,b=stairs.right*w
  const mouth=-portal.near,back=-portal.far
  wall.fixture(l,a,stairs.street-.14,2.85,back,mouth,trimRed,21,.66)
  wall.fixture(b,r,stairs.street-.14,2.85,back,mouth,trimRed,21,.66)
  wall.fixture(l-.11,r+.12,2.79,3.29,back-.10,mouth+.26,charcoal,21,.75)
  wall.fixture(l-.17,r+.17,3.27,3.41,back-.16,mouth+.38,red)
  for(let y=2.832;y<3.274;y+=.039)wall.surface(l-.095,r+.094,y,y+.017,metal,mouth+.272,6)
  wall.naksSign('naksHongKong1922',offset,(l+r)*.5,3.034,mouth+.286)
  wall.deck(l-.11,r+.12,2.785,back-.10,mouth+.25,black,interior,down)
  for(const d of [mouth+.11,.58,-.30]) {
    for(const u of [a+.30,(a+b)*.5,b-.30])wall.ceilingRing(u,d,2.78,.080,.079,light,34)
  }
  for(const u of [a+.032,b-.038])wall.fixture(u-.025,u+.025,stairs.street,2.789,mouth-.102,mouth-.018,black)
  wall.naksSign('naksHongHours',offset,(l+a)*.5,2.04,mouth+.005)
  const door=wall.segment(...hongDoorPoints(w))
  door.translucentPane(glazing,.041,door.width-.041,stairs.street+.27,2.699,glass,0)
  door.fixture(.0,door.width,stairs.street,stairs.street+.24,-.027,.060,trimRed)
  door.fixture(.0,door.width,2.696,2.749,-.026,.029,black)
  for(const u of [.027,door.width-.027])door.fixture(u-.024,u+.024,stairs.street,2.749,-.025,.027,black)
  door.fixture(door.width-.112,door.width-.08,1.25,1.53,-.041,.076,black)
  door.naksSign('naksHongDoor',offset,door.width*.51,1.62,.032)

  wall.deck(a,b,stairs.street,-stairs.near,mouth+.23,metal,20)
  const coverNear=portal.far-.12,coverFar=hongStairEnd+.21
  const coverTop=2.781,coverEnd=.305
  wall.ramp(a-.081,b+.083,-coverFar,-coverNear,coverEnd+.12,coverTop+.12,charcoal)
  wall.ramp(a,b,-coverFar,-coverNear,coverEnd,coverTop,warmGray,-1)
  for(const d of [1.62,2.93,4.19]) {
    const ceiling=coverTop+(coverEnd-coverTop)*(d-coverNear)/(coverFar-coverNear)
    wall.ceilingRing((a+b)*.5,-d,ceiling-.017,.085,.084,light,34)
  }
  for(let step=0;step<stairs.steps;step++) {
    const y=stairs.street-(step+1)*stairs.rise,d=stairs.near+step*stairs.tread
    wall.deck(a,b,y,-d-stairs.tread,-d,stairStone,20)
    // Riser faces downstairs where it is visible when returning to the street.
    wall.fixture(a,b,y,y+stairs.rise,-d-.022,-d+.004,concrete,interior)
    wall.deck(a,b,y+.012,-d-stairs.tread+.014,-d-stairs.tread+.050,black,interior)
  }
  for(const [i,u] of [a,b].entries()) {
    const facing=i===0?1:-1
    const inner=u+facing*.010
    wall.side(inner,hongFloor,coverTop,-coverNear,-stairs.near,facing,concrete,interior)
    const lining=i===0 ? wall.segment([u,-coverNear],[u,-coverFar]) : wall.segment([u,-coverFar],[u,-coverNear])
    const tops=i===0 ? [coverTop+.12,coverEnd+.12] : [coverEnd+.12,coverTop+.12]
    lining.face([[0,hongFloor],[lining.width,hongFloor],[lining.width,tops[1]],[0,tops[0]]],0,concrete,interior)
    wall.side(inner+facing*.007,hongFloor,stairs.street+.11,-hongStairEnd,-stairs.near,facing,charcoal,interior)
    wall.stairRail(u+facing*.062,-stairs.near-.04,-hongStairEnd,stairs.street+.86,hongFloor+.86,red)
    for(let i=1;i<stairs.steps;i+=4) {
      const d=stairs.near+i*stairs.tread,y=stairs.street-i*stairs.rise
      wall.fixture(u+facing*.061-.02,u+facing*.061+.02,y+.62,y+.87,-d-.016,-d+.016,trimRed,interior)
    }
    if (i===1) {
      const retaining=wall.segment([u+.089,-portal.far-.32],[u+.089,mouth+.24])
      for(let y=.38;y<2.60;y+=.203)retaining.fixture(0,retaining.width,y,y+.185,-.085,.036,brown,20)
    }
  }
  const stairSide=wall.segment([a+.013,mouth-.19],[a+.013,-hongStairEnd+.18])
  stairSide.naksSign('naksHongStair',offset,1.92,1.39,.014)
  stairSide.naksSign('naksHongStair',offset,3.65,.52,.014)
  wall.deck(a,b,.30,-landing.far,-hongStairEnd-.19,charcoal,interior,down)
  wall.fixture(a,b,hongCeiling,.317,-room.near-.091,-room.near-.004,concrete,interior)
  wall.deck(a,b,hongFloor,-landing.far,-hongStairEnd+.030,stairStone,20)
  for (const [u,facing] of [[a,1],[b,-1]]) {
    wall.side(u,hongFloor,.31,-landing.far,-hongStairEnd,facing,concrete,interior)
  }
}

function diningRoom(wall:Wall,offset:number) {
  const {room,stairs,benches,tables,counter,kitchen}=hongkong,w=wall.width
  const l=room.left*w,r=room.right*w,near=-room.near,far=-room.far,entry=stairs.left*w
  wall.deck(l,r,hongFloor,far,near,stairStone,20)
  wall.deck(l,r,hongCeiling,far,near,charcoal,interior,down)
  wall.surface(l,r,hongFloor,hongCeiling,charcoal,far,interior)
  wall.fixture(l,entry,hongFloor,hongCeiling,near-.065,near,brown,interior)
  wall.side(l,hongFloor,hongCeiling,far,near,1,charcoal,interior)
  wall.side(r,hongFloor,hongCeiling,far,near,-1,charcoal,interior)
  wall.surface(l,r,hongCeiling-.46,hongCeiling-.18,red,far+.026,interior)
  for(const [x,facing] of [[l+.031,1],[r-.031,-1]])wall.side(x,hongCeiling-.46,hongCeiling-.18,far,near,facing,red,interior)
  const posters=['naksHongJajang','naksHongJjamppong','naksHongSweetPork','naksHongJjamppong'] as const
  for(let i=0;i<8;i++)wall.naksSign(posters[i%posters.length],offset,l+1.36+i*2.37,hongFloor+1.67,far+.048)
  for(const fraction of [.21,.63]) {
    const d=far+(near-far)*fraction
    wall.fixture(l,r,hongCeiling-.243,hongCeiling-.093,d-.152,d+.152,metal,interior)
    wall.deck(l,r,hongCeiling-.247,d-.152,d+.152,metal,interior,down)
    for(let u=l+.33;u<r;u+=2.19)wall.deck(u-.022,u+.022,hongCeiling-.255,d-.158,d+.158,concrete,interior,down)
  }
  for(const d of [far+1.01,far+2.90,near-.60]) {
    for(let u=l+.57;u<r;u+=1.54) {
      wall.round(u,d,hongCeiling-.185,hongCeiling-.047,.073,.056,black,black,interior)
      wall.ceilingRing(u,d,hongCeiling-.189,.067,.066,light,34)
    }
  }
  for(const bench of benches) {
    const a=bench.left*w,b=bench.right*w
    wall.fixture(a,b,hongFloor+.09,hongFloor+.49,-bench.far,-bench.near,leather,interior)
    wall.fixture(a,b,hongFloor+.47,hongFloor+1.04,-bench.far,-bench.far+.16,charcoal,interior)
    for(let u=a+.17;u<b;u+=.25)wall.disc(u,hongFloor+.79,-bench.far+.166,.020,black)
  }
  for(const table of tables) {
    const a=table.left*w,b=table.right*w,front=-table.near,back=-table.far
    wall.fixture(a,b,hongFloor+.743,hongFloor+.803,back,front,brown,interior)
    for(const u of [a+.11,b-.11])for(const d of [front-.097,back+.097]) {
      wall.fixture(u-.034,u+.034,hongFloor,hongFloor+.75,d-.034,d+.034,black,interior)
    }
    const center=(a+b)*.5
    for(const u of [a+.31,b-.31]) {
      wall.fixture(u-.20,u+.20,hongFloor+.40,hongFloor+.46,front-.035,front+.30,leather,interior)
      wall.fixture(u-.20,u+.20,hongFloor+.45,hongFloor+.84,front+.26,front+.31,black,interior)
      for(const x of [u-.18,u+.18])wall.fixture(x-.021,x+.021,hongFloor,hongFloor+.43,front+.21,front+.25,black,interior)
    }
    wall.fixture(center-.146,center+.146,hongFloor+.80,hongFloor+1.04,back+.11,back+.161,black,interior)
    wall.naksSign('naksHongTerminal',offset,center,hongFloor+.925,back+.164)
  }
  const serviceL=counter.left*w,serviceR=counter.right*w
  wall.fixture(serviceL,serviceR,hongFloor,hongFloor+.98,-counter.far,-counter.near,brown,interior)
  wall.fixture(serviceL-.055,serviceR+.055,hongFloor+.975,hongFloor+1.028,-counter.far-.06,-counter.near+.054,black,interior)
  wall.naksSign('naksHongSelf',offset,(serviceL+serviceR)*.5,hongFloor+.61,-counter.near+.015)
  for(let u=serviceL+.22;u<serviceR-.20;u+=.47)wall.round(u,-counter.near-.40,hongFloor+1.027,hongFloor+1.129,.105,.115,metal,white,interior)
  const kitchenL=kitchen.left*w,kitchenR=kitchen.right*w
  wall.fixture(kitchenL,kitchenR,hongFloor,hongFloor+1.07,-kitchen.far,-kitchen.near,metal,interior)
  wall.glass(kitchenL,kitchenR,hongFloor+1.08,hongFloor+2.11,glass,2,-kitchen.far,.74)
  wall.fixture(kitchenL,kitchenR,hongFloor+2.11,hongFloor+2.43,-kitchen.far-.06,-kitchen.near,black,interior)
  wall.surface(kitchenL,kitchenR,hongFloor+2.25,hongFloor+2.30,brass,-kitchen.far+.006,6)
}

export function cheongdongGround(wall:Wall,signOffset:number,glazing:GeometryBatch) {
  artboxShop(wall,signOffset,glazing)
  stairEntrance(wall,signOffset,glazing)
  diningRoom(wall,signOffset)
}
