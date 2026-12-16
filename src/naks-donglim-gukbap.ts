import { Color } from 'three'
import type { Wall } from './gwanak-facades'
import type { GeometryBatch, Normal } from './meshes'
import { donglimGukbap as shop } from './naks-shop-layout'

const brown=new Color('#693e34'), walnut=new Color('#59402e'), wood=new Color('#927353')
const cloth=new Color('#373637'), stripe=new Color('#7e7776'), frame=new Color('#383634')
const glass=new Color('#a1a3a0'), cream=new Color('#dfd7c5'), tile=new Color('#aca79a')
const lamp=new Color('#f8dfb6'), chrome=new Color('#8d9491'), black=new Color('#303330')
const down:Normal=[0,-1,0]
const interior=42

export function donglimGukbap102(wall:Wall,offset:number,glazing?:GeometryBatch) {
  const w=wall.width
  const l=w*shop.left,r=w*shop.right,a=w*shop.doorLeft,b=w*shop.doorRight
  const floor=shop.floor, head=2.72, frontDepth=.69
  wall.fixture(l-.153,l+.116,.12,3.94,-.035,.153,brown,21,.85)
  wall.fixture(r-.122,r+.148,.12,3.94,-.035,.156,brown,21,.85)
  wall.fixture(l-.179,r+.187,3.17,3.97,.035,.257,brown,21,.82)
  wall.fixture(l-.215,r+.224,3.86,3.982,.11,.43,brown)
  wall.naksSign('naksDonglimGukbap',offset,l+(r-l)*.414,3.548,.275)
  wall.naksSign('naksDonglimGukbapKinds',offset,l+(r-l)*.862,3.553,.270)

  wall.shopAwning(l+.004,r-.018,3.167,2.847,frontDepth+.02,cloth,frame,stripe)
  for(const u of [l+.23,l+(r-l)*.37,l+(r-l)*.64,r-.24]) {
    wall.fixture(u-.071,u+.071,3.823,3.867,.277,.35,lamp,34)
  }

  wall.deck(l,r,floor,0,frontDepth+.10,tile,20)
  wall.fixture(l+.015,r-.015,floor-.04,floor+.014,frontDepth+.12,frontDepth+.20,frame)
  windowPanels(wall,glazing,l+.106,a,b,r-.107,floor,head,frontDepth)
  windowPanels(wall,glazing,l+.084,a,b,r-.085,floor,head,.041)
  const door=b+.019
  wall.side(door,floor+.041,head-.03,-.78,.025,-1,glass,22,.52)
  for(const y of [floor+.02,head-.039]) wall.fixture(door-.019,door+.021,y,y+.030,-.80,.043,frame)
  wall.fixture(door-.023,door+.028,floor,head,-.806,-.773,frame)
  wall.fixture(door-.049,door+.083,1.033,1.234,-.749,-.718,chrome)
  wall.naksSign('naksDonglimGukbapPoster',offset,l+(a-l)*.50,1.418,.104)
  diningRoom(wall,offset,l,r)
}

function windowPanels(wall:Wall,glazing:GeometryBatch|undefined,l:number,a:number,b:number,r:number,floor:number,head:number,depth:number) {
  for(const [from,to] of [[l,a],[b,r]]) {
    const middle=(from+to)*.5
    for(const u of [from,middle,to]) wall.fixture(u-.018,u+.017,floor,head,depth-.025,depth+.028,frame)
    for(const y of [floor+.013,1.09,head-.04]) {
      wall.fixture(from,to,y,y+.027,depth-.025,depth+.027,frame)
    }
    if(glazing) wall.translucentPane(glazing,from+.018,to-.018,floor+.043,head-.045,glass,depth,.24)
  }
  wall.fixture(a,b,head-.047,head+.040,depth-.023,depth+.024,frame)
}

function diningRoom(wall:Wall,offset:number,l:number,r:number) {
  const {floor,soffit,depth,tables,selfBar,kitchen}=shop
  const w=wall.width
  wall.deck(l,r,floor,-depth,0,tile,20)
  wall.deck(l,r,soffit,-depth,.091,cream,interior,down)
  for(const [u,facing] of [[l+.01,1],[r-.01,-1]]) {
    wall.side(u,floor,soffit,-depth,.09,facing,cream,interior)
    wall.side(u+.004*facing,soffit-.077,soffit,-depth,.08,facing,walnut,interior)
    wall.side(u+.004*facing,floor+.013,floor+.068,-depth,.08,facing,tile,20)
  }
  wall.surface(l,r,floor,soffit,cream,-depth,interior)
  wall.surface(l,r,floor+.91,2.93,cream,-kitchen.near,interior)
  wall.sideSign('naksDonglimGukbapWallPoster',offset,l+.026,-3.50,1.985,1)
  wall.sideSign('naksDonglimGukbapMenu',offset,r-.027,-7.25,2.06,-1)
  for(const v of [-1.82,-3.46,-5.13,-6.80,-8.45,-10.07]) {
    wall.fixture(l+.38,r-.37,soffit-.045,soffit-.013,v-.030,v+.030,frame)
    for(const u of [l+.53,(l+r)*.5,r-.55]) {
      wall.round(u,v,soffit-.201,soffit-.093,.045,.049,lamp,cream,34)
    }
  }
  for(const v of [-2.84,-6.94]) {
    wall.fixture(l+.019,l+.236,2.43,2.53,v-.084,v+.086,chrome)
    wall.round(l+.212,v,2.37,2.54,.068,.119,cream,chrome,interior)
  }
  for(const {left,right,near,far} of tables) {
    const u=(left+right)*w*.5, v=-(near+far)*.5
    wall.fixture(u-.411,u+.414,floor+.710,floor+.767,v-.427,v+.427,wood,interior)
    for(const x of [u-.345,u+.347]) {
      wall.fixture(x-.018,x+.018,floor,floor+.72,v-.375,v-.325,black)
      wall.fixture(x-.018,x+.018,floor,floor+.72,v+.323,v+.375,black)
    }
    for(const z of [v-.67,v+.67]) {
      wall.fixture(u-.197,u+.199,floor+.397,floor+.453,z-.157,z+.161,black)
      const back=z+(z<v ? -.150 : .150)
      for(const x of [u-.18,u+.18]) wall.fixture(x-.018,x+.018,floor,floor+.847,back-.018,back+.022,walnut)
      for(const h of [.59,.705,.819]) wall.fixture(u-.189,u+.190,floor+h,floor+h+.050,back-.018,back+.022,wood,interior)
    }
    wall.round(u-.245,v-.22,floor+.77,floor+.905,.043,.053,chrome,cream,interior)
    wall.round(u+.21,v+.24,floor+.77,floor+.809,.09,.088,chrome,cream,interior)
  }
  const sl=w*selfBar.left,sr=w*selfBar.right
  wall.fixture(sl,sr,floor,floor+.929,-selfBar.far,-selfBar.near,chrome)
  for(const [index,ink] of ['#944732','#596c44','#bd5932'].entries()) {
    const u=sl+.23+index*.38
    wall.fixture(u-.145,u+.144,floor+.925,floor+.959,-10.96,-10.51,new Color(ink),interior)
  }
  wall.fixture(w*.229,w*.283,floor,2.39,-11.87,-11.24,chrome)
  wall.surface(w*.231,w*.278,.69,2.26,new Color('#7d96a1'),-11.231,22,.79)
}
