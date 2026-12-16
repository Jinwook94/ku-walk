import { Color } from 'three'
import { drawAnamShopShell } from './anam-shop-shell'
import { anamSign } from './anam-signs'
import type { Geography, RoadSegment } from './geo'
import type { Wall } from './gwanak-facades'
import type { ShopFront } from './naks-shop-layout'

const limestone=new Color('#b6afa0')
const panelSeam=new Color('#716c61')
const cream=new Color('#d4cbb6')
const darkFrame=new Color('#464844')
const cyanFrame=new Color('#336a72')
const bottleGlass=new Color('#507c72')
const warmGlass=new Color('#658088')
const wineBrick=new Color('#775445')
const diningWood=new Color('#866146')
const brass=new Color('#b3996e')
const greenAwning=new Color('#324b42')
const grayTile=new Color('#96958b')
const pearl=new Color('#f2dfb6')

function limestonePanels(wall:Wall,from:number,to:number,tint:Color,offset=0) {
  wall.surface(0,wall.width,from,to,tint,offset,6)
  for(let y=from+.45;y<to-.04;y+=.46) wall.surface(0,wall.width,y,y+.011,panelSeam,offset+.004,6)
  for(let x=.78;x<wall.width-.02;x+=.91) wall.surface(x,x+.009,from,to,panelSeam,offset+.004,6)
}

function windowBand(wall:Wall,from:number,to:number,bottom:number,top:number,bays:number,tint:Color) {
  if(to-from<.20 || top-bottom<.15)return
  wall.panel(from,to,bottom,top,darkFrame,.075)
  wall.surface(from+.037,to-.039,bottom+.058,top-.041,tint,.088,17)
  for(let i=1;i<bays;i++){
    const u=from+(to-from)*i/bays
    wall.panel(u-.031,u+.031,bottom,top,darkFrame,.106)
  }
  wall.panel(from-.018,to+.018,bottom-.05,bottom+.013,grayTile,.137)
}

function binaFrontage(wall:Wall,offset:number,onCrossStreet:boolean) {
  const {width:w,height:h}=wall
  const left=onCrossStreet?w*.055:w*.08,right=onCrossStreet?w*.846:w*.875
  windowBand(wall,left,right,3.79,5.83,onCrossStreet?4:5,warmGlass)
  for(let i=0;i<10;i++){
    const start=left+(right-left)*i*.10
    wall.surface(start,start+(right-left)*.098,5.23,5.80,cream,.107,6,.76+i%3*.05)
  }
  for(const [u,v] of [[.20,.35],[.43,.31],[.67,.40],[.84,.32]]){
    const x=left+(right-left)*u
    wall.round(x,-.17,5.38+v*.25,5.54+v*.25,.085,.083,pearl)
  }
  wall.panel(left-.025,right+.016,3.77,4.59,cream,.147)
  wall.signFace(anamSign('jjokkiBina',offset),right-left,.79,(right+left)*.5,4.18,.171)
  wall.panel(left-.029,right+.019,5.95,7.02,cream,.154)
  wall.signFace(anamSign('jjokkiBina',offset),right-left,1.03,(right+left)*.5,6.48,.178)
  windowBand(wall,left,right,7.04,8.07,onCrossStreet?5:4,warmGlass)
  limestonePanels(wall,8.14,10.05,limestone,.005)
  for(const [from,to] of [[.16,.26],[.37,.54],[.64,.78]]){
    windowBand(wall,w*from,w*to,10.17,11.54,2,warmGlass)
  }
  wall.panel(.02,w-.022,h-.29,h-.17,grayTile,.128)
}

function table(wall:Wall,left:number,right:number,depth:number,floor:number) {
  const y=floor+.744
  wall.deck(left,right,y,-depth-.48,-depth+.44,diningWood,20)
  for(const u of [left+.14,right-.14]){
    for(const dz of [-.34,.31]) wall.round(u,-depth+dz,floor,y,.043,.049,darkFrame)
    for(const dz of [-.65,.61]) {
      wall.round(u,-depth+dz,floor,floor+.45,.144,.142,diningWood)
      wall.surface(u-.11,u+.11,floor+.44,floor+.87,diningWood,-depth+dz*1.17,6)
    }
  }
  wall.round((left+right)*.5,-depth-.18,y,y+.06,.112,.109,cream)
  wall.round((left+right)*.5+.18,-depth+.05,y,y+.148,.031,.033,bottleGlass)
}

export function jjokkiCornerFacade(wall:Wall,glass:Wall|undefined,below:number,offset:number,shop?:ShopFront) {
  const {width:w,height:h,normal}=wall
  const westSide=normal[0]<-.79 && w>3.7
  wall.surface(0,w,below,0,grayTile,0,20)
  limestonePanels(wall,2.55,h,limestone)
  if(shop || westSide) binaFrontage(wall,offset,Boolean(shop))
  if(!shop){
    wall.surface(0,w,0,.90,wineBrick,0,23)
    wall.surface(0,w,.89,2.60,cream,0,6)
    wall.panel(0,w,.85,.955,cyanFrame,.119)
    if(westSide) {
      windowBand(wall,w*.11,w*.81,1.08,2.36,4,bottleGlass)
      wall.deck(.04,w-.06,3.72,.02,.34,greenAwning,20)
    } else if(w>2.8) {
      for(const y of [3.72,6.75,9.55]) windowBand(wall,w*.20,w*.57,y,y+1.20,2,warmGlass)
    }
    return
  }

  drawAnamShopShell(wall,glass,shop,cyanFrame,cream,grayTile)
  const {plan}=shop
  const left=w*plan.left,right=w*plan.right,doorA=w*plan.doorLeft,doorB=w*plan.doorRight
  for(const [a,b] of [[0,doorA],[doorB,w]]){
    wall.surface(a,b,0,.889,wineBrick,.133,23)
    wall.panel(a,b,.871,.956,cyanFrame,.151)
  }
  for(const [a,b] of [[left,doorA],[doorB,right]]) {
    const near=a+.12,far=b-.09
    wall.panel(near-.078,near,.94,2.52,cream,.093)
    wall.panel(far,far+.066,.94,2.52,cream,.093)
    for(const y of [1.32,1.91]) wall.surface(near,far,y,y+.02,cyanFrame,.103,6)
  }
  for(const u of [w*.096,doorA-.155,doorB+.17,w*.888]){
    wall.panel(u-.036,u+.036,2.18,2.42,darkFrame,.172)
    wall.round(u,.245,2.145,2.315,.061,.066,darkFrame)
    wall.round(u,.247,2.16,2.29,.038,.040,pearl,pearl,14)
  }
  wall.signFace(anamSign('jjokkiTerra',offset),w*.266,.92,w*.238,1.50,.163)
  for(const u of [w*.637,w*.808,w*.902]){
    wall.signFace(anamSign('jjokkiMenu',offset),.43,.67,u,1.40,.163)
  }
  wall.panel(0,w,2.52,2.68,cream,.201)
  limestonePanels(wall,2.65,3.72,limestone,.165)
  wall.signFace(anamSign('jjokkiPub',offset),w*.519,.84,w*.652,3.15,.214)
  wall.ramp(.038,w-.045,.12,.68,3.76,3.57,greenAwning)
  wall.panel(.038,w-.045,3.48,3.60,greenAwning,.681)
  const sideSign=wall.segment([.19,.12],[.19,.84])
  sideSign.panel(0,sideSign.width,4.55,5.28,darkFrame,.067)
  sideSign.signFace(anamSign('jjokkiBinaBlade',offset),.65,.65,sideSign.width*.5,4.905,.087)
  sideSign.signFace(anamSign('jjokkiBinaBlade',offset),.65,.65,sideSign.width*.5,4.905,-.018,false,true)

  for(const bay of plan.obstacles){
    const a=w*bay.left,b=w*bay.right
    if(bay.near>5){
      wall.surface(a,b,plan.floor,1.39,diningWood,-bay.near,7)
      wall.deck(a,b,1.41,-bay.far,-bay.near,brass,20)
    }else table(wall,a,b,(bay.near+bay.far)*.50,plan.floor)
  }
  for(const u of [w*.20,w*.51,w*.80]){
    wall.round(u,-2.50,2.03,2.21,.12,.16,brass)
    wall.round(u,-2.50,2.072,2.10,.083,.083,pearl,pearl,14)
  }
}

type Ground=[number,number]
type Surface=(points:Ground[],lift:number,tint:Color,kind:number)=>void
type Box=(x:number,y:number,z:number,w:number,h:number,d:number,tint:Color)=>void

// Between the Chamsari-gil crossing and the mouth of Yeopsari-gil.
export function isJjokkiConnector(segment:RoadSegment) {
  return segment.road[5]==='고려대로24길' && segment.road[3]===0 && segment.road[4]===0 &&
    Math.min(segment.az,segment.bz)>=405.2 && Math.max(segment.az,segment.bz)<=407.5 &&
    Math.min(segment.ax,segment.bx)>=-540.3 && Math.max(segment.ax,segment.bx)<=-497.3
}

export function jjokkiCornerGround(geo:Geography,surface:Surface,box:Box) {
  const terra=new Color('#876461')
  const concrete=new Color('#a3a097')
  surface([[-524.18,410.73],[-512.57,410.40],[-512.49,412.34],[-521.48,412.33],[-522.16,412.92],[-524.37,413.46]],.146,terra,24)
  surface([[-524.38,413.42],[-522.17,412.88],[-522.23,416.61],[-521.94,420.29],[-523.47,420.34]],.147,terra,24)
  surface([[-525.00,411.08],[-524.18,410.70],[-512.57,410.40],[-512.60,410.01],[-524.24,410.23]],.143,concrete,8)
  for(const [x,z] of [[-513.18,411.42],[-512.86,411.38]]){
    const y=geo.meshHeight(x,z)+.145
    box(x,y,z,.21,.058,.37,grayTile)
    box(x,y+.04,z,.037,.95,.038,darkFrame)
  }
}
