import { Color } from 'three'
import type { Wall } from './gwanak-facades'
import type { GeometryBatch, Normal } from './meshes'
import { coffeeBurnett as cafe, type ShopFront } from './naks-shop-layout'

const granite=new Color('#c2b7aa'), ashlar=new Color('#b4a99e'), stoneEdge=new Color('#a3988b')
const glassBlue=new Color('#3977a6'), blueGray=new Color('#45677a'), towerFrame=new Color('#344958')
const charcoal=new Color('#272827'), steel=new Color('#899595'), glass=new Color('#687976')
const cloth=new Color('#ad9a7e'), awningTrim=new Color('#796b59'), ivory=new Color('#e8e5dc')
const stainedWood=new Color('#794f35'), caramel=new Color('#a76e3e'), leather=new Color('#b76d32')
const cement=new Color('#8d8880'), pale=new Color('#f0d9a4'), white=new Color('#e2dfd1')
const lit=42
const down:Normal=[0,-1,0]

export function daehoFacade(wall:Wall,floors:number,offset:number,glazing?:GeometryBatch) {
  const {width:w,height:h,normal:[,,nz]}=wall
  const front=nz>.86 && w>7.8
  wall.surface(0,w,front?cafe.soffit:-.45,h,granite,0,21,.58)
  if(front) {
    upperFront(wall,floors)
    storefront(wall,offset,glazing)
    terrace(wall,offset)
    parkingGate(wall,offset)
    coffeeRoom(wall,offset,glazing)
    return
  }
  if(w<2.4) return
  const pitch=(h-3.66)/Math.max(1,floors-1)
  for(let i=0;i<floors-1;i++) {
    const y=4.13+i*pitch
    for(const [a,b] of [[w*.15,w*.26],[w*.41,w*.53],[w*.73,w*.89]]) {
      wall.surface(a,b,y,Math.min(y+1.42,h-.43),towerFrame,.022,6)
      wall.glass(a+.045,b-.044,y+.059,Math.min(y+1.34,h-.48),blueGray,2,.040,.74)
      wall.fixture(a-.058,b+.059,y-.042,y+.015,.018,.095,stoneEdge)
    }
    wall.surface(0,w,y-.61,y-.592,stoneEdge,.017,6)
  }
  wall.fixture(0,w,h-.276,h+.032,.019,.158,ashlar,21)
}

function upperFront(wall:Wall,floors:number) {
  const {width:w,height:h}=wall
  const sideEnd=w*.334,left=.16,right=w-.166,top=h-.35,bottom=3.73
  const side=.46
  const pitch=(top-bottom)/Math.max(1,floors-1)
  wall.surface(sideEnd+.037,right,bottom,top,glassBlue,.082,22,3.1)
  for(let j=0;j<5;j++) {
    const u=sideEnd+(right-sideEnd)*j/5
    wall.fixture(u-.012,u+.015,bottom,top,.069,.103,towerFrame)
  }
  for(let i=0;i<floors-1;i++) {
    const y=bottom+i*pitch
    for(const [a,b] of [[left,left+side],[left+side+.14,sideEnd-.152]]) {
      wall.surface(a,b,y+.22,y+pitch-.10,towerFrame,.022,6)
      wall.glass(a+.024,b-.023,y+.280,y+pitch-.149,blueGray,2,.047,2.7)
    }
    wall.fixture(left,sideEnd-.045,y+.09,y+.168,.016,.181,charcoal)
    wall.fixture(left+side,sideEnd-.040,y+pitch-.52,y+pitch-.463,.031,.171,charcoal)
    for(const delta of [0,pitch*.41,pitch*.76]) {
      wall.surface(sideEnd+.037,right,y+delta,y+delta+.015,blueGray,.108,6)
    }
    if(i<4) {
      const from=sideEnd+.06+(i%3)*(right-sideEnd)*.2
      wall.surface(from,from+(right-sideEnd)*.18,y+.90,y+pitch*.749,
        i%2 ? glassBlue : blueGray,.089,22,3.0)
    }
  }
  wall.fixture(0,.161,bottom,h,.01,.206,ashlar,21,.63)
  wall.fixture(left+side-.021,left+side+.163,bottom,h,.019,.219,ashlar,21,.63)
  wall.fixture(sideEnd-.151,sideEnd+.034,bottom,h,.024,.243,granite,21,.64)
  wall.fixture(right,w,bottom,h,.02,.214,granite,21,.64)
  wall.fixture(0,w,top-.003,h+.052,.017,.286,granite,21,.63)
  wall.fixture(.132,sideEnd+.05,bottom-.094,bottom+.141,.083,.239,granite,21)
  for(let y=bottom+.31;y<top;y+=.52) {
    wall.surface(right+.008,w-.017,y,y+.009,stoneEdge,.218,6)
  }
}

function storefront(wall:Wall,offset:number,glazing?:GeometryBatch) {
  const {width:w}=wall,{floor,soffit}=cafe
  const a=cafe.left*w,b=cafe.right*w,l=cafe.doorLeft*w,r=cafe.doorRight*w
  wall.surface(0,a,-.52,soffit,granite,0,21,.63)
  wall.surface(b,w,-.52,soffit,granite,0,21,.63)
  wall.surface(a,b,-.49,floor,ashlar,0,21,.62)
  wall.fixture(.198,a-.139,.24,2.907,.021,.103,charcoal)
  wall.surface(.242,a-.179,.307,2.629,glass,.109,22,.39)
  for(const y of [.31,1.24,2.62]) wall.fixture(.22,a-.15,y,y+.064,.082,.165,steel)
  wall.fixture(.832,.879,.24,2.667,.099,.157,steel)
  wall.naksSign('naksBurnettLobby',offset,a*.497,2.746,.115)
  wall.fixture(a-.06,b+.023,2.60,3.53,.029,.298,ivory,20)
  wall.naksSign('naksBurnettName',offset,w*.597,3.148,.309)
  wall.shopAwning(a-.021,b-.015,2.789,2.530,1.35,cloth,awningTrim)
  for(const u of [a+.021,l,r,r+(b-r)*.53,b-.036]) wall.fixture(u-.024,u+.024,floor,2.661,.018,.169,charcoal)
  for(const [left,right] of [[a+.026,l-.022],[r+.023,b-.041]]) {
    if(glazing) wall.translucentPane(glazing,left,right,floor+.082,2.61,glass,.129,.24)
    else wall.surface(left,right,floor+.082,2.61,glass,.129,22,.82)
    for(const y of [floor+.034,1.105,2.508]) wall.fixture(left,right,y,y+.032,.076,.168,charcoal)
  }
  // The left-hinged glass leaf rests against the wall behind the display window.
  wall.side(l-.016,floor+.07,2.562,-.95,.091,1,glass,22,.69)
  for(const y of [floor+.045,1.111,2.542]) wall.fixture(l-.034,l+.014,y,y+.032,-.946,.137,charcoal)
  wall.fixture(l-.019,l+.043,1.079,1.445,-.894,-.843,steel)
  wall.surface(l+.026,r-.028,2.565,2.632,charcoal,.141,6)
  wall.naksSign('naksBurnettHours',offset,r+.315,1.801,.151)
}

function terrace(wall:Wall,offset:number) {
  const {width:w}=wall,{floor,landing,terraceRails,patioTables}=cafe
  const a=cafe.left*w,b=cafe.right*w
  wall.fixture(a,b,floor-.144,floor,-.027,landing.depth,stainedWood,20)
  for(let d=.113;d<landing.depth;d+=.117) wall.deck(a,b,floor+.001,d,d+.011,caramel,6)
  const l=cafe.doorLeft*w,r=cafe.doorRight*w
  wall.ramp(l-.09,r+.09,landing.depth,landing.depth+landing.run,floor,floor-landing.rise,cement)
  for(const {left,right,near,far} of terraceRails) {
    const u=left*w,v=right*w,front=-near,back=-far
    wall.fixture(u,v,floor+.012,floor+.055,back,front,charcoal)
    wall.fixture(u,v,floor+.913,floor+.956,back,front,charcoal)
    wall.fixture(u,u+.035,floor,floor+.949,back,Math.min(back+.039,front),charcoal)
    wall.fixture(v-.035,v,floor,floor+.949,Math.max(front-.039,back),front,charcoal)
    if(v-u>.20) {
      for(let x=u+.040;x<v-.039;x+=.091) {
        const limit=Math.min(.045,(v-x)/2)
        for(let y=floor+.095;y<floor+.858;y+=.090) {
          wall.face([[x-limit,y],[x-limit+.006,y],[x+limit,y+.084],[x+limit-.005,y+.084]],front-.013,charcoal)
          wall.face([[x+limit-.005,y],[x+limit,y],[x-limit+.006,y+.084],[x-limit,y+.084]],front-.013,charcoal)
        }
      }
    } else {
      for(let d=back+.064;d<front-.055;d+=.112) {
        wall.fixture(u,v,floor+.057,floor+.912,d,d+.013,charcoal)
      }
    }
  }
  for(const box of patioTables) {
    const u=w*(box.left+box.right)*.5,d=-(box.near+box.far)*.5
    wall.fixture(u-.42,u+.42,floor+.684,floor+.731,d-.278,d+.278,charcoal,20)
    wall.round(u,d,floor+.05,floor+.683,.029,.033,charcoal)
    wall.round(u,d,floor+.016,floor+.050,.238,.207,charcoal)
    for(const v of [d-.489,d+.482]) {
      wall.fixture(u-.19,u+.19,floor+.412,floor+.459,v-.177,v+.176,charcoal)
      wall.fixture(u-.181,u+.181,floor+.471,floor+.807,v+.135,v+.158,charcoal)
      for(const x of [u-.153,u+.153]) wall.fixture(x-.015,x+.015,floor,floor+.423,v-.157,v+.145,charcoal)
    }
  }
  const board=a+.204
  wall.fixture(board-.266,board+.266,floor+.054,floor+.831,1.340,1.391,stainedWood)
  wall.naksSign('naksBurnettSandwich',offset,board,floor+.445,1.396)
}

function parkingGate(wall:Wall,offset:number) {
  const {width:w}=wall,{left,right,near,far}=cafe.parkingGate
  const l=left*w,r=right*w,back=-far,front=-near
  for(const u of [l-.19,r]) {
    wall.fixture(u,u+.23,-.16,1.95,back-.108,front+.074,ashlar,21,.66)
    wall.fixture(u-.014,u+.239,1.929,1.982,back-.119,front+.088,stainedWood,21)
  }
  for(const y of [.31,1.758]) wall.fixture(l+.037,r-.017,y,y+.048,back,front,charcoal)
  for(let u=l+.046;u<r-.044;u+=.108) wall.fixture(u,u+.020,.34,1.778,front-.064,front-.013,charcoal)
  wall.naksSign('naksBurnettParking',offset,r-.52,1.51,front+.008)
}

export function burnettForecourt(front:ShopFront,pave:(outline:[number,number][],lift:number,color:Color,kind:number)=>void) {
  const {x,z,ax,az,width}=front
  const at=(u:number,d:number):[number,number]=>[x+ax*u*width-az*d,z+az*u*width+ax*d]
  pave([at(-.09,0),at(1.295,0),at(1.295,4.12),at(-.09,4.29)],.116,cement,36)
}

function coffeeRoom(wall:Wall,offset:number,glazing?:GeometryBatch) {
  const {width:w}=wall,{left,right,floor,soffit,depth,roaster,bar,backCounter,coldCase,pastryCase,bench,tables}=cafe
  const a=left*w,b=right*w
  wall.deck(a,b,floor,-depth,.014,cement,20)
  wall.deck(a,b,soffit,-depth,.03,ivory,lit,down)
  wall.surface(a,b,floor,soffit,ivory,-depth,lit)
  wall.surface(b-1.08,b-.41,floor+1.23,floor+2.23,blueGray,-depth+.015,22,.30)
  for(const [u,facing] of [[a,1],[b,-1]]) wall.side(u,floor,soffit,-depth,.021,facing,ivory,lit)
  wall.sideSign('naksBurnettFlower',offset,b-.032,-1.82,floor+1.79,-1)
  wall.naksSign('naksBurnettMountains',offset,b-1.88,floor+1.75,-depth+.032)

  const fixed=(box:typeof cafe.bar,y1:number,y2:number,colour:Color,kind=lit)=>
    wall.fixture(box.left*w,box.right*w,floor+y1,floor+y2,-box.far,-box.near,colour,kind)
  fixed(bar,0,.945,stainedWood)
  fixed(backCounter,0,.947,stainedWood)
  fixed(bench,.041,.401,stainedWood)
  fixed(bench,.405,.498,leather)
  wall.fixture(bench.right*w-.092,bench.right*w,floor+.50,floor+.918,-bench.far,-bench.near,leather,lit)
  for(const {left:l,right:r,near,far} of tables) {
    const u=w*(l+r)*.5,d=-(near+far)*.5
    wall.fixture(w*l+.12,w*r-.05,floor+.713,floor+.766,d-.383,d+.382,stainedWood,lit)
    for(const x of [w*l+.24,w*r-.154]) {
      wall.fixture(x-.021,x+.02,floor,floor+.712,d-.30,d-.260,charcoal)
      wall.fixture(x-.021,x+.02,floor,floor+.712,d+.260,d+.30,charcoal)
    }
    chair(wall,w*l-.05,d+.17,floor)
    chair(wall,u,d+.53,floor)
  }

  fixed(roaster,0,.77,stainedWood)
  const drum=(roaster.left+roaster.right)*w*.5
  wall.round(drum,-.80,floor+.773,floor+1.803,.257,.259,charcoal)
  wall.round(drum,-.80,floor+1.80,floor+1.95,.260,.178,steel,steel,20)
  wall.fixture(drum-.095,drum+.092,floor+1.16,floor+1.49,-.586,-.510,charcoal)
  wall.surface(drum-.071,drum+.061,floor+1.186,floor+1.467,new Color('#465456'),-.505,22,.0)
  wall.round(drum+.14,-1.195,floor+.779,floor+1.043,.147,.158,steel,steel,20)
  for(const d of [-.37,-.55,-1.10]) wall.round(drum-.171,d,floor+.774,floor+1.047,.047,.041,caramel,white,lit)

  fixed(coldCase,0,.199,steel)
  fixed(coldCase,1.662,1.729,white)
  const coldLeft=coldCase.left*w,coldRight=coldCase.right*w
  const coldNear=-coldCase.near,coldFar=-coldCase.far
  for(const u of [coldLeft,coldRight-.043]) wall.fixture(u,u+.043,floor+.193,floor+1.675,coldFar,coldNear,steel)
  wall.surface(coldLeft+.035,coldRight-.043,floor+.197,floor+1.681,white,coldNear-.02,lit)
  if(glazing) wall.translucentPane(glazing,coldLeft+.039,coldRight-.046,floor+.20,floor+1.66,glass,coldFar-.010,.11)
  for(const y of [.29,.55,.80,1.05,1.30,1.55]) {
    wall.fixture(coldLeft+.048,coldRight-.045,floor+y,floor+y+.015,coldFar+.020,coldNear-.066,white,lit)
    for(let j=1;j<8;j++) {
      const u=coldLeft+j*.119
      for(const v of [coldFar+.14,coldFar+.29]) {
        wall.round(u,v,floor+y+.018,floor+y+.102,.041,.041,j%4===0 ? caramel : pale,white,lit)
      }
    }
  }

  fixed(pastryCase,0,.84,stainedWood)
  fixed(pastryCase,1.408,1.445,charcoal)
  for(const y of [.85,1.105,1.237]) {
    fixed(pastryCase,y,y+.022,caramel)
    for(let d=pastryCase.near+.15;d<pastryCase.far-.06;d+=.221) {
      for(const u of [w*pastryCase.left+.23,w*pastryCase.right-.13]) {
        wall.round(u,-d,floor+y+.022,floor+y+.085,.076,.077,caramel,pale,lit)
      }
    }
  }
  const pastryLeft=pastryCase.left*w,pastryRight=pastryCase.right*w
  for(const d of [-pastryCase.far,-pastryCase.near]) {
    wall.fixture(pastryLeft,pastryLeft+.023,floor+.841,floor+1.411,d-.014,d+.018,charcoal)
    wall.fixture(pastryRight-.025,pastryRight,floor+.841,floor+1.411,d-.014,d+.018,charcoal)
  }
  if(glazing) {
    wall.translucentSide(glazing,pastryRight,floor+.856,floor+1.408,-pastryCase.far,-pastryCase.near,1,glass,.13)
    wall.translucentPane(glazing,pastryLeft+.022,pastryRight-.022,floor+.852,floor+1.405,glass,-pastryCase.near,.14)
  }

  wall.fixture(a+.34,a+1.38,floor+.951,floor+1.393,-5.23,-4.49,steel,lit)
  wall.fixture(a+.46,a+1.29,floor+1.12,floor+1.305,-4.481,-4.442,charcoal)
  for(const [u,d] of [[a+.97,4.98],[a+.86,5.47],[a+.56,5.71]]) {
    wall.round(u,-d,floor+1.394,floor+1.524,.052,.056,white,white,lit)
  }
  for(const u of [a+.64,b-.54]) {
    wall.fixture(u-.027,u+.028,soffit-.105,soffit-.067,-depth+.126,-.28,charcoal)
    for(let d=.48;d<depth-.51;d+=1.02) wall.round(u,-d,soffit-.233,soffit-.098,.044,.043,steel)
  }
  for(const [u,d] of [[w*.60,2.44],[w*.83,4.71],[w*.66,6.43]]) {
    wall.round(u,-d,soffit-.34,soffit,.010,.010,charcoal)
    wall.round(u,-d,soffit-.396,soffit-.323,.173,.081,white,white,lit)
    wall.ceilingRing(u,-d,soffit-.400,.142,.092,pale,34)
  }
  for(const [lift,back,front,tint] of [[-.22,.37,.57,steel],[-.286,.32,.63,blueGray],[-.34,.35,.60,steel]] as const) {
    wall.fixture(a+.03,b-.06,soffit+lift-.067,soffit+lift,-depth+back,-depth+front,tint,20)
  }
  for(const u of [a+.68,b-1.14]) wall.fixture(u-.028,u+.026,soffit-.24,soffit,-depth+.33,-depth+.51,charcoal)
}

function chair(wall:Wall,u:number,d:number,floor:number) {
  wall.round(u,d,floor+.422,floor+.472,.219,.218,caramel,stainedWood,lit)
  for(const x of [u-.127,u+.127]) {
    wall.fixture(x-.017,x+.016,floor,floor+.426,d-.144,d-.105,stainedWood)
    wall.fixture(x-.017,x+.016,floor,floor+.426,d+.102,d+.142,stainedWood)
  }
  for(let i=-3;i<=3;i++) {
    const x=u+i*.043,z=d+.182-Math.abs(i)*.010
    wall.round(x,z,floor+.459,floor+.823-Math.abs(i)*.015,.012,.011,caramel,caramel,lit)
  }
  wall.fixture(u-.143,u+.143,floor+.799,floor+.839,d+.145,d+.185,caramel,lit)
}
