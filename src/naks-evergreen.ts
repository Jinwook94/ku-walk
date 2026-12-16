import { Color } from 'three'
import type { GeometryBatch } from './meshes'
import type { Wall } from './gwanak-facades'
import { evergreenAudrey, evergreenMarket, evergreenMarketRise, hansolParking } from './naks-shop-layout'
import { stockShelves } from './naks-usong'

const paleStone=new Color('#aaa7a1')
const ivory=new Color('#c5beb0')
const molding=new Color('#b9b3a2')
const granite=new Color('#9d9990')
const black=new Color('#333638')
const steel=new Color('#b3b6b0')
const greenGlass=new Color('#5a7775')
const bayGlass=new Color('#447488')
const shopBlue=new Color('#2f5791')
const cyan=new Color('#5ab1c4')
const emerald=new Color('#34766b')
const cream=new Color('#dad4c6')
const wood=new Color('#604c3e')
const shopLight=new Color('#deded1')
const tile=new Color('#a5a49e')
const gold=new Color('#be9c53')
const paint=new Color('#c6be9e')
const dim=new Color('#5a5751')
const down:[number,number,number]=[0,-1,0]

function window(wall:Wall,l:number,r:number,y:number,h:number,color=greenGlass,depth=.078) {
  wall.panel(l-.052,r+.055,y-.047,y+h+.044,black,depth-.019)
  wall.glass(l,r,y,y+h,color,1,depth,.75)
  wall.panel((l+r)*.5-.026,(l+r)*.5+.026,y,y+h,black,depth+.014)
}

function sill(wall:Wall,l:number,r:number,y:number,h:number,rail:boolean) {
  window(wall,l,r,y,h)
  wall.fixture(l-.095,r+.103,y-.095,y+.002,-.021,.193,molding,21)
  wall.fixture(l-.106,r+.106,y+h+.046,y+h+.168,-.019,.169,molding,21)
  if(!rail) return
  for (const k of [.14,.32,.51])wall.fixture(l,r,y+k,y+k+.020,.204,.242,steel)
  for (const x of [l+.03,(l+r)*.5,r-.03])wall.fixture(x-.018,x+.018,y+.007,y+.551,.203,.244,steel)
  wall.fixture(r-.61,r-.05,y+.018,y+.426,.081,.214,ivory)
  wall.disc(r-.33,y+.232,.221,.145,steel)
  wall.disc(r-.33,y+.232,.225,.117,granite)
}

export function hansolFacade(wall:Wall,offset:number) {
  const {width:w,height:h,normal}=wall
  const front=normal[2]>.85 && w>7.9 && w<8.7
  wall.surface(0,w,front?2.60:0,h,paleStone,0,23,4)
  const bays=front?[[.092,.477],[.561,.912]]:[[.072,.197],[.266,.370],[.477,.574],[.699,.810],[.863,.950]]
  if(w>5)for(const y of [3.57,6.03,8.46,10.86]){
    for(const [l,r] of bays){
      const a=w*l,b=w*r
      window(wall,a,b,y,1.49,greenGlass,.088)
      wall.fixture(a-.057,b+.062,y-.12,y+.007,-.035,.207,ivory,21)
      if(!front)continue
      for(const h of [.071,.46,.594]){
        wall.fixture(a-.014,b+.025,y+h,y+h+.029,.206,.259,steel)
      }
      for(let x=a+.032;x<b;x+=.112){
        wall.fixture(x-.012,x+.012,y+.045,y+.597,.217,.242,steel)
      }
    }
    wall.fixture(0,w,y-.387,y-.261,-.059,.131,molding,21)
  }
  wall.fixture(0,w,h-.162,h,-.041,.169,molding,21)
  if(!front)return
  const {left,right,floor,height,depth}=hansolParking
  const l=w*left,r=w*right
  for(const [a,b] of [[0,l],[r,w]]){
    wall.fixture(a,b,0,height,-.12,.094,paleStone,23,4)
  }
  wall.deck(l,r,floor,-depth,.046,tile,20)
  wall.deck(l,r,height,-depth,.028,dim,20,down)
  wall.surface(l,r,floor,height,dim,-depth,21,.7)
  wall.side(l,floor,height,-depth,0,1,ivory,21)
  wall.side(r,floor,height,-depth,0,-1,ivory,21)
  for(const x of [l+.27,r-.31]){
    wall.deck(x,x+.052,floor+.013,-depth+.47,-.08,paint,6)
    wall.fixture(x-.009,x+.12,height-.063,height-.025,-6.1,-4.4,shopLight,34)
  }
  wall.surface(0,w,height-.015,3.43,ivory,.153,23,4)
  wall.naksSign('naksHansolGarage',offset,w*.528,3.048,.164)
  wall.naksSign('naksHansolAddress',offset,.231,2.28,.111)
}

function room(wall:Wall,plan:{left:number;right:number;floor:number;soffit:number;depth:number},base:Color) {
  const {width:w}=wall,{left,right,floor:y,soffit,depth}=plan,l=w*left,r=w*right
  wall.deck(l,r,y,-depth,.025,base,21)
  wall.deck(l,r,soffit,-depth,.026,cream,6,down)
  wall.surface(l,r,y,soffit,cream,-depth,21,.55)
  wall.side(l,y,soffit,-depth,0,1,cream)
  wall.side(r,y,soffit,-depth,0,-1,cream)
}

function glassEntry(wall:Wall,glazing:GeometryBatch,a:number,b:number,y:number,h:number,trim:Color,centerDepth=.082) {
  for(const x of [a,b])wall.fixture(x-.021,x+.021,y,h,-.013,centerDepth+.019,trim)
  wall.fixture(a,b,h-.024,h+.021,-.014,centerDepth+.018,trim)
  const open=wall.segment([a+.04,centerDepth],[a+.041,centerDepth-(b-a)+.07])
  open.translucentPane(glazing,.035,open.width-.044,y+.062,h-.037,greenGlass,.012)
  for(const x of [.020,open.width-.027])open.fixture(x-.016,x+.017,y,h-.013,.006,.048,trim)
  open.fixture(.019,open.width-.013,h-.041,h-.014,-.008,.043,trim)
  open.fixture(open.width-.113,open.width-.092,y+.84,y+1.16,.041,.073,steel)
}

function gsFront(wall:Wall,glazing:GeometryBatch,offset:number) {
  const w=wall.width,plan=evergreenMarket
  const {left,right,doorLeft,doorRight,floor:y,soffit,depth}=plan
  const l=w*left,r=w*right,a=w*doorLeft,b=w*doorRight
  room(wall,plan,tile)
  wall.deck(l,r,y,-.02,.79,wood,21)
  wall.ramp(a-.033,b+.032,.76,1.48,y,y-.19,wood)
  for(const [from,to] of [[l,a],[b,r]]){
    wall.translucentPane(glazing,from+.044,to-.043,y+.18,2.27,greenGlass,.073)
    wall.fixture(from,to,y,y+.187,-.013,.104,black)
    for(const x of [from+.025,(from+to)*.5,to-.027]) wall.panel(x-.015,x+.015,y,2.28,steel,.104)
  }
  wall.panel(l,r,2.215,2.36,steel,.097)
  glassEntry(wall,glazing,a,b,y,2.26,steel)
  wall.shopAwning(l-.085,r+.04,2.88,2.39,1.20,shopBlue,shopBlue)
  wall.fixture(l-.082,r+.035,2.985,3.256,-.012,.168,cyan)
  wall.panel(l+.02,r-.013,2.985,3.036,shopBlue,.174)
  wall.naksSign('naksEvergreenGs',offset,w*.664,3.138,.182)
  wall.naksSign('naksEvergreenPlatform',offset,w*.462,3.133,.183)
  for(const shelf of plan.fixtures)stockShelves(wall,w*shelf.left,w*shelf.right,shelf.near,shelf.far)
  const {left:cl,right:cr,near,far}=plan.cooler
  wall.fixture(w*cl,w*cr,y,2.32,-far,-near,ivory)
  for(let i=0;i<5;i++){
    const x=w*(cl+(cr-cl)*i/5),end=w*(cl+(cr-cl)*(i+1)/5)
    wall.glass(x+.032,end-.032,.396,2.173,bayGlass,1,-near+.02,.52)
    wall.fixture(x+.024,x+.051,.36,2.206,-near+.021,-near+.060,steel)
    stockShelves(wall,x+.052,end-.044,near-.03,near+.031)
  }
  const till=plan.checkout
  wall.fixture(w*till.left,w*till.right,y,.982,-till.far,-till.near,shopBlue)
  wall.fixture(w*till.left-.04,w*till.right+.027,.976,1.031,-till.far-.024,-till.near+.032,wood)
  wall.fixture(w*till.right-.39,w*till.right-.08,1.02,1.32,-1.17,-.942,black)
  for(const u of [.460,.740,.907]){
    wall.fixture(w*u-.035,w*u+.035,soffit-.037,soffit-.015,-depth+.58,-.57,shopLight,42)
  }
  for(const [from,to] of [[l+.05,a-.39],[b+.28,r-.052]]){
    wall.fixture(from,to,y,y+.682,.097,.744,ivory)
    wall.panel(from+.04,to-.04,y+.12,y+.59,shopBlue,.756)
    wall.naksSign('naksEvergreenEvent',offset,(from+to)*.5,y+.346,.761)
    wall.fixture(from-.014,to+.014,y+.663,y+.72,.081,.777,cyan)
  }
}

function audreyRoom(wall:Wall,glazing:GeometryBatch,offset:number) {
  const w=wall.width,plan=evergreenAudrey
  const {left,right,doorLeft,doorRight,floor:y,soffit,landing}=plan
  const l=w*left,r=w*right,a=w*doorLeft,b=w*doorRight
  room(wall,plan,new Color('#969390'))
  const jamb=new Color('#2b5e51')
  wall.translucentPane(glazing,l+.02,a-.025,y+.116,2.36,greenGlass,.079)
  wall.translucentPane(glazing,b+.023,r-.028,y+.155,2.36,greenGlass,.079)
  glassEntry(wall,glazing,a,b,y,2.35,emerald)
  wall.fixture(l,r,2.36,2.67,-.022,.103,jamb)
  wall.panel(l,a,y,y+.13,jamb,.103)
  wall.panel(b,r,y,y+.16,jamb,.103)
  for(let j=0;j<4;j++) {
    wall.fixture(l+(a-l)*j/4,l+(a-l)*j/4+.025,y,2.38,-.025,.110,jamb)
    wall.fixture(b+(r-b)*j/4,b+(r-b)*j/4+.025,y,2.38,-.025,.110,jamb)
  }
  wall.naksSign('naksEvergreenAudrey',offset,w*.747,3.17,.164)
  const leftStep=a-w*.035,rightStep=b+w*.035
  wall.fixture(l,r,0,y,-.006,landing.depth,molding,21)
  for(let i=1;i<=landing.steps;i++){
    const d=landing.depth+(i-1)*landing.tread, h=y-i*landing.riser
    wall.fixture(leftStep,rightStep,.026,h,d,d+landing.tread,molding,21)
  }
  for(const x of [leftStep+.039,rightStep-.039]){
    wall.stairRail(x,.24,1.27,y+.82,.91,steel)
    for(const [d,h] of [[.25,y],[.76,y-.262],[1.21,y-.524]]){
      wall.fixture(x-.021,x+.021,h,h+.81,d-.017,d+.024,steel)
    }
  }
  const {shelves,desk,chair}=plan
  wall.fixture(w*shelves.left,w*shelves.right,y,y+.84,-shelves.far,-shelves.near,new Color('#767773'))
  for(const h of [1.19,1.61,2.04]){
    wall.fixture(w*shelves.left,w*shelves.right,h,h+.041,-shelves.far,-shelves.near,cream)
    for(let i=0;i<9;i++){
      const d=-shelves.near-.22-i*.268
      wall.round(w*.86,d,h+.042,h+.158+(i%2)*.071,.039,.043,
        [shopBlue,cream,emerald,gold][i%4])
    }
  }
  wall.fixture(w*desk.left,w*desk.right,y,1.26,-desk.far,-desk.near,ivory)
  wall.fixture(w*desk.left-.02,w*desk.right+.019,1.247,1.29,-desk.far-.019,-desk.near+.03,cream)
  wall.fixture(w*chair.left,w*chair.right,y+.23,y+.635,-chair.far,-chair.near,dim)
  wall.fixture(w*chair.left-.016,w*chair.right+.015,y+.63,y+.762,-chair.far,-chair.near,shopLight)
  for (const d of [1.12,2.24,3.47,4.66,5.74]){
    wall.round(w*.699,-d,soffit-.026,soffit,.038,.043,shopLight,shopLight,42)
  }
}

export function evergreenFacade(wall:Wall,offset:number,glazing?:GeometryBatch) {
  const {width:w,height:h,normal}=wall
  const front=normal[2]<-.84 && w>10 && w<11.5
  const west=normal[0]<-.84 && w>14
  const groundWall = 2.79+(front?evergreenMarketRise:0)
  wall.surface(0,w,front||west?groundWall:0,h,granite,0,23,4)
  wall.fixture(0,w,h-.232,h,-.11,.216,molding,21)
  const stations=front ? [.416,.789] : west ? [.147,.406,.660,.883] : [.29,.71]
  for (let i=0;i<4;i++){
    const y=4.20+i*2.59
    for(const fraction of stations) {
      const x=w*fraction,half=Math.min(1.01,w*.085)
      sill(wall,x-half,x+half,y,1.27,west)
    }
  }
  if(!front&&!west)return
  const topLeft=w*(front?.34:.055),topRight=w*.954
  wall.fixture(topLeft-.07,topRight+.07,h-2.01,h-1.78,-.052,.132,black)
  wall.fixture(topLeft-.09,topRight+.11,h-.77,h-.64,-.048,.162,black)
  for(let i=0;i<5;i++){
    const x=topLeft+(topRight-topLeft)*i/5
    const end=topLeft+(topRight-topLeft)*(i+1)/5
    window(wall,x+.030,end-.030,h-1.77,.98,bayGlass)
  }
  if(west)wall.fixture(0,w,2.77,2.88,-.021,.161,molding,21)
  if(front) {
    wall.surface(0,w*evergreenMarket.left,0,groundWall+.01,ivory,0,23,4)
    wall.surface(w*evergreenMarket.right,w,0,groundWall+.01,ivory,0,23,4)
    wall.surface(w*evergreenMarket.left,w*evergreenMarket.right,0,evergreenMarketRise+.21,ivory,0,23,4)
    wall.surface(w*evergreenMarket.left,w*evergreenMarket.right,2.35+evergreenMarketRise,groundWall+.01,ivory,0,23,4)
    const x=w*.179
    wall.shopfront(x-.71,x+.69,.21,2.54,x,1.02,steel,bayGlass,.098)
    for(const [a,b] of [[.715,.926],[.799,1.01]]){
      for(let i=0;i<14;i++){
        const u=i*Math.PI/14,v=(i+1)*Math.PI/14
        wall.face([[x+a*Math.cos(u),2.28+a*Math.sin(u)],[x+b*Math.cos(u),2.28+b*Math.sin(u)],
          [x+b*Math.cos(v),2.28+b*Math.sin(v)],[x+a*Math.cos(v),2.28+a*Math.sin(v)]],.21+i%2*.001,ivory,21)
      }
    }
    const curve=(i:number)=>[x-.86*Math.cos(i*Math.PI/9),.035+.41*Math.sin(i*Math.PI/9)] as const
    for(let i=0;i<9;i++){
      const pane=wall.segment(curve(i+1),curve(i))
      pane.panel(0,pane.width,3.08,4.54,molding,.015,21)
      for(let y=4.55;y<h-.95;y+=1.61){
        pane.glass(0,pane.width,y,Math.min(y+1.54,h-.86),bayGlass,1,.022,.79)
        pane.panel(0,pane.width,y-.022,y+.017,black,.037)
      }
      if(i%2===0)pane.panel(0,.026,4.52,h-.85,black,.036)
    }
    if(glazing)gsFront(wall.raisedBy(evergreenMarketRise),glazing,offset)
    return
  }
  const l=w*evergreenAudrey.left,r=w*evergreenAudrey.right
  wall.surface(0,l,0,2.80,ivory,0,23,4)
  wall.surface(r,w,0,2.80,ivory,0,23,4)
  wall.surface(l,r,2.67,2.80,ivory,0,23,4)
  window(wall,w*.139,w*.365,.95,1.23,bayGlass)
  wall.fixture(.26,w*.491,2.98,3.27,-.018,.158,cyan)
  wall.panel(.26,w*.491,2.979,3.045,shopBlue,.172)
  wall.naksSign('naksEvergreenGs',offset,w*.275,3.13,.175)
  wall.naksSign('naksEvergreenPlatform',offset,w*.111,3.137,.174)
  for(const u of [.121,.221,.343]){
    const x=w*u
    wall.fixture(x-.31,x+.31,.12,.82,.04,.43,ivory)
    for(let j=0;j<4;j++)wall.panel(x-.241,x+.245,.237+j*.119,.267+j*.119,steel,.442)
  }
  if(glazing)audreyRoom(wall,glazing,offset)
}
