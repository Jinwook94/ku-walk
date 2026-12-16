import { Color } from 'three'
import { anamSign } from './anam-signs'
import { Wall } from './gwanak-facades'
import type { GeometryBatch, Vertex } from './meshes'
import { tube } from './traffic-fixtures'
import {
  hairAndGunDoorway as doorway, hairAndGunFurnishings as fittings, hairAndGunRoom as room,
  hairAndGunWindows, pacemCeiling, pacemFloor, pacemNormal, pacemPoint,
} from './ku-dolchae-ii-layout'

const tile = new Color('#a9a8a0')
const wallPaint = new Color('#d8d6cb')
const ceiling = new Color('#c6c5bf')
const white = new Color('#e0ded4')
const curtain = new Color('#7a7b7a')
const curtainFold = new Color('#6d6e70')
const frame = new Color('#464542')
const chair = new Color('#353637')
const sheen = new Color('#b3b7b1')
const mirror = new Color('#929f9b')
const wash = new Color('#e2ded5')
const cushion = new Color('#697042')
const cushionShadow = new Color('#575b38')
const wood = new Color('#927a5a')
const foliage = new Color('#546748')
const bottles = ['#6c6d5f','#ccbb9a','#a7aba1','#748d78','#785b45'].map(v=>new Color(v))

export function drawHairAndGun(batch:GeometryBatch,storefrontCount:number) {
  const at=(u:number,d:number,y:number):Vertex=>{
    const [x,z]=pacemPoint(u,d)
    return [x,pacemFloor+y,z]
  }
  const facade=new Wall(batch,at(0,0,0),at(1,0,0),pacemNormal,pacemCeiling-pacemFloor)
  const box=(left:number,right:number,near:number,far:number,low:number,high:number,color:Color,kind=6)=>
    facade.fixture(left,right,low,high,-far,-near,color,kind)
  const y=pacemCeiling-pacemFloor
  const {left,right,near,far}=room
  facade.deck(left,right,0,-far,-near,tile,45)
  facade.deck(left,right,y,-far,-near,ceiling,6,[0,-1,0])
  box(left-.07,left+.025,near,far,-.07,y,wallPaint)
  box(left,right,far-.069,far+.018,-.07,y,wallPaint)
  box(right-.038,right+.028,near,doorway.near,-.065,y,wallPaint)
  box(right-.038,right+.028,doorway.far,far,-.065,y,wallPaint)
  box(right-.043,right+.031,doorway.near,doorway.far,2.06,y,wallPaint)
  box(left,right,near-.021,near+.057,-.07,1.078,wallPaint)
  box(left,right,near-.021,near+.057,2.05,y,wallPaint)
  let start:number=left
  for (const [index,window] of hairAndGunWindows.entries()) {
    box(start,window.left,near-.021,near+.057,1.08,2.05,wallPaint)
    box(window.left-.024,window.right+.035,near-.006,near+.126,1.064,1.112,white)
    box(window.left-.019,window.right+.019,near-.008,near+.094,2.014,2.067,white)
    box(window.left-.11,window.right+.11,near+.126,near+.171,2.201,2.237,sheen)
    const a0=index===0?window.left-.07:window.left-.12
    const a1=index===0?window.left+.31:window.right+.13
    for(let u=a0,j=0;u<a1;u+=.063,j++) {
      const fold=near+.16+.036*Math.sin(j*1.86)
      box(u,u+.067,fold,fold+.036,.715,2.205,j%3===0?curtainFold:curtain)
    }
    start=window.right
  }
  box(start,right,near-.021,near+.057,1.08,2.05,wallPaint)
  for(const d of [1.15,2.85,4.67,6.19]) {
    box(left+.42,right-.49,d-.041,d+.043,y-.055,y-.008,white)
    box(left+.54,right-.59,d-.021,d+.022,y-.068,y-.047,white,14)
  }

  const {sofa,mirrors,chairs,wash:bowl,cart,cabinet,counter}=fittings
  box(sofa.left+.09,sofa.right-.09,sofa.near+.04,sofa.far-.034,.13,.30,cushionShadow)
  box(sofa.left+.15,sofa.right-.15,sofa.near+.044,sofa.far,.302,.47,cushion)
  box(sofa.left+.10,sofa.right-.10,sofa.near,sofa.near+.23,.469,.916,cushion)
  for (const x of [sofa.left,sofa.right-.14]) box(x,x+.14,sofa.near+.06,sofa.far-.02,.29,.684,cushionShadow)
  for (let u=sofa.left+.28;u<sofa.right-.22;u+=.30) {
    tube(batch,at(u,sofa.near+.237,.67),at(u,sofa.near+.249,.67),.016,cushionShadow,.013,6)
  }

  // Owner photos show dark edging around the cutting mirrors, a pale counter,
  // and a small white rolling shelf.
  for(const [index,{left:l,right:r,near:a,far:b}] of mirrors.entries()) {
    const face=facade.segment([l,-b],[l,-a])
    face.fixture(.015,face.width-.011,.77,2.02,-.029,.041,frame)
    face.surface(.036,face.width-.027,.81,1.982,mirror,.047,17,1)
    box(l,r,a-.028,b+.023,.653,.730,wood)
    box(l+.014,r-.026,a+.057,b-.061,.085,.653,white)
    for(let i=0;i<4;i++) {
      const d=a+.11+i*.114
      tube(batch,at(r-.12,d,.73),at(r-.12,d,.846+(i%2)*.043),.032,bottles[(i+index)%bottles.length],.028,8)
    }
  }
  for(const {left:l,right:r,near:a,far:b} of chairs) {
    const u=(l+r)*.5,d=(a+b)*.5
    tube(batch,at(u,d,.02),at(u,d,.087),.22,sheen,.22,14)
    tube(batch,at(u,d,.083),at(u,d,.503),.070,sheen,.053,12)
    box(u-.192,u+.168,d-.232,d+.239,.47,.593,chair)
    box(u+.165,u+.282,d-.248,d+.249,.58,.974,chair)
    for(const z of [d-.277,d+.224]) box(u-.192,u+.218,z,z+.057,.678,.723,chair)
    box(u-.341,u-.181,d-.16,d+.17,.228,.260,sheen,26)
  }

  box(bowl.left+.07,bowl.right-.13,bowl.near+.071,bowl.far-.055,.127,.48,chair)
  box(bowl.left+.11,bowl.left+.82,bowl.near,bowl.far,.54,.76,wash)
  box(bowl.left+.25,bowl.left+.66,bowl.near+.17,bowl.far-.17,.739,.772,mirror)
  tube(batch,at(bowl.left+.26,bowl.near+.27,.72),at(bowl.left+.29,bowl.near+.28,.84),.029,sheen,.026,8)
  for(const h of [.159,.469,.768]) box(cart.left,cart.right,cart.near,cart.far,h,h+.041,white)
  for(const u of [cart.left+.023,cart.right-.023]) for(const d of [cart.near+.024,cart.far-.021]) {
    tube(batch,at(u,d,.03),at(u,d,.85),.018,white,.018,5)
    tube(batch,at(u,d,.018),at(u,d,.07),.027,frame,.026,5)
  }
  box(cart.left+.06,cart.right-.063,cart.near+.08,cart.far-.06,.515,.590,cushion)
  for(const [rect,height] of [[cabinet,1.94],[counter,.96]] as const) {
    box(rect.left,rect.right,rect.near,rect.far,.025,height,rect===counter?wood:white)
    for(let u=rect.left+.38;u<rect.right-.13;u+=.44) {
      box(u,u+.015,rect.near-.013,rect.near+.013,.14,height-.06,frame)
    }
  }

  for (let i=0;i<9;i++) {
    const u=6.94,d=1.33
    if(i===0) tube(batch,at(u,d,.014),at(u,d,.262),.114,wood,.16,10)
    tube(batch,at(u,d,.168),at(u+Math.cos(i*.74)*.24,d+Math.sin(i*.74)*.18,.52+i*.038),.011,foliage,.025,6)
  }

  const plaque=facade.segment([right-.07,-doorway.far+.056],[right-.07,-doorway.far+.53],1.43)
  plaque.signFace(anamSign('hairAndGunSuite',storefrontCount),.43,.20,.235,.29,.025,false,true)
}
