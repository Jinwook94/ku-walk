import { gaeunsaBakeryLaneFacade, isGaeunsaBakeryLane } from './anam-gaeunsa-bakery-lane'
import { gaeunsaAdanaFrontage, isGaeunsaAdanaFrontage } from './anam-gaeunsa-adana'
import { gaeunsaDongwooCorner, gaeunsaDongwooStreet, isGaeunsaDongwooCorner } from './anam-gaeunsa-dongwoo'
import { Color } from 'three'
import { anamSign } from './anam-signs'
import { cafeJPosts, gaeunsaCafeJAddress, gaeunsaDaeheungAddress, gaeunsaIseAddress, gaeunsaShabuAddress } from './anam-shop-layout'
import { drawAnamShopShell } from './anam-shop-shell'
import { Wall } from './gwanak-facades'
import type { Geography, RoadSegment } from './geo'
import type { GeometryBatch, Normal, Vertex } from './meshes'
import type { ShopFront } from './naks-shop-layout'

export const iseStairHeadRise = .56

export function isGaeunsaShopFrontage(name:string) {
  return name===gaeunsaDaeheungAddress || name===gaeunsaIseAddress ||
    name===gaeunsaShabuAddress || name===gaeunsaCafeJAddress || isGaeunsaAdanaFrontage(name) || isGaeunsaDongwooCorner(name) || isGaeunsaBakeryLane(name)
}

const rose = new Color('#9b7f7a')
const grout = new Color('#73605d')
const sisal = new Color('#9b6e51')
const oxide = new Color('#7a654d')
const granite = new Color('#6b6661')
const teal = new Color('#557e7d')
const deepTeal = new Color('#32575c')
const gold = new Color('#ba9964')
const white = new Color('#d4d1c9')
const glassBlue = new Color('#4a6871')
const blueCanopy = new Color('#415576')
const gray = new Color('#3d4443')
const black = new Color('#292d2c')
const tile = new Color('#a49d93')
const lumber = new Color('#967d61')
const mustard = new Color('#d9b64f')
const frame = new Color('#b9b9b1')
const darkGreen = new Color('#456056')

function windowBand(wall:Wall,l:number,r:number,bottom:number,top:number,tint:Color,bays=1,depth=.046,sash=frame) {
  if(r-l<=.15 || top-bottom<=.14) return
  wall.panel(l,r,bottom-.04,top+.04,sash,depth)
  wall.surface(l+.036,r-.036,bottom,top,tint,depth+.012,17)
  for(let i=1;i<bays;i++) {
    const u=l+(r-l)*i/bays
    wall.panel(u-.018,u+.018,bottom,top,sash,depth+.028)
  }
  wall.surface(l-.025,r+.025,bottom-.042,bottom+.018,sash,depth+.038,6)
}

function panelJoints(wall:Wall,low:number,high:number) {
  wall.surface(0,wall.width,low,high,rose,0,6)
  for(let y=low+.67;y<high;y+=.67) wall.surface(0,wall.width,y,y+.014,grout,.008,6)
  for(let u=1.43;u<wall.width;u+=1.43) wall.surface(u-.010,u+.006,low,high,grout,.007,6)
}

function daeheungFacade(wall:Wall,glass:Wall|undefined,below:number,offset:number,shop?:ShopFront) {
  const {width:w,height:h,normal}=wall
  wall.surface(0,w,below,0,granite,0,20)
  panelJoints(wall,shop?5.64:2.84,h)
  if(!shop) {
    wall.surface(0,w,0,2.84,rose,0,6)
    for(const [i,y] of [3.53,6.69,9.42].entries()) {
      const count=Math.max(1,Math.floor(w/3.4))
      for(let k=0;k<count;k++){
        const u=w*(k+.52)/count
        windowBand(wall,u-.47,u+.47,y,Math.min(y+1.04,h-.24),i===0&&normal[2]<-.6?teal:glassBlue,2)
      }
    }
    if(normal[2]<-.70) windowBand(wall,.12,Math.min(w*.61,7.3),3.18,5.67,teal,5)
    return
  }
  const innerFrame=w*.713
  wall.panel(0,w*.052,3.14,5.67,rose,.043)
  wall.panel(w*.617,w*.627,3.14,5.67,rose,.043)
  wall.panel(w*.96,w,3.14,5.67,rose,.043)
  ;(glass??wall).surface(w*.052,w*.617,3.17,5.68,teal,.074,13)
  for(let i=0;i<=3;i++){
    const u=w*(.052+i*.565/3)
    wall.panel(u-.032,u+.032,3.17,5.69,gold,.115)
  }
  wall.panel(w*.627,w*.96,3.23,5.60,white,.078)
  wall.signFace(anamSign('gaeunsaBaekMenu',offset),w*.323,2.34,w*.795,4.43,.111)
  wall.panel(.22,w*.595,5.70,6.36,white,.15)
  wall.signFace(anamSign('gaeunsaBaek',offset),w*.52,.61,w*.31,6.03,.183)
  for(const y of [6.89,9.65]) {
    windowBand(wall,w*.125,w*.468,y,y+1.23,glassBlue,2)
  }
  wall.panel(w*.64,w*.96,5.76,h-.11,rose,.061)
  for(let y=5.94;y<h-.14;y+=.175) wall.surface(w*.65,w*.697,y,y+.023,grout,.076,6)
  windowBand(wall,w*.72,w*.934,5.99,h-.22,deepTeal,2,.108,gray)
  for(const y of [7.85,9.65]) wall.surface(w*.72,w*.934,y-.027,y+.037,frame,.137,6)

  const stairLeft=w*.786,stairRight=w*.958
  drawAnamShopShell(wall,glass,shop,granite,white,tile,[stairLeft,stairRight])
  wall.panel(0,innerFrame,2.67,3.17,gray,.19)
  wall.signFace(anamSign('gaeunsaEdiya',offset),innerFrame*.92,.43,innerFrame*.51,2.96,.216)
  wall.ramp(.09,innerFrame-.03,.08,.71,2.71,2.49,blueCanopy)
  wall.panel(.08,innerFrame-.03,2.42,2.53,blueCanopy,.71)
  wall.panel(w*.75,w,2.53,3.16,granite,.165)
  wall.signFace(anamSign('gaeunsaDaeheung',offset),w*.199,.39,w*.875,2.88,.195)
  wall.panel(innerFrame,w*.75,2.54,3.17,granite,.12)
  wall.panel(stairLeft-.044,stairLeft+.020,.31,2.55,gold,.148)
  wall.panel(stairRight-.032,stairRight+.049,.31,2.55,gold,.15)
  wall.panel(stairLeft,stairRight,2.47,2.55,gold,.15)
  wall.deck(stairLeft,stairRight,.31,0,.41,granite,20)
  for(const bay of shop.plan.obstacles) {
    const a=bay.left*w,b=bay.right*w
    wall.surface(a,b,.31,1.01,lumber,-bay.near,7)
    wall.deck(a,b,1.02,-bay.far,-bay.near,white,20)
    if(bay.near<3) {
      wall.round(a+.17,-bay.near-.26,.31,.70,.12,.14,black)
      wall.round(b-.12,-bay.far+.27,.31,.70,.12,.14,black)
    }
  }
}

function iseFacade(wall:Wall,glass:Wall|undefined,below:number,offset:number,shop?:ShopFront) {
  const {width:w,height:h}=wall
  wall.surface(0,w,below,0,granite,0,20)
  wall.surface(0,w,3.12,h,sisal,0,7)
  for(const [i,y] of [3.66,6.13,8.72,11.06].entries()) {
    const top=Math.min(h-.30,y+(i===3?1.36:1.09))
    windowBand(wall,w*.11,w*.395,y,top,glassBlue,2)
    if(!shop) windowBand(wall,w*.57,w*.85,y,top,teal,2)
  }
  if(!shop) {
    wall.surface(0,w,0,3.124,oxide,0,7)
    return
  }
  const towerA=w*.456,towerB=w*.648
  for(let i=0;i<6;i++) {
    const a=towerA+(towerB-towerA)*i/6,b=towerA+(towerB-towerA)*(i+1)/6
    const bulge=.085+Math.sin((i+.5)*Math.PI/6)*.245
    wall.surface(a,b,3.15,h-.22,teal,bulge,17,.60+i*.05)
    for(const y of [3.52,6.16,8.78,11.42]) wall.surface(a,b,y-.028,y+.044,frame,bulge+.026,6)
    if(i===0 || i===5) wall.surface(a,b,3.15,h-.19,frame,bulge+.021,6)
  }
  windowBand(wall,w*.865,w*.965,3.23,h-.23,deepTeal,1,.09,frame)
  const roofLeft=w*.53,roofRight=w*.973
  wall.panel(roofLeft,roofRight,h-.10,h+.075,white,.081)
  wall.surface(roofLeft,roofRight,h+.073,h+.48,glassBlue,.040,17)
  for(const u of [roofLeft,(roofLeft+roofRight)*.5,roofRight]) wall.panel(u-.022,u+.022,h,h+.51,frame,.063)
  wall.segment([roofLeft,-2.52],[roofLeft,.04]).surface(0,2.56,h,h+.49,glassBlue,0,17)
  wall.segment([roofRight,.04],[roofRight,-2.52]).surface(0,2.56,h,h+.49,glassBlue,0,17)
  wall.deck(roofLeft-.07,roofRight+.045,h+.55,-2.59,.11,white,20)
  wall.panel(w*.214,w*.316,6.25,6.78,white,.225)
  wall.surface(w*.239,w*.283,6.35,6.68,granite,.237,6)
  drawAnamShopShell(wall,glass,shop,gray,white,tile)
  wall.panel(0,w,2.73,3.36,gray,.191)
  wall.ramp(.025,w-.026,.09,.52,3.37,3.20,darkGreen)
  wall.panel(0,w,3.16,3.24,darkGreen,.537)
  for(let u=.105;u<w;u+=.31) wall.surface(u,u+.020,2.78,3.12,black,.207,6)
  wall.signFace(anamSign('gaeunsaIseWindow',offset),w*.24,.27,w*.273,1.36,.084)
  const panel=w*.714
  wall.panel(panel,w-.12,.207,2.683,tile,.192)
  wall.face([[panel+.07,.28],[w-.18,.28],[w*.884,2.12],[w*.884,2.12]],.219,mustard)
  wall.surface(w*.868,w*.899,2.10,2.26,white,.229,6)
  for(const bay of shop.plan.obstacles) {
    const a=bay.left*w,b=bay.right*w
    wall.surface(a,b,.28,1.01,lumber,-bay.near,7)
    wall.deck(a,b,1.023,-bay.far,-bay.near,lumber,20)
    if(bay.near<4.52) {
      wall.round(a+.19,-bay.near-.21,.29,.71,.13,.16,black)
      wall.round(a+.19,-bay.far+.20,.29,.71,.13,.16,black)
    }
  }
}

const shabuStone = new Color('#5e6263')
const slateSeam = new Color('#44494b')
const shabuSign = new Color('#cdbb91')
const cafeBrown = new Color('#7d6d61')
const cafeRose = new Color('#a26f70')
const greenPost = new Color('#4d8471')
const paleStone = new Color('#a69a8e')

function shabuWall(wall:Wall,glazing:Wall|undefined,below:number,offset:number,shop?:ShopFront) {
  const {width:w,height:h,normal}=wall
  // North alley wall runs from the back towards the street.
  const side=normal[2]<-.9 && w>15
  if(side){
    for(const [a,b] of [[0,w-3.96],[w-2.23,w]])wall.surface(a,b,-1.31,1.29,shabuStone,0,20)
  }else wall.surface(0,w,below,0,granite,0,20)
  wall.surface(0,w,3.7,h,shabuStone,0,20)
  if(!shop) {
    wall.surface(0,w,side?1.29:0,3.72,shabuStone,0,20)
    for(const y of [4.25,6.63,9.27]) {
      windowBand(wall,w*.15,w*.45,y,y+.88,glassBlue,2,.05,black)
    }

    return
  }
  for(let y=4.09;y<h-.05;y+=.66) wall.surface(0,w,y,y+.017,slateSeam,.009,6)
  for(let u=.72;u<w-.20;u+=.96) wall.surface(u,u+.014,3.90,8.86,slateSeam,.012,6)
  wall.panel(0,w,8.85,h,shabuStone,.061)
  for(let u=.085;u<w;u+=.169) wall.panel(u,u+.021,8.86,h,slateSeam,.081)
  for (const y of [4.68,7.07]) {
    windowBand(wall,w*.16,w*.35,y,y+.91,glassBlue,2,.045,black)
    windowBand(wall,w*.59,w*.815,y-.08,y+.82,deepTeal,2,.058,black)
  }
  drawAnamShopShell(wall,glazing,shop,black,white,tile)
  wall.panel(0,w,3.49,4.12,shabuSign,.396)

  wall.panel(0,w,3.36,3.5,black,.356)
  const bay=w*.057
  wall.surface(bay,w*.672,.06,.98,deepTeal,.066,17)
  for(const u of [bay,w*.237,w*.43,w*.661]) wall.panel(u-.018,u+.018,.034,1.02,black,.088)
  wall.panel(bay,w*.67,.83,1.22,black,.142)
  wall.signFace(anamSign('gaeunsaManbok',offset),w*.48,.32,w*.346,1.023,.156)
  const p=shop.plan
  if (p.landing && 'steps' in p.landing) {
    const low=p.floor-p.landing.riser*p.landing.steps
    const distance=p.landing.depth+p.landing.tread*p.landing.steps
    for(const u of [w*p.doorLeft-.097,w*p.doorRight+.097]) {
      wall.stairRail(u,p.landing.depth,distance,p.floor+.92,low+.92,black)
      wall.stairRail(u,p.landing.depth,distance,p.floor+.25,low+.25,black)
      for(const t of [.0,.49,1]) {
        const y=p.floor-(p.floor-low)*t
        wall.round(u,p.landing.depth+(distance-p.landing.depth)*t,y,y+.94,.024,.022,black)
      }
    }
  }
  for(const item of p.obstacles) {
    const a=item.left*w,b=item.right*w
    wall.surface(a,b,p.floor,p.floor+.71,lumber,-item.near,7)
    wall.deck(a,b,p.floor+.72,-item.far,-item.near,lumber,20)
    for(const [i,u] of [a+.21,b-.20].entries()) {
      wall.round(u,-item.near-.30-i*.53,p.floor+.721,p.floor+.819,.11,.14,black)
      wall.round(u-.14,-item.near-.47-i*.53,p.floor,p.floor+.45,.10,.13,gray)
    }
  }
}

function cafeJWall(wall:Wall,glazing:Wall|undefined,below:number,offset:number,shop?:ShopFront) {
  const {width:w,height:h,normal}=wall
  wall.surface(0,w,below,0,granite,0,20)
  wall.surface(0,w,2.61,h,cafeBrown,0,20)
  for(let y=3.18;y<h-.08;y+=.56) wall.surface(0,w,y,y+.016,oxide,.007,6)
  if(!shop) {
    wall.surface(0,w,0,2.61,paleStone,0,20)
    if(w>2.1) {
      const count=Math.max(1,Math.floor(w/3.1))
      for(const y of [3.56,6.0,8.38,10.78]) for(let i=0;i<count;i++) {
        const u=w*(i+.48)/count
        windowBand(wall,u-.43,u+.43,y,Math.min(y+.78,h-.23),deepTeal,2)
      }
    }
    return
  }

  drawAnamShopShell(wall,glazing,shop,greenPost,white,tile)
  wall.panel(0,w*.67,2.53,3.15,cafeBrown,.15)
  wall.signFace(anamSign('gaeunsaCafeJ',offset),w*.33,.28,w*.49,2.74,.181)
  for(const y of [3.47,6.04,8.56,11.11]) windowBand(wall,w*.568,w*.768,y,Math.min(h-.23,y+1.52),deepTeal,1,.052,gray)
  wall.panel(w*.774,w+.12,0,h,paleStone,.17)
  for(let y=.61;y<h;y+=.61) wall.surface(w*.774,w+.105,y,y+.013,oxide,.182,6)

  const p=shop.plan
  for(const item of p.obstacles) {
    const a=item.left*w,b=item.right*w
    wall.surface(a,b,p.floor,p.floor+.74,lumber,-item.near,7)
    wall.deck(a,b,p.floor+.75,-item.far,-item.near,lumber,20)
    if(item.near<3) {
      wall.round(a+.21,-item.near-.20,p.floor,p.floor+.46,.14,.16,darkGreen)
      wall.round(b-.13,-item.far+.22,p.floor,p.floor+.46,.13,.15,gray)
    }
  }
  wall.deck(.02,w+.03,.17,0,2.69,gray,20)
  wall.deck(.02,w*.793,2.65,0,2.69,gray,6,[0,-1,0])
  for(const [u,d] of cafeJPosts) {
    const post=wall.segment([w*u-.093,d],[w*u+.093,d])
    post.panel(0,post.width,.15,2.72,greenPost,.165)
  }
  wall.panel(.05,w*.367,.17,.22,gray,2.64)
  for(const y of [.35,.89]) wall.surface(.13,w*.365,y,y+.037,black,2.55,6)
  for(const u of [.13,w*.195,w*.365]) wall.round(u,2.55,.2,.93,.021,.021,black)
}

// Sloping panel on the exposed side of the recessed J Livingtel forecourt.
export function gaeunsaCafeJOverhang(batch:GeometryBatch,base:number) {
  const lowerX=-547.74,upperX=-542.46,lowerY=2.66,upperY=13.85
  const north=186.42,south=190.30
  const at=(u:number,v:number):Vertex=>[lowerX+(upperX-lowerX)*v,base+lowerY+(upperY-lowerY)*v,north+(south-north)*u]
  const slope=Math.hypot(upperX-lowerX,upperY-lowerY)
  const normal:Normal=[-(upperY-lowerY)/slope,(upperX-lowerX)/slope,0]
  const panel=(u:number,v:number,w:number,h:number,tint:Color,lift=0)=>{
    const p=(a:number,b:number):Vertex=>{const t=at(a,b);return [t[0]+normal[0]*lift,t[1]+normal[1]*lift,t[2]]}
    batch.quad(p(u,v),p(w,v),p(w,h),p(u,h),tint,normal,20)
  }
  panel(0,0,1,1,cafeRose)
  for(let v=.065;v<.995;v+=.052) panel(0,v,1,v+.002,cafeBrown,.007)
  for(const u of [.23,.47,.72]) panel(u,.005,u+.002,1,cafeBrown,.007)
  for(const [u,v] of [[.37,.18],[.45,.32],[.43,.48],[.54,.66],[.45,.85]]) panel(u,v,u+.064,v+.046,black,.014)
  const west=at(1,0),east=at(1,1)
  const lower:Vertex=[upperX,base+lowerY,south]
  batch.quad(west,east,lower,lower,cafeBrown,[0,0,1],20)
  const nWest=at(0,0),nEast=at(0,1)
  const nLower:Vertex=[upperX,base+lowerY,north]
  batch.quad(nWest,nLower,nEast,nEast,cafeBrown,[0,0,-1],20)
  batch.quad(nWest,west,lower,nLower,gray,[0,-1,0],20)
}

export function gaeunsaShopFacade(batch:GeometryBatch,glazing:GeometryBatch|undefined,name:string,start:Vertex,end:Vertex,normal:Normal,height:number,below:number,offset:number,shop?:ShopFront) {
  const wall=new Wall(batch,start,end,normal,height)
  const glass=glazing ? new Wall(glazing,start,end,normal,height) : undefined
  const front=shop && Math.hypot(shop.x-start[0],shop.z-start[2])<.06 ? shop : undefined
  if(name===gaeunsaDaeheungAddress) daeheungFacade(wall,glass,below,offset,front)
  else if(name===gaeunsaIseAddress) iseFacade(wall,glass,below,offset,front)
  else if(name===gaeunsaShabuAddress) shabuWall(wall,glass,below,offset,front)
  else if(name===gaeunsaCafeJAddress) cafeJWall(wall,glass,below,offset,front)
  else if(isGaeunsaBakeryLane(name)) gaeunsaBakeryLaneFacade(name,wall,glass,below,offset,front)
  else if(isGaeunsaDongwooCorner(name)) gaeunsaDongwooCorner(name,wall,glass,below,offset,front)
  else gaeunsaAdanaFrontage(name,wall,glass,below,offset,front)
}

// The surveyed block includes the asphalt resurfacing and the earlier paver sections.
export function isGaeunsaShopStreet(s:RoadSegment) {
  return s.road[5]==='개운사길' && s.road[3]===0 && Math.abs(s.dz)>Math.abs(s.dx)*3 &&
    Math.min(s.az,s.bz)>=174.6 && Math.max(s.az,s.bz)<=251.8 && s.ax>-563 && s.ax<-548
}

type GroundPoint=[number,number]
type GroundSurface=(outline:GroundPoint[],lift:number,tint:Color,kind:number)=>void
type Box=(x:number,y:number,z:number,w:number,h:number,d:number,tint:Color)=>void
const brownPavers=new Color('#aa7c71')
const grayPavers=new Color('#989c92')
const yellow=new Color('#d1b04c')

export function gaeunsaShopStreet(geo:Geography,surface:GroundSurface,box:Box) {
  gaeunsaDongwooStreet(geo,surface,box)
  for(const [z0,z1] of [[175.1,182.8],[183.9,196.8],[199.4,207.45],[208.2,219.3],[221.8,232.4]]) {
    const curb=(z:number)=>-553.6+(z-208.2)*.054
    const bench=z0>207
    surface([[curb(z0),z0],[-547.62,z0],[-547.45,z1],[curb(z1),z1]],.130,grayPavers,25)
    surface([[curb(z0)+.14,z0+.25],[curb(z0)+.49,z0+.25],[curb(z1)+.49,z1-.14],[curb(z1)+.14,z1-.14]],.145,yellow,9)
    for(const z of [z0+.62,z1-.65]) {
      const x=curb(z)+.52,y=geo.meshHeight(x,z)+.14
      box(x,y,z,.13,.66,.13,gray)
      box(x,y+.62,z,.145,.055,.145,yellow)
    }
    if(!bench) continue
    const z=z0+3.34,x=curb(z)+1.01,y=geo.meshHeight(x,z)+.12
    for(const post of [-.69,.69]) box(x,y,z+post,.37,.39,.075,black)
    for(const u of [-.19,-.065,.065,.19]) box(x+u,y+.39,z,.115,.066,1.67,lumber)
  }
  surface([[-560.12,207.1],[-557.99,207.12],[-557.42,217.78],[-560.01,217.66]],.128,grayPavers,25)
  for(let i=0;i<14;i++){
    const x=-560.94-.162*i,z=203.86-2.996*i
    surface([[x,z],[x-.162,z-2.996],[x+1.988,z-3.112],[x+2.15,z-.116]],.13,grayPavers,25)
  }
  const outer:GroundPoint[]=[[-556.16,211.68],[-555.22,213.58],[-555.97,215.52],[-556.91,213.64]]
  const inner:GroundPoint[]=[[-556.14,212.11],[-555.46,213.58],[-555.99,215.09],[-556.67,213.64]]
  for(let i=0;i<outer.length;i++){
    const next=(i+1)%outer.length
    surface([outer[i],outer[next],inner[next],inner[i]],.151,white,5)
  }
  const hump=(u:number,z:number):GroundPoint=>[-557.28+(z-185)*.054+u,z]
  surface([hump(-2.56,185.71),hump(2.57,185.71),hump(2.57,187.22),hump(-2.56,187.22)],.182,yellow,5)
  for(let u=-2.40;u<2.2;u+=.86) {
    surface([hump(u,187.14),hump(u+.29,187.14),hump(u+.78,185.77),hump(u+.49,185.77)],.189,white,5)
  }
  surface([[-554.15,196.80],[-547.57,196.76],[-547.59,199.40],[-554.07,199.43]],.129,brownPavers,25)
  surface([[-552.81,219.38],[-547.42,219.05],[-547.40,221.69],[-552.68,221.73]],.129,brownPavers,25)
}
