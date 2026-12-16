import { Color } from 'three'
import type { Wall } from './gwanak-facades'
import type { GeometryBatch, Normal } from './meshes'
import { gimbapShop, taeyangPaint } from './naks-shop-layout'

const plaster = new Color(taeyangPaint)
const frame = new Color('#414b43'), leaf = new Color('#48968d'), trim = new Color('#24786d')
const charcoal = new Color('#282f2e'), steel = new Color('#88968d'), opaque = new Color('#354d4a')
const windowTint = new Color('#79938a'), granite = new Color('#a7a196'), floorTile = new Color('#726e64')
const pine = new Color('#bf9466'), brown = new Color('#915e42'), tile = new Color('#d5d5c6')
const black = new Color('#292b29'), warm = new Color('#ffe2a3'), menuBlue = new Color('#718f9a')
const down:Normal = [0,-1,0]

export function taeYangWall(wall:Wall,signOffset:number,glass?:GeometryBatch) {
  const {width:w,height:h,normal}=wall
  const front=normal[2]>.82 && w<11
  const alley=normal[0]>.82 && w>13
  const {left,right,soffit}=gimbapShop
  const sideGlazingLength=5.04
  wall.surface(0,w,soffit,h,plaster,0,20)
  if (front && glass) {
    wall.surface(0,w*left,0,soffit,plaster,0,20)
    wall.surface(w*right+.03,w,0,soffit,plaster,0,20)
    gimbapFront(wall,glass,signOffset)
    gimbapDiningRoom(wall,signOffset)
  } else if (alley && glass) {
    wall.surface(sideGlazingLength,w,0,soffit,plaster,0,20)
    restaurantWindows(wall,glass,.06,sideGlazingLength,signOffset)
  } else {
    wall.surface(0,w,0,soffit,plaster,0,20)
  }

  const levels = [[3.94,5.21],[6.52,7.84],[9.15,10.49],[11.81,h-.39]]
  const cuts = w>12 ? [.046,.237,.434,.632,.826,.954] : [.041,.286,.617,.954]
  for(let level=0;level<levels.length;level++) {
    const [sill,head]=levels[level]
    for(let i=1;i<cuts.length;i++) {
      const left=cuts[i-1]*w+.031,right=cuts[i]*w-.139
      wall.surface(left-.048,right+.046,sill-.049,head+.055,frame,.044,6)
      wall.glass(left,right,sill,head,level>=2 ? windowTint : opaque,1,.051,.48+level*.05)
      wall.surface(left-.051,right+.061,sill-.083,sill-.040,steel,.082,6)
    }
  }
  wall.panel(0,w,h-.145,h+.020,charcoal,.133)

  if (front) {
    wall.panel(w*.21,w*.80,5.44,5.57,new Color('#aa3b37'),.133)
    wall.naksSign('naksRecifit',signOffset,w*.49,5.55,.149)
    wall.naksSign('naksRecifitWindow',signOffset,w*.453,4.55,.110)
    wall.naksSign('naksRecifitWindow',signOffset,w*.78,4.55,.110)
    wall.disc(w*.50,h+.46,.032,.155,granite)
  } else if(alley) {
    for(const [u,y] of [[.426,10.09],[.615,9.91],[.282,6.19],[.745,4.73]]) {
      const x=w*u
      wall.fixture(x-.26,x+.26,y-.20,y+.20,.03,.30,granite)
      wall.surface(x-.172,x+.171,y-.118,y+.125,frame,.307,35)
    }
    wall.panel(w*.470-.023,w*.470+.023,3.15,h-.08,trim,.137)
  }
}

function restaurantWindows(wall:Wall,glass:GeometryBatch,left:number,right:number,signOffset:number,door?:[number,number]) {
  const paneBase=gimbapShop.floor+.112,paneTop=2.66
  const corner=left+(right-left)*.64
  const opening=door ? [[left,door[0]],[door[1],corner-.064],[corner+.061,right]] : [[left,corner-.064],[corner+.061,right]]
  const lower=door ? .01 : .075
  wall.fixture(left,right,2.64,2.96,-.12,.145,trim)
  for(const [l,r] of opening) {
    if(r-l<.055)continue
    wall.translucentPane(glass,l,r,paneBase,paneTop,windowTint,.091)
    wall.fixture(l,r,lower,paneBase,-.081,.131,trim)
    wall.fixture(l,r,1.25,1.287,.071,.130,steel)
    wall.naksSign(r-l < 1.7 ? 'naksGimbapFoodSmall' : 'naksGimbapFood',signOffset,(l+r)*.5,.89,.103)
  }
  for(const x of [left,corner,right]) wall.fixture(x-.062,x+.059,lower,2.89,-.12,.186,trim)
  if (door) {
    const [l,r]=door
    for(const x of [l,r]) wall.fixture(x-.022,x+.023,paneBase-.111,2.66,-.096,.133,frame)
    // The entrance leaf is shown parked behind the fixed panel.
    wall.translucentPane(glass,r+.022,Math.min(right,r+1.11),paneBase,2.65,windowTint,.035)
    wall.fixture(r+.13,r+.16,1.30,1.48,.039,.085,steel)
  }
  wall.panel(left-.03,right+.045,2.94,3.80,steel,.218)
  wall.panel(left+.21,right-.20,3.17,3.54,charcoal,.277)
  wall.naksSign('naksGimbap1939',signOffset,(left+right)*.5,3.375,.293)
  wall.shopAwning(left-.08,right+.055,2.98,2.78,.98,leaf,trim)
  for(let u=left+.14;u<right-.09;u+=.185) wall.round(u,.906,2.720,2.780,.022,.034,warm,warm,34)
}

function gimbapFront(wall:Wall,glass:GeometryBatch,signOffset:number) {
  const w=wall.width
  const {left,right,doorLeft,doorRight,floor,landing}=gimbapShop
  wall.panel(.023,w*left-.15,2.87,3.53,granite,.36,21)
  wall.naksSign('naksTaeyang1939',signOffset,w*.159,3.215,.369)
  wall.shopfront(.14,w*left-.21,.32,2.88,w*.160,1.22,steel,opaque,.093)
  wall.panel(w*left-.16,w*left-.025,.20,2.94,granite,.17,21)
  wall.naksSign('naksTaeyangAddress',signOffset,w*left-.072,2.31,.176)
  restaurantWindows(wall,glass,w*left,w*right-.10,signOffset,[w*doorLeft,w*doorRight])
  const a=w*(doorLeft-.035), b=w*(doorRight+.035)
  const lip=w*right-.08,start=w*left
  for (const [l,r] of [[start,a],[b,lip]]) {
    wall.fixture(l,r,-.78,floor-.064,.025,landing.depth,charcoal)
  }
  wall.deck(start,lip,floor,0,landing.depth,granite,21)
  wall.fixture(a,b,-.80,floor-.04,.024,landing.depth,granite)
  for(let i=1;i<=landing.steps;i++) {
    const near=landing.depth+(i-1)*landing.tread, y=floor-i*landing.riser
    wall.fixture(a,b,-.82,y,near,near+landing.tread,granite)
  }
  for (const [u,d,color] of [[.403,1.05,granite],[.752,1.06,charcoal],[.877,1.06,frame],[.941,.74,charcoal]] as const) {
    wall.round(w*u,d,floor,floor+.25,.107,.154,color)
    wall.leaves(w*u,d,floor+.235,.35,.243)
  }
}

function gimbapDiningRoom(wall:Wall,signOffset:number) {
  const w=wall.width
  const {left,right,floor,soffit,depth,rows,windowSeat,menuTerminal,partition,service,kitchen}=gimbapShop
  const lo=w*left,hi=w*right
  wall.deck(lo,hi,floor,-depth,.01,floorTile,36)
  wall.deck(lo,hi,soffit,-depth,0,tile,6,down)
  wall.side(lo+.012,floor,floor+.93,-depth,0,1,brown,20)
  wall.side(lo+.012,floor+.93,soffit,-depth,-.06,1,tile,21)
  wall.side(hi-.022,floor,soffit,-depth,-5.02,-1,tile,21)
  wall.surface(lo,hi,floor,soffit,tile,-depth,21)
  const strip=w*partition.left
  wall.fixture(strip,w*partition.right,floor,floor+1.03,-partition.far,-partition.near,brown)
  wall.deck(strip-.034,w*partition.right+.034,floor+1.032,-partition.far,-partition.near,pine,20)

  const {left:kl,right:kr,near:kn,far:kf}=kitchen
  wall.fixture(w*kl,w*kr,floor,floor+.93,-kf,-kn,brown)
  wall.fixture(w*kl-.017,w*kr,floor+.93,floor+.985,-kf,-kn+.08,granite)
  wall.surface(w*kl,w*kr,2.25,2.67,new Color('#3a6460'),-depth+.047,6)
  wall.naksSign('naksGimbapKitchen',signOffset,w*.834,2.49,-depth+.079)
  for(let i=0;i<3;i++) {
    const x=w*.624+i*.58
    wall.fixture(x,x+.554,1.98,2.31,-depth+.21,-depth+.28,frame)
    wall.surface(x+.024,x+.535,2.006,2.28,menuBlue,-depth+.291,6)
    for(let row=0;row<3;row++) wall.surface(x+.099,x+.469,2.05+row*.071,2.068+row*.071,tile,-depth+.296,6)
  }

  const {left:sl,right:sr,near:sn,far:sf}=service
  wall.fixture(w*sl,w*sr,floor,floor+.86,-sf,-sn,steel)
  wall.fixture(w*sl-.051,w*sr,floor+.86,floor+.92,-sf,-sn+.04,tile)
  for(let i=0;i<3;i++) {
    const x=w*sl+.19+i*.21
    wall.fixture(x,x+.15,floor+.921,floor+.936,-sf+.19,-sn-.27,[granite,warm,leaf][i])
  }
  const {left:ml,right:mr,near:mn,far:mf}=menuTerminal
  wall.fixture(w*ml,w*mr,floor,floor+1.34,-mf,-mn,granite)
  wall.surface(w*ml+.031,w*mr-.031,floor+.72,floor+1.26,black,-mn+.013,6)
  wall.naksSign('naksGimbapOrder',signOffset,w*(ml+mr)*.5,floor+1.014,-mn+.024)

  for(const {left,right,near,far} of [...rows,windowSeat]) {
    const a=w*left,b=w*right,at=(a+b)*.5
    const bar=near<1
    const y=floor+(bar?.94:.75)
    wall.fixture(a,b,y-.039,y,-far,-near,pine)
    for(const x of [a+.034,b-.091]) for(const d of [near+.051,far-.109]) {
      wall.fixture(x,x+.035,floor,y-.025,-d-.036,-d,charcoal)
    }
    const seat=floor+(bar?.65:.46)
    for(const d of bar ? [far+.19] : [near-.19,far+.21]) {
      const back=d+(d<near?-.145:.145)
      wall.fixture(at-.16,at+.16,seat-.025,seat,-d-.125,-d+.125,pine)
      wall.fixture(at-.162,at+.162,seat+.239,seat+.325,-back-.019,-back+.019,pine)
      for(const x of [at-.159,at+.130]) {
        wall.fixture(x,x+.029,floor,seat+.27,-back-.018,-back+.031,charcoal)
        const other=2*d-back
        wall.fixture(x,x+.029,floor,seat,-other-.018,-other+.021,charcoal)
      }
    }
  }
  for(const u of [.504,.782]) {
    wall.fixture(w*u-.021,w*u+.020,soffit-.087,soffit-.052,-depth+.52,-.74,charcoal)
    for(const d of [1.29,2.68,4.18,5.62,6.99]) {
      wall.round(w*u,-d,soffit-.24,soffit-.086,.045,.045,black)
      wall.round(w*u,-d,soffit-.268,soffit-.236,.036,.041,warm,warm,34)
    }
  }
}

export const corner1941Name = '남부순환로 1941'
export const corner1941RoofRise = 2.05

export function westCorner1941(wall:Wall,signOffset:number) {
  const {width:w,height:h,normal}=wall
  const brick=new Color('#bdb7a3'), darkBrick=new Color('#777974')
  const coal=new Color('#292b28'), sash=new Color('#292c2c')
  const glazing=new Color('#393f49'), plinth=new Color('#515550')
  const front=normal[2]>.84
  const alley=normal[0]<-.83
  if(!front && !alley) {
    wall.surface(0,w,0,h,darkBrick,0,23,.58)
    return
  }

  const topOfShops=3.14
  const roofCoping=new Color('#8b8a80')
  wall.panel(0,w,h-.076,h+.04,roofCoping,.041)
  if(front) {
    const bays=[[.082,.240],[.316,.477],[.550,.716],[.791,.936]] as const
    let topOfBand=topOfShops
    for(const [sill,head] of [[4.33,6.38],[7.48,9.49],[10.62,12.62]]) {
      wall.surface(0,w,topOfBand,sill,brick,0,23,.59)
      let edge=0
      for(const [left,right] of bays) {
        const l=w*left,r=w*right
        wall.surface(edge,l,sill,head,brick,0,23,.59)
        wall.entrance(l,r,sill,head,.105,sash,sash)
        wall.surface(l+.025,r-.025,sill+.03,head-.033,glazing,-.099,22,3.3)
        wall.surface(l-.032,r+.026,sill-.045,sill-.011,sash,.025,6)
        edge=r
      }
      wall.surface(edge,w,sill,head,brick,0,23,.59)
      topOfBand=head
    }
    wall.surface(0,w,topOfBand,h,brick,0,23,.59)
    for(const u of [.052,.295,.529,.768]) {
      wall.fixture(w*u-.037,w*u+.037,3.51,3.755,.015,.12,sash)
    }
    corner1941GroundFloor(wall,signOffset,coal,plinth)
    return
  }

  // The windows beside the main road are stacked in one tall dark frame.
  // The stair tower farther into 245-gil has a separate, narrow glass strip.
  wall.surface(0,w,0,h,darkBrick,0,23,.59)
  wall.surface(w*.52,w,topOfShops,h,brick,.025,23,.59)
  wall.panel(w*.621,w*.908,4.30,12.64,sash,.07,21)
  for(const [low,high] of [[4.48,6.29],[7.35,9.17],[10.37,12.24]]) {
    wall.surface(w*.642,w*.887,low,high,glazing,.084,22,3.3)
    wall.panel(w*.759,w*.763,low,high,sash,.093)
  }
  const stairGlass=new Color('#67808a')
  wall.panel(w*.06,w*.182,2.72,h-.11,sash,.031)
  wall.glass(w*.078,w*.168,2.82,h-.20,stairGlass,7,.054,.76)
  wall.panel(w*.51,w,0,topOfShops,coal,.055,21)
  wall.surface(w*.58,w*.952,.42,2.93,new Color('#3d5553'),.078,22,2.85)
  for(const u of [.58,.688,.795,.895,.952]) wall.panel(w*u-.021,w*u+.021,.42,2.93,sash,.090)
  wall.panel(w*.51,w,.025,.41,plinth,.091,21)
  wall.fixture(w*.924,w*.957,7.66,12.98,.025,.144,new Color('#b9bcb6'))
  for(const [low,high] of [[7.79,9.65],[9.81,12.86]]) {
    wall.panel(w*.928,w*.949,low,high,new Color('#435557'),.154)
    for(let y=low+.16;y<high-.05;y+=.216) {
      wall.surface(w*.933,w*.945,y,y+.042,new Color('#a0afab'),.156,6)
    }
  }

  // The light brick street wall stops at the parapet. The fifth floor is
  // pulled back, with a ribbed metal edge visible from the alley.
  const annex=new Color('#454e50')
  wall.fixture(w*.17,w*.69,h,h+corner1941RoofRise,-7.8,-.34,annex,21)
  wall.surface(w*.204,w*.662,h+.14,h+1.54,stairGlass,-.322,22,.95)
  for(let u=w*.204;u<w*.67;u+=.53) {
    wall.panel(u-.020,u+.020,h+.09,h+1.81,annex,-.305)
  }
  wall.fixture(w*.157,w*.704,h+1.72,h+corner1941RoofRise,-7.86,-.29,annex)
}

function corner1941GroundFloor(wall:Wall,offset:number,coal:Color,plinth:Color) {
  const w=wall.width
  const blackGlass=new Color('#313f40'), yellow=new Color('#b4a237')
  const granite=new Color('#7f837e'), plated=new Color('#b9b9a9')
  const entries=[
    { l:w*.121,r:w*.265,low:.44,tint:coal },
    { l:w*.596,r:w*.721,low:.38,tint:yellow },
  ]
  const head=2.81
  let edge=0
  for(const {l,r,low,tint} of entries) {
    wall.surface(edge,l,0,3.14,coal,.006,21)
    wall.surface(l,r,head,3.14,coal,.006,21)
    wall.entrance(l,r,low,head,.60,coal,granite)
    wall.shopfront(l+.031,r-.031,low,head-.023,(l+r)*.5,r-l-.17,tint,blackGlass,-.55)
    for(let i=0;i<3;i++) {
      wall.fixture(l,r,i*low/3,(i+1)*low/3,-.57,.025-i*.188,granite,20)
    }
    edge=r
  }
  wall.surface(edge,w,0,3.14,coal,.006,21)
  for(const [l,r,low] of [[.272,.360,.49],[.414,.557,.47],[.793,.940,.29]]) {
    wall.panel(w*l,w*r,.021,low,plinth,.040,21)
    wall.surface(w*l,w*r,low,2.86,blackGlass,.045,22,3.20)
  }
  wall.panel(w*.557,w-.024,2.86,3.81,coal,.241,21)
  wall.naksSign('naksNoBrand1941',offset,w*.769,3.38,.264)
  wall.naksSign('naksCornerLease1941',offset,w*.483,1.92,.051)
  wall.naksSign('naksNoBrandEntry1941',offset,w*.854,.792,.054)
  for(let i=0;i<6;i++) {
    const low=1.12+i*.225
    wall.panel(w*.033,w*.095,low,low+.172,plated,.037)
    wall.surface(w*.044,w*.085,low+.078,low+.101,plinth,.046,6)
  }
  wall.fixture(w*.577-.125,w*.577+.124,.04,.924,.23,.31,yellow)
  wall.naksSign('naksCornerMenu1941',offset,w*.577,.507,.319)
}
