import { Color } from 'three'
import type { Wall } from './gwanak-facades'
import type { GeometryBatch, Normal } from './meshes'
import { centralNoodles as shop } from './naks-shop-layout'

const color=(value:string)=>new Color(value)
const granite=color('#515455'), porcelain=color('#9b9a93'), joint=color('#515651')
const dark=color('#292a2b'), edge=color('#635b52'), sash=color('#493137'), glass=color('#a5a399')
const mint=color('#38a34e'), lemon=color('#efdd53'), amber=color('#ffe6ac')
const skyGlass=color('#48738a'), bankBlue=color('#338ecc')
const white=color('#e6e2d1'), plaster=color('#d6d0b8'), tile=color('#b9b4a9')
const oak=color('#966946'), woodDark=color('#3a2d24'), marble=color('#e1dace'), steel=color('#adb8b7')
const jade=color('#314e42'), cream=color('#bcb293'), deepSteel=color('#777f7b')
const down:Normal=[0,-1,0]
const indoor=42

export function estaTower(wall:Wall,offset:number,glazing?:GeometryBatch) {
  const {width:w,height,normal}=wall
  const front=normal[2]<-.78 && w>=17
  const podium=front ? 10.55 : 7.88
  wall.surface(0,w,podium,height,porcelain,0,21,.55)
  wall.surface(0,w,front && glazing ? shop.soffit : 0,podium,granite,0,21,.68)
  if(!front) {
    const count=Math.max(2,Math.floor(w/4))
    const stride=(height-4.02)/8
    for(let n=0;n<8;n++) {
      const y=4.06+n*stride
      for(let i=0;i<count;i++) {
        const u=w*(i+.5)/count, half=w/count*.31
        wall.glass(u-half,u+half,y+.26,y+stride*.72,skyGlass,2,.051,.56)
      }
    }
    return
  }

  const stride=(height-podium)/6
  wall.panel(.06,w-.06,podium-.22,podium-.15,dark,.118)
  for(let row=0;row<6;row++) {
    const bottom=podium+.54+row*stride, top=bottom+stride*.58
    for(const [l,r] of [[.059,.204],[.280,.436],[.540,.677],[.781,.930]]) {
      wall.panel(w*l-.056,w*r+.055,bottom-.085,top+.080,joint,.045)
      wall.glass(w*l,w*r,bottom,top,skyGlass,2,.062,.67)
      wall.surface(w*l-.057,w*r+.051,bottom-.091,bottom-.038,edge,.087,6)
    }
    for(const u of [.222,.247,.704,.731]) {
      wall.surface(w*u-.113,w*u+.113,bottom+.13,bottom+.51,dark,.033,6)
      wall.surface(w*u-.107,w*u+.107,top-.54,top-.17,dark,.033,6)
    }
  }

  for(const [l,r] of [[.046,.232],[.260,.681],[.720,.955]]) {
    wall.panel(w*l-.074,w*r+.070,4.11,6.55,dark,.057)
    wall.glass(w*l,w*r,4.20,6.45,skyGlass,2,.074,.91)
    wall.surface(w*l,w*r,4.88,4.98,bankBlue,.092,6)
    wall.surface(w*l,w*r,4.84,4.88,steel,.094,6)
  }
  wall.panel(w*.26,w*.697,6.64,7.15,dark,.126)
  wall.naksSign('naksWoori1940',offset,w*.473,6.90,.139)
  wall.naksSign('naksEileen1940',offset,w*.826,6.95,.139)
  wall.naksSign('naksClinic1940',offset,w*.441,9.66,.124)
  wall.panel(w*.256,w*.947,7.52,9.34,steel,.077)
  wall.naksSign('naksClinicBanner1940',offset,w*.602,8.43,.093)

  const l=w*shop.left, r=w*shop.right
  wall.surface(0,l,0,shop.soffit,granite,0,21,.68)
  wall.surface(r,w,0,shop.soffit,granite,0,21,.68)
  wall.shopfront(.12,l-.06,.15,2.98,w*.147,1.07,dark,skyGlass,.116)
  wall.shopfront(r+.065,w-.21,.15,2.99,w*.870,1.14,dark,skyGlass,.111)
  wall.naksSign('naksStarPharmacy',offset,w*.146,3.34,.158)
  wall.naksSign('naksShinhan1940',offset,w*.873,3.52,.151)
  wall.panel(l,r,3.05,4.17,white,.288)
  for(const y of [3.049,4.151]) {
    wall.fixture(l-.024,r+.024,y,y+.026,.216,.312,lemon,34,.76)
    wall.fixture(l-.024,r+.024,y+.028,y+.057,.216,.312,mint,34,.70)
  }
  wall.naksSign('naksCentralNoodles',offset,(l+r)*.5,3.622,.306)
  for(let u=l+.073;u<r-.046;u+=.146) wall.round(u,.292,2.995,3.052,.025,.024,amber,lemon,34)
  if(glazing) centralDining(wall,glazing,offset)
}

function centralDining(wall:Wall,glazing:GeometryBatch,offset:number) {
  const w=wall.width
  const {floor,soffit,depth,entryColumn,doorLeft,doorRight,columns,tables,waitlist,selfBar}=shop
  const l=w*shop.left,r=w*shop.right,a=w*doorLeft,b=w*doorRight
  wall.surface(l,r,0,floor,edge,0,20)
  wall.fixture(a,b,floor-.032,floor+.006,-.060,.23,steel)
  for(const [left,right] of [[l,w*entryColumn.left],[w*entryColumn.right,a],[b,r]]) {
    wall.translucentPane(glazing,left+.028,right-.032,floor+.059,2.54,glass,.101)
    wall.fixture(left,right,floor,floor+.065,-.03,.139,sash)
  }
  wall.translucentPane(glazing,l+.02,r-.02,2.598,2.941,glass,.103)
  for(const u of [l,l+.96,w*entryColumn.left,w*entryColumn.right,a,b,b+.86,r]) {
    wall.fixture(u-.026,u+.027,floor,2.962,-.072,.141,sash)
  }
  for(const y of [2.535,2.941]) wall.fixture(l,r,y,y+.047,-.035,.154,sash)
  wall.fixture(a-.061,b+.060,2.50,2.573,-.19,.24,dark)
  // The dark aluminium doors are held open toward the dining room.
  for(const [u,direction] of [[a+.012,1],[b-.012,-1]]) {
    wall.side(u, floor+.048,2.498,-.98,.092,direction,glass,22,.45)
    for(const y of [floor+.038,2.499]) wall.fixture(u-.034,u+.035,y,y+.041,-1.02,.107,sash)
    for(const d of [-1.014,.08]) wall.fixture(u-.032,u+.032,floor,2.530,d-.025,d+.012,sash)
    wall.fixture(u-.045,u+.043,1.09,1.68,-.949,-.91,steel)
  }
  wall.side(l+.004,floor,soffit,-depth,0,1,white,indoor)
  wall.side(r-.004,floor,soffit,-depth,0,-1,white,indoor)
  wall.deck(l,r,floor,-depth,.007,tile,indoor)
  wall.deck(l,r,soffit,-depth,0,plaster,indoor,down)
  wall.surface(l,r,floor,soffit,plaster,-depth,indoor)
  for(let d=-.62;d>-depth;d-=.62) wall.deck(l,r,floor+.002,d-.006,d+.006,porcelain,6)
  for(let u=l+.62;u<r;u+=.62) wall.deck(u-.006,u+.006,floor+.002,-depth,0,porcelain,6)
  wall.side(l+.016,floor,floor+.16,-depth,0,1,dark,6)
  wall.side(r-.016,floor,floor+.16,-depth,0,-1,dark,6)
  wall.side(l+.024,1.57,soffit-.29,-depth,-.53,1,woodDark,indoor)
  wall.side(r-.024,1.58,soffit-.29,-depth,-.48,-1,woodDark,indoor)
  for(const d of [-2.52,-4.75,-6.94,-9.10,-11.21]) {
    wall.fixture(l,r,soffit-.148,soffit,d-.096,d+.096,white,indoor)
    wall.deck(l,r,soffit-.148,d-.096,d+.096,white,indoor,down)
    for(const u of [w*.356,w*.625]) {
      wall.fixture(u-.13,u+.13,soffit-.15,soffit-.089,d-.27,d+.27,porcelain,indoor)
      wall.deck(u-.095,u+.095,soffit-.152,d-.232,d+.232,amber,34,down)
    }
  }
  for(const u of [w*.44,w*.637]) wall.fixture(u-.03,u+.03,2.89,2.97,-12.42,-.28,white,indoor)
  for(const [u,d] of [[w*.603,-3.72],[w*.422,-8.2]]) chandelier(wall,u,d)

  for(const {left,right,near,far} of [entryColumn,...columns]) {
    wall.fixture(w*left,w*right,floor,soffit,-far,-near,white,indoor)
    wall.fixture(w*left-.007,w*right+.007,2.10,2.157,-far-.008,-near+.008,lemon,indoor)
    wall.naksSign('naksCentralWindowMenu',offset,w*(left+right)*.5,1.535,-near+.009)
  }
  wall.naksSign('naksCentralSeasonMenu',offset,w*.361,2.32,.154)
  wall.naksSign('naksCentralPorkMenu',offset,w*.343,1.53,.155)
  wall.naksSign('naksCentralWindowMenu',offset,w*.527,1.63,.155)
  wall.naksSign('naksCentralColdMenu',offset,w*.731,1.60,.155)
  for(const u of [w*.290,w*.357,w*.411,w*.512,w*.744]) {
    wall.fixture(u-.28,u+.28,floor+.003,1.07,.19,.239,woodDark)
    wall.naksSign('naksCentralSidewalkMenu',offset,u,.735,.249)
    wall.fixture(u-.24,u+.24,floor+.011,floor+.036,.173,.329,dark)
  }
  wall.fixture(w*waitlist.left,w*waitlist.right,floor,1.39,-waitlist.far,-waitlist.near,dark,indoor)
  wall.naksSign('naksCentralHours',offset,w*(waitlist.left+waitlist.right)*.5,1.132,-waitlist.near+.014)
  for(const entry of tables) diningTable(wall,entry)
  selfService(wall,selfBar)

  openKitchen(wall,offset,l,r)
}

function openKitchen(wall:Wall,offset:number,l:number,r:number) {
  const w=wall.width
  const {floor,soffit,kitchen}=shop
  const back=-kitchen.far,front=-kitchen.near
  wall.fixture(l,r,floor,1.25,front-.36,front,jade,indoor)
  wall.fixture(l,r,1.236,1.293,front-.38,front+.073,steel,indoor)
  wall.fixture(l,r,2.525,soffit,front-.27,front+.031,white,indoor)
  wall.naksSign('naksCentralKitchenSign',offset,w*.509,2.793,front+.039)
  for(const [a,b] of [[.258,.409],[.411,.538],[.540,.646],[.648,.771]]) {
    wall.surface(w*a,w*b,2.13,2.534,jade,front+.021,indoor)
    wall.fixture(w*a,w*a+.022,2.134,2.517,front+.002,front+.043,jade,indoor)
  }
  wall.naksSign('naksCentralSeasonMenu',offset,w*.574,2.377,front+.051)
  wall.fixture(l+.055,r-.055,1.57,2.13,back+.021,back+.047,deepSteel,indoor)
  for(const y of [1.71,1.88,2.06]) {
    wall.surface(l+.055,r-.055,y,y+.019,steel,back+.055,indoor)
  }
  wall.fixture(l+.07,r-.05,1.99,2.185,back+.069,back+.264,steel,indoor)
  wall.deck(l+.07,r-.05,1.99,back+.069,back+.264,deepSteel,indoor,down)
  const stove=color('#444949')
  for(const u of [w*.36,w*.45,w*.574,w*.62]) {
    wall.round(u,front-.223,1.293,1.51,.122,.15,steel,stove,indoor)
    wall.round(u,front-.223,1.51,1.532,.154,.148,steel,stove,indoor)
  }
  const terminal=w*.584
  wall.fixture(terminal-.23,terminal+.23,1.291,1.42,front-.185,front+.051,dark,indoor)
  wall.fixture(terminal-.021,terminal+.021,1.41,1.637,front-.132,front-.083,deepSteel,indoor)
  wall.fixture(terminal-.194,terminal+.194,1.60,1.885,front-.133,front-.077,dark,indoor)
  wall.surface(terminal-.168,terminal+.168,1.63,1.854,bankBlue,front-.072,34,.90)
  for(const u of [w*.484,w*.609,w*.683]) {
    wall.fixture(u-.074,u+.074,1.29,1.44,front-.16,front+.012,cream,indoor)
  }
  const bottle=color('#b43a30')
  for(const u of [w*.462,w*.469,w*.477,w*.682]) {
    wall.round(u,front-.168,1.293,1.53,.034,.038,bottle,bottle,indoor)
    wall.round(u,front-.168,1.53,1.581,.026,.011,bottle,bottle,indoor)
  }
}

function chandelier(wall:Wall,u:number,d:number) {
  wall.round(u,d,2.73,3.055,.017,.017,steel,steel,indoor)
  wall.round(u,d,2.658,2.731,.325,.200,amber,steel,34)
  for(let i=0;i<10;i++) {
    const theta=i*Math.PI*.20, x=u+Math.cos(theta)*.267, z=d+Math.sin(theta)*.267
    const y=2.48+(i%2)*.028
    wall.round(x,z,y,2.695,.013,.020,steel,amber,indoor)
    wall.round(x,z,y-.026,y+.010,.020,.035,amber,white,34)
  }
}

function diningTable(wall:Wall,table:(typeof shop.tables)[number]) {
  const l=wall.width*table.left,r=wall.width*table.right,u=(l+r)*.5
  const near=-table.near,far=-table.far,middle=(near+far)*.5
  const top=shop.floor+.75
  wall.fixture(l+.105,r-.105,top-.055,top,far+.26,near-.30,marble,indoor)
  for(const x of [l+.19,r-.19]) for(const d of [far+.33,near-.37]) {
    wall.fixture(x-.023,x+.023,shop.floor,top-.025,d-.027,d+.027,woodDark,indoor)
  }
  for(const d of [far+.152,near-.145]) {
    wall.fixture(u-.212,u+.212,shop.floor+.415,shop.floor+.465,d-.143,d+.143,oak,indoor)
    const back=d<middle ? d-.129 : d+.129
    wall.fixture(u-.198,u+.198,shop.floor+.55,shop.floor+.827,back-.021,back+.025,oak,indoor)
    for(const x of [u-.162,u+.162]) for(const z of [d-.104,d+.104]) {
      wall.fixture(x-.019,x+.019,shop.floor,shop.floor+.431,z-.021,z+.021,woodDark,indoor)
    }
  }
  wall.fixture(r-.33,r-.125,top+.003,top+.177,far+.38,far+.433,dark,indoor)
  wall.surface(r-.310,r-.147,top+.034,top+.154,white,far+.437,34,.8)
  wall.round(u-.16,middle,top,top+.046,.092,.092,marble,amber,indoor)
}

function selfService(wall:Wall,area:typeof shop.selfBar) {
  const l=wall.width*area.left,r=wall.width*area.right,back=-area.far,front=-area.near
  wall.fixture(l,r,shop.floor,shop.floor+.87,back,front,steel,indoor)
  wall.fixture(l-.018,r+.021,shop.floor+.867,shop.floor+.907,back-.014,front+.025,dark,indoor)
  for(const d of [back+.34,back+.78,back+1.30]) {
    wall.fixture(l+.13,r-.15,shop.floor+.912,shop.floor+.948,d-.14,d+.14,color('#825344'),indoor)
  }
  wall.fixture(r-.275,r-.058,shop.floor+.912,shop.floor+1.52,back+.23,back+.76,white,indoor)
}
