import {chunjaNorth} from './chamsari-chunja'
import { Color } from 'three'
import { drawAnamShopShell } from './anam-shop-shell'
import { anamSign } from './anam-signs'
import type { Wall } from './gwanak-facades'
import type { ShopFront } from './naks-shop-layout'

const brick=new Color('#905e4c')
const steel=new Color('#23282a')
const concrete=new Color('#c2b9ab')
const tile=new Color('#858480')
const timber=new Color('#855137')
const rail=new Color('#acaea8')
const walnutEdge=new Color('#543528')
const wine=new Color('#742e39')
const cream=new Color('#f1ddbd')
const bottle=new Color('#39614c')
const mirror=['#47636c','#53757f','#4c6673','#5b7981'].map(c=>new Color(c))
const boards=['#bb6235','#a65233','#ca7642','#cc814b','#b96740'].map(c=>new Color(c))

function upper(wall:Wall,front:boolean,side:boolean) {
  const {width:w,height:h}=wall
  const l=front?8.12:side?0:w,r=side?4.62:w
  wall.surface(0,w,2.65,h,brick,0,23)
  for(let floor=0;floor<3;floor++) {
    const y=3.88+floor*3.27
    for(let u=.84;u+1.22<w;u+=2.26){
      if(front && u>6)continue
      if(u+1.22>l && u<r) continue
      wall.panel(u,u+1.22,y,y+1.78,steel,.053)
      for(const a of [u+.05,u+.63]) wall.surface(a,a+.54,y+.08,y+1.7,mirror[floor],.06,17)
      wall.panel(u-.06,u+1.28,y-.06,y+.02,tile,.14)
    }
  }
  if(front){
    for(const y of [4.29,7.56,10.83]){
      wall.panel(6.97,7.59,y,y+1.61,steel,.082)
      wall.surface(7.03,7.53,y+.085,y+1.52,mirror[1],.091,17)
    }
    wall.panel(6.09,6.97,7.51,8.15,concrete,.42)
    for(let j=0;j<10;j++)wall.surface(6.18,6.88,7.58+j*.048,7.6+j*.048,steel,.428,6)
    wall.surface(6.89,6.934,3.98,7.58,tile,.164,6)
  }
  if(l===r)return
  const bays=front?14:3
  const span=(r-l)/bays
  wall.panel(l,r,3.42,h-.56,steel,.13)
  for(let i=0;i<bays;i++) {
    const x=l+i*span
    const levels=[3.51,5.25,6.48,7.77,8.45,10.25,h-2.36,h-.65]
    for(let j=0;j<levels.length-1;j++){
      const vent=front && i===bays-2 && j===3
      const margin=vent ? .09 : .016
      wall.surface(x+margin,x+span-margin,levels[j]+margin,levels[j+1]-margin,
        vent?steel:mirror[(i%2+Math.floor(j/2))%4],.145,17)
    }
    if(front && i<11 && (i<4 || i>=7)){
      wall.panel(x,x+.65,3.76,h-2.32,concrete,.27)
      for(let k=0;k<7;k++)for(const dx of [.105,.546])
        wall.surface(x+dx,x+dx+.026,4.4+k*1.06,4.43+k*1.06,steel,.276,6)
    }
  }
  wall.panel(l,r,h-2.4,h-2.29,steel,.24)
}

// Staggered cedar shingles, with a dark patch above the street-side canopy.
function awning(wall:Wall,l:number,r:number,front:boolean) {
  wall.shopAwning(l,r,3.94,2.65,1.04,steel,steel)
  for(let i=0;l+i*.25<r;i++){
    const x=l+i*.25
    const joint=.38+.13*Math.sin(i*41)
    const shade=front && x>r-8 && x<r-5.4
    for(const [a,b] of [[0,joint],[joint,1]]) {
      const color=boards[(i*7+(a?3:0))%boards.length]
      wall.ramp(x,Math.min(x+.244,r),.11+a*1.04,.11+b*1.04,3.96-a*1.29,3.96-b*1.29,
        shade?color.clone().multiplyScalar(.24):color)
    }
  }
  // Meet both runs on the diagonal instead of exposing the masonry at the hip.
  for(let i=0;i<5;i++){
    const a=i*.23,b=a+.23
    const y=(d:number)=>3.96-(d-.11)*1.29/1.04
    const x=front?r:l
    const lo=front?x+a:x-b,hi=front?x+b:x-a
    const tip=front?x+a:x-a
    wall.ramp(lo,hi,a,b,y(a),y(b),boards[i],1,tip,tip)
    if(i<4)wall.ramp(lo,hi,b,1.15,y(b),2.67,boards[i])
  }
  wall.panel(front?r:l-1.15,front?r+1.15:l,2.56,2.66,steel,1.15)
  wall.panel(l,r,3.92,4.01,steel,.21)
  for(let u=l+.2;u<r;u+=.71)wall.round(u,1.06,2.49,2.62,.047,.059,cream)
}

function dining(wall:Wall,shop:ShopFront) {
  const floor=shop.plan.floor
  for(const seat of shop.plan.obstacles){
    const l=seat.left*wall.width,r=seat.right*wall.width
    const d=-(seat.near+seat.far)/2,x=(l+r)/2
    wall.deck(l,r,floor+.74,d-.39,d+.39,timber,20)
    wall.surface(l,r,floor+.672,floor+.74,walnutEdge,d+.39,20)
    wall.surface(l,r,floor+.672,floor+.74,walnutEdge,d-.39,20)
    for(const u of [l+.16,r-.16])wall.round(u,d,floor,floor+.74,.05,.05,steel)
    for(const side of [-1,1]){
      const bench=wall.segment([l,d+side*.66-.21],[r,d+side*.66-.21])
      bench.panel(0,r-l,floor,floor+.44,wine,.42)
      wall.surface(l,r,floor+.44,floor+.91,wine,d+side*.87,6)
    }
    wall.round(x,d,floor+.74,floor+1,.041,.025,bottle)
    wall.round(x+.19,d,floor+.74,floor+.78,.12,.14,cream)
    wall.round(x-.23,d+.11,floor+.74,floor+.868,.038,.048,rail)
    wall.round(x+.33,d-.19,floor+.74,floor+.91,.044,.058,cream)
    wall.round(x,d,floor+.87,floor+.964,.042,.034,cream)
    wall.round(x,d,2.33,2.65,.013,.013,steel)
    wall.round(x,d,2.2,2.33,.18,.06,cream)
  }
}

export function chunjaFacade(wall:Wall,glass:Wall|undefined,below:number,offset:number,shop?:ShopFront) {
  const w=wall.width,side=wall.normal[2]>.78
  wall.surface(0,w,below,0,tile,0,20)
  upper(wall,!!shop,side)
  if(shop){
    drawAnamShopShell(wall,glass,shop,steel,timber,tile)
    dining(wall,shop)
    const edge=12.231
    chunjaNorth(wall,offset,edge)
    wall.panel(edge,w*.91,0,.87,timber,.16)
    awning(wall,edge,w,true)
    wall.shopAwning(edge+.37,w*.84,2.56,2.24,1.52,steel,steel)
    for(const u of [w*.585,w*.795]){
      const board=wall.segment([u+.52,1.4],[u-.52,1.4])
      board.panel(0,1.04,.28,2.21,steel,.046)
      board.signFace(anamSign(u<w*.7?'chunjaTerra':'chunjaDraft',offset),.99,1.88,.52,1.24,.06)
    }
    wall.panel(w*.865,w*.909,.31,2.61,timber,.21)
    wall.signFace(anamSign('chunjaMenu',offset),.79,2.06,w*.886,1.41,.23)
    wall.signFace(anamSign('chunjaLower',offset),.84,.78,w*.881,1.16,.26)
    wall.signFace(anamSign('chunjaSeal',offset),1.54,1.54,w+.12,3.28,1.19)
    wall.surface(w*.05,w,.01,.31,tile,.68,20)
    wall.deck(w*.91,w*.982,.317,.02,.67,steel,20)
  }else{
    wall.surface(0,w,0,2.65,brick,0,23)
    if(!side)return
    wall.panel(0,4.6,0,2.65,concrete,.09)
    awning(wall,0,4.62,false)
    wall.signFace(anamSign('chunjaOffer',offset),1.41,2.19,.89,1.39,.11)
    wall.signFace(anamSign('chunjaBeer',offset),1.66,.8,1.35,3.27,1.18)
    wall.deck(-.68,1.85,.31,0,1.38,tile,20)
    wall.surface(-.68,1.85,0,.31,tile,1.38,20)
    wall.ramp(-.65,.62,1.38,1.81,.32,.1,steel)
    wall.deck(-.65,.62,.319,.02,1.38,steel,20)
    const endRail=wall.segment([1.81,1.38],[1.81,.06])
    for(let i=0;i<8;i++) endRail.round(.04+i*.18,0,.31,1.22,.018,.018,rail)
    endRail.panel(0,1.32,1.19,1.26,rail,.05)
    wall.panel(5.98,7.18,3.37,5.79,steel,.09)
    wall.surface(6.06,7.1,3.4,5.72,mirror[0],.1,17)
    for(let i=0;i<18;i++){
      const u=1.95+i*.23,y=.32+i*.18
      wall.deck(u,u+.23,y,.11,1.42,concrete,20)
      wall.surface(u,u+.23,0,y,tile,1.42,20)
      wall.segment([u,.11],[u,1.42]).surface(0,1.31,y-.18,y,concrete,0,20)
      for(const d of [.16,1.39]){
        const radius=i%3===0 ? .034 : .016
        wall.round(u,d,y,y+.94,radius,radius,rail)
      }
    }
    wall.deck(6.09,7.1,3.38,.11,1.42,concrete,20)
    wall.surface(6.09,7.1,0,3.38,tile,1.42,20)
    for(const d of [.16,1.39]){
      wall.face([[1.95,1.19],[6.09,4.43],[6.09,4.51],[1.95,1.27]],d,rail)
      wall.surface(6.09,7.1,4.43,4.51,rail,d,6)
      wall.round(7.06,d,3.38,4.5,.04,.04,rail)
    }
    const blade=wall.segment([4.31,1.27],[4.31,.12])
    for(const back of [false,true]) blade.signFace(anamSign('chunjaBlade',offset),1.12,1.12,.57,4.81,back ? -.025 : .025,false,back)
  }
  const l=shop?w-3.77:-.34,r=shop?w+.34:4.6
  wall.panel(l,r,4.09,5.12,wine,.34)
  wall.signFace(anamSign('chunjaBoard',offset),r-l,1.01,(l+r)/2,4.61,.354)
}
