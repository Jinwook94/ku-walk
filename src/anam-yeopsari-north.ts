import { Color } from 'three'
import { isStationCornerFrontage, stationCornerFrontage } from './anam-station-corner'
import { anamSign } from './anam-signs'
import { yeopsariCastellaAddress, yeopsariLaundryAddress, yeopsariTelecomAddress } from './anam-shop-layout'
import { drawAnamShopShell } from './anam-shop-shell'
import { Wall } from './gwanak-facades'
import type { ShopFront } from './naks-shop-layout'

export function isNorthYeopsariFrontage(name:string) {
  return name===yeopsariCastellaAddress || name===yeopsariLaundryAddress || name===yeopsariTelecomAddress || isStationCornerFrontage(name)
}

const windowTint = new Color('#46656c')
const shopGlass = new Color('#68898a')
const baseboard = new Color('#4f5551')
const steel = new Color('#a0aaa6')
const white = new Color('#dedbd0')
const cream = new Color('#d4c1a4')
const greenRoof = new Color('#4c7769')
const tile = new Color('#b7ada2')
const pink = new Color('#d3b3b5')
const bakeryWood = new Color('#826148')
const warmLight = new Color('#ebcfaa')
const red = new Color('#a63840')
const redShadow = new Color('#81353a')
const masonry = new Color('#745246')
const timber = new Color('#a38058')
const coal = new Color('#313938')
const lime = new Color('#9aab69')


function northBakery(wall:Wall,glass:Wall|undefined,below:number,offset:number,shop?:ShopFront) {
  const {width:w,height:h,normal}=wall
  wall.surface(0,w,below,0,baseboard,0,20)
  wall.surface(0,w,2.73,h,cream,0,21)
  if(shop) {
    wall.panel(0,w,2.55,3.26,cream,.14)
    wall.signFace(anamSign('castellaFascia',offset),w*.88,.58,w*.50,2.91,.158)
    drawAnamShopShell(wall,glass,shop,cream,white,tile)
    const display=shop.plan.obstacles[0]
    wall.surface(w*display.left,w*display.right,.21,1.04,bakeryWood,-display.near,7)
    wall.deck(w*display.left,w*display.right,1.05,-display.far,-display.near,bakeryWood,6)
    wall.surface(w*display.left,w*display.right,1.08,1.59,shopGlass,-display.near-.015,17)
    for(const u of [w*.59,w*.69,w*.80]) {
      wall.round(u,-1.02,1.08,1.18,.14,.13,warmLight)
      wall.round(u,-1.57,1.08,1.19,.13,.12,cream)
    }
    for(const y of [1.05,1.38,1.68]) {
      wall.deck(w*.14,w*.91,y,-3.61,-3.05,bakeryWood,7)
    }
    wall.surface(w*.17,w*.93,3.65,4.63,windowTint,.047,17)
    for(const u of [w*.17,w*.43,w*.68,w*.93]) wall.panel(u-.028,u+.028,3.60,4.64,steel,.073)
  } else if(normal[0]<-.85 && w>4.5) {
    wall.surface(0,w,0,2.74,cream,0,21)
    wall.panel(.26,w-.16,.64,h-.17,pink,.061)
    wall.signFace(anamSign('castellaBanner',offset),w*.88,1.23,w*.52,h-1.01,.087)
    wall.signFace(anamSign('castellaPrice',offset),w*.65,.89,w*.54,3.27,.093)
    wall.signFace(anamSign('castellaEvent',offset),w*.81,.95,w*.52,1.86,.089)
    wall.panel(.18,w-.18,h-.35,h-.23,white,.49)
    wall.gableRoof(.06,w-.056,-1.28,.28,h-.06,h+.61,greenRoof)
    wall.face([[.075,h-.07],[w*.50,h+.57],[w-.06,h-.07],[.075,h-.07]],.04,greenRoof)
    wall.panel(.045,w-.045,h-.11,h-.037,white,.29)
  } else wall.surface(0,w,0,2.74,cream,0,21)
}

function washer(wall:Wall,mid:number,y:number,depth:number) {
  wall.surface(mid-.33,mid+.33,y-.36,y+.36,steel,depth,6)
  for(const [radius,pigment,d] of [[.243,coal,depth+.017],[.195,windowTint,depth+.023]] as const) {
    for(let i=0;i<12;i++) {
      const a=i*Math.PI/6,b=(i+1)*Math.PI/6
      wall.face([[mid,y],[mid+Math.cos(a)*radius,y+Math.sin(a)*radius],
        [mid+Math.cos(b)*radius,y+Math.sin(b)*radius],[mid,y]],d,pigment)
    }
  }
  wall.surface(mid-.15,mid+.145,y+.282,y+.325,coal,depth+.025,6)
}

function northLaundry(wall:Wall,glass:Wall|undefined,below:number,offset:number,shop?:ShopFront) {
  const {width:w,height:h}=wall
  wall.surface(0,w,below,0,baseboard,0,20)
  if(!shop) {
    wall.surface(0,w,0,h,tile,0,21,.62)
    wall.panel(0,w,h-.09,h+.035,coal,.071)
    return
  }
  wall.panel(0,w,2.84,h+.04,coal,.153)
  wall.signFace(anamSign('whiteLaundry',offset),w*.80,.62,w*.51,3.13,.172)
  wall.panel(w*.29,w*.80,h+.25,h+.80,coal,.11)
  wall.signFace(anamSign('whiteLaundryTop',offset),w*.48,.46,w*.55,h+.53,.13)
  drawAnamShopShell(wall,glass,shop,coal,white,tile)
  for(const u of [.17,.28,.39,.50,.61,.72,.83]) {
    washer(wall,u*w,.69,-4.08)
    washer(wall,u*w,1.43,-4.08)
  }
  wall.surface(w*.13,w*.34,.22,.97,steel,-1.0,6)
  wall.deck(w*.13,w*.34,.98,-3.68,-.97,white,6)
  wall.surface(w*.51,w*.64,.21,1.12,coal,-1.35,6)
  wall.surface(w*.53,w*.61,.65,.92,lime,-1.334,6)
  for(const d of [-.77,-2.58]) wall.deck(w*.20,w*.80,2.823,d-.063,d+.063,white,14,[0,-1,0])
}

function northTelecom(wall:Wall,glass:Wall|undefined,below:number,offset:number,shop?:ShopFront) {
  const {width:w,height:h,normal}=wall
  wall.surface(0,w,below,0,baseboard,0,20)
  wall.surface(0,w,3.12,h,timber,0,7)
  for(let y=3.18;y<h-.04;y+=.19) wall.surface(0,w,y,y+.018,bakeryWood,.019,6)
  const upperBays=w>8?3:1
  const bay=w/upperBays
  for(let i=0;i<upperBays && w>2;i++) {
    const u=i*bay+.23*bay,v=i*bay+.78*bay,top=Math.min(h-.36,4.97)
    wall.panel(u,v,3.68,top,white,.038)
    wall.surface(u+.045,v-.045,3.73,top-.046,windowTint,.055,17)
    wall.panel((u+v)*.5-.028,(u+v)*.5+.028,3.70,top-.027,steel,.070)
  }
  if(!shop) {
    wall.surface(0,w,0,3.12,masonry,0,7)
    if(normal[2]<-.55 && w>2) {
      wall.panel(0,w,2.50,3.28,red,.16)
      wall.signFace(anamSign('huarenMain',offset),w*.86,.58,w*.50,2.97,.183)
      wall.panel(.04,w-.04,.04,2.5,redShadow,.068)
      wall.surface(.19,w-.19,.23,2.41,shopGlass,.082,17)
      for(const u of [.17,w*.51,w-.17])wall.panel(u-.036,u+.036,.18,2.5,steel,.12)
      for(let i=0;i<3;i++){
        const center=w*(.24+.248*i),half=w*.103
        wall.surface(center-half,center+half,.81,1.75,white,.126,6)
        wall.signFace(anamSign('huarenPlans',offset),half*1.94,.33,center,1.55,.137)
        for(let j=0;j<6;j++)wall.surface(center-half+.044,center+half-.044,.91+j*.076,.94+j*.076,j%3?steel:windowTint,.132,6)
      }
      wall.panel(0,w,.04,.16,red,.16)
      wall.panel(.08,w-.07,3.31,3.36,coal,.36)
    }
    return
  }
  drawAnamShopShell(wall,glass,shop,redShadow,white,tile)
  wall.panel(0,w,2.77,3.43,red,.17)
  wall.signFace(anamSign('huarenMain',offset),w*.72,.59,w*.43,3.10,.197)
  wall.signFace(anamSign('huarenNote',offset),w*.22,.26,w*.86,2.95,.204)
  for(const obstacle of shop.plan.obstacles){
    const a=obstacle.left*w,b=obstacle.right*w
    if(obstacle.near<1 || b-a<.64)continue
    for(const y of [1.24,1.62,2]){
      wall.deck(a,b,y,-obstacle.far,-obstacle.near,steel,6)
      for(let x=a+.1;x<b-.08;x+=.205){
        wall.surface(x-.066,x+.066,y+.018,y+.24,white,-obstacle.near+.02,6)
        wall.surface(x-.049,x+.049,y+.053,y+.214,windowTint,-obstacle.near+.024,6)
      }
    }
  }
  wall.deck(w*.11,w*.92,1.04,-3.20,-2.62,cream,6)
  wall.surface(w*.13,w*.89,.20,1.0,baseboard,-2.60,6)
  wall.deck(w*.63,w*.86,.91,-2.10,-.88,white,6)
  for(const u of [w*.66,w*.75,w*.81]) wall.surface(u-.069,u+.069,.98,1.073,coal,-1.16,6)
}

export function northYeopsariFrontage(name:string,wall:Wall,glass:Wall|undefined,below:number,offset:number,shop?:ShopFront) {
  if(name===yeopsariCastellaAddress) northBakery(wall,glass,below,offset,shop)
  else if(name===yeopsariLaundryAddress) northLaundry(wall,glass,below,offset,shop)
  else if(name===yeopsariTelecomAddress) northTelecom(wall,glass,below,offset,shop)
  else stationCornerFrontage(name,wall,glass,below,offset,shop)
}
