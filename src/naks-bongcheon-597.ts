import { Color } from 'three'
import type { Wall } from './gwanak-facades'
import type { GeometryBatch, Normal } from './meshes'
import { hangukTongdak as chicken, saligo as curry, type ShopFront } from './naks-shop-layout'

const brick=new Color('#985c50'), shaded=new Color('#784238'), mortar=new Color('#8f8278')
const granite=new Color('#aaa39a'), slab=new Color('#a29c96'), cement=new Color('#88847d')
const windowGlass=new Color('#626a68'), darkGlass=new Color('#485452'), oliveGlass=new Color('#899080')
const curbAsphalt=new Color('#5d5c5c')
const aluminum=new Color('#919491'), chrome=new Color('#a4a5a0'), black=new Color('#292b2a')
const yellow=new Color('#d6b43e'), sunshine=new Color('#efd04f'), awningBlue=new Color('#263b81')
const blueTrim=new Color('#304990'), cream=new Color('#ede5d3'), wallWhite=new Color('#e6e2d8')
const warm=new Color('#fff0b9'), flesh=new Color('#c9934e'), fry=new Color('#a36228')
const oak=new Color('#906743'), darkOak=new Color('#6b503a'), paleOak=new Color('#b79870')
const interior=42
const down:Normal=[0,-1,0]

export function bongcheon597Facade(wall:Wall,floors:number,offset:number,glazing?:GeometryBatch) {
  const {width:w,height,normal:[nx,,nz]}=wall
  const arterial=nz>.86&&w>12.5, alley=nx>.86&&w>8
  const groundHead=3.34
  wall.surface(0,w,arterial||alley?groundHead:-.56,height,brick,0,23)
  const pitch=(height-groundHead)/Math.max(1,floors-1)
  if(arterial) {
    mainWindows(wall,pitch,floors)
    frontage(wall,offset,glazing)
    curryRoom(wall,offset)
    chickenRoom(wall,offset,glazing)
  } else {
    sideWindows(wall,pitch,floors,alley)
    if(alley) chickenCorner(wall,glazing)
  }
  wall.fixture(0,w,height-.16,height+.041,.011,.157,shaded,23)
}

function mainWindows(wall:Wall,pitch:number,floors:number) {
  const w=wall.width,a=.045*w,b=.134*w,l=.205*w,r=.965*w
  wall.fixture(a,b,3.35,wall.height+.23,.013,.224,granite,21,.71)
  wall.surface(a+.074,b-.071,3.50,wall.height+.114,windowGlass,.232,22,.95)
  for(let y=3.66;y<wall.height;y+=1.46) {
    wall.fixture(a+.028,b-.029,y,y+.072,.196,.275,aluminum)
  }
  for(let i=0;i<floors-1;i++) {
    const y=4.13+i*pitch,head=Math.min(wall.height-.39,y+1.49)
    bandWindow(wall,l,r,y,head,5,i)
    wall.fixture(l-.034,r+.028,y-.077,y-.024,.028,.111,shaded,23)
  }
}

function bandWindow(wall:Wall,l:number,r:number,y:number,head:number,divisions:number,row:number) {
  if(head<y+.11) return
  wall.surface(l,r,y,head,black,.024,6)
  const step=(r-l)/divisions
  for(let j=0;j<divisions;j++) {
    const a=l+j*step,b=a+step
    const pane=(row+j)%4===2?oliveGlass:(j===0?darkGlass:windowGlass)
    wall.surface(a+.035,b-.026,y+.056,head-.054,pane,.037,22,.82)
    if(j>0) wall.fixture(a-.015,a+.018,y+.022,head-.022,.024,.052,black)
    if((row+j)%4===2) {
      for(let t=a+.079;t<b-.058;t+=.072) wall.surface(t,t+.011,y+.086,head-.091,mortar,.042,6)
    }
  }
}

function sideWindows(wall:Wall,pitch:number,floors:number,alley:boolean) {
  const w=wall.width
  for(let i=0;i<floors-1;i++) {
    const y=4.17+i*pitch,head=Math.min(wall.height-.44,y+1.15)
    for(const [l,r] of alley ? [[.133,.295],[.422,.573],[.750,.870]] : [[.23,.43],[.65,.83]]) {
      bandWindow(wall,w*l,w*r,y,head,2,i)
    }
  }
}

function frontage(wall:Wall,offset:number,glazing?:GeometryBatch) {
  const w=wall.width
  const {left:a,right:b}=curry,{left:c,right:d}=chicken
  for(const [l,r] of [[0,a],[b,c],[d,1]]) wall.surface(w*l,w*r,-.51,3.40,granite,0,21,.62)
  wall.fixture(0,w,2.889,3.387,.027,.247,slab,21,.68)
  for(let u=.04;u<w-.05;u+=1.37) {
    wall.surface(u-.009,u+.010,2.97,3.368,mortar,.251,6)
  }
  wall.fixture(.182,w*.170,.28,2.812,.045,.161,black)
  wall.surface(.230,w*.164,.348,2.663,darkGlass,.173,22,.49)
  for(const y of [.48,1.36,2.52]) wall.fixture(.247,w*.164,y,y+.036,.145,.195,chrome)
  wall.fixture(w*.107,w*.115,.95,1.374,.183,.212,chrome)

  entrance(wall,curry,chrome,2.68,glazing)
  wall.shopAwning(w*a-.09,w*b+.025,2.842,2.55,1.03,awningBlue,blueTrim)
  wall.fixture(w*.238,w*.449,3.257,3.942,.014,.192,paleOak,20)
  wall.naksSign('naksSaligoName',offset,w*.343,3.597,.199)
  wall.naksSign('naksSaligoMenu',offset,w*.220,1.45,.154)
  entrance(wall,chicken,black,2.83,glazing)
  wall.shopAwning(w*c-.082,w*d+.104,2.982,2.677,1.19,yellow,sunshine)
  wall.fixture(w*.555,w*.947,3.36,4.275,.016,.180,black)
  wall.naksSign('naksTongdakName',offset,w*.751,3.821,.188)
  wall.naksSign('naksTongdakMenu',offset,w*.576,.823,.152)
  wall.fixture(w*.740,w*.759,.272,2.846,.008,.124,granite,21)
  for(const y of [.786,1.075,1.417]) wall.surface(w*.742,w*.758,y,y+.114,yellow,.132,6)
}

type Tenant = Pick<typeof curry,'left'|'right'|'floor'|'soffit'|'doorLeft'|'doorRight'|'landing'>
function entrance(wall:Wall,store:Tenant,frame:Color,head:number,glazing?:GeometryBatch) {
  const w=wall.width,{floor,doorLeft,doorRight,soffit,landing}=store
  const a=w*store.left,b=w*store.right,l=w*doorLeft,r=w*doorRight
  wall.surface(a,b,-.42,floor,slab,0,21,.64)
  wall.surface(a,b,head,soffit,slab,0,21,.66)
  for(const u of [a+.023,l,r,(r+b)*.5,b-.029]) wall.fixture(u-.026,u+.026,floor,head,.017,.145,frame)
  for(const [start,end] of [[a+.036,l-.026],[r+.026,b-.039]]) {
    if(glazing) wall.translucentPane(glazing,start,end,floor+.087,head-.064,windowGlass,.120,.27)
    else wall.surface(start,end,floor+.087,head-.064,windowGlass,.120,22,.79)
    for(const y of [floor+.047,1.215,head-.058]) wall.fixture(start,end,y,y+.035,.079,.145,frame)
  }
  wall.deck(a,b,floor,-.039,landing.depth,cement,20)
  wall.ramp(l-.031,r+.038,landing.depth,landing.depth+landing.run,floor,floor-landing.rise,cement)
  wall.side(r+.008,floor+.089,head-.083,-.94,.091,-1,windowGlass,22,.57)
  for(const y of [floor+.052,1.176,head-.095]) wall.fixture(r-.017,r+.029,y,y+.034,-.937,.143,frame)
  wall.fixture(r-.016,r+.049,1.133,1.478,-.906,-.848,chrome)
}

function chickenCorner(wall:Wall,glazing?:GeometryBatch) {
  const w=wall.width
  const l=.076*w,r=.833*w
  wall.surface(0,w,-.48,.55,shaded,0,23)
  wall.surface(0,l,.52,3.37,granite,0,21)
  wall.surface(r,w,.52,3.37,granite,0,21)
  wall.surface(l,r,2.75,3.36,granite,0,21)
  wall.fixture(0,w,2.862,3.366,.016,.182,slab,21,.67)
  for(let i=0;i<=4;i++) {
    const u=l+(r-l)*i/4
    wall.fixture(u-.045,u+.045,.54,2.93,.022,.136,granite)
  }
  if(glazing) wall.translucentPane(glazing,l+.040,r-.040,.56,2.74,windowGlass,.117,.34)
  else wall.surface(l,r,.54,2.76,windowGlass,.117,22,.88)
  for(const y of [.569,1.22,2.71]) wall.fixture(l,r,y,y+.037,.081,.146,black)
}

function room(wall:Wall,store:Tenant&{depth:number},finish:Color,ceiling:Color,windowSide=false) {
  const w=wall.width,a=store.left*w,b=store.right*w,{depth,floor,soffit}=store
  wall.deck(a,b,floor,-depth,.024,finish,20)
  wall.deck(a,b,soffit,-depth,.03,ceiling,interior,down)
  wall.surface(a,b,floor,soffit,wallWhite,-depth,interior)
  wall.side(a,floor,soffit,-depth,.026,1,wallWhite,interior)
  if(windowSide) {
    wall.side(b,floor,floor+.31,-depth,.005,-1,granite,interior)
    wall.side(b,2.72,soffit,-depth,.005,-1,wallWhite,interior)
  } else wall.side(b,floor,soffit,-depth,.026,-1,wallWhite,interior)
}

function curryRoom(wall:Wall,offset:number) {
  const w=wall.width,{floor,soffit,bar,windowSeats,back}=curry
  const a=w*curry.left,b=w*curry.right,near=-bar.near,far=-bar.far
  room(wall,curry,new Color('#766958'),cement)
  wall.fixture(bar.left*w,bar.right*w,floor+.034,floor+.982,far,near,darkOak,interior)
  wall.fixture(bar.left*w-.022,bar.right*w+.056,floor+.942,floor+1.014,far-.031,near+.042,oak,interior)
  wall.fixture(a+.013,bar.right*w-.088,soffit-.394,soffit-.234,far,near,paleOak,interior)
  wall.side(bar.right*w-.108,soffit-.731,soffit-.395,far+.10,near-.09,1,cream,interior)
  for(let d=near-.22;d>far+.10;d-=.24) {
    wall.side(bar.right*w-.102,soffit-.723,soffit-.395,d-.013,d+.015,1,paleOak,interior)
  }
  wall.fixture(back.left*w,back.right*w,floor,floor+.861,-back.far,-back.near,cement,interior)
  for(let d=2.12;d<bar.far-.22;d+=.836) {
    const u=bar.right*w+.005
    chair(wall,u,-d,floor,.14)
    wall.round(u-.23,-d-.06,floor+1.014,floor+1.161,.020,.019,black)
    wall.round(u-.30,-d-.201,floor+1.013,floor+1.184,.032,.029,cream,cream,interior)
    wall.round(u-.375,-d+.09,floor+1.018,floor+1.079,.055,.049,chrome)
  }
  const [l,r,n,s]=[windowSeats.left*w,windowSeats.right*w,-windowSeats.far,-windowSeats.near]
  wall.fixture(l+.17,r-.04,floor+.694,floor+.74,n+.06,s-.068,cream,interior)
  for(const u of [l+.235,r-.097]) wall.fixture(u-.021,u+.021,floor,floor+.697,n+.14,s-.137,black)
  chair(wall,(l+r)*.5,s+.037,floor,.157)
  for(let d=1.96;d<7.08;d+=1.77) {
    wall.fixture(b-.228,b,floor+1.97,floor+2.001,-d-.025,-d+.022,oak)
    wall.round(b-.23,-d,floor+1.900,floor+1.951,.047,.051,warm,warm,34)
  }
  wall.fixture((a+b)*.52-.027,(a+b)*.52+.028,soffit-.097,soffit-.074,-7.87,-1.98,warm,34)
  wall.fixture(a+.342,a+.681,floor+1.012,floor+1.434,-2.047,-1.914,oak)
  wall.naksSign('naksSaligoKiosk',offset,a+.511,floor+1.235,-1.910)
  wall.round(b-.163,-7.85,floor,floor+.397,.082,.105,cream,cream,20)
  wall.leaves(b-.166,-7.85,floor+.382,.40,.168)
}

function chickenRoom(wall:Wall,offset:number,glazing?:GeometryBatch) {
  const w=wall.width,{floor,soffit,station,back,tables,display}=chicken
  const a=w*chicken.left,b=w*chicken.right
  room(wall,chicken,cement,slab,true)
  wall.fixture(station.left*w,station.right*w,floor,floor+.914,-station.far,-station.near,aluminum,interior)
  wall.fixture(back.left*w,back.right*w,floor,floor+.89,-back.far,-back.near,aluminum,interior)
  wall.fixture(a+.11,a+.84,floor+.884,floor+1.56,-7.54,-6.77,chrome)
  wall.surface(a+.181,a+.771,floor+1.037,floor+1.47,black,-6.761,6)
  wall.fixture(a+.215,a+.704,floor+1.42,floor+1.455,-6.783,-6.726,chrome)
  wall.naksSign('naksTongdakMenu',offset,a+1.983,floor+1.89,-chicken.depth+.02)
  wall.sideSign('naksTongdakMenu',offset,a+.027,-5.78,floor+1.88,1)
  const displayL=display.left*w,displayR=display.right*w
  wall.fixture(displayL,displayR,floor,floor+.768,-display.far,-display.near,aluminum,interior)
  for(const [i,y] of [.775,1.038].entries()) {
    wall.fixture(displayL,displayR,floor+y,floor+y+.024,-display.far,-display.near,chrome)
    for(let j=0;j<6;j++) {
      const d=-display.near-.169-j*.222
      for(const u of [displayL+.18,displayR-.163]) {
        wall.round(u,d,floor+y+.024,floor+y+.104,.073,.075,fry,flesh,interior)
        wall.round(u-.010,d+.026,floor+y+.091,floor+y+.132,.043,.035,flesh,fry,interior)
      }
    }
    if(i===1&&glazing) wall.translucentSide(glazing,displayR,floor+.81,floor+1.306,-display.far,-display.near,1,windowGlass,.10)
  }
  for(const box of tables) {
    const l=box.left*w,r=box.right*w,u=(l+r)*.5,d=-(box.near+box.far)*.5
    wall.fixture(l+.10,r-.10,floor+.692,floor+.743,d-.412,d+.412,oak,interior)
    for(let x=l+.18;x<r-.14;x+=.247) wall.deck(x,x+.027,floor+.744,d-.411,d+.410,paleOak,20)
    for(const x of [l+.164,r-.167]) wall.fixture(x-.018,x+.018,floor,floor+.696,d-.35,d+.35,black)
    for(const v of [d-.546,d+.522]) chair(wall,u,v,floor,.152)
    wall.fixture(u-.10,u+.067,floor+.743,floor+.901,d-.237,d-.099,darkOak,interior)
    wall.fixture(u-.034,u+.011,floor+.902,floor+.960,d-.206,d-.121,cream,interior)
  }
  for(const x of [a+.92,b-.83]) {
    wall.fixture(x-.029,x+.029,soffit-.095,soffit-.057,-8.15,-.621,chrome)
    for(const d of [1.36,3.91,6.53]) wall.fixture(x-.019,x+.020,soffit-.11,soffit-.091,-d-.69,-d+.69,warm,34)
  }
  wall.fixture(a+.459,b-.22,soffit-.574,soffit-.298,-7.84,-7.26,chrome,20)
}

function chair(wall:Wall,u:number,d:number,floor:number,span:number) {
  wall.fixture(u-span,u+span,floor+.422,floor+.462,d-.14,d+.15,black)
  wall.fixture(u-span,u+span,floor+.567,floor+.767,d+.115,d+.158,black)
  for(const x of [u-span+.024,u+span-.024]) {
    wall.fixture(x-.012,x+.012,floor,floor+.751,d+.114,d+.14,black)
    wall.fixture(x-.012,x+.012,floor,floor+.433,d-.132,d-.103,black)
  }
}

export function bongcheon597Forecourt(front:ShopFront,pave:(outline:[number,number][],lift:number,color:Color,kind:number)=>void) {
  const {x,z,ax,az,width}=front
  const at=(u:number,d:number):[number,number]=>[x+ax*u*width-az*d,z+az*u*width+ax*d]
  pave([at(-.071,-.034),at(1.148,-.034),at(1.095,3.52),at(-.071,3.70)],.127,granite,36)
  pave([at(-.071,3.70),at(1.095,3.52),at(1.252,6.58),at(-.215,6.81)],.108,curbAsphalt,4)
  pave([at(-.071,3.66),at(1.095,3.48),at(1.095,3.56),at(-.071,3.74)],.139,slab,20)
  pave([at(.500,.09),at(1.01,.09),at(1.01,.64),at(.500,.64)],.141,darkOak,20)
  pave([at(1.013,-9.18),at(1.255,-9.11),at(1.257,.088),at(1.013,.088)],.136,cement,20)
}
