import { Color } from 'three'
import { Wall } from './gwanak-facades'
import type { Geography } from './geo'
import type { GeometryBatch, Normal, Vertex } from './meshes'
import { tube } from './traffic-fixtures'
import { kuForecourtAggregate, kuRoadAsphalt } from './ku-street-materials'
import { annexAlong, annexDepth, annexEntry, annexEntryLevel, annexFloor, annexLawn, annexLawnLevel, annexOut, annexWidth,
  mainServicePoint, serviceMirror, serviceStone } from './ku-main-service-layout'

const render=new Color('#bcb7ac')
const renderShade=new Color('#aaa79c')
const white=new Color('#d6d2c5')
const gutter=new Color('#4c4840')
const cement=new Color('#8c8a7f')
const roof=new Color('#646261')
const glass=new Color('#4c6367')
const metal=new Color('#323936')
const iron=new Color('#493928')
const ivy=new Color('#574a3c')
const stone=new Color('#c3bdb0')
const paving=new Color('#9b978d')
const asphalt=new Color('#727176')
const portalShade=new Color('#383c35')
const masonry=8.64
const up:Normal=[0,1,0]
const front:Normal=[annexOut[0],0,annexOut[1]]
const annexEaves=6.04
const annexRidge=8.20

function window(wall:Wall,u:number,y:number,span:number,height:number,grate=false) {
  const l=u-span*.5,r=u+span*.5
  wall.surface(l,r,y,y+height,metal,.021,6)
  wall.glass(l+.048,r-.048,y+.051,y+height-.043,glass,1,.036,.54)
  wall.surface(u-.028,u+.028,y,y+height,metal,.057,6)
  wall.surface(l,r,y+height*.72-.026,y+height*.72+.026,metal,.058,6)
  wall.fixture(l-.085,r+.085,y-.092,y-.022,.001,.133,white,20)
  wall.fixture(l-.115,l-.017,y+height-.39,y+height+.117,0,.131,white,20)
  wall.fixture(r+.017,r+.115,y+height-.39,y+height+.117,0,.131,white,20)
  wall.fixture(l-.115,r+.115,y+height-.011,y+height+.16,0,.131,white,20)
  if(!grate) return
  const bottom=y+.016,top=y+.195,d=.144
  for(const h of [bottom,top]) wall.fixture(l,r,h-.014,h+.014,.021,d,iron)
  const cells=Math.round(span/.16)
  for(let i=0;i<cells;i++) {
    const a=l+span*i/cells,b=l+span*(i+1)/cells
    wall.face([[a,bottom],[a+.025,bottom],[b,top],[b-.025,top]],d,iron)
    wall.face([[a,top],[a+.025,top],[b,bottom],[b-.025,bottom]],d,iron)
  }
}

function branch(wall:Wall,points:readonly (readonly [number,number])[],width:number,depth=.022) {
  for(let i=1;i<points.length;i++) {
    const [a,y]=points[i-1],[b,z]=points[i]
    const len=Math.hypot(b-a,z-y)
    const w=width*(1-.63*(i-1)/points.length)
    const sx=(z-y)/len*w,sy=(a-b)/len*w
    wall.face([[a-sx,y-sy],[b-sx,z-sy],[b+sx,z+sy],[a+sx,y+sy]],depth,ivy)
  }
}

function ivyFront(wall:Wall) {
  const shoots=[
    [[.34,.05],[.53,1.04],[.42,2.01],[.74,2.99],[.57,4.13],[.98,5.18],[1.15,5.93]],
    [[.62,2.21],[1.3,2.64],[2.27,2.66],[3.81,3.10],[5.24,3.03],[6.72,3.54],[8.88,3.53]],
    [[.69,3.55],[1.41,3.90],[2.31,4.08],[3.41,3.62],[4.57,3.68],[5.95,3.39],[7.78,3.18],[9.05,2.78]],
    [[2.72,.11],[2.91,1.42],[2.63,2.41],[2.16,3.65],[2.53,4.59],[2.2,5.79]],
    [[3.96,.08],[4.25,1.35],[4.17,2.52],[4.62,3.62],[4.29,4.65],[4.58,5.78]],
    [[8.91,.07],[8.58,.83],[8.40,1.72],[8.71,2.36],[8.53,3.65],[8.84,4.48],[8.53,5.25],[8.36,5.99]],
    [[8.61,3.46],[9.64,3.67],[10.81,3.49],[11.91,3.07],[13.13,2.93],[14.26,3.37],[15.67,3.07]],
    [[8.78,4.41],[9.44,4.81],[10.33,4.74],[11.09,5.09],[12.29,5.11],[13.65,5.65],[15.30,5.73]],
    [[8.65,4.98],[7.49,5.32],[6.77,5.49],[5.61,5.40],[4.48,5.65],[3.18,5.62],[1.95,5.83]],
  ] as const
  for(const [index,shoot] of shoots.entries()) {
    branch(wall,shoot,index%3===0?.021:.009,.027)
    for(let i=1;i<shoot.length-1;i++) {
      const [u,y]=shoot[i]
      for(const flip of [-1,1]) {
        const side=flip*(.21+((index*11+i*7)%7)*.063),dy=.22+((i*11+index)%5)*.08
        branch(wall,[[u,y],[u+side*.74,y+flip*dy*.49],[u+side*1.7,y+flip*dy],[u+side*2.1,y+flip*dy*1.67]],.0038,.028)
      }
    }
  }
}

function pipes(batch:GeometryBatch,at:(u:number,d:number,y:number)=>Vertex) {
  for(const u of [.12,annexWidth-.12]) {
    tube(batch,at(u,.085,.03),at(u,.087,annexEaves-.095),.034,gutter)
    tube(batch,at(u,.087,annexEaves-.095),at(u,.166,annexEaves+.033),.036,gutter)
  }
  tube(batch,at(-.1,.156,annexEaves+.05),at(annexWidth+.1,.156,annexEaves+.05),.054,gutter)
}

function lanePaving(batch:GeometryBatch,terrain:(x:number,z:number)=>number,left:number,right:number,back:number,front:number,tint:Color,kind:number,lift=.046) {
  const at=(u:number,d:number):Vertex=>{
    const [x,z]=mainServicePoint(u,d)
    return [x,terrain(x,z)+lift,z]
  }
  for(let u=left;u<right;u+=.61) {
    const b=Math.min(u+.61,right)
    for(let d=back;d<front;d+=.59) {
      const e=Math.min(d+.59,front)
      batch.quad(at(u,e),at(b,e),at(b,d),at(u,d),tint,up,kind,0,b-u,e-d)
    }
  }
}

function drawAnnexLawn(batch:GeometryBatch,terrain:(x:number,z:number)=>number) {
  const lawn=annexLawn,grass=new Color('#737f51'),brick=new Color('#8d6254')
  const at=(u:number,d:number,y:number):Vertex=>{
    const [x,z]=mainServicePoint(u,d)
    return [x,y,z]
  }
  const surface=(u:number,d:number,lift=.025)=>at(u,d,annexLawnLevel(u,d,terrain)+lift)
  for(let u=lawn.start;u<lawn.end;u+=.65) {
    const b=Math.min(u+.65,lawn.end)
    for(let d=lawn.back;d<lawn.front;d+=.65) {
      const e=Math.min(d+.65,lawn.front)
      batch.quad(surface(u,e),surface(b,e),surface(b,d),surface(u,d),grass,up,0,0,b-u,e-d)
    }
    const height=(a:number)=>terrain(...mainServicePoint(a,lawn.back-.026))+.058
    batch.quad(surface(u,lawn.back),surface(b,lawn.back),
      at(b,lawn.back,height(b)),at(u,lawn.back,height(u)),brick,front,21,9.42,b-u,1.0)
    batch.quad(at(u,lawn.back+.09,height(u)),at(b,lawn.back+.09,height(b)),
      at(b,lawn.back-.04,height(b)),at(u,lawn.back-.04,height(u)),cement,up,20,0,b-u,.13)
  }
}

function annexPorch(batch:GeometryBatch,terrain:(x:number,z:number)=>number,floor:number) {
  const e=annexEntry,width=e.right-e.left
  const at=(u:number,d:number,h:number):Vertex=>{
    const [x,z]=mainServicePoint(u,d)
    return [x,floor+h,z]
  }
  const landing=annexEntryLevel(e.landing,terrain)-floor
  const low=annexEntryLevel(e.road,terrain)-floor
  const face=new Wall(batch,at(e.left,0,0),at(e.right,0,0),front,3.12)
  face.ramp(.02,e.rampWidth,e.landing,e.road,landing,low,paving)
  face.deck(.02,width,landing,e.back,e.landing,paving,kuForecourtAggregate)
  face.deck(e.rampWidth,width,low,e.landing+.75,e.road,paving,kuForecourtAggregate)
  face.fixture(.01,width,low-.39,low,e.road-.025,e.road,paving,20)
  for(let i=0;i<3;i++) {
    const d=e.landing+i*.25,h=landing+(low-landing)*(i+1)/3
    face.deck(e.rampWidth,width,h,d,d+.25,paving,20)
    face.surface(e.rampWidth,width,h,landing+(low-landing)*i/3,paving,d,20)
  }
  face.fixture(.03,width,2.73,3.10,e.back,-2.02,white,20)
  face.fixture(.04,width,2.30,2.60,e.back,-2.07,white,20)
  const fascia=new Color('#557065')
  face.surface(.12,width-.05,2.60,2.68,fascia,-2.321,6)
  face.fixture(width-.12,width+.04,landing,3.79,e.landing-.13,e.landing+.03,white,20)
  face.fixture(width-.09,width+.045,landing,2.65,e.back,e.landing,renderShade,20)
  face.surface(0,width,landing,2.33,metal,e.back,6)
  face.glass(.12,width-.15,landing+.07,2.22,glass,3,e.back+.039,.32)
  for(const u of [.15,.80,1.44,1.93,width-.15])
    face.surface(u-.024,u+.024,landing+.035,2.25,white,e.back+.055,6)
  face.fixture(1.50,1.56,1.28,1.44,e.back+.045,e.back+.11,iron)
}

export function drawMainAnnex(batch:GeometryBatch,geo:Geography) {
  const terrain=(x:number,z:number)=>geo.meshHeight(x,z)
  const floor=annexFloor(terrain)
  const w=annexWidth,depth=annexDepth
  const at=(u:number,d:number,h:number):Vertex=>{
    const [x,z]=mainServicePoint(u,d)
    return [x,floor+h,z]
  }
  const wall=new Wall(batch,at(0,0,0),at(w,0,0),front,annexEaves)
  const sw=wall.segment([0,0],[0,-depth]),ne=wall.segment([w,-depth],[w,0])
  const back=wall.segment([0,-depth],[w,-depth])
  for(const face of [wall,sw,ne,back]) {
    face.surface(0,face.width,-.42,annexEaves,face===back?renderShade:render,0,20)
    face.surface(0,face.width,-.43,.24,cement,.024,20)
  }
  const middle=depth*.5
  for(const face of [sw,ne]) {
    face.face([[0,annexEaves],[depth,annexEaves],[middle,annexRidge],[middle,annexRidge]],0,render,20)
    face.fixture(0,depth,annexEaves-.065,annexEaves+.027,-.13,.13,gutter,20)
    for(const [low,height,width] of [[.82,1.10,.68],[3.50,1.06,.67],[6.49,1.08,.64]]) window(face,middle,low,width,height)
  }
  sw.gableRoof(-.17,depth+.17,-w-.17,.17,annexEaves+.038,annexRidge+.04,roof)
  for(const u of [1.47,4.22,7.0,9.81,12.57,15.32]) {
    window(wall,u,.70,1.28,1.43,true)
    window(wall,u,3.82,1.25,1.31)
  }
  for(const u of [1.47,4.22,7.0,9.81,12.57,15.32]) window(back,u,4.0,1.04,1.15)
  const sideDoor=2.14
  sw.fixture(sideDoor-.43,sideDoor+.40,.11,1.86,.012,.04,metal)
  sw.surface(sideDoor-.34,sideDoor+.33,.15,1.79,new Color('#7b847c'),.058,20)
  sw.fixture(sideDoor-.50,sideDoor+.49,1.77,1.92,0,.095,white,20)
  sw.fixture(sideDoor+.22,sideDoor+.25,.97,1.13,.058,.116,iron)
  ivyFront(wall)
  branch(sw,[[10.4,.34],[9.3,2.31],[7.67,3.17],[5.97,4.12],[4.38,4.24],[3.21,4.91]],.014)
  branch(sw,[[9.3,2.31],[8.12,2.49],[6.97,2.38],[5.46,2.61],[4.22,3.04],[3.07,2.79]],.008)
  pipes(batch,at)
  annexPorch(batch,terrain,floor)
  drawAnnexLawn(batch,terrain)
  lanePaving(batch,terrain,-.46,w+.11,.005,.89,paving,kuForecourtAggregate,.062)
  lanePaving(batch,terrain,-.46,w+.11,.89,1.015,cement,20,.066)
  lanePaving(batch,terrain,-1.45,serviceStone.left,1.015,5.22,asphalt,kuRoadAsphalt,.049)
  lanePaving(batch,terrain,w+.02,serviceStone.left,.215,1.015,paving,kuForecourtAggregate,.058)
}

function barredWindow(wall:Wall,u:number,y:number,width:number,height:number) {
  const l=u-width*.5,r=u+width*.5
  wall.surface(l-.07,r+.07,y-.04,y+height+.04,portalShade,.016,20)
  wall.glass(l+.04,r-.04,y+.033,y+height-.036,glass,1,.036,.54)
  for(let i=1;i<5;i++) {
    const x=l+width*i/5
    wall.fixture(x-.013,x+.013,y,y+height,.038,.086,metal)
  }
  for(const h of [y+.06,y+height*.34,y+height*.68,y+height-.06])
    wall.fixture(l,r,h-.012,h+.012,.031,.086,metal)
  wall.fixture(l-.07,r+.07,y-.085,y-.01,0,.094,white,20)
}

function stoneWindows(wall:Wall,left:number,right:number,eaves:number,centers:number[]) {
  const low=.61,high=2.22
  wall.surface(left,right,-.7,low,stone,0,21,masonry)
  wall.surface(left,right,high,eaves,stone,0,21,masonry)
  let edge=left
  for(const u of centers) {
    const l=u-.29,r=u+.29
    wall.surface(edge,l,low,high,stone,0,21,masonry)
    edge=r
    wall.entrance(l,r,low,high,.185,portalShade,cement)
    wall.glass(l+.025,r-.025,low+.025,high-.03,glass,1,-.16,.38)
    wall.fixture(l-.075,r+.075,low-.085,low,-.01,.044,white,20)
    wall.fixture(l-.11,r+.11,high,high+.14,-.01,.029,stone,20)
    for(let j=1;j<5;j++){
      const x=l+.116*j
      wall.fixture(x-.011,x+.011,low,high,-.066,-.034,metal)
    }
    for(const y of [.77,1.06,1.5,1.94,2.1]) wall.fixture(l,r,y-.012,y+.012,-.038,-.013,metal)
  }
  wall.surface(edge,right,low,high,stone,0,21,masonry)
}

function archDoor(wall:Wall,u:number,eaves:number) {
  const half=.574,spring=1.2,top=2.06
  stoneWindows(wall,0,u-half,eaves,[.94])
  stoneWindows(wall,u+half,wall.width,eaves,[wall.width-.94])
  wall.surface(u-half,u+half,top,eaves,stone,0,21,masonry)
  wall.entrance(u-half,u+half,.07,top,1.4,portalShade,paving)
  wall.fixture(u-half-.09,u+half+.09,-.45,.07,-.04,.24,white,20)
  wall.surface(u-half,u+half,.09,top,new Color('#161918'),-1.38,6)
  wall.fixture(u+.22,u+.51,.39,1.19,-1.12,-.8,new Color('#367244'))
  wall.fixture(u+.2,u+.53,.57,.62,-1.13,-.78,new Color('#61924b'))
  for(const sign of [-1,1]) {
    // Each jamb continues around its own circular arc up to the pointed crown.
    const vault=wall.segment([u,0],[u,-1.4])
    const radius=(half*half+(top-spring)**2)/(2*half)
    const sweep=Math.acos(1-half/radius)
    const point=(i:number,offset:number):[number,number]=>{
      const a=sweep*i/12,r=radius+offset
      const x=half-radius+r*Math.cos(a)
      return [u+sign*(i===12?0:x),spring+r*Math.sin(a)]
    }
    for(const [inner,outer,d,tint] of [[0,.066,.084,white],[.066,.109,.046,cement],[.109,.231,.108,white]] as const){
      const a=u+sign*(half+inner),b=u+sign*(half+outer)
      wall.fixture(Math.min(a,b),Math.max(a,b),.045,spring,-.01,d,tint,20)
      for(let i=0;i<12;i++){
        const p=point(i,inner),q=point(i+1,inner)
        if(!inner){
          wall.face([p,q,[q[0],top],[p[0],top]],0,stone,21,masonry)
          vault.ramp(-.085,1.4,u-p[0],u-q[0],p[1],q[1],portalShade,-1)
        }
        wall.face([p,q,point(i+1,outer),point(i,outer)],d,tint,20)
      }
    }
  }
}

function attic(wall:Wall,base:number,peak:number) {
  const u=wall.width*.5,l=u-.15,r=u+.15,low=base+.17,high=base+.85
  const cap=peak-.15*(peak-base)/u
  for(const [a,b,h,k] of [[0,l,base,cap],[r,wall.width,cap,base]])
    wall.face([[a,base],[b,base],[b,k],[a,h]],0,stone,21,masonry)
  wall.surface(l,r,base,low,stone,0,21,masonry)
  wall.surface(l,r,high+.18,cap,stone,0,21,masonry)
  wall.face([[l,cap],[r,cap],[u,peak],[u,peak]],0,stone,21,masonry)
  wall.entrance(l,r,low,high+.18,.23,portalShade,cement)
  for(const x of [l,r]){
    wall.face([[x,high],[u,high+.18],[x,high+.18],[x,high]],0,stone,21,masonry)
    wall.face([[x,high],[u,high+.18],[u,high+.25],[x,high+.07]],.012,white,20)
  }
}

export function drawMainServiceStone(batch:GeometryBatch,geo:Geography) {
  const terrain=(x:number,z:number)=>geo.meshHeight(x,z)
  const s=serviceStone
  const floor=terrain(...mainServicePoint((s.left+s.right)*.5,s.front))+.204
  const at=(u:number,d:number,y:number):Vertex=>{
    const [x,z]=mainServicePoint(u,d)
    return [x,floor+y,z]
  }
  const width=s.right-s.left,depth=s.front-s.back
  const hall=6.42,crossFront=.69,crossLeft=hall-.19,crossWidth=width-crossLeft
  const wall=new Wall(batch,at(s.left,s.front,0),at(s.right,s.front,0),front,3.52)
  const wingEaves=2.96,wingPeak=4.83,gableEaves=3.09,gablePeak=5.68
  const wing=wall.segment([0,.01],[0,-depth])
  const ridge=-depth/2
  for(const side of [-1,1]){
    const slope=wall.segment([0,ridge],[hall,ridge])
    const rows=28
    for(let i=0;i<rows;i++){
      const d=side*(depth*.5+.14)/rows,t=(wingPeak-wingEaves)/rows
      const tint=roof.clone().multiplyScalar(.84+.04*((i*7)%9))
      slope.ramp(-.15,hall,i*d,(i+1)*d,wingPeak-i*t,wingPeak-(i+1)*t,tint)
      slope.ramp(-.15,hall,(i+.91)*d,(i+1)*d,wingPeak-(i+.91)*t+.01,wingPeak-(i+1)*t+.01,gutter)
    }
  }
  wall.fixture(-.12,hall,wingEaves-.096,wingEaves+.014,.12,.222,gutter)
  for(const u of [s.left+.08,s.left+crossLeft-.11,s.right-.08]){
    const d=u>s.left+hall?s.front+crossFront+.089:s.front+.083
    tube(batch,at(u,d,-.04),at(u,d,2.78),.048,gutter)
    tube(batch,at(u,d,2.78),at(u,d+.104,2.94),.048,gutter)
    for(const h of [.31,1.51,2.57])tube(batch,at(u,d,h),at(u,d,h+.042),.057,metal)
  }
  wing.surface(0,depth,-.70,wingEaves,stone,0,21,masonry)
  wing.face([[0,wingEaves],[depth,wingEaves],[depth*.5,wingPeak],[depth*.5,wingPeak]],0,stone,21,masonry)
  stoneWindows(wall,0,hall,wingEaves,[1.01,2.51,4.01,5.51])
  wall.fixture(-.14,hall,wingEaves-.19,wingEaves-.06,-.03,.19,cement,20)
  wall.fixture(0,hall,.018,.13,0,.099,white,20)
  const cross=new Wall(batch,at(s.left+crossLeft,s.front+crossFront,0),at(s.right,s.front+crossFront,0),front,gableEaves)
  cross.gableRoof(-.15,crossWidth+.15,-depth-crossFront-.09,.10,gableEaves,gablePeak,roof)
  attic(cross,gableEaves,gablePeak)
  cross.face([[0,gableEaves-.05],[crossWidth*.5,gablePeak-.04],[crossWidth*.5,gablePeak+.065],[0,gableEaves+.074]],.057,white,20)
  cross.face([[crossWidth*.5,gablePeak-.04],[crossWidth,gableEaves-.05],[crossWidth,gableEaves+.074],[crossWidth*.5,gablePeak+.065]],.057,white,20)
  archDoor(cross,crossWidth*.5,gableEaves)
  const crossSides=[
    cross.segment([0,0],[0,-1.77]),
    cross.segment([crossWidth,-depth-crossFront],[crossWidth,0]),
  ]
  for(const face of crossSides) {
    face.surface(0,face.width,-.69,gableEaves,stone,0,21,masonry)
    face.fixture(0,face.width,gableEaves-.12,gableEaves+.035,-.03,.11,cement,20)
  }
  const rear=wall.segment([0,-depth],[width,-depth])
  rear.surface(0,width,-.69,wingEaves,stone,0,21,masonry)
  rear.face([[crossLeft,gableEaves],[width,gableEaves],[crossLeft+crossWidth*.5,gablePeak],[crossLeft+crossWidth*.5,gablePeak]],
    0,stone,21,masonry)
  for(const u of [1.01,2.66,4.23,5.73,7.46,9.97]) barredWindow(rear,u,.68,.57,1.63)

  const mirror=serviceMirror
  const [x,z]=mainServicePoint(mirror.u,mirror.d),level=terrain(x,z)+.193
  for(let i=0;i<4;i++)
    tube(batch,[x,level-.05+i*.052,z],[x,level+.002+i*.052,z],.243-i*.01,i%2?metal:new Color('#d6a13f'),.233-i*.01,18)
  tube(batch,[x,level+.09,z],[x,level+1.64,z],.028,metal)
  const signWall=new Wall(batch,[x-.50*annexAlong[0],level,z-.50*annexAlong[1]],
    [x+.50*annexAlong[0],level,z+.50*annexAlong[1]],front,1.9)
  signWall.disc(.50,1.31,.09,.322,new Color('#ad8350'))
  signWall.disc(.50,1.31,.096,.287,new Color('#373a3a'))
  signWall.disc(.50,1.35,.098,.232,new Color('#5f645c'))
  signWall.disc(.427,1.47,.101,.074,new Color('#90958a'))
}
