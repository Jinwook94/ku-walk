import { Color } from 'three'
import type { Wall } from './gwanak-facades'
import type { GeometryBatch } from './meshes'
import { edenOfficetel, edenSubway, geumgangBuilding, geumgangJeonju } from './naks-shop-layout'
import { geumgangRestaurants } from './naks-geumgang'
import { subwayEntranceAndRoom } from './naks-eden-subway'

export const gwanakChurch = '관악하나님의교회'
export { edenOfficetel, geumgangBuilding } from './naks-shop-layout'
export const churchRoofRise = 3.15
export const edenRoofRise = 2.65

const granite = new Color('#ad9984')
const entryGranite = new Color('#b3a293')
const mortar = new Color('#938473')
const paleMetal = new Color('#b9c1c5')
const glassBlue = new Color('#718792')
const glassPale = new Color('#7d8e98')
const glassShade = new Color('#607784')
const glassGreen = new Color('#435d62')
const deepGlass = new Color('#263b40')
const darkFrame = new Color('#373c3d')
const shadow = new Color('#333634')
const roofMetal = new Color('#555550')
const lightStone = new Color('#c2bcb6')
const tileGray = new Color('#a29e95')
const brick = new Color('#9e7160')
const tileBlue = new Color('#285c92')
const tileJoint = new Color('#274d70')
const shopGreen = new Color('#439165')

const arterialNorthFace = (wall: Wall) => wall.normal[0]>.24 && wall.normal[2]<-.76
const arterialSouthFace = (wall: Wall) => wall.normal[0]<-.24 && wall.normal[2]>.76

function stoneJoints(wall:Wall,left:number,right:number,bottom:number,top:number,depth:number,span:number,course:number,ink:Color) {
  wall.surface(left,right,bottom,top,ink===mortar ? granite : lightStone,depth,20)
  for(let y=bottom+course;y<top-.05;y+=course) {
    wall.surface(left,right,y-.009,y+.009,ink,depth+.014,6)
  }
  for(let x=left+span;x<right-.08;x+=span) {
    wall.surface(x-.008,x+.008,bottom,top,ink,depth+.014,6)
  }
}

function lancet(wall:Wall,center:number,low:number,shoulder:number,rise:number,half:number,sill:number) {
  const surround=half+.21
  const end=shoulder+rise+.23
  const curve=(size:number,t:number)=>size*(1-t*.62-t*t*.38)
  stoneJoints(wall,center-surround,center+surround,0,low,0,1.26,.64,mortar)
  stoneJoints(wall,center-surround,center+surround,end,sill,0,1.26,.64,mortar)
  wall.side(center-surround,low,shoulder,-.23,0,1,entryGranite,20)
  wall.side(center+surround,low,shoulder,-.23,0,-1,entryGranite,20)
  wall.surface(center-surround,center-half,low,shoulder,entryGranite,-.074,20)
  wall.surface(center+half,center+surround,low,shoulder,entryGranite,-.074,20)
  wall.surface(center-half,center+half,low+.045,shoulder,deepGlass,-.214,22,.55)
  wall.surface(center-half+.025,center+half-.025,shoulder-.081,shoulder+.034,mortar,-.161,20)
  wall.surface(center-half+.025,center+half-.025,low+1.28,low+1.322,darkFrame,-.195,6)
  wall.surface(center-.015,center+.015,low+.045,shoulder-.081,darkFrame,-.188,6)
  wall.fixture(center-surround-.023,center+surround+.023,low-.075,low+.026,-.30,.071,entryGranite,20)
  for(let i=0;i<10;i++) {
    const t=i/10,next=(i+1)/10
    const y=shoulder+(end-shoulder)*t, top=shoulder+(end-shoulder)*next
    const outside=curve(surround,t), outsideTop=curve(surround,next)
    const inside=curve(half,t), insideTop=curve(half,next)
    wall.face([[center-surround,y],[center-outside,y],[center-outsideTop,top],[center-surround,top]],0,granite,20)
    wall.face([[center+outside,y],[center+surround,y],[center+surround,top],[center+outsideTop,top]],0,granite,20)
    wall.face([[center-outside,y],[center-inside,y],[center-insideTop,top],[center-outsideTop,top]],-.074,entryGranite,20)
    wall.face([[center+inside,y],[center+outside,y],[center+outsideTop,top],[center+insideTop,top]],-.074,entryGranite,20)
    wall.face([[center-inside,y],[center+inside,y],[center+insideTop,top],[center-insideTop,top]],-.214,deepGlass,22,.52)
  }
}

function churchCoreGlass(wall:Wall,left:number,right:number,low:number,high:number,storey:number,deepFins=false) {
  const columns=Math.round((right-left)/(deepFins ? .74 : .72))
  const bay=(right-left)/columns
  const tones=[glassBlue,glassBlue,glassPale,glassBlue,glassShade].map(tint=>glassBlue.clone().lerp(tint,.38))
  for(let i=0;i<columns;i++) {
    const x=left+i*bay
    for(let row=0,y=low;y<high-.025;row++,y+=storey) {
      const top=Math.min(y+storey,high)
      wall.surface(x+.006,x+bay-.006,y+.006,top-.006,tones[(i*13+Math.floor(i/4)+row*3)%tones.length],.131,22,1.84)
      if(row>0) wall.surface(x,x+bay,y-.012,y+.012,glassShade,.151,6)
    }
    if(deepFins) wall.fixture(x-.028,x+.028,low,high,.144,.33,paleMetal)
    else wall.surface(x-.018,x+.018,low,high,paleMetal,.168,6)
  }
  wall.surface(right-.03,right+.03,low,high,paleMetal,.182,6)
}

function churchEntry(wall:Wall,left:number,right:number) {
  const head=9.64
  wall.entrance(left,right,.17,head,1.31,shadow,entryGranite)
  wall.side(left,.19,head,-.91,.060,1,entryGranite,20)
  wall.side(right,.19,head,-.91,.060,-1,entryGranite,20)
  wall.fixture(left-.12,right+.12,head-.04,head+.115,-1.31,.076,entryGranite,20)
  wall.glass(left+.12,right-.12,.32,head-.095,glassGreen,3,-1.275,.53)
  for(const y of [2.65,6.93,7.41]) wall.fixture(left+.064,right-.061,y,y+.068,-1.279,-1.198,darkFrame)
  const width=(right-left)/4
  for(let i=0;i<=4;i++) {
    const x=left+i*width
    wall.fixture(x-.028,x+.028,.23,head-.10,-1.276,-1.205,darkFrame)
    if(i>0 && i<4) wall.fixture(x+.052,x+.077,.89,1.42,-1.203,-1.170,paleMetal)
  }
  wall.deck(left-.047,right+.081,.19,-1.28,.84,entryGranite,20)
  wall.deck(left-.20,right+.17,.108,.36,1.02,entryGranite,20)
  const shrubs=new Color('#52683b')
  for(const center of [left+1.25,right-1.06]) {
    wall.round(center,.43,.10,.38,.42,.52,mortar,entryGranite,20)
    wall.round(center,.43,.37,.61,.37,.30,shrubs)
    wall.leaves(center,.43,.44,.27,.36)
  }
}

function churchWall(wall:Wall,signOffset:number) {
  const {width:w,height:h,normal}=wall
  if (!arterialNorthFace(wall) || w<23) {
    stoneJoints(wall,0,w,0,h,0,1.34,.64,mortar)
    if (arterialNorthFace(wall) && w>9) {
      const top = h-5.2
      wall.fixture(w*.06,w*.96,top,top+.30,-2.5,1.3,roofMetal)
      wall.surface(w*.09,w*.89,top+.32,top+2.0,shadow,.030,6)
      for(const u of [.12,.31,.65,.84]) wall.fixture(w*u-.10,w*u+.10,top,top+2.0,-.70,.30,granite)
    } else if (w>8 && normal[2]>.62) {
      for(let storey=0;storey<6;storey++) {
        const y=4.1+storey*4.60
        wall.glass(w*.15,w*.79,y,y+1.44,glassGreen,2,.05,.22)
      }
    } else if (w>8) {
      wall.surface(w*.23,w*.279,2.1,h-4.0,shadow,.036,6)
      wall.glass(w*.44,w*.54,4.3,h-5.0,glassShade,8,.053,.31)
    }
    return
  }

  const glassLeft=w*.035, balcony=w*.508, tower=w*.817
  const sill=11.72, head=h-6.06, roof=h+churchRoofRise
  const left=w*.056,right=w*.210
  stoneJoints(wall,0,left,0,sill,0,1.27,.65,mortar)
  stoneJoints(wall,left,right,9.64,sill,0,1.27,.65,mortar)
  stoneJoints(wall,left,right,0,.17,0,1.27,.65,mortar)
  churchEntry(wall,left,right)
  let masonry=right
  for(let i=0;i<7;i++) {
    const center=w*(.282+i*.084),half=.70
    stoneJoints(wall,masonry,center-half-.21,0,sill,0,1.27,.65,mortar)
    lancet(wall,center,.46,7.44,2.04,half,sill)
    if(i<6) {
      const lamp=center+w*.042
      wall.fixture(lamp-.062,lamp+.062,6.05,6.39,.027,.15,paleMetal)
      wall.surface(lamp-.043,lamp+.043,6.126,6.312,entryGranite,.163,6)
    }
    masonry=center+half+.21
  }
  stoneJoints(wall,masonry,w,0,sill,0,1.27,.65,mortar)
  wall.deck(.09,w-.12,.064,.015,2.22,entryGranite,20)
  wall.naksSign('naksChurchName',signOffset,w*.503,10.66,.108)
  wall.naksSign('naksChurchAssociation',signOffset,w*.685,10.66,.108)
  wall.naksSign('naksChurchDomain',signOffset,w*.817,10.66,.108)
  wall.panel(0,tower,sill-.11,sill+.083,mortar,.169)
  stoneJoints(wall,0,glassLeft,sill,h-2.62,0,1.11,.66,mortar)
  const storey=(head-sill)/10
  churchCoreGlass(wall,glassLeft,balcony,sill,head+.036,storey)
  churchCoreGlass(wall,balcony,tower,sill,head-8.01,storey,true)

  // Two recessed upper galleries with projecting lintels, louvers and railings.
  for(const low of [head-8.03,head-4.06]) {
    wall.surface(balcony,tower,low,low+4.06,shadow,-.29,6)
    wall.surface(balcony+.10,tower-.075,low+.22,low+3.79,glassShade,-.211,22,1.84)
    for(let x=balcony+.30;x<tower-.10;x+=.396) {
      wall.fixture(x-.019,x+.019,low+.25,low+3.88,-.23,.091,paleMetal)
    }
    wall.fixture(balcony,tower,low,low+.62,-.40,.70,paleMetal,21,.50)
    for(let rail=.74;rail<1.29;rail+=.14) {
      wall.surface(balcony+.07,tower-.04,low+rail,low+rail+.013,paleMetal,.47,6)
    }
    for(let x=balcony+.16;x<tower-.08;x+=.69) {
      wall.fixture(x-.012,x+.012,low+.60,low+1.33,.44,.49,paleMetal)
    }
    wall.fixture(balcony+.04,tower-.04,low+1.31,low+1.36,.44,.51,paleMetal)
  }
  wall.fixture(glassLeft,tower,head,head+1.70,-.30,.37,paleMetal,21,.52)
  wall.fixture(glassLeft,tower,h-1.45,h,-.55,.42,paleMetal,21,.50)
  wall.surface(glassLeft,tower,head+1.68,h-1.45,roofMetal,-1.45,6)
  wall.deck(glassLeft,tower,head+1.70,-1.45,.39,paleMetal,21)
  for(const at of [0,.211,.419,.623,.829]) {
    const x=glassLeft+(tower-glassLeft)*at
    wall.fixture(x,x+.60,head+1.69,h-1.44,-1.46,.40,paleMetal,21,.48)
  }
  for(const [bottom,top] of [[head,head+1.70],[h-1.45,h]]) {
    for(let y=bottom+.53;y<top-.08;y+=.53) wall.surface(glassLeft,tower,y,y+.011,tileGray,.431,6)
    for(let x=glassLeft+.96;x<tower-.1;x+=.96) wall.surface(x,x+.011,bottom,top,tileGray,.433,6)
  }

  wall.fixture(tower,w,h-.12,roof-.52,-5.5,.05,granite,21,.36)
  stoneJoints(wall,tower,w,sill,roof-.52,.054,1.27,.65,mortar)
  wall.panel(w*.895,w*.912,roof-6.45,roof-2.0,shadow,.146)
  for(const y of [12.0,17.6,23.2,28.3]) {
    for(const dx of [-.39,.39]) for(const dy of [0,.72]) {
      const x=w*.902+dx
      wall.panel(x-.25,x+.25,y+dy,y+dy+.54,entryGranite,.181)
      wall.surface(x-.192,x+.192,y+dy+.078,y+dy+.47,shadow,.198,6)
    }
  }
  wall.curvedGlass(w-.27,1.02,sill,roof-1.09,glassPale,7)
  wall.fixture(tower-.51,w+.35,roof-.68,roof-.49,-5.78,.58,roofMetal)
  wall.fixture(tower+.07,w-.44,roof-.49,roof-.33,-4.77,.26,granite)
  for(const [l,r] of [[tower-.38,w*.90],[w*.913,w+.12]]) {
    wall.fixture(l,r,roof-.19,roof,-5.62,.61,roofMetal)
  }
}

function compressor(wall:Wall,x:number,y:number) {
  wall.fixture(x-.33,x+.33,y,y+.50,.028,.425,lightStone,21,.33)
  wall.disc(x-.056,y+.263,.433,.183,tileGray)
  wall.disc(x-.056,y+.263,.446,.126,shadow)
  for(let i=0;i<4;i++) wall.surface(x-.17,x+.077,y+.168+i*.049,y+.179+i*.049,tileGray,.456,6)
  wall.surface(x-.26,x-.20,y-.065,y+.055,darkFrame,.375,6)
  wall.surface(x+.22,x+.269,y-.065,y+.055,darkFrame,.375,6)
}

function edenWall(wall:Wall,signOffset:number,glazing?:GeometryBatch) {
  const {width:w,height:h,normal}=wall
  if(!arterialNorthFace(wall) || w<31) {
    stoneJoints(wall,0,w,0,h,0,1.31,.63,tileGray)
    if(w>10) {
      if(normal[2]>.62) {
        for(let y=4.5;y<h-.6;y+=3.05) {
          wall.glass(w*.10,w*.36,y,y+1.51,glassGreen,2,.04,.39)
          wall.glass(w*.49,w*.89,y,y+1.51,glassShade,2,.045,.39)
        }
      } else wall.glass(w*.55,w*.615,5.1,h-1.36,glassGreen,9,.045,.28)
    }
    return
  }

  const {left:subwayLeft,right:subwayRight,soffit}=edenSubway
  if(glazing) {
    stoneJoints(wall,0,w,soffit,h,0,1.17,.64,tileGray)
    stoneJoints(wall,0,w*subwayLeft,0,soffit,0,1.17,.64,tileGray)
    stoneJoints(wall,w*subwayRight,w,0,soffit,0,1.17,.64,tileGray)
  } else stoneJoints(wall,0,w,0,h,0,1.17,.64,tileGray)
  const towerL=w*.073,towerR=w*.217
  const towerTop=h+edenRoofRise
  wall.fixture(w*.023,towerR+.29,h-.04,towerTop-.23,-5.35,.04,lightStone,21,.50)
  wall.glass(towerL,towerR,6.42,towerTop-2.95,glassGreen,22,.112,.37)
  wall.glass(towerL+.09,towerR-.16,towerTop-2.74,towerTop-.95,deepGlass,2,.108,.35)
  wall.fixture(towerL-.19,towerR+.40,towerTop-.33,towerTop,-5.53,.92,lightStone,21,.64)
  wall.fixture(w*.026,w*.083,5.93,towerTop-.45,-.055,.238,lightStone,21,.51)
  wall.fixture(towerL-.13,towerL-.011,h*.52,towerTop-.24,.222,.612,new Color('#783c31'))
  wall.panel(towerL-.02,towerR+.18,towerTop-2.86,towerTop-2.71,darkFrame,.58)
  for(let i=0;i<5;i++) {
    const x=towerL+i*(towerR-towerL)/5
    wall.face([[x,towerTop-2.71],[x+.04,towerTop-2.71],[x+.96,towerTop-.75],[x+.91,towerTop-.75]],.61,darkFrame)
  }

  const first=w*.219,last=w*.99
  const windows=[1.70,2.22,2.22,1.76,1.76,2.19,2.19,1.77,1.77,2.13,2.15,2.15]
  const unit=(last-first)/windows.reduce((sum,width)=>sum+width,0)
  const compressorRows=[
    [0,3,4,7,8], [1,2,5,6,9], [1,2,5,6,9], [1,2,5,6,9],
    [1,2,5,6,9], [1,2,5,6,9], [],
  ]
  const stride=(h-7.18)/7
  for(let floor=0;floor<7;floor++) {
    const y=7.23+stride*floor
    const low=y+.44,high=y+stride-.27
    let pier=first
    for(const [column,width] of windows.entries()) {
      const span=width*unit
      const left=pier+.16,right=pier+span-.42
      const middle=left+(right-left)*(width<2 ? .56 : .43)
      const transom=low+(high-low)*.77
      pier+=span
      wall.panel(left-.06,right+.065,low-.08,high+.072,darkFrame,.053)
      wall.surface(left,right,low,high,width<2 ? glassGreen : glassShade,.066,22,1.84)
      wall.surface(left,right,transom,transom+.034,darkFrame,.087,6)
      wall.surface(middle-.028,middle+.028,low,high,darkFrame,.093,6)
      wall.surface(left,right,low+.43,low+.463,darkFrame,.087,6)
      if(width<2) wall.surface(left,middle,low+.025,low+.43,deepGlass,.095,22,.19)
      if(compressorRows[floor].includes(column)) {
        compressor(wall,left+.24,low-.31)
        if(floor===0 && column===8) compressor(wall,left+.99,low-.31)
      }
    }
  }
  wall.panel(0,w,6.19,6.99,lightStone,.241,21)
  wall.panel(0,w,h-.33,h,lightStone,.191,21)
  for(let i=0;i<7;i++) {
    const left=w*(.049+i*.133),right=left+w*.107
    wall.glass(left,right,3.93,6.20,glassGreen,2,.068,.29)
    wall.panel(left-.027,right+.027,3.90,4.01,lightStone,.103)
    if(i%3!==0) compressor(wall,right-.40,3.96)
  }
  wall.panel(w*.16,w*.62,6.15,6.70,new Color('#75504a'),.290)
  wall.naksSign('naksEdenFitness',signOffset,w*.39,6.42,.321)

  wall.shopfront(w*.053,w*.179,.26,3.38,w*.116,1.46,darkFrame,deepGlass,.065)
  wall.panel(w*.050,w*.183,3.26,3.85,darkFrame,.18)
  wall.naksSign('naksEdenSashimi',signOffset,w*.116,3.54,.211)
  const left=w*subwayLeft, split=w*subwayRight, right=w*.956
  if(glazing) subwayEntranceAndRoom(wall,glazing,signOffset)
  else wall.shopfront(left,split,.22,3.24,left+(split-left)*.62,1.84,darkFrame,glassGreen,.069)
  wall.fixture(left-.10,split,2.97,4.13,-.04,.31,shopGreen,21,.27)
  wall.naksSign('naksEdenSubway',signOffset,left+(split-left)*.53,3.59,.341)
  wall.shopfront(split+.08,right-.08,.23,3.15,split+(right-split)*.48,1.63,darkFrame,glassGreen,.076)
  wall.fixture(split,right,3.02,4.11,-.02,.276,tileGray,21,.40)
  const stripes=[new Color('#a5563e'),new Color('#dd8f55'),new Color('#367859')]
  for(let i=0;i<stripes.length;i++) {
    const y=3.34+i*.124
    for(const [l,r] of [[split+.09,split+2.48],[right-3.76,right-.08]]) wall.surface(l,r,y,y+.083,stripes[i],.294,6)
  }
  wall.naksSign('naksEdenSeven',signOffset,split+(right-split)*.54,3.60,.318)
  for(const [key,x] of [['naksEdenSubwayPoster',left+1.34],['naksEdenSevenPoster',right-1.15]] as const) {
    wall.naksSign(key,signOffset,x,1.47,.126)
  }
  wall.panel(right,w-.11,.14,4.10,lightStone,.147,21)
  if(glazing) {
    wall.deck(.73,w*(edenSubway.doorLeft-.035),.16,0,1.02,lightStone,21)
    wall.deck(w*(edenSubway.doorRight+.035),w-.17,.16,0,1.02,lightStone,21)
  } else wall.deck(.73,w-.17,.16,0,1.02,lightStone,21)
}

function geumgangWall(wall:Wall,signOffset:number,glazing?:GeometryBatch) {
  const {width:w,height:h,normal}=wall
  if(!arterialSouthFace(wall)) {
    wall.surface(0,w,0,h,brick,0,23,.42)
    for(let y=2.7;y<h-.8;y+=3.14) {
      const bays = normal[2]<-.72 ? [[.14,.46],[.55,.88]] : [[.13,.30],[.72,.88]]
      for (const [l,r] of bays) wall.glass(w*l,w*r,y,y+1.10,deepGlass,1,.05,.30)
    }
    return
  }
  const left=w*.095,right=w*.973
  // The plot's brick piers frame the glazed shop floors and the blue tiled spandrels.
  wall.surface(0,left,3.91,h,brick,0,23,.42)
  wall.surface(right,w,0,h,brick,0,23,.42)
  wall.surface(left,right,6.73,h,brick,0,23,.42)
  const shopLeft=w*geumgangJeonju.left,shopRight=w*geumgangJeonju.right
  wall.surface(shopRight,right,0,3.94,brick,0,23,.42)
  wall.surface(shopLeft,shopRight,0,geumgangJeonju.floor,brick,0,23,.42)
  for(let floor=0;floor<3;floor++) {
    const low=7.13+floor*3.07, high=Math.min(h-.91,low+1.69)
    const bandTop=floor===2 ? h-.40 : low+3.08
    wall.surface(left,right,low-.20,bandTop,tileBlue,.047,20)
    for(let y=high+.185;y<bandTop-.015;y+=.129) wall.surface(left,right,y,y+.008,tileJoint,.056,6)
    for(let x=left+.15;x<right-.04;x+=.155) wall.surface(x,x+.009,high+.09,bandTop,tileJoint,.057,6)
    const rails=[.112,.288,.458,.618,.786,.955]
    for(const [i,a] of rails.slice(0,-1).entries()) {
      const x=w*a,end=w*rails[i+1]
      wall.fixture(x-.033,end+.031,low-.060,high+.045,.052,.113,darkFrame)
      wall.surface(x+.032,end-.024,low,high,glassPale,.122,22,1.84)
      wall.surface(x+.035,end-.031,low+.35,low+.381,darkFrame,.148,6)
      const seam=x+(end-x)*.68
      wall.surface(seam-.016,seam+.016,low,low+.35,darkFrame,.15,6)
      if((floor+i)%3===1) wall.surface(x+.057,seam-.035,low+.05,low+.318,deepGlass,.148,22,.21)
    }
  }
  wall.naksSign('naksGeumgangBallet',signOffset,w*.56,h-.53,.142)
  wall.naksSign('naksGeumgangPoleUpper',signOffset,w*.425,12.46,.089)
  wall.naksSign('naksGeumgangPole',signOffset,w*.447,9.47,.089)
  geumgangRestaurants(wall,signOffset,glazing)
}

export const naksWestFacades = new Map<string, (wall:Wall,signOffset:number,glazing?:GeometryBatch)=>void>([
  [gwanakChurch,churchWall], [edenOfficetel,edenWall], [geumgangBuilding,geumgangWall],
])
