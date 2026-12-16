import { Color } from 'three'
import type { Geography } from './geo'
import type { GeometryBatch, Normal, Vertex } from './meshes'
import { drawPrunedPine } from './pruned-pines'
import { kuRoadAsphalt, kuRoadPaint, kuSidewalkPavers } from './ku-street-materials'
import { lawCrossing, lawCrossingLift, lawLibraryPines, lawRoadLabel, lawRoadPaint, lawStreet, lawStreetEndBlend, lawStreetLift, lawStreetLocal, lawStreetPoint, lawWalkLift } from './ku-law-road-layout'

type Point = [number,number]
type PaintSurface = (outline:Point[],lift:number|((x:number,z:number)=>number),color:Color,kind:number)=>void

const asphalt = new Color('#918d83')
const slab = new Color('#b0afa9')
const curb = new Color('#8a8984')
const paving = new Color('#adaca7')
const shoulder = new Color('#aaa294')
const zebra = new Color('#e4e0d5')
const yellow = new Color('#e1b432')
const drain = new Color('#50514b')
const iron = new Color('#383c3b')
const dirt = new Color('#767358')
const up:Normal = [0,1,0]

function shape(a:number,b:number,from:number,to:number) {
  return [[from,a],[from,b],[to,b],[to,a]] as Point[]
}

// Trim the diagonal hazard bars at the curb without extending paint onto the sidewalk.
function clipAcross(points:Point[],edge:number,side:number) {
  const inside=([,u]:Point)=>side*(u-edge)>=0
  return points.flatMap((b,i)=>{
    const a=points[(i+points.length-1)%points.length]
    if(inside(a)===inside(b)) return inside(b) ? [b] : []
    const t=(edge-a[1])/(b[1]-a[1])
    const boundary:Point=[a[0]+(b[0]-a[0])*t,edge]
    return inside(b) ? [boundary,b] : [boundary]
  })
}

export function drawLawStreet(batch:GeometryBatch,geo:Geography,paintSurface:PaintSurface,labelIndex:number) {
  const {start,end,edge,left,right,roadHeight}=lawStreet
  const crossing=lawCrossing
  const ground=(s:number,u:number)=>geo.meshHeight(...lawStreetPoint(s,u))
  const point=(s:number,u:number,offset=0):Vertex=>{
    const [x,z]=lawStreetPoint(s,u)
    return [x,geo.meshHeight(x,z)+(lawStreetLift(x,z) ?? 0)+offset,z]
  }
  const fill=(outline:Point[],height:number|((x:number,z:number)=>number),color:Color,kind=4)=>
    paintSurface(outline.map(([s,u])=>lawStreetPoint(s,u)),height,color,kind)
  const paint=(outline:Point[],color=zebra,offset=.011,kind=kuRoadPaint)=>
    fill(outline,(x,z)=>(lawStreetLift(x,z) ?? roadHeight)+offset,color,kind)
  const road=(from:number,to:number,color:Color,kind:number)=>paint(shape(-edge,edge,from,to),color,0,kind)

  road(start,crossing.start,asphalt,kuRoadAsphalt)
  road(crossing.end,end,asphalt,kuRoadAsphalt)
  for(const [a,b] of [[left,-edge],[edge,right]]) {
    for(const [from,to] of [[start,start+2], [start+2,-29.8],[-29.8,-28.7],[-28.7,-13.6],[-13.6,-12.5],[-12.5,end-2],[end-2,end]]) {
      const lift=(x:number,z:number)=>{
        const [s,u]=lawStreetLocal(x,z)
        return roadHeight+(lawWalkLift(s,u)-roadHeight)*lawStreetEndBlend(s)
      }
      fill(shape(a,b,from,to),lift,paving,kuSidewalkPavers)
    }
  }
  for(const [from,to] of [[crossing.start,crossing.firstLanding],[crossing.secondLanding,crossing.end]]) {
    road(from,to,zebra,kuSidewalkPavers)
    for(let i=-3;i<=3;i++) {
      const a=i*.80-.33,b=a+.455
      const stripe=clipAcross(clipAcross([[from,a],[from,b],[to,b+.49],[to,a+.49]],-edge,1),edge,-1)
      paint(stripe,yellow,.009)
    }
  }
  road(crossing.firstLanding,crossing.secondLanding,slab,kuSidewalkPavers)
  for(let step=0;step<5;step++) {
    const u=-1.73+step*.855
    for(const [from,to] of [[crossing.firstLanding+.05,1.40],[1.84,crossing.secondLanding-.049]]) {
      paint(shape(u-.193,u+.193,from,to))
    }
  }

  for(const side of [-1,1]) {
    const inner=side*edge, outer=side*(edge+.15), inset=side*(edge-.22)
    for(const [from,to] of [[start+1.4,crossing.start],[crossing.end,end-1.4]]) {
      fill(shape(Math.min(inner,inset),Math.max(inner,inset),from,to),roadHeight+.005,shoulder,4)
      const breaks=side<0 ? [lawRoadPaint.edgeBreak[0],lawRoadPaint.edgeBreak[1]] : []
      const cuts=[from,...breaks.filter(k=>k>from&&k<to),to]
      for(let i=1;i<cuts.length;i++) {
        const a=cuts[i-1],b=cuts[i],mid=(a+b)*.5
        const dashed=breaks.length && mid>breaks[0] && mid<breaks[1]
        const stripe=(p:number,q:number)=>paint(shape(inset-.057,inset+.057,p,q))
        if(!dashed) stripe(a,b)
        else for(let s=a+.17;s<b-.20;s+=1.56) stripe(s,Math.min(b,s+.65))
      }
    }
    for(let s=start+1.4;s<end-1.4;s+=.66) {
      const next=s+.66,mid=(s+next)*.5
      if(mid>=crossing.start-.23 && mid<=crossing.end+.23) continue
      const innerPoint=(d:number,raised:boolean):Vertex=>{
        const [x,z]=lawStreetPoint(d,inner)
        return [x,geo.meshHeight(x,z)+(raised ? lawWalkLift(d,side*(edge+.11)) : lawCrossingLift(d)),z]
      }
      const a=innerPoint(s,false),b=innerPoint(next,false),c=innerPoint(next,true),d=innerPoint(s,true)
      const [nx,nz]=lawStreetPoint(0,side),[ox,oz]=lawStreetPoint(0,0)
      batch.quad(a,b,c,d,curb,[ox-nx,0,oz-nz],6)
      batch.quad(d,c,point(next,outer,.005),point(s,outer,.005),curb,up,8,.66,.15)
    }
    for(const station of [-21.17,-3.72,6.62]) {
      const a=side*(edge-.19),b=side*(edge+.087)
      paint(shape(Math.min(a,b),Math.max(a,b),station-.31,station+.31),drain,.012,6)
      for(let i=0;i<7;i++) paint(shape(Math.min(a,b)+.019,Math.max(a,b)-.019,station-.279+i*.081,station-.251+i*.081),iron,.018,6)
    }
  }

  const {stop,arrow,text,diamond}=lawRoadPaint
  paint(shape(-edge+.28,edge-.28,stop-.115,stop+.115))
  paint(shape(-.125,.125,arrow[0],arrow[1]-.68))
  paint([[arrow[1]-.83,-.35],[arrow[1]-.83,.35],[arrow[1],0]])
  const diamondPoints=(start:number,end:number,edge:number):Point[]=>[[start,0],[(start+end)*.5,-edge],[end,0],[(start+end)*.5,edge]]
  const outer=diamondPoints(...diamond,.84),inner=diamondPoints(diamond[0]+.54,diamond[1]-.54,.57)
  for(let i=0;i<4;i++) {
    const j=(i+1)%4
    paint([outer[i],outer[j],inner[j],inner[i]])
  }
  const half=lawRoadLabel.width*.5
  const letterVertex=(x:number,y:number)=>point(text[0]+(text[1]-text[0])*y,lawRoadLabel.width*x-half,.023)
  for(let row=0;row<6;row++) for(let col=0;col<8;col++) {
    const x=col/8,y=row/6,b=(col+1)/8,t=(row+1)/6
    const a=letterVertex(x,y),p=letterVertex(b,y),q=letterVertex(b,t),d=letterVertex(x,t)
    batch.tri(a,p,q,zebra,up,15,labelIndex,[[x,y],[b,y],[b,t]])
    batch.tri(a,q,d,zebra,up,15,labelIndex,[[x,y],[b,t],[x,t]])
  }

  fill(shape(4.98,6.22,-31.9,-6.71),.143,dirt,0)
  for(const [index,[s,u,h]] of lawLibraryPines.entries()) {
    const [x,z]=lawStreetPoint(s,u)
    drawPrunedPine(batch,[x,ground(s,u)+.155,z],h,index)
  }
}
