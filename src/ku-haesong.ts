import { Color } from 'three'
import type { Geography } from './geo'
import type { GeometryBatch, Normal, Vertex } from './meshes'
import { Wall } from './gwanak-facades'
import { tube } from './traffic-fixtures'
import { kuForecourtAggregate, kuSidewalkPavers } from './ku-street-materials'
import { haesong as plan, haesongDatum, haesongEntryOffset, haesongLobbyFixtures, haesongPlanters, haesongPoint, haesongStairOffset } from './ku-haesong-layout'

const zinc = new Color('#59616b')
const seam = new Color('#4b515a')
const granite = new Color('#989994')
const cap = new Color('#b6b6ac')
const floor = new Color('#b5b4a9')
const rail = new Color('#929c9e')
const frame = new Color('#394348')
const glass = new Color('#64807f')
const warm = new Color('#9e8f70')
const timber = new Color('#ae9070')
const greenery = new Color('#4f6644')
const ceiling = new Color('#d1cbc0')
const brickPaving = new Color('#907e77')
const noseColor = new Color('#d0ccbc')
const up:Normal = [0,1,0]
const down:Normal = [0,-1,0]

export function drawHaesong(batch:GeometryBatch,glazing:GeometryBatch|undefined,geo:Geography,sign:number) {
  const ground=(x:number,z:number)=>geo.meshHeight(x,z)
  const base=haesongDatum(ground)
  const {width:w,depth,soffit:s,eaves:h}=plan
  const at=(u:number,d:number,y:number):Vertex=>{
    const [x,z]=haesongPoint(u,d)
    return [x,base+y,z]
  }
  const normals = {
    front:haesongPoint(0,-1), back:haesongPoint(0,1), left:haesongPoint(-1,0), right:haesongPoint(1,0),
  }
  const [ox,oz]=haesongPoint(0,0)
  const panel=(a:number,b:number,c:number,d:number,side:keyof typeof normals,target=batch) => {
    const normal:Normal=[normals[side][0]-ox,0,normals[side][1]-oz]
    return new Wall(target,at(a,b,0),at(c,d,0),normal,h)
  }
  const deck=(l:number,r:number,a:number,b:number,y:number,ink:Color,kind:number,normal=up)=>
    batch.quad(at(l,a,y),at(r,a,y),at(r,b,y),at(l,b,y),ink,normal,kind,0,r-l,b-a)
  const block=(l:number,r:number,a:number,b:number,low:number,high:number,ink:Color,kind=6)=>
    panel(0,0,1,0,'front').fixture(l,r,low,high,-b,-a,ink,kind,1)

  function cladding(wall:Wall,l:number,r:number,low:number,high:number) {
    wall.surface(l,r,low,high,zinc,0,6)
    for (let y=Math.ceil(low/.48)*.48;y<high-.02;y+=.48) wall.surface(l,r,y-.008,y+.008,seam,.008,6)
    for (let u=l+1.47;u<r-.01;u+=1.47) wall.surface(u-.008,u+.008,low,high,seam,.008,6)
  }
  function curtain(wall:Wall,l:number,r:number,low:number,head:number,glassDepth:number,rows:number,posts:number,shade=glass) {
    wall.surface(l,r,low,head,shade,glassDepth,22,.48)
    for(let i=0;i<=posts;i++){
      const x=l+(r-l)*i/posts
      wall.fixture(x-.025,x+.025,low,head,glassDepth-.025,glassDepth+.05,frame)
    }
    for(let i=0;i<=rows;i++){
      const y=low+(head-low)*i/rows
      wall.fixture(l,r,y-.028,y+.028,glassDepth-.018,glassDepth+.045,frame)
    }
  }
  const front=panel(0,0,w,0,'front')
  const back=panel(0,depth,w,depth,'back')
  const left=panel(0,0,0,depth,'left')
  const right=panel(w,0,w,depth,'right')

  cladding(front,0,w,s,s+.71)
  cladding(front,0,w,h-.76,h)
  cladding(front,0,1.36,s+.71,h-.76)
  cladding(front,w-1.74,w,s+.71,h-.76)
  curtain(front,1.36,w-1.74,s+.71,h-.76,-.33,5,22)
  front.fixture(1.36,w-1.74,7.04,7.23,-.52,-.28,zinc)
  cladding(back,0,w,s,h)
  curtain(back,10.4,22.88,5.23,9.17,.018,3,10)
  cladding(left,0,depth,s,h)
  for(const y of [5.08,7.93]) curtain(left,5.87,depth-2.05,y,y+.60,.023,1,12)
  const ribbonL=3.01,ribbonR=10.25,cornerL=11.48,cornerR=depth-2.15
  cladding(right,0,depth,s,4.8)
  cladding(right,0,depth,9.28,h)
  cladding(right,0,ribbonL,4.8,9.28)
  cladding(right,ribbonR,cornerL,4.8,9.28)
  cladding(right,cornerR,depth,4.8,9.28)
  curtain(right,cornerL,cornerR,4.8,9.28,-.24,4,6)
  right.fixture(cornerL,cornerR,7.01,7.21,-.36,-.19,zinc)
  for(const y of [5.5,8.08]) {
    cladding(right,ribbonL,ribbonR,y-.58,y)
    curtain(right,ribbonL,ribbonR,y,y+.57,-.19,1,7)
    curtain(right,ribbonL,ribbonR,y+.82,y+1.03,-.17,1,7)
    cladding(right,ribbonL,ribbonR,y+.57,y+.82)
  }
  cladding(right,ribbonL,ribbonR,4.8,4.92)
  cladding(right,ribbonL,ribbonR,6.53,7.5)
  cladding(right,ribbonL,ribbonR,9.11,9.28)
  deck(0,w,0,depth,h,zinc,6)
  deck(0,w,0,plan.cantilever,s,zinc,6,down)
  for (let u=.5;u<w;u+=1.45) deck(u,u+.018,0,plan.cantilever,s-.005,seam,6,down)
  block(9.42,16.75,7.78,14.84,h,h+.41,frame)
  deck(9.53,16.65,7.87,14.76,h+.419,glass,22)

  const b1=-plan.courtDrop
  const lower=panel(plan.lowerLeft,plan.cantilever,plan.lowerRight,plan.cantilever,'front')
  lower.fixture(0,lower.width,-4.1,b1+.18,-.32,.025,granite,21)
  curtain(lower,.11,lower.width-.11,b1+.21,-.18,-.014,2,21)
  lower.fixture(0,lower.width,-.20,.17,-.28,.071,cap,21)
  curtain(lower,.11,lower.width-.11,.18,s-.18,-.014,2,21)
  const lowerRight=panel(plan.lowerRight,plan.cantilever,plan.lowerRight,plan.lowerBack,'right')
  const lowerGlass=panel(plan.lowerRight,plan.cantilever,plan.lowerRight,plan.lowerBack,'right',glazing ?? batch)
  const door=plan.door-plan.cantilever
  for (const d of [door-plan.doorHalf,door+plan.doorHalf]) {
    lowerRight.fixture(d-.038,d+.038,0,2.59,-.08,.09,frame)
    lowerRight.fixture(d-.056,d+.056,2.56,2.64,-.08,.085,frame)
  }
  lowerRight.fixture(0,lowerRight.width,2.48,2.55,-.06,.079,frame)
  // The lobby panes use the project's transparent glass batch.
  const glassWall=(l:number,r:number,y:number,high:number)=>{
    lowerGlass.surface(l,r,y,high,glass,.048,22,.32)
  }
  glassWall(.055,door-plan.doorHalf-.018,.18,2.48)
  glassWall(door+plan.doorHalf+.018,lowerRight.width-.04,.18,2.48)
  glassWall(.055,lowerRight.width-.04,2.54,2.86)
  for(let d=1.08;d<lowerRight.width;d+=1.08) {
    if(Math.abs(d-door)>plan.doorHalf) lowerRight.fixture(d-.018,d+.018,.12,2.9,-.02,.081,frame)
  }
  lowerRight.fixture(0,lowerRight.width,2.9,s,-.34,.1,zinc)
  lowerRight.signFace(sign,3.37,.32,door,3.15,.104)
  lowerRight.surface(0,lowerRight.width,-4.2,-.045,granite,0,21,1)
  const lowerBack=panel(plan.lowerLeft,plan.lowerBack,plan.lowerRight,plan.lowerBack,'back')
  lowerBack.surface(0,lowerBack.width,-4.2,s,granite,0,21,8)
  const lowerLeft=panel(plan.lowerLeft,plan.cantilever,plan.lowerLeft,plan.lowerBack,'left')
  lowerLeft.surface(0,lowerLeft.width,-4.2,s,granite,0,21,8)

  // Reception and the public side of the access gates.
  deck(plan.lobbyBack,plan.lowerRight,plan.lobbyNear,plan.lobbyFar,.005,floor,kuSidewalkPavers)
  deck(plan.lobbyBack,plan.lowerRight,plan.lobbyNear,plan.lobbyFar,s-.045,ceiling,6,down)
  deck(plan.lobbyBack,plan.lowerRight,plan.lobbyNear,plan.lobbyFar,-.07,floor,6,down)
  for(const d of [11.5,13.88,16.26]) deck(plan.lobbyBack,plan.lowerRight,d,d+.22,.012,frame,8)
  block(plan.lobbyBack-.13,plan.lobbyBack,plan.lobbyNear,plan.lobbyFar,0,s,timber)
  block(plan.lobbyBack,plan.lowerRight,plan.lobbyNear-.14,plan.lobbyNear,0,s,timber)
  block(plan.lobbyBack,plan.lowerRight,plan.lobbyFar,plan.lobbyFar+.15,0,s,timber)
  const [reception,...gates]=haesongLobbyFixtures
  const [deskLeft,deskRight,deskNear,deskFar]=reception
  block(...reception,0,.99,timber)
  block(deskLeft-.01,deskRight+.01,deskNear-.01,deskFar+.02,.99,1.05,cap)
  const insideBack = panel(plan.lobbyBack+.003,plan.lobbyFar,plan.lobbyBack+.003,plan.lobbyNear,'right')
  for(let u=.04;u<insideBack.width;u+=1.15) insideBack.surface(u-.007,u+.007,0,s,warm,.018,6)
  for (const [l,r,a,b] of gates) {
    block(l,r,a,b,0,1.03,rail)
    block(l+.07,r-.07,a+.05,b-.05,.96,1.06,frame)
    tube(batch,at(l+.12,a+.04,.87),at(l+.31,a-.32,.82),.018,rail,.018,8)
  }
  for(const d of [11.42,14.69,16.92]) {
    deck(plan.lobbyBack+.48,plan.lowerRight-.38,d,d+.17,s-.065,warm,6,down)
    for (let u=plan.lobbyBack+.7; u<plan.lowerRight-.5;u+=1.67) {
      block(u-.16,u+.16,d+.51,d+.73,s-.066,s-.044,ceiling)
    }
  }

  // The sunken approach is cut into terrain, so the glazed B1 stays visible.
  deck(0,plan.courtRight,plan.courtNear,plan.stairNear,b1,granite,kuSidewalkPavers)
  deck(0,plan.stairsLeft,plan.stairNear,plan.cantilever,b1,granite,kuSidewalkPavers)
  const retaining=(a:readonly [number,number],b:readonly [number,number])=>{
    const atGround=(p:readonly [number,number]):Vertex=>at(p[0],p[1],ground(...haesongPoint(...p))-base+.10)
    const A=at(a[0],a[1],b1-.15),B=at(b[0],b[1],b1-.15)
    const dx=B[0]-A[0],dz=B[2]-A[2],len=Math.hypot(dx,dz)
    const n:Normal=[dz/len,0,-dx/len]
    batch.quad(A,B,atGround(b),atGround(a),cap,n,21,1,len,plan.courtDrop)
    for(const f of [0,.33,.66,1]) {
      const u=a[0]+(b[0]-a[0])*f,d=a[1]+(b[1]-a[1])*f
      const y=ground(...haesongPoint(u,d))-base+.10
      tube(batch,at(u,d,y),at(u,d,y+.92),.022,rail,.022,8)
    }
    for(const y of [.28,.87]) {
      const A=atGround(a), B=atGround(b)
      tube(batch,[A[0],A[1]+y,A[2]],[B[0],B[1]+y,B[2]],.022,rail,.022,8)
    }
  }
  retaining([plan.courtRight,plan.courtFar],[plan.courtRight,plan.courtNear])
  retaining([plan.courtRight,plan.courtNear],[0,plan.courtNear])
  retaining([0,plan.courtNear],[0,plan.cantilever])
  for(const [l,r,a,b] of haesongPlanters) {
    block(l,r,a,b,b1,b1+.13,granite,21)
    block(l+.10,r-.10,a+.10,b-.10,b1+.11,b1+.145,greenery,kuForecourtAggregate)
  }
  const tread=(plan.stairFar-plan.stairNear)/plan.steps
  for(let i=0;i<plan.steps;i++) {
    const a=plan.stairNear+i*tread,b=a+tread
    const y=haesongStairOffset((a+b)*.5)
    block(plan.stairsLeft,plan.stairsRight,a,b,b1-.12,y,cap,21)
    front.surface(plan.stairsLeft,plan.stairsRight,y-.034,y,noseColor,-a+.004,6)
  }
  for(const u of [plan.stairsLeft,plan.stairsRight]){
    for(const rise of [.29,.91]) tube(batch,at(u,plan.stairNear,b1+rise),at(u,plan.stairFar,rise),.022,rail,.022,8)
    for(let i=0;i<=6;i++) {
      const d=plan.stairNear+(plan.stairFar-plan.stairNear)*i/6
      const y=b1*(1-i/6)
      tube(batch,at(u,d,y),at(u,d,y+.93),.024,rail,.024,8)
    }
  }
  const walk=(u:number,d:number,lift=0)=>at(u,d,haesongEntryOffset(u,d,ground)+lift)
  const paving=(l:number,r:number,a:number,b:number,lift:number,ink:Color) =>
    batch.quad(walk(l,a,lift),walk(r,a,lift),walk(r,b,lift),walk(l,b,lift),ink,up,kuSidewalkPavers,0,r-l,b-a)
  paving(plan.lowerRight,35.05,plan.entryDeckNear,plan.entryDeckFar,.045,floor)
  paving(35.05,plan.entryDeckRight,plan.entryDeckNear,plan.entryDeckFar,.045,floor)
  for (const [a,b] of [[10.12,12.05],[16.52,18.37],[19.03,20.38]]) {
    paving(33.15,34.86,a,b,.054,brickPaving)
  }
}
