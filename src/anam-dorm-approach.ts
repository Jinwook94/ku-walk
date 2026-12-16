import { Color } from 'three'
import { anamSign } from './anam-signs'
import { dormCornerHouse, dormGatePosts, dormGateWalls, dormGuardhouse, dormPilotis,
  dormStepLevels, dormStepPoint, dormSteps, type DormPoint } from './anam-dorm-approach-layout'
import { Wall } from './gwanak-facades'
import type { Geography } from './geo'
import type { GeometryBatch, Normal, Vertex } from './meshes'

type Surface = (outline:DormPoint[],lift:number,tint:Color,kind:number)=>void
type Box = (x:number,y:number,z:number,w:number,h:number,d:number,tint:Color,kind?:number)=>void
const tile = new Color('#a4aaac')
const brickPatch = new Color('#a05a52')
const granite = new Color('#bcb9aa')
const graniteTop = new Color('#cbc7b7')
const seam = new Color('#6e6c63')
const timber = new Color('#725247')
const treadWood = new Color('#88715e')
const limewash = new Color('#e1e1d8')
const slate = new Color('#515858')
const dark = new Color('#353b38')
const window = new Color('#48605c')
const boothRose = new Color('#b0a5a1')
const labelRed = new Color('#8b3533')
const curbWhite = new Color('#d9d7c8')
const yellow = new Color('#e1ba49')
const leaf = new Color('#626e48')

const paverCenterline:readonly DormPoint[] = [
  [-563.4,-11.8],[-557.8,-22.2],[-552.9,-32.2],[-554.9,-42.6],[-557.1,-54.5],[-554.6,-65.9],
]
const shoulder:readonly DormPoint[] = [
  [-556.25,-80.7],[-555.5,-86.9],[-562.4,-90.6],[-565.7,-91.49],
]
const patchSection:readonly [DormPoint,DormPoint][] = [
  [[-557.7,-19.8],[-555.8,-20.8]],
  [[-555.8,-23.4],[-553.9,-24.42]],
  [[-553.37,-38.12],[-553.69,-39.66]],
  [[-553.89,-41.12],[-554.26,-42.82]],
]

function strip(surface:Surface,a:DormPoint,b:DormPoint,from:number,to:number,lift:number,tint:Color,kind:number) {
  const dx=b[0]-a[0],dz=b[1]-a[1],length=Math.hypot(dx,dz)
  const dxn=-dz/length,dzn=dx/length
  const at=([x,z]:DormPoint,d:number):DormPoint=>[x+dxn*d,z+dzn*d]
  surface([at(a,from),at(b,from),at(b,to),at(a,to)],lift,tint,kind)
}

export function dormApproachGround(surface:Surface) {
  for (let i=1;i<paverCenterline.length;i++) {
    strip(surface,paverCenterline[i-1],paverCenterline[i],-2.83,2.83,.190,tile,25)
  }
  for (const [a,b] of patchSection) strip(surface,a,b,-.19,2.39,.197,brickPatch,25)
  for (let i=1;i<shoulder.length;i++) {
    strip(surface,shoulder[i-1],shoulder[i],-.135,.12,.216,curbWhite,5)
  }
  strip(surface,[-567.7,-92.08],[-578.8,-95.05],-.13,.11,.216,curbWhite,5)
  strip(surface,[-568.8,-89.9],[-571.6,-90.6],-1.68,1.75,.231,yellow,5)
  for(let u=-1.5;u<1.6;u+=.67) {
    strip(surface,[-568.7,-89.83],[-571.72,-90.64],u,u+.14,.240,curbWhite,5)
  }
  surface([[-558.92,-57.24],[-557.65,-57.85],[-557.3,-59.1],[-560.9,-61.6],[-563.08,-61.1]],.172,leaf,0)
}

export function dormApproachFixtures(batch:GeometryBatch,geo:Geography,box:Box,labelOffset:number) {
  const terrain=(x:number,z:number)=>geo.meshHeight(x,z)
  for (const [i,post] of dormGatePosts.entries()) {
    const {x,z,width,depth,height}=post
    const y=terrain(x,z)
    box(x,y,z,width,height,depth,granite,21)
    box(x,y+height-.02,z,width+.18,.11,depth+.16,graniteTop,21)
    for (const level of [.15,.55,.88]) {
      box(x,y+height*level-.017,z,width+.035,.034,depth+.032,seam)
    }
    const front=new Wall(batch,[x-width*.5,y,z+depth*.5],[x+width*.5,y,z+depth*.5],[0,0,1],height)
    if (i===1) {
      front.panel(.09,width-.09,.60,1.20,slate,.045)
      front.signFace(anamSign('anamDormGate',labelOffset),width-.21,.47,width*.5,.91,.059)
    }
  }
  for (const [[ax,az],[bx,bz],height] of dormGateWalls) {
    const dx=bx-ax,dz=bz-az,length=Math.hypot(dx,dz)
    const nx=-dz/length,nz=dx/length
    const end=(x:number,z:number,lift:number,across:number):Vertex=>[x+nx*across,terrain(x,z)+lift,z+nz*across]
    for (const side of [-1,1]) {
      const n:Normal=[side*nx,0,side*nz]
      batch.quad(end(ax,az,0,side*.14),end(bx,bz,0,side*.14),end(bx,bz,height,side*.14),end(ax,az,height,side*.14),granite,n,21,1.0,length,height)
      batch.quad(end(ax,az,.12,side*.15),end(bx,bz,.12,side*.15),end(bx,bz,.18,side*.15),end(ax,az,.18,side*.15),seam,n,6)
    }
    batch.quad(end(ax,az,height,.19),end(bx,bz,height,.19),end(bx,bz,height,-.19),end(ax,az,height,-.19),graniteTop,[0,1,0],6)
  }
  for (const [x,z] of dormPilotis) {
    const ground=terrain(x,z)
    box(x,ground,z,.39,2.2,.39,slate,21)
  }

  const {lower,tread,rise}=dormStepLevels(terrain)
  const half=dormSteps.width*.5
  const at=(u:number,d:number,y:number):Vertex=>{const [x,z]=dormStepPoint(u,d);return [x,y,z]}
  const [x0,z0]=dormStepPoint(0,0),[x1,z1]=dormStepPoint(0,1)
  const down:Normal=[x0-x1,0,z0-z1]
  for(let i=0;i<dormSteps.steps;i++) {
    const from=i*tread,to=(i+1)*tread,y=lower+(i+1)*rise
    batch.quad(at(-half,from,y),at(half,from,y),at(half,to,y),at(-half,to,y),treadWood,[0,1,0],20,0,dormSteps.width,tread)
    batch.quad(at(half,from,y-rise),at(-half,from,y-rise),at(-half,from,y),at(half,from,y),timber,down,6)
    if(i%3!==0 && i!==dormSteps.steps-1)continue
    for(const u of [-half-.065,half+.065]) {
      const [x,z]=dormStepPoint(u,from)
      box(x,y,z,.095,.88,.095,timber)
    }
  }
  for(const u of [-half-.065,half+.065]) {
    for (const h of [.38,.84]) {
      const far=tread*dormSteps.steps
      const bottom=lower+rise+h,top=lower+rise*dormSteps.steps+h
      batch.quad(at(u-.039,0,bottom),at(u+.039,0,bottom),at(u+.039,far,top),at(u-.039,far,top),treadWood,[0,1,0],6)
      batch.quad(at(u,0,bottom-.075),at(u,far,top-.075),at(u,far,top),at(u,0,bottom),timber,[u<0?-1:1,0,0],6)
    }
  }
}

export function dormApproachBuilding(batch:GeometryBatch,name:string,start:Vertex,end:Vertex,normal:Normal,top:number,bottom:number,offset:number) {
  const wall = new Wall(batch,start,end,normal,top-start[1])
  const {width:w,height:h}=wall
  if (name===dormGuardhouse) {
    const front=normal[2]>.38||normal[0]<-.72
    wall.surface(0,w,bottom,h,front ? boothRose : granite,0,21,.65)
    wall.panel(0,w,h-.17,h,graniteTop,.25)
    if (!front) return
    wall.panel(w*.14,w*.63,.82,h-.44,graniteTop,.075)
    wall.surface(w*.17,w*.60,.89,h-.53,window,.084,17)
    wall.surface(w*.36,w*.385,.89,h-.53,graniteTop,.096,6)
    wall.panel(w*.71,w*.96,.32,1.78,labelRed,.08)
    // On the uphill side the pavement reaches the sill. Mount the notice
    // on the glass, clear of the projecting mullion.
    const uphill=normal[0]<-.72
    wall.signFace(anamSign('anamNoMotorbikes',offset),w*.55,.45,w*.35,
      uphill?1.36:.47,uphill?.108:.086)
    return
  }

  wall.surface(0,w,bottom,h,normal[0]>.70 ? slate : limewash,0,21,6.9)
  wall.surface(0,w,bottom,bottom+.12,slate,.035,6)
  if (w<2.2) return
  const center=w*.52
  const half=Math.min(w*.36,normal[2]>.38 ? 1.08 : .95)
  for (const y of [bottom+1.23,bottom+3.88]) {
    wall.panel(center-half-.05,center+half+.05,y-.04,Math.min(h-.2,y+1.18),dark,.044)
    wall.surface(center-half,center+half,y,Math.min(h-.25,y+1.12),window,.057,17)
    wall.surface(center-.027,center+.027,y,Math.min(h-.25,y+1.12),graniteTop,.073,6)
  }
  if (name===dormCornerHouse && normal[2]>.38 && normal[0]<-.33 && w>3.1) {
    const y=h-.81
    const radius=.34
    const plate=(r:number,tint:Color,depth:number)=>{
      for (let i=0;i<16;i++) {
        const a=i*Math.PI/8,b=(i+1)*Math.PI/8
        const point=(angle:number):[number,number]=>[center+Math.cos(angle)*r,y+Math.sin(angle)*r]
        wall.face([[center,y],point(a),point(b),[center,y]],depth,tint)
      }
    }
    plate(radius,dark,.051)
    plate(radius-.036,limewash,.063)
    wall.face([[center-.012,y-.012],[center+.012,y-.012],[center+.023,y+.174],[center+.001,y+.177]],.077,dark)
    wall.face([[center-.018,y+.012],[center-.008,y-.009],[center-.131,y-.072],[center-.143,y-.052]],.077,dark)
  }
}
