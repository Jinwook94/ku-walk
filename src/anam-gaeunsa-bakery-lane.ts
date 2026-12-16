import { Color } from 'three'
import { dearBreadAddress, seoulNoodlesAddress } from './anam-shop-layout'
import { drawAnamShopShell } from './anam-shop-shell'
import { anamSign } from './anam-signs'
import type { Geography } from './geo'
import type { Wall } from './gwanak-facades'
import type { ShopFront } from './naks-shop-layout'

const shutter=new Color('#252827')
const darkWood=new Color('#43382f')
const seam=new Color('#544840')
const blueSteel=new Color('#305d7e')
const redBrick=new Color('#9d6249')
const ochreBrick=new Color('#aa795a')
const grayStone=new Color('#9e9a90')
const darkStone=new Color('#656766')
const chestnut=new Color('#80583d')
const timber=new Color('#b99568')
const lightWood=new Color('#c6a278')
const cream=new Color('#d7cbb4')
const glassTint=new Color('#526c73')
const dustyRose=new Color('#805247')
const fadedRose=new Color('#ad7c68')
const filament=new Color('#f0d699')

export function isGaeunsaBakeryLane(name:string) {
  return name===dearBreadAddress || name===seoulNoodlesAddress
}

function windowBand(wall:Wall,l:number,r:number,low:number,high:number,bays=2) {
  if(r-l<.15 || high-low<.15)return
  wall.panel(l,r,low,high,shutter,.061)
  wall.surface(l+.043,r-.044,low+.047,high-.052,glassTint,.076,17)
  for(let k=1;k<bays;k++){
    const u=l+(r-l)*k/bays
    wall.panel(u-.019,u+.019,low,high,shutter,.086)
  }
  wall.panel(l-.065,r+.065,low-.054,low+.035,grayStone,.122)
}

function breadFacade(wall:Wall,glass:Wall|undefined,below:number,offset:number,shop?:ShopFront) {
  const {width:w,height:h}=wall
  wall.surface(0,w,below,0,darkStone,0,20)
  wall.surface(0,w,3.35,h,darkWood,0,7)
  for(let u=.10;u<w;u+=.15) wall.surface(u,u+.018,3.36,h-.29,seam,.028,6)
  wall.panel(0,w,h-.21,h+.046,blueSteel,.215)
  if(!shop){
    wall.surface(0,w,0,3.35,wall.normal[0]<0?darkWood:redBrick,0,wall.normal[0]<0?7:23)
    if(wall.normal[2]>.7) windowBand(wall,w*.17,w*.55,1.19,2.39,3)
    if(wall.normal[2]<-.7) windowBand(wall,w*.07,w*.39,1.12,2.28,2)
    return
  }
  wall.deck(-.08,w+.08,h+.059,-8.39,.17,blueSteel,20)
  for(let u=.02;u<w;u+=.24) wall.deck(u,u+.028,h+.075,-8.39,.17,shutter,20)
  drawAnamShopShell(wall,glass,shop,shutter,cream,grayStone)
  wall.surface(0,w*.417,0,3.16,redBrick,.107,23)
  wall.panel(w*.402,w*.641,0,3.23,shutter,.118)
  for(let u=w*.41;u<w*.644;u+=.16) wall.surface(u,u+.024,.14,3.1,darkWood,.129,6)
  wall.surface(w*.044,w*.177,.15,2.26,shutter,.125,6)
  windowBand(wall,w*.21,w*.365,1.22,2.35,2)
  wall.panel(0,w*.412,2.76,3.03,darkWood,.184)
  wall.panel(w*.586,w,2.62,3.43,shutter,.144)
  wall.signFace(anamSign('dearBread',offset),w*.351,.455,w*.789,3.073,.177)
  wall.ramp(w*.644,w-.094,.08,.56,2.71,2.53,dustyRose)
  wall.panel(w*.644,w-.094,2.49,2.56,fadedRose,.566)
  wall.signFace(anamSign('dearBreadHours',offset),w*.113,.28,w*.915,1.46,.094)
  wall.deck(w*.656,w*.968,.23,0,.38,darkStone,20)

  for(const bay of shop.plan.obstacles) {
    const a=w*bay.left,b=w*bay.right
    if(bay.near>=4){
      wall.surface(a,b,.23,1.24,cream,-bay.near,6)
      wall.deck(a,b,1.255,-bay.far,-bay.near,lightWood,20)
      wall.surface(a+.18,a+.56,1.27,1.58,shutter,-bay.near-.30,6)
      continue
    }
    for(const x of [a+.026,b-.039]) {
      for(const d of [bay.near,bay.far-.08]) wall.round(x,-d,.23,1.87,.021,.022,shutter)
    }
    for(const y of [.55,.94,1.31,1.70]) {
      wall.deck(a,b,y,-bay.far,-bay.near,lightWood,20)
      wall.surface(a,b,y-.077,y,lightWood,-bay.near,7)
      for(let d=bay.near+.22;d<bay.far-.093;d+=.33) {
        wall.round((a+b)*.5,-d,y,y+.088,.124,.096,timber)
      }
    }
  }
  wall.surface(w*.69,w*.80,1.23,2.31,grayStone,-4.99,20)
  for(const y of [1.42,1.71,1.99]) {
    wall.panel(w*.701,w*.789,y,y+.17,shutter,-4.972)
    wall.panel(w*.701,w*.791,y+.175,y+.207,lightWood,-4.961)
  }
  for(const u of [w*.73,w*.86,w*.93]) wall.deck(u-.13,u+.13,2.618,-2.64,-2.40,filament,14,[0,-1,0])
}

function noodlesFacade(wall:Wall,glass:Wall|undefined,below:number,offset:number,shop?:ShopFront) {
  const {width:w,height:h,normal}=wall
  wall.surface(0,w,below,0,darkStone,0,20)
  wall.surface(0,w,3.39,h,ochreBrick,0,23,1.3)
  for(const y of [3.48,h-.28]) wall.panel(0,w,y,y+.21,cream,.110)
  if(!shop) {
    wall.surface(0,w,0,3.4,redBrick,0,23)
    for(const y of [4.13,6.91,9.67]){
      windowBand(wall,w*.09,w*.34,y,y+1.25,2)
      windowBand(wall,w*.57,w*.83,y+.12,y+1.27,2)
    }
    if(normal[0]<-.71) windowBand(wall,w*.13,w*.54,.58,2.52,2)
    return
  }
  for(const [index,y] of [4.08,6.79,9.56].entries()){
    windowBand(wall,w*.062,w*.238,y+.08,Math.min(y+1.27,h-.34),2)
    windowBand(wall,w*.481,w*.707,y,Math.min(y+1.34,h-.35),3)
    if(index!==0) continue
    wall.panel(w*.546,w*.613,y-.07,y+.30,grayStone,.38)
    for(let x=w*.550;x<w*.61;x+=.063) wall.panel(x,x+.017,y-.022,y+.25,shutter,.397)
    windowBand(wall,w*.318,w*.420,y+.53,y+1.0,1)
    wall.deck(w*.302,w*.446,y+1.06,.12,.56,darkStone,20)
    for(let u=w*.328;u<w*.429;u+=.39) wall.round(u,.41,y+1.06,y+1.21,.115,.102,shutter)
  }
  wall.panel(w*.877,w*.982,3.52,h-.26,grayStone,.085)
  for(const y of [4.01,6.75,9.44]){
    windowBand(wall,w*.901,w*.968,y,y+1.86,1)
  }

  drawAnamShopShell(wall,glass,shop,redBrick,cream,grayStone)
  wall.surface(0,w*.103,0,2.76,redBrick,.104,23)
  wall.surface(w*.773,w,0,2.76,redBrick,.104,23)
  windowBand(wall,w*.796,w*.97,.67,2.58,2)
  wall.signFace(anamSign('seoulNoodlesWindow',offset),w*.121,.53,w*.874,1.44,.151)
  wall.panel(0,w,2.68,3.05,grayStone,.17)
  wall.panel(w*.060,w*.783,2.99,4.03,cream,.155)
  wall.signFace(anamSign('seoulNoodles',offset),w*.713,1.012,w*.421,3.51,.185)
  wall.ramp(w*.091,w*.775,.13,.92,2.82,2.58,dustyRose)
  wall.panel(w*.091,w*.775,2.49,2.59,fadedRose,.925)
  for(let u=w*.104;u<w*.77;u+=.13) wall.panel(u,u+.016,2.490,2.585,dustyRose,.938)

  const blade=wall.segment([w*.064,.22],[w*.064,1.04])
  blade.panel(0,blade.width,4.47,6.57,darkStone,.091)
  blade.signFace(anamSign('seoulNoodlesBlade',offset),.756,2.04,blade.width*.50,5.52,.12)
  blade.signFace(anamSign('seoulNoodlesBlade',offset),.756,2.04,blade.width*.50,5.52,-.033,false,true)

  for(const bay of shop.plan.obstacles){
    const a=w*bay.left,b=w*bay.right
    if(bay.near>5){
      wall.surface(a,b,.50,1.51,chestnut,-bay.near,7)
      wall.deck(a,b,1.53,-bay.far,-bay.near,grayStone,20)
      continue
    }
    for(let d=bay.near+.39;d<bay.far;d+=1.33){
      const inner=(b-a)*.12
      wall.deck(a+inner,b-inner,1.06,-d-.38,-d+.38,timber,7)
      for(const u of [a+inner+.10,b-inner-.10]){
        for(const side of [-.27,.27]) wall.round(u,-d+side,.5,1.04,.036,.04,chestnut)
      }
      for(const near of [-.64,.45]) wall.deck(a+inner,b-inner,.55,-d+near,-d+near+.21,dustyRose,20)
    }
  }
  wall.surface(w*.421,w*.445,.50,2.77,ochreBrick,-3.95,23)
  wall.segment([w*.421,-4.31],[w*.421,-3.95]).surface(0,.36,.50,2.77,ochreBrick,0,23)
  for(const u of [w*.29,w*.49,w*.72]) wall.deck(u-.21,u+.21,2.765,-3.14,-2.68,filament,14,[0,-1,0])
}

export function gaeunsaBakeryLaneFacade(name:string,wall:Wall,glass:Wall|undefined,below:number,offset:number,shop?:ShopFront) {
  if(name===dearBreadAddress) breadFacade(wall,glass,below,offset,shop)
  else noodlesFacade(wall,glass,below,offset,shop)
}

type GroundPoint=[number,number]
type Surface=(outline:GroundPoint[],lift:number,tint:Color,kind:number)=>void
type Box=(x:number,y:number,z:number,w:number,h:number,d:number,tint:Color)=>void

export function gaeunsaBakeryLaneGround(geo:Geography,surface:Surface,box:Box) {
  const pavers=new Color('#aeaaa1')
  const asphalt=new Color('#5b5954')
  surface([[-598.61,255.14],[-592.08,255.53],[-580.08,255.81],[-578.18,261.44],
    [-592.05,262.49],[-600.04,262.18]],.181,asphalt,4)
  surface([[-598.92,254.78],[-598.18,256.18],[-599.21,261.10],[-600.78,258.63]],.183,asphalt,4)
  const redEdge=new Color('#ac504f')
  const yellowEdge=new Color('#d0a743')
  surface([[-598.35,252.17],[-596.1,253.43],[-580.1,252.97],[-580.13,255.71],[-594.94,256.32],[-598.29,255.22]],.142,pavers,25)
  surface([[-598.16,255.21],[-595.1,256.02],[-579.98,255.56],[-579.96,255.87],[-595.06,256.35],[-598.47,255.46]],.191,redEdge,5)
  surface([[-595.01,256.38],[-579.96,255.91],[-579.93,256.05],[-595.00,256.52]],.186,yellowEdge,5)
  surface([[-589.88,263.9],[-578,263.6],[-577.96,260.67],[-587.28,261.02],[-591.5,262.02]],.138,pavers,25)
  surface([[-592.06,261.68],[-587.35,260.78],[-578.09,260.42],[-578.07,260.60],[-587.29,261.02],[-591.50,262.02]],.182,redEdge,5)
  surface([[-601.43,258.47],[-599.94,258.22],[-598.25,272.27],[-599.98,272.44]],.132,pavers,8)

  for(const [x,z] of [[-595.82,255.53],[-591.83,261.65]]){
    const y=geo.meshHeight(x,z)+.15
    box(x,y,z,.35,.079,.36,dustyRose)
    box(x,y+.061,z,.115,.59,.115,fadedRose)
  }
}
