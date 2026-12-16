import { Color } from 'three'
import type { Wall } from './gwanak-facades'
import type { GeometryBatch, Normal } from './meshes'
import { lensmeShop } from './naks-shop-layout'

const steel=new Color('#8e8a84'), quartz=new Color('#cecfcb'), white=new Color('#dddad7')
const tile=new Color('#b6b6ae'), grout=new Color('#95968f'), shadow=new Color('#35323d')
const violet=new Color('#6e4d9c'), lilac=new Color('#a588c2'), light=new Color('#eae3f3')
const glass=new Color('#9da4a8'), glassRail=new Color('#514c4b')
const stockColors=['#ebdfd4','#9d83bf','#bad8dd','#eee1e7','#c6bfca','#bf9ab9'].map(value=>new Color(value))
const down:Normal=[0,-1,0]
const lit=42

export function lensme1924(wall:Wall,offset:number,glazing?:GeometryBatch) {
  const {width:w}=wall
  const {left,right,doorLeft,doorRight,floor,soffit,depth,landing}=lensmeShop
  const l=w*left,r=w*right,a=w*doorLeft,b=w*doorRight
  const head=2.88
  wall.fixture(l-.064,r+.063,3.08,4.54,-.057,.180,shadow)
  wall.fixture(l-.034,r+.034,3.102,4.515,.145,.203,violet)
  wall.naksSign('naksLens1924',offset,(l+r)*.5,3.808,.214)
  wall.fixture(l,r,soffit-.061,soffit+.03,-.071,.197,steel)
  for(const [from,to] of [[l,a],[b,r]]) {
    if(glazing) wall.translucentPane(glazing,from+.022,to-.021,floor+.04,head,glass,.077,.17)
    else wall.surface(from+.022,to-.021,floor+.04,head,glass,.078,22,.55)
    wall.fixture(from-.022,from+.021,floor,head,-.037,.112,steel)
    wall.fixture(to-.022,to+.021,floor,head,-.037,.112,steel)
    wall.fixture(from,to,floor,floor+.047,-.041,.11,steel)
  }
  wall.fixture(l,r,head-.023,head+.037,-.07,.124,steel)
  if(glazing) wall.translucentPane(glazing,l+.015,r-.015,head+.035,soffit-.063,glass,.077)
  else wall.surface(l+.015,r-.015,head+.035,soffit-.063,glass,.078,22,.55)
  const leaf=b+.017
  wall.side(leaf,floor+.044,head-.063,-.86,.075,-1,glass,22,.65)
  for(const y of [floor+.038,head-.047]) wall.fixture(leaf-.021,leaf+.022,y-.018,y+.017,-.887,.098,steel)
  for(const d of [-.86,.071]) wall.fixture(leaf-.022,leaf+.022,floor,head-.031,d-.019,d+.018,steel)
  wall.fixture(leaf-.036,leaf+.035,1.13,1.51,-.795,-.759,glassRail)
  wall.naksSign('naksLensPoster1924',offset,(l+a)*.5,1.35,.099)
  wall.naksSign('naksLensPoster1924',offset,(b+r)*.5,1.35,.099)
  wall.deck(a,b,floor,0,landing.depth,quartz,20)
  wall.ramp(a,b,landing.depth,landing.depth+landing.run,floor,floor-landing.rise,steel)
  wall.deck(a,b,floor+.009,.002,.093,glassRail,20)

  wall.deck(l,r,floor,-depth,0,tile,lit)
  for(let u=l+.545;u<r;u+=.545) wall.deck(u-.004,u+.004,floor+.004,-depth,0,grout,6)
  for(let d=-.545;d>-depth;d-=.545) wall.deck(l,r,floor+.004,d-.004,d+.004,grout,6)
  wall.deck(l,r,soffit,-depth,0,white,lit,down)
  wall.side(l,floor,soffit,-depth,0,1,white,lit)
  wall.side(r,floor,soffit,-depth,0,-1,white,lit)
  wall.surface(l,r,floor,soffit,white,-depth,lit)
  for(const d of [-.82,-2.82,-4.84,-6.82]) {
    for(const u of [l+.54,r-.54]) {
      wall.round(u,d,soffit-.046,soffit-.013,.101,.115,light,white,34)
    }
  }
  stockShelves(wall)
  sampleDisplays(wall,offset)
  const {counter}=lensmeShop
  const cashL=w*counter.left,cashR=w*counter.right
  wall.fixture(cashL,cashR,floor,floor+.89,-counter.far,-counter.near,quartz,lit)
  wall.surface(cashL+.12,cashR-.12,floor+.50,floor+.65,lilac,-counter.near+.016,lit)
  wall.fixture(cashL+.23,cashL+.66,floor+1.02,floor+1.41,-counter.near-.22,-counter.near-.168,shadow)
  wall.fixture(cashL+.39,cashL+.47,floor+.88,floor+1.04,-counter.near-.29,-counter.near-.17,shadow)
}

function stockShelves(wall:Wall) {
  const w=wall.width, shelf=lensmeShop.stockWall, floor=lensmeShop.floor
  const edge=w*shelf.left,back=w*shelf.right
  wall.fixture(edge,back,floor,2.70,-shelf.far,-shelf.near,violet,lit)
  for(const [lo,hi] of [[1.85,3.31],[3.39,4.96],[5.02,6.61],[6.67,7.55]]) {
    wall.side(edge-.013,floor+.29,2.22,-hi,-lo,-1,shadow,lit)
    for(let row=0;row<8;row++) {
      const y=floor+.46+row*.204
      wall.fixture(edge-.093,edge+.034,y-.051,y-.022,-hi,-lo,lilac,lit)
      for(let d=-hi+.052,i=0;d<-lo-.070;d+=.119,i++) {
        const color=stockColors[(i*5+row*7)%stockColors.length]
        wall.fixture(edge-.077,edge-.025,y-.018,y+.106,d,d+.086,color,lit)
      }
    }
  }
  wall.side(edge-.026,2.29,2.61,-shelf.far,-shelf.near,-1,lilac,lit)
}

function sampleDisplays(wall:Wall,offset:number) {
  const w=wall.width, {floor,sampleWall,island}=lensmeShop
  const a=w*sampleWall.left,b=w*sampleWall.right
  wall.fixture(a,b,floor,floor+.88,-sampleWall.far,-sampleWall.near,quartz,lit)
  for(const [near,far,color] of [[1.23,2.89,glass],[2.94,4.78,lilac]] as const) {
    wall.fixture(a,b,1.91,2.79,-far,-near,steel)
    wall.side(b+.015,1.97,2.73,-far+.047,-near-.047,1,color,34,.55)
    wall.side(b+.020,1.58,1.84,-far+.029,-near-.029,1,violet,34,.51)
  }
  const chips=[lilac,light,glass,white]
  for(let col=0;col<5;col++) {
    const depth=-sampleWall.near-.16-col*.69
    wall.fixture(a,b,floor+.895,floor+1.52,depth-.59,depth,steel,lit)
    for(let row=0;row<5;row++) {
      const y=floor+.97+row*.101
      wall.side(b+.014,y,y+.064,depth-.555,depth-.035,1,chips[(row+col)%chips.length],lit)
    }
  }
  const l=w*island.left,r=w*island.right
  wall.fixture(l,r,floor+.08,floor+.92,-island.far,-island.near,quartz,lit)
  wall.fixture(l+.05,r-.05,floor+.14,floor+.68,-island.near+.008,-island.near+.040,violet,lit)
  wall.naksSign('naksLensCounter1924',offset,(l+r)*.5,floor+.40,-island.near+.048)
  wall.fixture(l+.06,r-.07,floor+.92,floor+.971,-island.far-.06,-island.near+.064,white,lit)
  for(const u of [l+(r-l)*.25,l+(r-l)*.75]) {
    wall.fixture(u-.27,u+.27,floor+.97,floor+1.49,-island.far+.52,-island.far+.58,steel)
    wall.naksSign('naksLensSample1924',offset,u,floor+1.231,-island.far+.588)
  }
}
