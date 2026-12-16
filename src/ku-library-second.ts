import { Color } from 'three'
import { Wall } from './gwanak-facades'
import { libraryEntryFloor, libraryEntryNormal, libraryEntryPoint } from './ku-library-entry-layout'
import { libraryFricCounter,libraryGlassLift,libraryHalfLanding,libraryJournalBench,libraryJournalDoor,
  libraryJournalRoom,libraryJournalShelves,libraryJournalTables,librarySecondHeight,librarySecondLabels,librarySecondLanding,
  libraryFourthRise,librarySecondRise,libraryStair,libraryStairBases,libraryStairTread,libraryUpperFloors } from './ku-library-second-layout'
import type { GeometryBatch, Normal, Vertex } from './meshes'
import { tube } from './traffic-fixtures'
import { drawLibraryStacks } from './ku-library-stacks'

const up:Normal=[0,1,0],down:Normal=[0,-1,0]
const ceiling = new Color('#cdd0c9')
const plaster = new Color('#d5d1c6')
const stairStone = new Color('#777e82')
const nosing = new Color('#aab0b0')
const skirting = new Color('#545852')
const porcelain = new Color('#c9c5b9')
const handrail = new Color('#bd9d5c')
const oak = new Color('#a37350')
const walnut = new Color('#5b4638')
const counter = new Color('#896a53')
const black = new Color('#292725')
const monitor = new Color('#456774')
const steel = new Color('#a2a7a5')
const metal = new Color('#737b78')
const glass = new Color('#c2d2ce')
const shelf = new Color('#a9a89b')
const warmWhite = new Color('#ece6d7')
const light = new Color('#fbf9ee')
const seat = new Color('#a64737')
const seam = new Color('#71382c')
const paper = new Color('#e0d8c7')
const covers = ['#a6a182','#7c9fae','#a25d60','#465e68','#577564','#c39855','#b6a48d','#d2cdc0','#40546c'].map(value=>new Color(value))
const interiorLighting=57

export function drawLibraryUpperFloors(batch:GeometryBatch,terrain:(x:number,z:number)=>number,sign:number) {
  const floor=libraryEntryFloor(terrain)
  const at=(u:number,d:number,h:number):Vertex=>{
    const [x,z]=libraryEntryPoint(u,d)
    return [x,floor+h,z]
  }
  const facade=new Wall(batch,at(0,0,0),at(1,0,0),[...libraryEntryNormal],librarySecondRise+librarySecondHeight)
  const block=(a:number,b:number,n:number,f:number,lo:number,hi:number,tint:Color,kind=6,style=0)=>
    facade.fixture(a,b,lo,hi,f,n,tint,kind,style)
  const slab=(a:number,b:number,n:number,f:number,y:number,tint:Color,kind=6,normal:Normal=up)=>
    facade.deck(a,b,y,f,n,tint,kind,normal)
  const label=(wall:Wall,index:number,u:number,y:number,d:number,back=false)=>{
    const {width,height}=librarySecondLabels[index]
    wall.signFace(sign+index,width,height,u,y,d,false,back)
  }

  const stair=libraryStair
  const coreCap=libraryFourthRise+librarySecondHeight
  for(const [a,b] of [[stair.left-.15,stair.left],[stair.right,stair.right+.15]])
    block(a,b,stair.near,stair.far,0,coreCap,plaster,21,1)
  block(stair.left,stair.right,stair.far,stair.far-.14,0,coreCap,plaster)
  slab(stair.left,stair.right,stair.near,stair.far,coreCap,ceiling,6,down)
  for (const [index,level] of libraryStairBases.entries()) {
    slab(stair.left,stair.right,stair.turn,stair.far,level+libraryHalfLanding,stairStone,21)

    const flights=[
      {left:stair.left,right:stair.lowerRight,origin:stair.near,dir:-1,base:level},
      {left:stair.upperLeft,right:stair.right,origin:stair.turn,dir:1,base:level+libraryHalfLanding},
    ]
    for (const {left,right,origin,dir,base} of flights) {
      for(let i=0;i<stair.treads;i++) {
        const a=origin+dir*libraryStairTread*i,b=origin+dir*libraryStairTread*(i+1)
        const h=base+(i+1)*stair.rise
        const n=Math.max(a,b),f=Math.min(a,b)
        block(left,right,n,f,h-.36,h,stairStone,21,1)
        slab(left+.016,right-.016,a> b ? a-.031 : a+.069,a>b ? a-.069 : a+.031,h+.001,nosing)
      }
      const rails=[left+.060,right-.060]
      for(const u of rails) {
        tube(batch,at(u,origin,base+.947),at(u,origin+dir*libraryStairTread*stair.treads,base+libraryHalfLanding+.947),.043,handrail,.043,9)
        for(let i=0;i<=stair.treads;i+=3) {
          const d=origin+dir*i*libraryStairTread,y=base+i*stair.rise
          tube(batch,at(u,d,y),at(u,d,y+.940),.021,steel,.021,7)
        }
      }
      const center=dir<0 ? right-.058 : left+.058
      for(const offset of [.29,.57]){
        tube(batch,at(center,origin,base+offset),at(center,origin+dir*libraryStairTread*stair.treads,base+libraryHalfLanding+offset),.017,steel,.017,8)
      }
    }
    block(stair.lowerRight,stair.upperLeft,stair.near,stair.turn,level,level+libraryHalfLanding-.18,plaster)
    const landingTrim=new Wall(batch,at(stair.left,stair.far+.15,level+libraryHalfLanding),at(stair.right,stair.far+.15,level+libraryHalfLanding),[...libraryEntryNormal],1.3)
    const floorNumber=(stair.right-stair.left)*.57
    landingTrim.fixture(floorNumber-.31,floorNumber+.31,1.31,1.82,-.033,.018,walnut)
    label(landingTrim,2+index,floorNumber,1.57,.022)
    for (const [x,z,y] of [[-1.50,-20.9,level+librarySecondRise+.07],[.65,-21.0,level+librarySecondRise+librarySecondHeight-.022],[-.59,-23.74,level+librarySecondRise+librarySecondHeight-.022]])
      slab(x-.39,x+.39,z+.075,z-.075,y,light,interiorLighting,down)
  }

  const l=librarySecondLanding, r=libraryJournalRoom, lift=libraryGlassLift
  for (const [index,y] of libraryUpperFloors.entries()) {
    const cap=y+librarySecondHeight
    for (const room of [l,r]) {
      const {left,right,near,far}=room
      const surfaces=[
        [left,right,near,Math.max(far,lift.near)],
        [left,right,Math.min(near,lift.far),far],
        [left,lift.left,Math.min(near,lift.near),Math.max(far,lift.far)],
        [lift.right,right,Math.min(near,lift.near),Math.max(far,lift.far)],
      ]
      for (const [a,b,n,f] of surfaces) if (n>f) {
        slab(a,b,n,f,y,porcelain,45)
        slab(a,b,n,f,cap,ceiling,6,down)
      }
      block(left-.10,left,near,far,y,cap,plaster)
      block(right,right+.10,near,far,y,cap,plaster)
      block(left,right,near-.009,near-.054,y,y+.095,skirting)
      for (let d=near-.95;d>far;d-=2.43) for(let u=left+.68;u<right-.42;u+=2.72) {
        slab(u,u+1.19,d+.077,d-.077,cap-.018,light,interiorLighting,down)
      }
    }
    if (y<libraryFourthRise) {
      block(l.left,stair.left,l.far,l.far-.11,y,cap,plaster)
      block(stair.lowerRight,stair.upperLeft,l.far,l.far-.11,y,cap,plaster)
      block(stair.left,stair.lowerRight,l.far,l.far-.11,y+2.58,cap,plaster)
    } else block(l.left,stair.upperLeft,l.far,l.far-.11,y,cap,plaster)
    block(stair.right,l.right,l.far,l.far-.11,y,cap,plaster)
    block(r.left,r.right,r.near+.11,r.near,y,cap,plaster)
    const door=libraryJournalDoor
    block(r.left,door.left,door.depth+.045,door.depth-.13,y,cap,plaster)
    block(door.right,lift.left,door.depth+.045,door.depth-.13,y,cap,plaster)
    block(lift.right,r.right,door.depth+.045,door.depth-.13,y,cap,plaster)
    block(door.left,door.right,door.depth+.065,door.depth-.105,y+2.52,cap,plaster)
    for (const u of [door.left,door.right]) block(u-.048,u+.048,door.depth+.066,door.depth-.09,y,y+2.52,walnut)
    block(door.left,door.right,door.depth+.079,door.depth-.10,y+2.26,y+2.506,walnut)
    const entrance=facade.segment([door.right-.048,door.depth],[door.right-.048,door.depth+.92],y)
    entrance.glass(.032,entrance.width-.035,.13,2.19,glass,1,.02,.31)
    entrance.fixture(.88,.92,.05,2.24,-.025,.032,walnut)
    entrance.fixture(.02,.91,2.18,2.242,-.028,.037,walnut)
    entrance.fixture(.02,.91,.012,.126,-.028,.037,walnut)
    entrance.fixture(.745,.778,.84,1.12,-.044,.047,steel)
    block(door.left-.25,door.right+.225,door.depth+.026,door.depth-.15,y+2.66,y+3.15,walnut)
    label(facade,index===0 ? 0 : 4+index,(door.left+door.right)*.5,y+2.904,door.depth-.155,true)

    for (let u=r.left+.61;u+2.26<(index===2 ? 15.21 : r.right);u+=3.56) {
      facade.surface(u,u+2.48,y+1.03,y+2.92,steel,r.near-.021,6)
      facade.surface(u+.056,u+2.424,y+1.10,y+2.85,warmWhite,r.near-.038,interiorLighting)
      for (let k=1;k<3;k++) facade.surface(u+k*.826-.011,u+k*.826+.011,y+1.10,y+2.88,ceiling,r.near-.044,6)
      block(u-.031,u+2.51,r.near+.012,r.near-.19,y+.952,y+1.035,oak)
    }
  }

  const y=librarySecondRise,cap=y+librarySecondHeight

  const sofa=libraryJournalBench
  block(sofa.u-.39,sofa.u+.39,sofa.d+.39,sofa.d-.39,y,cap,plaster)
  for(let i=0;i<28;i++){
    const a=i*Math.PI/14,b=(i+1)*Math.PI/14
    const rim=(angle:number,radius:number,h:number)=>at(sofa.u+radius*Math.cos(angle),sofa.d+radius*Math.sin(angle),y+h)
    const normal=(angle:number):Normal=>[Math.cos(angle)*.66-Math.sin(angle)*.75,0,-Math.cos(angle)*.75-Math.sin(angle)*.66]
    batch.quad(rim(a,1.235,.12),rim(b,1.235,.12),rim(b,1.23,.44),rim(a,1.23,.44),i%7===0 ? seam : seat,normal((a+b)*.5),6)
    batch.quad(rim(a,1.23,.44),rim(b,1.23,.44),rim(b,.67,.48),rim(a,.67,.48),seat,up,6)
    batch.quad(rim(a,.67,.46),rim(b,.67,.46),rim(b,.65,.89),rim(a,.65,.89),seat,normal((a+b)*.5),6)
    batch.quad(rim(a,.65,.89),rim(b,.65,.89),rim(b,.48,.91),rim(a,.48,.91),seat,up,6)
  }

  for(const [index,bay] of libraryJournalShelves.entries()){
    const center=(bay.near+bay.far)*.5
    const bays=Math.round((bay.right-bay.left)/1.14)
    const pitch=(bay.right-bay.left)/bays
    block(bay.left,bay.right,center+.023,center-.023,y+.06,y+1.96,shelf)
    for(let i=0;i<=bays;i++){
      const u=bay.left+i*pitch
      block(u-.037,u+.037,bay.near,bay.far,y,y+2.01,oak)
      if(i===bays) break
      for(let level=0;level<5;level++){
        const h=y+.12+level*.368
        for (const side of [-1,1]) {
          const edge=center+side*.40
          block(u+.034,u+pitch-.034,Math.max(center,edge),Math.min(center,edge),h,h+.034,shelf)
          const backing=center+side*.071
          const rail=center+side*.313
          batch.quad(at(u+.036,rail,h+.040),at(u+pitch-.036,rail,h+.040),
            at(u+pitch-.036,backing-side*.010,h+.318),at(u+.036,backing-side*.010,h+.318),shelf,up,6)
          block(u+.038,u+pitch-.038,Math.max(edge,edge-side*.024),Math.min(edge,edge-side*.024),h+.02,h+.052,metal)
          for (let c=0;c<3;c++){
            if((index*11+i*3+level+c)%7===0) continue
            const start=u+.11+c*(pitch-.14)/3, end=start+.217
            const front=center+side*.29
            const pigment=covers[(index*7+i*3+c+level*2)%covers.length]
            block(start-.01,end-.055,edge+.007,edge-.007,h+.028,h+.054,paper)
            if((i+level+c)%5===0){
              block(start,end,Math.max(front,backing),Math.min(front,backing),h+.036,h+.077,paper)
              continue
            }
            batch.quad(at(start,front,h+.056),at(end,front,h+.056),at(end,backing,h+.313),
              at(start,backing,h+.313),pigment,up,6)
            const line=front*.34+backing*.66
            batch.quad(at(start+.018,line,h+.229),at(end-.027,line,h+.229),at(end-.027,line+side*.012,h+.249),
              at(start+.018,line+side*.012,h+.249),paper,up,6)
          }
        }
      }
    }
  }

  for(const [u,d] of libraryJournalTables){
    block(u-1.20,u+1.20,d+.40,d-.40,y+.725,y+.785,walnut)
    for (const a of [u-1.10,u+1.10]) for (const z of [d-.31,d+.31])
      block(a-.036,a+.036,z+.034,z-.034,y,y+.73,black)
    for (const a of [u-.64,u+.64]) for (const face of [-1,1]) {
      const z=d+face*.66
      block(a-.203,a+.203,z+.195,z-.195,y+.412,y+.476,black)
      const back=z+face*.185
      block(a-.204,a+.204,back+.028,back-.028,y+.42,y+.86,black)
      for(const p of [-.145,.145]) for(const q of [-.135,.135])
        block(a+p-.020,a+p+.020,z+q+.02,z+q-.02,y,y+.418,steel)
    }
  }

  const fric=libraryFricCounter
  block(fric.left,fric.right,fric.near,fric.far,y,y+.93,counter)
  block(fric.left-.05,fric.right+.05,fric.near+.072,fric.far-.054,y+.93,y+1.005,warmWhite)
  for(const u of [fric.left+.78,fric.right-.74]){
    block(u-.27,u+.27,fric.near-.25,fric.near-.41,y+1.05,y+1.45,black)
    facade.surface(u-.243,u+.243,y+1.086,y+1.414,monitor,fric.near-.418,6)
    block(u-.11,u+.11,fric.near-.25,fric.near-.46,y+1.005,y+1.07,steel)
  }
  label(facade,1,(fric.left+fric.right)*.5,y+2.25,r.near-.057,true)
  drawLibraryStacks(batch,floor,sign)
}
