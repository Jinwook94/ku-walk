import { Color } from 'three'
import { gaeunsaDongwooAddress, gaeunsaWaffleAddress } from './anam-shop-layout'
import { drawAnamShopShell } from './anam-shop-shell'
import { anamSign } from './anam-signs'
import type { Geography } from './geo'
import type { Wall } from './gwanak-facades'
import type { ShopFront } from './naks-shop-layout'

const limestone=new Color('#ada49a')
const mortar=new Color('#777b76')
const pale=new Color('#d8d5ca')
const walnut=new Color('#785744')
const darkBrick=new Color('#434544')
const steelGray=new Color('#868d90')
const sheetJoint=new Color('#5d6264')
const steel=new Color('#2a3435')
const clearGlass=new Color('#647d83')
const deepGlass=new Color('#435a5f')
const fadedGlass=new Color('#73877e')
const enamel=new Color('#f0e7d8')
const polishedFloor=new Color('#8a7970')
const diningFurniture=new Color('#352c28')
const navy=new Color('#2e3b53')

export function isGaeunsaDongwooCorner(name:string) {
  return name===gaeunsaDongwooAddress || name===gaeunsaWaffleAddress
}

function windows(wall:Wall,left:number,right:number,bottom:number,top:number,bays:number,tint:Color,frame=steel) {
  if(right-left<.16 || top-bottom<.15) return
  wall.panel(left,right,bottom,top,frame,.049)
  wall.surface(left+.04,right-.04,bottom+.037,top-.04,tint,.062,17)
  for(let bay=1;bay<bays;bay++){
    const x=left+(right-left)*bay/bays
    wall.panel(x-.022,x+.022,bottom,top,frame,.077)
  }
  wall.panel(left-.02,right+.02,bottom-.04,bottom+.015,frame,.078)
}

function stoneCladding(wall:Wall,from:number,to:number,tone:Color,kind:number,course:number) {
  wall.surface(0,wall.width,from,to,tone,0,kind)
  for(let y=from+course;y<to-.04;y+=course) wall.surface(0,wall.width,y,y+.016,mortar,.011,6)
  for(let x=.8;x<wall.width-.034;x+=1.16) wall.surface(x,x+.013,from,to,mortar,.010,6)
}

function dongwooFacade(wall:Wall,glass:Wall|undefined,below:number,offset:number,shop?:ShopFront) {
  const {width:w,height:h,normal}=wall
  const alley=normal[2]>.8 && w>8
  const curved=normal[0]>.28 && normal[2]>.26 && w<1.6
  wall.surface(0,w,below,0,mortar,0,20)
  stoneCladding(wall,3.05,h,limestone,6,.47)
  for(const [i,y] of [4.00,6.77,9.65,13.31].entries()) {
    const bandTop=y+(i===3?1.42:1.01)
    const streetBand=Boolean(shop || alley || curved)
    const inset=curved?.033:alley?w*.08:shop?.20:w*.18
    windows(wall,inset,w-inset,y,Math.min(h-.40,bandTop),Math.max(1,Math.round((w-inset*2)/.78)),i===3?clearGlass:fadedGlass)
    if(streetBand) {
      wall.panel(0,w,y-.22,y-.05,mortar,.105)
      wall.panel(0,w,y-.05,y+.024,limestone,.120)
    }
    if(shop && i===0) wall.signFace(anamSign('gaeunsaIroom',offset),w*.81,.36,w*.51,y+.65,.089)
    if(shop && i===1) wall.signFace(anamSign('gaeunsaStudy',offset),w*.94,.40,w*.49,y+.56,.090)
  }

  if(!shop) {
    stoneCladding(wall,0,2.96,alley?limestone:walnut,alley?6:7,.46)
    if(alley) {
      wall.panel(.48,w-.083,2.56,3.63,pale,.152)
      wall.signFace(anamSign('gaeunsaDongwoo',offset),w*.55,.79,w*.45,3.08,.181)
      wall.signFace(anamSign('gaeunsaDongwooSince',offset),w*.143,.47,w*.854,3.11,.181)
      windows(wall,.73,w-.65,1.98,2.52,Math.round(w/.94),deepGlass)
      for(const u of [.65,w*.36,w*.63,w-.37]) wall.panel(u,u+.25,0,2.53,walnut,.041)
    }
    if(curved) wall.panel(0,w,2.56,3.63,pale,.151)
    return
  }

  drawAnamShopShell(wall,glass,shop,walnut,enamel,polishedFloor)
  wall.panel(0,w,2.55,3.63,pale,.186)
  wall.signFace(anamSign('gaeunsaDongwoo',offset),w*.93,.89,w*.50,3.102,.218)
  wall.panel(w*.775,w-.026,2.49,2.76,pale,.252)
  wall.signFace(anamSign('gaeunsaDaily',offset),w*.217,.234,w*.885,2.625,.276)
  const blade=wall.segment([.17,.16],[.17,.84])
  blade.panel(0,blade.width,2.94,4.57,pale,.052)
  blade.signFace(anamSign('gaeunsaDongwooBlade',offset),.62,1.53,blade.width*.50,3.77,.077)
  wall.deck(.03,w-.02,.18,0,.81,mortar,20)
  for(const bay of shop.plan.obstacles) {
    const a=w*bay.left,b=w*bay.right
    if(bay.near>4.5) {
      wall.surface(a,b,.38,1.26,walnut,-bay.near,7)
      wall.deck(a,b,1.278,-bay.far,-bay.near,enamel,20)
      continue
    }
    for(let d=bay.near+.43;d<bay.far;d+=1.30) {
      wall.deck(a,b,1.12,-d-.36,-d+.36,diningFurniture,7)
      for(const u of [a+.064,b-.064]){
        for(const shift of [-.292,.292]) wall.round(u,-d+shift,.38,1.105,.036,.038,diningFurniture)
      }
      const mid=(a+b)*.5
      for(const side of [-1,1]){
        const seat=-d+side*.54
        wall.deck(mid-.187,mid+.187,.83,seat-.15,seat+.15,diningFurniture,7)
        for(const u of [mid-.156,mid+.156]) {
          wall.round(u,seat-side*.113,.38,.83,.022,.025,diningFurniture)
          wall.round(u,seat+side*.12,.38,1.24,.022,.025,diningFurniture)
        }
        for(const level of [.91,1.04,1.17]) {
          wall.surface(mid-.162,mid+.162,level,level+.045,diningFurniture,seat+side*.12,7)
        }
      }
    }
  }
  for(const u of [w*.19,w*.66,w*.855]) {
    wall.surface(u-.34,u+.34,2.64,2.72,enamel,-2.64,14)
    wall.deck(u-.35,u+.35,2.64,-3.05,-2.59,enamel,14,[0,-1,0])
  }
}

function waffleFacade(wall:Wall,glass:Wall|undefined,below:number,offset:number,shop?:ShopFront) {
  const {width:w,height:h,normal}=wall
  wall.surface(0,w,below,0,mortar,0,20)
  stoneCladding(wall,6.08,h,steelGray,6,.51)
  for(const [i,y] of [6.90,9.75].entries()) {
    const end=Math.min(h-.24,y+1.48)
    for(const [l,r] of shop?[[.16,.29],[.48,.65],[.78,.89]]:[[.16,.27],[.39,.52],[.68,.80]]) {
      windows(wall,w*l,w*r,y+(i===1?.24:0),end,i===1?2:1,clearGlass,sheetJoint)
    }
  }
  // The ground floor continues into the alley-facing wing. On this side
  // the wall runs west to east, in metres from the glass corner.
  if(!shop&&normal[2]>.98){
    wall.surface(0,2.83,0,2.79,darkBrick,0,7)
    wall.surface(4.05,w,0,2.79,darkBrick,0,7)
    wall.surface(0,w,2.79,6.08,darkBrick,0,7)
    return
  }
  wall.surface(0,w,shop?2.79:0,6.08,darkBrick,0,7)
  if(!shop){
    if(normal[2]>.6 || normal[2]<-.7){
      windows(wall,w*.09,w*.87,3.15,5.60,Math.max(1,Math.floor(w/1.64)),deepGlass)
      wall.panel(w*.13,w*.22,2.18,3.06,steelGray,.087)
      if(normal[2]>.6) wall.signFace(anamSign('gaeunsaCasa',offset),w*.17,.37,w*.19,2.64,.115)
    } else {
      windows(wall,w*.21,w*.53,1.03,2.29,3,deepGlass)
    }
    return
  }
  windows(wall,w*.09,w*.922,3.16,5.90,8,clearGlass)
  for(const y of [3.51,3.88,4.21]) wall.panel(w*.085,w*.926,y,y+.035,steel,.131)
  wall.panel(w*.053,w*.983,5.86,6.17,steelGray,.215)
  drawAnamShopShell(wall,glass,shop,steel,enamel,mortar)
  wall.panel(.10,w-.12,2.72,3.20,navy,.248)
  wall.signFace(anamSign('gaeunsaWaffle',offset),w*.358,.37,w*.429,2.97,.277)
  wall.signFace(anamSign('gaeunsaWaffleBranch',offset),w*.152,.28,w*.848,2.964,.277)
  wall.ramp(.10,w-.11,.22,.87,2.83,2.65,navy)
  wall.panel(.10,w-.11,2.64,2.68,pale,.876)
  for(const bay of shop.plan.obstacles){
    const a=w*bay.left,b=w*bay.right
    const caseHeight=bay.near>3?.98:.85
    wall.surface(a,b,.25,caseHeight,walnut,-bay.near,7)
    wall.deck(a,b,caseHeight+.02,-bay.far,-bay.near,enamel,20)
    if(bay.near>3){
      wall.segment([a,-bay.near],[a,-bay.far]).surface(0,bay.far-bay.near,.25,caseHeight,walnut,0,7)
      wall.surface(a+.09,b-.09,caseHeight,1.26,clearGlass,-bay.near-.18,17)
      for(let u=a+.24;u<b-.14;u+=.31) wall.round(u,-bay.near-.26,caseHeight,caseHeight+.10,.095,.078,polishedFloor)
    }
  }
}

export function gaeunsaDongwooCorner(name:string,wall:Wall,glass:Wall|undefined,below:number,offset:number,shop?:ShopFront) {
  if(name===gaeunsaDongwooAddress) dongwooFacade(wall,glass,below,offset,shop)
  else waffleFacade(wall,glass,below,offset,shop)
}

type GroundPoint=[number,number]

export function gaeunsaDongwooStreet(geo:Geography,surface:(outline:GroundPoint[],lift:number,tint:Color,kind:number)=>void,box:(x:number,y:number,z:number,w:number,h:number,d:number,tint:Color)=>void) {
  const pavers=new Color('#a4a29a')
  const redPavers=new Color('#a47565')
  const tactile=new Color('#cbac53')
  const grayRoad=new Color('#939698')
  const paintedJunction=new Color('#a45752')
  surface([[-562.39,133.2],[-553.18,133.3],[-552.51,149.63],[-561.80,149.92]],.180,grayRoad,25)
  surface([[-562.31,155.71],[-553.70,154.22],[-551.06,156.43],[-550.96,169.23],
    [-557.58,169.64],[-562.50,166.91]],.184,paintedJunction,4)
  surface([[-572.7,157.64],[-562.43,157.26],[-562.44,164.08],[-572.7,164.56]],.184,paintedJunction,4)
  surface([[-565.1,138.3],[-562.08,138.3],[-561.48,155.53],[-564.84,156.93]],.138,pavers,25)
  surface([[-564.92,155.84],[-561.49,155.51],[-561.42,157.26],[-563.52,158.29],[-578.5,158.22],[-578.5,156.11]],.137,pavers,25)
  surface([[-554.97,138.6],[-547.14,139.7],[-547.14,153.23],[-554.37,157.96]],.132,pavers,25)
  surface([[-550.48,141.2],[-547.05,140.0],[-547.04,153.17],[-551.12,155.91]],.142,redPavers,25)
  surface([[-562.38,154.72],[-561.82,154.66],[-561.72,156.81],[-562.32,156.90]],.155,tactile,9)
  surface([[-562.28,156.42],[-561.52,156.36],[-561.48,157.00],[-562.24,157.07]],.156,tactile,9)
  for(const [x,z] of [[-561.98,150.35],[-562.08,143.4],[-554.31,145.3],[-554.20,152.78]]) {
    const y=geo.meshHeight(x,z)+.13
    box(x,y,z,.123,.66,.123,steel)
    box(x,y+.62,z,.139,.05,.139,tactile)
  }
}
