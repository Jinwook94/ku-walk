import { Color } from 'three'
import { anamSign } from './anam-signs'
import type { Geography } from './geo'
import { Wall } from './gwanak-facades'
import { mihakDepth, mihakFloor, mihakFoyer, mihakNormal, mihakPoint, mihakPoles, mihakWidth } from './ku-mihak-layout'
import type { GeometryBatch, Vertex } from './meshes'
import { cable, utilityPole } from './naks-bongcheon-244'
import { Site } from './sadang-landmarks'
import { tube } from './traffic-fixtures'

const stone=new Color('#b8b1a4')
const paleStone=new Color('#ccc2b3')
const joints=new Color('#968e85')
const trim=new Color('#999388')
const roof=new Color('#443f3c')
const glass=new Color('#557c7e')
const curved=new Color('#69a0a3')
const frame=new Color('#a7a9a0')
const shutterSteel=new Color('#aeb1a9')
const red=new Color('#a76355')
const blue=new Color('#78a1b2')
const yellow=new Color('#c6a454')
const cream=new Color('#d4cabc')
const tile=new Color('#929b92')
const bronze=new Color('#61695f')
const concrete=new Color('#a09d92')
const brick=new Color('#835f52')
const dark=new Color('#343631')
const lamp=new Color('#eae4d1')
const poleBlue=new Color('#355d91')
const poleGreen=new Color('#5a9870')

function stoneFace(wall:Wall,a:number,b:number,low:number,high:number) {
  wall.surface(a,b,low,high,stone,0,21)
  for(let u=a+1.31;u<b;u+=1.31) wall.surface(u-.006,u+.006,low,high,joints,.008,6)
  for(let y=low+.72;y<high;y+=.72) wall.surface(a,b,y-.006,y+.006,joints,.008,6)
}

function window(wall:Wall,a:number,b:number,low:number,high:number,barred=false) {
  wall.fixture(a-.08,b+.08,low-.078,high+.079,-.041,.101,trim)
  wall.glass(a,b,low,high,glass,1,.115,.58)
  for(const u of [a,b]) wall.fixture(u-.027,u+.027,low,high,.112,.145,frame)
  for(const y of [low,high]) wall.fixture(a,b,y-.028,y+.027,.110,.146,frame)
  wall.fixture(a-.141,b+.151,low-.102,low-.047,-.013,.20,paleStone)
  if(barred) for(let u=a+.07;u<b-.03;u+=.114) wall.fixture(u-.007,u+.007,low,high,.155,.22,frame)
}

export function drawStripedShutter(wall:Wall,a:number,b:number,depth:number) {
  wall.fixture(a,b,.016,2.37,depth-.061,depth+.022,shutterSteel)
  for(let i=0;i<38;i++) {
    const y=.056+i*.058
    const tint=[2,13,24,34].includes(i)?red:[6,9,20,27].includes(i)?blue:[10,18,29].includes(i)?yellow:shutterSteel
    wall.surface(a+.023,b-.022,y,y+.050,tint,depth+.030,6)
    wall.surface(a+.023,b-.022,y+.050,y+.057,joints,depth+.028,6)
  }
  for(const u of [a,b]) wall.fixture(u-.025,u+.025,-.007,2.48,depth+.015,depth+.059,trim)
  wall.fixture(a,b,.020,.064,depth+.014,depth+.069,trim)
}

export function drawMihak(batch:GeometryBatch,storefrontCount:number) {
  const at=(u:number,d:number,y:number):Vertex=>{
    const [x,z]=mihakPoint(u,d)
    return [x,mihakFloor+y,z]
  }
  const {left,right,doorLeft,doorRight,depth,soffit}=mihakFoyer
  const w=mihakWidth,back=mihakDepth,top=13.88,lowerRoof=11.04
  const wall=new Wall(batch,at(0,0,0),at(w,0,0),mihakNormal,top)
  const box=(a:number,b:number,near:number,far:number,y:number,high:number,ink:Color,kind=6,style=0)=>
    wall.fixture(a,b,y,high,-far,-near,ink,kind,style)
  const sign=(key:Parameters<typeof anamSign>[0],width:number,height:number,u:number,y:number,d:number)=>
    wall.signFace(anamSign(key,storefrontCount),width,height,u,y,d)

  const coreL=4.63,coreR=7.03,core=(coreL+coreR)*.5
  stoneFace(wall,0,coreL,2.58,lowerRoof)
  stoneFace(wall,coreR,w,2.58,top-.31)
  wall.fixture(coreL-.15,coreL+.021,2.61,top-.24,-.053,.146,paleStone,23,4)
  wall.fixture(coreR-.020,coreR+.17,2.61,top-.24,-.053,.146,paleStone,23,4)
  wall.glass(coreL+.037,coreR-.039,3.10,top-.31,glass,6,.049,.62)
  wall.curvedGlass(core,.67,3.098,top-.27,curved,5,.65)
  for(let floor=0;floor<4;floor++) {
    const y=3.15+floor*2.64
    box(coreL+.09,coreR-.09,.32,.91,y-.078,y+.04,trim)
    for(let i=0;i<9;i++) {
      const u=coreL+.13+i*.224
      box(u,u+.234,.49,.90,y+i*.141-.071,y+i*.141+.01,trim)
    }
    tube(batch,at(coreL+.12,.46,y+.75),at(coreR-.22,.46,y+1.85),.020,frame,.024,6)
  }
  for(const [i,y] of [3.94,6.63,9.29,11.82].entries()) {
    window(wall,8.19,11.26,y,y+(i<3?1.36:.91))
    wall.fixture(8.04,11.43,y+(i<3?1.43:.97),y+(i<3?1.51:1.038),-.032,.177,paleStone)
    if(i<3) {
      window(wall,.80,3.32,y+.21,1.02+y)
      wall.surface(.80,3.32,y+.23,y+.61,i%2?cream:trim,.128,6)
    }
  }
  wall.fixture(coreL-.20,w+.02,top-.28,top+.018,-.081,.198,roof)
  wall.fixture(0,coreL-.21,lowerRoof-.16,lowerRoof+.042,-.067,.17,roof)
  wall.deck(0,w,lowerRoof,-back,0,roof,20)
  box(4.45,w-.072,.95,back-.41,lowerRoof,top-.165,stone,21)
  box(4.39,w+.02,.89,back-.34,top-.186,top+.052,roof)

  wall.fixture(0,4.19,2.31,2.66,-.13,.235,paleStone)
  wall.fixture(7.42,w,2.31,2.66,-.13,.174,paleStone)
  drawStripedShutter(wall,.08,2.13,.111)
  drawStripedShutter(wall,2.17,4.12,.111)
  drawStripedShutter(wall,7.52,w-.059,.044)
  wall.surface(0,w,-.28,.015,concrete,0,21)

  for(const u of [4.24,7.38]) {
    wall.round(u,.159,-.12,2.45,.171,.16,paleStone,trim,21)
    wall.fixture(u-.204,u+.198,2.30,2.48,-.022,.352,paleStone,21)
  }
  wall.fixture(4.03,7.62,2.43,3.01,-.077,.363,stone,21)
  wall.fixture(3.92,7.73,2.96,3.104,-.063,.512,paleStone,21)
  wall.fixture(3.96,7.67,2.478,2.570,-.081,.438,trim,21)
  for(const u of [4.34,5.03,6.66,7.33]) wall.surface(u-.013,u+.013,2.58,2.97,joints,.374,6)
  sign('mihakName',1.92,.28,5.86,2.75,.378)
  sign('mihakStreetNumber',.26,.215,4.26,1.66,.344)
  wall.shopfront(left+.133,right-.127,.015,2.42,(doorLeft+doorRight)*.5,doorRight-doorLeft,bronze,glass,-.083,true)
  const openDoor=wall.segment([doorRight-.033,-.063],[doorRight-.15,-1.19])
  openDoor.glass(.049,1.072,.101,2.09,glass,1,.023,.55)
  for(const u of [.051,1.071]) openDoor.fixture(u-.019,u+.024,.065,2.14,-.016,.037,bronze)
  openDoor.fixture(.043,1.077,.91,1.18,-.016,.043,bronze)

  box(left-.14,right+.13,-.32,.01,-.228,0,tile,45)
  box(left-.14,right+.13,-.56,-.32,-.23,-.105,concrete,21)
  wall.deck(left,right,.003,-depth,0,tile,45)
  wall.deck(left,right,soffit,-depth,0,cream,6,[0,-1,0])
  box(left-.06,left+.008,0,depth,0,soffit,cream,21)
  box(right-.006,right+.068,0,depth,0,soffit,cream,21)
  box(left,right,depth-.042,depth+.048,0,soffit,stone,21)
  box(5.09,6.67,1.34,1.43,soffit-.066,soffit-.017,lamp,14)
  const inside=wall.segment([right-.03,-depth+.071],[left+.02,-depth+.071])
  inside.shopfront(.64,2.43,.07,2.27,1.56,1.14,bronze,glass,.032)
  wall.round(5.77,-.48,.003,.013,.47,.47,bronze,trim,6)

  for(const [side,skin] of [
    [0,wall.segment([0,0],[0,-back])],
    [1,wall.segment([w,-back],[w,0])],
    [2,wall.segment([0,-back],[w,-back])],
  ] as const) {
    stoneFace(skin,0,skin.width,-.45,lowerRoof)
    skin.fixture(0,skin.width,lowerRoof-.21,lowerRoof+.017,-.023,.126,roof)
    for(let i=0;i<3;i++) for(const [a,b] of [[1.27,3.01],[4.72,6.16],[8.41,10.01]]) {
      const y=3.77+i*2.63
      if(side!==0 || a!==1.27) window(skin,a,b,y,y+1.04)
    }
    if(side===1) {
      for(const u of [2.1,5.88,9.15]) window(skin,u,u+1.47,.81,2.22,true)
      skin.surface(0,skin.width,-.25,.624,brick,.017,23,1.32)
    }
  }
}

export function drawMihakStreet(
  batch:GeometryBatch,geo:Geography,storefrontCount:number,
  pave:(outline:[number,number][],lift:number,tint:Color,kind:number)=>void,
) {
  const strip=(a:number,b:number,c:number,d:number,lift:number,tint:Color,kind:number)=>
    pave([mihakPoint(a,c),mihakPoint(b,c),mihakPoint(b,d),mihakPoint(a,d)],lift,tint,kind)
  strip(-1.14,mihakWidth+.49,-1.45,.13,.090,concrete,25)
  strip(mihakWidth+.21,mihakWidth+1.47,-.52,mihakDepth,.076,concrete,21)
  for(let d=-1.3;d<.83;d+=.31) strip(mihakWidth+.10,mihakWidth+.64,d,d+.025,.095,joints,6)

  const supports=mihakPoles.map(({u,d,height,radius})=>{
    const [x,z]=mihakPoint(u,d)
    const support=new Site(batch,x,z,geo.meshHeight(x,z)+.09,mihakNormal[0],mihakNormal[2])
    utilityPole(support,height,radius,false,false)
    return support
  })
  const [north,south]=supports
  for(const support of supports) {
    support.box(.118,.138,-.084,.079,.74,.95,cream)
    support.box(.121,.142,-.078,.074,.58,.705,yellow)
    for(const [h,r] of [[7.53,.28],[8.12,.22]] as const) {
      for(let i=0;i<12;i++) {
        const at=(step:number)=>support.point(.18+Math.cos(step*Math.PI/6)*r,.12,h+Math.sin(step*Math.PI/6)*r)
        tube(batch,at(i),at(i+1),.013,dark,.014,5)
      }
    }
  }
  for(const [offset,high,sag] of [[-.09,9.01,.31],[.14,8.82,.42],[.026,7.62,.71],[.087,6.94,.46]]) {
    cable(batch,north.point(.064,offset,high-.42),south.point(.071,offset,high),sag,.018)
  }
  for(const [u,height,offset] of [[7.33,8.93,.11],[11.32,6.33,.021],[10.48,6.68,.016]]) {
    const [x,z]=mihakPoint(u,-.05)
    cable(batch,south.point(.13,offset,height+.51),[x,mihakFloor+height,z],.21,.017)
  }
  tube(batch,north.point(.10,0,7.24),north.point(.74,.035,7.47),.025,frame,.020,7)
  tube(batch,north.point(.74,.035,7.47),north.point(1.31,.048,7.49),.068,dark,.060,8)
  north.box(1.01,1.30,-.018,.061,7.419,7.439,lamp)

  const facing=new Wall(batch,south.point(.16,.40,0),south.point(.16,-.29,0),mihakNormal,6)
  facing.fixture(0,.69,2.76,3.415,-.027,.039,frame)
  facing.signFace(anamSign('mihakTowZone',storefrontCount),.66,.629,.345,3.089,.044)
  facing.fixture(.182,.519,2.36,2.737,-.019,.035,frame)
  facing.signFace(anamSign('mihakTowRange',storefrontCount),.322,.331,.35,2.553,.043)

  const roundMarker=new Wall(batch,south.point(-.14,-.20,0),south.point(-.14,.27,0),
    [-mihakNormal[0],0,-mihakNormal[2]],3)
  roundMarker.disc(.235,1.94,.037,.233,poleBlue)
  roundMarker.disc(.235,1.98,.047,.158,cream)
  roundMarker.disc(.235,1.923,.057,.127,poleGreen)
}
