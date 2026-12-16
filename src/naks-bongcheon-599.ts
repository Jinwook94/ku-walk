import { Color } from 'three'
import type { Wall } from './gwanak-facades'
import type { GeometryBatch } from './meshes'
import { myeonRestaurant as shop, type ShopFront } from './naks-shop-layout'

const brick = new Color('#755749')
const brickEdge = new Color('#9a7c68')
const sill = new Color('#8b7569')
const ivory = new Color('#e6dfcb')
const cream = new Color('#f0e8d9')
const ceiling = new Color('#e2dccb')
const awning = new Color('#a27056')
const valance = new Color('#543b36')
const timber = new Color('#996a4e')
const darkWood = new Color('#6f4b35')
const aluminium = new Color('#a9a59b')
const glass = new Color('#777f80')
const skyGlass = new Color('#aeb6bd')
const dark = new Color('#302e2a')
const steel = new Color('#a1a6a3')
const white = new Color('#eee8dd')
const light = new Color('#ffe1a7')
const sidewalk = new Color('#a29d91')
const alleyAsphalt = new Color('#474646')

export function bongcheon599Facade(wall:Wall,offset:number,glazing?:GeometryBatch) {
  const {width,height,normal:[nx,,nz]} = wall
  const street = nz>.86 && width>10
  const alley = nx<-.86
  wall.surface(0,width,street||alley?3.25:-.48,height,brick,0,23)
  wall.fixture(0,width,height-.18,height+.08,-.09,.11,brickEdge,23)
  if (street) {
    streetWindows(wall,offset)
    shopfront(wall,offset,glazing)
    diningRoom(wall,offset)
  } else {
    sideWindows(wall,alley)
    if (alley) alleyFront(wall,offset,glazing)
  }
}

function streetWindows(wall:Wall,offset:number) {
  const {width:w,height:h} = wall
  for(const [floor,low,high] of [[2,4.18,5.94],[3,7.32,9.01],[4,10.50,12.14]]) {
    for(const [l,r] of [[.109,.308],[.442,.688],[.768,.925]]) {
      sash(wall,w*l,w*r,low,Math.min(high,h-.19),l===.442)
      if(l===.442) wall.naksSign('naksFinehouseWindow',offset,w*(l+r)*.5,low+.72,.049)
    }
    if(floor===2) wall.fixture(w*.372,w*.815,6.35,7.01,.01,.19,dark)
  }
  wall.naksSign('naksFinehouseName',offset,w*.590,6.68,.203)
  for(const x of [w*.285,w*.305]) wall.fixture(x-.015,x+.015,4.03,h+.095,.046,.089,sill)
  wall.fixture(w*.664,w*.867,h-.16,h+1.10,-1.36,-.37,brick,23)
  wall.surface(w*.708,w*.826,h+.06,h+.85,skyGlass,-.356,22,.78)
  wall.fixture(w*.660,w*.875,h+1.09,h+1.19,-1.4,-.33,brickEdge,23)
  wall.fixture(w*.430,w*.619,h-.16,h+.54,-1.04,-.46,aluminium,21)
  wall.surface(w*.451,w*.596,h+.031,h+.415,glass,-.444,22)
  wall.fixture(w*.926,w*.979,9.24,12.95,-.09,.58,ivory)
  wall.sideSign('naksFinehouseBlade',offset,w*.981,.248,11.22,1)
}

function sash(wall:Wall,left:number,right:number,low:number,high:number,panels:boolean) {
  wall.surface(left,right,low,high,dark,.012,6)
  wall.surface(left+.068,right-.071,low+.073,high-.063,panels?skyGlass:glass,.027,22,.76)
  wall.fixture(left-.064,right+.066,low-.07,low+.018,.011,.172,brickEdge,23)
  wall.fixture(left-.039,right+.037,high-.021,high+.06,.014,.113,sill,23)
  const mullions = panels ? [.18,.76] : [.50]
  for(const split of mullions) {
    const x=left+(right-left)*split
    wall.fixture(x-.025,x+.025,low+.029,high-.044,.02,.074,dark)
  }
  if (panels) {
    wall.surface(left+.08,right-.084,high-.315,high-.067,white,.039,6)
    wall.surface(left+.08,right-.084,low+.164,low+.244,ivory,.039,6)
  }
}

function sideWindows(wall:Wall,alley:boolean) {
  const w=wall.width
  for(const y of [4.19,7.30,10.38]) {
    for(const [a,b] of [[.17,.332],[.514,.689],[.78,.892]]) {
      sash(wall,w*a,w*b,y,y+1.41,false)
    }
  }
  if(alley) {
    for(const position of [.33,.88]) {
      const x=w*position
      wall.fixture(x-.022,x+.022,3.22,wall.height,.076,.146,aluminium)
    }
  }
}

function shopfront(wall:Wall,offset:number,glazing?:GeometryBatch) {
  const w=wall.width
  const l=w*shop.left,r=w*shop.right,doorL=w*shop.doorLeft,doorR=w*shop.doorRight
  const {floor,landing}=shop
  wall.surface(0,w,-.47,floor,darkWood,0,23)
  wall.surface(0,l,floor,3.38,ivory,0,6)
  wall.surface(l,r,2.52,3.47,ivory,0,6)
  wall.fixture(0,r,3.37,4.18,.009,.186,ivory)
  wall.fixture(0,r,3.42,3.47,.16,.219,white)
  wall.naksSign('naksMyeonName',offset,w*.467,3.79,.224)
  wall.naksSign('naksMyeonMenu',offset,w*.733,3.77,.225)
  wall.shopAwning(-.018,r+.04,3.36,2.98,.96,awning,valance)
  for(const x of [.14,.44,.73]) wall.naksSign('naksMyeonValance',offset,w*x,2.972,.967)
  for(const [a,b] of [[l,w*.333],[w*.667,r]]) {
    wall.fixture(a,b,floor,1.06,.008,.134,ivory)
    shopWindow(wall,a,b,1.06,2.43,glazing)
  }
  for(const [a,b] of [[w*.333,doorL],[doorR,w*.667]]) {
    wall.fixture(a,b,floor,2.56,.013,.147,timber,20)
    for(let x=a+.10;x<b-.04;x+=.091) wall.surface(x,x+.006,floor,2.55,darkWood,.150,6)
  }
  for(const u of [doorL,doorR]) wall.fixture(u-.031,u+.031,floor,2.46,.015,.159,aluminium)
  wall.fixture(doorL,doorR,2.456,2.538,.012,.147,ivory)
  wall.deck(l,r,floor,-.020,landing.depth,darkWood,20)
  wall.ramp(l,r,landing.depth,landing.depth+landing.run,floor,floor-landing.rise,timber)
  wall.side(doorL+.038,floor+.09,2.391,-.83,.01,1,glass,22,.62)
  wall.fixture(doorL+.043,doorL+.085,1.13,1.46,-.82,-.76,steel)
  wall.naksSign('naksMyeonWindow',offset,w*.212,1.94,.142)
  wall.naksSign('naksMyeonOrder',offset,w*.372,1.40,.155)
  wall.naksSign('naksMyeonSpecial',offset,w*.692,1.25,.159)
  wall.fixture(r,w,floor,3.30,.009,.102,sill,23)
  wall.surface(w*.862,w*.972,floor+.04,2.645,dark,.113,6)
  wall.fixture(w*.861,w*.975,2.652,3.99,.012,.208,dark)
  wall.naksSign('naksEomjiEntry',offset,w*.921,3.344,.215)
  wall.fixture(w*.958,w*.992,3.09,5.90,-.06,.71,dark)
  wall.sideSign('naksEomjiBlade',offset,w*.995,.31,4.50,1)
  wall.sideSign('naksEomjiBlade',offset,w*.955,.31,4.50,-1)
}

function shopWindow(wall:Wall,a:number,b:number,low:number,high:number,glazing?:GeometryBatch) {
  if(glazing) wall.translucentPane(glazing,a+.05,b-.047,low,high,glass,.101,.27)
  else wall.surface(a+.05,b-.047,low,high,glass,.101,22,.74)
  for(const u of [a+.038,b-.038]) wall.fixture(u-.027,u+.027,low,high,.026,.129,aluminium)
  for(const y of [low,high-.043]) wall.fixture(a,b,y,y+.043,.026,.136,ivory)
  for(let y=low+.08;y<high-.09;y+=.086) wall.surface(a+.066,b-.064,y,y+.015,aluminium,.084,6)
}

function alleyFront(wall:Wall,offset:number,glazing?:GeometryBatch) {
  const w=wall.width
  const a=w*.19,b=w
  wall.surface(0,w,-.42,3.27,brick,0,23)
  // The renovation wraps only the restaurant end of the side wall.
  wall.surface(a,b,.16,3.38,cream,.023,6)
  wall.surface(a,b,-.19,.16,dark,.028,6)
  wall.fixture(b-3.35,b-.14,3.36,4.13,.021,.183,ivory)
  wall.naksSign('naksMyeonSide',offset,b-1.72,3.77,.187)
  wall.shopAwning(b-3.64,b,3.35,3.01,.78,awning,valance)
  shopWindow(wall,b-3.61,b-.64,1.04,2.48,glazing)
}

function diningRoom(wall:Wall,offset:number) {
  const w=wall.width,l=w*shop.left,r=w*shop.right
  const {floor,soffit,depth,kitchen,selfBar,tables,counterSeats}=shop
  wall.deck(l,r,floor,-depth,.011,ivory,20)
  wall.deck(l,r,soffit,-depth,.015,ceiling,42,[0,-1,0])
  wall.surface(l,r,floor,soffit,cream,-depth,42)
  wall.side(l,floor,soffit,-depth,.015,1,cream,42)
  wall.side(r,floor,soffit,-depth,.016,-1,cream,42)
  wall.fixture(l,r,floor,floor+.12,-depth,-depth+.055,darkWood,20)

  const kitchenLeft=w*kitchen.left,kitchenRight=w*kitchen.right
  wall.fixture(kitchenLeft,kitchenRight,floor,floor+1.02,-kitchen.far,-kitchen.near,steel,42)
  wall.fixture(kitchenLeft,kitchenRight,floor+1.02,floor+1.07,-kitchen.far,-kitchen.near,white,42)
  wall.fixture(kitchenLeft,kitchenRight,floor+1.94,floor+2.19,-kitchen.far,-kitchen.far+.63,steel,42)
  wall.naksSign('naksMyeonInteriorMenu',offset,(kitchenLeft+kitchenRight)*.5,floor+2.013,-kitchen.near+.024)
  wall.fixture(w*selfBar.left,w*selfBar.right,floor,floor+.83,-selfBar.far,-selfBar.near,timber,20)
  wall.fixture(w*selfBar.left,w*selfBar.right,floor+.83,floor+.89,-selfBar.far,-selfBar.near,ivory,20)
  for(const x of [selfBar.left+.027,selfBar.left+.053,selfBar.left+.082]) {
    wall.round(w*x,-selfBar.near-.21,floor+.89,floor+1.08,.077,.061,steel)
  }

  for(const seating of [...tables,counterSeats]) {
    const a=w*seating.left,b=w*seating.right
    const near=-seating.near,far=-seating.far
    wall.fixture(a+.08,b-.08,floor+.72,floor+.77,far+.16,near-.11,timber,20)
    for(const x of [a+.16,b-.16]) {
      wall.fixture(x-.023,x+.023,floor,floor+.74,far+.20,near-.15,dark)
    }
    for(const x of [a+.30,b-.30]) {
      const d=near-.13
      wall.fixture(x-.185,x+.185,floor+.40,floor+.46,d-.21,d+.16,darkWood)
      wall.fixture(x-.175,x+.175,floor+.49,floor+.84,d+.118,d+.176,darkWood)
      for(const xLeg of [x-.143,x+.143]) {
        wall.fixture(xLeg-.013,xLeg+.013,floor,floor+.413,d-.17,d+.14,dark)
      }
      wall.round(x,d-.49,floor+.77,floor+.804,.09,.08,white)
    }
  }
  for(const z of [1.55,3.43,5.51,7.35]) {
    for(const x of [w*.268,w*.602]) {
      wall.fixture(x-.013,x+.013,soffit-.44,soffit,-z-.015,-z+.015,dark)
      wall.round(x,-z,soffit-.49,soffit-.39,.125,.080,dark)
      wall.round(x,-z,soffit-.51,soffit-.486,.089,.107,light,light,34)
    }
  }
}

export function bongcheon599Forecourt(front:ShopFront,pave:(outline:[number,number][],lift:number,color:Color,kind:number)=>void) {
  const {x,z,ax,az,width}=front
  const point=(along:number,out:number):[number,number]=>[x+ax*along-az*out,z+az*along+ax*out]
  pave([point(0,.27),point(width,.27),point(width,3.18),point(0,3.18)],.055,sidewalk,21)
  pave([point(-.04,2.75),point(0,-8),point(-4.45,-8),point(-4.89,2.86)],.068,alleyAsphalt,7)
}
