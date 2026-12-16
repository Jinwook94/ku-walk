import { Color } from 'three'
import { anamSign } from './anam-signs'
import { Wall } from './gwanak-facades'
import {
  arttiBench, arttiCounter, arttiDepth, arttiFloor, arttiNormal, arttiPlanters, arttiPoint,
  arttiRoom, arttiTables, arttiWidth,
} from './ku-cafe-artti-layout'
import type { GeometryBatch, Vertex } from './meshes'
import { tube } from './traffic-fixtures'

const limestone=new Color('#b5aca0')
const stoneJoint=new Color('#928d80')
const sill=new Color('#c1b6a4')
const band=new Color('#a5a093')
const gray=new Color('#66666a')
const tar=new Color('#434546')
const black=new Color('#2d2d29')
const blueGlass=new Color('#648c8f')
const cafeGlass=new Color('#587467')
const plaster=new Color('#bdb2a1')
const timber=new Color('#76533a')
const timberDark=new Color('#45372c')
const boardTones=['#694a34','#7c583c','#795439','#73513b','#805d44'].map(tint=>new Color(tint))
const tobacco=new Color('#8a6548')
const barBoards=['#716b60','#797366','#817969'].map(tint=>new Color(tint))
const benchBack=new Color('#373535')
const benchSeat=new Color('#42423e')
const lamp=new Color('#fce4b7')
const metal=new Color('#a3a190')
const brick=new Color('#92705b')
const sidewalk=new Color('#a39f91')
const drain=new Color('#55554b')
const flowerPots=['#666f60','#6f513d','#495751'].map(tint=>new Color(tint))

function stoneFace(wall:Wall,left:number,right:number,low:number,high:number) {
  wall.surface(left,right,low,high,limestone,0,21)
  for(let u=left+1.33;u<right;u+=1.33) wall.surface(u-.007,u+.007,low,high,stoneJoint,.008,6)
  for(let y=low+.73;y<high;y+=.73) wall.surface(left,right,y-.006,y+.006,stoneJoint,.009,6)
}

function arttiWindow(wall:Wall,l:number,r:number,y:number,height:number,transom=false,barred=false) {
  wall.fixture(l-.11,r+.11,y-.12,y+height+.09,-.03,.115,band)
  wall.glass(l,r,y,y+height,blueGlass,1,.129,.56)
  wall.fixture(l-.11,r+.11,y-.072,y-.026,.089,.201,sill)
  wall.fixture(l-.105,r+.105,y+height-.041,y+height+.03,.037,.165,sill)
  if(transom) wall.fixture(l,r,y+height-.30,y+height-.255,.132,.174,sill)
  if(barred) for(let u=l+.12;u<r-.08;u+=.112) wall.fixture(u-.008,u+.008,y-.011,y+height,.172,.199,metal)
}

export function drawCafeArtti(batch:GeometryBatch,storefrontCount:number) {
  const at=(u:number,d:number,y:number):Vertex=>{
    const [x,z]=arttiPoint(u,d)
    return [x,arttiFloor+y,z]
  }
  const {left,right,doorLeft,doorRight,depth,soffit}=arttiRoom
  const w=arttiWidth,back=arttiDepth,roof=13.92
  const wall=new Wall(batch,at(0,0,0),at(w,0,0),arttiNormal,roof)
  const box=(a:number,b:number,near:number,far:number,low:number,high:number,ink:Color,kind=6,style=0)=>
    wall.fixture(a,b,low,high,-far,-near,ink,kind,style)
  const deck=(a:number,b:number,near:number,far:number,y:number,ink:Color,kind=6)=>
    wall.deck(a,b,y,-far,-near,ink,kind)
  const sign=(key:Parameters<typeof anamSign>[0],width:number,height:number,u:number,y:number,d:number)=>
    wall.signFace(anamSign(key,storefrontCount),width,height,u,y,d)

  stoneFace(wall,0,w,2.71,roof)
  wall.surface(0,w,-.48,.05,band,0,21)
  for(let i=0;i<3;i++) {
    const y=4.08+i*2.68
    arttiWindow(wall,1.40,3.65,y+.025,1.24)
    arttiWindow(wall,5.36,8.36,y-.04,1.43,true)
    arttiWindow(wall,10.60,12.06,y+.12,1.06,false,i===0)
    wall.surface(.02,w-.02,y-.49,y-.22,band,.014,21)
  }
  wall.fixture(.26,w-.18,11.57,13.22,-.051,.131,band)
  wall.glass(.44,w-.31,11.73,13.14,blueGlass,2,.151,.59)
  for(const u of [2.89,6.28,9.69]) wall.fixture(u-.052,u+.049,11.59,13.24,.131,.194,metal)
  wall.fixture(0,w,roof-.21,roof+.034,-.12,.22,tar)
  deck(0,w,0,back,roof,tar,20)
  box(.47,w-1.04,.53,back-.42,roof,roof+.47,gray)

  for(const [a,b] of [[0,left],[right,10.09],[13.0,w]]) {
    wall.fixture(a,b,-.22,2.83,-.17,.079,limestone,21)
  }
  wall.fixture(.06,9.84,2.47,3.58,-.03,.212,gray)
  for(let u=.23;u<9.75;u+=.37) wall.surface(u,u+.013,2.64,3.53,tar,.217,6)
  sign('arttiFascia',3.70,.55,7.27,3.03,.225)
  wall.ramp(.05,9.88,.20,1.18,2.57,2.34,tar,1)
  wall.ramp(.05,9.88,.20,1.18,2.557,2.327,tar,-1)
  wall.fixture(.035,9.89,2.12,2.37,1.125,1.186,tar)
  sign('arttiFascia',1.58,.219,8.93,2.24,1.194)
  wall.shopfront(left+.03,right-.03,.015,2.47,(doorLeft+doorRight)*.5,doorRight-doorLeft,black,cafeGlass,-.038,true)
  const glassLeaf=wall.segment([doorRight-.06,-.06],[doorRight-.12,-1.18],.02)
  glassLeaf.glass(.044,1.049,.12,2.08,cafeGlass,1,.020,.50)
  for(const u of [.042,1.048]) glassLeaf.fixture(u-.022,u+.032,.045,2.14,-.025,.04,black)
  glassLeaf.fixture(.07,1.02,.91,.948,.022,.05,metal)

  wall.entrance(10.10,13.03,-.155,2.52,1.05,sill,band)
  const residential=wall.segment([13.01,-1.052],[10.11,-1.052])
  residential.shopfront(0,residential.width,-.12,2.36,residential.width*.52,1.66,black,cafeGlass,.03)
  for(const u of [10.18,12.96]) {
    wall.round(u,.223,-.17,2.46,.19,.17,sill,band,21)
    wall.fixture(u-.22,u+.22,2.34,2.51,.019,.44,sill,21)
  }
  wall.fixture(9.94,13.23,2.48,3.15,-.065,.48,limestone,21)
  wall.fixture(9.88,13.28,3.08,3.186,-.025,.58,sill,21)
  sign('arttiBuildingName',1.89,.31,11.52,2.80,.494)
  sign('arttiNumber',.255,.209,13.16,1.71,.234)
  const blade=wall.segment([13.15,.09],[13.15,1.01])
  blade.fixture(0,.92,3.83,4.73,-.063,.064,tar)
  blade.signFace(anamSign('arttiBlade',storefrontCount),.87,.73,.46,4.28,.073)
  blade.signFace(anamSign('arttiBlade',storefrontCount),.87,.73,.46,4.28,-.072,false,true)

  box(.04,w,-.26,.02,-.31,.001,band,21)
  box(.04,9.75,-.51,-.26,-.32,-.12,band,21)
  box(.04,9.75,-.76,-.51,-.34,-.24,band,21)
  for(const [index,planter] of arttiPlanters.entries()) {
    const {left:l,right:r,near:a,far:b}=planter
    box(l,r,a,b,-.19,.246,flowerPots[index],21)
    box(l-.025,r+.025,a-.018,b+.025,.225,.289,flowerPots[index])
    box(l+.037,r-.037,a+.035,b-.04,.269,.283,timberDark)
    const d=(a+b)*-.5
    for(let u=l+.13;u<r-.08;u+=.33) wall.leaves(u,d,.28,.38+.18*Math.cos(u*5),.29)
    for(const u of [l+.045,r-.045]) box(u-.017,u+.018,a-.06,a-.014,-.19,.63,black)
    box(l,r,a-.054,a-.027,.589,.625,black)
  }
  const signboard=wall.segment([2.83,.76],[3.40,.81],.025)
  signboard.fixture(0,signboard.width,.02,1.14,-.045,.011,band)
  signboard.signFace(anamSign('arttiBingsu',storefrontCount),.55,1.04,.285,.58,.019)
  for(const u of [2.73,5.75,8.48]) {
    tube(batch,at(u,-.43,3.61),at(u,-.07,3.91),.022,black,.019,7)
    box(u-.076,u+.075,-.55,-.34,3.53,3.651,tar)
  }

  const north=wall.segment([0,0],[0,-back])
  stoneFace(north,0,north.width,2.75,roof)
  for(const skin of [wall.segment([w,-back],[w,0]),wall.segment([0,-back],[w,-back])]) {
    stoneFace(skin,0,skin.width,-.48,roof)
    for(let i=0;i<3;i++) for(const [a,b] of [[.92,2.38],[4.34,6.14],[8.53,10.26]]) {
      arttiWindow(skin,a,b,3.89+i*2.65,1.16)
    }
    skin.fixture(0,skin.width,roof-.18,roof+.055,-.05,.152,tar)
  }
  for(let i=0;i<3;i++) for(const [a,b] of [[.77,2.79],[4.50,6.35],[8.37,10.46]]) {
    const y=3.72+i*2.73
    arttiWindow(north,a,b,y,1.23,a>3)
    if(i===0) {
      north.fixture(a+.1,a+.78,y-.51,y-.13,.024,.31,sill)
      north.disc(a+.42,y-.33,.317,.125,gray)
    }
  }
  north.glass(.47,back-.32,11.73,13.15,blueGlass,2,.128,.58)
  north.fixture(0,back,roof-.21,roof+.043,-.053,.187,tar)
  north.surface(0,depth,-.21,.67,limestone,0,21)
  north.surface(0,depth,2.22,2.75,limestone,0,21)
  north.surface(depth,back,-.48,2.76,limestone,0,21)
  for(const [a,b] of [[0,.61],[2.89,3.45],[6.08,6.82],[9.79,depth]]) north.surface(a,b,.67,2.22,limestone,0,21)
  for(const [a,b] of [[.61,2.89],[3.45,6.08],[6.82,9.79]]) {
    north.glass(a,b,.70,2.195,cafeGlass,1,.058,.51)
    north.fixture(a-.063,b+.064,.647,.72,-.019,.122,sill)
    for(const u of [a,b]) north.fixture(u-.034,u+.033,.671,2.224,-.016,.109,black)
  }

  // The shop photos show narrow timber boards, a dark wall bench and a plank-front bar.
  deck(left,right,0,depth,-.008,timberDark)
  wall.deck(left,right,soffit+.009,-depth,0,timberDark,6,[0,-1,0])
  for(let u=left,i=0;u<right;u+=.155,i++) {
    for(let d=-(i%4)*.51,j=0;d<depth;d+=2.12,j++) {
      const a=Math.max(0,d),b=Math.min(depth,d+2.11)
      deck(u,Math.min(right,u+.151),a,b,.004,boardTones[(i+2*j)%boardTones.length])
      wall.deck(u,Math.min(right,u+.151),soffit,-b,-a,boardTones[(2*i+j)%boardTones.length],6,[0,-1,0])
    }
  }
  box(right-.055,right+.014,0,depth,0,soffit,plaster)
  box(left,right,depth-.054,depth,0,soffit,plaster)
  box(7.41,right,depth-.083,depth-.049,0,soffit,brick,23,1.32)
  box(2.14,3.29,5.54,6.54,soffit-.083,soffit-.021,sill)
  for(let i=0;i<5;i++) {
    const u=2.24+i*.19
    box(u,u+.135,5.78,6.28,soffit-.091,soffit-.079,metal)
  }
  box(left-.064,left+.014,0,depth,0,.151,timberDark)
  box(right-.086,right+.029,0,depth,0,.151,timberDark)
  for(const d of [2.38,5.17,7.92]) {
    box(left,right,d-.11,d+.12,soffit-.15,soffit-.012,gray)
    for(const u of [1.61,4.36,7.64]) tube(batch,at(u,d,soffit-.13),at(u+.045,d-.045,soffit-.28),.047,lamp,.058,9)
  }
  const bench=arttiBench
  box(bench.left,bench.right,bench.near,bench.far,.12,.473,benchSeat)
  box(bench.right-.138,bench.right,bench.near,bench.far,.42,1.027,benchBack)
  for(let d=bench.near+.11;d<bench.far;d+=.79) box(bench.right-.144,bench.right-.135,d-.01,d+.01,.48,1.009,timberDark)

  for(const {left:l,right:r,near:a,far:b} of arttiTables) {
    const booth=l>6
    const leftOfTop=l+(booth?.37:.15)
    box(leftOfTop,r-.065,a+.13,b-.13,.709,.762,tobacco)
    const middle=(leftOfTop+r-.065)*.5,station=(a+b)*.5
    tube(batch,at(middle,station,.025),at(middle,station,.734),.031,black,.033,8)
    box(middle-.24,middle+.24,station-.24,station+.24,.014,.043,black)
    for(const u of booth?[l+.163]:[l+.16,r-.16]) {
      box(u-.145,u+.145,station-.177,station+.177,.424,.472,timber)
      const end=u+(u===l+.16||booth?-.14:.14)
      box(end-.015,end+.015,station-.175,station+.175,.432,.882,tobacco)
      for(const x of [u-.12,u+.12]) for(const v of [station-.139,station+.139])
        box(x-.013,x+.013,v-.014,v+.014,.007,.443,black)
    }
  }
  const bar=arttiCounter
  for(let j=0;j<5;j++) box(bar.left,bar.right,bar.near,bar.far,j*.184,j*.184+.178,barBoards[j%barBoards.length])
  box(bar.left-.036,bar.right+.045,bar.near-.045,bar.far+.061,.923,1.009,sill)
  box(1.64,2.58,8.51,9.03,1.008,1.41,black)
  box(1.66,2.56,8.495,8.539,1.19,1.383,metal)
  for(const u of [2.83,3.08,3.33,3.58]) tube(batch,at(u,8.64,1.009),at(u,8.64,1.135),.048,sill,.057,10)
  for(const y of [1.63,2.06]) box(.62,4.74,depth-.44,depth-.049,y-.038,y+.013,timber)
  for(let i=0;i<11;i++) {
    const u=.82+i*.33
    box(u,u+.184,depth-.33,depth-.201,1.641,1.80+i%4*.044,i%2?black:metal)
  }
  const inner=wall.segment([5.36,-depth+.074],[.71,-depth+.074])
  inner.signFace(anamSign('arttiFascia',storefrontCount),2.71,.39,2.12,2.41,.013)
  inner.disc(4.10,2.30,.026,.195,tobacco)
  inner.disc(4.10,2.30,.034,.163,lamp)
  inner.fixture(4.095,4.105,2.30,2.42,.035,.047,black)
  inner.fixture(4.04,4.107,2.287,2.297,.04,.052,black)
}

export function drawArttiPaving(
  pave:(outline:[number,number][],lift:number,tint:Color,kind:number)=>void,
) {
  const slab=(a:number,b:number,near:number,far:number,lift:number,tint:Color,kind:number)=>
    pave([arttiPoint(a,near),arttiPoint(b,near),arttiPoint(b,far),arttiPoint(a,far)],lift,tint,kind)
  slab(-.22,arttiWidth,-1.68,.05,.080,sidewalk,25)
  slab(-2.02,-.01,-1.68,arttiDepth+.38,.070,band,21)
  slab(-.64,-.04,1.2,1.65,.086,drain,6)
  for(let i=0;i<5;i++) slab(-.61,-.07,1.24+i*.074,1.262+i*.074,.089,black,6)
}
