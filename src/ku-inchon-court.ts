import { Color } from 'three'
import { inchonRockPavingClearance } from './ku-inchon-rock-layout'
import type { Geography } from './geo'
import type { GeometryBatch, Normal, Vertex } from './meshes'
import {
  inchonCourtCurb, inchonCourtHeight, inchonCourtPaving, inchonCourtPoint, inchonCourtSpan,
  inchonFountains,
} from './ku-inchon-court-layout'

const up:Normal=[0,1,0]
const cobble=new Color('#a19680')
const blocks=new Color('#a7a5a5')
const curb=new Color('#b0aba1')
const gutter=new Color('#a29a8a')
const slab=new Color('#b0aaa0')
const floorStone=new Color('#736c59')
const blueLining=new Color('#69a8bd')
const blueShadow=new Color('#518fa7')
const coping=new Color('#a6a293')
const hedge=new Color('#4e652a')
const dryStone=new Color('#aa7845')
const dryCap=new Color('#82715b')
const bronze=new Color('#5f7165')
const pavingKind=70, hedgeKind=71

function courtPaver(batch:GeometryBatch,quad:[Vertex,Vertex,Vertex,Vertex],tint:Color,kind:number,style:number,depth:number) {
  const clear=([x,,z]:Vertex)=>inchonRockPavingClearance(x,z)
  const distances=quad.map(clear)
  if(distances.every(d=>d>=0)) {
    batch.quad(...quad,tint,up,kind,style,.56,depth)
    return
  }
  if(distances.every(d=>d<0)) return
  const points:Vertex[]=[]
  for(let i=0;i<quad.length;i++) {
    const j=(i+1)%quad.length
    const a=quad[i],b=quad[j],start=distances[i],end=distances[j]
    if(start>=0) points.push(a)
    if((start<0)===(end<0)) continue
    const f=start/(start-end)
    points.push([a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f,a[2]+(b[2]-a[2])*f])
  }
  for(let i=1;i+1<points.length;i++) batch.tri(points[0],points[i],points[i+1],tint,up,kind,style)
}

function drawLoop(batch:GeometryBatch,terrain:(x:number,z:number)=>number) {
  const half=inchonCourtSpan*.5
  const point=(u:number,d:number,lift=0):Vertex=>{
    const [x,z]=inchonCourtPoint(u,d)
    return [x,(inchonCourtHeight(x,z,terrain) ?? terrain(x,z))+lift,z]
  }
  // Split the capsule into equal-angle ends and a rectangular middle.
  const edge=(index:number,r:number):[number,number]=>{
    if(index<=36) {
      const a=Math.PI*(.5+index/36)
      return [Math.cos(a)*r,Math.sin(a)*r]
    }
    if(index<=56) return [inchonCourtSpan*(index-36)/20,-r]
    if(index<=92) {
      const a=Math.PI*(-.5+(index-56)/36)
      return [inchonCourtSpan+Math.cos(a)*r,Math.sin(a)*r]
    }
    return [inchonCourtSpan*(112-index)/20,r]
  }
  const basinEdge=(index:number)=>{
    const south=inchonFountains[0].radius+.20,north=inchonFountains[1].radius+.20
    if(index<=36) return south
    if(index>=56 && index<=92) return north
    const [u]=edge(index,0)
    return Math.sqrt(Math.max(0,south*south-u*u,north*north-(u-inchonCourtSpan)**2))
  }
  for(let i=0;i<112;i++) {
    for(const [start,end,color,kind,style] of [
      [0,inchonCourtCurb-.14,cobble,pavingKind,0],
      [inchonCourtCurb-.14,inchonCourtCurb,curb,21,1],
      [inchonCourtCurb,inchonCourtCurb+.61,gutter,21,1],
      [inchonCourtCurb+.61,inchonCourtPaving,blocks,pavingKind,1],
    ] as const) {
      const rows=Math.ceil((end-start)/.67)
      for(let j=0;j<rows;j++) {
        const from=kind===pavingKind && style===0?basinEdge(i):start
        const next=kind===pavingKind && style===0?basinEdge(i+1):start
        const a=edge(i,from+(end-from)*j/rows),b=edge(i+1,next+(end-next)*j/rows)
        const c=edge(i+1,next+(end-next)*(j+1)/rows),d=edge(i,from+(end-from)*(j+1)/rows)
        courtPaver(batch,[point(...a),point(...b),point(...c),point(...d)],color,kind,style,(end-start)/rows)
      }
    }
    const [u,d]=edge(i,inchonCourtCurb),[v,e]=edge(i+1,inchonCourtCurb)
    const a=point(u,d,-.087),b=point(v,e,-.087),m=point(u,d),n=point(v,e)
    const dx=b[0]-a[0],dz=b[2]-a[2],len=Math.hypot(dx,dz)
    batch.quad(a,b,n,m,curb,[dz/len,0,-dx/len],21,1,len,.088)
  }

  for(let v=-6.25;v<6.25;v+=.63) {
    for(const [a,b] of [[half-1.05,half],[half,half+1.05]]) {
      batch.quad(point(a,v,.022),point(a,v+.63,.022),point(b,v+.63,.022),point(b,v,.022),slab,up,69,0,b-a,.63)
    }
  }
}

function drawBasin(batch:GeometryBatch,terrain:(x:number,z:number)=>number,plan:typeof inchonFountains[number]) {
  const [x,z]=plan.center
  const radius=plan.radius
  const rim=terrain(x,z)+.27
  const sections=96
  const polar=(a:number,r:number,y:number):Vertex=>[x+Math.cos(a)*r,y,z+Math.sin(a)*r]
  const grade=(a:number,r:number)=> {
    const [px,,pz]=polar(a,r,0)
    return inchonCourtHeight(px,pz,terrain) ?? terrain(px,pz)
  }
  const level=(a:number,r:number,h:number)=>polar(a,r,rim+h)
  for(let i=0;i<sections;i++) {
    const a=i*2*Math.PI/sections,b=(i+1)*2*Math.PI/sections,m=(a+b)*.5
    const nx=Math.cos(m),nz=Math.sin(m)
    const outward:Normal=[nx,0,nz],inward:Normal=[-nx,0,-nz]
    const arc=(r:number)=>(b-a)*r
    const band=(lo:number,hi:number,h:number,tint:Color,kind:number,style=0)=>{
      batch.quad(level(a,lo,h),level(b,lo,h),level(b,hi,h),level(a,hi,h),tint,up,kind,style,arc(hi),hi-lo)
    }
    const wall=(r:number,lo:number,hi:number,tint:Color,normal:Normal,kind:number,style=0)=>{
      batch.quad(level(b,r,lo),level(a,r,lo),level(a,r,hi),level(b,r,hi),tint,normal,kind,style,arc(r),hi-lo)
    }
    const outer=radius+.23,inner=radius-.095
    wall(outer,-.30,0,coping,outward,21)
    band(inner,outer,0,coping,21)
    wall(inner,-.43,0,blueLining,inward,69,.3)
    wall(inner,-.47,-.43,blueShadow,inward,6)
    batch.tri(level(0,0,-.47),level(b,inner,-.47),level(a,inner,-.47),floorStone,up,69,0,
      [[x,z],[x+Math.cos(b)*inner,z+Math.sin(b)*inner],[x+Math.cos(a)*inner,z+Math.sin(a)*inner]])

    if(i%4===0) {
      const p=polar(m,radius-.30,rim-.46)
      const q=polar(m,radius-.30,rim-.31)
      const size=.025
      batch.quad([p[0]-size,p[1],p[2]],[p[0]+size,p[1],p[2]],[q[0]+size,q[1],q[2]],[q[0]-size,q[1],q[2]],bronze,[0,0,1],6)
      batch.quad([p[0],p[1],p[2]+size],[p[0],p[1],p[2]-size],[q[0],q[1],q[2]-size],[q[0],q[1],q[2]+size],bronze,[1,0,0],6)
    }
    if(plan.tiered) {
      for(const [r,lo,hi] of [[3.25,-.46,.01],[2.76,.01,.36],[2.18,.36,.73],[1.56,.73,1.12],[.99,1.12,1.47]]) {
        wall(r,lo,hi,dryStone,outward,68)
        band(r-.54,r+.033,hi,dryCap,21)
        wall(r+.033,hi-.038,hi,dryCap,outward,21)
      }
      batch.tri(level(0,0,1.47),level(b,.47,1.47),level(a,.47,1.47),dryCap,up,21)
    }

    const innerLeaf=outer+.12
    const leaf=(angle:number,t:number):Vertex=>{
      const r=innerLeaf+(plan.hedge-innerLeaf)*(.5-.5*Math.cos(t))
      const h=.641*Math.sin(t)**.73
      const ripple=Math.sin(angle*22+.41)*.012+Math.sin(angle*9.0)*.016
      return polar(angle,r+ripple,grade(angle,r)+h+ripple)
    }
    const normal=(angle:number,t:number):Normal=>[-Math.cos(angle)*Math.cos(t),Math.sin(t),-Math.sin(angle)*Math.cos(t)]
    for(let j=0;j<10;j++) {
      const t=Math.PI*j/10,k=Math.PI*(j+1)/10
      batch.quad(leaf(a,t),leaf(b,t),leaf(b,k),leaf(a,k),hedge,
        [normal(a,t),normal(b,t),normal(b,k),normal(a,k)],hedgeKind)
    }
  }
}

export function drawInchonCourt(batch:GeometryBatch,geo:Geography) {
  const terrain=(x:number,z:number)=>geo.meshHeight(x,z)
  drawLoop(batch,terrain)
  for(const plan of inchonFountains) drawBasin(batch,terrain,plan)
}
