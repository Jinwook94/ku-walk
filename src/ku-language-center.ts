import { Color } from 'three'
import type { Geography } from './geo'
import { Wall } from './gwanak-facades'
import type { GeometryBatch, Normal, Vertex } from './meshes'
import { tube } from './traffic-fixtures'
import { kuLanguageCenterPanels } from './ku-street-materials'
import {
  kuLanguageBridgeDecks, kuLanguageBridgePoint, kuLanguageBridgeSpan, kuLanguageBridgeWidth,
  kuLanguageDoorLevel, kuLanguageEntrance, kuLanguagePanel, kuLanguageTowerRoof,
  kuLanguageParkingBack, kuLanguageParkingFloor, kuLanguageParkingFront, kuLanguageParkingPosts, kuLanguageParkingSoffit,
  kuLanguageBusStop, kuLanguageStopPoint,
  kuLawGuardRail, kuLawGuardRailAcross, kuLawRoadNormal, kuLawRoadPoint as roadPoint,
} from './ku-language-center-access'

export const kuLanguageCenter = '한국어교육관'

const cladding = new Color('#c1c4c9')
const granite = new Color('#a5a4a3')
const stringer = new Color('#626970')
const cap = new Color('#771c2f')
const glazing = new Color('#36565c')
const parkingShade = new Color('#383b3d')

const railing = new Color('#838c8b')
const whitePanel = new Color('#c4c7ca')
const roofParapet = new Color('#b9bdc0')
const glassDark = new Color('#294346')

export function kuLanguageCenterWall(wall: Wall, x: number, z: number, ground: number, bottom: number, signIndex: number, banner: number) {
  const {height, width, normal} = wall
  const parking = normal[0] > .15 && z > -233.60 && z < -206.8
  const eastWindow = parking && normal[2]>.8 && width<2.3
  const front = normal[2] > .8 && x > -245 && x < -233 && z > -204 && width>8
  const foot=Math.max(0,ground)
  const soffit=kuLanguageParkingSoffit-bottom
  const base=parking ? soffit : Math.min(height-1,foot+.67)
  const facade=(left:number,right:number,low:number,high:number,paint=cladding)=>
    wall.surface(left,right,low,high,paint,0,kuLanguageCenterPanels)
  if (!parking) wall.surface(0,width,0,base,granite,0,21,1)
  if (eastWindow) {
    const center=width*.50
    const left=center-.51,right=center+.51
    let previous=base
    for (const y of [33.93,36.55,39.06]) {
      const lo=y-bottom,hi=Math.min(height-.32,lo+1.16)
      if (hi-lo<.36) continue
      facade(0,width,previous,lo)
      facade(0,left,lo,hi)
      facade(right,width,lo,hi)
      wall.entrance(left,right,lo,hi,.19,stringer,granite)
      wall.glass(left+.034,right-.034,lo+.041,hi-.045,glassDark,2,-.121,.09)
      wall.surface(left+.034,right-.034,lo+.408,lo+.433,stringer,-.101,6)
      previous=hi
    }
    facade(0,width,previous,height)
  } else if (!front) facade(0,width,base,height)
  if (parking) {
    wall.fixture(0,width,height-.074,height+.064,-.07,.08,roofParapet)
    const sections=Math.ceil(width/1.5)
    for(let i=0;i<=sections;i++) {
      const u=i*width/sections
      wall.fixture(u-.02,u+.02,height+.018,height+.85,-.033,.03,railing)
    }
    for(let u=.18;u<width-.09;u+=.16) wall.surface(u-.008,u+.008,height+.08,height+.80,railing,.006,6)
    wall.fixture(0,width,height+.79,height+.846,-.036,.035,railing)
  }
  if (!front) return

  const towerWidth=width*.615
  const towerTop=kuLanguageTowerRoof-bottom
  const threshold=kuLanguageDoorLevel-bottom
  const doorHead=threshold+2.21
  const vestibuleLeft=towerWidth+.13,vestibuleRight=width-.14
  const center=width*.5+kuLanguageEntrance[0]-x
  facade(0,towerWidth,base,height,whitePanel)
  wall.fixture(0,towerWidth,height-.036,towerTop,-3.35,-.014,whitePanel)
  facade(0,towerWidth,height,towerTop,whitePanel)
  wall.fixture(-.02,towerWidth+.025,towerTop-.092,towerTop+.06,-3.38,.051,roofParapet)
  wall.signFace(signIndex,3.54,.99,towerWidth*.48,44.12-bottom,.022)
  wall.signFace(banner,towerWidth-.26,4.07,towerWidth*.5,41.49-bottom,.030)
  const canopy=threshold+2.34
  wall.fixture(towerWidth,width,canopy,canopy+.19,-.08,.52,cap)
  wall.deck(towerWidth,width,canopy-.001,-.31,.52,stringer,6,[0,-1,0])
  facade(towerWidth,width,doorHead,height)
  facade(towerWidth,vestibuleLeft,threshold,doorHead)
  facade(vestibuleRight,width,threshold,doorHead)
  wall.entrance(vestibuleLeft,vestibuleRight,threshold,doorHead,.29,stringer,granite)
  wall.shopfront(vestibuleLeft+.035,vestibuleRight-.035,threshold,doorHead,center,1.63,stringer,glazing,-.203)
  wall.surface(center-.29,center+.13,threshold+1.19,threshold+1.45,new Color('#aabcb0'),-.159,6)
  wall.fixture(towerWidth,width,height-.08,height+.024,-.06,.06,roofParapet)
  wall.fixture(towerWidth,width,height+.711,height+.756,-.028,.033,railing)
  for(let u=towerWidth+.10;u<width;u+=.17) wall.surface(u-.013,u+.013,height-.02,height+.712,railing,.021,6)
  facade(towerWidth,width,base,threshold)
  for(let level=0;level<2;level++) {
    const y=threshold-2.74*(level+1)+.22
    if(y<base+.12) continue
    for(let u=towerWidth+.55;u<width-.37;u+=.96) {
      wall.fixture(u-.29,u+.29,y,y+1.73,-.031,.05,stringer)
      wall.glass(u-.242,u+.242,y+.043,y+1.67,glazing,2,.058,.10)
    }
  }
}

const asphalt = new Color('#585759')
const parkingPaint = new Color('#e5e2dc')

export function kuLanguageCenterParking(pave: (
  outline: [number,number][], lift: number, tint: Color, kind: number,
) => void) {
  pave([
    [-232.9,-207.1],[-224.2,-207.3],[-222.4,-228.9],[-234.5,-232.2],
    [-233.1,-228.2],[-233.6,-223.2],[-233.1,-218.2],[-233.1,-213.3],
  ],.169,asphalt,0)
  for (const z of [-211.1,-213.8,-216.5,-219.2,-221.9,-224.6,-227.3]) {
    pave([[-232.1,z],[-227.75,z+.7],[-227.77,z+.81],[-232.12,z+.11]],.184,parkingPaint,5)
  }
}

export function drawKuLanguageParkingDeck(batch:GeometryBatch,pave:Pave,notice:number) {
  const floor=kuLanguageParkingFloor, ceiling=kuLanguageParkingSoffit
  const back=kuLanguageParkingBack
  const top:Normal=[0,1,0],down:Normal=[0,-1,0]
  const wallShade=new Color('#555653'),deckShade=new Color('#777672'),lamp=new Color('#d3d1c1')
  for (const [index,[x,z]] of kuLanguageParkingFront.entries()) {
    const next=kuLanguageParkingFront[index+1]
    if (!next) break
    const [u,d]=next
    batch.quad([back,floor,z],[x+.095,floor,z],[u+.095,floor,d],[back,floor,d],deckShade,top,20,0,5,z-d)
    batch.quad([x+.027,ceiling,z],[back,ceiling,z],[back,ceiling,d],[u+.027,ceiling,d],parkingShade,down,6)
    batch.quad([back,floor,z],[back,floor,d],[back,ceiling,d],[back,ceiling,z],wallShade,[1,0,0],21,1)
    pave([[x+.026,z],[x+.185,z],[u+.185,d],[u+.026,d]],.188,new Color('#5e605b'),6)
  }
  for (const [index,[x,z]] of [kuLanguageParkingFront[0],kuLanguageParkingFront.at(-1)!].entries()) {
    const side=index===0 ? -1 : 1
    batch.quad([x,floor,z],[back,floor,z],[back,ceiling,z],[x,ceiling,z],wallShade,[0,0,side],21,1)
  }
  for (const [x,z] of kuLanguageParkingPosts) {
    const post=new Wall(batch,[x+.22,floor,z-.22],[x+.22,floor,z+.22],[1,0,0],ceiling-floor)
    post.fixture(0,.44,0,ceiling-floor,-.44,0,cladding,21,1)
    post.signFace(notice,.34,.26,.22,1.36,.01)
  }
  for(const [,z] of kuLanguageParkingPosts) {
    tube(batch,[back+1.17,ceiling-.102,z],[back+2.10,ceiling-.102,z],.029,lamp,.029,7)
  }
}

const rail = new Color('#afb6b4')
const bridgeDeck = new Color('#884644')
const girder = new Color('#737b79')
const concrete = new Color('#a4a5a0')
const crossingRed = new Color('#995551')
const curbYellow = new Color('#d7a936')
const busGreen = new Color('#5d9e3f')
const busFrame = new Color('#3d453a')
const up: Normal = [0,1,0]

export function kuLanguageBridgeMesh(batch:GeometryBatch,geo:Geography) {
  const terrain = (x:number,z:number)=>geo.meshHeight(x,z)
  const decks = kuLanguageBridgeDecks(terrain)
  const half = kuLanguageBridgeWidth/2
  const at = (u:number,v:number,y:number):Vertex => {
    const [x,z] = kuLanguageBridgePoint(u,v)
    return [x,y,z]
  }
  const start = kuLanguageBridgePoint(0)
  const end = kuLanguageBridgePoint(1)
  const tx = end[0]-start[0], tz = end[1]-start[1]
  let higher = decks[0].y
  for (const {near,far,y} of decks) {
    batch.quad(at(near,-half,y),at(far,-half,y),at(far,half,y),at(near,half,y),bridgeDeck,up,20,0,far-near,half*2)
    if (higher>y) batch.quad(at(near,-half,y),at(near,half,y),at(near,half,higher),at(near,-half,higher),
      bridgeDeck,[-tx,0,-tz],6)
    for (const side of [-1,1]) {
      const v = side*half
      batch.quad(at(near,v,y-.22),at(far,v,y-.22),at(far,v,y),at(near,v,y),girder,[-tz*side,0,tx*side],6)
    }
    higher = y
  }

  const stairEnd = decks.at(-1)!.near
  const stairTop = decks[0].y
  const endY = kuLanguageDoorLevel
  for (const side of [-1,1]) {
    const v = side*half
    for (const [near,far,from,to] of [
      [0,decks[0].far,stairTop,stairTop],[decks[0].far,stairEnd,stairTop,endY],
      [stairEnd,kuLanguageBridgeSpan,endY,endY],
    ]) {
      const normal:Normal = [-tz*side,0,tx*side]
      const a = at(near,v,from), b = at(far,v,to)
      const frame = new Wall(batch,a,[b[0],from,b[2]],normal,1.2)
      const count = Math.ceil((far-near)/1.46)
      for (let i=0;i<=count;i++) {
        const u = (far-near)*i/count
        const rise = (to-from)*i/count
        frame.fixture(u-.033,u+.033,rise-.055,rise+1.02,-.042,.042,rail)
      }
      for (const y of [.40,.71,1.02]) {
        batch.quad(at(near,v,from+y-.034),at(far,v,to+y-.034),at(far,v,to+y),at(near,v,from+y),rail,normal,6)
        batch.quad(at(far,v,to+y-.034),at(near,v,from+y-.034),at(near,v,from+y),at(far,v,to+y),
          rail,[tz*side,0,-tx*side],6)
      }
    }
  }

  for (const station of [6.1,10.8,16.1]) {
    const [x,z] = kuLanguageBridgePoint(station)
    const y = terrain(x,z)
    const deck = decks.find(({far})=>station<far)!
    if (deck.y-y>.27) {
      const frame = new Wall(batch,[x-.18,y,z],[x+.18,y,z],[0,0,1],deck.y-y)
      frame.fixture(0,.36,0,deck.y-y-.14,-.18,.18,girder)
    }
  }
}

type Pave = (outline:[number,number][],lift:number,tint:Color,kind:number)=>void
export function kuLawRearStreet(batch:GeometryBatch,glazingBatch:GeometryBatch,geo:Geography,pave:Pave,stopSigns:readonly [number,number,number]) {
  const roadRect = (start:number,end:number,near:number,far:number,lift:number,tint:Color,kind:number) =>
    pave([roadPoint(start,near),roadPoint(end,near),roadPoint(end,far),roadPoint(start,far)],lift,tint,kind)
  roadRect(-2.0,2.0,-3.17,3.17,.213,crossingRed,4)
  for (let i=0;i<9;i++) {
    const at = -2.98+i*.70
    roadRect(-1.56,1.56,at,at+.38,.236,parkingPaint,5)
  }
  roadRect(-9.64,9.8,-5.62,-3.18,.258,concrete,8)
  roadRect(-1.54,1.54,-3.81,-3.21,.279,curbYellow,8)
  roadRect(-1.48,1.48,3.2,3.73,.278,curbYellow,8)

  const height = (along:number,across:number)=>geo.meshHeight(...roadPoint(along,across))+.26
  const point = (along:number,across:number,y:number):Vertex => {
    const [x,z]=roadPoint(along,across)
    return [x,y,z]
  }
  const roadsideNormal = kuLawRoadNormal
  // The guard rail ends before the pedestrian landing and continues east of it.
  for (const [begin,end] of kuLawGuardRail) {
    const sections = Math.ceil((end-begin)/1.6)
    for (let i=0;i<sections;i++) {
      const a = begin+(end-begin)*i/sections, b = begin+(end-begin)*(i+1)/sections
      const y1 = height(a,kuLawGuardRailAcross), y2 = height(b,kuLawGuardRailAcross)
      for (const [depth,rise] of [[.055,.50],[.1,.60],[.06,.69]]) {
        batch.quad(point(a,kuLawGuardRailAcross+depth,y1+rise-.045),point(b,kuLawGuardRailAcross+depth,y2+rise-.045),
          point(b,kuLawGuardRailAcross+depth,y2+rise+.045),point(a,kuLawGuardRailAcross+depth,y1+rise+.045),rail,roadsideNormal,6)
      }
      const start = point(a,kuLawGuardRailAcross,y1), next = point(b,kuLawGuardRailAcross,y1)
      const post = new Wall(batch,start,next,roadsideNormal,.72)
      post.fixture(-.045,.045,0,.70,-.06,.05,girder)
    }
  }

  const {width}=kuLanguageBusStop
  const rect=(l:number,r:number,n:number,f:number)=>
    [kuLanguageStopPoint(l,n),kuLanguageStopPoint(r,n),kuLanguageStopPoint(r,f),kuLanguageStopPoint(l,f)]
  pave(rect(-.82,width+.82,-.75,1.80),.199,concrete,8)
  const orange=new Color('#b46b42')
  const y=geo.meshHeight(...kuLanguageStopPoint(width*.5,.10))+.215
  const at=(u:number,d:number,y:number):Vertex=>{
    const [x,z]=kuLanguageStopPoint(u,d)
    return [x,y,z]
  }
  const shelter = new Wall(batch,at(0,0,y),at(width,0,y),[.06,0,.9982],2.62)
  const middle=width*.51
  for (const u of [.035,middle,width-.052]) {
    shelter.fixture(u-.042,u+.042,-.16,2.24,-.077,.072,busFrame)
  }
  for (const [i,[left,right]] of [[.075,middle-.056],[middle+.052,width-.084]].entries()) {
    shelter.translucentPane(glazingBatch,left,right,.43,1.81,new Color('#a1b6a5'),.017,.24)
    shelter.fixture(left,right,1.81,2.17,-.051,.054,busFrame)
    shelter.signFace(stopSigns[i],right-left-.035,.294,(left+right)*.5,1.99,.060)
    const seat=i===0 ? .511 : .455
    shelter.fixture(left-.048,right+.042,seat-.056,seat,.05,.71,orange)
    for (const u of [left,right]) shelter.fixture(u-.037,u+.037,-.085,seat-.055,.16,.69,busFrame)
    shelter.fixture(left+.17,left+(i===0 ? .56 : .78),i===0 ? 1.02 : 1.04,i===0 ? 1.66 : 1.33,.019,.023,
      new Color(i===0 ? '#7d8998' : '#e5e7dd'))
  }
  shelter.ramp(-.32,width+.27,-.48,1.48,2.195,2.57,busFrame)
  for(const u of [-.32,middle,width+.27]) {
    tube(batch,at(u,-.48,y+2.195),at(u,1.48,y+2.57),.037,busFrame,.037,7)
  }
  for(let d=-.41;d<1.48;d+=.105) {
    const rise=2.195+(d+.48)*.375/1.96
    tube(batch,at(-.32,d,y+rise-.028),at(width+.27,d,y+rise-.028),.011,stringer,.011,5)
  }
  shelter.fixture(width+.056,width+.242,-.19,2.80,-.016,.176,busGreen)
  shelter.fixture(width+.059,width+.240,2.79,3.14,-.016,.176,new Color('#6baf56'))
  shelter.signFace(stopSigns[2],.164,.266,width+.15,2.96,.18)
}
