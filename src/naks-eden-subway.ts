import { Color } from 'three'
import type { Wall } from './gwanak-facades'
import type { GeometryBatch, Normal } from './meshes'
import { edenSubway } from './naks-shop-layout'

const frame=new Color('#333a38')
const glazingTint=new Color('#5b7977')
const mineral=new Color('#c2bdb0')
const wood=new Color('#ad875d')
const green=new Color('#4f7946')
const white=new Color('#e8e7d8')
const metal=new Color('#a1aba3')
const joint=new Color('#8d8a7f')
const down:Normal=[0,-1,0]

export function subwayEntranceAndRoom(wall:Wall,glazing:GeometryBatch,offset:number) {
  const w=wall.width
  const {left,right,doorLeft,doorRight,floor,soffit,depth,landing}=edenSubway
  const l=w*left,r=w*right,a=w*doorLeft,b=w*doorRight
  const head=2.54
  wall.surface(l,r,0,floor,mineral,0,21)
  wall.deck(a-.022,b+.022,floor,0,landing.depth,mineral,20)
  wall.ramp(a-.022,b+.022,landing.depth,landing.depth+landing.run,floor,floor-landing.rise,mineral)
  for(const [lo,hi] of [[l,a],[b,r]]) {
    const columns=Math.max(1,Math.round((hi-lo)/1.34))
    for(let i=0;i<columns;i++) {
      const x=lo+(hi-lo)*i/columns,next=lo+(hi-lo)*(i+1)/columns
      wall.translucentPane(glazing,x+.027,next-.027,floor+.11,head,glazingTint,.064)
      wall.fixture(x-.021,x+.021,floor,soffit,-.052,.105,frame)
    }
    wall.fixture(lo,hi,floor,floor+.109,-.049,.097,frame)
    wall.fixture(hi-.021,hi+.021,floor,soffit,-.052,.105,frame)
  }
  wall.fixture(l,r,head-.03,head+.035,-.055,.108,frame)
  wall.translucentPane(glazing,l,r,head+.039,soffit-.032,glazingTint,.062)
  // Hold the two leaves inside the jambs, clear of the pedestrian opening.
  for(const [u,normal] of [[a-.037,1],[b+.037,-1]] as const) {
    wall.side(u,floor+.065,head-.082,-.83,.029,normal,glazingTint,22,.47)
    for(const y of [floor+.035,head-.047]) wall.fixture(u-.020,u+.023,y-.021,y+.021,-.853,.049,frame)
    for(const d of [-.835,.034]) wall.fixture(u-.023,u+.023,floor,head-.023,d-.018,d+.017,frame)
    wall.fixture(u-.034,u+.034,1.05,1.51,-.792,-.764,metal)
  }
  wall.naksSign('naksEdenSubwayHours',offset,a-.31,1.58,.081)

  wall.deck(l,r,floor,-depth,0,mineral,42)
  for(let u=l+.59;u<r;u+=.59) wall.deck(u-.004,u+.004,floor+.004,-depth,0,joint,6)
  for(let d=-.59;d>-depth;d-=.59) wall.deck(l,r,floor+.004,d-.004,d+.004,joint,6)
  wall.side(l+.014,floor,soffit,-depth,0,1,white,42)
  wall.side(r-.018,floor,soffit,-depth,0,-1,white,42)
  wall.surface(l,r,floor,soffit,white,-depth,42)
  wall.deck(l,r,soffit,-depth,0,white,42,down)
  for(const u of [.254,.413,.533]) {
    for(const d of [-1.84,-3.69,-5.57]) wall.deck(w*u-.12,w*u+.12,soffit-.010,d-.42,d+.42,white,34,down)
  }
  const seats=edenSubway.windowSeats
  wall.fixture(w*seats.left,w*seats.right,floor+.87,floor+.934,-seats.far,-seats.near,wood,42)
  for(let x=w*seats.left+.32;x<w*seats.right-.24;x+=.69) {
    wall.fixture(x-.13,x+.13,floor+.58,floor+.65,-.87,-.60,green,42)
    wall.round(x,-.735,floor+.045,floor+.586,.029,.034,frame)
  }
  for(const {left,right,near,far} of edenSubway.tables) {
    const l=w*left,r=w*right, middle=(l+r)*.5,d=-(near+far)*.5
    wall.fixture(l+.18,r-.18,floor+.702,floor+.76,d-.315,d+.316,wood,42)
    wall.fixture(middle-.034,middle+.034,floor+.027,floor+.705,d-.045,d+.046,frame)
    for(const side of [-1,1]) {
      const anchor=middle+side*(r-l)*.30
      wall.fixture(anchor-.171,anchor+.172,floor+.422,floor+.483,d-.172,d+.172,green,42)
      wall.fixture(anchor+side*.155-.022,anchor+side*.155+.021,floor+.474,floor+.84,d-.177,d+.179,green,42)
      for (const u of [anchor-.139,anchor+.139]) {
        wall.fixture(u-.019,u+.019,floor+.01,floor+.432,d-.126,d-.092,frame)
        wall.fixture(u-.019,u+.019,floor+.01,floor+.432,d+.09,d+.129,frame)
      }
    }
  }
  orderCounter(wall,glazing,offset)
}

function orderCounter(wall:Wall,glazing:GeometryBatch,offset:number) {
  const w=wall.width, {floor,orderCounter,rearCabinets}=edenSubway
  const l=w*orderCounter.left,r=w*orderCounter.right,near=-orderCounter.near
  wall.fixture(l,r,floor,1.10,-orderCounter.far,near,wood,42)
  wall.fixture(l-.027,r+.025,1.08,1.15,-orderCounter.far-.019,near+.031,metal,42)
  wall.translucentPane(glazing,l+.11,r-.63,1.16,1.50,glazingTint,near+.026)
  const colors=['#699357','#a56846','#c5bc6e','#c6835e'].map(value=>new Color(value))
  for(let x=l+.15,i=0;x<r-.67;x+=.43,i++) {
    wall.fixture(x,x+.35,1.135,1.194,near-.41,near-.081,colors[i%colors.length],42)
  }
  const back=-rearCabinets.near
  wall.fixture(w*rearCabinets.left,w*rearCabinets.right,floor,1.26,-rearCabinets.far,back,green,42)
  for(let i=0;i<4;i++) {
    const u=l+.91+i*1.92
    wall.fixture(u-.83,u+.83,2.09,2.67,back-.09,back+.025,frame,42)
    wall.naksSign('naksEdenSubwayMenu',offset,u,2.387,back+.033)
  }
}
