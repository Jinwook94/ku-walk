import { Color } from 'three'
import type { Geography } from './geo'
import type { GeometryBatch, Normal, Vertex } from './meshes'
import { kuCampusBlockPavers, kuRoadAsphalt, kuRoadPaint } from './ku-street-materials'
import { kuOldLawPoint, librarySidewalk, oldLawApproachJoin, oldLawRaisedCrossing, oldLawStreet, oldLawStreetPoint as point } from './ku-old-law-layout'
import { drawOldLawCrossing } from './ku-old-law-crossing'

type Point = [number,number]
type Pave = (outline:Point[],lift:number,tint:Color,kind:number)=>void

const asphalt=new Color('#85817d')
const pavers=new Color('#a6a5a1')
const gutter=new Color('#9a9180')
const white=new Color('#e8e5d8')
const signWhite=new Color('#ffffff')
const drain=new Color('#404244')
const iron=new Color('#6a6961')
const up:Normal=[0,1,0]

export function drawOldLawStreet(batch:GeometryBatch,geo:Geography,pave:Pave,legend:number) {
  const {south,north,halfWidth,roadLift}=oldLawStreet
  const bump=oldLawRaisedCrossing
  const left=-halfWidth,right=halfWidth
  const paintLift=roadLift+.014
  const ground=(p:Point,lift:number):Vertex=>[p[0],geo.meshHeight(...p)+lift,p[1]]
  const paint=(outline:Point[],tint=white)=>pave(outline.map(([u,d])=>point(u,d)),paintLift,tint,kuRoadPaint)
  const strip=(a:number,b:number,l:number,r:number,lift:number,tint:Color,kind:number)=>
    pave([point(a,l),point(b,l),point(b,r),point(a,r)],lift,tint,kind)

  strip(south,oldLawApproachJoin,left-.10,right+.10,roadLift,asphalt,kuRoadAsphalt)
  strip(oldLawApproachJoin,bump.south,left-.10,right+.10,roadLift,asphalt,kuRoadAsphalt)
  strip(bump.north,north,left-.10,right+.10,roadLift,asphalt,kuRoadAsphalt)
  for(const [a,b] of [[south,oldLawApproachJoin],[oldLawApproachJoin,north]] as const) {
    strip(a,b,right+.098,librarySidewalk.curb,roadLift,gutter,kuRoadAsphalt)
    strip(a,b,librarySidewalk.curb,librarySidewalk.edge,roadLift+librarySidewalk.lift,pavers,kuCampusBlockPavers)
  }
  // The pavement against the law building meets the new curb without covering the lane.
  strip(south,oldLawApproachJoin,-3.67,left,roadLift+.046,pavers,kuCampusBlockPavers)
  pave([kuOldLawPoint(oldLawApproachJoin,9.32),kuOldLawPoint(22.4,8.53),kuOldLawPoint(north,7.81),
    point(north,left),point(oldLawApproachJoin,left)],roadLift+.046,pavers,kuCampusBlockPavers)

  for(const across of [left,librarySidewalk.curb]) {
    for(let u=south;u<north-.01;u+=.53) {
      const v=Math.min(north,u+.53),a=point(u,across),b=point(v,across)
      if (u<bump.north && v>bump.south) continue
      const dx=b[0]-a[0],dz=b[1]-a[1],span=Math.hypot(dx,dz)
      const height=roadLift+.053,at=(p:Point,lift:number)=>ground(p,lift)
      if(across<0) batch.quad(at(b,roadLift),at(a,roadLift),at(a,height),at(b,height),
        pavers,[dz/span,0,-dx/span],21)
      else batch.quad(at(a,roadLift),at(b,roadLift),at(b,height),at(a,height),
        pavers,[-dz/span,0,dx/span],21)
    }
  }
  const edge=(a:number,b:number,d:number)=>strip(a,b,d-.048,d+.048,paintLift,white,kuRoadPaint)
  edge(bump.north,north,right-.071)
  edge(bump.north,20.94,left+.077)
  for(let u=21.82;u<north-.06;u+=1.46) edge(u,Math.min(u+.74,north),left+.077)

  const diamondCenter=25.18,near=28.0,far=22.62
  const outside:Point[]=[[near,0],[diamondCenter,.72],[far,0],[diamondCenter,-.72]]
  const inside:Point[]=[[near-.62,0],[diamondCenter,.54],[far+.60,0],[diamondCenter,-.54]]
  for(let i=0;i<outside.length;i++) {
    const next=(i+1)%outside.length
    paint([outside[i],outside[next],inside[next],inside[i]])
  }
  strip(15.40,17.50,-.077,.077,paintLift,white,kuRoadPaint)
  paint([[15.43,-.255],[15.43,.255],[14.28,0]])
  strip(10.33,10.49,left+.075,right-.075,paintLift,white,kuRoadPaint)

  const text=(u:number,d:number)=>ground(point(u,d),paintLift+.005)
  batch.quad(text(21.86,-1.69),text(21.86,1.66),text(19.63,1.66),text(19.63,-1.69),
    signWhite,up,15,legend,1,1)

  drawOldLawCrossing(batch,geo,pave)

  for(const [u,d] of [[7.94,left+.15],[7.94,right+.20],[28.66,left-.01]]) {
    strip(u-.27,u+.27,d-.19,d+.19,paintLift,drain,6)
    for(let bar=-.20;bar<.22;bar+=.068) strip(u+bar,u+bar+.015,d-.165,d+.165,paintLift+.006,iron,6)
  }
}
