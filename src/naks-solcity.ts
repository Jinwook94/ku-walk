import { Color } from 'three'
import type { Wall } from './gwanak-facades'
import { solCityBays, solCityHeading } from './naks-shop-layout'

const stone = new Color('#434448')
const pale = new Color('#bdb3a1')
const trim = new Color('#343c40')
const glass = new Color('#53768e')
const shade = new Color('#4e4641')
const courtyard = new Color('#a59d90')
const block = new Color('#746c60')
const concrete = new Color('#7f7c73')
const paving = new Color('#9c8b7c')
const metal = new Color('#939b99')
const pink = new Color('#b9748b')
const darkPink = new Color('#734553')
const light = new Color('#d9d6c4')

function slab(wall:Wall,left:number,right:number,low:number,high:number,depth=0) {
  wall.surface(left,right,low,high,stone,depth,23,4)
}

function vent(wall:Wall,left:number,right:number,y:number,depth:number) {
  wall.fixture(left,right,y,y+.044,depth+.017,depth+.191,trim)
  wall.ramp(left+.022,right-.022,depth+.020,depth+.184,y+.37,y+.044,glass,-1)
}

function upperFacade(wall:Wall,front:boolean) {
  const {width:w,height:h}=wall
  const graniteTop=6.19
  const bands=front ? [.151,.337,.522,.710,.895] : [.26,.66]
  wall.surface(0,w,graniteTop,h,pale,0,21,.27)
  wall.fixture(0,w,graniteTop-.132,graniteTop+.055,-.016,.142,trim)
  wall.fixture(0,w,h-.236,h-.012,-.018,.191,pale,21)
  for (const [bay,center] of bands.entries()) {
    const x=w*center
    const half=Math.min(front ? .74 : .47,w*.081)
    wall.fixture(x-half-.071,x+half+.071,3.76,5.70,-.012,.111,trim)
    wall.glass(x-half,x+half,3.85,5.59,glass,1,.123,1.28)
    wall.panel(x-half,x+half,4.36,4.389,trim,.145)
    if (front && bay!==1 && bay!==2) vent(wall,x-half+.039,x+.042,3.868,.132)
    const l=x-half+.04,r=x+half-.035
    wall.panel(l-.04,r+.04,6.54,h-.65,trim,.018)
    for (let level=0;level<6;level++) {
      const y=6.61+level*2.25
      const top=Math.min(y+2.205,h-.665)
      wall.glass(l,r,y,top,glass,1,.041,(bay+level)%3===1 ? 1.45 : .83)
      wall.panel(l,r,y+.55,y+.574,trim,.068)
      wall.panel(l,r,top-.23,top-.205,trim,.065)
      if (front && (bay*5+level*3)%7<3) vent(wall,l+.027,r-.026,y+.03,.059)
    }
  }
}

function driveway(wall:Wall,bay:typeof solCityBays[keyof typeof solCityBays],floor:Color) {
  const {width:w}=wall
  const l=w*bay.left,r=w*bay.right
  for(const [edge,facing] of [[l,1],[r,-1]] as const) {
    wall.side(edge,bay.floor,bay.height,-bay.depth,0,facing,stone,23,4)
  }
  wall.deck(l,r,bay.floor,-bay.depth,0,floor,8)
  wall.deck(l,r,bay.height,-bay.depth,0,shade,20,[0,-1,0])
  wall.fixture(l-.047,r+.047,bay.height-.012,bay.height+.091,-.02,.071,stone,23,4)
  wall.deck(l,r,bay.floor+.008,-.128,-.019,trim,6)
  for(let x=l+.042;x<r;x+=.115) wall.deck(x,x+.061,bay.floor+.014,-.117,-.027,metal,6)
}

export function solCityFacade(wall:Wall,offset:number) {
  const {width:w,normal}=wall
  const {lobby,parking,gym}=solCityBays
  const front=w>12 && -normal[0]*solCityHeading[1]+normal[2]*solCityHeading[0]>.98
  if (!front) {
    slab(wall,0,w,0,6.19)
    if(w<4) {
      wall.surface(0,w,6.19,wall.height,pale,0,21,.26)
    } else {
      upperFacade(wall,false)
    }
    return
  }

  slab(wall,0,w,2.64,6.19)
  slab(wall,0,w*lobby.left,0,2.64)
  slab(wall,w*lobby.right,w*parking.left,0,2.64)
  slab(wall,w*parking.right,w*gym.left,0,2.64)
  slab(wall,w*gym.right,w,0,2.64)
  upperFacade(wall,true)

  driveway(wall,lobby,paving)
  const doorLeft=w*(lobby.left+.017),doorRight=w*(lobby.right-.015)
  wall.panel(w*lobby.left,w*lobby.right,lobby.floor,lobby.height,trim,-lobby.depth)
  wall.shopfront(doorLeft,doorRight,lobby.floor+.024,lobby.height-.076,doorLeft+.9,.94,trim,glass,-lobby.depth+.088)
  wall.deck(doorLeft-.021,doorLeft+1.92,lobby.floor+.012,-lobby.depth,-1.58,concrete,8)
  wall.deck(doorLeft-.069,doorLeft-.014,lobby.floor+.019,-lobby.depth,-1.59,trim,6)
  wall.naksSign('naksSolCity',offset,w*(lobby.left+lobby.right)/2,3.25,.048)
  wall.naksSign('naksSolCityAddress',offset,w*.443,2.20,.054)

  driveway(wall,parking,concrete)
  const l=w*parking.left,r=w*parking.right
  wall.fixture(l,r,parking.floor,parking.floor+.82,-parking.depth-.13,-parking.depth,concrete)
  // A railing above the far retaining wall leaves a view into the courtyard.
  const back=-parking.depth
  for(let x=l+.09;x<r;x+=.168) {
    wall.fixture(x-.009,x+.009,parking.floor+.82,parking.floor+1.24,back-.06,back-.032,metal)
  }
  wall.fixture(l,r,parking.floor+1.218,parking.floor+1.266,back-.06,back-.024,metal)
  wall.panel(l-.12,r+.12,parking.floor,parking.height+.13,courtyard,back-2.2,21)
  for(let i=0;i<8;i++) {
    const x=r-.19-i*.29,y=parking.floor+.59+.175*i
    wall.fixture(x-.3,x+.023,y-.22,y,back-2.17,back-.86,block,21)
  }
  wall.deck(r-.072,r-.032,parking.floor+.010,-parking.depth+.38,-.32,light,6)
  wall.deck(r-.91,r-.86,parking.floor+.010,-parking.depth+.38,-.32,light,6)
  for (const d of [-2.41,-5.13,-7.95]) {
    wall.fixture(l+.09,l+.44,parking.height-.13,parking.height-.095,d-.10,d+.10,light,42)
  }

  const a=w*gym.left,b=w*gym.right
  driveway(wall,gym,concrete)
  wall.fixture(a-.139,a+.02,.085,gym.height+.039,-.13,.189,pink)
  wall.fixture(b-.02,b+.117,.085,gym.height+.039,-.13,.189,pink)
  wall.fixture(a,b,gym.height-.077,gym.height+.041,-.13,.189,pink)
  wall.shopfront(a+.05,b-.05,gym.floor+.019,gym.height-.075,(a+b)/2,.74,darkPink,glass,-gym.depth+.061)
  const signU=a-.145
  wall.fixture(signU-.07,signU+.02,2.45,4.26,.019,.608,trim)
  const blade=wall.segment([signU,.581],[signU,.031])
  blade.naksSign('naksSolGym',offset,.275,3.36,.03)
  blade.naksSign('naksSolGym',offset,.275,3.36,-.09,false,true)
}
