import { Color } from 'three'
import { gaeunsaAdanaAddress, gaeunsaThunderAddress } from './anam-shop-layout'
import { drawAnamShopShell } from './anam-shop-shell'
import { anamSign } from './anam-signs'
import type { Wall } from './gwanak-facades'
import type { ShopFront } from './naks-shop-layout'

const grayBrick=new Color('#8b918d')
const charcoal=new Color('#292d2d')
const deepGlass=new Color('#40545a')
const jadeGlass=new Color('#547981')
const stone=new Color('#a49e90')
const clapboard=new Color('#735943')
const orangeBrick=new Color('#ad8051')
const pale=new Color('#d4d1c2')
const red=new Color('#a92837')
const turquoise=new Color('#3e797a')
const wood=new Color('#8c7158')
const chair=new Color('#4b5344')
const bright=new Color('#dbb56c')

export function isGaeunsaAdanaFrontage(name:string) {
  return name===gaeunsaAdanaAddress || name===gaeunsaThunderAddress
}

function facadeWindow(wall:Wall,from:number,to:number,low:number,high:number,tint:Color,bays=1) {
  if(to-from<.15 || high-low<.14) return
  wall.panel(from,to,low,high,charcoal,.051)
  wall.surface(from+.042,to-.038,low+.047,high-.036,tint,.068,17)
  for(let i=1;i<bays;i++){
    const x=from+(to-from)*i/bays
    wall.panel(x-.018,x+.018,low,high,charcoal,.079)
  }
}

function adanaWall(wall:Wall,glazing:Wall|undefined,below:number,offset:number,shop?:ShopFront) {
  const {width:w,height:h}=wall
  wall.surface(0,w,below,0,stone,0,20)
  if(!shop) {
    const whiteWall=wall.normal[2]>.50
    wall.surface(0,w,0,h,whiteWall?pale:grayBrick,0,whiteWall?6:7)
    if(whiteWall) {
      for(let u=.43;u<w;u+=.47) wall.surface(u,u+.010,2.48,h,grayBrick,.009,6)
      for(const y of [3.96,6.88,9.91,12.82]) {
        facadeWindow(wall,w*.30,w*.51,y,Math.min(y+1.37,h-.19),deepGlass,2)
        facadeWindow(wall,w*.58,w*.71,y+.13,Math.min(y+1.22,h-.19),deepGlass)
      }
    } else {
      for(const y of [3.94,7.08,10.0,12.66]) facadeWindow(wall,w*.23,w*.41,y,Math.min(y+.99,h-.22),deepGlass,2)
    }
    return
  }
  wall.surface(0,w,5.84,h,grayBrick,0,7)

  const podium=w*.74
  wall.panel(0,.26,3.18,5.89,grayBrick,.08)
  wall.panel(podium-.94,podium+.12,3.18,5.89,grayBrick,.08)
  const glass=glazing??wall
  glass.surface(.26,podium-.94,3.23,5.89,deepGlass,.057,13)
  for(let i=0;i<=6;i++){
    const u=.26+(podium-1.2)*i/6
    wall.panel(u-.028,u+.028,3.24,5.89,charcoal,.096)
  }
  for(const y of [3.80,4.28,5.28]) wall.panel(.06,podium-.04,y,y+.06,charcoal,.092)
  wall.panel(.05,podium+.03,5.89,6.45,charcoal,.137)
  for(const [i,y] of [7.08,9.52,12.43].entries()){
    facadeWindow(wall,w*.095,w*.188,y,Math.min(h-.27,y+(i===2?.87:1.46)),deepGlass,1)
    facadeWindow(wall,w*.51,w*.687,y+.03,Math.min(h-.20,y+1.01),deepGlass,2)
  }
  facadeWindow(wall,w*.327,w*.436,6.70,12.19,jadeGlass,2)
  for(const y of [7.89,9.40,10.71]) wall.panel(w*.327,w*.436,y,y+.043,charcoal,.09)
  wall.surface(podium,w,3.03,6.13,charcoal,.068,6)
  for(let u=w*.76;u<w;u+=.22) wall.panel(u,u+.016,3.37,5.30,grayBrick,.082)

  drawAnamShopShell(wall,glazing,shop,charcoal,pale,stone,[podium+.08,w-.21])
  wall.panel(.016,podium,2.76,3.40,red,.160)
  wall.signFace(anamSign('gaeunsaAdana',offset),podium*.937,.58,podium*.5,3.095,.188)
  for(const u of [w*.032,podium-.15]) {
    wall.panel(u-.131,u+.130,.16,2.88,red,.129)
    for(const y of [.48,.99,1.50,2.01,2.46]) {
      wall.signFace(anamSign('gaeunsaAdanaMenu',offset),.235,.36,u,y,.157)
    }
  }
  wall.panel(podium,w,2.64,3.21,turquoise,.17)
  wall.signFace(anamSign('gaeunsaCream',offset),(w-podium)*.93,.515,(w+podium)*.50,2.925,.191)
  wall.panel(podium+.13,podium+.177,.26,2.56,stone,.145)
  wall.panel(w-.36,w-.313,.24,2.56,stone,.145)
  const p=shop.plan
  for(const bay of p.obstacles) {
    const a=w*bay.left,b=w*bay.right,counter=bay.near>4,top=p.floor+(counter?1.00:.74)
    wall.surface(a,b,p.floor,top,wood,-bay.near,7)
    wall.deck(a,b,top,-bay.far,-bay.near,wood,20)
    if(!counter) {
      for(const d of [bay.near+.33,bay.far-.30]) {
        wall.round(a+.20,-d,p.floor,p.floor+.45,.15,.19,chair)
        wall.round(b-.15,-d,p.floor,p.floor+.45,.15,.19,chair)
      }
    }
  }
  wall.surface(w*.08,w*.68,.36,1.22,turquoise,-5.98,6)
  for(const u of [w*.14,w*.23,w*.44,w*.64]) wall.round(u,-2.18,2.60,2.76,.098,.115,bright,bright,14)
  wall.panel(w*.476,w*.514,.23,1.29,charcoal,-.62)
  wall.surface(w*.478,w*.512,1.10,1.28,deepGlass,-.609,17)
}

function thunderWall(wall:Wall,glazing:Wall|undefined,below:number,offset:number,shop?:ShopFront) {
  const {width:w,height:h}=wall
  wall.surface(0,w,below,0,stone,0,20)
  wall.surface(0,w,2.94,h,orangeBrick,0,7)
  if(!shop) {
    wall.surface(0,w,0,2.94,stone,0,21)
    for(const y of [3.58,6.50,9.65]) facadeWindow(wall,w*.11,w*.72,y,Math.min(h-.27,y+1.05),jadeGlass,Math.max(1,Math.round(w/3.4)))
    return
  }
  for(const [i,y] of [3.55,6.59,9.59].entries()) {
    facadeWindow(wall,w*(i===0?.11:.265),w*.56,y,Math.min(h-.22,y+1.42),deepGlass,2)
  }
  facadeWindow(wall,w*.618,w*.92,3.35,h-.22,jadeGlass)
  for(const y of [4.05,6.50,9.63]) wall.panel(w*.62,w*.914,y,y+.108,charcoal,.086)
  for(let y=4.66;y<5.37;y+=.089) wall.surface(w*.64,w*.899,y,y+.021,pale,.084,6)
  drawAnamShopShell(wall,glazing,shop,charcoal,pale,stone)
  wall.panel(.04,w*.64,2.53,3.68,clapboard,.249,7)
  wall.signFace(anamSign('gaeunsaThunder',offset),w*.56,.84,w*.34,3.12,.278)
  for(const u of [w*.105,w*.561]) {
    wall.signFace(anamSign('gaeunsaThunderMenu',offset),.52,1.49,u,1.29,.093)
  }
  wall.panel(w*.651,w,2.60,2.96,stone,.21)
  facadeWindow(wall,w*.672,w*.958,.43,2.59,jadeGlass,2)
  wall.deck(.075,w-.045,.30,0,.76,stone,20)
  for(const u of [.14,w*.27,w*.478,w*.606]) wall.round(u,.742,.30,.90,.033,.034,red)
  for(const y of [.49,.73]) wall.surface(.14,w*.606,y,y+.037,chair,.747,6)
  wall.surface(w*.101,w*.602,.30,1.12,wood,-3.63,7)
  wall.deck(w*.105,w*.602,1.13,-4.26,-3.63,stone,20)
  for(const ba of shop.plan.obstacles.slice(0,-1)){
    const a=w*ba.left,b=w*ba.right
    wall.surface(a,b,.33,1.06,wood,-ba.near,7)
    wall.deck(a,b,1.07,-ba.far,-ba.near,pale,20)
  }
}

export function gaeunsaAdanaFrontage(name:string,wall:Wall,glazing:Wall|undefined,below:number,offset:number,shop?:ShopFront) {
  if(name===gaeunsaAdanaAddress) adanaWall(wall,glazing,below,offset,shop)
  else thunderWall(wall,glazing,below,offset,shop)
}
