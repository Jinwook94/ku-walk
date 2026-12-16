import { Color } from 'three'
import { Wall } from './gwanak-facades'
import type { GeometryBatch, Normal, Vertex } from './meshes'

const blackTile = new Color('#25292a')
const tileEdge = new Color('#626361')
const sill = new Color('#727371')
const metal = new Color('#252827')
const stone = new Color('#827b77')
const lightStone = new Color('#b4ac9f')
const recess = new Color('#292b2a')
const trim = new Color('#dfc394')
const cloth = ['#eed8a4','#e4c68f','#ead2a0','#f0daaa','#dfbd86'].map(hex=>new Color(hex))
const rust = new Color('#ab805a')
const glass = ['#477f79','#4c857d','#518a83','#59918a','#3e7470'].map(hex=>new Color(hex))
const seam = new Color('#668581')
const blind = new Color('#c3c3b5')
const threshold = new Color('#bab1a8')
const warmWall = new Color('#3e342d')
const entranceGlass = new Color('#323e3e')
const litShade = new Color('#e6b45d')
const wood = new Color('#6d4a32')
const bronze = new Color('#a18059')
const bread = ['#b78a45','#cf9a54','#bc743d'].map(hex=>new Color(hex))
const windowLight = new Color('#80928c')

function stoneWall(wall: Wall,left: number,right: number,low: number,high: number,
                   color: Color,joint: Color,columns: number,rowHeight: number,depth=.01) {
  wall.surface(left,right,low,high,joint,depth,20)
  const width=(right-left)/columns
  for(let column=0;column<columns;column++) {
    const x=left+width*column
    for(let y=low;y<high-.035;y+=rowHeight) {
      wall.surface(x+.018,x+width-.018,y+.021,Math.min(y+rowHeight-.021,high),
        color,depth+.018,20)
    }
  }
}

function curtain(wall: Wall,left: number,right: number,low: number,high: number,columns: number,rows: number) {
  wall.surface(left,right,low,high,seam,.017,6)
  const bay=(right-left)/columns, row=(high-low)/rows
  for(let i=0;i<columns;i++) {
    const x=left+i*bay
    for(let j=0;j<rows;j++) {
      const y=low+j*row
      wall.surface(x+.014,x+bay-.014,y+.012,y+row-.012,
        glass[(i*11+j*7+(i+j)%3)%glass.length],.033,22,3)
    }
  }
}

function awning(wall: Wall,left: number,right: number,top: number,bottom: number,projection: number,wear: number) {
  const hinge=.10
  const panels=Math.max(3,Math.round((right-left)/.66)), span=(right-left)/panels
  for(let i=0;i<panels;i++) {
    const x=left+i*span
    const canvas=cloth[(i*3+wear)%cloth.length]
    wall.ramp(x,x+span,hinge,projection,top,bottom,canvas)
    wall.surface(x,x+span,bottom-.135,bottom,canvas,projection+.011,20)
    const join=x+span*.12
    wall.ramp(join,join+.012,hinge,projection,top+.007,bottom+.007,trim)
    for(let streak=0;streak<2;streak++) {
      const pattern=i*7+wear*3+streak*5
      const reach=.14+(pattern%8)*.073
      const start=x+span*(.19+streak*.43+(pattern%3)*.057)
      const broad=span*(.028+(pattern%4)*.025)
      const faded=canvas.clone().lerp(rust,.15+(pattern%5)*.06)
      wall.ramp(start,start+broad,hinge,hinge+(projection-hinge)*reach,
        top+.013,top-(top-bottom)*reach+.013,faded)
    }
  }
  wall.fixture(left-.024,right+.024,top-.031,top+.032,.032,.125,metal)
  wall.surface(left,right,bottom-.138,bottom-.117,trim,projection+.019,20)
  wall.deck(left,right,bottom-.003,projection-.043,projection+.012,trim,20)
}

function display(wall: Wall,glazing: GeometryBatch | undefined,left: number,right: number,high: number) {
  const low=.29, transom=high-.50
  const columns=Math.max(1,Math.round((right-left)/1.05))
  const bay=(right-left)/columns
  wall.fixture(left,right,.11,low,-1.47,.014,metal)
  wall.surface(left,right,.12,low-.026,blackTile,.041,20)
  wall.surface(left,right,low,high,warmWall,-1.48,42)
  wall.deck(left,right,high,-1.48,.015,warmWall,42,[0,-1,0])
  for(let i=0;i<columns;i++) {
    const x=left+i*bay
    if (glazing) wall.translucentPane(glazing,x+.027,x+bay-.027,low,high,windowLight,.037)
    else wall.surface(x+.027,x+bay-.027,low,high,glass[i%glass.length],.037,22,.58)
    wall.fixture(x-.024,x+.025,.11,high,.014,.082,metal)
    for(const y of [.86,1.28]) {
      wall.fixture(x+.076,x+bay-.071,y-.044,y,-1.28,-.74,wood)
      for(let loaf=0;loaf<4;loaf++) {
        const u=x+.17+(bay-.31)*loaf/3
        wall.round(u,-.91,y+.004,y+.071+loaf%2*.037,.064,.046,bread[(loaf+i)%bread.length])
      }
    }
    if(i%2===0) {
      wall.fixture(x+bay*.50-.012,x+bay*.50+.012,high-.58,high-.035,-.93,-.90,metal)
      wall.round(x+bay*.50,-.91,high-.73,high-.53,.149,.084,litShade,trim,34)
    }
  }
  wall.fixture(right-.026,right+.028,low,high,.014,.081,metal)
  wall.fixture(left,right,transom-.024,transom+.026,.012,.082,metal)
  wall.fixture(left,right,high-.046,high,.010,.085,metal)
  wall.fixture(left,right,low-.017,low+.023,.02,.083,metal)
}

function door(wall: Wall,glazing: GeometryBatch | undefined,left: number,right: number,offset: number) {
  const mid=(left+right)*.5, high=2.77, setBack=-.16
  wall.entrance(left-.034,right+.034,.13,high,1.75,entranceGlass,stone)
  wall.deck(left,right,.148,-1.69,-.16,threshold,20)
  wall.ramp(left,right,-.16,.43,.147,.037,threshold)
  for(const y of [.61,1.04,1.46]) {
    wall.fixture(left+.30,right-.27,y-.047,y,-1.65,-1.14,wood)
    for(let i=0;i<7;i++) {
      const x=left+.44+(right-left-.9)*i/6
      wall.round(x,-1.27,y+.003,y+.091+(i%3)*.031,.096,.071,bread[i%bread.length])
    }
  }
  wall.surface(left+.11,right-.08,high-.25,high-.20,litShade,-1.48,34)
  for(const [a,b] of [[left,mid],[mid,right]]) {
    if(glazing) wall.translucentPane(glazing,a+.033,b-.033,.29,high-.08,windowLight,setBack)
    else wall.surface(a+.033,b-.033,.29,high-.08,glass[2],setBack,22,.5)
    wall.fixture(a,b,.138,.322,setBack-.021,setBack+.039,metal)
  }
  for(const x of [left,mid,right]) wall.fixture(x-.031,x+.031,.14,high,setBack-.018,setBack+.054,metal)
  wall.fixture(left,right,high-.085,high,setBack-.03,setBack+.033,metal)
  wall.fixture(left,right,.115,.157,-.34,.12,sill)
  for(const x of [mid-.105,mid+.105]) wall.fixture(x-.022,x+.022,.69,1.42,setBack+.025,.005,bronze)
  wall.naksSign('bakeryHours',offset,mid+.53,1.63,setBack+.022)
  wall.naksSign('bakeryDoorPoster',offset,mid-.48,.69,setBack+.023)
}

function storefront(wall: Wall,glazing: GeometryBatch | undefined,offset: number,entrance: boolean) {
  const cap=4.94, span=entrance ? 7.32 : wall.width
  const doorLeft=2.20, doorRight=4.61, windowTop=3.14
  const openings=entrance ? [[1.02,doorLeft-.034],[doorLeft-.034,doorRight+.034],[doorRight+.034,5.95]] :
    [[1.23,4.72],[5.03,wall.width-.54]]
  let edge=0
  for(const [left,right] of openings) {
    stoneWall(wall,edge,left,.05,cap,blackTile,tileEdge,Math.max(1,Math.round((left-edge)/.80)),.55)
    if(entrance && left===doorLeft-.034) {
      door(wall,glazing,doorLeft,doorRight,offset)
      stoneWall(wall,left,right,2.77,cap,blackTile,tileEdge,3,.55)
    } else {
      display(wall,glazing,left,right,windowTop)
      stoneWall(wall,left,right,windowTop,cap,blackTile,tileEdge,Math.round((right-left)/.84),.55)
    }
    edge=right
  }
  stoneWall(wall,edge,span,.05,cap,blackTile,tileEdge,Math.max(1,Math.round((span-edge)/.8)),.55)
  wall.fixture(0,span,cap-.13,cap+.026,-.035,.201,sill,20)
  wall.fixture(0,span,cap+.029,cap+.097,-.055,.244,tileEdge,20)

  if(entrance) {
    awning(wall,.54,6.18,3.66,2.93,1.14,1)
    awning(wall,2.02,4.80,2.82,2.69,.88,2)
    wall.naksSign('bakery',offset,3.35,4.22,.113)
    wall.naksSign('bakeryPlaque',offset,.86,4.27,.108)
    wall.naksSign('bakerySmallPoster',offset,5.31,1.25,.078)
    wall.fixture(.99,1.49,.21,1.40,.50,.57,sill)
    wall.naksSign('bakeryStand',offset,1.24,.82,.578)
  } else {
    awning(wall,.74,4.68,3.63,2.93,.98,0)
    awning(wall,5.06,wall.width-.43,3.63,2.93,1.01,2)
    wall.naksSign('bakeryStand',offset,4.86,1.13,.098)
  }
}

export function naksBakeryFacade(batch: GeometryBatch,start: Vertex,end: Vertex,normal: Normal,
                                  top: number,offset: number,glazing?: GeometryBatch) {
  const entrance=normal[0]>.72, displaySide=normal[2]>.74
  // Start both street walls at the corner so each storefront uses measured distances along the façade.
  const flip=entrance ? start[2]<end[2] : displaySide && start[0]<end[0]
  const wall=new Wall(batch,flip ? end : start,flip ? start : end,normal,top-start[1])
  const {width,height}=wall
  const podium=5.04
  if(!entrance && !displaySide) {
    stoneWall(wall,0,width,0,height,lightStone,sill,Math.max(3,Math.round(width/1.15)),.62)
    const pitch=(height-podium)/7
    for(let i=0;i<7;i++) {
      const y=podium+i*pitch+.64
      wall.glass(width*.21,width*.71,y,y+1.23,glass[0],1,.049,.26)
    }
    return
  }
  storefront(wall,glazing,offset,entrance)
  if(displaySide) {
    const bay=width-.73
    curtain(wall,0,bay-1.17,podium,height-.14,5,13)
    stoneWall(wall,bay-1.17,bay-.69,podium,height,stone,sill,1,.63)
    wall.surface(bay-.69,width,podium,height,seam,.022,6)
    wall.curvedGlass(bay,.70,podium+.04,height-.19,glass[3],8,3)
    wall.round(bay,0,height-.18,height,.73,.75,tileEdge,sill)
    wall.fixture(0,bay-.69,height-.13,height,-.02,.109,seam)
    return
  }
  const glassEnd=4.59, bandEnd=10.19, shaftEnd=11.74
  const serviceTop=height-1.22, serviceBottom=height-5.03
  curtain(wall,0,glassEnd,podium,serviceBottom,3,11)
  curtain(wall,0,glassEnd,serviceTop,height-.14,3,1)
  // The upper corner has a deep maintenance opening and a narrow vent above it.
  curtain(wall,0,.61,serviceBottom,serviceTop,1,2)
  curtain(wall,3.09,glassEnd,serviceBottom,serviceTop,1,2)
  curtain(wall,.61,3.09,serviceBottom,serviceBottom+.67,2,1)
  curtain(wall,.61,3.09,serviceTop-.29,serviceTop,2,1)
  wall.entrance(.61,3.09,serviceBottom+.67,serviceTop-.29,.24,recess,seam)
  wall.surface(.72,2.99,serviceBottom+.73,serviceTop-1.00,blind,-.219,20)
  for(let y=serviceBottom+.79;y<serviceTop-1.05;y+=.15) {
    wall.surface(.72,2.99,y,y+.014,sill,-.212,6)
  }
  wall.fixture(1.78,1.84,serviceBottom+.70,serviceTop-1.00,-.226,-.202,metal)
  wall.fixture(2.01,3.12,height-1.08,height-.75,.041,.108,metal)
  stoneWall(wall,glassEnd,bandEnd,podium,height-.15,stone,sill,4,.62)
  wall.surface(bandEnd,shaftEnd,0,height,recess,-.086,6)
  stoneWall(wall,shaftEnd,width,0,height,lightStone,sill,3,.68)
  stoneWall(wall,7.32,bandEnd,0,podium,stone,sill,3,.60)
  wall.surface(bandEnd-.05,bandEnd+.042,.05,height,sill,.045,6)
  wall.surface(shaftEnd-.043,shaftEnd+.041,.05,height,sill,.036,6)
  const pitch=(height-podium-.67)/7
  for(let i=0;i<7;i++) {
    const y=podium+.52+i*pitch
    wall.fixture(glassEnd+.33,bandEnd-.30,y-.07,y+1.73,.015,.040,seam)
    wall.glass(glassEnd+.40,bandEnd-.38,y,y+1.61,glass[(i+1)%glass.length],1,.067,2)
    wall.glass(shaftEnd+.65,shaftEnd+1.89,y+.21,y+1.53,glass[4],1,.058,.28)
    wall.surface(shaftEnd+.56,shaftEnd+1.97,y+.13,y+.21,sill,.083,6)
  }
  wall.fixture(glassEnd+.18,bandEnd-.22,9.16,9.72,.05,.201,recess)
  wall.naksSign('bakery',offset,(glassEnd+bandEnd)*.5,9.44,.224)
  wall.naksSign('bakeryHours',offset,8.45,1.48,.052)
  wall.fixture(0,bandEnd,height-.16,height,-.08,.158,sill,20)
}
