import { Color } from 'three'
import type { Wall } from './gwanak-facades'
import type { GeometryBatch, Normal } from './meshes'
import { twosomeCafe as cafe } from './naks-shop-layout'
import { kyungdongRearFacade } from './naks-kyungdong-rear'

const stone=new Color('#b5b8b4'), chalk=new Color('#c0c8ce'), blue=new Color('#2b6091')
const mullion=new Color('#26465e'), sapphire=new Color('#214b7a'), lightBlue=new Color('#507fa8')
const lightGlass=new Color('#4076a3'), sideGlass=new Color('#2f3d4a'), steel=new Color('#747e85')
const bankGold=new Color('#be9341'), bankLight=new Color('#a3a59a')
const dark=new Color('#292c2e'), gray=new Color('#878b87'), slate=new Color('#535957')
const black=new Color('#292727'), warmStone=new Color('#aaa29a'), awning=new Color('#9a7774')
const cafeGlass=new Color('#a6adaa'), bankGlass=new Color('#56736e'), warm=new Color('#efe0c9')
const oak=new Color('#a27a55'), veneer=new Color('#b88c60'), coffee=new Color('#713e2f')
const red=new Color('#a23740'), floorTile=new Color('#837e75'), chrome=new Color('#a2a09a')
const localInterior=42
const down:Normal=[0,-1,0]

export function kyungdongBuilding(wall:Wall,offset:number,glazing?:GeometryBatch) {
  const {width:w,height:h,normal}=wall
  const front=normal[2]<-.82 && w>29
  if (!front) {
    sideWall(wall,offset,glazing)
    return
  }
  const aw=cafe.soffit
  wall.surface(0,w,aw,h,stone,0,21,.71)
  arterialGlass(wall,aw)
  wall.fixture(0,.49,aw,h,-.17,.178,stone,21,.67)
  wall.fixture(w-.45,w,aw,h,-.17,.185,stone,21,.67)
  wall.fixture(.49,w-.45,h-.51,h,-.17,.198,chalk,21,.70)
  wall.naksSign('naksKyungdongRoof',offset,w*.139,h-1.22,.288)
  for(const x of [w*.734,w*.771,w*.808,w*.840,w*.894]) {
    wall.round(x,-.48,h-.07,h+.91+(x%1)*.45,.014,.012,chrome)
  }
  wall.naksSign('naksPhysical1926',offset,w*.173,10.78,.168)
  wall.naksSign('naksDental1926',offset,w*.807,10.78,.170)
  wall.naksSign('naksKyungdongBrosfit',offset,w*.174,7.47,.170)
  wall.naksSign('naksKyungdongF45',offset,w*.718,7.73,.181)
  wall.naksSign('naksKyungdongFitness',offset,w*.859,7.73,.180)
  wall.naksSign('naksKyungdongPilates',offset,w*.821,7.07,.182)
  wall.naksSign('naksKyungdongTherapy',offset,w*.447,5.37,.166)
  storefronts(wall,offset,glazing)
}

function arterialGlass(wall:Wall,base:number) {
  const {width:w,height:h}=wall
  const left=.49,right=w-.45,rows=10,bays=18
  const bay=(right-left)/bays, pitch=(h-base-.58)/rows
  for(let floor=0;floor<rows;floor++) {
    const sill=base+floor*pitch, top=sill+pitch, bandTop=sill+1.05
    // The two silver spandrels terminate at the uninterrupted blue center.
    for(const [a,b] of [[0,6],[12,18]]) {
      const l=left+a*bay,r=left+b*bay
      wall.surface(l,r,sill+.019,bandTop,chalk,.141,20)
      for(const y of [sill+.36,sill+.70]) wall.surface(l,r,y,y+.012,gray,.149,6)
      for(let i=a+1;i<b;i++) {
        const u=left+i*bay
        wall.surface(u-.005,u+.005,sill+.021,bandTop,gray,.151,6)
      }
    }
    for(let i=0;i<bays;i++) {
      const x=left+i*bay,end=x+bay
      const center=i>=6 && i<12
      const y=center ? sill+.019 : bandTop
      const variation=(i*3+floor*5)%13
      const tinted=variation===2 ? lightBlue : variation===7 ? lightGlass : (center && floor<3 ? sapphire : blue)
      wall.surface(x+.010,end-.010,y,top-.023,tinted,.131,22,3)
      if(i>0) wall.surface(x-.010,x+.010,y,top-.001,mullion,.147,6)
      wall.surface(x,end,top-.023,top-.006,mullion,.149,6)
      const transom=center ? sill+1.53 : sill+2.04
      wall.surface(x,end,transom,transom+.014,mullion,.147,6)
      if(center && floor>0 && floor<9) {
        wall.surface(x+.011,end-.011,sill+.034,sill+.283,lightGlass,.142,22,3)
      }
    }
  }
}

function sideWall(wall:Wall,offset:number,glazing?:GeometryBatch) {
  const {width:w,height:h,normal}=wall
  const granite=new Color('#9c9ea0')
  if(normal[2]>.85 && w>29) {
    wall.surface(0,w,3.20,h,granite,0,21,.73)
    arterialGlass(wall,3.20)
    kyungdongRearFacade(wall,offset,glazing)
    return
  }
  wall.surface(0,w,0,h,granite,0,21,.73)
  if(normal[0]<-.80) {
    // The photograph looking west from across the avenue shows glazed strips separated by silver returns.
    const close=.58, back=w*.92
    const pitch=(h-4.52)/10
    for(let floor=0;floor<10;floor++) {
      const low=4.40+floor*pitch
      wall.surface(close,back,low+.31,low+2.10,sideGlass,.046,22,2.14)
      const strip=(back-close)/11
      for(let i=1;i<11;i++) {
        const u=close+i*strip
        wall.surface(u-.014,u+.014,low+.31,low+2.10,mullion,.061,6)
      }
      wall.surface(close,back,low+1.19,low+1.213,steel,.066,6)
      wall.fixture(close-.025,back,low+.24,low+.303,-.03,.106,stone)
      for(const y of [low+2.43,low+2.78]) wall.surface(0,w,y,y+.012,steel,.030,6)
    }
    wall.fixture(0,close,4.18,h,-.08,.093,chalk,21,.48)
  } else {
    const rear=normal[2]>.80
    for(let y=4.44;y<h-.57;y+=3.55) {
      for(const [l,r] of [[.141,.413],[.536,.852]]) {
        wall.glass(w*l,w*r,y,y+(rear?1.72:1.24),blue,Math.max(3,Math.round(w*.17)),.041,.64)
        wall.panel(w*l,w*r,y-.1,y-.015,stone,.065)
      }
      wall.surface(0,w,y-.73,y-.706,slate,.01,6)
    }
  }
  if(w>8) {
    wall.glass(w*.14,w*.38,.37,3.52,bankGlass,5,.044,.58)
    wall.glass(w*.56,w*.87,.37,3.52,sapphire,4,.046,.50)
  }
}

function bankAndLobby(wall:Wall,offset:number,glazing?:GeometryBatch) {
  const w=wall.width,bankL=w*.033,bankR=w*.264,lobbyL=w*.286,lobbyR=w*.542
  const bankDoor=w*.163,lobbyDoor=w*.403
  for(const [l,r,center,door,trim] of [
    [bankL,bankR,bankDoor,.84,dark],
    [lobbyL,lobbyR,lobbyDoor,1.03,slate],
  ] as const) {
    const height=3.22
    wall.entrance(l,r,.36,height,2.03,trim,warmStone)
    wall.deck(l,r,.36,-2.03,.07,bankLight,localInterior)
    wall.deck(l,r,height,-2.03,.026,bankLight,localInterior,down)
    wall.surface(l,r,.36,height,bankLight,-2.012,localInterior)
    for(const [from,to,paneCount] of [[l,center-door,2],[center-door,center+door,2],[center+door,r,2]]) {
      const pane=(to-from)/paneCount
      for(let i=0;i<paneCount;i++) {
        const u=from+pane*i,v=u+pane
        if(glazing) wall.translucentPane(glazing,u+.035,v-.026,.46,height-.062,bankGlass,-.135,.40)
        else wall.surface(u+.035,v-.026,.46,height-.062,bankGlass,-.135,22,.44)
        wall.fixture(u-.022,u+.022,.40,height,-.17,-.094,gray)
      }
    }
    wall.fixture(r-.024,r+.024,.40,height,-.17,-.094,gray)
    wall.fixture(l,r,2.49,2.53,-.168,-.089,gray)
    wall.fixture(l,r,.34,.43,-.22,.032,slate)
    for(const x of [center-.086,center+.086]) wall.fixture(x-.012,x+.012,1.06,1.57,-.124,-.062,chrome)
    for(const x of [l+.57,(l+r)*.5,r-.55]) {
      wall.deck(x-.10,x+.10,height-.008,-1.49,-1.31,warm,34,down)
    }
  }
  wall.panel(bankL-.12,bankR+.10,3.17,3.98,dark,.170,21)
  wall.naksSign('naksKyungdongKB',offset,w*.146,3.62,.188)
  wall.surface(bankL+.06,bankR-.042,3.185,3.214,bankGold,.182,6)
  wall.naksSign('naksKyungdongBankWindow',offset,bankL+.96,1.31,-.118)
  wall.naksSign('naksKyungdongBankWindow',offset,bankR-.96,1.31,-.118)
  wall.panel(lobbyL-.085,lobbyR+.084,3.18,4.02,gray,.160,21)
  wall.naksSign('naksKyungdongLobby',offset,w*.411,3.644,.182)
}

function storefronts(wall:Wall,offset:number,glazing?:GeometryBatch) {
  const w=wall.width
  const l=w*cafe.left,r=w*cafe.right
  for(const [from,to] of [[0,w*.033],[w*.264,w*.286],[w*.542,l]]) {
    wall.surface(from,to,0,cafe.soffit,slate,0,21)
  }
  wall.surface(r,w,0,cafe.soffit,stone,0,21)
  bankAndLobby(wall,offset,glazing)
  for(const u of [w*.031,w*.268,w*.555,w*.982]) {
    wall.round(u,.105,.15,3.79,.299,.284,gray,stone,21)
    wall.round(u,.107,3.20,3.33,.305,.303,dark)
    wall.round(u,.108,1.50,1.59,.300,.299,slate)
    wall.round(u,.105,3.72,3.86,.315,.309,stone)
  }
  wall.surface(l,r,0,cafe.floor,warmStone,0,21)
  wall.panel(l-.016,r+.017,3.24,4.03,black,.199,21)
  wall.naksSign('naksTwosome1926',offset,(l+r)*.5,3.674,.215)
  wall.naksSign('naksTwosomeCoffee',offset,w*.893,3.345,.215)
  const entry=w*cafe.doorLeft
  wall.shopAwning(l+.36,entry-.14,3.25,2.88,.78,awning,black)
  wall.surface(l+.42,entry-.18,2.783,2.880,warmStone,.881,6)
  wall.fixture(entry-.083,r+.027,3.067,3.21,.112,.721,black)
  wall.deck(entry-.05,r-.014,3.063,.115,.693,warmStone,20,down)
  for(let u=entry+.08;u<r-.03;u+=.31) {
    wall.deck(u-.034,u+.034,3.061,.397,.470,warm,34,down)
  }
  if(glazing) cafeInterior(wall,offset,glazing)
}

function cafeInterior(wall:Wall,offset:number,glazing:GeometryBatch) {
  const w=wall.width
  const {left,right,floor,soffit,depth,doorLeft,doorRight,kiosk,landing,windowSeats,bench,case:display,service,rearCabinets,tables}=cafe
  const l=w*left,r=w*right,a=w*doorLeft,b=w*doorRight
  const doorTop=2.96
  const segments=[l,w*.632,w*.695,w*.764,w*.834,a,b,r]
  for(let i=1;i<segments.length;i++) {
    const from=segments[i-1],to=segments[i]
    const bottom=from===a ? doorTop+.016 : floor+.055
    wall.translucentPane(glazing,from+.023,to-.023,bottom,3.24,cafeGlass,.118)
  }
  for(const u of segments) wall.fixture(u-.023,u+.023,floor,3.251,-.065,.145,black)
  for(const y of [floor+.02,doorTop,3.223]) wall.fixture(l,r,y,y+.043,-.065,.143,black)
  for(const [u,facing] of [[a+.026,1],[b-.026,-1]]) {
    wall.side(u,floor+.05,doorTop-.014,-.845,.10,facing,cafeGlass,22,.30)
    for(const y of [floor+.013,doorTop]) wall.fixture(u-.019,u+.020,y,y+.040,-.845,.108,black)
    for(const d of [-.842,.106]) wall.fixture(u-.022,u+.024,floor,doorTop+.03,d-.018,d+.016,black)
    wall.fixture(u-.043,u+.043,floor+.805,floor+1.275,-.789,-.735,chrome)
  }
  wall.deck(l,r,floor,-depth,0,floorTile,localInterior)
  wall.deck(l,r,soffit-.09,-depth,0,warm,localInterior,down)
  wall.deck(a-.025,b+.025,floor,-.010,landing.depth,warmStone,20)
  wall.ramp(a-.025,b+.025,landing.depth,landing.depth+landing.run,floor,floor-landing.rise,warmStone)
  wall.side(l,floor,soffit,-depth,0,1,veneer,localInterior)
  wall.side(r,floor,soffit,-depth,0,-1,warmStone,localInterior)
  wall.surface(l,r,floor,soffit,warmStone,-depth,localInterior)
  wall.surface(l,w*.790,floor+.17,2.46,veneer,-depth+.035,localInterior)
  for(let x=l+.028;x<w*.790;x+=.089) wall.surface(x,x+.021,floor+.175,2.444,oak,-depth+.043,localInterior)
  wall.naksSign('naksTwosomeWall',offset,w*.684,2.071,-depth+.052)
  for(const [u,d,radius] of [[.645,-2.58,.71],[.718,-2.81,.74],[.689,-4.42,.60],[.768,-5.73,.66],[.866,-7.61,.64]]) {
    for(const offset of [-.31,.31]) wall.round(w*u+offset,d,3.546,3.87,.009,.009,chrome)
    wall.ceilingRing(w*u,d,3.548,radius,.072,black,6)
    wall.ceilingRing(w*u,d,3.543,radius-.009,.053,warm,34)
  }
  for(const d of [-2.26,-6.11,-8.81]) {
    wall.deck(w*.762-.311,w*.762+.311,3.879,d-.30,d+.30,gray,6,down)
    for(let v=d-.227;v<d+.25;v+=.046) {
      wall.deck(w*.762-.259,w*.762+.257,3.875,v-.013,v+.013,slate,6,down)
    }
  }
  for(let x=l+.62;x<r;x+=.62) wall.deck(x-.006,x+.006,floor+.003,-depth,0,warmStone,6)
  for(let d=.62;d<depth;d+=.62) wall.deck(l,r,floor+.003,-d-.007,-d+.006,warmStone,6)
  wall.fixture(l,r,3.53,3.93,-1.17,0,warm,localInterior)
  wall.deck(l,r,3.525,-1.17,0,warm,localInterior,down)
  // The glass carries the cafe's arched mark. The filament pendants are just inside the glass.
  for(const x of [w*.617,w*.664,w*.844,w*.905,w*.956]) {
    wall.round(x,-.355,2.599,3.524,.008,.008,black)
    wall.round(x,-.355,2.531,2.617,.023,.020,chrome)
    wall.round(x,-.355,2.364,2.536,.027,.024,warm,veneer,34)
    wall.deck(x-.043,x+.043,3.523,-.695,-.589,warm,34,down)
  }
  for(const x of [w*.643,w*.840]) wall.naksSign('naksTwosomeWindow',offset,x,1.677,.122)
  for(const d of [-2.88,-5.09,-7.40,-9.43]) {
    for(const x of [w*.633,w*.762,w*.892]) wall.deck(x-.058,x+.058,soffit-.099,d-.057,d+.057,warm,34,down)
  }
  wall.fixture(w*windowSeats.left,w*windowSeats.right,floor+.949,floor+1.002,-windowSeats.far,-.12,oak,localInterior)
  for(const u of [.613,.650,.686]) stool(wall,w*u,-.963,.665)
  wall.fixture(w*bench.left,w*bench.right,floor+.18,floor+.49,-bench.far,-bench.near,veneer,localInterior)
  wall.fixture(w*bench.left,w*bench.left+.095,floor+.46,floor+.97,-bench.far,-bench.near,oak,localInterior)
  for(const table of tables) {
    const x=w*(table.left+table.right)*.5,d=-(table.near+table.far)*.5
    wall.fixture(x-.369,x+.369,floor+.717,floor+.758,d-.324,d+.324,veneer,localInterior)
    for(const sx of [-1,1]) for(const sz of [-1,1]) {
      wall.fixture(x+sx*.294-.016,x+sx*.294+.016,floor,floor+.729,d+sz*.252-.016,d+sz*.252+.016,black)
    }
    stool(wall,x,d-.47,.406)
    stool(wall,x,d+.48,.406)
  }

  const kioskCenter=w*(kiosk.left+kiosk.right)*.5
  wall.fixture(w*kiosk.left,w*kiosk.right,floor,floor+.056,-kiosk.far,-kiosk.near,dark,localInterior)
  wall.fixture(kioskCenter-.058,kioskCenter+.059,floor,floor+1.17,-1.142,-1.002,warm,localInterior)
  wall.fixture(kioskCenter-.242,kioskCenter+.242,floor+.055,floor+1.59,-1.112,-.839,warm,localInterior)
  wall.surface(kioskCenter-.233,kioskCenter+.233,floor+1.027,floor+1.582,black,-.835,6)
  wall.naksSign('naksTwosomeKiosk',offset,kioskCenter,floor+1.321,-.831)
  wall.fixture(w*rearCabinets.left,w*rearCabinets.right,floor,floor+.89,-rearCabinets.far,-rearCabinets.near,coffee,localInterior)
  wall.fixture(w*service.left,w*service.right,floor,floor+.929,-service.far,-service.near,coffee,localInterior)
  wall.fixture(w*service.left-.036,w*service.right+.015,floor+.926,floor+.991,-service.far-.01,-service.near+.038,black,localInterior)
  wall.fixture(w*display.left,w*display.right,floor,floor+.537,-display.far,-display.near,dark,localInterior)
  wall.fixture(w*display.left,w*display.right,floor+1.244,floor+1.282,-display.far,-display.near,black,localInterior)
  wall.side(w*display.left-.004,floor+.553,floor+1.244,-display.far,-display.near,-1,cafeGlass,22,.30)
  for(const y of [floor+.574,floor+.827,floor+1.064]) {
    wall.deck(w*display.left,w*display.right,y,-display.far,-display.near,warm,localInterior)
    for(const [d,c] of [[-4.09,coffee],[-4.52,warm],[-4.95,red]] as const) {
      wall.round(w*display.left+.24,d,y+.017,y+.121,.115,.114,c)
    }
  }
  for(const [d,x] of [[-6.29,.914],[-7.35,.931]]) {
    wall.fixture(w*x-.32,w*x+.31,floor+.991,floor+1.36,d-.18,d+.18,chrome,localInterior)
    wall.fixture(w*x-.29,w*x-.249,floor+1.08,floor+1.20,d-.16,d+.16,black)
  }
  wall.naksSign('naksTwosomeMenu',offset,w*.823,2.66,-depth+.018)
  wall.naksSign('naksTwosomeMenu',offset,w*.901,2.66,-depth+.021)
}

function stool(wall:Wall,u:number,d:number,height:number) {
  const top=cafe.floor+height
  wall.fixture(u-.164,u+.164,top-.018,top+.031,d-.175,d+.175,veneer,localInterior)
  wall.fixture(u-.165,u+.165,top+.074,top+.357,d-.197,d-.152,veneer,localInterior)
  for(const side of [-1,1]) {
    wall.fixture(u+side*.132-.014,u+side*.132+.014,cafe.floor,top+.01,d+.123,d+.151,black)
    wall.fixture(u+side*.132-.014,u+side*.132+.014,cafe.floor,top+.348,d-.171,d-.146,black)
  }
}
