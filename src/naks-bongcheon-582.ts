import { Color } from 'three'
import type { Geography } from './geo'
import type { Wall } from './gwanak-facades'
import type { GeometryBatch } from './meshes'
import { bongcheon582Rails, naksRealty as office, type ShopFront } from './naks-shop-layout'
import { Site } from './sadang-landmarks'

const stone = new Color('#b8aeab')
const stoneEdge = new Color('#928883')
const rearBrick = new Color('#77605b')
const brickEdge = new Color('#69514b')
const blue = new Color('#1883c1')
const deepBlue = new Color('#176596')
const cornflower = new Color('#86bfdc')
const windowFilm = new Color('#6dbfd1')
const frame = new Color('#c5c7bc')
const darkFrame = new Color('#36403e')
const stairGlass = new Color('#517771')
const jadeGlass = new Color('#83b5a3')
const dimGlass = new Color('#668c7e')
const officeGlass = new Color('#4b6565')
const paper = new Color('#e4e0cc')
const ceiling = new Color('#e8e0d7')
const officeWall = new Color('#d8d5c6')
const laminate = new Color('#af8d63')
const footway = new Color('#a9a49c')
const curb = new Color('#cbc4b8')
const mat = new Color('#426b52')
const tactile = new Color('#d5b158')
const chrome = new Color('#a6aba5')
const warm = new Color('#fff0c5')
const amber = new Color('#b8884e')

export function bongcheon582Facade(wall:Wall,offset:number,glazing?:GeometryBatch) {
  const {width:w,height:h,normal:[nx,,nz]}=wall
  const roadFace = nz<-.85 && w>8.7 && w<11.1
  const corner = nz<-.84 && w>4 && w<6
  const stair = nx<-.84 && nz<-.25
  if(roadFace||corner){
    stoneFacade(wall,offset,roadFace)
    if(roadFace) {
      officeFront(wall,offset,glazing)
      visibleOffice(wall)
    } else {
      officeCorner(wall,offset,glazing)
    }
  } else {
    wall.surface(0,w,-.42,h,rearBrick,0,23)
    wall.fixture(0,w,h-.13,h+.02,.010,.086,brickEdge,23)
    if(stair) stairTower(wall,offset,glazing)
    else for(const floor of [4.77,7.59,10.60]){
      for(const u of [.19,.55,.80]) windowBand(wall,w*u,w*u+Math.min(w*.12,1.4),floor,floor+.85,1,false)
    }
  }
}

function stoneFacade(wall:Wall,offset:number,roadFace:boolean) {
  const {width:w,height:h}=wall
  wall.surface(0,w,4.35,h,stone,0,21)
  for(let y=4.52;y<h-.13;y+=.64) wall.surface(0,w,y-.011,y+.011,stoneEdge,.025,6)
  const columns=roadFace?8:4
  for(let i=1;i<columns;i++) {
    const u=w*i/columns
    wall.surface(u-.009,u+.009,4.37,h-.08,stoneEdge,.029,6)
  }
  wall.fixture(0,w,h-.14,h+.03,-.08,.14,stoneEdge,21)
  const bays=roadFace?8:3
  windowBand(wall,0,w,4.46,5.98,bays,false)
  windowBand(wall,0,w,7.67,9.07,bays,roadFace)
  windowBand(wall,0,w,10.61,12.03,bays,false)
  if (roadFace) {
    wall.fixture(w*.569,w*.996,6.19,7.04,.024,.226,deepBlue)
    wall.naksSign('naksBluePhotoMain',offset,w*.781,6.616,.233)
    wall.naksSign('naksBluePhotoGlass',offset,w*.665,5.36,.096)
    wall.naksSign('naksSunday',offset,w*.761,9.824,.108)
    for(const u of [.376,.526,.677,.826,.932]) wall.naksSign('naksSundayWindow',offset,w*u,8.47,.091)
  } else {
    wall.naksSign('naksBluePhotoCorner',offset,w*.488,5.28,.094)
  }
}

function windowBand(wall:Wall,l:number,r:number,low:number,high:number,count:number,covered:boolean) {
  wall.surface(l,r,low,high,darkFrame,.025,6)
  const bay=(r-l)/count
  const middle=low+(high-low)*.43
  for(let i=0;i<count;i++){
    const a=l+i*bay,b=a+bay
    wall.surface(a+.028,b-.027,low+.036,middle-.02,i%3===1?jadeGlass:dimGlass,.041,22,.80)
    wall.surface(a+.028,b-.027,middle+.025,high-.034,covered?paper:jadeGlass,.043,covered?6:22,.89)
    wall.fixture(a-.014,a+.017,low,high,.018,.072,frame)
  }
  wall.fixture(r-.014,r+.006,low,high,.020,.074,frame)
  for(const y of [low,middle,high]){
    wall.fixture(l,r,y-.018,y+.020,.019,.077,frame)
  }
}

function banner(wall:Wall,offset:number,main:boolean) {
  const w=wall.width
  wall.fixture(0,w,3.02,4.42,.018,.195,cornflower)
  wall.fixture(0,w,2.938,3.036,.020,.236,deepBlue)
  wall.fixture(0,w,4.376,4.458,.028,.216,frame,21)
  wall.naksSign(main?'naksRealtyBlueLong':'naksRealtyBlueCorner',offset,w*.5,3.726,.209)
}

function shopGlass(wall:Wall,l:number,r:number,floor:number,head:number,glazing?:GeometryBatch) {
  if (glazing) wall.translucentPane(glazing,l+.027,r-.028,floor+.052,head-.054,officeGlass,.087,.33)
  else wall.surface(l+.028,r-.028,floor+.05,head-.052,officeGlass,.087,22,.68)
  wall.surface(l+.029,r-.030,floor+.044,floor+.942,windowFilm,.102,6)
  for (const u of [l,(l+r)*.5,r]) wall.fixture(u-.018,u+.018,floor+.02,head,.014,.125,darkFrame)
  for (const y of [floor+.042,floor+.95,head-.029]) wall.fixture(l,r,y-.014,y+.015,.013,.127,frame)
}

function officeFront(wall:Wall,offset:number,glazing?:GeometryBatch) {
  const w=wall.width,{left,right,doorLeft,doorRight,floor,landing}=office
  const l=w*left,r=w*right,entryL=w*doorLeft,entryR=w*doorRight
  wall.surface(0,w,-.42,floor,stoneEdge,0,21)
  wall.surface(l,r,2.73,3.05,deepBlue,0,6)
  for(const [a,b] of [[0,l],[r,w],[w*.383,entryL],[entryR,w*.614]]){
    wall.fixture(a,b,floor,3.08,.018,.246,blue)
    for(const x of [a+.015,b-.015]) lightRibbon(wall,x,floor+.15,2.86)
  }
  banner(wall,offset,true)
  shopGlass(wall,l,w*.383,floor,2.73,glazing)
  shopGlass(wall,w*.614,r,floor,2.73,glazing)
  wall.fixture(entryL-.029,entryL+.025,floor,2.75,.014,.132,frame)
  wall.fixture(entryL,entryR,2.696,2.766,.024,.127,frame)
  wall.side(entryR-.045,floor+.074,2.664,-.62,.018,-1,officeGlass,22,.59)
  wall.fixture(entryR-.071,entryR-.038,floor+.92,floor+1.30,-.544,-.467,chrome)
  wall.deck(l,r,floor,-.017,landing.depth,stoneEdge,21)
  wall.ramp(entryL-.041,entryR+.058,landing.depth,landing.depth+landing.run,floor,floor-landing.rise,stone)
  wall.naksSign('naksRealtyBlueOffice',offset,w*.492,2.851,.248)
  wall.naksSign('naksRealtyListings',offset,w*.75,1.723,.109)
  wall.naksSign('naksRealtyGlassLeft',offset,w*.218,.688,.113)
  wall.naksSign('naksRealtyBlueWindow',offset,w*.770,.676,.117)
}

function lightRibbon(wall:Wall,u:number,low:number,high:number) {
  for(let y=low;y<high-.048;y+=.165){
    wall.surface(u-.014,u+.014,y,y+.071,paper,.255,34)
  }
}

function officeCorner(wall:Wall,offset:number,glazing?:GeometryBatch) {
  const w=wall.width
  wall.surface(0,w,-.42,.22,stoneEdge,0,21)
  wall.surface(0,w,2.77,3.05,blue,0,6)
  banner(wall,offset,false)
  for(const [a,b] of [[0,w*.143],[w*.745,w*.865],[w*.980,w]]) {
    wall.fixture(a,b,.20,3.05,.012,.244,blue)
    for(const u of [a+.012,b-.014]) lightRibbon(wall,u,.33,2.84)
  }
  shopGlass(wall,w*.143,w*.745,.21,2.75,glazing)
  shopGlass(wall,w*.865,w*.980,.21,2.75,glazing)
  wall.fixture(w*.423,w*.439,.22,2.76,.068,.147,frame)
  wall.fixture(w*.470,w*.481,1.14,1.41,.097,.167,chrome)
  wall.naksSign('naksRealtyBlueOffice',offset,w*.445,2.858,.250)
  wall.naksSign('naksRealtyBlueWindow',offset,w*.431,.706,.117)
  wall.naksSign('naksRealtyOneTwo',offset,w*.917,1.39,.179)
}

function stairTower(wall:Wall,offset:number,glazing?:GeometryBatch) {
  const {width:w,height:h}=wall
  const l=w*.40,r=w*.78
  wall.fixture(l-.123,r+.122,3.03,h-.10,.018,.147,brickEdge,23)
  wall.surface(l,r,3.38,h-.30,stairGlass,.160,22,.80)
  for(let y=3.5;y<h-.36;y+=1.65){
    wall.fixture(l,r,y,y+.046,.137,.196,darkFrame)
  }
  for(const u of [l,(l+r)*.5,r]){
    wall.fixture(u-.027,u+.024,3.34,h-.285,.143,.196,darkFrame)
  }
  wall.fixture(w*.22,w*.975,2.80,3.31,.006,.237,stone,21)
  wall.shopAwning(w*.23,w*.973,2.833,2.625,.65,blue,deepBlue)
  shopGlass(wall,w*.351,w*.858,.18,2.61,glazing)
  for(let i=0;i<4;i++) wall.deck(w*.361,w*.833,.17+i*.18,-.58-i*.23,-.35-i*.23,stone,21)
  wall.naksSign('naksBluePhotoDirectory',offset,w*.205,5.72,.134)
  wall.naksSign('naksRealtySideStand',offset,w*.065,1.00,.111)
}

function visibleOffice(wall:Wall) {
  const w=wall.width,l=office.left*w,r=office.right*w
  const {floor,soffit,depth}=office
  wall.deck(l,r,floor,-depth,.013,footway,20)
  wall.deck(l,r,soffit,-depth,.018,ceiling,42,[0,-1,0])
  wall.surface(l,r,floor,soffit,officeWall,-depth,42)
  wall.side(l,floor,soffit,-depth,.022,1,officeWall,42)
  wall.side(r,floor,soffit,-depth,-1.36,-1,officeWall,42)
  for(const {left,right,near,far} of office.desks) {
    const a=w*left,b=w*right,center=(a+b)*.5
    wall.fixture(a,b,floor+.71,floor+.77,-far,-near,laminate,20)
    for(const x of [a+.05,b-.05]) wall.fixture(x-.026,x+.026,floor,floor+.71,-far+.045,-near-.052,chrome,42)
    wall.fixture(center-.267,center+.255,floor+.77,floor+1.164,-far+.31,-far+.333,darkFrame)
    wall.fixture(center-.29,center-.174,floor+.771,floor+.784,-near-.17,-near-.062,paper)
    wall.round(center,-(far+near)*.5,floor+.40,floor+.46,.215,.169,darkFrame)
    wall.fixture(center-.176,center+.199,floor+.47,floor+.85,-far+.445,-far+.52,darkFrame)
  }
  wall.fixture(l+.14,r-.295,floor,floor+.42,-depth+.03,-depth+.38,laminate,20)
  for (const z of [1.37,3.37,5.02]){
    wall.fixture(l+.33,r-.35,soffit-.054,soffit-.026,-z-.052,-z+.054,warm,34)
  }
}

export function bongcheon582Paving(front:ShopFront,geo:Geography,batch:GeometryBatch,pave:(outline:[number,number][],lift:number,color:Color,kind:number)=>void) {
  const {x,z,ax,az,width}=front
  const at=(u:number,d:number):[number,number]=>[x+ax*u-az*d,z+az*u+ax*d]
  const corner=at(width,0)
  const turn:[number,number]=[-134.8,28.2]
  const cornerMat=at(width,1.29)
  const sideMat:[number,number]=[-136.70,27.45]
  const farSideMat:[number,number]=[-138.62,31.84]
  const cornerCurb=at(width,3.34)
  const sideCurb:[number,number]=[-138.08,25.24]
  const farSideCurb:[number,number]=[-140.37,31.59]
  pave([at(-.10,.07),corner,cornerMat,at(-.10,1.29)],.121,mat,20)
  pave([corner,turn,sideMat,cornerMat],.121,mat,20)
  pave([turn,[-137.1,32.6],farSideMat,sideMat],.116,mat,20)
  pave([at(-.12,1.26),cornerMat,cornerCurb,at(-.14,3.34)],.191,footway,36)
  // The two curb returns stop at the surveyed south crossing, leaving the bars on asphalt.
  pave([cornerMat,cornerCurb,[-130.32,23.74],[-131.86,25.97]],.207,footway,36)
  pave([sideCurb,sideMat,[-132.27,26.09],[-135.25,24.69]],.207,footway,36)
  pave([sideMat,farSideMat,farSideCurb,sideCurb],.207,footway,36)
  pave([[-136.91,25.01],[-137.22,24.77],[-139.61,30.74],[-139.30,30.91]],.221,tactile,9)
  pave([cornerCurb,[-128.62,23.24],[-130.19,23.55],[-130.32,23.74]],.221,curb,21)
  pave([[-138.13,25.11],sideCurb,[-135.25,24.69],[-135.47,24.59]],.221,curb,21)
  pave([sideCurb,farSideCurb,[-140.49,31.56],[-138.20,25.27]],.221,curb,21)
  for(const [px,pz] of bongcheon582Rails){
    const rail=new Site(batch,px,pz,geo.meshHeight(px,pz)+.218,-.449,.8935)
    for(const u of [0,.94]){
      rail.column(u,0,-.022,.472,.031,chrome)
      rail.column(u,0,.172,.217,.033,amber)
      rail.column(u,0,.455,.527,.044,chrome)
    }
    rail.box(.008,.932,-.027,.027,.475,.523,chrome)
  }
}
