import { Color } from 'three'
import { anamSign } from './anam-signs'
import type { Geography } from './geo'
import { Wall } from './gwanak-facades'
import {
  kbJongamAnnexHeight,kbJongamBase,kbJongamColumns,kbJongamDepth,kbJongamHeight,
  kbJongamNormal,kbJongamPoint,kbJongamPortals,kbJongamUpperEnd,kbJongamWidth,
} from './ku-kb-jongam-layout'
import { kuSidewalkPavers } from './ku-street-materials'
import type { GeometryBatch, Vertex } from './meshes'
import { tube } from './traffic-fixtures'

type Ground=[number,number]
type Paint=(outline:Ground[],lift:number,tint:Color,kind:number)=>void
const enamel=new Color('#bfccd4')
const enamelDark=new Color('#a1afb8')
const soffit=new Color('#a8ada9')
const airSlot=new Color('#424a4a')
const steel=new Color('#969e9e')
const sill=new Color('#727e82')
const glass=new Color('#60878e')
const lightGlass=new Color('#729f9d')
const smokeGlass=new Color('#48616a')
const dark=new Color('#363939')
const gate=new Color('#626a67')
const pebble=new Color('#808780')
const stepStone=new Color('#949891')
const path=new Color('#b2ae9f')
const yellow=new Color('#c2a045')
const greenRoof=new Color('#576c54')
const gold=new Color('#d0a04c')
const leaves=['#4d653e','#536b46','#637451','#687751','#425e3f'].map(tint=>new Color(tint))

function clad(wall:Wall,left:number,right:number,low:number,high:number) {
  wall.surface(left,right,low,high,enamel,0,21,8.52)
}

function ribbon(wall:Wall,l:number,r:number,y:number,height:number,tint:Color,seed=0) {
  wall.fixture(l-.036,r+.040,y-.043,y+height+.04,.012,.044,sill)
  for(let u=l,i=0;u<r;u+=1.215,i++) {
    const end=Math.min(u+1.215,r),variant=(i*31+seed)%13
    wall.surface(u+.013,end-.013,y,y+height,variant===5?smokeGlass:variant%4===0?lightGlass:tint,.077,22,3.13)
    if(variant===3 && height>.5) wall.surface(u+.032,end-.033,y+.035,y+height*.67,airSlot,.089,6)
    if(height>1.1 && variant%2===0) wall.surface(u+.024,end-.028,y+.239,y+.263,sill,.090,6)
  }
}

function grille(wall:Wall,l:number,r:number,low:number,high:number) {
  wall.surface(l,r,low,high,airSlot,.036,6)
  for(let y=low+.06;y<high;y+=.077) wall.surface(l,r,y,y+.014,sill,.050,6)
  for(let u=l+1.2;u<r;u+=1.2) wall.surface(u-.011,u+.011,low,high,steel,.053,6)
}

function pebbleBlocks(wall:Wall,left:number,right:number,low:number,high:number) {
  wall.surface(left,right,low,high,pebble,.021,21)
  for(let x=left+.196;x<right;x+=.196) wall.surface(x-.006,x+.007,low,high,sill,.030,6)
  for(let y=low+.182;y<high;y+=.182) wall.surface(left,right,y,y+.010,enamelDark,.031,6)
}

export function drawKbJongam(batch:GeometryBatch,glazing:GeometryBatch,geo:Geography,count:number,pave:Paint) {
  const terrain=(x:number,z:number)=>geo.meshHeight(x,z)
  const base=kbJongamBase(terrain)
  const w=kbJongamWidth,d=kbJongamDepth,h=kbJongamHeight,upper=kbJongamUpperEnd,annex=kbJongamAnnexHeight
  const [main,branch]=kbJongamPortals
  const at=(u:number,depth:number,y:number):Vertex=>{
    const [x,z]=kbJongamPoint(u,depth)
    return [x,base+y,z]
  }
  const front=new Wall(batch,at(0,0,0),at(w,0,0),kbJongamNormal,h)
  const box=(l:number,r:number,n:number,f:number,y:number,top:number,tint:Color,kind=6)=>
    front.fixture(l,r,y,top,-f,-n,tint,kind)
  const deck=(l:number,r:number,n:number,f:number,y:number,tint:Color,kind=6,under=false)=>
    front.deck(l,r,y,-f,-n,tint,kind,under?[0,-1,0]:undefined)
  const sign=(wall:Wall,key:Parameters<typeof anamSign>[0],width:number,height:number,u:number,y:number,out:number)=>
    wall.signFace(anamSign(key,count),width,height,u,y,out)
  const slab=(l:number,r:number,n:number,f:number,y:number,tint:Color,kind:number)=>
    pave([kbJongamPoint(l,n),kbJongamPoint(r,n),kbJongamPoint(r,f),kbJongamPoint(l,f)],y,tint,kind)
  const edge=(u:number,n:number,v:number,f:number)=>{
    const a=at(u,n,0),b=at(v,f,0),span=Math.hypot(b[0]-a[0],b[2]-a[2])
    return new Wall(batch,a,b,[(b[2]-a[2])/span,0,(a[0]-b[0])/span],h)
  }

  clad(front,0,upper,main.ceiling,h)
  clad(front,upper,w,branch.ceiling,annex)
  for(const [l,r,top] of [[0,main.left,main.ceiling],[main.right,upper,main.ceiling],
    [upper,branch.left,branch.ceiling],[branch.right,w,branch.ceiling]]) {
    clad(front,l,r,-.36,top)
    front.fixture(l,r,-.39,.55,-.008,.066,enamelDark,21)
  }
  ribbon(front,.34,upper,16.38,.694,glass,4)
  grille(front,.22,87.75,14.11,14.96)
  ribbon(front,87.76,upper,14.11,1.43,glass,9)
  ribbon(front,84.66,87.76,12.42,2.56,glass,7)
  ribbon(front,81.76,84.66,10.72,1.70,glass,10)
  ribbon(front,77.38,81.77,9.10,1.73,glass,9)
  for(const [l,r] of [[2.55,9.92],[13.07,19.80],[24.24,31.19],[35.46,42.11],[46.13,52.54],
    [56.28,62.74],[66.57,73.33],[77.22,81.98],[88.16,96.35]]) ribbon(front,l,r,10.75,.76,glass,Math.round(l))
  ribbon(front,.26,96.81,6.98,1.79,lightGlass,2)
  for(const [l,r] of [[.33,19.65],[21.05,48.05],[75.47,94.89],[97.14,111.98]]) ribbon(front,l,r,3.02,.63,lightGlass,Math.round(l))
  for(const [l,r] of [[.42,7.20],[10.03,35.26],[76.16,93.83],[98.48,110.63]]) {
    grille(front,l,r,.37,1.10)
  }
  ribbon(front,96.84,108.50,1.41,.64,lightGlass,3)

  const south=edge(0,d,0,0),north=edge(w,0,w,d)
  const rear=edge(w,d,0,d)
  clad(south,0,south.width,-.41,h)
  clad(north,0,north.width,-.39,annex)
  clad(rear,0,rear.width,-.39,annex)
  clad(rear,w-upper,w,annex,h)
  for(const [wall,r] of [[south,south.width],[rear,rear.width]] as const) {
    for(const y of [3.04,7.02,10.76,16.40]) {
      const l=wall===south ? 1.61 : (y>annex ? rear.width-upper : .31)
      ribbon(wall,l,r-.27,y,y===7.02?1.55:.67,glass,y>10?8:5)
    }
  }
  for(const y of [3.08,7.09]) ribbon(north,5.73,19.59,y,y>6?1.56:.61,glass,6)
  const upperNorth=edge(upper,0,upper,d)
  clad(upperNorth,0,upperNorth.width,annex,h)
  ribbon(upperNorth,.05,upperNorth.width-.25,16.38,.694,glass,4)
  ribbon(upperNorth,.05,upperNorth.width-.25,14.38,1.16,glass,2)
  sign(upperNorth,'kbJongamCenter',6.20,.55,5.18,19.73,.042)

  deck(0,w,0,d,annex-.10,greenRoof,20)
  deck(0,upper,0,d,h-.19,greenRoof,20)
  for(const [l,r,roof] of [[0,upper,h],[upper,w,annex]]) {
    box(l,r,0,.25,roof-.38,roof+.037,enamelDark,21)
    box(l,r,d-.25,d,roof-.38,roof+.037,enamelDark,21)
  }
  for(const [l,r,n,f,y] of [[4.22,8.20,12.2,16.3,1.67],[9.23,13.04,12.2,16.3,1.67],
    [19.11,32.82,14.1,16.9,1.13],[88.70,97.92,13.4,20.7,1.39]]) {
    box(l,r,n,f,h-.17,h+y,enamelDark,21)
    box(l-.075,r+.08,n-.071,f+.078,h+y-.085,h+y+.109,soffit,21)
  }
  const pipe=(l:number,n:number,y:number,r:number,f:number,top:number,radius:number,tint:Color,tip=radius)=>
    tube(batch,at(l,n,y),at(r,f,top),radius,tint,tip,8)
  for(let u=36.41;u<=95.8;u+=3.13) {
    pipe(u,.42,h-.12,u,.42,h+2.02,.025,steel)
    if(u+3.13<=95.8) pipe(u,.42,h+1.995,u+3.13,.42,h+1.995,.025,steel)
  }

  for(const p of kbJongamPortals) {
    const {left:l,right:r,depth,ceiling,foot,landing,floor,steps}=p
    const run=(landing-foot)/steps
    for(let i=0;i<steps;i++) {
      const n=foot+run*i,top=floor*(i+1)/steps
      box(l,r,n,i===steps-1?depth:n+run,-.27,top,stepStone,21)
      front.surface(l,r,top-.041,top-.022,enamelDark,-n+.009,6)
    }
    for(const [u,v] of [[l,l+.096],[r-.096,r]]) box(u,v,0,depth,floor,ceiling,soffit,21)
    deck(l,r,0,depth,ceiling,soffit,21,true)
    const back=new Wall(batch,at(l,depth,0),at(r,depth,0),kbJongamNormal,ceiling)
    if(p===main) {
      for(const [a,b] of [[0,5.07],[5.44,back.width]]) pebbleBlocks(back,a,b,floor,4.24)
      back.fixture(5.07,5.44,floor,4.23,0,.049,gate)
      back.fixture(0,back.width,4.24,5.23,.016,.186,enamel)
      sign(back,'kbJongamCenter',6.20,.55,9.34,4.76,.195)
      ribbon(back,.11,back.width-.15,5.27,1.61,lightGlass,7)
      sign(front,'kbJongamNumber',.28,.20,l-.51,3.06,.037)
    } else {
      const innerL=2.77,innerR=8.42
      pebbleBlocks(back,0,innerL,floor,ceiling)
      pebbleBlocks(back,innerR,back.width,floor,ceiling)
      back.fixture(innerL,innerR,floor,ceiling,-.31,-.15,dark)
      back.translucentPane(glazing,innerL,innerR,floor+.103,ceiling-.13,smokeGlass,.042,.43)
      for(let u=innerL;u<=innerR+.04;u+=1.41) back.fixture(u-.031,u+.033,floor,ceiling,.04,.079,steel)
      back.fixture(innerL,innerR,4.03,4.09,.032,.079,steel)
      back.fixture(5.37,5.459,2.09,2.73,.080,.174,steel)
      back.fixture(5.69,5.779,2.09,2.73,.080,.174,steel)
      front.fixture(l+.23,r-.24,4.94,5.73,.083,.151,dark)
      front.surface(l+.23,r-.24,5.682,5.738,gold,.162,6)
      sign(front,'kbJongamLogo',4.16,.55,(l+r)*.5+.37,5.32,.166)
      sign(front,'kbJongamBranch',1.52,.21,l+1.18,5.28,.167)
      const icon=(l+r)*.5+2.51
      front.face([[icon-.25,5.23],[icon-.09,5.42],[icon-.01,5.39],[icon-.20,5.18]],.169,gold)
      front.face([[icon-.02,5.23],[icon+.24,5.48],[icon+.289,5.42],[icon+.07,5.24]],.170,gold)
      front.face([[icon-.08,5.29],[icon+.22,5.20],[icon+.17,5.16],[icon-.22,5.25]],.171,gold)
      front.fixture(r+.16,r+.98,3.34,3.89,.029,.105,dark)
      sign(front,'kbJongam365',.81,.41,r+.57,3.64,.116)
    }
  }
  for(const {u,d,radius} of kbJongamColumns) {
    pipe(u,d,main.floor,u,d,main.ceiling,radius,steel,radius*.91)
    pipe(u,d,main.floor+.027,u,d,main.floor+.107,radius+.017,soffit)
  }
  sign(front,'kbJongamBanner',13.11,1.15,14.47,2.30,.109)
  front.surface(20.2,21.04,1.73,2.87,new Color('#aa4448'),.118,6)
  const blade=front.segment([.26,-.024],[.26,.91])
  blade.fixture(.02,.91,10.65,15.44,-.052,.049,dark)
  blade.signFace(anamSign('kbJongamLogo',count),3.23,.48,.45,13.02,.056,true)
  blade.signFace(anamSign('kbJongamLogo',count),3.23,.48,.45,13.02,-.056,true,true)

  slab(-.73,w+.38,-7.20,-.04,.081,path,kuSidewalkPavers)
  slab(-.73,w+.38,-7.31,-7.20,.112,stepStone,21)
  slab(0,w,-5.97,-5.73,.106,yellow,9)
  for(const [l,r] of [[.61,54.76],[75.89,110.30]]) {
    slab(l,r,-1.63,-.86,.131,greenRoof,21)
    const hedgeBase=terrain(...kbJongamPoint((l+r)*.5,-1.18))-base
    for(let u=l+.43,i=0;u<r-.29;u+=1.03,i++) {
      front.round(u,1.18,hedgeBase+.11,hedgeBase+.48+(i%4)*.044,.58,.41,leaves[i%leaves.length])
      front.round(u-.21,1.13,hedgeBase+.34,hedgeBase+.66+(i%5)*.035,.43,.32,leaves[(i+2)%leaves.length])
    }
  }
  for(const [l,r] of [[2.06,53.92],[77.14,110.01]]) {
    slab(l,r,-7.02,-6.31,.143,greenRoof,21)
    for(let u=l+.36,i=0;u<r-.35;u+=.81,i++) {
      const foot=terrain(...kbJongamPoint(u,-6.65))-base
      front.round(u,6.65,foot+.12,foot+.49+(i%6)*.032,.47,.36,leaves[i%leaves.length])
    }
  }
}
