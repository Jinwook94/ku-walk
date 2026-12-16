import { Color, Vector3 } from 'three'
import { kuRiverbedMaterial, kuRiverPathMaterial, kuRoadPaint } from './ku-street-materials'
import type { Geography } from './geo'
import { kuStreamHeights, kuStreamPathBand, kuStreamSections } from './ku-jeongneung-stream-layout'
import type { GeometryBatch, Normal, Vertex } from './meshes'

const bank = new Color('#746f58')
const shelf = new Color('#aaa08a')
const wetStone = new Color('#766956')
const water = new Color('#466268')
const sediments = [bank,shelf,wetStone,wetStone,wetStone,shelf,bank,bank,bank,bank,bank]
const path = new Color('#9f786e')
const cycleLine = new Color('#d0b56d')
const reeds = ['#837549','#a79660','#8b8251','#686d42'].map(tint=>new Color(tint))

function drawBankReeds(batch:GeometryBatch,geo:Geography,near:number,far:number,z:number,seed:number) {
  if (far-near<1.2) return
  for (let i=0;i<17;i++) {
    const phase=seed*1.217+i*2.399
    const drift=.41+.34*Math.sin(phase*1.92)
    const x=near+(far-near)*drift
    const along=z+Math.sin(phase)*1.9
    const y=geo.meshHeight(x,along)
    const h=.22+.49*(.5+.5*Math.sin(phase*4.1))
    const tint=reeds[(seed+i)%reeds.length]
    const lean=.11*Math.cos(phase)
    batch.tri([x-.032,y,along],[x+.028,y,along],[x+lean,y+h,along+.095],tint,[.20,.39,.89],6)
    batch.tri([x,y,along-.03],[x,y,along+.024],[x+lean,y+h,along+.095],tint,[.89,.37,.22],6)
  }
}


export function drawKuJeongneungStream(geo:Geography,terrain:GeometryBatch,surface:GeometryBatch) {
  const profile=kuStreamSections.map(section=>{
    const heights=kuStreamHeights(section,(x,z)=>geo.rawHeight(x,z))
    return section.x.map((x,i):Vertex=>[x,heights[i],section.z])
  })
  const normal=(a:Vertex,b:Vertex,c:Vertex):Normal=>
    new Vector3().set(...b).sub(new Vector3(...a)).cross(new Vector3(...c).sub(new Vector3(...a))).normalize().toArray()
  for (let j=1;j<kuStreamSections.length;j++) {
    const a=kuStreamSections[j-1],b=kuStreamSections[j]
    const previous=profile[j-1],current=profile[j]
    for (let i=1;i<previous.length;i++) {
      const p=previous[i-1],q=current[i-1],r=current[i],s=previous[i]
      const color=sediments[i-1]
      terrain.tri(p,q,r,color,normal(p,q,r),kuRiverbedMaterial)
      terrain.tri(p,r,s,color,normal(p,r,s),kuRiverbedMaterial)
    }
    const left=kuStreamPathBand,right=left+1
    if (a.x[right]>a.x[left] || b.x[right]>b.x[left]) {
      const raise=([x,y,z]:Vertex):Vertex=>[x,y+.175,z]
      const p=raise(previous[left]),q=raise(current[left]),r=raise(current[right]),s=raise(previous[right])
      terrain.tri(p,q,r,path,normal(p,q,r),kuRiverPathMaterial)
      terrain.tri(p,r,s,path,normal(p,r,s),kuRiverPathMaterial)
      if (a.z>=-235 && b.z<=232 && a.x[right]-a.x[left]>2) {
        const point=(from:number,d:number):Vertex=>{
          const t=(from-a.z)/(b.z-a.z)
          return [((p[0]+s[0])*(1-t)+(q[0]+r[0])*t)*.5+d,p[1]+(q[1]-p[1])*t+.009,from]
        }
        for (let dash=Math.floor(a.z/5)*5;dash<b.z;dash+=5) {
          const from=Math.max(dash,a.z),to=Math.min(dash+1.75,b.z)
          if (from<to) terrain.quad(point(from,-.044),point(to,-.044),point(to,.044),
            point(from,.044),cycleLine,[0,1,0],kuRoadPaint)
        }
      }
    }
    if (j%3!==0 && b.z>-335 && b.z<420) {
      drawBankReeds(terrain,geo,b.x[6]+.65,Math.min(b.x[7]-.7,b.x[6]+6.3),b.z,j)
      if (j%4===0) drawBankReeds(terrain,geo,b.x[0]+1.9,b.west-.5,b.z,j+1)
    }
    surface.quad([a.west,a.water,a.z],[b.west,b.water,b.z],[b.east,b.water,b.z],
      [a.east,a.water,a.z],water,[0,1,0],3,1)
  }
}
