import { Color } from 'three'
import { anamSign } from './anam-signs'
import type { Geography } from './geo'
import { Wall } from './gwanak-facades'
import { streetShrub } from './kkachigogae-street'
import { rearSixCoffee, rearSixCoffeeCounter, rearSixDepth, rearSixDiningSeats, rearSixFloor, rearSixOut, rearSixParking, rearSixPoint,
  rearSixPole, rearSixStair, rearSixStudio, rearSixUpper, rearSixWidth } from './ku-rear-six-layout'
import { kuForecourtAggregate, kuPoliticalGatePavers } from './ku-street-materials'
import type { GeometryBatch, Normal, Vertex } from './meshes'
import { tube } from './traffic-fixtures'

const yellow=new Color('#eac129')
const yellowShade=new Color('#af870d')
const cream=new Color('#cabda0')
const stone=new Color('#9e9b94')
const white=new Color('#d1cfc2')
const rust=new Color('#814d42')
const metal=new Color('#3d4445')
const glass=new Color('#455854')
const glassDark=new Color('#242b2a')
const wood=new Color('#85664b')
const green=new Color('#376754')
const burgundy=new Color('#733a47')
const black=new Color('#292c2b')
const floorTile=new Color('#888680')
const cables=new Color('#252524')
const warm=new Color('#b8a373')
const front:Normal=[rearSixOut[0],0,rearSixOut[1]]
const up:Normal=[0,1,0]
const down:Normal=[0,-1,0]
const roofHeight=6.47
const along=[rearSixOut[1],-rearSixOut[0]] as const
type At = (u:number,d:number,y:number)=>Vertex

function closedFront(wall:Wall,left:number,right:number,low:number,high:number) {
  wall.surface(left,right,low,high,black,-.16,6)
  wall.glass(left+.04,right-.04,low+.04,high-.04,glass,1,-.139,.28)
}

function cafe(batch:GeometryBatch,wall:Wall,at:At,sign:(name:Parameters<typeof anamSign>[0])=>number) {
  const c=rearSixCoffee,k=rearSixCoffeeCounter
  const center=(c.left+c.right)*.5
  wall.fixture(c.left,c.right,2.60,3.63,-.06,.18,yellow,6)
  wall.fixture(c.left-.03,c.right+.03,3.43,3.65,.04,.26,yellow,20)
  wall.signFace(sign('rearSixPaiks'),4.32,.73,center,3.10,.217)
  wall.signFace(sign('rearSixPaiksBranch'),.62,.15,c.right-.42,2.83,.198)
  wall.shopAwning(c.left,c.right,2.73,2.47,.83,yellow,yellow,yellowShade)
  wall.panel(c.left,c.right,2.38,2.595,yellow,.947,6)
  wall.signFace(sign('rearSixPaiksEnglish'),1.80,.158,c.right-1.32,2.492,.955)
  for(let u=c.left+.12;u<c.right;u+=.204) {
    wall.disc(u,2.333,.949,.084,yellow)
  }
  wall.fixture(c.left,c.doorLeft,.04,2.42,-.14,.067,yellow,20)
  wall.fixture(c.doorRight,c.doorRight+.14,.05,2.44,-.09,.09,yellow,20)
  wall.fixture(c.doorRight,c.right,.06,.97,-.11,.148,yellow,20)
  wall.fixture(c.doorRight,c.right,2.17,2.39,-.11,.11,yellow,20)
  wall.fixture(c.right-.165,c.right,.05,2.44,-.11,.079,yellow,20)
  for(const [l,r] of [[c.doorRight+.13,c.doorRight+1.56],[c.doorRight+1.62,c.right-.18]])
    wall.panel(l,r,.22,.82,yellowShade,.163,20)
  wall.fixture(c.doorRight+.10,c.right-.12,.96,1.04,-.05,.32,wood,20)
  for(const [name,u,width] of [
    ['rearSixPaiksMenu',c.doorRight+.72,1.08],
    ['rearSixPaiksBeans',c.right-.59,.92],
  ] as const) wall.signFace(sign(name),width,.65,u,1.84,.029)
  wall.deck(c.left+.008,c.right-.012,.003,-c.depth,.25,floorTile,kuForecourtAggregate)
  wall.deck(c.left,c.right,2.66,-c.depth,.04,warm,20,down)
  wall.surface(c.left,c.right,0,2.66,white,-c.depth,20)
  wall.side(c.left,0,2.66,-c.depth,.011,1,yellowShade,20)
  wall.side(c.right,0,2.66,-c.depth,.011,-1,yellowShade,20)
  wall.fixture(k.left,k.right,.02,1.02,-k.far,-k.near,yellowShade,20)
  wall.fixture(k.left-.047,k.right+.04,1.02,1.11,-k.far-.052,-k.near+.05,wood,20)
  wall.fixture(c.right-1.57,c.right-.24,1.11,1.65,-1.35,-.78,metal,20)
  for(let i=0;i<4;i++) {
    const u=c.right-1.24+i*.20
    wall.fixture(u-.059,u+.059,1.67,1.85,-1.25,-1.05,white,20)
  }
  wall.fixture(c.left+.08,c.left+.39,.06,.91,-4.48,-2.71,wood,20)
  wall.fixture(c.left+.14,c.left+.21,1.06,1.54,-2.67,-2.35,black,20)
  wall.fixture(c.left+.16,c.left+.22,1.16,1.47,-2.63,-2.39,glass,22)
  for(const u of [c.doorLeft+.39,c.right-1.30]) wall.fixture(u-.51,u+.51,2.58,2.637,-4.52,-.33,white,19,.54)

  const leaf=new Wall(batch,at(c.doorLeft,-.83,0),at(c.doorLeft,0,0),[-along[0],0,-along[1]],2.37)
  leaf.glass(.047,.784,.60,2.19,glass,1,.026,.30)
  for(const u of [.03,.807]) leaf.fixture(u-.027,u+.027,.045,2.34,-.021,.048,yellow,20)
  for(const h of [.06,.55,2.23]) leaf.fixture(.011,.822,h,h+.068,-.021,.044,yellow,20)
  leaf.surface(.039,.795,.12,.55,yellow,0,20)
  leaf.signFace(sign('rearSixPaiksEnglish'),.61,.135,.43,1.18,.063)
  leaf.fixture(.099,.143,.99,1.14,.032,.091,metal)
}

function studio(wall:Wall,sign:(name:Parameters<typeof anamSign>[0])=>number) {
  const s=rearSixStudio
  const u=(s.left+s.right)*.5
  wall.fixture(s.left,s.right,2.58,3.61,-.05,.234,white,20)
  wall.fixture(s.left-.023,s.left+.071,2.59,3.64,.18,.265,metal)
  wall.signFace(sign('rearSixStudioMain'),s.right-s.left-.34,.81,u,3.12,.258)
  wall.shopAwning(s.left,s.right,2.56,2.33,.91,cream,cream,new Color('#a98f79'))
  for(let x=s.left+.13;x<s.right-.06;x+=.25) wall.disc(x,2.30,1.018,.126,cream)
  const left=s.left+.08,right=s.right-.03
  for(const [a,b] of [[left,s.doorLeft-.06],[s.doorRight+.03,right]]) {
    wall.glass(a,b,.22,2.27,glass,1,.022,.48)
    wall.surface(a,b,.28,1.17,green,.055,20)
    wall.fixture(a,b,1.17,1.27,.03,.071,yellowShade,20)
    wall.signFace(sign(a<s.doorLeft?'rearSixStudioServices':'rearSixStudioPortraits'),b-a-.10,.77,(a+b)*.5,.704,.076)
  }
  for(const x of [left,s.doorLeft,s.doorRight,right]) wall.fixture(x-.034,x+.034,.045,2.36,-.08,.078,metal,20)
  const edge=s.doorRight
  wall.glass(edge-.044,edge+.025,.38,2.22,glass,1,.048,.17)
  wall.fixture(edge-.032,edge+.042,.09,2.32,-.79,.018,metal,20)
  wall.fixture(edge-.029,edge+.038,.90,1.14,.012,.088,metal)
  wall.deck(left,right,.002,-s.depth,.09,floorTile,kuForecourtAggregate)
  wall.deck(left,right,2.65,-s.depth,0,cream,20,down)
  wall.side(left,.01,2.67,-s.depth,.004,1,white,20)
  wall.side(right,.01,2.67,-s.depth,.004,-1,white,20)
  wall.surface(left,right,0,2.67,white,-s.depth,20)
  wall.surface(left+.29,left+1.44,1.27,2.00,green,-s.depth+.013,20)
  wall.signFace(sign('rearSixStudioPortraits'),1.10,.56,left+.88,1.64,-s.depth+.021)
  for(const x of [left+.44,right-.61])
    wall.fixture(x-.25,x+.25,.26,.29,-3.52,-3.08,wood,20)
}

function printFront(wall:Wall,sign:(name:Parameters<typeof anamSign>[0])=>number) {
  const end=rearSixCoffee.left-.14
  closedFront(wall,.46,end,.11,2.47)
  wall.surface(.52,end,.21,1.04,green,.036,20)
  wall.fixture(.39,end+.04,2.48,2.67,-.045,.29,white,20)
  wall.fixture(.37,end+.02,1.01,1.14,.006,.070,burgundy,20)
  wall.signFace(sign('rearSixPrinters'),2.07,.32,end*.58,1.41,.05)
  wall.signFace(sign('rearSixPrinterStrip'),end-.56,.095,(.54+end)*.5,1.082,.089)
  for(const u of [.46,1.93,3.15,end]) wall.fixture(u-.027,u+.027,.13,2.49,-.021,.094,metal,20)
  for(const u of [.13,.27,.42]) wall.fixture(u-.06,u+.06,.94,1.38,-.05,.141,cream,20)
  wall.fixture(.61,end,2.83,3.60,-.03,.05,rust,21,9.4)
  for(let h=2.88;h<3.60;h+=.13) wall.surface(.62,end-.04,h,h+.018,metal,.068,6)
}

function stairs(batch:GeometryBatch,at:At,sign:(name:Parameters<typeof anamSign>[0])=>number) {
  const s=rearSixStair,w=s.right-s.left
  const wall=new Wall(batch,at(s.left,0,0),at(s.right,0,0),front,rearSixUpper)
  const stepEdge=new Color('#636869')
  const p=(u:number,d:number,y:number)=>at(s.left+u,d,y)
  for(let i=0;i<s.count;i++) {
    const d=s.start+i*s.run,y=(i+1)*s.rise
    wall.deck(0,w,y,-d-s.run,-d,stone,kuForecourtAggregate)
    wall.surface(0,w,y-s.rise,y,stone,-d,20)
    wall.surface(.024,w-.024,y-.055,y-.014,stepEdge,-d+.004,6)
  }
  wall.deck(0,w,rearSixUpper,-s.end,-s.start-s.count*s.run,floorTile,20)
  wall.deck(w,-s.left,rearSixUpper,-s.doorFront,-s.doorBack,floorTile,20)
  for(const u of [0,w]) {
    for(let i=0;i<6;i++) {
      const d=s.start+5.01*i/5,y=i*.62
      tube(batch,p(u,d,y+.05),p(u,d,y+.88),.019,metal)
      if(i===5) break
      tube(batch,p(u,d,y+.88),p(u,d+1.002,y+1.50),.034,metal)
      tube(batch,p(u,d,y+.21),p(u,d+1.002,y+.83),.014,metal)
    }
  }
  const left=new Wall(batch,p(0,s.end,0),p(0,s.start,0),[-along[0],0,-along[1]],rearSixUpper)
  left.face([[0,-.46],[left.width,-.46],[left.width,1.42],[0,rearSixUpper+.77]],0,stone,21,8.2)
  left.face([[0,rearSixUpper+.77],[left.width,1.42],[left.width,1.52],[0,rearSixUpper+.87]],.041,metal,20)
  const upperSign=new Wall(batch,p(.06,s.start-.45,0),p(w-.03,s.start-.45,0),front,roofHeight)
  upperSign.fixture(.12,1.00,4.03,4.87,-.10,.16,white,20)
  upperSign.signFace(sign('rearSixDiningBlade'),.84,.78,.56,4.45,.174)
}

function dining(batch:GeometryBatch,wall:Wall,at:At,sign:(name:Parameters<typeof anamSign>[0])=>number) {
  const w=rearSixWidth,upper=rearSixUpper
  wall.deck(.025,w-.024,upper,-rearSixDepth+.026,.005,floorTile,kuForecourtAggregate)
  wall.deck(.025,w-.024,roofHeight-.36,-rearSixDepth+.027,.007,white,20,down)
  wall.surface(0,w,upper,roofHeight-.36,white,-rearSixDepth+.085,20)
  wall.surface(0,w,upper,upper+.47,floorTile,-rearSixDepth+.092,20)
  wall.fixture(.012,w-.012,upper,upper+.69,-.40,-.029,metal,6)
  const side=new Wall(batch,at(0,rearSixStair.doorBack,0),at(0,rearSixStair.doorFront,0),[-along[0],0,-along[1]],roofHeight)
  for(const u of [.028,side.width-.025]) side.fixture(u-.031,u+.031,upper,upper+2.17,-.026,.06,metal,20)
  side.fixture(0,side.width,upper+2.12,upper+2.18,-.026,.071,metal,20)
  for(const [i,[u,d]] of rearSixDiningSeats.entries()) {
    const y=upper+.742
    wall.fixture(u-.52,u+.52,y,y+.062,-d-.36,-d+.36,wood,20)
    for(const x of [u-.40,u+.40]) for(const depth of [d-.27,d+.27])
      wall.fixture(x-.021,x+.021,upper,y,-depth-.021,-depth+.021,black)
    for(const offset of [-.54,.54]) {
      const near=-d+offset-.17,far=near+.33,ch=upper+.442
      wall.fixture(u-.22,u+.22,ch-.035,ch,near,far,wood,20)
      for(const x of [u-.192,u+.192]) for(const z of [near+.03,far-.03])
        wall.fixture(x-.018,x+.018,upper,ch,z-.016,z+.016,black)
      const z=offset>0?far:near
      wall.fixture(u-.21,u+.21,ch+.13,ch+.39,z-.02,z+.014,wood,20)
      for(const x of [u-.20,u+.20]) wall.fixture(x-.016,x+.016,ch,ch+.44,z-.021,z+.021,black)
    }
    if(i%2===0) {
      tube(batch,at(u-.25,d+.15,y+.067),at(u-.25,d+.15,y+.174),.064,warm,.072)
      tube(batch,at(u-.08,d+.15,y+.066),at(u-.08,d+.15,y+.126),.041,cream,.044)
    }
  }
  for(const [u,d] of [[3.23,2.89],[7.15,2.96],[11.75,2.88],[5.32,5.27],[10.4,5.26]]) {
    tube(batch,at(u,d,roofHeight-.37),at(u,d,roofHeight-.56),.016,black)
    tube(batch,at(u,d,roofHeight-.56),at(u,d,roofHeight-.71),.16,warm,.202)
  }
  wall.fixture(.34,1.69,upper+.02,upper+.83,-7.15,-6.53,wood,20)
  wall.signFace(sign('rearSixDiningRoom'),1.12,.29,.99,upper+1.48,-8.38)
}

function streetSide(batch:GeometryBatch,at:At,sign:(name:Parameters<typeof anamSign>[0])=>number) {
  const {u,d}=rearSixPole
  tube(batch,at(u,d,-.10),at(u,d,7.98),.127,stone,.104)
  tube(batch,at(u,d,.05),at(u,d,.92),.153,black,.139)
  for(let i=0;i<4;i++)
    tube(batch,at(u,d,.24+i*.16),at(u,d,.31+i*.16),.154,yellowShade,.154)
  const utility=new Wall(batch,at(u-.56,d-.23,0),at(u+.56,d-.23,0),front,7)
  utility.fixture(.38,.68,4.70,5.24,-.12,.018,metal,20)
  for(const [key,h,w] of [
    ['rearSixTowZone',2.01,.76],['rearSixOneWay',1.12,.75],
  ] as const) {
    utility.fixture(.56-w*.5,.56+w*.5,h-.185,h+.185,-.058,.03,white,20)
    utility.signFace(sign(key),w-.027,.32,.56,h,.038)
  }
  utility.disc(.56,2.65,.041,.259,new Color('#983e45'))
  utility.disc(.56,2.65,.047,.215,new Color('#37628b'))
  utility.face([[.38,2.548],[.42,2.493],[.741,2.75],[.703,2.80]],.052,new Color('#aa4b4c'))
  utility.disc(.56,1.568,.041,.249,new Color('#a34048'))
  utility.surface(.373,.747,1.516,1.620,white,.052,20)
  const split=[[-2.2,-.34,3.94],[3.1,-.27,3.76],[9.55,-.28,3.72],[u,d,4.15]] as const
  for(let wire=0;wire<4;wire++) for(let i=0;i<split.length-1;i++) {
    const [a,b,c]=split[i],[x,z,y]=split[i+1]
    const h=.107*wire
    tube(batch,at(a,b-.08*wire,c+h),at((a+x)*.5,(b+z)*.5-.08*wire,(c+y)*.5+h-.12),.013,cables)
    tube(batch,at((a+x)*.5,(b+z)*.5-.08*wire,(c+y)*.5+h-.12),at(x,z-.08*wire,y+h),.013,cables)
  }
  for(let wire=0;wire<3;wire++)
    tube(batch,at(u,d,6.69+.28*wire),at(6.2,-12.0,6.23+.22*wire),.017,cables)
}

export function drawRearSix(batch:GeometryBatch,geo:Geography) {
  const terrain=(x:number,z:number)=>geo.meshHeight(x,z),floor=rearSixFloor(terrain),w=rearSixWidth
  const at=(u:number,d:number,y:number):Vertex=>{
    const [x,z]=rearSixPoint(u,d)
    return [x,floor+y,z]
  }
  const wall=new Wall(batch,at(0,0,0),at(w,0,0),front,roofHeight)
  wall.surface(0,w,-.72,0,stone,0,21,8.2)
  for(const [l,r] of [[0,.44],[rearSixCoffee.left-.12,rearSixCoffee.left],[rearSixCoffee.right,rearSixStudio.left],[rearSixStudio.right,w]])
    wall.fixture(l,r,0,3.64,-.12,.033,rust,21,9.4)
  wall.surface(0,w,2.77,3.63,rust,.009,21,9.4)
  wall.surface(0,w,3.63,6.40,metal,-.405,20)
  wall.glass(.12,w-.12,rearSixUpper+.68,6.31,glassDark,2,-.379,.44)
  wall.fixture(0,w,6.38,6.49,-.59,.65,metal,20)
  wall.fixture(0,w,3.60,3.71,-.46,.57,metal,20)
  wall.fixture(0,w,5.01,5.078,-.44,.57,metal,20)
  for(const [lower,upper,start] of [[3.70,5.03,.19],[5.08,6.41,.61]]) {
    for(let u=start;u<w-.11;u+=.95) {
      wall.side(u,lower,upper,-.43,.55,1,metal,20)
      wall.surface(u-.016,u+.016,lower,upper,white,.568,20)
    }
  }
  wall.deck(0,w,roofHeight,-rearSixDepth,0,metal,20)
  const north=wall.segment([0,0],[0,-rearSixDepth])
  const south=wall.segment([w,-rearSixDepth],[w,0])
  const back=wall.segment([0,-rearSixDepth],[w,-rearSixDepth])
  for(const face of [south,back]) {
    face.surface(0,face.width,-.69,roofHeight,white,0,20)
    for(const u of [.67,face.width-.88]) {
      face.surface(u-.021,u+.021,.54,roofHeight-.16,stone,.018,6)
      face.fixture(u-.018,u+.018,.11,roofHeight,-.037,.072,metal,20)
    }
    for(const u of [2.1,4.9,7.1]) face.glass(u-.43,u+.43,4.03,5.77,glass,1,.024,.43)
  }
  const s=rearSixStair,l=s.doorBack,r=s.doorFront
  north.surface(0,north.width,-.69,rearSixUpper,stone,0,20)
  north.surface(0,l,rearSixUpper,roofHeight,white,0,20)
  north.surface(r,north.width,rearSixUpper,roofHeight,white,0,20)
  north.surface(l,r,rearSixUpper+2.18,roofHeight,white,0,20)

  const count=geo.data.storefronts?.length ?? 0
  const sign=(name:Parameters<typeof anamSign>[0])=>anamSign(name,count)
  printFront(wall,sign)
  cafe(batch,wall,at,sign)
  studio(wall,sign)
  const blade=new Wall(batch,at(w-.31,-.13,0),at(w-.31,-.92,0),[along[0],0,along[1]],roofHeight)
  blade.fixture(0,.79,2.81,4.40,-.067,.08,yellow,20)
  blade.signFace(sign('rearSixStudioBlade'),.72,1.44,.395,3.61,.083)
  blade.signFace(sign('rearSixStudioBlade'),.72,1.44,.395,3.61,-.070,false,true)
  stairs(batch,at,sign)
  dining(batch,wall,at,sign)
  streetSide(batch,at,sign)
}

export function drawRearSixParking(batch:GeometryBatch,geo:Geography,
  pave:(outline:[number,number][],lift:number,tint:Color,kind:number)=>void) {
  const lot=rearSixParking
  const terrain=(u:number,d:number)=>geo.meshHeight(...rearSixPoint(u,d))
  const at:At=(u,d,h)=>{
    const [x,z]=rearSixPoint(u,d)
    return [x,terrain(u,d)+h,z]
  }
  type Local=[number,number]
  const surface=(outline:Local[],lift:number,tint:Color,kind=kuForecourtAggregate)=>
    pave(outline.map(([u,d])=>rearSixPoint(u,d)),lift,tint,kind)
  const rect=(left:number,right:number,near:number,far:number,lift:number,tint:Color,kind?:number)=>
    surface([[left,near],[right,near],[right,far],[left,far]],lift,tint,kind)

  const paint=new Color('#a3a097')
  const worn=new Color('#8a7b70')
  const base=new Color('#746267')
  const kerb=new Color('#aba08b')
  surface([[lot.left,lot.mouth],[lot.curb,lot.mouth],[lot.backRight,lot.end],[lot.left,lot.end]],.146,base)
  surface([[lot.left,lot.mouth],[lot.curb,lot.mouth],[lot.curb+.64,.46],[lot.left,.46]],.165,new Color('#9e7880'))
  rect(lot.left,lot.curb+.16,lot.mouth-.28,lot.mouth,.167,kerb,kuPoliticalGatePavers)
  for(const outline of [
    [[13.82,-1.16],[14.91,-1.16],[15.22,.3],[15.00,1.19],[13.82,1.72]],
    [[16.46,-1.14],[16.92,-1.12],[17.23,-.81],[17.17,-.31],[16.58,-.50],[15.97,-.71]],
    [[14.52,3.96],[15.83,3.60],[16.18,4.05],[15.36,4.48],[14.62,4.35]],
    [[17.72,5.21],[18.26,5.12],[19.05,5.84],[18.97,6.09],[18.08,5.94]],
  ] as Local[][]) surface(outline,.171,worn)

  const strip=(a:Local,b:Local,width:number,lift:number,tint:Color)=>{
    const dx=b[0]-a[0],dz=b[1]-a[1],span=Math.hypot(dx,dz)
    const du=-dz*width*.5/span,dd=dx*width*.5/span
    surface([[a[0]+du,a[1]+dd],[b[0]+du,b[1]+dd],
      [b[0]-du,b[1]-dd],[a[0]-du,a[1]-dd]],lift,tint,6)
  }
  for(const [a,b] of [[[14.08,4.18],[14.16,8.24]],[[16.36,3.85],[16.51,8.24]],
    [[18.76,4.09],[18.84,8.24]],[[14.14,4.23],[18.74,4.06]]] as [Local,Local][]) strip(a,b,.090,.177,paint)

  const mortar=new Color('#a7a49a'),blocks=new Color('#c8c3b8'),cap=new Color('#b7b0a0')
  const [first,last]=[-.43,lot.end]
  // Both sides share the same height and footprint as the collision wall.
  const wallSide=(u:number,normal:Normal)=>{
    const quad=(atU:number,a:number,b:number,low:number,high:number,tint:Color,kind:number)=>
      batch.quad(at(atU,a,low),at(atU,b,low),at(atU,b,high),at(atU,a,high),tint,normal,kind)
    quad(u,first,last,-.13,lot.edgeHeight,mortar,8)
    const face=u+Math.sign(u-lot.left)*.003
    for(let row=0;row<7;row++) {
      const low=.023+row*.205,high=low+.192
      for(let start=first-.20*(row%2);start<last;start+=.405) {
        const a=Math.max(first,start+.007),b=Math.min(last,start+.397)
        if(b>a) quad(face,a,b,low,high,blocks,kuForecourtAggregate)
      }
    }
  }
  wallSide(lot.left+.126,[along[0],0,along[1]])
  wallSide(lot.left-.126,[-along[0],0,-along[1]])
  const left=lot.left-.146,right=lot.left+.146
  batch.quad(at(left,first,lot.edgeHeight),at(right,first,lot.edgeHeight),
    at(right,last,lot.edgeHeight),at(left,last,lot.edgeHeight),cap,up,kuForecourtAggregate)
  const u0=lot.left-.16,u1=lot.left+.16
  batch.quad(at(u0,first,-.14),at(u1,first,-.14),at(u1,first,lot.edgeHeight+.03),
    at(u0,first,lot.edgeHeight+.03),blocks,front,kuForecourtAggregate)
  const tail=new Wall(batch,at(lot.left,last,.12),at(lot.backRight,last,.12),front,1)
  tail.fixture(0,tail.width,-.18,lot.backHeight-.11,-.12,.12,blocks,21,1)
  tail.fixture(0,tail.width,lot.backHeight-.11,lot.backHeight-.04,-.15,.15,cap,20)
  for(let i=0;i<10;i++) {
    const u=lot.left+.38+i*.76
    const [x,y,z]=at(u,last+.35,lot.backHeight-.09)
    streetShrub(batch,x,y,z,i,.68,true)
    streetShrub(batch,x,y+.29,z,i+11,.75)
    streetShrub(batch,x+.09,y+.69,z,i+23,.73)
    streetShrub(batch,x+.13,y+1.04,z+.13,i+34,.66)
  }
  const rubber=new Color('#434039')
  for(const u of [15.28,17.63,20.00]) {
    const stop=new Wall(batch,at(u-.60,8.17,.148),at(u+.60,8.17,.148),front,.10)
    stop.fixture(0,1.2,0,.105,-.11,.11,rubber,6)
    for(const joint of [.14,.51,.87]) stop.surface(joint,joint+.12,.029,.096,yellowShade,.114,6)
  }

  const iron=new Color('#66564b')
  const lidRim=new Color('#443b36')
  for(const [u,d,radius] of [[14.07,-.67,.26],[14.22,.05,.30]]) {
    for(let i=0;i<20;i++) {
      const a=i*Math.PI/10,b=(i+1)*Math.PI/10
      const rim=(angle:number)=>at(u+Math.cos(angle)*radius,d+Math.sin(angle)*radius,.184)
      const inner=(angle:number)=>at(u+Math.cos(angle)*(radius-.023),d+Math.sin(angle)*(radius-.023),.188)
      batch.tri(at(u,d,.188),inner(a),inner(b),iron,up,6)
      batch.quad(inner(a),rim(a),rim(b),inner(b),lidRim,up,6)
    }
    for(let off=-.13;off<=.14;off+=.052) strip([u+off,d-.14],[u+off,d+.14],.012,.194,lidRim)
  }
  rect(14.43,15.38,-1.61,-1.22,.190,lidRim,6)
  for(let u=14.45;u<15.35;u+=.062) rect(u,u+.021,-1.59,-1.24,.196,iron,6)
}
