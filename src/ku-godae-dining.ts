import { Color } from 'three'
import { anamSign } from './anam-signs'
import { Wall } from './gwanak-facades'
import {
  godaeAlleyWall, godaeBuffet, godaeDiningDepth, godaeDiningFloor, godaeDiningNormal, godaeDiningPoint,
  godaeDiningRoom, godaeDiningTables, godaeDiningWidth,
} from './ku-godae-dining-layout'
import type { GeometryBatch, Vertex } from './meshes'
import { tube } from './traffic-fixtures'

const cream=new Color('#bfb3a2')
const stoneJoint=new Color('#a79b89')
const slate=new Color('#6d6460')
const darkGranite=new Color('#625956')
const soffit=new Color('#454341')
const windowFrame=new Color('#32383b')
const windowGlass=new Color('#536d81')
const doorGlass=new Color('#66766b')
const bronze=new Color('#a68b51')
const awning=new Color('#437e76')
const awningSkirt=new Color('#396961')
const roof=new Color('#454944')
const concrete=new Color('#a4a097')
const paving=new Color('#a29d90')
const brick=new Color('#8c6152')
const plaster=new Color('#cec6ae')
const lime=new Color('#a7ad7a')
const tile=new Color('#aba499')
const oak=new Color('#876346')
const darkOak=new Color('#604b3a')
const light=new Color('#f5e8c8')
const steel=new Color('#adafac')
const trayBottom=new Color('#808582')

function window(wall:Wall,a:number,b:number,y:number,high:number) {
  wall.fixture(a-.06,b+.06,y-.045,high+.058,-.03,.052,windowFrame)
  wall.glass(a,b,y,high,windowGlass,1,.064,.57)
  wall.fixture(a-.07,b+.075,y-.087,y-.052,-.003,.117,slate)
}

function limestone(wall:Wall,a:number,b:number,y:number,high:number) {
  wall.surface(a,b,y,high,cream,0,21)
  for(let u=a+1.23;u<b;u+=1.23) wall.surface(u-.007,u+.007,y,high,stoneJoint,.009,6)
  for(let j=y+.72;j<high;j+=.72) wall.surface(a,b,j-.007,j+.007,stoneJoint,.009,6)
}

export function drawGodaeDining(batch:GeometryBatch,storefrontCount:number) {
  const at=(u:number,d:number,y:number):Vertex=>{
    const [x,z]=godaeDiningPoint(u,d)
    return [x,godaeDiningFloor+y,z]
  }
  const {left,right,doorLeft,doorRight,depth,soffit:roomTop}=godaeDiningRoom
  const w=godaeDiningWidth,back=godaeDiningDepth,mainRoof=11.47,top=13.89
  const wall=new Wall(batch,at(0,0,0),at(w,0,0),godaeDiningNormal,top)
  const box=(a:number,b:number,near:number,far:number,y:number,high:number,ink:Color,kind=6,style=0)=>
    wall.fixture(a,b,y,high,-far,-near,ink,kind,style)
  const deck=(a:number,b:number,near:number,far:number,y:number,ink:Color,kind=6)=>
    wall.deck(a,b,y,-far,-near,ink,kind)
  const sign=(key:Parameters<typeof anamSign>[0],width:number,height:number,u:number,y:number,d:number)=>
    wall.signFace(anamSign(key,storefrontCount),width,height,u,y,d)

  const tower=5.66, glassLeft=6.31,glassRight=7.72
  limestone(wall,0,tower,2.61,mainRoof)
  wall.fixture(0,tower,mainRoof-.13,mainRoof+.04,-.043,.16,roof)
  for(const [i,y] of [4.38,7.22,9.76].entries()) {
    if(i===2) {
      wall.fixture(.40,4.12,y-.18,y+1.38,-.036,.057,windowFrame)
      window(wall,1.94,4.11,y+.03,y+1.181)
    } else window(wall,.98,3.77,y,y+1.20)
    window(wall,4.58,5.25,y+.02,y+.81)
  }
  for(const [a,b] of [[tower,glassLeft],[glassRight,w]]) {
    wall.fixture(a,b,2.54,top,-.13,.138,darkGranite,23,4)
  }
  wall.glass(glassLeft+.023,glassRight-.024,2.71,top-.20,windowGlass,8,.056,.66)
  for(let i=0;i<4;i++) {
    const y=3.09+i*2.59
    box(glassLeft,glassRight,.23,.95,y-.092,y+.025,slate)
    for(let j=0;j<7;j++) {
      const u=glassLeft+.035+j*.17
      box(u,u+.19,.37,.71,y+j*.168-.071,y+j*.168,slate)
    }
  }
  wall.fixture(tower-.08,w+.032,top-.17,top+.04,-.07,.25,roof)
  wall.fixture(0,w,2.52,2.67,-.061,.29,darkGranite,23,4)
  deck(0,tower,0,back,mainRoof,roof,20)
  box(3.38,w-.06,.91,back-.52,mainRoof,top-.11,slate,21)
  box(3.31,w-.02,.86,back-.47,top-.145,top+.083,roof)

  wall.fixture(0,left,-.27,2.56,-.15,.091,cream,21)
  wall.fixture(right,6.26,-.27,2.56,-.19,.131,darkGranite,23,4)
  wall.fixture(w-.35,w,-.27,2.56,-.09,.133,darkGranite,23,4)
  wall.entrance(6.28,w-.36,-.13,2.53,.50,soffit,tile)
  const entrance=wall.segment([w-.39,-.503],[6.35,-.503])
  entrance.shopfront(0,entrance.width,-.11,2.35,entrance.width*.49,1.35,bronze,doorGlass,.031)
  sign('godaeDiningNumber',.240,.213,6.01,1.60,.141)
  wall.shopfront(left,right,.012,2.48,(doorLeft+doorRight)*.5,doorRight-doorLeft,windowFrame,doorGlass,-.067,true)
  const leaf=wall.segment([doorRight-.04,-.079],[doorRight-.08,-1.10])
  leaf.glass(.046,.98,.11,2.17,doorGlass,1,.036,.54)
  for(const u of [.047,.977]) leaf.fixture(u-.016,u+.021,.023,2.205,-.021,.047,windowFrame)

  wall.ramp(.045,5.96,.20,1.35,2.59,2.20,awning,1)
  wall.ramp(.045,5.96,.20,1.35,2.579,2.189,awning,-1)
  wall.fixture(.041,5.96,2.10,2.21,1.326,1.369,awningSkirt)
  wall.fixture(.78,5.21,2.77,3.49,.014,.056,cream)
  sign('godaeDiningWeek',4.44,.73,2.99,3.13,.065)
  const blade=wall.segment([.27,.082],[.27,.86])
  blade.fixture(0,.78,3.09,6.64,-.052,.051,cream)
  blade.signFace(anamSign('godaeDiningBlade',storefrontCount),.735,3.47,.39,4.87,.059)
  blade.signFace(anamSign('godaeDiningBlade',storefrontCount),.735,3.47,.39,4.87,-.059,false,true)
  box(left,w,-.32,.019,-.23,0,concrete,21)
  box(left,right,-.56,-.32,-.23,-.113,concrete,21)
  for(const [i,u] of [.43,.85,1.30,1.76,2.21,2.67,3.21,3.58,5.46].entries()) {
    const d=.76+(i%3)*.08
    wall.round(u,d,-.20,.063,.154,.191,i%3===0?brick:slate,concrete)
    wall.leaves(u,d,.056,.32+(i%4)*.091,.207+(i%3)*.033)
  }

  for(const skin of [
    wall.segment([0,0],[0,-back]),wall.segment([w,-back],[w,0]),wall.segment([0,-back],[w,-back]),
  ]) {
    limestone(skin,0,skin.width,-.39,mainRoof)
    for(let i=0;i<3;i++) for(let u=.72;u<skin.width-1.67;u+=3.85) {
      window(skin,u,u+1.37,3.96+i*2.72,5.11+i*2.72)
    }
    skin.fixture(0,skin.width,mainRoof-.12,mainRoof+.024,-.03,.139,roof)
  }
  const divider=godaeAlleyWall
  box(divider.left,divider.right,divider.near,divider.far,-.31,.535,brick,23,1.32)
  box(divider.left-.033,divider.right+.031,divider.near-.03,divider.far+.024,.492,.585,concrete,21)

  // Public photos show wood tabletops and steel trays. The unseen floor plan is estimated.
  deck(left,right,0,depth,0,tile,45)
  box(left-.041,left+.002,0,depth,0,roomTop,plaster)
  box(right-.019,right+.056,0,depth,0,roomTop,plaster)
  box(left,right,depth-.053,depth+.041,0,roomTop,lime)
  box(right-.055,right-.014,.33,2.55,.09,2.28,lime)
  wall.deck(left,right,roomTop,-depth,0,plaster,6,[0,-1,0])
  for(const d of [1.84,4.15,6.52,9.13]) box(1.42,4.36,d-.034,d+.064,roomTop-.062,roomTop-.011,light,14)

  for(const {left:l,right:r,near:a,far:b} of godaeDiningTables) {
    box(l+.21,r-.21,a+.40,b-.40,.711,.772,oak)
    for(const u of [l+.27,r-.27]) for(const d of [a+.48,b-.48])
      box(u-.029,u+.029,d-.029,d+.029,.01,.716,darkOak)
    for(const d of [a+.221,b-.221]) for(const u of [l+.42,r-.42]) {
      box(u-.141,u+.141,d-.144,d+.144,.398,.461,soffit)
      const offset=d<a+.30?-.128:.128
      box(u-.145,u+.145,d+offset-.014,d+offset+.014,.43,.785,darkOak)
      for(const x of [u-.103,u+.103]) for(const z of [d-.109,d+.109])
        box(x-.016,x+.016,z-.016,z+.016,.018,.42,windowFrame)
    }
    for(const u of [l+.51,r-.48]) {
      const d=(a+b)*.5
      box(u-.147,u+.147,d-.103,d+.102,.774,.795,steel)
      for(const station of [u-.084,u+.039]) {
        box(station-.042,station+.045,d-.062,d+.044,.796,.800,trayBottom)
      }
    }
  }
  const {left:l,right:r,near:a,far:b}=godaeBuffet
  box(l,r,a,b,0,.88,slate)
  box(l-.033,r+.037,a-.034,b+.039,.846,.912,steel)
  for(let u=l+.165;u<r-.38;u+=.56) {
    box(u,u+.42,a+.10,b-.18,.907,.976,steel)
    box(u+.031,u+.383,a+.132,b-.211,.967,.984,trayBottom)
  }
  tube(batch,at(3.38,10.1,.917),at(3.38,10.1,1.183),.146,steel,.15,14)
}

export function drawGodaeDiningPaving(
  pave:(outline:[number,number][],lift:number,tint:Color,kind:number)=>void,
) {
  const slab=(a:number,b:number,c:number,d:number,lift:number,tint:Color,kind:number)=>
    pave([godaeDiningPoint(a,c),godaeDiningPoint(b,c),godaeDiningPoint(b,d),godaeDiningPoint(a,d)],lift,tint,kind)
  slab(-.14,godaeDiningWidth+.43,-1.63,.11,.077,paving,25)
  slab(godaeDiningWidth+.40,godaeDiningWidth+1.33,-1.57,godaeDiningDepth,.069,concrete,21)
  slab(godaeDiningWidth-.15,godaeDiningWidth+.31,.64,1.18,.086,slate,6)
}
