import { kuCampusBlockPavers } from './ku-street-materials'
import { Color } from 'three'
import { Wall } from './gwanak-facades'
import type { Geography } from './geo'
import type { GeometryBatch, Normal, Vertex } from './meshes'
import type { ShopFront } from './naks-shop-layout'
import {
  kuLawCafeBooth, kuLawCafeColumn, kuLawCafeCounter, kuLawCafeKiosk, kuLawCafeLabels,
  kuLawCafePoint, kuLawCafeRail, kuLawCafeStudy, kuLawCafeTables,
} from './ku-law-cafe-layout'

const oak = new Color('#a77954')
const oakDark = new Color('#6d513f')
const plaster = new Color('#e9e0d1')
const ground = new Color('#ada496')
const chalkTile = new Color('#c8bfb1')
const charcoalTile = new Color('#5a5550')
const steel = new Color('#373934')
const glass = new Color('#8b9c98')
const upholstered = new Color('#385e86')
const light = new Color('#fff3d3')
const marble = new Color('#cebfab')
const cream = new Color('#d8cbb8')
const black = new Color('#272724')
const down:Normal = [0,-1,0]

export function kuLawCafeInterior(batch:GeometryBatch,front:ShopFront,index:number) {
  const {x,z,ax,az,base,plan}=front
  const {left,right,depth,soffit}=plan
  const outward:Normal=[-az,0,ax]
  const wall = new Wall(batch,[x,base,z],[x+ax,base,z+az],outward,soffit)
  const block=(a:number,b:number,lo:number,hi:number,near:number,far:number,pigment:Color,kind=20,style=0)=>
    wall.fixture(a,b,lo,hi,-far,-near,pigment,kind,style)
  const point=(u:number,d:number,y:number):Vertex => {
    const [px,pz]=kuLawCafePoint(u,d)
    return [px,base+y,pz]
  }
  wall.deck(left,right,0,-depth,0,ground,45)
  wall.deck(left,right,soffit,-depth,0,plaster,6,down)
  block(left,right,0,soffit,depth-.14,depth,oak)
  block(left,left+.13,0,soffit,0,depth,charcoalTile,21)
  block(right-.12,right,0,soffit,0,depth,chalkTile,21)
  for (let u=left+.61;u<right;u+=.80) block(u-.008,u+.008,.15,2.76,depth-.17,depth-.135,oakDark)
  const phrase=kuLawCafeLabels[1]
  wall.signFace(index+1,phrase.width,phrase.height,-1.15,2.30,-depth+.19)

  // Wood counter and stone top, glass cake case, point-of-sale display, and espresso equipment.
  const counter=kuLawCafeCounter
  block(counter.left,counter.right,0,1.01,counter.near,counter.far,oak)
  block(counter.left-.045,counter.right+.055,1.01,1.08,counter.near-.055,counter.far+.055,marble)
  for(let u=counter.left+.32;u<counter.right;u+=.39) {
    block(u,u+.012,.105,.96,counter.near-.019,counter.near,oakDark)
  }
  block(-6.17,-4.85,1.08,1.60,4.84,5.49,steel)
  wall.glass(-6.13,-4.90,1.13,1.56,glass,2,-4.834,1.8)
  for(const [i,u] of [-6.02,-5.71,-5.39,-5.09].entries()) {
    block(u-.11,u+.11,1.09,1.12,4.89,5.09,cream)
    block(u-.09,u+.09,1.12,1.22+(i%2)*.035,4.91,5.07,i%2 ? oakDark : cream)
  }
  block(-4.83,-3.89,1.08,1.66,5.53,6.14,black)
  block(-4.75,-3.94,1.20,1.25,5.49,5.72,steel)
  for (let u=-4.73;u<-3.97;u+=.17) block(u,u+.12,1.65,1.73,5.70,5.86,cream)
  block(-3.67,-3.21,1.08,1.39,5.11,5.52,steel)
  block(-6.84,-3.60,1.84,2.45,6.64,6.75,charcoalTile)
  for (let i=0;i<2;i++) {
    const u=-6.09+i*1.49
    wall.signFace(index+2,1.30,.54,u,2.14,-6.61)
  }
  const kiosk=kuLawCafeKiosk
  block(kiosk.left,kiosk.right,0,1.41,kiosk.near,kiosk.far,cream)
  block(kiosk.left+.06,kiosk.right-.06,1.03,1.59,kiosk.near-.12,kiosk.near+.15,black)
  wall.signFace(index+3,.34,.48,(kiosk.left+kiosk.right)/2,1.30,-kiosk.near+.13)

  // Blue booth benches sit on oak partitions. The back wall has individual tables and pendants.
  const bench=kuLawCafeBooth
  block(bench.left,bench.right,0,.37,bench.near,bench.far,oak)
  block(bench.left,bench.right+.09,.37,.49,bench.near+.04,bench.far-.04,upholstered)
  block(bench.left,bench.left+.14,.49,.97,bench.near+.04,bench.far-.04,upholstered)
  for(const [i,table] of kuLawCafeTables.entries()) {
    const d=(table.near+table.far)*.5
    const u=(table.left+table.right)*.5
    block(table.left,table.right,.73,.777,d-.34,d+.34,marble)
    for (const side of [table.left+.12,table.right-.12]) {
      for(const offset of [-.255,.255]) block(side-.023,side+.023,0,.75,d+offset-.023,d+offset+.023,steel)
    }
    const seats=i<3 ? [table.right-.14] : [u-.32,u+.32]
    for(const seat of seats) {
      const v=d+.40
      block(seat-.20,seat+.20,.425,.49,v-.17,v+.17,i<3 ? upholstered : cream)
      block(seat-.20,seat+.20,.49,.86,v+.095,v+.16,i<3 ? upholstered : cream)
      for (const x of [seat-.15,seat+.15]) block(x-.021,x+.021,0,.43,v-.14,v+.14,steel)
    }
  }
  const column=kuLawCafeColumn
  block(column.left,column.right,0,soffit,column.near,column.far,charcoalTile,21)
  const study=kuLawCafeStudy
  const glassSide=wall.segment([study.left,-study.near],[study.left,-study.far])
  glassSide.glass(.05,1.43,.28,2.69,glass,2,.03,.21)
  glassSide.glass(2.93,glassSide.width-.04,.28,2.69,glass,2,.03,.21)
  for (const u of [.04,1.45,2.89,glassSide.width-.05]) glassSide.fixture(u-.029,u+.029,0,soffit,-.029,.055,steel)
  block(study.left,study.right,2.70,soffit,study.near,study.far,steel)
  const studyHead=wall.segment([study.right,-study.near],[study.left,-study.near])
  studyHead.glass(.04,studyHead.width-.05,.24,2.68,glass,2,.02,.13)
  for(let d=7.58;d<=10.7;d+=1.04) {
    block(7.64,8.78,.73,.78,d-.37,d+.41,oak)
    block(7.64,7.68,.78,1.59,d-.39,d+.40,steel)
    block(8.73,8.78,.78,1.59,d-.39,d+.40,steel)
  }

  for(const d of [1.44,4.17,6.98,10.36]) {
    block(left+.59,right-.57,soffit-.054,soffit-.016,d-.015,d+.011,black)
    for(const u of [-5.87,-3.9,-1.58,.45,2.54,4.82,7.28]) {
      block(u-.055,u+.055,soffit-.179,soffit-.049,d-.041,d+.041,black)
      batch.quad(point(u-.048,d-.034,soffit-.18),point(u+.05,d-.034,soffit-.18),
        point(u+.05,d+.035,soffit-.18),point(u-.048,d+.035,soffit-.18),light,down,14)
    }
  }

  for (const u of [-4.17,-.25,3.71]) {
    block(u-.012,u+.012,2.59,soffit,10.28,10.305,steel)
    for(let i=0;i<16;i++) {
      const a=i*Math.PI/8,b=(i+1)*Math.PI/8
      const edge=(angle:number,y:number,r:number)=>point(u+Math.cos(angle)*r,10.29+Math.sin(angle)*r,y)
      batch.quad(edge(a,2.53,.105),edge(b,2.53,.105),edge(b,2.64,.077),edge(a,2.64,.077),
        light,[Math.cos((a+b)/2),0,Math.sin((a+b)/2)],14)
      batch.tri(point(u,10.29,2.53),edge(b,2.53,.105),edge(a,2.53,.105),light,down,14)
    }
  }
}

export function kuLawCafeForecourt(batch:GeometryBatch,geo:Geography,pave:(points:[number,number][],lift:number,pigment:Color,kind:number)=>void) {
  const pad=(left:number,right:number,near:number,far:number,lift:number,pigment:Color,kind:number)=>
    pave([[left,near],[right,near],[right,far],[left,far]].map(([u,d])=>kuLawCafePoint(u,d)),lift,pigment,kind)
  const paving=new Color('#a09f9e')
  pad(-15.7,14.10,-3.82,-.02,.207,paving,kuCampusBlockPavers)
  pad(11.16,14.10,-.02,7.9,.207,paving,kuCampusBlockPavers)
  pad(-15.67,4.83,-2.77,-2.44,.231,new Color('#d3a844'),8)
  pad(-15.72,9,-3.82,-3.67,.237,marble,6)

  const {left,right,depth} = kuLawCafeRail
  const amber = new Color('#bf8d37')
  const post = new Color('#584741')
  const rail = new Color('#b1b4aa')
  const count = Math.ceil((right-left)/1.82)
  const point=(u:number,lift:number):Vertex => {
    const [x,z]=kuLawCafePoint(u,depth)
    return [x,geo.meshHeight(x,z)+.24+lift,z]
  }
  for(let i=0;i<=count;i++){
    const u=left+(right-left)*i/count
    const a=point(u,0),b=point(u+.12,0)
    const dx=b[0]-a[0],dz=b[2]-a[2],span=Math.hypot(dx,dz)
    const normal:Normal=[-dz/span,0,dx/span]
    const frame=new Wall(batch,a,b,normal,1.09)
    frame.fixture(-.05,.071,0,1.08,-.051,.051,post)
    frame.fixture(-.054,.073,.96,1.015,-.054,.054,amber)
    if(i===count) continue
    const end=left+(right-left)*(i+1)/count
    for(const h of [.23,.46,.69,.89]){
      batch.quad(point(u,h-.025),point(end,h-.025),point(end,h+.024),point(u,h+.024),rail,normal,6)
      batch.quad(point(end,h-.025),point(u,h-.025),point(u,h+.024),point(end,h+.024),rail,[-normal[0],0,-normal[2]],6)
    }
  }
}
