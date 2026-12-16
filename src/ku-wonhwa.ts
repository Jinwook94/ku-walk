import { Color } from 'three'
import { anamSign } from './anam-signs'
import type { Geography } from './geo'
import { Wall } from './gwanak-facades'
import {
  kmartChest, kmartCounter, kmartCrates, kmartFloor, kmartFridges, kmartRoom,
  kmartScooter, kmartShelves, kmartStreetShelves,
  wonhwaDepth, wonhwaHeight, wonhwaNormal, wonhwaPoint, wonhwaWidth,
} from './ku-wonhwa-layout'
import type { GeometryBatch, Vertex } from './meshes'
import { tube } from './traffic-fixtures'

const stone=new Color('#bab8ae')
const seam=new Color('#a29e92')
const coping=new Color('#a5a496')
const alum=new Color('#85877f')
const charcoal=new Color('#3d4240')
const jade=new Color('#4d7977')
const jadeDark=new Color('#365450')
const glass=new Color('#668a91')
const stoneStep=new Color('#959181')
const steel=new Color('#9e9f98')
const condenser=new Color('#c1bdaf')
const grille=new Color('#727571')
const cream=new Color('#d3caba')
const cardboard=new Color('#a89467')
const cardboardPale=new Color('#c1ac84')
const edge=new Color('#877450')
const leaf=new Color('#6b8154')
const orange=new Color('#ca803f')
const foam=new Color('#d6d5bd')
const fridge=new Color('#a7aa9f')
const crate=new Color('#3c654e')
const redCrate=new Color('#874638')
const rubber=new Color('#2c2e2d')
const floorTile=new Color('#a49d8b')
const floorJoint=new Color('#777165')
const shadeBorder=new Color('#50756f')
const shade=['#65877b','#92a89a','#9ab1a7','#638e86','#7c938a','#b3ae98','#73837a','#867e72'].map(c=>new Color(c))
const product=['#ae4431','#d3863c','#beac55','#637956','#394d74','#cabfa2','#a0524d','#9f7855','#55665e','#d2c0a3'].map(c=>new Color(c))

type Fixture={left:number;right:number;near:number;far:number}
type Ground=[number,number]

function stoneFace(wall:Wall,l:number,r:number,y:number,h:number) {
  wall.surface(l,r,y,h,stone,0,21)
  for(let u=l+.99;u<r;u+=.99) wall.surface(u-.005,u+.005,y,h,seam,.005,6)
  for(let level=y+.59;level<h;level+=.59) wall.surface(l,r,level-.004,level+.004,seam,.007,6)
}

function window(wall:Wall,l:number,r:number,y:number,h:number,ac?:number) {
  wall.fixture(l-.043,r+.044,y-.052,y+h+.059,-.038,.039,charcoal)
  wall.surface(l,r,y,y+h,glass,.049,22,.53)
  const divider=l+(r-l)*.59
  wall.fixture(divider-.022,divider+.025,y,y+h,.045,.077,charcoal)
  wall.fixture(l,r,y+h-.18,y+h-.145,.044,.080,charcoal)
  wall.fixture(l-.053,r+.066,y-.055,y-.012,.031,.125,coping)
  if(ac===undefined) return
  const u=l+(r-l)*ac
  wall.fixture(u-.4,u+.34,y-.461,y-.067,.080,.336,condenser)
  wall.disc(u-.118,y-.258,.345,.139,grille)
  for(let i=-3;i<=3;i++) {
    const off=i*.030,span=Math.sqrt(.13*.13-off*off)
    wall.surface(u-.118-span,u-.118+span,y-.259+off,y-.254+off,steel,.354,6)
  }
  wall.fixture(u-.427,u+.373,y-.496,y-.451,.046,.394,grille)
  for(const side of [-1,1]) wall.fixture(u+side*.291-.017,u+side*.291+.017,y-.65,y-.467,.072,.146,alum)
}

export function drawWonhwa(batch:GeometryBatch,glazing:GeometryBatch,geo:Geography,count:number) {
  const w=wonhwaWidth,d=wonhwaDepth,h=wonhwaHeight,m=kmartRoom
  const terrain=(x:number,z:number)=>geo.meshHeight(x,z)
  const floor=kmartFloor(terrain)
  const at=(u:number,d:number,y:number):Vertex=>{
    const [x,z]=wonhwaPoint(u,d)
    return [x,floor+y,z]
  }
  const road=(u:number,d:number,y:number):Vertex=>{
    const [x,z]=wonhwaPoint(u,d)
    return [x,terrain(x,z)+y,z]
  }
  const front=new Wall(batch,at(0,0,0),at(w,0,0),wonhwaNormal,h)
  const box=(l:number,r:number,n:number,f:number,y:number,top:number,tint:Color,kind=6)=>
    front.fixture(l,r,y,top,-f,-n,tint,kind)
  const deck=(l:number,r:number,n:number,f:number,y:number,tint:Color,kind=6,under=false)=>
    front.deck(l,r,y,-f,-n,tint,kind,under?[0,-1,0]:undefined)
  const art=(wall:Wall,key:Parameters<typeof anamSign>[0],width:number,height:number,u:number,y:number,out:number)=>
    wall.signFace(anamSign(key,count),width,height,u,y,out)
  const ridge=h-.36,core=14.93

  stoneFace(front,0,core,2.72,ridge)
  stoneFace(front,core,w,2.66,h)
  for(let storey=0;storey<5;storey++) {
    const y=4.20+storey*2.67
    const windows=[[.80,2.89],[3.68,5.55],[6.58,8.43],[9.43,11.29],[12.19,14.17]]
    for(const [i,[l,r]] of windows.entries()) {
      const ac=storey>=1 && storey<4 ? ((i+storey)%3===0?.32:.74) : undefined
      window(front,l,r,y,storey===4?.92:1.04,ac)
    }
    if(storey>0 && storey<4) front.surface(.10,14.58,y-.402,y-.365,coping,.023,21)
  }
  front.fixture(0,core,ridge-.14,ridge,.016,.118,coping,21)
  front.fixture(core,w,h-.22,h+.073,-.063,.168,coping,21)
  deck(0,w,0,d,ridge,coping,20)
  box(.44,13.87,2.02,d-.37,ridge,ridge+.27,stone,21)
  box(15.08,w-.07,.15,4.31,ridge,h+.33,stone,21)
  box(15.04,w+.10,.02,4.73,h+.27,h+.47,coping,21)

  // The green glazed stair tower rises over the separate residential portal.
  front.fixture(15.15,16.89,2.98,h+.19,.014,.148,jadeDark)
  for(const [left,right,tint] of [[15.22,15.68,jade],[15.694,16.31,jadeDark],[16.325,16.82,jade]] as const)
    front.surface(left,right,3.13,h+.18,tint,.166,22,.48)
  for(let y=4.03;y<h;y+=2.67) {
    front.fixture(15.225,16.82,y-.013,y+.010,.164,.195,jadeDark)
    front.fixture(15.678,15.698,y-.97,y+.07,.173,.203,jadeDark)
  }
  for(const u of [15.15,16.9]) front.fixture(u-.026,u+.028,3.00,h+.201,.152,.194,charcoal)

  const east=front.segment([0,0],[0,-d]),west=front.segment([w,-d],[w,0])
  const rear=front.segment([0,-d],[w,-d])
  for(const side of [east,west,rear]) {
    stoneFace(side,0,side.width,-.54,ridge)
    side.fixture(0,side.width,ridge-.17,ridge+.029,-.036,.12,coping,21)
  }
  for(let storey=0;storey<5;storey++) {
    const y=3.97+storey*2.71
    for(const side of [east,west]) {
      for(const range of [[1.12,2.46],[4.54,6.03],[8.82,10.18]]) window(side,...range as [number,number],y,1.01)
    }
    for(const range of [[1.60,3.77],[5.58,7.81],[9.90,11.61],[13.80,15.45]])
      window(rear,...range as [number,number],y,.98)
  }
  stoneFace(west,west.width-4.46,west.width,ridge,h)
  west.fixture(west.width-4.46,west.width,h-.14,h+.07,-.038,.14,coping,21)
  for(const u of [1.08,7.33]) {
    const a=at(w+.10,d-u,.16),b=at(w+.10,d-u,ridge-.29)
    tube(batch,a,b,.028,alum,.025,6)
  }

  stoneFace(front,0,.29,-.48,2.89)
  stoneFace(front,14.68,15.11,-.48,2.96)
  stoneFace(front,17.13,w,-.48,3.0)
  front.fixture(.29,4.22,-.28,2.81,-.084,.027,steel,21)
  for(let y=.049;y<2.74;y+=.046) front.surface(.31,4.20,y,y+.024,cream,.037,6)
  for(const u of [.29,2.01,4.23]) front.fixture(u-.033,u+.028,-.12,2.80,-.015,.077,alum)
  front.fixture(.13,14.72,2.61,2.83,.008,.214,shadeBorder)
  for(let u=.16,i=0;u<14.71;u+=.082,i++) {
    const r=Math.min(u+.083,14.73),tint=shade[i%shade.length]
    front.ramp(u,r,.091,1.60,2.84,2.195,tint)
    front.ramp(u,r,.091,1.60,2.829,2.182,tint,-1)
    front.fixture(u,r,2.087,2.205,1.584,1.624,tint)
  }
  front.fixture(2.56,14.51,2.99,4.00,-.063,.227,coping)
  art(front,'kmartFascia',11.89,.961,8.535,3.496,.239)
  const blade=front.segment([.43,.14],[.43,.87])
  blade.fixture(.07,.62,3.63,5.83,-.034,.036,cream)
  blade.signFace(anamSign('kmartBlade',count),2.03,.45,.35,4.73,.043,true)
  blade.signFace(anamSign('kmartBlade',count),2.03,.45,.35,4.73,-.039,true,true)

  for(const [a,b] of [[m.left,m.doorLeft],[m.doorRight,m.right]]) {
    front.translucentPane(glazing,a,b,.16,2.47,jade,-.008,.23)
    front.fixture(a,b,.012,.165,-.054,.011,alum)
  }
  front.translucentPane(glazing,m.left,m.right,2.40,2.65,jade,-.009,.32)
  for(const u of [m.left,7.52,m.doorLeft,m.doorRight,m.right])
    front.fixture(u-.036,u+.036,.018,2.69,-.042,.031,alum)
  front.fixture(m.left,m.right,2.39,2.47,-.027,.039,alum)
  front.fixture(m.left,m.right,2.64,2.731,-.03,.044,shadeBorder)
  art(front,'kmartOffer',.32,.79,14.25,1.47,.076)
  box(m.left,m.right,-.20,.12,-.19,.009,stoneStep,21)

  front.shopfront(15.13,17.12,-.054,2.56,16.12,1.69,charcoal,jade,.025)
  front.fixture(14.99,w+.081,2.52,3.166,-.091,.311,stone,21)
  front.fixture(14.92,w+.157,3.09,3.241,-.118,.397,coping,21)
  front.fixture(15.18,w-.17,2.655,3.02,.306,.338,cream,21)
  art(front,'wonhwaName',1.72,.27,16.12,2.829,.344)
  art(front,'wonhwaNumber',.25,.17,w-.102,1.858,.091)
  front.fixture(15.02,w,-.24,-.046,.018,.44,stoneStep,21)
  front.fixture(15.02,w,-.40,-.211,.41,.56,stoneStep,21)
  front.surface(15.18,16.97,1.043,1.16,cream,.080,6)

  // Side service gate and narrow paving are visible between the two buildings.
  const gate=new Wall(batch,at(w+.065,.58,0),at(w+1.12,.58,0),wonhwaNormal,2.03)
  gate.fixture(.02,gate.width,-.36,2.03,-.028,.049,alum,21)
  for(let u=.044;u<gate.width-.045;u+=.062) gate.surface(u,u+.026,-.291,1.974,steel,.055,6)
  for(const y of [.10,1.18,1.96]) gate.fixture(.013,gate.width,y,y+.047,.051,.081,steel)

  // Coolers and dense produce stalls are visible from the opening. The deeper
  // shelves follow the same room plan used for walking and fixture collision.
  box(m.left,m.right,0,m.depth,-.065,-.006,floorJoint)
  for(let u=m.left;u<m.right;u+=.48) for(let d=0;d<m.depth;d+=.52) {
    deck(u,Math.min(u+.468,m.right),d,Math.min(d+.508,m.depth),.004,floorTile,21)
  }
  deck(m.left,m.right,0,m.depth,m.soffit,cream,21,true)
  for(const u of [m.left,m.right-.052]) box(u,u+.057,0,m.depth,.012,m.soffit,cream)
  box(m.left,m.right,m.depth-.059,m.depth,.012,m.soffit,cream)
  for(const d of [1.35,3.55,5.89,8.18,10.13]) for(const u of [6.03,8.94,11.24,13.78])
    box(u-.34,u+.34,d-.075,d+.073,m.soffit-.063,m.soffit-.039,cream,9)

  const goods=(l:number,r:number,n:number,f:number,y:number,seed:number)=>{
    const size=r-l,depth=f-n
    if(seed%5===0) front.round(l+size*.5,-n-depth*.5,y,y+.17+seed%3*.024,size*.36,size*.34,product[seed%product.length])
    else box(l,r,n,f,y,y+.113+seed%4*.035,product[seed%product.length])
    const high=y+.052+seed%2*.018
    if(seed%5!==0) front.surface(l+.014,r-.011,high,high+.036,cream,-n+.004,6)
  }

  const shelf=(fixture:Fixture,street=false)=>{
    const {left:l,right:r,near:n,far:f}=fixture
    const levels=street?[.21,.565,.925,1.277]:[.19,.58,1.00,1.424,1.81]
    const shelfTop=street?1.55:2.10
    const long=r-l>f-n
    box(l,r,n,f,.026,.195,charcoal)
    for(const u of [l,r-.037]) for(const d of [n,f-.036]) box(u,u+.037,d,d+.035,.04,shelfTop,alum)
    for(const [row,y] of levels.entries()) {
      box(l,r,n,f,y,y+.052,charcoal)
      if(long) {
        for(let u=l+.058,i=0;u<r-.155;u+=.175,i++) {
          goods(u,u+.135,n+.068,n+.19,y+.054,i*9+row*2)
          if(f-n>.41) goods(u,u+.136,n+.273,n+.379,y+.054,i*3+row+7)
        }
      } else {
        for(let d=n+.09,i=0;d<f-.198;d+=.231,i++) {
          goods(l+.058,l+.195,d,d+.148,y+.054,i*3+row)
          goods(r-.174,r-.049,d+.019,d+.16,y+.054,i*5+row*9)
        }
      }
    }
  }

  for(const fixture of kmartShelves) shelf(fixture)
  for(const fixture of kmartStreetShelves) shelf(fixture,true)
  for(const [index,{left:l,right:r,near:n,far:f}] of kmartFridges.entries()) {
    box(l,r,n,f,.021,2.086,fridge)
    if(index===0) {
      const face=front.segment([r,-n+.005],[l,-n+.005])
      face.surface(.04,face.width-.047,.29,1.96,jadeDark,.016,22,.25)
      for(let u=.05;u<face.width-.05;u+=.66) face.fixture(u-.018,u+.018,.16,2.02,.008,.039,alum)
      for(const y of [.41,.79,1.17,1.56,1.92]) face.surface(.04,face.width-.04,y,y+.029,steel,.044,6)
    } else {
      front.surface(l+.048,r-.056,.21,1.936,jadeDark,-n+.019,22,.46)
      for(let y=.277,j=0;y<1.80;y+=.272,j++) for(let u=l+.07,i=0;u<r-.125;u+=.113,i++)
        front.surface(u,u+.072,y,y+.142,product[(i*3+j)%product.length],-n+.029,6)
      for(const y of [.28,.56,.839,1.122,1.398,1.67,1.94]) front.surface(l+.048,r-.045,y,y+.025,steel,-n+.041,6)
      front.fixture(l+.025,l+.079,.78,1.167,-n+.037,-n+.085,alum)
    }
  }
  const counter=kmartCounter
  box(counter.left,counter.right,counter.near,counter.far,.018,.934,edge)
  box(counter.left-.022,counter.right+.02,counter.near-.023,counter.far+.015,.91,.987,cream)
  box(10.29,10.78,2.18,2.49,.982,1.358,charcoal)
  box(10.31,10.73,2.173,2.197,1.13,1.325,glass)
  box(11.03,11.48,2.16,2.52,.987,1.094,alum)
  const chest=kmartChest
  box(chest.left,chest.right,chest.near,chest.far,.023,1.044,fridge)
  deck(chest.left+.048,chest.right-.048,chest.near+.043,chest.far-.047,1.052,jade,22)

  for(const [index,{left:l,right:r,near:n,far:f}] of kmartCrates.entries()) {
    const segments=Math.max(1,Math.round((r-l)/.55)),width=(r-l)/segments
    for(let i=0;i<segments;i++) {
      const u=l+i*width
      box(u+.012,u+width-.013,n,f,.027,.263,index===2?redCrate:crate)
      for(let j=0;j<4;j++) front.surface(u+.068+j*width*.17,u+.121+j*width*.17,.08,.153,charcoal,-n+.005,6)
      box(u+.032,u+width-.028,n+.024,f-.022,.258,.522,i%3===1?cardboardPale:cardboard,21)
      front.surface(u+.075,u+width-.069,.349,.401,edge,-n-.018,6)
      if(index===0) for(let j=0;j<6;j++) {
        const x=u+width*(.19+.30*(j%3)),d=n+.13+.27*Math.floor(j/3)
        front.round(x,-d,.523,.627,.069,.059,i%3===1?orange:leaf)
      }
      if(index>0) box(u+.065,u+width-.064,n+.052,f-.051,.511,.706,index===1?cardboard:foam,21)
    }
  }

  const scooter=kmartScooter
  const wheelLine=(scooter.near+scooter.far)*.5
  for(const u of [scooter.left+.254,scooter.right-.241]) {
    tube(batch,road(u,wheelLine-.093,.227),road(u,wheelLine+.094,.227),.223,rubber,.223,14)
    tube(batch,road(u,wheelLine-.103,.227),road(u,wheelLine+.106,.227),.117,alum,.117,11)
  }
  box(scooter.left+.27,scooter.right-.19,wheelLine-.126,wheelLine+.138,.24,.47,charcoal)
  box(scooter.left+.36,scooter.left+1.19,wheelLine-.152,wheelLine+.158,.45,.66,rubber)
  box(scooter.left+.395,scooter.left+1.15,wheelLine-.177,wheelLine+.164,.655,.759,rubber)
  tube(batch,road(scooter.right-.29,wheelLine,.30),road(scooter.right-.54,wheelLine,.96),.052,alum,.048,8)
  tube(batch,road(scooter.right-.54,wheelLine-.21,.96),road(scooter.right-.53,wheelLine+.20,.96),.033,charcoal,.031,8)
}

export function drawWonhwaPaving(pave:(outline:Ground[],lift:number,tint:Color,kind:number)=>void) {
  const slab=(l:number,r:number,n:number,f:number,h:number,tint:Color,kind:number)=>
    pave([wonhwaPoint(l,n),wonhwaPoint(r,n),wonhwaPoint(r,f),wonhwaPoint(l,f)],h,tint,kind)
  slab(-.27,wonhwaWidth+.64,-1.58,.012,.118,stone,25)
  slab(-.27,wonhwaWidth+.70,-1.70,-1.57,.160,coping,21)
  slab(wonhwaWidth,wonhwaWidth+1.27,0,wonhwaDepth+.28,.109,stoneStep,25)
  slab(wonhwaWidth+.27,wonhwaWidth+.79,-1.37,-1.06,.171,grille,6)
}
