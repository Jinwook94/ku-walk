import { drawCentennialGate } from './ku-centennial-gate'
import { Color } from 'three'
import type { Geography } from './geo'
import type { GeometryBatch, Vertex } from './meshes'
import { bendEdge, bendRoad, bendSegments, bendWalk } from './ku-posco-west-layout'
import { kuRoadAsphalt, kuRoadPaint, kuSidewalkPavers } from './ku-street-materials'

type Pave=(outline:[number,number][],lift:number,color:Color,kind:number)=>void

export function drawPoscoBend(batch:GeometryBatch,geo:Geography,pave:Pave) {
  drawCentennialGate(batch,geo,pave)
  const asphalt=new Color('#898682'),white=new Color('#e8e5dc'),gutter=new Color('#a49f95')
  const warm=new Color('#ac867c'),pink=new Color('#936c74'),curb=new Color('#bbb9b3')
  const iron=new Color('#474442'),patch=new Color('#736f69'),metal=new Color('#6e6962')
  for(const [i,{point,length,dx,dz}] of bendSegments.entries()) {
    const rect=(a:number,b:number,l:number,r:number,y:number,c:Color,k:number)=>
      pave([point(a,l),point(b,l),point(b,r),point(a,r)],y,c,k)
    const vertex=(t:number,u:number,h:number):Vertex=>{
      const [x,z]=point(t,u)
      return [x,geo.meshHeight(x,z)+h,z]
    }
    rect(0,1,-bendEdge,bendEdge,bendRoad,asphalt,kuRoadAsphalt)
    const joints=Math.ceil(length/1.03)
    for(const side of [-1,1]) {
      const edge=side*bendEdge
      const begin=i===0 && side>0 ? 3.53/length : 0
      rect(begin,1,edge,side<0?-6.03:5.61,bendWalk,side<0?warm:pink,kuSidewalkPavers)
      rect(begin,1,edge,edge-side*.29,bendRoad+.009,gutter,6)
      rect(begin,1,edge-side*.31,edge-side*.435,bendRoad+.014,white,kuRoadPaint)
      for(let j=0;j<joints;j++) {
        const a=Math.max(begin,j/joints),b=(j+1)/joints
        if(a>=b)continue
        rect(a,b,edge,edge+side*.186,.293,curb,6)
        rect(a,a+.012/length,edge,edge+side*.186,.296,metal,6)
        batch.quad(vertex(a,edge,bendRoad),vertex(b,edge,bendRoad),vertex(b,edge,.294),vertex(a,edge,.294),
          gutter,[side*dz/length,0,-side*dx/length],6)
      }
      if(i===1 || i===4 || i===8 || i===11) {
        const a=.51-.32/length,b=.51+.32/length
        rect(a,b,edge-side*.008,edge-side*.28,bendRoad+.018,iron,6)
        for(let j=0;j<12;j++) {
          const t=a+(.019+j*.051)/length
          rect(t,t+.016/length,edge-side*.024,edge-side*.27,bendRoad+.023,metal,6)
        }
      }
    }
    if(i===0) {
      for(let j=-4;j<=4;j++)rect(.47,.80,j*.67-.18,j*.67+.18,bendRoad+.019,white,kuRoadPaint)
      rect(.87,.90,-3,3,bendRoad+.019,white,kuRoadPaint)
    }
    if(i===2 || i===7) {
      const t=.51,u=i===2?.52:-.36
      rect(t-.76/length,t+.76/length,u-.89,u+.89,bendRoad+.009,patch,kuRoadAsphalt)
      for(const [r,h,tint] of [[.34,.014,iron],[.298,.019,metal],[.255,.023,iron],[.236,.027,metal]] as const) {
        pave(Array.from({length:24},(_,j)=>point(t+Math.sin(j*Math.PI/12)*r/length,u+Math.cos(j*Math.PI/12)*r)),bendRoad+h,tint,6)
      }
    }
  }
}
