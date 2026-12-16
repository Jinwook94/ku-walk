import { kuEvergreenFoliage } from './ku-street-materials'
import { Color } from 'three'
import type { Geography } from './geo'
import { kuOldLawPoint, librarySidewalk, libraryWalkTrees, oldLawStreet, oldLawStreetPoint } from './ku-old-law-layout'
import type { GeometryBatch, Normal, Vertex } from './meshes'
import { tube } from './traffic-fixtures'

type Point = [number,number]
type Pave = (outline:Point[],lift:number,tint:Color,kind:number)=>void

const soil = new Color('#7c7956')
const border = new Color('#a9a28d')
const bark = new Color('#524833')
const leaf = [new Color('#354823'),new Color('#3e5126'),new Color('#435629'),new Color('#384c24')]
const bedLift = oldLawStreet.roadLift+.046

export function drawClippedCrown(batch:GeometryBatch,center:Vertex,width:number,height:number,seed:number,loose=false,palette:readonly Color[]=leaf,style=loose?1:0) {
  const rings = [[-.79,.46],[-.52,.84],[-.09,1],[.48,.86],[.83,.54],[.98,.22]]
  const count = 18
  const tint = palette[seed%palette.length]
  const vertices = rings.map(([dy,radius],ring)=>Array.from({length:count},(_,index)=>{
    const angle = index*2*Math.PI/count
    const ripple = 1+(loose ? .19 : .09)*Math.sin(index*2.37+ring*1.67+seed)
    const dx = Math.cos(angle)*radius, dz = Math.sin(angle)*radius
    const vertex:Vertex = [center[0]+dx*width*ripple,center[1]+(dy+.09*Math.sin(index*3.05+seed))*height,
      center[2]+dz*width*.76*ripple]
    const length = Math.hypot(dx,dy,dz)
    const normal:Normal = [dx/length,dy/length,dz/length]
    return {vertex,normal}
  }))
  for (let index=0;index<count;index++) {
    const next = (index+1)%count
    for (let ring=1;ring<vertices.length;ring++) {
      const lower = vertices[ring-1], upper = vertices[ring]
      const a=lower[index], b=upper[index], c=upper[next], d=lower[next]
      batch.quad(a.vertex,b.vertex,c.vertex,d.vertex,tint,[a.normal,b.normal,c.normal,d.normal],kuEvergreenFoliage,style)
    }
    const bottom = vertices[0], top = vertices[vertices.length-1]
    batch.tri(bottom[index].vertex,bottom[next].vertex,[center[0],center[1]-height,center[2]],tint,[0,-1,0],kuEvergreenFoliage,style)
    batch.tri(top[index].vertex,[center[0],center[1]+height,center[2]],top[next].vertex,tint,[0,1,0],kuEvergreenFoliage,style)
  }
}

export function drawLibraryWalk(batch:GeometryBatch,geo:Geography,pave:Pave) {
  const front = (u:number) => oldLawStreetPoint(u,librarySidewalk.edge-.05)
  const innerRim = (u:number) => oldLawStreetPoint(u,librarySidewalk.edge+.04)
  const back = (u:number) => kuOldLawPoint(u,18.28)
  const first = 11.9, last = 36.2
  pave([front(first+.62),front(last),back(last),back(first)],bedLift,soil,0)
  pave([front(first+.62),front(last),innerRim(last),innerRim(first+.60)],bedLift+.018,border,21)

  for (const [index,{point:[x,z],height,width}] of libraryWalkTrees.entries()) {
    drawClippedEvergreen(batch,[x,geo.meshHeight(x,z)+bedLift,z],height,width,index)
  }
}

export function drawClippedEvergreen(batch:GeometryBatch,root:Vertex,height:number,width:number,seed:number) {
  const [x,y,z]=root
  const bearing = seed*2.41
  const axis = (fraction:number):Vertex =>
    [x+.20*fraction*Math.cos(bearing),y+height*fraction,z+.20*fraction*Math.sin(bearing)]
  tube(batch,axis(0),axis(.51),.082,bark,.052,7)
  tube(batch,axis(.51),axis(.92),.052,bark,.025,7)
  for(const [tier,fraction] of [.25,.41,.56,.70,.84].entries()) {
    const angle = bearing+tier*2.27
    const start = axis(fraction-.13)
    const mid = axis(fraction)
    const reach = width*(tier%2===0 ? .66 : .48)
    const crown:Vertex = [mid[0]+Math.cos(angle)*reach,mid[1],mid[2]+Math.sin(angle)*reach]
    const elbow:Vertex = [(start[0]+crown[0])*.5,crown[1]-.15,(start[2]+crown[2])*.5]
    tube(batch,start,elbow,.037,bark,.026,6)
    tube(batch,elbow,crown,.026,bark,.014,6)
    drawClippedCrown(batch,crown,width*(tier%2===0 ? .65 : .54),height*.067,seed*7+tier)
  }
  drawClippedCrown(batch,axis(.93),width*.81,height*.096,seed*11)
}
