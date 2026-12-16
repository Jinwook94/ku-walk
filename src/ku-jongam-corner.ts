import { Color } from 'three'
import { Wall } from './gwanak-facades'
import type { GeometryBatch, Normal, Vertex } from './meshes'
import {
  jongamCornerPoint, jongamGs, jongamRuru, ruruFixtures, stationGsFixtures,
} from './ku-jongam-corner-layout'

const limestone = new Color('#bcc2c2')
const panels = new Color('#929daa')
const seams = new Color('#68747f')
const brick = new Color('#976a57')
const black = new Color('#2f3736')
const frame = new Color('#57646a')
const aluminum = new Color('#b3b6ad')
const glass = new Color('#50696d')
const shade = new Color('#737a76')
const tile = new Color('#a6a097')
const sidewalk = new Color('#9a8986')
const tactile = new Color('#c5a45f')
const cream = new Color('#ddd4bd')
const oak = new Color('#7d5635')
const ceiling = new Color('#e0ded0')
const lamp = new Color('#ffe2a2')
const freezer = new Color('#9aa4a1')
const blue = new Color('#3e80a0')
const up:Normal=[0,1,0]
const paint = ['#a64331','#d6b731','#30587a','#547650','#ddd3b0','#793f46','#b87e35'].map(value=>new Color(value))

type Store = typeof jongamGs
function shopFrame(batch:GeometryBatch,store:Store) {
  const point=(u:number,d:number,y:number):Vertex=>{
    const [x,z]=jongamCornerPoint(store,u,d)
    return [x,y+store.front.base,z]
  }
  const {ax,az}=store.front
  const wall=new Wall(batch,point(0,0,0),point(1,0,0),[-az,0,ax],13.8)
  const box=(left:number,right:number,near:number,far:number,lo:number,hi:number,tint:Color,kind=6)=>
    wall.fixture(left,right,lo,hi,-far,-near,tint,kind)
  const deck=(left:number,right:number,near:number,far:number,y:number,tint:Color,kind=6)=>
    wall.deck(left,right,y,-far,-near,tint,kind,up)
  return {wall,box,deck,point}
}

function tilePanels(wall:Wall,left:number,right:number,low:number,high:number,step:number,vertical=false) {
  const pigment=vertical ? panels : limestone
  wall.surface(left,right,low,high,pigment,0,vertical ? 6 : 21)
  if(vertical) {
    for(let u=left+step;u<right;u+=step) wall.surface(u,u+.022,low,high,seams,.014,6)
  } else {
    for(let y=low+step;y<high;y+=step) wall.surface(left,right,y,y+.022,seams,.014,6)
  }
}

function pairedWindow(wall:Wall,l:number,r:number,b:number,t:number,depth=.035) {
  wall.fixture(l-.065,r+.065,b-.07,t+.072,depth-.05,depth+.011,frame)
  wall.glass(l,r,b,t,glass,2,depth+.034,.82)
  wall.fixture((l+r)*.5-.022,(l+r)*.5+.022,b,t,depth+.029,depth+.063,aluminum)
  wall.fixture(l,r,b+(t-b)*.36,b+(t-b)*.36+.035,depth+.031,depth+.070,frame)
  wall.fixture(l-.09,r+.09,b-.055,b-.015,depth+.016,depth+.113,aluminum)
}

export function jongamCornerBuilding(batch:GeometryBatch,outline:number[],store:Store,labels:number) {
  const {wall,box,deck}=shopFrame(batch,store)
  const gs=store===jongamGs
  const height=gs ? 11.50 : 13.50
  const w=store.length
  // The polygon is clockwise. The short west edge is replaced by the measured storefront.
  for(let i=0;i<outline.length;i+=2) {
    const j=(i+2)%outline.length
    const x=outline[i],z=outline[i+1],u=outline[j],v=outline[j+1]
    if(x<92 && u<92) continue
    const length=Math.hypot(u-x,v-z)
    if(length<.25) continue
    const side=new Wall(batch,[x,store.front.base,z],[u,store.front.base,v],[-(v-z)/length,0,(u-x)/length],height)
    tilePanels(side,0,length,-.62,gs ? 8.65 : height,.76)
    if(gs) tilePanels(side,0,length,8.65,height,.61,true)
    if(length>7) for(let y=3.94;y<height-1.20;y+=2.86) {
      for(let j=1.34;j<length-1.5;j+=2.71) {
        pairedWindow(side,j,Math.min(j+1.08,length-.22),y,y+1.24)
      }
    }
    if(gs && side.normal[2]>.92 && length>4 && Math.min(x,u)<93) pairedWindow(side,.30,1.48,4.0,10.86,.064)
    side.fixture(0,length,height-.07,height+.086,-.11,.14,gs ? panels : limestone)
  }
  deck(0,w,0,16.65,height,gs ? panels : limestone)
  deck(.14,w-.14,1.1,16.55,height+.10,shade,21)
  if(gs) {
    tilePanels(wall,0,w,3.05,8.18,.74)
    tilePanels(wall,0,w,8.18,height,.62,true)
    wall.fixture(0,w,height-.054,height+.072,-.10,.13,panels)
    for(const y of [3.36,5.86,8.30]) {
      wall.fixture(2.34,7.81,y-.11,y+1.92,-.06,.045,brick,21,2)
      pairedWindow(wall,2.56,3.50,y+.10,y+1.74,.09)
      pairedWindow(wall,3.69,5.16,y+.19,y+1.76,.09)
      wall.fixture(5.29,7.73,y+.90,y+.998,.045,.09,aluminum)
    }
    pairedWindow(wall,3.63,5.76,10.57,10.99,.060)
    wall.signFace(labels+2,2.46,.42,1.54,5.28,.071)
    for(const [i,u] of [2.58,5.67,6.94].entries()) {
      box(u-.081,u+.086,2.98,3.19,height,height+1.25,frame)
      if(i>0) box(u-.13,u+.131,3.07,3.21,height+.27,height+1.16,limestone)
    }
  } else {
    tilePanels(wall,0,3.20,2.99,10.66,.68)
    tilePanels(wall,3.20,w,2.99,height,.69)
    wall.fixture(3.18,w,height-.15,height+.11,-.10,.15,limestone)
    for(let y=3.4;y<10.39;y+=.27) wall.fixture(.20,1.72,y,y+.114,-.055,.126,shade)
    for(const y of [3.35,5.40,7.48,9.55]) pairedWindow(wall,3.26,5.18,y,y+1.93,.082)
    for(const y of [4.25,7.35,10.58]) pairedWindow(wall,7.88,8.93,y,y+.78,.051)
    pairedWindow(wall,.48,2.98,8.94,10.35,.061)
    box(.07,3.20,.68,6.74,10.61,10.84,limestone)
    wall.ramp(.10,3.39,-2.33,.49,10.89,11.89,panels)
    wall.fixture(.08,3.34,11.83,11.98,.44,.51,frame)
    for(const u of [.19,1.43,3.16]) box(u-.038,u+.039,.018,.094,10.35,11.81,frame)
    for(const u of [3.72,4.79,7.38,8.11,8.68]) {
      box(u-.032,u+.032,1.66,1.73,height,height+1.55,frame)
      box(u-.108,u+.108,1.56,1.76,height+.42,height+1.54,limestone)
    }
  }
  renderStreet(batch,store,labels)
}

function renderStreet(batch:GeometryBatch,store:Store,labels:number) {
  const {wall,box,deck}=shopFrame(batch,store)
  const {left,right,depth,doorLeft,doorRight,landing}=store.front.plan
  const gs=store===jongamGs
  const w=store.length
  const doorWidth=doorRight-doorLeft
  const signDepth=gs ? .17 : .81
  wall.surface(0,w,2.63,3.24,gs ? limestone : shade,.018,21)
  for(const [l,r] of [[0,left],[right,w]]) wall.fixture(l,r,-.34,2.66,-.18,.075,gs ? limestone : black,21)
  wall.shopfront(left,right,0,2.67,store.door,doorWidth,gs ? aluminum : frame,glass,.045,true)
  const leaf=wall.segment([doorRight,.014],[doorRight,-.76])
  leaf.glass(.023,.735,.075,2.11,glass,1,.022,.24)
  for(const s of [.017,.717]) leaf.fixture(s,s+.035,0,2.15,-.017,.040,aluminum)
  leaf.fixture(.024,.744,2.11,2.15,-.017,.04,aluminum)
  leaf.fixture(.614,.65,.85,1.12,-.026,.10,black)
  deck(left,right,-(landing?.depth ?? 0),depth,0,gs ? tile : oak,45)
  if(landing && 'run' in landing) {
    wall.ramp(doorLeft,doorRight,landing.depth,landing.depth+landing.run,0,-landing.rise,gs ? tile : shade)
  }
  box(left,left+.073,0,depth,0,2.69,gs ? ceiling : cream)
  box(right-.075,right,0,depth,0,2.69,gs ? ceiling : cream)
  box(left,right,depth-.081,depth,0,2.69,gs ? ceiling : cream)
  box(left,right,0,depth,2.68,2.78,ceiling)

  if(gs) {
    wall.fixture(.11,w-.06,2.82,3.06,-.06,.54,black)
    wall.fixture(.19,w-.15,2.69,2.82,-.065,.88,black)
    wall.signFace(labels,3.48,.45,2.66,3.27,.14)
    wall.panel(.36,4.95,.18,.68,freezer,.095)
    wall.panel(.33,4.94,.76,.808,aluminum,.09)
    box(.67,1.44,-1.61,-1.05,-.13,1.41,blue)
    wall.signFace(labels+1,.49,.22,1.06,1.22,1.621)
    wall.fixture(.78,1.35,.87,1.13,1.606,1.625,glass)
    renderGs(batch)
  } else {
    wall.ramp(.14,6.63,.01,1.18,3.06,2.66,shade)
    wall.fixture(.16,6.60,2.48,2.68,1.12,1.20,cream)
    wall.signFace(labels+3,1.63,.42,3.33,3.18,signDepth)
    wall.signFace(labels+4,.68,.94,5.18,1.27,.112)
    wall.signFace(labels+5,.49,.30,7.31,2.04,.098)
    for(let u=left+.22;u<right-.16;u+=.42) {
      if(u>doorLeft-.06 && u<doorRight+.11) continue
      wall.fixture(u,u+.025,.065,2.51,.083,.106,frame)
      wall.fixture(u,u+.026,-.098,.79,1.20,1.26,frame)
    }
    for(const y of [.72,1.16,1.56,1.98]) {
      wall.fixture(left,doorLeft,y,y+.024,.082,.113,frame)
      wall.fixture(doorRight,right,y,y+.024,.082,.113,frame)
    }
    for(const [l,r] of [[.32,doorLeft-.12],[doorRight+.12,6.55]]) wall.fixture(l,r,.766,.81,1.19,1.25,frame)
    for(const u of [.27,6.51]) box(u-.029,u+.028,-1.22,-1.13,-.12,2.68,frame)
    wall.fixture(6.62,7.52,.02,2.58,-.064,.095,aluminum)
    wall.glass(6.74,7.39,.23,2.35,glass,2,.108,.74)
    renderRuru(batch)
  }
}

function renderRuru(batch:GeometryBatch) {
  const {wall,box}=shopFrame(batch,jongamRuru)
  const {kitchen,welcome,tables}=ruruFixtures
  for(const [i,{u,d}] of tables.entries()) {
    box(u-.58,u+.58,d-.43,d+.43,.73,.796,oak,20)
    for(const x of [u-.48,u+.48]) for(const z of [d-.32,d+.32]) box(x-.025,x+.025,z-.023,z+.023,0,.735,black)
    for(const sign of [-1,1]) {
      const z=d+sign*.51
      box(u-.31,u+.30,z-.15,z+.15,.39,.46,oak,20)
      box(u-.32,u+.31,z+sign*.17-.025,z+sign*.17+.026,.41,.81,oak,20)
      for(const x of [u-.25,u+.25]) box(x-.022,x+.022,z-.14,z+.13,0,.39,black)
    }
    box(u-.14,u+.14,d-.107,d+.104,.80,.822,cream)
    const lampX=i<4 ? u+.17 : u-.15
    box(lampX-.015,lampX+.015,d-.015,d+.015,2.24,2.69,black)
    wall.round(lampX,-d,1.96,2.25,.20,.095,oak)
    wall.round(lampX,-d,1.985,2.083,.172,.156,lamp,lamp,14)
  }
  box(kitchen.left,kitchen.right,kitchen.near,kitchen.far,0,.98,oak,20)
  box(kitchen.left,kitchen.right,kitchen.near,kitchen.far,.98,1.06,tile)
  box(kitchen.left,kitchen.right,10.69,10.84,1.05,2.68,cream)
  box(welcome.left,welcome.right,welcome.near,welcome.far,0,.96,oak,20)
  for(let i=0;i<4;i++) box(3.73+i*.19,3.87+i*.19,8.95,9.28,1.06,1.13,i%2 ? cream : black)
}

function renderGs(batch:GeometryBatch) {
  const {wall,box}=shopFrame(batch,jongamGs)
  const {aisles,refrigerators,drinks,checkout}=stationGsFixtures
  for(const [i,{left:l,right:r,near,far}] of [...aisles,refrigerators,drinks].entries()) {
    box(l,r,near,far,0,.19,freezer)
    const cold=i>=2
    box(l+.04,r-.036,far-.08,far,0,cold ? 2.29 : 1.63,cold ? glass : freezer)
    for(let tier=0;tier<(cold ? 6 : 4);tier++) {
      const y=.27+tier*.32
      box(l,r,near,far,y-.04,y,cold ? aluminum : ceiling)
      for(let d=near+.07,slot=0;d<far-.16;d+=.22,slot++) {
        const ink=paint[(tier*2+slot+i)%paint.length]
        box(l+.062,l+.214,d,d+.133,y,y+.173+.015*(slot%4),ink)
        box(r-.211,r-.057,d+.01,d+.145,y,y+.18+.019*(slot%3),paint[(tier+slot+2*i)%paint.length])
        box(r-.053,r-.048,d+.026,d+.126,y+.054,y+.105,ceiling)
      }
      if(i===3) for(let u=l+.34;u<r-.24;u+=.24) {
        box(u,u+.14,near+.045,near+.26,y,y+.21,paint[Math.floor(u*4+tier)%paint.length])
      }
    }
    if(cold) {
      const side=wall.segment([r+.014,-near],[r+.014,-far])
      for(let u=.016;u<side.width-.28;u+=.65) {
        side.glass(u,Math.min(side.width-.03,u+.61),.22,2.288,glass,1,.016,.33)
        side.fixture(u-.013,u+.017,.22,2.29,.015,.060,aluminum)
      }
    }
  }
  box(checkout.left,checkout.right,checkout.near,checkout.far,0,.99,blue)
  box(checkout.left-.024,checkout.right+.03,checkout.near-.027,checkout.far+.04,.99,1.06,black)
  box(6.87,7.07,1.42,1.85,1.06,1.43,black)
  box(6.76,6.96,1.54,1.76,1.16,1.37,glass)
  for(const d of [1.48,3.91,6.14,7.72]) {
    for(const u of [1.89,4.56,6.52]) box(u-.68,u+.68,d-.037,d+.036,2.64,2.678,ceiling,14)
  }
}

type Pave = (outline:[number,number][],lift:number,tint:Color,kind:number)=>void
export function jongamCornerSidewalk(pave:Pave) {
  for(const store of [jongamRuru,jongamGs]) {
    const end=store.length+.69
    function band(left:number,right:number,near:number,far:number,lift:number,tint:Color,kind:number) {
      pave([[left,near],[right,near],[right,far],[left,far]].map(([u,d])=>jongamCornerPoint(store,u,d)),lift,tint,kind)
    }
    band(-.67,end,-6.77,-.08,.165,sidewalk,44)
    band(-.67,end,-5.42,-5.16,.192,tactile,8)
    band(-.67,end,-7.13,-6.77,.181,limestone,44)
  }
}
