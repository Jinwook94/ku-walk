import { Color } from 'three'
import type { Wall } from './gwanak-facades'
import type { GeometryBatch, Normal } from './meshes'
import type { ShopFront } from './naks-shop-layout'
import { milhyanggi as shop } from './naks-shop-layout'

const tile=new Color('#9f8377'), lintel=new Color('#89736a'), granite=new Color('#57423f')
const gray=new Color('#777571'), frame=new Color('#393839'), black=new Color('#272625')
const glass=new Color('#576667'), shadow=new Color('#363c3e'), metal=new Color('#9a9c98')
const cream=new Color('#ddd3bf'), stone=new Color('#9b9387'), timber=new Color('#a9845b')
const green=new Color('#255540'), trim=new Color('#304138'), maroon=new Color('#723752')
const brass=new Color('#bf873d'), red=new Color('#b93327'), light=new Color('#ffe0a5'), hazard=new Color('#c69d31')
const down:Normal=[0,-1,0]

export function hyeongjeFacade(wall:Wall,floors:number,offset:number,glazing?:GeometryBatch) {
  const {width:w,height,normal:[nx,,nz]}=wall
  const front=nz>.87 && w>16.7
  const alley=nx<-.86 && w>9
  wall.surface(0,w,3.85,height,tile,0,21,7)
  const floorHeight=(height-3.55)/Math.max(1,floors-1)
  for(let i=0;i<floors-1;i++) {
    const y=4.04+i*floorHeight
    const bays=front ? [[.05,.172],[.213,.36],[.439,.546],[.621,.78],[.841,.964]]
      : alley ? [[.08,.228],[.315,.526],[.623,.812],[.876,.96]]
      : [[.15,.405],[.56,.83]]
    for(const [j,[l,r]] of bays.entries()) {
      const a=w*l,b=w*r,head=Math.min(y+(i===0?1.39:1.21),height-.21)
      const border=(b-a)*.11
      if(head<y+.15) continue
      wall.surface(a-.032,b+.032,y-.03,head+.04,lintel,.018,6)
      wall.surface(a,b,y,head,frame,.030,6)
      wall.surface(a+.047,b-.047,y+.048,head-.046,(i+j)%4===0 ? glass : shadow,.037,22,.82)
      wall.fixture(a-.041,b+.049,y-.035,y+.009,0,.076,gray)
      for(const u of [a+border,a+(b-a)*.56,b-border]) {
        wall.surface(u-.02,u+.021,y+.016,head-.015,gray,.051,6)
      }
      if((i*2+j)%4===1 && w>9) {
        wall.fixture(b-.72,b-.12,y-.16,y+.25,.038,.341,gray,20)
        for(let k=0;k<5;k++) wall.surface(b-.668,b-.161,y-.105+k*.060,y-.090+k*.060,black,.343,6)
      }
    }
  }
  if(front) {
    wall.surface(0,w*shop.left,-.48,3.85,tile,0,21,7)
    wall.surface(w*shop.right,w,-.48,3.85,tile,0,21,7)
    wall.surface(w*shop.left,w*shop.right,shop.soffit,3.85,tile,0,21,7)
    frontNeighbors(wall,offset)
    restaurantFacade(wall,offset,glazing)
  } else {
    const garageLeft=w*.33,garageRight=w*.64
    if(alley) {
      wall.surface(0,garageLeft,-.53,3.85,tile,0,21,7)
      wall.surface(garageRight,w,-.53,3.85,tile,0,21,7)
      wall.surface(garageLeft,garageRight,2.74,3.85,tile,0,21,7)
      alleyShops(wall,offset,garageLeft,garageRight)
    } else wall.surface(0,w,-.52,3.85,tile,0,21,7)
  }
  wall.fixture(0,w,height-.105,height+.049,.015,.147,lintel)
}

function frontNeighbors(wall:Wall,offset:number) {
  const w=wall.width
  realtor(wall,offset,.008*w,.275*w)
  const a=.292*w,b=.442*w,m=(a+b)*.5
  wall.fixture(a,b,.04,3.45,0,.19,frame,21)
  wall.surface(a+.14,b-.14,.23,2.57,black,.201,6)
  wall.fixture(m+.20,b-.16,.24,2.28,.205,.246,metal,21)
  wall.surface(m+.25,b-.21,.34,2.19,shadow,.251,22,.7)
  for(const [i,u] of [a+.121,m+.18,b-.089].entries()) wall.fixture(u-.025,u+.026,.17,2.41,.193,.316,i===1?black:gray)
  wall.fixture(a+.13,b-.12,.17,.23,.196,.43,gray)
  wall.fixture(a+.14,b-.14,2.39,2.75,.19,.272,frame)
  wall.naksSign('naksHyeongjeSeminar',offset,m,2.565,.290)
  wall.naksSign('naksHyeongjeKaraoke',offset,m,3.08,.214)
}

function realtor(wall:Wall,offset:number,a:number,b:number) {
  const m=(a+b)*.5
  wall.fixture(a,b,-.21,2.84,0,.13,granite,21)
  wall.surface(a+.12,b-.10,.29,2.61,glass,.158,22,.56)
  for(const u of [a+.11,m-.49,m+.41,b-.10]) wall.fixture(u-.033,u+.033,.14,2.71,.12,.187,frame)
  for(const y of [.225,.74,1.88,2.64]) wall.fixture(a+.07,b-.07,y,y+.039,.13,.184,metal)
  wall.naksSign('naksHyeongjeListings',offset,m-1.18,.94,.194)
  wall.naksSign('naksHyeongjeListings',offset,m+1.12,.94,.194)
  wall.fixture(a,b,2.68,3.49,.01,.142,hazard,20)
  wall.naksSign('naksHyeongjeRealtor',offset,m,3.075,.149)
}

function alleyShops(wall:Wall,offset:number,a:number,b:number) {
  const w=wall.width,m=(a+b)*.5
  // The service ramp sits between the side entrances.
  wall.ramp(a,b,-2.1,.05,-.74,.052,stone)
  wall.surface(a,b,-.72,2.75,shadow,-2.12,6)
  wall.deck(a,b,2.67,-2.12,.047,concreteCeiling,42,down)
  for(const [u,facing] of [[a,1],[b,-1]]) {
    wall.side(u,-.75,2.67,-2.13,.045,facing,gray,20)
    wall.fixture(u-.071,u+.071,.10,.45,-.08,.12,hazard)
  }
  wall.fixture(a-.13,b+.10,2.73,3.27,.03,.167,granite,21)
  wall.naksSign('naksHyeongjeHigh',offset,m,3.00,.177)
  wall.naksSign('naksHyeongjeSkincare',offset,w*.53,5.98,.10)
  wall.naksSign('naksHyeongjeSeminarBlade',offset,a-.19,1.56,.26)
  const realtorEnd=w-.01
  if(realtorEnd-b>3) realtor(wall,offset,b+.066,realtorEnd)
  wall.sideSign('naksHyeongjeRealtorBlade',offset,b+.19,.64,4.97,1)
  wall.sideSign('naksHyeongjeRealtorBlade',offset,b+.17,.64,4.97,-1)
  const l=.09*w,r=.275*w,u=(l+r)*.5
  wall.fixture(l,r,.06,2.67,.01,.145,granite,21)
  wall.surface(l+.10,r-.10,.216,1.99,maroon,.159,6)
  for(let i=0;i<7;i++) {
    const inset=(r-l)*.46*(1-Math.sqrt(1-((i+1)/8)**2))
    wall.surface(l+.10+inset,r-.10-inset,1.99+i*.063,1.991+(i+1)*.063,maroon,.158,6)
  }
  wall.fixture(u-.019,u+.019,.24,2.175,.146,.182,black)
  for(const c of [u-.11,u+.10]) wall.round(c,.196,.97,1.22,.016,.016,metal)
  wall.naksSign('naksHyeongjeKaraokeBlade',offset,l+.13,1.48,.239)
}

function restaurantFacade(wall:Wall,offset:number,glazing?:GeometryBatch) {
  const {width:w}=wall
  const {floor,soffit,landing}=shop
  const a=shop.left*w,b=shop.right*w,l=shop.doorLeft*w,r=shop.doorRight*w
  wall.fixture(a-.08,b+.06,2.755,3.86,.022,.198,trim)
  wall.surface(a+.13,b-.13,2.768,3.861,ivory,.209,20)
  wall.naksSign('naksMilhyanggi',offset,(a+b)*.5,3.335,.216)
  wall.shopAwning(a+.02,b-.01,2.785,2.574,.92,green,trim)
  wall.fixture(a,b,2.475,2.575,.995,1.045,green,20)
  wall.deck(a,b,floor,-.026,landing.depth,stone,20)
  wall.ramp(l-.035,r+.035,landing.depth,landing.depth+landing.run,floor,floor-landing.rise,stone)
  wall.fixture(a,b,-.52,floor-.009,-.04,.17,granite,21)
  for(const u of [a+.04,a+(l-a)*.48,l,r,b-.045]) wall.fixture(u-.025,u+.025,floor,2.756,.031,.151,frame)
  for(const [start,end] of [[a+.043,l-.025],[r+.024,b-.045]]) {
    if(glazing) wall.translucentPane(glazing,start,end,floor+.055,2.62,glass,.113,.25)
    else wall.surface(start,end,floor+.055,2.62,glass,.113,22,.74)
    wall.surface(start,end,floor+.057,1.128,green,.125,20)
    for(const y of [floor+.028,1.116,2.321,2.66]) wall.fixture(start,end,y,y+.032,.085,.142,trim)
  }
  wall.naksSign('naksMilWindow',offset,(a+l)*.5,.776,.138)
  wall.surface(r+.064,b-.057,1.08,1.25,ivory,.146,20)
  wall.fixture(b-.056,b-.009,floor,floor+1.44,.097,.197,granite,21)
  wall.sideSign('naksMilBlade',offset,(l+r)*.5,.453,2.333,1)
  wall.sideSign('naksMilBlade',offset,(l+r)*.5-.025,.453,2.333,-1)
  wall.fixture((l+r)*.5-.031,(l+r)*.5+.031,2.524,2.632,.137,.497,black)
  wall.surface(l+.018,r-.025,2.602,soffit,black,.133,6)
  wall.side(r+.011,floor+.08,2.56,-.94,.091,-1,glass,22,.48)
  for(const y of [floor+.046,1.02,2.54]) wall.fixture(r-.01,r+.035,y,y+.04,-.94,.139,frame)
  wall.fixture(r-.033,r+.041,1.092,1.413,-.897,-.838,metal)
  wall.naksSign('naksMilDoor',offset,b-.36,1.60,.18)
  diningRoom(wall,offset)
}

const concreteCeiling=new Color('#464442'), ivory=new Color('#eeede2')
const putty=new Color('#998c76'), shelfWood=new Color('#72523c')

function diningRoom(wall:Wall,offset:number) {
  const {width:w}=wall
  const {left,right,floor,depth,soffit,counter}=shop
  const a=left*w,b=right*w
  wall.deck(a,b,floor,-depth,.023,stone,20)
  wall.deck(a,b,soffit,-depth,.021,concreteCeiling,42,down)
  wall.surface(a,b,floor,soffit,putty,-depth,42)
  wall.surface(a+.12,a+1.61,floor+.26,soffit-.19,timber,-depth+.014,42)
  for(const y of [floor+.42,floor+1.12,floor+1.63]) {
    wall.fixture(a+.13,a+1.66,y,y+.055,-depth+.026,-depth+.281,shelfWood,42)
    for(const x of [a+.25,a+.56,a+.85,a+1.12,a+1.43]) wall.fixture(x-.062,x+.074,y+.056,y+.24,-depth+.045,-depth+.218,stone,42)
  }
  wall.fixture(b-1.68,b-.20,floor+1.03,floor+1.67,-depth+.011,-depth+.16,frame)
  wall.surface(b-1.61,b-.26,floor+1.10,floor+1.60,shadow,-depth+.172,22,.21)
  wall.surface(b-1.54,b-.34,floor+1.03,floor+1.07,metal,-depth+.176,6)
  wall.fixture(b-.99,b-.56,floor+.97,floor+1.028,-depth+.20,-depth+.61,frame)
  wall.fixture(a+2.05,a+2.48,floor+.98,floor+1.25,-depth+.27,-depth+.55,frame)
  for(const [u,facing] of [[a,1],[b,-1]]) {
    wall.side(u,floor,soffit,-depth,.014,facing,cream,42)
    wall.side(u,floor,floor+1.10,-depth,.014,facing,timber,42)
  }
  for(const u of [a+1.17,b-1.04]) {
    wall.fixture(u-.029,u+.029,soffit-.110,soffit-.063,-depth+.051,-.53,black)
    for(let d=.82;d<depth-.25;d+=1.03) wall.round(u,-d,soffit-.247,soffit-.109,.039,.048,light,frame,42)
  }
  const middle=(a+b)*.5
  wall.fixture(middle-.46,middle+.46,soffit-.171,soffit-.053,-4.69,-3.77,cream)
  wall.deck(middle-.31,middle+.31,soffit-.182,-4.52,-3.94,gray,42,down)
  for(const [u,d] of [[a+1.37,1.68],[b-1.27,2.21],[a+2.13,4.13],[b-1.02,5.52]]) {
    const y=soffit-.49
    wall.round(u,-d,y+.2,soffit,.014,.014,black)
    wall.round(u,-d,y-.068,y+.095,.209,.237,brass,timber,42)
    wall.round(u,-d,y+.095,y+.235,.237,.062,brass,timber,42)
    wall.ceilingRing(u,-d,y-.074,.201,.02,light,34)
  }
  wall.round(middle,-3.33,soffit-.39,soffit,.015,.014,black)
  wall.round(middle,-3.33,soffit-.60,soffit-.387,.226,.055,red,red,42)
  wall.ceilingRing(middle,-3.33,soffit-.604,.116,.040,light,34)
  for(const {left:l,right:r,near,far} of shop.tables) {
    const low=l*w,high=r*w,u=(low+high)*.5,d=-(near+far)*.5
    wall.fixture(low+.37,high-.32,floor+.722,floor+.77,d-.53,d+.54,timber,42)
    for(const t of [low+.45,high-.39]) {
      wall.fixture(t-.024,t+.025,floor,floor+.728,d-.458,d-.414,frame)
      wall.fixture(t-.024,t+.025,floor,floor+.728,d+.414,d+.458,frame)
    }
    for(const z of [-(near+.17),-(far-.17)]) {
      wall.fixture(u-.215,u+.215,floor+.387,floor+.464,z-.188,z+.187,black,42)
      wall.fixture(u-.19,u+.19,floor+.46,floor+.83,z+.136,z+.178,black,42)
      for(const p of [u-.165,u+.171]) wall.fixture(p-.019,p+.02,floor,floor+.425,z-.142,z+.151,frame)
    }
    wall.fixture(u-.20,u+.188,floor+.771,floor+.787,d-.322,d-.087,black)
    wall.round(u-.106,d-.213,floor+.785,floor+.962,.035,.027,red,red,42)
    wall.round(u-.106,d-.213,floor+.958,floor+1.012,.022,.009,red)
    wall.round(u+.021,d-.184,floor+.787,floor+.885,.041,.042,metal)
    wall.round(u+.109,d-.224,floor+.785,floor+.908,.036,.036,metal)
  }
  wall.fixture(counter.left*w,counter.right*w,floor,floor+.963,-counter.far,-counter.near,timber,42)
  wall.fixture(counter.left*w-.016,counter.right*w+.027,floor+.934,floor+.982,-counter.far,-counter.near+.021,black,42)
  for(let x=counter.left*w+.23;x<counter.right*w-.1;x+=.53) {
    wall.round(x,-6.99,floor+.989,floor+1.019,.105,.127,cream)
    if(x>counter.right*w-.71) wall.fixture(x-.14,x+.12,floor+.982,floor+1.25,-7.12,-6.85,metal,42)
  }
  wall.naksSign('naksMilMenu',offset,middle+.28,floor+2.11,-depth+.037)
  wall.round(a+.30,-.49,floor,floor+.343,.176,.224,gray)
  wall.leaves(a+.30,-.49,floor+.344,1.54,.398)
}

export function hyeongjePaving(front:ShopFront,pave:(outline:[number,number][],lift:number,color:Color,kind:number)=>void) {
  const {x,z,ax,az,width:w}=front
  const at=(u:number,d:number):[number,number]=>[x+ax*u-az*d,z+az*u+ax*d]
  const pavers=new Color('#8f8983'), curb=new Color('#98958c')
  pave([at(-.08,0),at(w+.035,0),at(w+.035,2.42),at(-.08,2.80)],.11,pavers,36)
  pave([at(-.08,2.80),at(w+.035,2.42),at(w+.035,2.54),at(-.15,2.95)],.122,curb,20)
  pave([at(-.014,-11.94),at(-2.24,-11.94),at(-2.65,1.47),at(-.08,2.80),at(-.08,.026)],.105,pavers,36)
}
