import { Color } from 'three'
import type { Geography } from './geo'
import { streetShrub } from './kkachigogae-street'
import type { GeometryBatch, Normal, Vertex } from './meshes'
import { tube } from './traffic-fixtures'
import {
  jayuBack, jayuBenches, jayuCafeTables, jayuChairs, jayuDatum, jayuHalfWidth, jayuPlanters, jayuPoint,
  jayuTop, jayuTreads, jayuTrees,
} from './ku-jayu-maru-layout'

const deck = new Color('#8e786b')
const woodEdge = new Color('#756259')
const darkIron = new Color('#3d3c37')
const cream = new Color('#d7dbd6')
const benchWood = new Color('#9a6c45')
const planter = new Color('#95613c')
const soil = new Color('#514139')
const ballast = new Color('#8c897e')
const up: Normal = [0,1,0]

export function drawJayuMaru(batch:GeometryBatch,geo:Geography) {
  const terrain=(x:number,z:number)=>geo.meshHeight(x,z)
  const startDatum=jayuDatum(-jayuHalfWidth,terrain), endDatum=jayuDatum(jayuHalfWidth,terrain)
  const pitch=(endDatum-startDatum)/(2*jayuHalfWidth)
  const datum=(u:number)=>startDatum+(u+jayuHalfWidth)*pitch
  const at=(u:number,d:number,h:number):Vertex=>{
    const [x,z]=jayuPoint(u,d)
    return [x,datum(u)+h,z]
  }
  const localAxes = [jayuPoint(1,0),jayuPoint(0,1)].map(([x,z])=>{
    const origin=jayuPoint(0,0)
    return [x-origin[0],0,z-origin[1]] as Normal
  })
  const [east,back]=localAxes
  const west:Normal=[-east[0],0,-east[2]], front:Normal=[-back[0],0,-back[2]]
  const surface=(a:number,b:number,near:number,far:number,y:number,tint:Color,kind:number)=>{
    batch.quad(at(a,near,y),at(b,near,y),at(b,far,y),at(a,far,y),tint,up,kind,0,b-a,far-near)
  }
  const alongWall=(a:number,b:number,d:number,lo:number,hi:number,tint:Color,normal:Normal,kind=21)=>{
    batch.quad(at(a,d,lo),at(b,d,lo),at(b,d,hi),at(a,d,hi),tint,normal,kind,0,b-a,hi-lo)
  }
  const sideWall=(u:number,near:number,far:number,lo:number,hi:number,tint:Color,normal:Normal,kind=21)=>{
    batch.quad(at(u,near,lo),at(u,far,lo),at(u,far,hi),at(u,near,hi),tint,normal,kind,0,far-near,hi-lo)
  }
  const box=(u:number,d:number,y:number,w:number,l:number,h:number,tint:Color,material=6)=>{
    const a=u-w*.5,b=u+w*.5,near=d-l*.5,far=d+l*.5
    surface(a,b,near,far,y+h,tint,material)
    alongWall(a,b,near,y,y+h,tint,front,material)
    alongWall(a,b,far,y,y+h,tint,back,material)
    sideWall(a,near,far,y,y+h,tint,west,material)
    sideWall(b,near,far,y,y+h,tint,east,material)
  }

  let lower=-.24
  for(const {near,far,rise} of jayuTreads) {
    surface(-jayuHalfWidth,jayuHalfWidth,near,far,rise,deck,44)
    alongWall(-jayuHalfWidth,jayuHalfWidth,near,lower,rise,woodEdge,front)
    for(const [u,normal] of [[-jayuHalfWidth,west],[jayuHalfWidth,east]] as const)
      sideWall(u,near,far,-.28,rise,woodEdge,normal)
    lower=rise
  }
  const stepEnd=jayuTreads.at(-1)!.far
  surface(-jayuHalfWidth,jayuHalfWidth,stepEnd,jayuBack,jayuTop,deck,44)
  alongWall(-jayuHalfWidth,jayuHalfWidth,jayuBack,-.28,jayuTop,woodEdge,back)
  for(const [u,normal] of [[-jayuHalfWidth,west],[jayuHalfWidth,east]] as const) {
    sideWall(u,stepEnd,jayuBack,-.28,jayuTop,woodEdge,normal)
  }

  const railing=(a:number,b:number,c:number,d:number)=>{
    for(const h of [.23,.58,1.05]) tube(batch,at(a,b,jayuTop+h),at(c,d,jayuTop+h),h===1.05?.037:.024,woodEdge)
    const length=Math.hypot(c-a,d-b)
    const posts=Math.ceil(length/1.69)
    for(let i=0;i<=posts;i++) {
      const u=a+(c-a)*i/posts,depth=b+(d-b)*i/posts
      box(u,depth,jayuTop,.085,.091,1.08,woodEdge)
    }
  }
  for(const u of [-jayuHalfWidth+.075,jayuHalfWidth-.075]) railing(u,2.64,u,9.72)
  railing(-jayuHalfWidth+.075,jayuBack,-5.70,jayuBack)
  railing(6.46,jayuBack,jayuHalfWidth-.075,jayuBack)

  for(const [u,d] of jayuTrees) {
    box(u,d,jayuTop+.004,1.23,1.23,.064,woodEdge)
    surface(u-.55,u+.55,d-.55,d+.55,jayuTop+.073,soil,0)
    for(const offset of [-.38,0,.38]) {
      surface(u+offset-.029,u+offset+.029,d-.53,d+.53,jayuTop+.078,ballast,8)
    }
  }
  for(const [u,d] of jayuPlanters) {
    box(u,d,jayuTop,1.05,.64,.48,planter,44)
    box(u,d,jayuTop+.464,1.09,.68,.054,woodEdge)
    surface(u-.45,u+.45,d-.24,d+.24,jayuTop+.529,soil,0)
    for(let i=0;i<3;i++) {
      const [x,y,z]=at(u-.29+i*.29,d,jayuTop+.51)
      streetShrub(batch,x,y,z,Math.floor(Math.abs(u*13))+i,.234,true)
    }
  }
  for(const [u,d] of jayuBenches) {
    for(const x of [u-.73,u+.73]) {
      box(x,d,jayuTop,.079,.51,.45,darkIron)
      box(x,d+.27,jayuTop+.30,.045,.046,.59,darkIron)
    }
    for(let s=0;s<4;s++) box(u,d-.255+s*.155,jayuTop+.43,1.75,.132,.036,benchWood)
    for(let r=0;r<3;r++) box(u,d+.27,jayuTop+.61+r*.101,1.75,.048,.081,benchWood)
  }
  // A tube only supplies the rim. Close the horizontal tops in the same world axes.
  const cap=(center:Vertex,r:number,tint:Color,n=24)=>{
    const rim=(i:number):Vertex=>[center[0]+r*Math.cos(2*Math.PI*i/n),center[1],center[2]-r*Math.sin(2*Math.PI*i/n)]
    for(let i=0;i<n;i++)batch.tri(center,rim(i),rim(i+1),tint,up,6)
  }
  const [head,dHead]=jayuBenches[2]
  const bag=new Color('#343d54')
  box(head-.64,dHead,jayuTop+.466,.34,.34,.102,bag)
  box(head-.64,dHead,jayuTop+.568,.29,.31,.036,bag)
  box(head-.64,dHead-.17,jayuTop+.476,.22,.04,.073,bag)
  for(const [i,[u,d]] of jayuCafeTables.entries()) {
    const y=jayuTop
    tube(batch,at(u,d,y+.06),at(u,d,y+.75),.028,darkIron)
    const top=at(u,d,y+.78)
    tube(batch,at(u,d,y+.75),top,.41,darkIron,.41,24)
    cap(top,.41,darkIron)
    if(i===3)for(const sign of [-1,1]){
      const cup=(h:number)=>at(u+sign*.165,d+.15,y+.78+h)
      tube(batch,cup(0),cup(.142),.034,cream,.046)
      tube(batch,cup(.035),cup(.104),.038,new Color('#94433a'),.044)
      tube(batch,cup(.142),cup(.156),.05,cream,.049)
      cap(cup(.156),.049,cream,10)
    }
    for(const [index,{u:x,d:z,turn}] of jayuChairs[i].entries()) {
      const tint=(i+index)%3 ? cream : darkIron
      box(x,z,y+.44,.435,.43,.035,tint)
      const back=(side:number,h:number)=>at(x+side*Math.cos(turn)-.19*Math.sin(turn),
        z+side*Math.sin(turn)+.19*Math.cos(turn),y+h)
      for(const corner of [-.17,.17]) {
        for(const side of [-.18,.18]) tube(batch,at(x+corner,z+side,y),at(x+corner,z+side,y+.45),.014,tint)
        tube(batch,back(corner,.46),back(corner,.83),.017,tint)
      }
      tube(batch,back(-.17,.83),back(.17,.83),.018,tint)
    }
  }
}
