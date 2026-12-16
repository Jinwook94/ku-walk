import { Color } from 'three'
import { Wall } from './gwanak-facades'
import type { Geography } from './geo'
import type { GeometryBatch, Normal, Vertex } from './meshes'
import { Site } from './sadang-landmarks'
import { artHighSchoolWestPole, engineeringScope, engineeringStopPoint } from './engineering-stop-layout'
import { naksLabels } from './neighborhood-labels'

type Point=[number,number]
type Pave=(polygon:Point[],lift:number,pigment:Color,kind:number)=>void

const granite=new Color('#987166')
const graniteDark=new Color('#74574e')
const paleStone=new Color('#a89b90')
const jade=new Color('#629293')
const frosted=new Color('#7c9693')
const dark=new Color('#273130')
const metal=new Color('#464e4c')
const gray=new Color('#a5a49a')
const paver=new Color('#9c9a90')
const asphalt=new Color('#696962')
const leaf=new Color('#52623e')
const bedding=new Color('#615944')
const yellow=new Color('#bd9a46')

export function engineeringFacade(wall:Wall,offset:number){
  const {width:w,height:h,normal}=wall
  const front=normal[2]>.80&&w>21
  wall.surface(0,w,0,h,granite,.009,23,3.7)
  if(w<.55)return
  wall.fixture(0,w,h-.172,h-.06,.01,.17,graniteDark,20)
  const bands=[[5.65,7.53],[9.05,10.82],[12.51,14.18],[15.95,17.62],[19.37,20.88]] as const
  const rows=front?19:Math.max(1,Math.round(w/1.55))
  for(const [low,high] of bands){
    wall.panel(0,w,low-.048,high+.047,dark,.056)
    wall.glass(.008,w-.008,low,high,jade,2,.067,1.13)
    for(let n=1;n<rows;n++){
      const x=n*w/rows
      wall.panel(x-.027,x+.027,low,high,dark,.088)
    }
    if(front){
      wall.panel(.010,w-.012,low+.450,low+.488,metal,.098)
      for(const col of [3,rows-5]){
        const a=(col+.05)*w/rows,b=(col+.96)*w/rows
        if(low===12.51)wall.fixture(a,b,low+.020,low+.19,.074,.265,dark,20)
      }
    }
  }
  if(front){
    wall.fixture(.001,w,4.09,4.24,.020,.230,graniteDark,20)
    const panels=6
    for(let bay=0;bay<panels;bay++){
      const a=w*(.015+bay*.161)+.043,b=a+w*.141
      wall.panel(a,b,.49,4.08,dark,.041)
      wall.glass(a+.045,b-.044,.55,4.01,frosted,2,.059,.72)
      for(const x of [a+(b-a)*.343,a+(b-a)*.667])wall.panel(x-.027,x+.026,.52,4.06,metal,.073)
      wall.panel(a+(b-a)*.34,a+(b-a)*.65,.613,.922,dark,.077)
      wall.glass(a+(b-a)*.36,a+(b-a)*.63,.668,.877,frosted,2,.085,.64)
    }
    wall.fixture(w*.32,w*.672,4.38,5.42,.018,.182,graniteDark,20)
    wall.naksSign('engineeringKenca',offset,w*.496,4.92,.198)
    wall.naksSign('engineeringHallName',offset,w*.496,22.27,.079)
    for(const x of [.12,.682]){
      wall.fixture(w*x,w*(x+.195),22.71,22.90,.010,.106,paleStone,20)
      for(let l=1;l<18;l++){
        const start=w*(x+.011*l)
        wall.panel(start-.010,start+.010,22.735,22.879,dark,.119)
      }
    }
  }
}

const aluminum = new Color('#a9afab')
const blueGreen = new Color('#4a7a77')
const stone = new Color('#b4aa9f')
const doorGlass = new Color('#3b5350')
const burgundy = new Color('#822f40')
const violet = new Color('#79566d')
const orange = new Color('#ad4b2b')
const cafeWood = new Color('#615148')

function awning(wall:Wall,left:number,right:number,base:number,reach:number,tint:Color){
  wall.ramp(left,right,.023,reach,base+.38,base,tint)
  wall.ramp(left,right,.023,reach,base+.371,base-.009,tint,-1)
  wall.fixture(left,right,base-.095,base+.016,reach-.029,reach+.019,tint,20)
}

export function gyeongsinFacade(wall:Wall,offset:number){
  const {width:w,height:h,normal}=wall
  const front=normal[2]>.8&&w<12
  wall.surface(0,w,0,h,front?aluminum:dark,0,21,2.1)
  const left=w*(front?.05:.15), right=w*(front?.95:.83)
  for(let row=0;row<4;row++){
    const sill=4.02+row*(h-4.02)/4
    const lintel=sill+(row===0?1.25:1.05)
    wall.panel(left,right,sill-.047,lintel+.047,dark,.021)
    wall.glass(left+.04,right-.04,sill,lintel,blueGreen,1,.043,1.08)
    if(front) wall.panel(right-w*.17,right-.078,sill+.22,sill+.248,aluminum,.069)
  }
  if(!front)return
  const iceEnd=w*.395,cafeEnd=w*.711, rightDoor=w*.958
  wall.shopfront(w*.05,iceEnd,.28,2.79,w*.178,1.06,dark,doorGlass,.065)
  wall.shopfront(iceEnd+.13,cafeEnd,.26,2.68,w*.612,.91,dark,doorGlass,.067)
  wall.panel(iceEnd+.22,cafeEnd-.04,.40,.91,orange,.112)
  wall.shopfront(cafeEnd+.10,rightDoor,.25,2.80,w*.84,1.43,blueGreen,doorGlass,.064)
  wall.fixture(iceEnd-.09,iceEnd+.087,.12,3.26,0,.145,stone,21)
  wall.fixture(cafeEnd-.02,rightDoor+.01,2.79,3.40,.013,.38,blueGreen,20)
  wall.naksSign('gyeongsinIce',offset,w*.218,3.59,.139)
  wall.naksSign('gyeongsinCafe',offset,w*.560,3.12,.12)
  wall.naksSign('gyeongsinLobby',offset,w*.835,3.13,.399)
  wall.naksSign('gyeongsinHouse',offset,w*.835,4.30,.16)
  awning(wall,w*.025,iceEnd,2.76,.79,burgundy)
}

function alumniCurtain(wall:Wall,left:number,right:number,low:number,high:number){
  wall.panel(left-.092,right+.092,low-.096,high+.096,dark,.032)
  wall.glass(left,right,low,high,blueGreen,10,.055,.78)
}

export function alumniFacade(wall:Wall,offset:number){
  const {width:w,height:h,normal}=wall
  const front=normal[2]>.8&&w>16
  if(!front){
    wall.surface(0,w,0,h,stone,0,23,3.25)
    if(w>7)for(let row=0;row<4;row++){
      const y=4.4+row*3.70
      wall.glass(w*.17,w*.85,y,y+1.37,doorGlass,2,.041,.66)
    }
    return
  }
  const windowLeft=w*.124,windowRight=w*.941
  const passageLeft=w*.645,passageRight=w*.823
  const lobbyLeft=w*.833,lobbyRight=w*.972
  wall.surface(0,w,4.33,h,stone,0,23,3.25)
  alumniCurtain(wall,windowLeft,windowRight,4.69,h-1.57)
  wall.naksSign('alumniHall',offset,w*.563,h-.76,.085)
  wall.surface(0,windowLeft,.15,4.33,stone,0,23,3.25)
  wall.surface(w*.392,w*.414,.15,4.33,stone,0,23,3.25)
  wall.surface(w*.622,passageLeft,.15,4.33,stone,0,23,3.25)
  wall.surface(passageRight,lobbyLeft,.15,4.33,stone,0,23,3.25)
  wall.surface(lobbyRight,w,.15,4.33,stone,0,23,3.25)
  wall.surface(windowLeft,passageLeft,3.66,4.34,stone,0,23,3.25)
  wall.entrance(passageLeft,passageRight,.11,3.97,4.2,dark,paver)
  wall.surface(passageLeft,passageRight,3.97,4.34,stone,0,23,3.25)
  wall.entrance(lobbyLeft,lobbyRight,.27,3.65,.86,cafeWood,stone)
  wall.shopfront(lobbyLeft+.23,lobbyRight-.23,.27,2.73,(lobbyLeft+lobbyRight)*.5,1.33,metal,doorGlass,-.74)
  const center=(lobbyLeft+lobbyRight)*.5
  const radius=(lobbyRight-lobbyLeft)*.5
  for(let i=0;i<12;i++){
    const a=Math.PI*i/12,b=Math.PI*(i+1)/12
    const profile=(t:number):[number,number]=>[center-radius*Math.cos(t),2.43+1.20*Math.sin(t)]
    const p=profile(a),q=profile(b)
    wall.face([p,q,[q[0],4.33],[p[0],4.33]],.015,stone,23,3.25)
  }
  wall.entrance(windowLeft,w*.392,.28,3.13,.47,cafeWood,stone)
  wall.shopfront(windowLeft+.10,w*.387,.28,2.91,w*.304,1.24,cafeWood,doorGlass,-.31)
  wall.entrance(w*.414,w*.622,.33,3.14,.36,cafeWood,stone)
  wall.shopfront(w*.420,w*.618,.33,2.86,w*.570,1.18,cafeWood,doorGlass,-.22)
  wall.surface(windowLeft,w*.622,3.12,3.68,stone,0,23,3.25)
  wall.naksSign('alumniSeafood',offset,w*.263,3.40,.109)
  wall.naksSign('alumniLazarus',offset,w*.518,3.41,.132)
  awning(wall,w*.414,w*.621,2.94,1.04,violet)
}

const kerb=[
  [803.67,125.92],[810.6,123.91],[818.0,121.61],[825.7,119.31],
  [834.0,116.78],[843.4,113.86],[850.8,111.68],[857.2,109.74],[866.0,107.11],
] as const
const axis=engineeringScope.axis

function engineeringPavement(batch:GeometryBatch,geo:Geography,pave:Pave){
  for(let n=1;n<kerb.length;n++){
    const [ax,az]=kerb[n-1],[bx,bz]=kerb[n]
    const xz=(t:number,inset:number):Point=>[ax+(bx-ax)*t+axis[1]*inset,az+(bz-az)*t-axis[0]*inset]
    const ribbon=(a:number,b:number,lift:number,color:Color,kind:number)=>pave([xz(0,a),xz(1,a),xz(1,b),xz(0,b)],lift,color,kind)
    ribbon(-.105,.16,.248,gray,20)
    ribbon(.13,4.16,.224,paver,36)
    ribbon(3.05,3.34,.251,yellow,9)
    if(n>1 && n<=5)ribbon(4.15,n===4||n===5?11.95:9.85,.186,asphalt,4)
    if(n>=6)ribbon(4.15,n===8?12.35:10.45,.191,paver,36)
    const at=(t:number,h:number):Vertex=>{
      const [x,z]=xz(t,0)
      return [x,geo.meshHeight(x,z)+h,z]
    }
    batch.quad(at(1,.15),at(0,.15),at(0,.247),at(1,.247),gray,[-axis[1],0,axis[0]],20)
    if(n!==2&&n!==5&&n!==8)continue
    const length=Math.hypot(bx-ax,bz-az)
    pave([xz(.10,.55),xz(.87,.55),xz(.87,1.51),xz(.10,1.51)],.255,bedding,20)
    const [x,z]=xz(.10,.72)
    const bed=new Site(batch,x,z,geo.meshHeight(x,z)+.227,...axis)
    const span=length*.77
    for(const y of [.24,.53])bed.box(0,span,-.035,.026,y,y+.046,metal,20)
    for(let u=0;u<=span;u+=span/3)bed.column(u,0,-.035,.607,.034,metal)
    const shrubs=new Wall(batch,bed.point(0,-.37,0),bed.point(span,-.37,0),[-axis[1],0,axis[0]],1)
    for(let u=.25;u<span;u+=.56){
      shrubs.leaves(u,.04,0,.31,.29)
      shrubs.round(u,.069,.03,.39,.27,.25,leaf,leaf,29)
    }
  }
  // The office is set behind a narrow parallel parking apron.
  const apron=new Site(batch,811.2,112.69,0,...axis)
  for(let i=0;i<5;i++){
    const u=2.18+i*4.65
    const stripe=[apron.ground(u,.64),apron.ground(u+.081,.64),apron.ground(u+.081,3.20),apron.ground(u,3.20)]
    pave(stripe,.204,yellow,5)
  }
}

export function engineeringStreet(batch:GeometryBatch,glazing:GeometryBatch,geo:Geography,offset:number,pave:Pave){
  engineeringPavement(batch,geo,pave)
  const {length:w,depth}=engineeringScope
  const base=geo.meshHeight(...engineeringStopPoint(w*.5,depth*.5))+.236
  const at=(u:number,d:number):Vertex=>{
    const [x,z]=engineeringStopPoint(u,d)
    return [x,base,z]
  }
  const shelter=new Wall(batch,at(0,0),at(w,0),[-axis[1],0,axis[0]],2.52)
  const rear=-depth
  for(const u of [.085,w-.085])for(const d of [-.09,rear+.073]){
    shelter.fixture(u-.048,u+.048,-.127,2.46,d-.046,d+.046,dark)
  }
  shelter.fixture(-.11,w+.112,2.408,2.52,rear-.13,.23,metal,20)
  shelter.fixture(-.115,w+.116,2.370,2.425,.138,.244,dark,20)
  shelter.translucentPane(glazing,.108,w-.098,.29,2.35,jade,rear+.082,.44)
  for(const x of [.083,w-.087]){
    const side=shelter.segment([x,rear+.07],[x,-.069])
    side.translucentPane(glazing,.024,side.width-.026,.30,2.301,jade,.026,.38)
    side.panel(.029,side.width-.036,.255,.309,dark,.035)
  }
  shelter.fixture(.211,1.06,.272,2.27,rear+.016,rear+.131,dark,20)
  const ad=shelter.segment([.097,-.154],[.097,rear+.123])
  ad.panel(.047,ad.width-.041,.325,2.166,new Color('#315175'),.041)
  ad.naksSign('engineeringStopAd',offset,ad.width*.51,1.16,.056)
  shelter.fixture(1.13,4.84,.48,2.25,rear+.03,rear+.117,dark,20)
  shelter.naksSign('engineeringStopTitle',offset,2.99,2.077,rear+.135)
  shelter.naksSign('engineeringStopRoutes',offset,2.98,1.281,rear+.139)
  shelter.fixture(1.24,4.65,.433,.516,rear+.20,rear+.57,metal)
  for(const x of [1.42,4.49])shelter.fixture(x-.038,x+.039,.015,.433,rear+.24,rear+.52,dark)
  pave([engineeringStopPoint(.1,-.13),engineeringStopPoint(w-.1,-.13),
    engineeringStopPoint(w-.1,-.44),engineeringStopPoint(.1,-.44)],.260,yellow,9)
}

export function artHighSchoolWestStreet(batch:GeometryBatch,geo:Geography,offset:number,pave:Pave){
  const [x,z]=artHighSchoolWestPole
  const point=new Site(batch,x,z,geo.meshHeight(x,z)+.197,.897,.442)
  pave([point.ground(-3.75,-2.21),point.ground(7.22,-2.21),point.ground(7.33,1.07),point.ground(-3.79,1.08)],
    .211,paver,36)
  point.box(-.197,.197,-.135,.129,0,.08,gray,20)
  point.column(0,0,.07,2.31,.051,metal)
  const key='artHighSchoolWestStop'
  const {width,height}=naksLabels[key]
  point.box(-width*.5,width*.5,-.078,.058,1.20,1.20+height+.021,metal,20)
  const board=new Wall(batch,point.point(-width*.5,.066,0),point.point(width*.5,.066,0),point.normal(0,1),2.4)
  board.naksSign(key,offset,width*.5,1.20+height*.5,.015)
}
