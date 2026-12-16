import { Color } from 'three'
import type { Geography } from './geo'
import type { GeometryBatch, Normal, Vertex } from './meshes'
import { tube } from './traffic-fixtures'
import { campusWorld } from './ku-campus-layout'
import { eastVerge } from './ku-plaza-east-layout'
import { kuRoadAsphalt, kuRoadPaint, kuSidewalkPavers } from './ku-street-materials'

const steel=new Color('#979a95'),cap=new Color('#e6bd4c'),dark=new Color('#575850')
const stone=new Color('#aaa8a0'),brick=new Color('#987969'),cream=new Color('#c5bdb0')
const asphalt=new Color('#958e86'),white=new Color('#e2ddd2'),leaf=new Color('#52652b')
type Pave=(outline:[number,number][],lift:number,tint:Color,kind:number)=>void

export function drawEastVerge(batch:GeometryBatch,geo:Geography,pave:Pave) {
  const {start,end,rail,bed,back,walk,road}=eastVerge
  const rect=(a:number,b:number,c:number,d:number,lift:number,tint:Color,kind:number)=>
    pave([campusWorld(a,c),campusWorld(b,c),campusWorld(b,d),campusWorld(a,d)],lift,tint,kind)
  const point=(u:number,v:number,h:number):Vertex=>{
    const [x,z]=campusWorld(u,v)
    return [x,geo.meshHeight(x,z)+h,z]
  }
  rect(start,end,19.55,rail-.11,road,asphalt,kuRoadAsphalt)
  rect(start,end,rail-.46,rail-.35,road+.012,white,kuRoadPaint)
  rect(start,end,rail-.11,bed,walk,brick,kuSidewalkPavers)
  rect(start,end,rail+.12,rail+.55,walk+.008,cream,6)
  rect(start,end,bed-.53,bed,walk+.008,cream,6)
  const [ox,oz]=campusWorld(0,0),[nx,nz]=campusWorld(0,-1)
  for(let u=start;u<end-.01;u+=.75) {
    const f=rail-.11
    rect(u,u+.741,f,rail+.12,walk+.015,stone,6)
    batch.quad(point(u,f,road),point(u+.75,f,road),point(u+.75,f,walk+.015),point(u,f,walk+.015),stone,[nx-ox,0,nz-oz],6)
  }
  for(let i=0;i<=12;i++) {
    const u=start+1.5*i
    const at=(h:number)=>point(u,rail,walk+h)
    tube(batch,at(0),at(.925),.048,steel,.048,10)
    tube(batch,at(.925),at(.943),.053,dark,.053,10)
    tube(batch,at(.943),at(.982),.05,cap,.05,10)
    tube(batch,at(.982),at(1),.052,steel,.042,10)
    if(i<12) for(const h of [.19,.525,.86])
      tube(batch,at(h),point(u+1.5,rail,walk+h),.019,steel,.019,8)
  }
  // Rounded hedge rows use the campus foliage shader, with a staggered crown.
  for(let row=0;row<3;row++) {
    const center=bed+.5+row*.96
    const sample=(u:number,t:number)=>{
      const ripple=.041*Math.sin(u*7+row)+.026*Math.cos(u*19+t)
      const v=center-(.58+ripple)*Math.cos(t)
      const h=.17+(.8+ripple)*Math.sin(t)**.64
      const normal:Normal=[(nx-ox)*Math.cos(t),Math.sin(t),(nz-oz)*Math.cos(t)]
      return {p:point(u,v,h),normal}
    }
    for(let i=0;i<90;i++) for(let j=0;j<8;j++) {
      const u=start+.3+i*.19,t=j*Math.PI/8,k=(j+1)*Math.PI/8
      const a=sample(u,t),b=sample(u+.19,t),c=sample(u+.19,k),d=sample(u,k)
      batch.quad(a.p,b.p,c.p,d.p,leaf,[a.normal,b.normal,c.normal,d.normal],71)
    }
  }
  rect(start+.3,end-.6,bed,back,.18,dark,0)
}
