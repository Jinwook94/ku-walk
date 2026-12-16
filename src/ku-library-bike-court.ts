import { Color } from 'three'
import type { Geography } from './geo'
import { libraryBikeCourt as court, libraryBikePosts, libraryBikeRackU, libraryBikeRedPost, libraryBikeShelter as shelter } from './ku-library-bike-layout'
import { drawClippedCrown } from './ku-library-walk'
import { kuOldLawPoint, libraryAccessibleParking } from './ku-old-law-layout'
import { kuCampusBlockPavers, kuRoadAsphalt } from './ku-street-materials'
import type { GeometryBatch, Normal, Vertex } from './meshes'
import { tube } from './traffic-fixtures'

type Point = [number,number]
type Pave = (outline:Point[],lift:number,tint:Color,kind:number)=>void

const pavement = new Color('#73726c')
const patch = new Color('#555853')
const metal = new Color('#687773')
const dark = new Color('#36463e')
const panels = [new Color('#436554'),new Color('#486858'),new Color('#466958')]

export function drawLibraryBikeCourt(batch:GeometryBatch,geo:Geography,pave:Pave) {
  const {near,rear,left,right,lift}=court
  const at=(u:number,d:number,y:number):Vertex=>{
    const [x,z]=kuOldLawPoint(u,d)
    return [x,y,z]
  }
  const floor=(u:number,d:number)=>geo.meshHeight(...kuOldLawPoint(u,d))+lift
  const surface=(u:number,d:number,h=0)=>at(u,d,floor(u,d)+h)
  const flat=(outline:Point[],height:number,tint:Color,kind:number)=>
    pave(outline.map(([u,d])=>kuOldLawPoint(u,d)),lift+height,tint,kind)
  flat([[libraryAccessibleParking.aisle,near],[left,near+3.04],[left,rear],[right,rear],[right,near]],0,pavement,kuRoadAsphalt)
  flat([[5.44,near],[5.88,43.39],[4.46,47.62],[4.55,49.36],[10.96,49.36],[10.96,44.18],[9.92,42.64],[10.77,near]],
    .004,patch,kuRoadAsphalt)
  flat([[shelter.left,49.45],[shelter.right,49.45],[shelter.right,rear],[shelter.left,rear]],
    .007,new Color('#777870'),kuCampusBlockPavers)
  flat([[-5.92,41.2],[-4.38,43.50],[left,48.1],[left,52.8],[-5.98,52.8]],-.07,
    new Color('#777958'),0)
  for(let i=0;i<12;i++) {
    const d=42.1+i*.91
    const u=-5.17+.12*Math.sin(i*1.9)
    drawClippedCrown(batch,surface(u,d,.33),.46,.39,i+6)
  }

  const section=(d:number)=>2*(d-shelter.front)/(shelter.back-shelter.front)-1
  const height=(d:number)=>shelter.eave+shelter.rise*(1-section(d)**2)
  const roof=(u:number,d:number,offset=0)=>surface(u,d,height(d)+offset)
  const zero=kuOldLawPoint(0,0),forward=kuOldLawPoint(0,1)
  const normal=(d:number,facing:number):Normal=>{
    const slope=-4*shelter.rise*section(d)/(shelter.back-shelter.front)
    const scale=facing/Math.hypot(slope,1)
    return [-(forward[0]-zero[0])*slope*scale,scale,-(forward[1]-zero[1])*slope*scale]
  }
  const lanes=12,panes=7
  for(let i=0;i<lanes;i++) {
    const a=shelter.left+(shelter.right-shelter.left)*i/lanes
    const b=shelter.left+(shelter.right-shelter.left)*(i+1)/lanes
    for(let j=0;j<panes;j++) {
      const c=shelter.front+(shelter.back-shelter.front)*j/panes
      const d=shelter.front+(shelter.back-shelter.front)*(j+1)/panes
      const tint=panels[(i+2*j)%panels.length]
      const top=normal((c+d)*.5,1)
      batch.quad(roof(a,c,.024),roof(b,c,.024),roof(b,d,.024),roof(a,d,.024),tint,top,6)
      batch.quad(roof(b,c),roof(a,c),roof(a,d),roof(b,d),tint,[-top[0],-top[1],-top[2]],6)
      tube(batch,roof(a,c,.027),roof(a,d,.027),.017,dark,.017,6)
      if(i===lanes-1) tube(batch,roof(b,c,.025),roof(b,d,.025),.036,dark,.036,7)
    }
    for (const d of [shelter.front,shelter.back]) {
      tube(batch,roof(a,d),roof(b,d),.045,dark,.045,8)
    }
  }
  for (const [u,d] of libraryBikePosts) {
    tube(batch,surface(u,d),roof(u,d),.041,metal,.041,8)
    tube(batch,surface(u,d),surface(u,d,.092),.071,dark)
  }
  for(const d of [49.82,52.86]) {
    tube(batch,roof(shelter.left,d,-.087),roof(shelter.right,d,-.087),.043,dark,.043,8)
  }

  const anchor=shelter.rack
  const last=libraryBikeRackU(shelter.slots-1)
  for(const d of [anchor-.20,anchor+.24]) {
    tube(batch,surface(shelter.start-.25,d,.05),surface(last+.25,d,.05),.027,metal,.027,8)
  }
  for(let i=0;i<shelter.slots;i++) {
    const u=libraryBikeRackU(i)
    const loop:Vertex[]=[surface(u,anchor-.24,.056),surface(u,anchor-.18,.35),
      surface(u,anchor-.08,.47),surface(u,anchor+.10,.49),surface(u,anchor+.21,.40),surface(u,anchor+.24,.062)]
    for(let j=1;j<loop.length;j++) tube(batch,loop[j-1],loop[j],.015,metal,.015,6)
  }
  const red=new Color('#813f35')
  const guard=(y:number)=>surface(...libraryBikeRedPost,y)
  tube(batch,guard(.025),guard(1.81),.192,red,.132,12)
  tube(batch,guard(1.81),guard(1.87),.133,new Color('#a98f78'),.08,10)
}
