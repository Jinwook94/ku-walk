import { Color } from 'three'
import type { Geography } from './geo'
import { Wall } from './gwanak-facades'
import { kuOldLawPoint, libraryAccessibleParking as parking } from './ku-old-law-layout'
import { kuCampusBlockPavers, kuRoadAsphalt, kuRoadPaint } from './ku-street-materials'
import type { GeometryBatch, Normal, Vertex } from './meshes'
import { tube } from './traffic-fixtures'
import { drawWheelchairRoadMark } from './wheelchair-road-mark'

type Point = [number,number]
type Pave = (outline:Point[],lift:number,tint:Color,kind:number)=>void

const blue = new Color('#347aa9')
const asphalt = new Color('#75736f')
const stripe = new Color('#dddbd0')
const bufferPaint = new Color('#d7ad41')
const post = new Color('#92938e')
const signBlue = new Color('#26436b')

export function drawLibraryAccessibleParking(batch:GeometryBatch,geo:Geography,pave:Pave,sign:number) {
  const {aisle,buffer,head,wall,entry,stalls,stallWidth,lift}=parking
  const end=entry+stalls*stallWidth
  const rect=(a:number,b:number,left:number,right:number)=>[
    kuOldLawPoint(a,left),kuOldLawPoint(b,left),kuOldLawPoint(b,right),kuOldLawPoint(a,right),
  ]
  const marking=(local:Point[],tint:Color)=>pave(local.map(([u,d])=>kuOldLawPoint(u,d)),lift+.012,tint,kuRoadPaint)
  const line=([u,d]:Point,[v,f]:Point,width:number,tint=stripe)=>{
    const span=Math.hypot(v-u,f-d)
    const x=(d-f)*width/(2*span),y=(v-u)*width/(2*span)
    marking([[u+x,d+y],[v+x,f+y],[v-x,f-y],[u-x,d-y]],tint)
  }
  pave(rect(aisle,wall,entry,end+2.75),lift,asphalt,kuRoadAsphalt)
  pave(rect(aisle,wall,16.62,entry),lift+.059,new Color('#a09d95'),kuCampusBlockPavers)
  pave(rect(head,wall,entry,end),lift+.006,blue,kuRoadAsphalt)
  for (let i=0;i<=stalls;i++) {
    const d=entry+i*stallWidth
    line([head,d],[wall,d],.102)
    if(i===stalls) break
    const middle = d+stallWidth*.5
    drawWheelchairRoadMark((x,y)=>[head+1.82+y,middle-x],face=>marking(face,stripe),line)
  }
  line([head,entry],[head,end],.104)
  line([wall,entry],[wall,end],.104)
  line([buffer,entry],[buffer,end],.116,bufferPaint)
  line([buffer,entry],[head,entry],.116,bufferPaint)
  for (let d=entry+.26;d<end-.70;d+=1.07) line([buffer,d+.65],[head,d],.118,bufferPaint)
  const coverU=wall-1.16,coverD=entry-.52
  pave(rect(coverU-.38,coverU+.38,coverD-.34,coverD+.34),lift+.066,new Color('#55524b'),kuRoadAsphalt)
  const cover=(radius:number)=>Array.from({length:20},(_,i)=>{
    const theta=i*Math.PI/10
    return kuOldLawPoint(coverU+radius*Math.cos(theta),coverD+radius*Math.sin(theta))
  })
  pave(cover(.287),lift+.075,new Color('#715844'),6)
  pave(cover(.233),lift+.081,new Color('#876b51'),6)
  const grooves=new Color('#725944')
  for(let i=-2;i<=2;i++) {
    const d=coverD+i*.068
    const w=Math.sqrt(.218**2-(i*.068)**2)
    pave(rect(coverU-w,coverU+w,d-.009,d+.009),lift+.087,grooves,6)
  }
  for (const d of [entry+1.13,entry+10.73]) {
    const [x,z]=kuOldLawPoint(wall-.12,d)
    const ground=geo.meshHeight(x,z)+lift
    const top=ground+1.68
    tube(batch,[x,ground,z],[x,top,z],.027,post)
    const a=kuOldLawPoint(wall-.18,d-.23),b=kuOldLawPoint(wall-.18,d+.23)
    const span=Math.hypot(b[0]-a[0],b[1]-a[1])
    const outside:Normal=[(b[1]-a[1])/span,0,(a[0]-b[0])/span]
    const a3:Vertex=[a[0],top-.58,a[1]],b3:Vertex=[b[0],top-.58,b[1]]
    const panel=new Wall(batch,a3,b3,outside,.58)
    panel.fixture(0,.46,0,.58,-.018,.018,signBlue)
    panel.signFace(sign,.438,.55,.23,.29,.022)
  }
}
