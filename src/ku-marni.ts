import { Color } from 'three'
import type { Geography } from './geo'
import { Wall } from './gwanak-facades'
import type { GeometryBatch, Normal, Vertex } from './meshes'
import { printWall, printBollards, printBins, daeshinCounter, daeshinPrinter, daeshinShop, marniFloor, marniNormal, marniPoint, marniPole, marniWidth } from './ku-marni-layout'

export const kuMarniSigns = [
  { artwork:'kuDaeshinMain',text:'대신닷컴',caption:'다큐플라자 · T.928-1266',width:4.40,height:.61,background:'#a36a7f',ink:'#47609d' },
  { artwork:'kuMarniMain',text:'MARNI',width:3.13,height:.33,background:'#294b8d',ink:'#f3efe0' },
  { text:'대신닷컴',caption:'Copy & Printing  ·  Document & Design  ·  Publishing & Binding',width:4.58,height:.24,background:'#772a39',ink:'#efdbd6' },
  { artwork:'kuDaeshinVinyl',text:'칼라출력 50% 할인',caption:'학위논문 · 포스터 · 자료집',width:1.82,height:.84,background:'#efe5de',ink:'#67364a' },
  { artwork:'kuDaeshinVinyl',text:'대신닷컴',caption:'인쇄 · 학위논문 · 대형출력',width:1.29,height:.77,background:'#efe5de',ink:'#292829' },
  { text:'LOFT',caption:'beer pub',width:.42,height:.39,background:'#e2dcd6',ink:'#23313a' },
  { text:'Edelweiss',width:.38,height:.38,background:'#e8e7df',ink:'#243848' },
  { text:'1664',width:.38,height:.38,background:'#e4e7de',ink:'#263e56' },
  { artwork:'kuAcademyPoster',text:'英才学院八周年庆典',width:4.21,height:1.88,background:'#9b453b',ink:'#ede0bc' },
  { artwork:'kuPedestrianPriority',text:'보행자우선도로',width:.51,height:.65,background:'#2370aa',ink:'#f2f0e5' },
  { artwork:'kuPriorityEnd',text:'구간 끝',caption:'110m',width:.51,height:.46,background:'#e9e5d6',ink:'#24282a' },
  { text:'주차금지',width:.49,height:.16,background:'#e6b43c',ink:'#261f1b' },
  { text:'ADT',width:.23,height:.14,background:'#375e9e',ink:'#f0f4fa' },
] as const

const paint = (hex:string) => new Color(hex)
const stone = paint('#807c6f'), pale = paint('#b8b6ae'), black = paint('#323437')
const burgundy = paint('#783244'), awningEdge = paint('#975464'), glass = paint('#547281')
const joint = paint('#a29b8b')
const steel = paint('#85847b'), wood = paint('#ab8661'), backer = paint('#aba49b')
const cabinet = paint('#d0cabe'), mint = paint('#8b9b8c'), ceiling = paint('#d8d7cc')
const up:Normal = [0,1,0],down:Normal = [0,-1,0]

function interiorFixture(wall:Wall, rect:typeof daeshinCounter, base:number, tint:Color, bodyHeight:number) {
  const {left,right,near,far}=rect
  wall.fixture(left,right,base,base+bodyHeight,-far,-near,tint)
  wall.fixture(left-.012,right+.012,base+bodyHeight,base+bodyHeight+.058,-far-.019,-near+.018,ceiling)
}

export function kuMarniWall(wall:Wall,geo:Geography,bottom:number,sign:number,glazing?:GeometryBatch) {
  const {width:w,height:h,normal} = wall
  const front = normal[0]*marniNormal[0]+normal[2]*marniNormal[1]>.98 && Math.abs(w-marniWidth)<.14
  const pane=(face:Wall,a:number,b:number,low:number,high:number,depth:number,smoke:number)=>{
    if(glazing) face.translucentPane(glazing,a,b,low,high,glass,depth,smoke)
    else face.glass(a,b,low,high,glass,1,depth,.69)
  }
  const base=marniFloor((x,z)=>geo.meshHeight(x,z))-bottom
  if (!front) {
    wall.surface(0,w,0,h,stone,0,21,2.9)
    wall.fixture(0,w,h-.14,h,0,.075,steel,21)
    if (normal[2]<-.82) {
      wall.glass(.72,Math.min(w-.22,2.18),base+7.40,base+7.95,glass,1,.025,.68)
      wall.fixture(.69,Math.min(w-.19,2.21),base+7.35,base+7.42,0,.054,pale)
    }
    return
  }

  const {left,right,door,gap,back}=daeshinShop
  const entryLeft=door-gap*.5,entryRight=door+gap*.5
  const firstTop=base+2.64, secondBottom=base+3.65, secondTop=base+5.80
  const windowBays=[[left, w*.464],[w*.539,right]]
  wall.surface(0,w,firstTop,secondBottom,stone,0,21,2.9)
  wall.surface(0,w,secondTop,h,stone,0,21,2.9)
  for(const [a,b] of [[0,left],[w*.464,w*.539],[right,w]]) wall.surface(a,b,secondBottom,secondTop,stone,0,21,2.9)
  for(const [a,b] of [[0,left],[right,w]]) wall.fixture(a,b,0,firstTop,-.08,.073,stone,21,2.9)
  wall.fixture(0,w,h-.15,h,0,.082,steel,21)
  for(let row=0; row<7; row++) {
    const low=secondTop+row*.53
    if(low+.06>=h-.13) break
    wall.surface(0,w,low,low+.008,joint,.008,6)
    for(let u=.33+(row%2)*.39;u<w-.02;u+=.79) {
      wall.surface(u,u+.007,low,Math.min(low+.53,h-.13),joint,.008,6)
    }
  }
  for(const center of [w*.253,w*.747]) {
    const low=h-1.58, high=h-.98
    wall.fixture(center-.53,center+.53,low-.059,high+.061,0,.076,pale)
    wall.glass(center-.465,center+.465,low,high,glass,1,.087,.67)
    wall.fixture(center-.025,center+.025,low,high,.087,.11,pale)
  }

  for(const [i,[a,b]] of windowBays.entries()) {
    const bay=(b-a)/3
    wall.fixture(a-.025,b+.025,secondBottom-.045,secondBottom+.051,-.09,.098,steel)
    wall.fixture(a-.03,b+.03,secondTop-.041,secondTop+.066,-.055,.079,black)
    for(let j=0;j<=3;j++) {
      const pin=a+bay*j
      wall.fixture(pin-.024,pin+.027,secondBottom,secondTop,-.035,.075,black)
    }
    const fold = i===0 ? b-bay : a+bay
    pane(wall,i===0?a:fold,i===0?fold:b,secondBottom+.026,secondTop-.033,-.007,.47)
    const open=wall.segment(i===0?[fold,0]:[a,0],i===0?[b-.19,.54]:[fold-.20,.51])
    pane(open,.021,open.width-.028,secondBottom+.034,secondTop-.041,.012,.48)
    for (const u of [0,open.width-.023]) open.fixture(u,u+.025,secondBottom,secondTop,-.015,.036,black)
    open.fixture(0,open.width,secondBottom,secondBottom+.032,-.016,.028,black)
  }
  wall.deck(left,right,secondBottom,-back,-.01,wood,6)
  wall.surface(left,right,secondBottom,secondTop,backer,-back,6)
  const topSign=secondTop+.263
  wall.fixture(.62,w-.51,topSign-.085,topSign+.10,0,.065,black)
  wall.signFace(sign+1,w-.94,.34,w*.50,topSign,.073)
  wall.fixture(.117,w-.12,base+3.09,base+3.40,.035,.071,awningEdge)
  wall.signFace(sign,w-.215,.61,w*.50,base+3.35,.079)
  for(const [i,u] of [[6,w*.50],[7,w-.13]]) {
    const blade=wall.segment([u,.096],[u,.47])
    blade.fixture(.021,.369,secondBottom+.39,secondBottom+.77,-.04,.059,pale)
    blade.signFace(sign+i,.34,.325,.194,secondBottom+.583,.066)
    blade.signFace(sign+i,.34,.325,.194,secondBottom+.583,-.046,false,true)
  }

  const loft=wall.segment([-.20,.02],[-.20,.54])
  loft.fixture(.053,.51,base+2.80,base+3.27,-.095,.097,pale)
  loft.signFace(sign+5,.43,.40,.286,base+3.033,.102)
  loft.signFace(sign+5,.43,.40,.286,base+3.033,-.099,false,true)

  wall.ramp(.04,w+.11,.028,.61,firstTop+.164,firstTop+.013,burgundy)
  wall.fixture(.04,w+.11,firstTop-.189,firstTop+.013,.582,.620,burgundy)
  wall.signFace(sign+2,w+.041,.158,w*.50,firstTop-.09,.624)
  for(const u of [left,entryLeft,entryRight,right]) wall.fixture(u-.025,u+.025,base,firstTop-.014,-.036,.048,steel)
  wall.fixture(left,right,base+2.27,firstTop,0,.048,burgundy)
  pane(wall,left+.026,entryLeft-.023,base+.07,base+2.28,.023,.21)
  pane(wall,entryRight+.029,right-.026,base+.068,base+2.28,.023,.24)
  wall.fixture(left,entryLeft,base+.07,base+.98,.044,.053,backer)
  wall.fixture(entryRight,right,base+.07,base+.98,.044,.053,backer)
  wall.signFace(sign+3,entryLeft-left-.042,.89,(left+entryLeft)*.5,base+.53,.059)
  wall.signFace(sign+4,right-entryRight-.045,.89,(entryRight+right)*.5,base+.53,.059)

  const leaf=wall.segment([entryLeft-.021,.026],[entryLeft-.176,.97])
  pane(leaf,.032,leaf.width-.024,base+.09,base+2.25,.01,.17)
  for(const u of [0,leaf.width-.028]) leaf.fixture(u,u+.027,base,base+2.28,-.013,.033,steel)
  leaf.fixture(.020,leaf.width-.022,base+.021,base+.80,-.012,.041,paint('#739293'))
  leaf.fixture(leaf.width-.057,leaf.width-.035,base+.87,base+1.16,.035,.075,steel)

  wall.deck(left,right,base,-back,0,wood,20)
  wall.deck(left,right,base+2.47,-back,0,ceiling,6,down)
  wall.surface(left,right,base,base+2.47,mint,-back,21,1)
  for(let level=.16;level<2.43;level+=.14) {
    wall.surface(left,right,base+level,base+level+.006,ceiling,-back+.008,6)
    for(let u=left+.17;u<right;u+=.25) wall.surface(u,u+.005,base+level,base+Math.min(2.46,level+.14),ceiling,-back+.009,6)
  }
  for(const u of [left,right]) wall.fixture(u-.031,u+.031,base,base+2.47,-back,0,backer,21,2.9)
  interiorFixture(wall,daeshinCounter,base,wood,.98)
  interiorFixture(wall,daeshinPrinter,base,cabinet,1.07)
  for(const [level,ink] of [[.26,black],[.54,backer],[.82,black]] as const) {
    wall.surface(3.58,4.41,base+level,base+level+.024,ink,-1.076,6)
    wall.fixture(3.91,4.10,base+level+.016,base+level+.046,-1.083,-1.064,steel)
  }
  wall.fixture(3.57,4.43,base+1.08,base+1.20,-1.86,-1.28,backer)
  wall.fixture(3.59,4.38,base+1.21,base+1.257,-1.82,-1.43,cabinet)
  for(const [u,d,level] of [[.83,2.84,1.03],[1.60,2.76,1.03],[2.79,2.79,1.03],[3.76,1.49,1.23],[3.76,1.64,1.26]]) {
    wall.fixture(u-.102,u+.10,base+level,base+level+.049,-d-.080,-d+.084,ceiling)
  }
  for(const [u,d] of [[1.07,2.93],[1.83,2.94],[2.35,3.01]]) {
    wall.fixture(u-.17,u+.16,base+1.06,base+1.34,-d-.115,-d+.071,black)
    wall.surface(u-.145,u+.134,base+1.125,base+1.31,mint,-d+.075,6)
    wall.fixture(u-.04,u+.04,base+1.027,base+1.071,-d-.09,-d+.055,black)
  }
  for(const d of [-1.16,-2.87,-4.04]) wall.fixture(.58,w-.60,base+2.395,base+2.433,d-.045,d+.047,ceiling)
}

export function kuMarniStreet(batch:GeometryBatch,geo:Geography,sign:number) {
  drawPrintWall(batch,geo,sign+8)
  const floor=marniFloor((x,z)=>geo.meshHeight(x,z))
  const at=(u:number,d:number,y:number):Vertex=>{const [x,z]=marniPoint(u,d);return [x,y,z]}
  const [nx,nz]=marniNormal
  for(const [a,b,y] of [[-.81,-.415,floor-.10],[-.415,0,floor]]) {
    batch.quad(at(.24,a,y),at(marniWidth-.185,a,y),at(marniWidth-.185,b,y),at(.24,b,y),pale,up,21,2.9,marniWidth,b-a)
    batch.quad(at(.24,a,y-.105),at(marniWidth-.185,a,y-.105),at(marniWidth-.185,a,y),at(.24,a,y),stone,[nx,0,nz],21,2.9,marniWidth,.105)
  }
  const [px,pz]=marniPole
  const y=geo.meshHeight(px,pz)
  const angle=Math.atan2(nx,nz)+.81
  const n:Normal=[Math.sin(angle),0,Math.cos(angle)]
  const vx=n[2]*.28,vz=-n[0]*.28
  const base:[number,number]=[px+n[0]*.18,pz+n[2]*.18]
  const wall=new Wall(batch,[base[0]-vx,y,base[1]-vz],[base[0]+vx,y,base[1]+vz],n,3.28)
  wall.fixture(0,.56,2.23,2.91,-.027,.028,steel)
  wall.fixture(0,.56,1.725,2.20,-.026,.029,steel)
  wall.signFace(sign+9,.535,.653,.28,2.571,.033)
  wall.signFace(sign+10,.535,.454,.28,1.963,.033)
  wall.fixture(-.55,.34,3.10,3.79,-.047,.021,steel)
}

function drawPrintWall(batch:GeometryBatch,geo:Geography,poster:number) {
  const {sx,sz,ex,ez,tx,tz,stoneEnd:end,gate,span}=printWall
  const y=geo.meshHeight(sx,sz)+.16
  const wall=new Wall(batch,[sx,y,sz],[ex,y,ez],[-tz,0,tx],3.22)
  const dark=paint('#454041'),red=paint('#ad4532'),rib=paint('#635047')
  wall.fixture(0,end,-.35,3.16,-.32,.02,dark)
  for(let i=0;i<6;i++) {
    const x=i*end/6
    wall.fixture(x,x+end/6-.012,2.23,3.15,.02,.134,i%2?stone:steel,21,2.9)
  }
  for(const x of [0,end-.36]) wall.fixture(x,x+.36,-.31,2.22,.015,.134,stone,21,2.9)
  wall.fixture(.36,end-.36,-.28,.20,.015,.13,stone,21,2.9)
  wall.fixture(.39,end-.39,.23,2.17,.02,.072,steel)
  wall.signFace(poster,end-.86,1.86,end/2,1.2,.08)
  for(const x of [.89,2.56,4.23]) {
    wall.fixture(x-.07,x+.07,2.94,3.08,.13,.18,black)
    wall.fixture(x-.018,x+.018,3,3.034,.18,.55,steel)
    wall.round(x,.53,2.82,3.01,.021,.021,steel)
    wall.fixture(x-.155,x+.155,2.76,2.86,.44,.62,black)
    wall.surface(x-.121,x+.121,2.775,2.81,ceiling,.625,6)
  }
  wall.fixture(0,end,-.34,.006,.13,.805,pale,21,2.9)
  wall.fixture(end,gate,-.32,2.78,-.32,-.17,dark)
  for(let x=end;x<gate-.04;x+=.088) wall.fixture(x,x+.036,-.29,2.78,-.17,-.106,rib)
  wall.fixture(gate,span,-.33,2.48,-.34,-.28,black)
  wall.fixture(gate,span,2.44,2.53,-.36,-.04,paint('#58738a'))
  for(const x of [gate,span-.07]) wall.fixture(x,x+.07,-.23,1.32,-.23,-.09,steel)
  for(const h of [.17,.61,1.12]) wall.fixture(gate,span,h,h+.08,-.22,-.09,steel)
  for(let x=gate+.07;x<span-.18;x+=.122) {
    for(let h=.23;h<1.1;h+=.112) {
      wall.face([[x,h],[x+.015,h],[x+.122,h+.112],[x+.107,h+.112]],-.14,steel)
      wall.face([[x+.107,h],[x+.122,h],[x+.015,h+.112],[x,h+.112]],-.14,steel)
    }
  }
  const amber=paint('#e6b43c')
  wall.fixture(.49,1.01,.12,.98,.37,.49,amber)
  wall.signFace(poster+3,.49,.17,.75,.848,.496)
  for(const x of [.55,.95]) wall.fixture(x-.05,x+.05,0,.16,.17,.52,amber)
  for(let i=0;i<24;i++) {
    const point=(n:number,r:number):[number,number]=>[.75+Math.cos(n*Math.PI/12)*r,.54+Math.sin(n*Math.PI/12)*r]
    wall.face([point(i,.204),point(i+1,.204),point(i+1,.165),point(i,.165)],.497,black)
  }
  wall.face([[.59,.66],[.62,.69],[.91,.42],[.88,.39]],.498,black)
  wall.signFace(poster+4,.23,.18,end-.18,1.92,.14)
  for(const x of printBollards) {
    wall.round(x,.71,0,.058,.127,.122,red)
    wall.round(x,.71,.058,.91,.064,.051,red)
    for(const h of [.54,.68,.82]) wall.round(x,.71,h,h+.058,.06,.059,ceiling)
  }
  for(const [i,x] of printBins.entries()) {
    const h=i?1.03:.81
    wall.fixture(x-.207,x+.207,.115,h-.08,.01,.52,i?steel:black)
    wall.fixture(x-.235,x+.235,h-.08,h,.002,.56,red)
    wall.fixture(x-.083,x+.083,h-.052,h-.014,.56,.584,black)
    for(const dx of [-.16,.16]) wall.round(x+dx,.25,-.02,.12,.052,.052,black)
  }
}
