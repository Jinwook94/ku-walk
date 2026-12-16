import { Color } from 'three'
import type { Geography } from './geo'
import type { Wall } from './gwanak-facades'
import type { GeometryBatch, Normal } from './meshes'
import {
  mammothCafe, mammothCounter, mammothFloor, mammothNormal,
  mammothStair, mammothTable, mammothUpper, mammothWidth,
} from './ku-mammoth-layout'

export const kuMammothSigns = [
  { artwork: 'kuMammothCoffee', text: 'MAMMOTH COFFEE', background: '#e8dfcc', ink: '#a9a4d5', width: 3.28, height: .57 },
  { text: '다정소반', caption: '일본가정식', background: '#2a2827', ink: '#e8ded5', width: 2.41, height: .26 },
  { text: '다정소반', caption: '2F', background: '#eee4de', ink: '#67595b', width: .41, height: .35 },
  { text: '아메리카노', caption: '₩1,400', background: '#d9c9cf', ink: '#442f38', width: .31, height: .67 },
  { text: '다정소반', caption: '일본가정식 · 2F', background: '#353437', ink: '#ebdfd0', width: .40, height: .74 },
  { artwork: 'kuDarlingAddress', text: '7', caption: '고려대로27길', background: '#294269', ink: '#f4f1e8', width: .20, height: .14 },
] as const

const paint = (hex: string) => new Color(hex)
const granite = paint('#ada7a0')
const stairStone = paint('#75716a')
const stairRail = paint('#45413c')
const mortar = paint('#807c75')
const trim = paint('#eee9dd')
const black = paint('#292b2b')
const glass = paint('#637e87')
const frosting = paint('#7d9497')
const oak = paint('#af8757')
const interior = paint('#e3d3b5')
const cabinet = paint('#b69f77')
const pendant = paint('#f7dbab')
const down: Normal = [0,-1,0]

function makeStairs(wall: Wall, base: number) {
  const {left,right,start,run,count,rise} = mammothStair
  for (let i=0; i<count; i++) {
    const near = start + run * i
    const level = base + (i + 1) * rise
    wall.deck(left,right,level,-near-run,-near,stairStone,21)
    wall.surface(left,right,level-rise,level,stairStone,-near,21,2.9)
    wall.surface(left,right,level-.025,level,mortar,-near+.003,6)
    if (i%3 === 0) wall.fixture(right-.07,right-.04,level,level+.78,-near-.035,-near,stairRail)
  }
  const side = wall.segment([right-.054,-start],[right-.054,-(start+run*count)])
  side.face([[0,base+.79],[side.width,base+mammothUpper+.79],
    [side.width,base+mammothUpper+.833],[0,base+.833]],0,stairRail)
  wall.deck(left,right,base+mammothUpper,-5.55,-(start+run*count),stairStone,21)
  wall.fixture(right,1.69,base,base+2.76,-5.58,-.03,granite,21,2.9)
  wall.surface(left,right,base+mammothUpper,base+5.69,interior,-5.55,6)
}

export function kuMammothWall(wall: Wall, geo: Geography, bottom: number, sign: number, glazing?: GeometryBatch) {
  const {width:w,height:h,normal} = wall
  const front = normal[0]*mammothNormal[0] + normal[2]*mammothNormal[1] > .98 && Math.abs(w-mammothWidth)<.16
  if (!front) {
    wall.surface(0,w,0,h,granite,0,21,2.9)
    wall.fixture(0,w,h-.17,h,0,.09,mortar,21,2.9)
    return
  }
  const pane = (face: Wall, left: number, right: number, floor: number, lintel: number, depth: number, smoke: number, tint = glass) => {
    if (glazing) face.translucentPane(glazing,left,right,floor,lintel,tint,depth,smoke)
    else face.glass(left,right,floor,lintel,tint,1,depth,.72)
  }
  const base = mammothFloor((x,z) => geo.meshHeight(x,z))-bottom
  const hall = mammothStair
  const cafe = mammothCafe
  const transom = base+2.49
  const upper = base+mammothUpper
  const high = Math.min(h-.43,base+5.66)
  for (const [l,r] of [[0,hall.left],[hall.right,cafe.left],[cafe.right,w]]) wall.fixture(l,r,0,high,-.036,.10,granite,21,2.9)
  wall.fixture(0,w,h-.56,h-.05,-.025,.37,granite,21,2.9)
  wall.fixture(0,w,h-.08,h+.013,0,.40,mortar,21,2.9)
  for (let u=.64;u<w-.06;u+=.64) {
    wall.surface(u-.005,u+.005,transom,upper+.073,mortar,.186,6)
    wall.surface(u-.005,u+.005,h-.55,h-.105,mortar,.372,6)
  }
  wall.fixture(0,w,transom,upper+.075,0,.184,granite,21,2.9)
  wall.fixture(cafe.left-.03,w-.02,transom-.12,upper+.080,.13,.235,trim)
  wall.fixture(cafe.left+.058,cafe.right,transom+.175,transom+.277,.236,.287,black)
  wall.signFace(sign,cafe.right-cafe.left-.08,.405,(cafe.left+cafe.right)*.5,transom+.212,.293)
  wall.fixture(1.79,4.10,h-.36,h-.119,.372,.419,black)
  wall.signFace(sign+1,2.25,.201,2.94,h-.234,.425)
  const blade = wall.segment([.166,.091],[.166,.49])
  blade.fixture(.014,.395,upper+.385,upper+.75,-.105,.102,trim)
  blade.signFace(sign+2,.37,.33,.202,upper+.565,.109)
  blade.signFace(sign+2,.37,.33,.202,upper+.565,-.111,false,true)
  wall.signFace(sign+5,.15,.15,.14,base+1.34,.109)

  wall.deck(hall.left,cafe.left,base,-5.55,.62,stairStone,20)
  wall.deck(cafe.left,cafe.right,base,0,.62,stairStone,20)
  wall.deck(cafe.left,cafe.right,base,-5.55,-cafe.back,stairStone,20)
  for (const y of [base+2.25,transom-.028]) wall.surface(hall.left,hall.right,y,y+.028,black,.098,6)
  pane(wall,hall.left+.03,hall.right-.03,base+2.28,transom-.028,.092,.25)
  for (const [u,v] of [[hall.left,-.64],[hall.right,.34]]) {
    const leaf = wall.segment([u,.026],[u+(v>0?-.10:.23),v])
    pane(leaf,.02,leaf.width-.013,base+.034,base+2.22,0,.15)
    for (const x of [0,leaf.width-.022]) leaf.fixture(x,x+.021,base,base+2.24,-.011,.016,black)
    leaf.fixture(leaf.width-.048,leaf.width-.023,base+.91,base+1.27,.02,.055,trim)
  }
  makeStairs(wall,base)

  const doorLeft = cafe.door-cafe.span/2
  const doorRight = cafe.door+cafe.span/2
  for (const u of [cafe.left,doorLeft,doorRight,cafe.right]) wall.fixture(u-.024,u+.024,base,transom,-.016,.106,trim)
  for (const y of [base,transom-.071]) wall.fixture(cafe.left,cafe.right,y,y+.049,-.012,.102,trim)
  pane(wall,cafe.left+.027,doorLeft-.025,base+.045,transom-.068,.053,.21)
  pane(wall,doorRight+.027,cafe.right-.025,base+.045,transom-.068,.053,.21)
  for (const [a,b] of [[cafe.door-.83,doorLeft],[doorRight,cafe.door+.85]]) {
    pane(wall,a,b,base+.041,transom-.080,.025,.13)
    wall.fixture(a,a+.023,base,transom-.080,.018,.047,trim)
    wall.fixture(b-.021,b,base,transom-.080,.018,.047,trim)
  }
  wall.signFace(sign+3,.28,.67,cafe.left+.23,base+.64,.27)
  wall.signFace(sign+4,.35,.73,hall.left+.30,base+.67,.26)
  wall.deck(cafe.left,cafe.right,base,-cafe.back,0,interior,20)
  wall.deck(cafe.left,cafe.right,base+2.59,-cafe.back,0,interior,6,down)
  wall.surface(cafe.left,cafe.right,base,base+2.59,cabinet,-cafe.back,6)
  wall.fixture(cafe.right,cafe.right+.035,base,base+2.6,-cafe.back,0,interior)
  for (const {left,right,near,far} of [mammothCounter,mammothTable]) {
    wall.fixture(left,right,base+.14,base+.91,-far,-near,cabinet)
    wall.fixture(left-.024,right+.025,base+.91,base+.974,-far-.036,-near+.032,oak)
  }
  for (const [u,d] of [[2.05,3.14],[2.49,3.12],[2.84,3.17],[3.16,3.17]]) {
    wall.fixture(u-.12,u+.12,base+1.25,base+1.40,-d-.10,-d+.04,black)
    wall.surface(u-.104,u+.107,base+1.27,base+1.383,pendant,-d+.044,6)
  }

  const upperLanding = hall.start + hall.run * hall.count
  wall.deck(hall.right,cafe.right,upper,-5.55,0,oak,20)
  wall.deck(hall.left,hall.right,upper,-hall.start,0,oak,20)
  wall.fixture(hall.right-.033,hall.right+.024,upper+.89,upper+.93,-upperLanding,-hall.start,stairRail)
  for (const d of [hall.start,2.19,3.50,upperLanding]) {
    wall.fixture(hall.right-.032,hall.right+.011,upper,upper+.92,-d-.023,-d+.021,stairRail)
  }
  wall.deck(hall.left,cafe.right,high,-4.88,0,interior,6,down)
  wall.surface(hall.left,cafe.right,upper,high,interior,-5.55,6)
  for (const [left,right] of [[hall.left,1.53],[1.74,cafe.right]]) {
    wall.fixture(left-.03,right+.03,high-.051,high+.04,-.04,.041,black)
    const divisions = left<1 ? 2 : 3
    for (let j=0;j<=divisions;j++) {
      const u = left + (right-left)*j/divisions
      wall.fixture(u-.018,u+.018,upper,high,0,.043,black)
    }
    const frostTop = left<1 ? upper+.34 : upper+.94
    pane(wall,left,right,frostTop,high-.041,.029,.19)
    pane(wall,left,right,upper+.019,frostTop,.029,.78,frosting)
  }
  for (const [a,b] of [[.39,1.45],[1.78,2.63],[2.91,3.66],[3.83,4.56]]) {
    wall.fixture(a,b,upper+.72,upper+.765,-.94,-.38,oak)
    wall.fixture((a+b)/2-.027,(a+b)/2+.027,upper,upper+.73,-.73,-.56,black)
    wall.fixture(a+.14,a+.29,upper+.765,upper+.94,-.60,-.49,interior)
    wall.fixture((a+b)/2-.009,(a+b)/2+.009,high-.33,high,-.79,-.77,black)
    wall.fixture((a+b)/2-.045,(a+b)/2+.045,high-.424,high-.33,-.823,-.742,pendant)
  }
}
