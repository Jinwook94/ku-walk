import { Color } from 'three'
import type { Geography } from './geo'
import { kuOldLawPoint, librarySidewalk, oldLawApproachJoin, oldLawCrossingEdges, oldLawCrossingShoulders, oldLawRaisedCrossing, oldLawRoadRise, oldLawStreet, oldLawStreetPoint } from './ku-old-law-layout'
import { kuCrossingPavers, kuSidewalkPavers, kuTactileDots, kuTactileGuide } from './ku-street-materials'
import type { GeometryBatch, Normal, Vertex } from './meshes'

type Point = [number,number]
type Pave = (outline:Point[],lift:number,tint:Color,kind:number)=>void

const gray = new Color('#8a8885')
const stone = new Color('#999895')
const white = new Color('#e2dfd5')
const yellow = new Color('#dcab31')
const tactile = new Color('#d8a53b')

export function drawOldLawCrossing(batch:GeometryBatch,geo:Geography,pave:Pave) {
  const {south,southCrest,northCrest,north}=oldLawRaisedCrossing
  const {roadLift}=oldLawStreet
  const at=(u:number,d:number,lift:number):Vertex=>{
    const [x,z]=oldLawStreetPoint(u,d)
    return [x,geo.meshHeight(x,z)+lift,z]
  }
  function band(a:number,b:number,edge:(u:number)=>readonly [number,number],tint:Color,offset=0,kind=kuCrossingPavers) {
    const span=Math.ceil((b-a)/.34)
    for(let i=0;i<span;i++) {
      const from=a+(b-a)*i/span, to=a+(b-a)*(i+1)/span
      const [l,r]=edge(from), [m,n]=edge(to)
      if (r-l+n-m<.002) continue
      const near=roadLift+oldLawRoadRise(from)+offset, far=roadLift+oldLawRoadRise(to)+offset
      const step=(far-near)/(to-from)
      const p=oldLawStreetPoint(from,0),q=oldLawStreetPoint(to,0)
      const length=Math.hypot(q[0]-p[0],q[1]-p[1],far-near)
      const normal:Normal=[-step*(q[0]-p[0])/length,(to-from)/length,-step*(q[1]-p[1])/length]
      batch.quad(at(from,l,near),at(to,m,far),at(to,n,far),at(from,r,near),tint,normal,kind)
    }
  }

  for (const [start,end] of [[south,southCrest],[southCrest,northCrest],[northCrest,north]] as const) {
    band(start,end,oldLawCrossingEdges,gray)
    const segments=Math.ceil((end-start)/.32)
    for(let i=0;i<segments;i++) {
      const a=start+(end-start)*i/segments,b=start+(end-start)*(i+1)/segments
      const [l,r]=oldLawCrossingEdges(a),[m,n]=oldLawCrossingEdges(b)
      const [w1,e1]=oldLawCrossingShoulders(a),[w2,e2]=oldLawCrossingShoulders(b)
      const topA=roadLift+oldLawRoadRise(a)+.004,topB=roadLift+oldLawRoadRise(b)+.004
      const west=roadLift+.050,east=roadLift+librarySidewalk.lift+.004
      batch.quad(at(a,w1,west),at(b,w2,west),at(b,m,topB),at(a,l,topA),stone,[0,1,0],kuSidewalkPavers)
      batch.quad(at(a,r,topA),at(b,n,topB),at(b,e2,east),at(a,e1,east),stone,[0,1,0],kuSidewalkPavers)
    }
  }
  // The paint extends over the same alternating grooved tiles as the gray paving.
  for(const [a,b,slant] of [[south,southCrest,.39],[northCrest,north,-.35]] as const) {
    for(let i=0;i<12;i++) {
      band(a,b,u=>{
        const [left,right]=oldLawCrossingEdges(u)
        const stripe=-3.78+i*.61+(u-a)*slant
        const clamp=(d:number)=>Math.max(left+.04,Math.min(right-.04,d))
        return [clamp(stripe),clamp(stripe+.61)]
      },i%2===0 ? yellow : white,.010)
    }
  }
  for(const [a,b] of [[southCrest+.13,-.32],[.39,northCrest-.15]] as const) {
    for(let i=0;i<5;i++) {
      const d=-3.02+i*1.115
      band(a,b,()=>[d,d+.49],white,.012)
    }
  }
  for(const [edge,side] of [[0,1],[1,-1]] as const) {
    band(southCrest,northCrest,u=>{
      const d=oldLawCrossingEdges(u)[edge]
      return [Math.min(d,d+side*.082),Math.max(d,d+side*.082)]
    },stone,.014,kuSidewalkPavers)
  }

  const lift=roadLift+librarySidewalk.lift
  const rectangle=(a:number,b:number,l:number,r:number,tint:Color,kind:number)=>
    pave([oldLawStreetPoint(a,l),oldLawStreetPoint(b,l),oldLawStreetPoint(b,r),oldLawStreetPoint(a,r)],
      lift+.013,tint,kind)
  rectangle(-22.40,oldLawApproachJoin,3.25,3.55,tactile,kuTactileGuide)
  rectangle(oldLawApproachJoin,southCrest-.48,3.25,3.55,tactile,kuTactileGuide)
  rectangle(southCrest-.48,southCrest-.15,2.85,4.34,tactile,kuTactileDots)
  const west=roadLift+.058
  pave([kuOldLawPoint(-3.45,7.97),kuOldLawPoint(-3.09,7.97),kuOldLawPoint(-3.09,9.30),kuOldLawPoint(-3.45,9.30)],
    west,tactile,kuTactileDots)

  // Granite border where the path bends past the library parking access.
  const curve=(angle:number,depth:number)=>oldLawStreetPoint(7.62-Math.sin(angle)*(2.43+depth),
    5.08-Math.cos(angle)*(2.43+depth))
  for(let i=0;i<12;i++) {
    const a=i*Math.PI/24,b=(i+1)*Math.PI/24
    pave([curve(a,0),curve(b,0),curve(b,.105),curve(a,.105)],lift+.014,stone,kuSidewalkPavers)
  }
}
