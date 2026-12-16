import { Color } from 'three'
import type { Wall } from './gwanak-facades'
import type { GeometryBatch } from './meshes'
import { jangDonkkaseu as dining, type ShopFront } from './naks-shop-layout'

const brick = new Color('#985842')
const sideBrick = new Color('#835039')
const weatheredBrick = new Color('#a16a52')
const mortar = new Color('#6f4940')
const stone = new Color('#c1bbae')
const darkFrame = new Color('#302b28')
const glass = new Color('#668181')
const fadedGlass = new Color('#8ca8a2')
const brownShutter = new Color('#665748')
const signBrown = new Color('#564544')
const awning = new Color('#ae815b')
const awningEdge = new Color('#785846')
const wood = new Color('#8e6346')
const wallWood = new Color('#5c3e31')
const tableWood = new Color('#986c46')
const roomWall = new Color('#b5ad87')
const plaster = new Color('#dbd0b3')
const floorTile = new Color('#7a7469')
const benchFabric = new Color('#534941')
const steel = new Color('#a29e94')
const warmLamp = new Color('#ffe0a1')
const porcelain = new Color('#eee3c3')
const foliage = new Color('#626843')
const stonePavers = new Color('#a19a90')
const paverJoint = new Color('#89847a')

export function jangDonkkaseuFacade(wall:Wall,offset:number,glazing?:GeometryBatch) {
  const {width:w,height:h,normal:[nx,,nz]}=wall
  const street = nz<-.86 && w>8.9 && w<9.9
  wall.surface(0,w,street?3.18:-.47,h,street?brick:sideBrick,0,23)
  wall.fixture(0,w,h-.115,h+.03,-.098,.095,mortar,23)
  if(street) {
    frontWindows(wall)
    restaurantFront(wall,offset,glazing)
    restaurantRoom(wall,offset)
  } else {
    for(const low of [4.35,7.18,10.04]) {
      for(const u of [w*.244,w*.694]) {
        if(low+1.17<h) sash(wall,u-.52,u+.52,low,low+1.17,low>9?glass:fadedGlass)
      }
    }
    if(nx>.85) {
      for(const u of [w*.332,w*.708]) {
        wall.fixture(u-.26,u+.27,2.58,3.01,.025,.304,stone)
        for(let x=u-.213;x<u+.23;x+=.048) wall.surface(x,x+.013,2.65,2.94,steel,.313,6)
      }
      wall.fixture(w*.134,w*.138,2.72,h-.04,.039,.098,brownShutter)
    }
  }
}

function sash(wall:Wall,left:number,right:number,bottom:number,top:number,tint:Color) {
  wall.surface(left,right,bottom,top,darkFrame,.016,6)
  wall.fixture(left-.036,right+.037,bottom-.052,bottom+.009,.024,.121,stone,21)
  const mid=(left+right)*.5
  wall.surface(left+.044,mid-.022,bottom+.056,top-.045,tint,.035,22,.78)
  wall.surface(mid+.026,right-.044,bottom+.056,top-.045,glass,.036,22,.78)
  for (const u of [left,mid,right]) wall.fixture(u-.020,u+.023,bottom,top,.034,.088,stone)
  wall.fixture(left,right,top-.029,top+.014,.024,.082,stone)
}

function frontWindows(wall:Wall) {
  const {width:w,height:h}=wall
  wall.surface(w*.034,w*.273,4.25,9.36,weatheredBrick,.009,23)
  wall.fixture(w*.866,w*.874,3.75,h-.04,.017,.094,mortar,23)
  for(let y=4.13;y<h-.13;y+=2.71) {
    wall.surface(0,w,y,y+.018,mortar,.016,6)
  }
  const rows=[[4.23,5.44],[7.19,8.50],[10.21,11.43]]
  for(const [bottom,top] of rows) {
    sash(wall,w*.399,w*.526,bottom,top,top>10?glass:fadedGlass)
  }
  for(const center of [.082,.159,.235,.311].map(u=>u*w)) {
    const base=h-1.90,top=h-.67
    wall.disc(center,top,.094,.168,stone)
    wall.disc(center,base,.096,.164,stone)
    wall.fixture(center-.167,center+.167,base,top,.008,.125,stone)
    wall.surface(center-.082,center+.082,base+.042,top-.071,darkFrame,.135,6)
    wall.surface(center-.051,center+.053,base+.092,top-.118,glass,.142,22,.75)
    wall.fixture(center-.016,center+.017,base+.061,top-.085,.133,.160,stone)
    wall.fixture(center-.163,center+.163,base-.115,base-.061,.028,.179,stone,21)
  }
  wall.fixture(w*.096,w*.105,2.84,h-.09,.029,.087,mortar)
}

function restaurantFront(wall:Wall,offset:number,glazing?:GeometryBatch) {
  const w=wall.width,{left,right,doorLeft,doorRight,floor,landing}=dining
  const a=w*left,b=w*right,l=w*doorLeft,r=w*doorRight
  wall.surface(0,w,-.52,floor,darkFrame,0,21)
  wall.surface(0,a,floor,3.38,brick,0,23)
  wall.surface(b,w,floor,3.38,brick,0,23)
  wall.surface(a,b,2.78,3.37,brick,0,23)
  wall.fixture(w*.015,w*.981,3.30,4.64,.021,.198,signBrown)
  wall.fixture(w*.016,w*.981,3.287,3.325,.039,.226,steel)
  wall.naksSign('naksJangName',offset,w*.773,3.962,.208)
  wall.naksSign('naksJangOriginal',offset,w*.164,3.500,.211)
  wall.fixture(.017,.059,4.14,6.27,.018,.51,signBrown)
  wall.sideSign('naksJangBlade',offset,.062,.267,5.19,1)
  wall.sideSign('naksJangBlade',offset,.014,.266,5.19,-1)
  wall.fixture(w*.038,a-.062,floor-.019,2.98,.026,.121,brownShutter)
  for(let y=floor+.028;y<2.98;y+=.062) {
    wall.surface(w*.038,a-.061,y,y+.010,darkFrame,.155,6)
  }

  wall.shopAwning(a-.116,b+.071,3.16,2.927,.80,awning,awningEdge)
  for(const [start,end] of [[a,l],[r,r+.112],[b-.205,b]]) {
    wall.fixture(start,end,floor,2.77,.027,.143,wallWood,20)
    for(let y=floor+.09;y<2.76;y+=.12) wall.surface(start,end,y,y+.009,darkFrame,.145,6)
  }
  wall.fixture(l,r,2.705,2.796,.03,.132,wallWood,20)
  wall.fixture(r+.1,b-.21,floor,floor+.602,.014,.136,wallWood,20)
  if(glazing) wall.translucentPane(glazing,r+.128,b-.228,floor+.604,2.721,glass,.109,.24)
  else wall.surface(r+.128,b-.228,floor+.604,2.721,glass,.109,22,.78)
  for(const u of [l,r,r+.116,b-.219]) wall.fixture(u-.018,u+.015,floor,2.753,.04,.139,darkFrame)
  wall.side(r-.034,floor+.032,2.679,-.61,.017,-1,glass,22,.55)
  wall.fixture(r-.045,r-.012,floor+.94,floor+1.26,-.546,-.484,steel)
  wall.deck(a,b,floor,-.027,landing.depth,wood,20)
  wall.ramp(l-.076,r+.093,landing.depth,landing.depth+landing.run,floor,floor-landing.rise,wood)
  wall.naksSign('naksJangFoodStrip',offset,(r+b)*.5-.052,floor+.342,.151)
  wall.naksSign('naksJangTakeout',offset,w*.339,2.096,.153)
  wall.naksSign('naksJangTakeout',offset,w*.766,2.096,.153)
  for(const u of [w*.538,w*.618,w*.698]) patioChair(wall,u,.329,floor)

  wall.surface(w*.801,w*.946,floor+.034,2.737,darkFrame,.101,6)
  wall.fixture(w*.811,w*.874,floor+.024,2.736,.031,.112,darkFrame)
  wall.fixture(w*.874,w*.947,floor+.024,2.736,.037,.116,stone)
  const panels=[
    [.880,.913,2.150,2.632,'#c3c65a'], [.914,.941,2.148,2.630,'#859b46'],
    [.880,.941,1.618,2.144,'#d6dac1'], [.880,.918,.975,1.615,'#bb495a'],
    [.918,.941,1.114,1.615,'#abc057'], [.920,.941,.978,1.112,'#cfdce5'],
    [.880,.941,.429,.977,'#d5d5ba'], [.880,.911,.258,.429,'#d5ab48'],
    [.912,.941,.258,.429,'#cbd3be'],
  ] as const
  for(const [p,q,low,high,color] of panels) wall.surface(w*p,w*q,low,high,new Color(color),.124,6)
  for(const x of [w*.351,w*.771]) {
    wall.fixture(x-.051,x+.051,2.50,2.58,.095,.161,steel)
    wall.disc(x,2.49,.169,.042,warmLamp)
  }
}

function patioChair(wall:Wall,u:number,d:number,y:number) {
  const width=.19
  wall.fixture(u-width,u+width,y+.361,y+.402,d-.129,d+.105,wood)
  for(const v of [u-width+.019,u+width-.019]){
    wall.fixture(v-.012,v+.012,y,y+.39,d+.092,d+.116,darkFrame)
    wall.fixture(v-.012,v+.012,y,y+.703,d-.144,d-.116,darkFrame)
  }
  wall.fixture(u-width,u+width,y+.632,y+.685,d-.145,d-.108,darkFrame)
}

function restaurantRoom(wall:Wall,offset:number) {
  const w=wall.width,a=w*dining.left,b=w*dining.right
  const {floor,soffit,depth,tables,bench,windowSeats,selfBar,kitchen}=dining
  wall.deck(a,b,floor,-depth,.006,floorTile,20)
  wall.deck(a,b,soffit,-depth,.009,plaster,42,[0,-1,0])
  wall.surface(a,b,floor,soffit,roomWall,-depth,42)
  wall.side(a,floor,soffit,-depth,.010,1,roomWall,42)
  wall.side(b,floor,soffit,-depth,.010,-1,roomWall,42)
  wall.sideSign('naksJangMenu',offset,a+.020,-4.41,floor+1.84,1)
  wall.sideSign('naksJangOrigin',offset,a+.021,-6.63,floor+1.78,1)
  for(const z of [1.89,4.76]){
    const u=a+.50
    wall.fixture(u-.010,u+.010,soffit-.323,soffit,-z-.018,-z+.018,darkFrame)
    wall.round(u,-z,soffit-.44,soffit-.32,.101,.15,wood,wood,20)
    wall.round(u,-z,soffit-.33,soffit-.205,.177,.169,foliage,foliage,20)
    for(const side of [-1,1]){
      wall.round(u+side*.135,-z-.046,soffit-.46,soffit-.281,.067,.103,foliage,foliage,20)
    }
  }


  wall.fixture(w*bench.left,w*bench.right,floor,floor+.398,-bench.far,-bench.near,wallWood,20)
  wall.fixture(w*bench.left,w*bench.right,floor+.394,floor+.489,-bench.far,-bench.near,benchFabric,20)
  wall.fixture(w*bench.right-.081,w*bench.right,floor+.47,floor+1.20,-bench.far,-bench.near,benchFabric,20)
  for(const box of tables) {
    const l=box.left*w,r=box.right*w, center=(l+r)*.5,d=-(box.near+box.far)*.5
    wall.fixture(l+.03,r-.017,floor+.708,floor+.766,d-.40,d+.40,tableWood,20)
    for(const u of [l+.106,r-.106]){
      wall.fixture(u-.023,u+.023,floor,floor+.718,d-.289,d+.285,darkFrame)
    }
    wall.fixture(center-.082,center+.082,floor+.766,floor+.867,d-.09,d+.10,wood,20)
    patioChair(wall,l+.03,d+.063,floor)
  }
  const counterL=w*windowSeats.left,counterR=w*windowSeats.right
  wall.fixture(counterL,counterR,floor+.797,floor+.861,-.51,-.19,tableWood,20)
  for(const u of [counterL+.24,(counterL+counterR)*.5,counterR-.23]){
    patioChair(wall,u,-.68,floor)
    wall.round(u,-.342,floor+.86,floor+.955,.081,.066,porcelain)
    wall.round(u,-.342,floor+.94,floor+1.052,.072,.089,foliage,foliage,20)
  }
  const sl=w*selfBar.left,sr=w*selfBar.right
  wall.fixture(sl,sr,floor,floor+.87,-selfBar.far,-selfBar.near,steel,42)
  wall.fixture(sl,sr,floor+.86,floor+.92,-selfBar.far,-selfBar.near,stone,42)
  for(const z of [selfBar.near+.23,selfBar.near+.61,selfBar.far-.24]){
    wall.round((sl+sr)*.5,-z,floor+.918,floor+1.14,.136,.128,porcelain,porcelain,20)
  }
  const kl=w*kitchen.left,kr=w*kitchen.right
  wall.fixture(kl,kr,floor,floor+.981,-kitchen.far,-kitchen.near,steel,42)
  wall.fixture(kl,kr,floor+.98,floor+1.032,-kitchen.far,-kitchen.near,wood,20)
  wall.fixture(kl,kr,floor+1.74,floor+2.02,-kitchen.far,-kitchen.far+.24,steel,42)
  for(let z=.99;z<depth-.56;z+=1.42) {
    wall.fixture(a+.35,b-.24,soffit-.041,soffit-.022,-z-.029,-z+.029,warmLamp,34)
  }
}

export function jangDonkkaseuPaving(front:ShopFront,pave:(outline:[number,number][],lift:number,color:Color,kind:number)=>void) {
  const {x,z,ax,az,width}=front
  const at=(along:number,out:number):[number,number]=>[x+ax*along-az*out,z+az*along+ax*out]
  const strip=(l:number,r:number,near:number,far:number,lift:number,color:Color,kind:number)=>{
    pave([at(l,near),at(r,near),at(r,far),at(l,far)],lift,color,kind)
  }
  strip(-.15,width+.21,.23,3.91,.121,stonePavers,21)
  strip(-.12,width+.17,3.83,3.93,.134,paverJoint,6)
}
