import {cluster} from './ku-forest'
import {Wall} from './gwanak-facades'
import { Color, Vector3 } from 'three'
import type { Geography } from './geo'
import type { GeometryBatch, Normal, Vertex } from './meshes'
import { tigerCourt, tigerCourtLevel, tigerPlinth, tigerPoint, tigerStair, tigerTread, tigerYaw } from './ku-tiger-layout'

const granite=new Color('#bdb8a9')
const course=new Color('#9f9d90')
const paving=new Color('#adaca3')
const retaining=new Color('#777b75')
const bronze=new Color('#494c48')
const up:Normal=[0,1,0]

export function drawKuTigerCourt(batch:GeometryBatch,geo:Geography) {
  const ground=(x:number,z:number)=>geo.meshHeight(x,z)
  const y=tigerCourtLevel(ground)
  const {left,right,back,front}=tigerCourt
  const at=(x:number,z:number,height:number):Vertex=>{
    const [a,b]=tigerPoint(x,z)
    return [a,height,b]
  }
  const face=(a:Vertex,b:Vertex,c:Vertex,d:Vertex,tint:Color,kind:number,style=0)=>{
    const ax=new Vector3(...a),bx=new Vector3(...b)
    const n=new Vector3(...d).sub(ax).cross(bx.clone().sub(ax)).normalize()
    const wide=bx.distanceTo(ax),high=new Vector3(...d).distanceTo(ax)
    batch.quad(a,d,c,b,tint,[n.x,n.y,n.z],kind,style,high,wide)
  }
  const flat=(a:number,b:number,c:number,d:number,h:number,tint:Color,kind:number)=>
    batch.quad(at(a,c,h),at(b,c,h),at(b,d,h),at(a,d,h),tint,up,kind,0,b-a,d-c)
  const start=front-tigerStair.run,entry=tigerStair.left
  const wall=new Wall(batch,at(0,0,y),at(1,0,y),[Math.sin(tigerYaw),0,Math.cos(tigerYaw)],3)
  const edgeStone=new Color('#a8a49b'),seam=new Color('#585552'),vent=new Color('#726f65')
  // Inset cobbled apron with a dressed stone border, whole-width courses level at the top.
  flat(left,right,back,start,y,paving,8)
  flat(left,entry,start,front,y,paving,8)
  for(const d of [back+.3,start-.27])flat(left,right,d,d+.23,y+.009,granite,20)
  for(const x of [left+.28,right-.52])flat(x,x+.24,back,start,y+.01,granite,20)
  const n=tigerStair.count
  for(let j=1;j<=n;j++){
    const outer=front-(j-1)*tigerStair.run/n,inner=front-j*tigerStair.run/n
    const count=9
    for(let i=0;i<count;i++){
      const a=entry+(right-entry)*i/count,b=entry+(right-entry)*(i+1)/count
      const ah=tigerTread(a,j,ground),bh=tigerTread(b,j,ground)
      const al=tigerTread(a,j-1,ground),bl=tigerTread(b,j-1,ground)
      const tint=(i+j)%3?granite:paving
      batch.quad(at(a,inner,ah),at(b,inner,bh),at(b,outer,bh),at(a,outer,ah),tint,up,20)
      const normal:Normal=[Math.sin(tigerYaw),0,Math.cos(tigerYaw)]
      const low=j===1?.22:.002
      batch.quad(at(a,outer,al-low),at(b,outer,bl-low),at(b,outer,bh),at(a,outer,ah),course,normal,20)
      batch.quad(at(a,outer+.002,ah-.024),at(b,outer+.002,bh-.024),at(b,outer+.002,bh),at(a,outer+.002,ah),granite,normal,6)
    }
  }
  // The high left wing retains the terrace. A horizontal louvre faces the road.
  wall.fixture(left,entry,-1.95,.04,front-.32,front,seam)
  for(let i=0;i<11;i++){
    const a=left+(entry-left)*i/11,b=left+(entry-left)*(i+1)/11
    wall.fixture(a+.005,b-.005,-1.9,.056,front-.33,front+.02,edgeStone,20)
    wall.fixture(a+.002,b-.002,.056,.13,front-.385,front+.043,granite,20)
  }
  wall.fixture(entry-.31,entry,-1.12,.128,start,front,edgeStone,20)
  const l=left+.044,r=entry-1.28
  wall.fixture(l,r,-1.23,-.49,front+.02,front+.057,vent)
  for(let i=0;i<16;i++){
    const h=-.515-i*.045
    wall.fixture(l,r,h-.016,h,front+.057,front+.084,course)
  }
  for(let i=0;i<=7;i++){
    const u=l+(r-l)*i/7
    wall.fixture(u-.012,u+.012,-1.235,-.48,front+.06,front+.09,edgeStone)
  }
  // Side walls continue up to the cut hillside, with a cap above each bay.
  for(const [x,z,w,v] of [[left,front,left,back],[left,back,right,back],[right,back,right,front]]){
    const count=Math.ceil(Math.hypot(x-w,z-v)/.94)
    const atEdge=(f:number):[number,number]=>[x+(w-x)*f,z+(v-z)*f]
    for(let i=0;i<count;i++){
      const a=atEdge(i/count),b=atEdge((i+1)/count)
      const ga=ground(...tigerPoint(...a)),gb=ground(...tigerPoint(...b))
      const bottomA=Math.min(y-1.05,ga-.14),bottomB=Math.min(y-1.05,gb-.14)
      const topA=Math.max(ga+.065,y+.15),topB=Math.max(gb+.065,y+.15)
      for(const side of [false,true]){
        const p=at(...a,bottomA),q=at(...b,bottomB),m=at(...b,topB),k=at(...a,topA)
        if(side)face(p,q,m,k,retaining,21,9.38)
        else face(q,p,k,m,retaining,21,9.38)
      }
      const dx=(v-z)/count,dz=(x-w)/count
      const cap=(p:[number,number],h:number,s:number)=>at(p[0]+dx*s,p[1]+dz*s,h+.008)
      batch.quad(cap(a,topA,-.14),cap(a,topA,.14),cap(b,topB,.14),cap(b,topB,-.14),granite,up,20)
    }
  }
  const shrubs=['#334e22','#55702c','#416324'].map(c=>new Color(c))
  for(let i=0;i<20;i++){
    const x=left+.43+i*.81
    const h=ground(...tigerPoint(x,back))-y
    cluster(batch,at(x,back+.36,y+h*.47+.51),.93,Math.max(.72,h*.66+.37),.78,shrubs[i%3],8213+i)
  }
  const stoneBounds=tigerPlinth
  flat(stoneBounds.left,stoneBounds.right,stoneBounds.back,stoneBounds.front,y+.105,course,21)
  const shape=[
    [stoneBounds.left,stoneBounds.front,stoneBounds.right,stoneBounds.front],
    [stoneBounds.right,stoneBounds.front,stoneBounds.right,stoneBounds.back],
    [stoneBounds.right,stoneBounds.back,stoneBounds.left,stoneBounds.back],
    [stoneBounds.left,stoneBounds.back,stoneBounds.left,stoneBounds.front],
  ]
  const close=(x:number,z:number,t:number)=>{
    const center=(stoneBounds.left+stoneBounds.right)/2
    return at(x+(center-x)*t,z*(1-t),y+.095+stoneBounds.height*t*2.5)
  }
  for (const [x,z,w,v] of shape) {
    face(at(x,z,y-.09),at(w,v,y-.09),at(w,v,y+.095),at(x,z,y+.095),course,21,2.9)
    for (const [row,t] of [0,.142,.30].entries()) {
      const next=[.142,.30,.40][row]
      const count=Math.round(Math.hypot(x-w,z-v)/(.73+row*.12))
      const breaks=[0,...Array.from({length:count-1},(_,i)=>(i+1+(row%2 ? .29 : -.1))/count),1]
      for (let i=1;i<breaks.length;i++) {
        const a=breaks[i-1]+(i>1 ? .001 : 0),b=breaks[i]-(i<breaks.length-1 ? .001 : 0)
        const pigment=granite.clone().multiplyScalar(.95+((i*5+row*2)%7)*.016)
        face(close(x+(w-x)*a,z+(v-z)*a,t),close(x+(w-x)*b,z+(v-z)*b,t),
          close(x+(w-x)*b,z+(v-z)*b,next-.003),close(x+(w-x)*a,z+(v-z)*a,next-.003),pigment,21,2.9)
      }
    }
  }
  const rim=.40
  const mid=(stoneBounds.left+stoneBounds.right)*.5
  flat(stoneBounds.left+(mid-stoneBounds.left)*rim,stoneBounds.right+(mid-stoneBounds.right)*rim,
    stoneBounds.back*(1-rim),stoneBounds.front*(1-rim),y+.571,granite,21)
  // The reclining figures rest on an offset low stone slab.
  flat(-3.51,-1.23,-.55,1.11,y+.493,granite,21)
  face(at(-3.51,1.11,y+.18),at(-1.23,1.11,y+.18),at(-1.23,1.11,y+.493),at(-3.51,1.11,y+.493),course,21,2.9)
  for (let i=0;i<16;i++) {
    const a=i*Math.PI/8,b=(i+1)*Math.PI/8
    const ring=(t:number,r:number,h:number)=>at(.38+r*Math.cos(t),r*Math.sin(t),y+h)
    face(ring(a,.58,.56),ring(b,.58,.56),ring(b,.49,.711),ring(a,.49,.711),granite,21,2.9)
  }
  const sign=(x:number,z:number)=>at(x,z,y+.105+(.4*(1-z/stoneBounds.front))*.48*2.5)
  face(sign(.882,1.202),sign(1.428,1.202),sign(1.428,.962),sign(.882,.962),bronze,6)
}
