import { Color } from 'three'
import type { anamSign } from './anam-signs'
import type { Wall } from './gwanak-facades'
import type { GeometryBatch } from './meshes'
import { naporiFittings, naporiPlan } from './ku-political-lane-layout'
import { kuForecourtAggregate } from './ku-street-materials'

type Sign = (key:Parameters<typeof anamSign>[0])=>number
const pigment=(hex:string)=>new Color(hex)
const blue=pigment('#2467b0'), navy=pigment('#153852'), black=pigment('#272b2d')
const sash=pigment('#565b58'), steel=pigment('#a7aaa2'), glass=pigment('#475e62')
const pale=pigment('#c5d1ce'), white=pigment('#deddd1'), stone=pigment('#a7a49a')
const cabinet=pigment('#527477'), warm=pigment('#b9a699'), light=pigment('#eef0de')

function frameStrip(wall:Wall,left:number,right:number,y:number,depth:number,texture:number,back=false) {
  const count=Math.ceil((right-left)/1.2)
  const width=(right-left)/count
  for(let i=0;i<count;i++) {
    wall.signFace(texture,width,.178,left+(i+.5)*width,y,depth,false,back)
  }
}

export function drawNaporiFront(wall:Wall,glazing:GeometryBatch|undefined,sign:Sign) {
  const {left,right,doorLeft,doorRight,floor,soffit,depth}=naporiPlan
  const frameLeft=left+.02,frameRight=right-.04
  wall.fixture(left-.04,right+.09,2.71,3.61,-.09,.224,blue,20)
  wall.signFace(sign('politicalBankOptics'),right-left-.20,.77,(left+right)*.5,3.19,.232)
  wall.fixture(left,right,-.40,floor,-.11,.112,stone,21,1)
  wall.fixture(right+.028,wall.width,-.42,2.73,-.11,.143,stone,21,1)
  wall.fixture(left-.09,frameLeft+.014,floor,2.71,-.044,.118,sash,6)
  wall.fixture(frameRight-.014,right+.15,floor,2.71,-.044,.118,sash,6)
  wall.fixture(left,right,2.66,2.744,-.052,.14,sash,6)
  wall.fixture(doorLeft-.03,doorRight+.03,floor-.040,floor+.016,-.10,.26,steel,6)
  const panels=[
    [frameLeft,12.04],[12.04,13.02],[13.02,doorLeft],
    [doorRight,16.33],[16.33,17.62],[17.62,19.40],[19.40,20.80],[20.80,frameRight],
  ]
  const pane=(l:number,r:number,out:number)=>{
    if(glazing) wall.translucentPane(glazing,l+.029,r-.028,floor+.028,2.66,glass,out,.37)
    else wall.glass(l+.029,r-.028,floor+.028,2.66,glass,1,out,.57)
  }
  for(const [i,[l,r]] of panels.entries()) {
    pane(l,r,.062)
    wall.fixture(l-.019,l+.019,floor,2.70,.038,.107,sash,6)
    if(i===2 || i===3) continue
    wall.panel(l+.026,r-.028,floor+.022,.443,blue,.117,6)
    wall.signFace(sign(i%2===0?'naporiAcuvueKorean':'naporiAcuvue'),r-l-.14,.198,(l+r)*.5,.302,.128)
  }
  for(const [l,r] of [[doorLeft-.79,doorLeft],[doorRight,doorRight+.79]]) {
    pane(l,r,.099)
    for(const edge of [l,r]) wall.fixture(edge-.019,edge+.019,floor,2.66,.081,.135,sash,6)
    for(const handle of [l+.093,r-.09]) wall.fixture(handle-.019,handle+.018,1.03,1.39,.12,.165,steel,6)
  }
  wall.fixture(frameRight-.021,frameRight+.024,floor,2.705,.037,.112,sash,6)
  wall.fixture(frameLeft,frameRight,2.60,2.66,.037,.120,black,6)
  for(const [key,u,y,w,h] of [
    ['naporiCampaign',11.17,1.21,1.26,1.46],
    ['naporiCampaign',12.55,.95,.88,.96],
    ['naporiLensGuide',20.01,1.33,1.18,1.73],
  ] as const) wall.signFace(sign(key),w,h,u,y,.134)
  wall.signFace(sign('naporiClean'),.47,.76,21.07,1.33,.147)

  wall.deck(left,right,floor,-depth,.044,white,45)
  wall.deck(left,right,soffit,-depth,-.01,white,20,[0,-1,0])
  wall.deck(doorLeft,doorRight,floor,-.015,.24,stone,kuForecourtAggregate)
  wall.ramp(doorLeft,doorRight,.242,.729,floor,floor-.104,stone)
  wall.side(left,floor,soffit,-depth,.052,1,warm,20)
  wall.side(right,floor,soffit,-depth,.052,-1,warm,20)
  wall.surface(left,right,floor,soffit,white,-depth,20)
  wall.surface(left,right,floor+.016,floor+.111,sash,-depth+.009,6)

  const frameArt=sign('naporiFrameRow')
  for(const [i,bin] of Object.values(naporiFittings).entries()) {
    const front=-bin.near,back=-bin.far
    const high=i===2 || i===3 || i===5 ? 1.12 : .87
    wall.fixture(bin.left,bin.right,floor,high,back,front,cabinet,20)
    wall.fixture(bin.left-.022,bin.right+.022,high,high+.046,back-.020,front+.021,white,20)
    const fronts=i<2 ? front-.012 : front+.022
    if(i===2 || i===3) {
      const u=i===2?bin.right-.012:bin.left+.012
      const side=i===2 ? wall.segment([u,back],[u,front]) : wall.segment([u,front],[u,back])
      for(const y of [1.36,1.69,2.02,2.34]) {
        side.deck(0,side.width,y,-.04,.035,white,20)
        frameStrip(side,.064,side.width-.064,y+.088,.052,frameArt)
      }
    } else {
      const left=bin.left+.065,right=bin.right-.065
      for(const y of i===5 ? [1.28,1.61,1.94,2.27] : [high+.16,high+.37]) {
        wall.fixture(bin.left,bin.right,y-.025,y,back,front,white,20)
        frameStrip(wall,left,right,y+.088,fronts,frameArt)
        if(i<2) frameStrip(wall,left,right,y+.088,back-.019,frameArt,true)
      }
    }
  }
  for(const [l,r] of [[11.88,14.30],[16.14,18.85],[19.10,20.78]]) {
    for(const d of [1.35,3.57,5.27]) wall.deck(l,r,soffit-.020,-d-.053,-d+.053,light,19,[0,-1,0])
  }
}

export function drawNaporiReturn(wall:Wall,sign:Sign) {
  wall.fixture(-.05,3.05,2.71,3.61,-.09,.225,blue,20)
  wall.signFace(sign('naporiReturn'),2.84,.52,1.49,3.19,.235)
  wall.fixture(.08,2.99,.142,2.71,-.033,.115,navy,6)
  for(const [l,r] of [[.13,1.06],[1.06,2.15],[2.15,2.94]]) {
    wall.glass(l+.035,r-.035,.227,2.63,glass,2,.123,.61)
    wall.fixture(l-.024,l+.027,.17,2.69,.114,.171,sash,6)
  }
  wall.fixture(1.52,1.56,1.01,1.48,.147,.198,steel,6)
  wall.fixture(1.61,1.65,1.01,1.48,.147,.198,steel,6)
  wall.signFace(sign('naporiClean'),.60,1.24,2.60,1.34,.189)
  wall.surface(.13,2.95,.19,.28,pale,.139,6)
}
