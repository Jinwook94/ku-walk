import { Color } from 'three'
import type { Geography } from './geo'
import type { GeometryBatch, Normal, Vertex } from './meshes'
import { poscoCrossings, poscoStreet, poscoStreetPoint as at } from './ku-posco-west-layout'
import { kuRoadAsphalt, kuRoadPaint, kuSidewalkPavers } from './ku-street-materials'

type Pave=(outline:[number,number][],lift:number,color:Color,kind:number)=>void
const up:Normal=[0,1,0]
const asphalt=new Color('#918b84'),white=new Color('#e8e4d9'),curb=new Color('#b8b6af')
const rose=new Color('#ac7772'),sand=new Color('#ceb48d'),yellow=new Color('#eab633')
const cover=new Color('#72564a'),rim=new Color('#514a44')

export function drawPoscoStreet(batch:GeometryBatch,geo:Geography,pave:Pave,legend:number) {
  const {start,end,edge,left,right,road,walk}=poscoStreet
  const rect=(a:number,b:number,l:number,r:number,h=road+.013,color=white,kind=kuRoadPaint)=>
    pave([at(a,l),at(a,r),at(b,r),at(b,l)],h,color,kind)
  const vertex=(s:number,u:number,h:number):Vertex=>{
    const [x,z]=at(s,u)
    return [x,geo.meshHeight(x,z)+h,z]
  }
  rect(start,end,-edge,edge,road,asphalt,kuRoadAsphalt)
  rect(start,end,left,-edge,walk,sand,kuSidewalkPavers)
  rect(start,end,edge,right,walk,rose,kuSidewalkPavers)
  for(let s=start;s<end-1;s+=1.2) {
    for(const u of [4.22,5.56]) {
      const f=s+(u<5 ? .12 : .71)
      rect(f,f+.22,u,u+.22,walk+.009,sand,kuSidewalkPavers)
    }
    for(let i=0;i<3;i++) {
      const a=s+(i%2)*.59
      rect(a,a+.58,left+i*.74,left+(i+1)*.74,walk+.008,rose,kuSidewalkPavers)
    }
  }
  for(const side of [-1,1]) {
    const u=side*edge
    rect(start,end,u-side*.28,u-side*.16)
    const [x,z]=at(0,-side),[ox,oz]=at(0,0)
    for(let s=start;s<end;s++) {
      batch.quad(vertex(s,u,road),vertex(s+1,u,road),vertex(s+1,u,walk),vertex(s,u,walk),curb,[x-ox,0,z-oz],6)
      rect(s,s+.99,u,u+side*.16,walk+.012,curb,6)
    }
  }
  for(const s of poscoCrossings) {
    for(let i=-4;i<=4;i++) rect(s-1.86,s+1.86,i*.69-.18,i*.69+.18)
    for(const side of [-1,1]) {
      rect(s-1.86,s+1.86,side*3.61,side*3.95,walk+.02,yellow,9)
      rect(s-.16,s+.16,side*3.95,side*5.33,walk+.02,yellow,9)
    }
    rect(s-3.42,s-3.14,-3.05,3.05)
  }
  // Reuse the four painted glyphs in the campus atlas in two stacked rows per lane.
  for(const s of [-15.8,10.2]) for(const u of [-1.51,1.51]) {
    for(let row=0;row<2;row++) for(let i=0;i<4;i++) for(let j=0;j<4;j++) {
      const point=(x:number,y:number)=>vertex(s+row*2.32+y*2.24,u+(x-.5)*2.13,road+.028)
      const x=i/4,y=j/4,b=x+.25,t=y+.25,l=(row+x)/2,r=(row+b)/2
      const a=point(x,y),p=point(b,y),q=point(b,t),d=point(x,t)
      batch.tri(a,p,q,white,up,15,legend,[[l,y],[r,y],[r,t]])
      batch.tri(a,q,d,white,up,15,legend,[[l,y],[r,t],[l,t]])
    }
    rect(s+5.1,s+7.9,u-.105,u+.105)
    pave([at(s+7.74,u-.42),at(s+7.74,u+.42),at(s+8.82,u)],road+.013,white,kuRoadPaint)
  }
  for(const [s,u] of [[3.44,-.41],[5.47,.28]]) {
    for(const [radius,h,color] of [[.34,.023,rim],[.30,.03,cover]] as const) {
      pave(Array.from({length:20},(_,i)=>at(s+radius*Math.sin(i*Math.PI/10),u+radius*Math.cos(i*Math.PI/10))),road+h,color,6)
    }
  }
}
