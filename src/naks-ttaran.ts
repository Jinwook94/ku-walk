import { Color } from 'three'
import type { Wall } from './gwanak-facades'
import type { GeometryBatch, Normal } from './meshes'

const concrete=new Color('#a7a8a5'), ceiling=new Color('#969994'), polish=new Color('#b0b0ad')
const steel=new Color('#b1b7ba'), darkSteel=new Color('#5c6263'), acrylic=new Color('#59615e')
const mirror=new Color('#9caeaa'), curtain=new Color('#e1e0dc'), folds=new Color('#c8c8c5')
const lamp=new Color('#f2f1e9'), blue=new Color('#9eb9cb'), graphite=new Color('#373a3b')
const floor=3.42, soffit=5.89, interior=42, down:Normal=[0,-1,0]

function stylingStation(wall:Wall,glazing:GeometryBatch,x:number,depth:number) {
  wall.fixture(x-.35,x+.36,floor,soffit,depth-.62,depth,concrete,interior)
  wall.fixture(x-.282,x+.283,floor+.86,floor+2.04,depth,depth+.035,darkSteel,interior)
  wall.glass(x-.251,x+.251,floor+.889,floor+2.011,mirror,0,depth+.039,.06)
  wall.fixture(x-.36,x+.359,floor+.744,floor+.797,depth,depth+.287,steel,interior)
  const seat=depth+.83
  wall.round(x,seat,floor+.012,floor+.041,.225,.221,darkSteel,steel,interior)
  wall.round(x,seat,floor+.039,floor+.423,.036,.035,steel,steel,interior)
  wall.fixture(x-.215,x+.215,floor+.413,floor+.464,seat-.194,seat+.189,acrylic,interior)
  wall.translucentPane(glazing,x-.212,x+.213,floor+.452,floor+.874,acrylic,seat+.175,.41)
  for(const hand of [x-.249,x+.249]){
    wall.fixture(hand-.023,hand+.025,floor+.598,floor+.64,seat-.203,seat+.173,steel,interior)
    for(const bracket of [seat-.164,seat+.122]){
      wall.fixture(hand-.014,hand+.014,floor+.46,floor+.602,bracket-.018,bracket+.018,darkSteel,interior)
    }
  }
}

function reception(wall:Wall,x:number) {
  const back=-2.36,front=-1.65
  wall.fixture(x-.66,x+.66,floor,floor+.91,back,front,steel,interior)
  wall.fixture(x-.705,x+.705,floor+.904,floor+.981,back-.042,front+.048,curtain,interior)
  for(let u=x-.638;u<x+.65;u+=.044){
    wall.round(u,front-.006,floor+.061,floor+.908,.025,.025,steel,darkSteel,interior)
  }
  const d=back+.204
  wall.round(x+.407,d,floor+.98,floor+1.162,.017,.014,steel,steel,interior)
  wall.round(x+.407,d,floor+1.16,floor+1.214,.107,.094,blue,blue,interior)
  wall.round(x+.407,d,floor+1.211,floor+1.258,.096,.034,blue,blue,interior)
}

export function ttaranInterior(wall:Wall,glazing:GeometryBatch,left:number,right:number) {
  const back=-5.77, width=right-left
  wall.deck(left,right,floor,back,.032,polish,interior)
  wall.deck(left,right,soffit,back,.032,ceiling,interior,down)
  wall.surface(left,right,floor,soffit,concrete,back,interior)
  wall.side(left,floor,soffit,back,.032,1,concrete,interior)
  wall.side(right,floor,soffit,back,.036,-1,concrete,interior)
  wall.fixture(left+.076,left+width*.255,floor,soffit,back,-3.54,concrete,interior)
  for(const fraction of [.345,.543,.737,.907]){
    stylingStation(wall,glazing,left+width*fraction,-4.32)
  }
  reception(wall,left+width*.175)
  const service=right-.788
  wall.fixture(service-.285,service+.297,floor,floor+.871,-2.76,-2.28,graphite,interior)
  for(const y of [.295,.53,.853]){
    wall.fixture(service-.31,service+.319,floor+y,floor+y+.041,-2.81,-2.25,darkSteel,interior)
  }

  for(const [from,to] of [[.018,.154],[.744,.837],[.918,.988]]){
    const start=left+width*from,end=left+width*to
    wall.fixture(start,end,5.432,5.477,-.343,-.281,steel,interior)
    for(let u=start;u<end-.022;u+=.060){
      wall.fixture(u,Math.min(end,u+.055),floor+.10,5.416,-.331,-.288,curtain,interior)
      wall.surface(u,u+.019,floor+.117,5.410,folds,-.282,interior)
    }
  }

  for(const d of [-1.04,-2.91,-4.75]){
    wall.deck(left+.22,right-.16,soffit-.124,d-.042,d+.042,graphite,interior,down)
    wall.deck(left+.24,right-.18,soffit-.128,d-.016,d+.017,lamp,34,down)
  }
  for(const x of [left+width*.316,right-.42]){
    wall.deck(x-.024,x+.024,soffit-.13,-4.75,-1.04,lamp,34,down)
  }
  const duct=wall.segment([left+.48,-.77],[left+.48,-3.26],soffit-.232)
  duct.fixture(.0,duct.width,-.071,.12,-.103,.103,steel,interior)
  for(let d=.12;d<duct.width;d+=.181){
    duct.fixture(d-.013,d+.012,-.079,.123,-.112,.112,darkSteel,interior)
  }
}
