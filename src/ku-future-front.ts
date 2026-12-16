import { drawFutureWalk } from './ku-future-walk'
import { Color } from 'three'
import { Wall } from './gwanak-facades'
import {
  futureArcade, kuFutureDoorCenter, kuFutureDoorDepth, kuFutureFrontNormal, kuFutureFrontPoint, kuFutureFrontWidth, kuFuturePlanters, kuFuturePortalHalf,
} from './ku-future-front-layout'
import type { Geography } from './geo'
import type { GeometryBatch, Normal, Vertex } from './meshes'

const roughGranite = 9.35
const granite = new Color('#b9b7ae')
const limestone = new Color('#c6c3b9')
const archShadow = new Color('#79766b')
const archStone = [new Color('#bfbcb2'),new Color('#b5b2a9'),new Color('#c5c1b6')]
const mullion = new Color('#3b4042')
const glass = new Color('#57718c')
const doorGlass = new Color('#28343c')
const plinth = new Color('#a4a196')

function lancetHeight(t:number, rise:number) {
  return (1-Math.abs(t)**1.6)**.72*rise
}

function drawArcade(wall:Wall,ceiling:number) {
  const {bay,end,half,back,inner,outer,height,run,rise,steps}=futureArcade
  wall.surface(0,end,0,ceiling,granite,back,21,roughGranite)
  wall.fixture(end,end+.12,0,ceiling,back,-.01,granite,21,roughGranite)
  wall.deck(0,end,ceiling,back,outer,archShadow,21,[0,-1,0])
  wall.fixture(0,end,0,height,back,outer,plinth,8)
  for(let i=1;i<steps;i++) {
    const h=height-i*rise
    wall.fixture(-i*run,-(i-1)*run,0,h,back,inner,plinth,21)
    wall.fixture(0,end,0,h,outer+(i-1)*run,outer+i*run,plinth,21)
    wall.deck(-i*run,-i*run+.045,h+.005,back,inner,limestone,21)
    wall.deck(0,end,h+.005,outer+i*run-.045,outer+i*run,limestone,21)
  }
  for(let i=0;i<=Math.round(end/bay);i++) {
    const u=i*bay
    wall.fixture(u-half,u+half,-.1,ceiling,inner,outer,granite,21,roughGranite)
    for(const h of [height,3.31,ceiling-.23]) {
      wall.fixture(u-half-.055,u+half+.055,h,h+.13,inner-.07,outer+.07,limestone,21)
    }
    wall.fixture(u-.19,u+.19,ceiling-.19,ceiling,back,inner,archShadow,21)
    wall.deck(u-.19,u+.19,ceiling-.19,back,inner,plinth,21,[0,-1,0])
    if(u>=end) break
    const c=u+bay/2
    wall.deck(c-.045,c+.045,ceiling-.018,back,inner,plinth,21,[0,-1,0])
    wall.fixture(u,u+bay,height,height+.27,back,back+.09,archShadow,21)
    wall.surface(c-1.31,c+1.31,height+.35,ceiling-.55,doorGlass,back+.03,16)
    for(const x of [-1.31,-.65,0,.65,1.31])
      wall.fixture(c+x-.035,c+x+.035,height+.35,ceiling-.55,back+.03,back+.1,mullion)
    for(const y of [height+.35,height+1.38,height+2.62,ceiling-.61])
      wall.surface(c-1.31,c+1.31,y,y+.06,mullion,back+.11,6)
  }
}

export function drawKuFutureFront(batch:GeometryBatch,base:number,eaves:number,ground:number,plaque:number,letters:number) {
  const width = kuFutureFrontWidth
  const center = kuFutureDoorCenter
  const top = eaves+base-ground
  const point = (u:number,y:number,depth:number): Vertex => {
    const [x,z] = kuFutureFrontPoint(u,depth)
    return [x,ground+y,z]
  }
  const wall = new Wall(batch,point(0,0,0),point(width,0,0),[...kuFutureFrontNormal],top)
  const strip = (a:number,b:number,y:number,h:number,d:number,tint=limestone) =>
    wall.panel(a,b,y,y+h,tint,d,21)

  const archHalf = kuFuturePortalHalf
  const archSpring = 2.66
  const archRise = 2.32
  const left = center-archHalf
  const right = center+archHalf
  const plaqueBase = 5.66
  const wingSill = top*.395

  drawArcade(wall,wingSill-.39)
  wall.surface(0,futureArcade.end,wingSill-.39,top,granite,0,21,roughGranite)
  wall.surface(futureArcade.end,left,-3,top,granite,0,21,roughGranite)
  wall.surface(right,width,-3,top,granite,0,21,roughGranite)
  wall.surface(left,right,plaqueBase,top,granite,0,21,roughGranite)
  strip(center-2.71,left,-.05,plaqueBase+.05,.19)
  strip(right,center+2.71,-.05,plaqueBase+.05,.19)
  wall.deck(left,right,-.025,-1.77,.60,plinth,8)

  // The portal is open through the outer ashlar. The glazed doors sit behind its stone vault.
  const arch = (t:number) => archSpring+lancetHeight(t,archRise)
  for (let i = 0; i < 24; i++) {
    const t0 = i/12-1, t1 = (i+1)/12-1
    const u0 = center+archHalf*t0, u1 = center+archHalf*t1
    const y0 = arch(t0), y1 = arch(t1)
    wall.face([[u0,y0],[u1,y1],[u1,plaqueBase],[u0,plaqueBase]],0,limestone,21)
    wall.face([[u0,y0],[u1,y1],[u1,y1+.34],[u0,y0+.34]],.17,archStone[Math.floor(i/2)%3],21)
    wall.face([[u0,y0+.01],[u1,y1+.01],[u1,y1+.10],[u0,y0+.10]],.21,limestone,21)
    const du = u1-u0, dy = y1-y0, span = Math.hypot(du,dy)
    const [nx,,nz] = kuFutureFrontNormal
    const soffit: Normal = [nz*dy/span,-du/span,-nx*dy/span]
    batch.quad(point(u0,y0,.21),point(u1,y1,.21),point(u1,y1,-1.76),point(u0,y0,-1.76),
      archShadow,soffit,21,0,1.97,span)
    wall.face([[u0,archSpring],[u1,archSpring],[u1,y1],[u0,y0]],kuFutureDoorDepth,doorGlass,6)
  }
  for (const side of [-1,1]) {
    const u = center+side*archHalf
    const [nx,,nz] = kuFutureFrontNormal
    batch.quad(point(u,0,.21),point(u,0,-1.76),point(u,archSpring,-1.76),point(u,archSpring,.21),
      archShadow,[-side*nz,0,side*nx],21,0,1.97,archSpring)
    strip(u-.045,u+.045,0,archSpring,.21)
  }
  wall.surface(left,right,0,archSpring,doorGlass,kuFutureDoorDepth,6)
  for (const offset of [-1.67,-.90,0,.90,1.67]) {
    const u = center+offset
    wall.surface(u-.028,u+.028,.025,arch(offset/archHalf)-.03,mullion,-1.735,6)
  }
  for (const y of [.12,1.01,2.19,2.69,3.15,3.62,4.12]) {
    const half = y<=archSpring ? archHalf : archHalf*(1-((y-archSpring)/archRise)**(1/.72))**(1/1.6)
    wall.surface(center-half,center+half,y,y+.045,mullion,-1.732,6)
  }
  for (const u of [center-.13,center+.13]) wall.surface(u-.019,u+.019,.84,1.22,limestone,-1.728,6)
  wall.signFace(letters,2.6,.25,center,2.44,-1.725)

  strip(center-2.80,center+2.80,plaqueBase-.13,.15,.25)
  strip(center-2.80,center+2.80,plaqueBase+.06,1.01,.10)
  for (let i = -3; i <= 3; i++) {
    const u = center+i*.72
    strip(u-.05,u+.05,plaqueBase+.10,.92,.145)
  }
  wall.signFace(plaque,4.30,.44,center+.39,plaqueBase+.56,.17)
  const crest = center-2.08
  const crestTop = plaqueBase+.75
  wall.face([[crest-.17,crestTop],[crest+.17,crestTop],[crest+.14,crestTop-.23],[crest-.14,crestTop-.23]],.153,plinth)
  wall.face([[crest-.14,crestTop-.23],[crest+.14,crestTop-.23],[crest,crestTop-.35],[crest,crestTop-.35]],.153,plinth)

  const window = (u:number,half:number,bottom:number,spring:number,rise:number,d=.10) => {
    const l = u-half, r = u+half
    wall.surface(l,r,bottom,spring,glass,d,17)
    for (let index = 0; index < 12 && rise>0; index++) {
      const a = index/6-1, b = (index+1)/6-1
      const x0 = u+half*a, x1 = u+half*b
      const y0 = spring+lancetHeight(a,rise), y1 = spring+lancetHeight(b,rise)
      wall.face([[x0,spring-.01],[x1,spring-.01],[x1,y1],[x0,y0]],d,glass,17)
      wall.face([[x0,y0],[x1,y1],[x1,y1+.10],[x0,y0+.10]],d+.045,limestone,21)
    }
    for (const x of [l,r]) strip(x-.058,x+.058,bottom,spring-bottom,d+.06)
    strip(l-.078,r+.078,bottom-.10,.12,d+.09)
    for (let y = bottom+.49; y<spring; y+=.58) wall.surface(l,r,y,y+.033,mullion,d+.014,6)
  }

  const belt = 6.86
  const upperBottom = top*.55
  const upperSpring = top*.866
  strip(0,width,belt,.21,.34)
  strip(0,width,upperBottom-.28,.16,.19)
  strip(0,width,top-.50,.19,.23)
  strip(0,width,top-.21,.21,.27)
  for (let i=-3; i<=3; i++) {
    const u=center+i*.72
    strip(u-.24,u+.24,top-.21,.59,.24)
    strip(u-.16,u+.16,top-.04,.31,.26,archShadow)
  }
  for (let i = -2.5; i<=2.5; i++) {
    const u = center+i*.78
    window(u,.29,belt+.33,upperBottom-.36,0)
    window(u,.29,upperBottom+.49,upperSpring+.12,.41)
    strip(u-.285,u+.285,upperBottom-.24,.54,.15)
    const panelTip = upperBottom+.23
    wall.face([[u-.11,panelTip-.13],[u,panelTip],[u+.06,panelTip-.04],[u-.11,panelTip-.21]],.156,plinth,21)
  }

  for (const side of [-1,1]) {
    const inner = center+side*4.64
    const outside = side<0 ? 0 : width
    const count = Math.round(Math.abs(outside-inner)/4.17)
    const bay = Math.abs(outside-inner)/count
    for (let i = 0; i < count; i++) {
      const u = inner+side*bay*(i+.5)
      const pier = u+side*bay*.5
      // Tall glazed pairs share a pointed head and a carved band above the lower windows.
      const half = Math.min(1.47,bay*.38)
      const bayLeft=u-half, bayRight=u+half, lintel=wingSill-.39
      const open=side<0 && u<futureArcade.end
      wall.deck(bayLeft,bayRight,lintel,.04,1.02,archShadow,21,[0,-1,0])
      strip(bayLeft-.115,bayRight+.115,lintel,.28,1.02)
      strip(bayLeft-.095,bayRight+.095,lintel+.28,.085,1.09)
      if(!open) {
        wall.surface(bayLeft,bayRight,.27,lintel,doorGlass,.041,16)
        for (const x of [bayLeft,bayRight]) strip(x-.115,x+.115,.17,lintel-.17,.91,granite)
        for (const x of [u-.73,u,u+.73]) wall.surface(x-.027,x+.027,.32,lintel-.034,mullion,.061,6)
        for (const y of [1.18,2.66,3.92]) wall.surface(bayLeft,bayRight,y,y+.043,mullion,.071,6)
      }
      for (const offset of [-.57,.57]) {
        window(u+offset,.42,wingSill+.60,upperBottom-.35,0)
        window(u+offset,.42,upperBottom+.21,upperSpring-.23,.44)
      }
      for (let j=0;j<16;j++) {
        const a = j/8-1, b = (j+1)/8-1
        const y = upperSpring-.13+lancetHeight(a,.98)
        const nextY = upperSpring-.13+lancetHeight(b,.98)
        wall.face([[u+a*half,y],[u+b*half,nextY],[u+b*half,nextY+.17],[u+a*half,y+.17]],.23,limestone,21)
      }
      const foot=side<0 && pier<futureArcade.end+.01 ? lintel : -.10
      strip(pier-.28,pier+.28,foot,top+.35-foot,.45,granite)
      strip(pier-.42,pier+.42,wingSill+.03,.37,.56)
      strip(pier-.38,pier+.38,top+.12,.17,.56)
      wall.gableRoof(pier-.47,pier+.47,0,.61,top+.44,top+.78,limestone)
      for (const fraction of [.20,.48,.76]) {
        const merlon = pier-side*bay*fraction
        strip(merlon-.23,merlon+.23,top,.33,.25)
      }
    }

    const u = center+side*3.71
    const tower = [[u-1.02,0],[u-1.02,.52],[u-.52,1.14],[u+.52,1.14],[u+1.02,.52],[u+1.02,0]] as const
    for (let i = 1; i<tower.length; i++) {
      const face = wall.segment(tower[i],tower[i-1])
      face.surface(0,face.width,-.20,top+1.50,granite,0,21,roughGranite)
      for (const y of [.06,belt,upperBottom+1,top-.02,top+1.37])
        face.panel(0,face.width,y,y+.18,limestone,.085,21)
      if (i===3) for (const y of [1.16,upperBottom+1.63,top+.44]) {
        face.panel(face.width*.25,face.width*.75,y,y+1.0,limestone,.059,21)
        face.surface(face.width*.33,face.width*.67,y+.083,y+.91,glass,.065,17)
      }
    }
    const crown = top+1.50
    const roofCenter = point(u,crown,.46)
    for (let i = 0; i<tower.length; i++) {
      const [a,ad] = tower[i]
      const [b,bd] = tower[(i+1)%tower.length]
      batch.tri(roofCenter,point(a,crown,ad),point(b,crown,bd),limestone,[0,1,0],21)
    }
  }
}

export function drawKuFutureForecourt(batch:GeometryBatch,geo:Geography,
  pave:(outline:[number,number][],lift:number|((x:number,z:number)=>number),tint:Color,kind:number)=>void) {
  const p = kuFutureFrontPoint
  const tile = (left:number,right:number,back:number,front:number,lift:number,tint:Color,kind=8) =>
    pave([p(left,back),p(right,back),p(right,front),p(left,front)],lift,tint,kind)
  const center = kuFutureDoorCenter
  const concrete = new Color('#a9a69d')
  const soil = new Color('#6c6a42')
  drawFutureWalk(batch,geo,pave)
  const yellow = new Color('#d6a331')
  tile(center-2.71,center+2.71,.46,2.2,.16,concrete)
  tile(center+.73,center+1.02,.58,2.20,.186,yellow,9)
  tile(center+.73,center+2.15,.59,.89,.18,yellow,9)
  const curb = (a:number,b:number,da:number,db:number,normal:Normal) => {
    const [ax,az]=p(a,da), [bx,bz]=p(b,db)
    const ay=geo.meshHeight(ax,az), by=geo.meshHeight(bx,bz)
    batch.quad([ax,ay+.045,az],[bx,by+.045,bz],[bx,by+.47,bz],[ax,ay+.47,az],plinth,normal,21,0,Math.hypot(ax-bx,az-bz),.245)
  }
  const [nx,,nz]=kuFutureFrontNormal
  for (const [a,b] of kuFuturePlanters) {
    tile(a,b,.20,2.20,.468,concrete)
    tile(a+.15,b-.15,.32,2.05,.478,soil,0)
    curb(a,b,2.20,2.20,[nx,0,nz])
    curb(a,a,.20,2.20,[-nz,0,nx])
    curb(b,b,.20,2.20,[nz,0,-nx])
  }
}
