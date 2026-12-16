import { Color } from 'three'
import { anamSign } from './anam-signs'
import type { Geography } from './geo'
import { Wall } from './gwanak-facades'
import {
  hongppaoCounter, hongppaoDepth, hongppaoFloor, hongppaoNormal, hongppaoPoint, hongppaoRoom,
  hongppaoTables, hongppaoWidth,
} from './ku-hongppao-layout'
import type { GeometryBatch, Vertex } from './meshes'
import { tube } from './traffic-fixtures'

const stone=new Color('#bfb5ab')
const stoneJoint=new Color('#a39c94')
const slab=new Color('#9d9790')
const bands=new Color('#77736b')
const pillars=new Color('#a39d90')
const dark=new Color('#3f403c')
const red=new Color('#aa2427')
const redEdge=new Color('#711c21')
const roof=new Color('#4e6a59')
const windows=new Color('#698680')
const curved=new Color('#73a7a1')
const frame=new Color('#acaea7')
const green=new Color('#395c54')
const tile=new Color('#b9b6aa')
const plaster=new Color('#d5ccbc')
const wood=new Color('#927d62')
const charcoal=new Color('#3a3b36')
const lamp=new Color('#efe2bf')
const leaves=new Color('#556a42')
const paintYellow=new Color('#c6a647')
const paintWhite=new Color('#e5e4d7')

function window(wall:Wall,left:number,right:number,low:number,high:number,deep=false) {
  const front=deep?.16:.067
  wall.fixture(left-.082,right+.08,low-.091,high+.081,-.025,front,deep?bands:frame)
  wall.glass(left,right,low,high,windows,1,front+.012,.66)
  wall.fixture(left-.13,right+.14,low-.14,low-.067,-.037,front+.10,slab)
}

export function drawHongppao(batch:GeometryBatch,storefrontCount:number) {
  const at=(u:number,d:number,y:number):Vertex=>{
    const [x,z]=hongppaoPoint(u,d)
    return [x,hongppaoFloor+y,z]
  }
  const {left,right,doorLeft,doorRight,depth,soffit}=hongppaoRoom
  const w=hongppaoWidth,back=hongppaoDepth,upper=11.59,attic=14.56
  const wall=new Wall(batch,at(0,0,0),at(w,0,0),hongppaoNormal,attic)
  const box=(a:number,b:number,near:number,far:number,low:number,high:number,ink:Color,kind=6,style=0)=>
    wall.fixture(a,b,low,high,-far,-near,ink,kind,style)
  const deck=(a:number,b:number,near:number,far:number,y:number,ink:Color,kind=6)=>
    wall.deck(a,b,y,-far,-near,ink,kind)
  const sign=(key:Parameters<typeof anamSign>[0],width:number,height:number,u:number,y:number,d:number)=>
    wall.signFace(anamSign(key,storefrontCount),width,height,u,y,d)

  // The limestone entrance at the right sits under the glazed stair tower.
  const coreL=6.88,coreR=9.54,core=(coreL+coreR)*.5
  const pilotis=10.34
  wall.surface(0,w,-.74,0,slab,0,23,4)
  for(const [a,b] of [[0,coreL],[coreR,w]]) {
    wall.surface(a,b,2.82,upper,stone,0,21)
    for(let u=a+1.36;u<b;u+=1.36) wall.surface(u-.008,u+.008,2.82,upper,stoneJoint,.009,6)
    for(let y=3.31;y<upper;y+=.68) wall.surface(a,b,y-.007,y+.007,stoneJoint,.009,6)
  }
  wall.fixture(coreL-.192,coreL+.045,2.68,upper+.13,-.038,.21,pillars,23,2)
  wall.fixture(coreR-.043,coreR+.188,2.68,upper+.13,-.038,.21,pillars,23,2)
  wall.glass(coreL+.065,coreR-.055,2.82,upper,windows,3,.058,.61)
  wall.curvedGlass(core,.59,2.78,attic-.27,curved,5,.67)
  for(const u of [core-.61,core+.61]) wall.fixture(u-.025,u+.025,2.82,attic-.27,-.018,.113,frame)
  for(let floor=0;floor<4;floor++) {
    const y=2.87+floor*2.71
    box(coreL+.09,coreR-.09,.33,1.03,y-.09,y+.027,slab)
    for(let i=0;i<10;i++) {
      const u=coreL+.11+i*.227
      const stairY=y+i*.136
      box(u,u+.239,.39,.81,stairY-.097,stairY+.025,slab)
      if(i%2===0) tube(batch,at(u,.37,stairY),at(u,.37,stairY+.68),.012,frame,.012,5)
    }
    tube(batch,at(coreL+.105,.37,y+.65),at(coreL+2.16,.37,y+1.88),.024,frame,.025,7)
  }
  for(let i=0;i<3;i++) {
    const y=3.94+i*2.70
    window(wall,1.17,4.75,y,y+1.26,true)
    window(wall,9.69,w-.25,y-.08,y+1.24)
    wall.fixture(coreL+.19,coreL+.68,y-.13,y+.56,.07,.24,frame)
    wall.glass(coreL+.23,coreL+.64,y-.079,y+.51,windows,1,.257,.61)
    for(const joint of [y-.55,y+1.56]) {
      wall.surface(0,coreL-.18,joint,joint+.014,bands,.009,6)
      wall.surface(coreR+.18,w,joint,joint+.014,bands,.009,6)
    }
  }
  wall.fixture(1.16,2.50,10.29,11.17,.023,.16,bands)
  sign('hongppaoStoneEmblem',1.11,.64,1.83,10.72,.168)

  for(const [a,b] of [[0,.20],[right,6.70],[9.79,pilotis],[w-.19,w]]) {
    wall.fixture(a,b,-.32,2.88,-.33,.082,stone,23,4)
  }
  wall.fixture(0,w,2.56,2.85,-.105,.35,slab,23,4)
  wall.fixture(0,w,2.84,2.94,-.043,.43,bands)
  wall.shopfront(left+.08,right-.08,.06,2.59,(doorLeft+doorRight)*.5,doorRight-doorLeft,charcoal,green,-.018,true)
  const openLeaf=wall.segment([doorRight,-.04],[doorRight-.10,-1.18],0)
  openLeaf.glass(.047,1.09,.13,2.20,green,1,.021,.52)
  for(const i of [.045,1.086]) openLeaf.fixture(i-.018,i+.027,.09,2.22,-.018,.049,dark)
  openLeaf.fixture(.04,1.09,1.02,1.06,-.018,.051,frame)

  wall.fixture(.11,6.36,2.30,2.94,-.024,.48,redEdge)
  wall.fixture(.185,6.28,2.42,2.92,.44,.523,red)
  for(const u of [.23,6.18]) {
    wall.fixture(u-.103,u+.142,0,2.72,-.027,.52,red)
    wall.fixture(u+.075,u+.089,0,2.68,.523,.534,redEdge)
  }
  sign('hongppaoFascia',3.93,.43,3.36,2.67,.537)
  const blade=wall.segment([.66,.21],[.66,1.21])
  blade.fixture(0,1.00,3.15,6.34,-.041,.041,redEdge)
  for(const side of [false,true]) {
    blade.signFace(anamSign('hongppaoBladeTitle',storefrontCount),.79,.31,.50,6.05,side?-.047:.047,false,side)
    for(const [i,key] of (['hongppaoBladeHong','hongppaoBladePpa','hongppaoBladeO'] as const).entries()) {
      blade.signFace(anamSign(key,storefrontCount),.72,.64,.50,5.45-i*.767,side?-.048:.048,false,side)
    }
  }

  wall.fixture(6.49,9.94,2.35,2.76,-.042,.47,stone,23,4)
  for (const u of [6.49,7.56,8.76,9.94]) wall.fixture(u-.017,u+.017,2.35,2.77,.459,.487,bands)
  sign('hongppaoBuildingEntrance',2.04,.29,8.14,2.57,.477)
  sign('hongppaoNumber',.251,.235,9.97,1.57,.097)
  wall.entrance(6.78,9.72,0,2.31,1.35,plaster,null)
  wall.deck(6.78,9.72,0,-1.35,-.018,green,20)
  const apartmentDoor=wall.segment([9.48,-1.37],[7.05,-1.37])
  apartmentDoor.shopfront(0,apartmentDoor.width,0,2.15,apartmentDoor.width*.49,1.42,green,windows,.021)
  wall.entrance(pilotis,w-.19,-.22,2.48,2.76,slab,tile)
  wall.surface(pilotis+.31,pilotis+1.11,.05,1.85,plaster,-2.735,6)
  for(const u of [6.44,9.88]) {
    tube(batch,at(u,-.69,.014),at(u,-.69,.35),.145,slab,.161,10)
    for(let i=0;i<6;i++) {
      const a=i*Math.PI/3
      tube(batch,at(u,-.69,.31),at(u+Math.cos(a)*.18,-.69+Math.sin(a)*.18,.54+i%2*.12),.033,leaves,.013,5)
    }
  }

  for(const [a,b,near,far,low,high] of [
    [0,w,-.80,.018,-.34,0],[0,w,-1.01,-.80,-.34,-.137],[0,w,-1.22,-1.01,-.34,-.274],
  ]) box(a,b,near,far,low,high,slab,23,4)
  box(.43,3.33,-.746,-.405,.005,.022,dark,26)

  for(const skin of [
    wall.segment([0,0],[0,-back]),wall.segment([w,-back],[w,0]),wall.segment([0,-back],[w,-back]),
  ]) {
    skin.surface(0,skin.width,-.79,upper,stone,0,21)
    skin.fixture(0,skin.width,upper-.10,upper+.105,-.07,.197,dark)
    for(let i=0;i<3;i++) {
      const level=3.59+i*2.72
      for(const u of [2.62,6.79,9.56]) {
        window(skin,u-.81,u+.77,level,level+1.21)
        if(i!==2) skin.fixture(u+.87,u+1.49,level-.317,level+.058,.024,.29,slab)
      }
    }
  }
  deck(0,w,0,back,upper,roof,20)
  const penthouse=[
    wall.segment([9.44,-1.15],[.53,-1.15]),
    wall.segment([9.44,-10.41],[9.44,-1.15]),
    wall.segment([.53,-10.41],[9.44,-10.41]),
    wall.segment([.53,-1.15],[.53,-10.41]),
  ]
  for(const skin of penthouse) skin.fixture(0,skin.width,upper,attic,-.094,.013,stone,23,4)
  window(penthouse[0],.31,4.92,upper+.71,attic-.31)
  window(penthouse[0],5.41,8.57,upper+.71,attic-.31)
  wall.glass(coreL+.06,coreR-.06,upper-.02,attic-.20,windows,2,.064,.67)
  box(coreL-.16,coreL+.038,-1.22,.05,upper,attic,pillars,23,2)
  box(coreR-.038,coreR+.16,-1.22,.05,upper,attic,pillars,23,2)
  box(.42,9.53,1.04,10.53,attic-.139,attic+.039,dark)
  box(coreL-.18,coreR+.18,-.44,1.12,attic-.23,attic+.043,dark)

  deck(left,right,0,depth,0,tile,45)
  box(left-.065,left+.02,0,depth,0,soffit,plaster)
  box(right-.017,right+.06,0,depth,0,soffit,plaster)
  box(left,right,depth-.05,depth+.091,0,soffit,plaster)
  wall.deck(left,right,soffit,-depth,0,plaster,6,[0,-1,0])
  for(const d of [1.55,3.78,6.07,7.50]) box(1.67,4.73,d-.036,d+.052,soffit-.053,soffit-.013,lamp,14)

  for(const {left:l,right:r,near,far} of hongppaoTables) {
    box(l+.11,r-.11,near+.43,far-.43,.71,.766,wood)
    for(const u of [l+.23,r-.26]) for(const d of [near+.51,far-.52])
      box(u-.026,u+.025,d-.027,d+.027,.015,.717,charcoal)
    for(const d of [near+.25,far-.25]) for(const u of [l+.44,r-.44]) {
      box(u-.173,u+.173,d-.183,d+.183,.409,.475,dark)
      box(u-.184,u+.184,d+(d<near+.4?-.174:.134),d+(d<near+.4?-.131:.173),.45,.88,charcoal)
      for(const x of [u-.141,u+.14]) for(const z of [d-.145,d+.145])
        box(x-.017,x+.017,z-.018,z+.018,.015,.432,frame)
    }
    for(const u of [l+.40,r-.42]) tube(batch,at(u,(near+far)*.5,.768),at(u,(near+far)*.5,.799),.120,lamp,.103,12)
  }
  const counter=hongppaoCounter
  box(counter.left,counter.right,counter.near,counter.far,0,.99,wood)
  box(counter.left-.04,counter.right+.034,counter.near-.047,counter.far+.036,.96,1.035,slab)
}

export function drawHongppaoRoadPaint(
  batch:GeometryBatch,geo:Geography,storefrontCount:number,
  pave:(outline:[number,number][],lift:number,tint:Color,kind:number)=>void,
) {
  // Photographed on the south approach in Naver panorama F7iywUfjmoJlOIJAqeAGqg.
  const paintLift=.193
  const stripe=(a:number,b:number,left:number,right:number,tint:Color)=>
    pave([hongppaoPoint(a,left),hongppaoPoint(a,right),hongppaoPoint(b,right),hongppaoPoint(b,left)],paintLift,tint,7)
  const left=-2.44,right=-5.66,near=-6.24,far=-3.54
  stripe(near,near+.13,left,right,paintYellow)
  stripe(far-.13,far,left,right,paintYellow)
  stripe(near+.13,far-.13,left,left-.13,paintYellow)
  stripe(near+.13,far-.13,right+.13,right,paintYellow)

  const row=(key:'hongppaoSafeStreet'|'hongppaoSafeReturn',bottom:number,top:number)=>{
    const index=anamSign(key,storefrontCount)
    const vertex=(x:number,y:number):Vertex=>{
      const [px,pz]=hongppaoPoint(bottom+(top-bottom)*y,left-.17+(right-left+.34)*x)
      return [px,geo.meshHeight(px,pz)+paintLift+.004,pz]
    }
    for(let i=0;i<6;i++) {
      const a=i/6,b=(i+1)/6
      batch.tri(vertex(a,0),vertex(b,0),vertex(b,1),paintWhite,[0,1,0],15,index,[[a,0],[b,0],[b,1]])
      batch.tri(vertex(a,0),vertex(b,1),vertex(a,1),paintWhite,[0,1,0],15,index,[[a,0],[b,1],[a,1]])
    }
  }
  row('hongppaoSafeStreet',-4.84,-3.60)
  row('hongppaoSafeReturn',-6.15,-4.84)

  for(let i=0;i<10;i++) {
    const d=-1.65-i*.477
    pave([hongppaoPoint(-8.34,d),hongppaoPoint(-8.34,d-.48),
      hongppaoPoint(-6.85,d-.66),hongppaoPoint(-6.85,d-.18)],paintLift,i%2===0?paintYellow:paintWhite,7)
  }
}
