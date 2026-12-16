import { Color } from 'three'
import { Wall } from './gwanak-facades'
import type { GeometryBatch,Vertex } from './meshes'
import { passage,passageLevel,passagePoint } from './ku-print-house-layout'

const steel=new Color('#968878'),mortar=new Color('#918477'),brick=new Color('#754637')
const dark=new Color('#413d37'),paint=new Color('#c2b8a6'),concrete=new Color('#918c80')

export function printPassage(batch:GeometryBatch,ground:(x:number,z:number)=>number) {
  const {ux,uz,length:w}=passage
  const floor=passageLevel(0,ground)
  const at=(u:number,out:number,h:number):Vertex=>{
    const [x,z]=passagePoint(u,out)
    return [x,h,z]
  }
  const wall=new Wall(batch,at(0,0,floor),at(w,0,floor),[-uz,0,ux],2.44)
  const end=passageLevel(w,ground)
  batch.quad(at(0,.96,floor),at(w,.96,end),at(w,-.14,end),at(0,-.14,floor),concrete,[0,1,0],21,2.9,w,1.1)
  batch.quad(at(0,.96,floor-.23),at(w,.96,end-.23),at(w,.96,end),at(0,.96,floor),steel,[-uz,0,ux],21,2.9,w,.23)
  // Plastered return, meter box and conduit alongside the blue window film.
  wall.fixture(0,.83,-.2,2.35,-.20,.06,paint,21,2.9)
  wall.fixture(0,.86,2.28,2.37,-.23,.12,dark)
  wall.fixture(.13,.50,1.26,1.76,.06,.14,steel)
  wall.surface(.16,.47,1.35,1.72,paint,.144,6)
  wall.surface(.21,.42,1.47,1.56,dark,.15,6)
  for(const u of [.23,.39]) wall.round(u,.117,1.13,1.26,.014,.014,dark)
  wall.fixture(.22,.405,1.12,1.15,.10,.13,dark)
  wall.round(.73,.09,0,2.26,.027,.027,steel)
  // Stepped brick pier and vented cap.
  wall.fixture(.83,1.5,-.19,1.76,-.24,.10,brick,21,9.39)
  for(let i=0;i<2;i++) {
    const h=1.76+i*.086
    wall.fixture(.83,1.5,h,h+.082,-.24,.09,mortar)
    for(let j=0;j<8;j++) wall.surface(.86+j*.08,.906+j*.08,h+.018,h+.061,dark,.096,6)
  }
  wall.fixture(1.5,w,-.15,1.56,-.17,-.055,dark)
  wall.fixture(1.5,w,1.53,1.59,-.205,.013,steel)
  for(let i=0;i<13;i++){
    const a=1.51+(w-1.52)*i/13,b=a+(w-1.52)/13-.012
    wall.fixture(a,b,.012,1.525,-.054,-.018,i%3===0?concrete:steel)
    wall.surface(a,b,.83,1.51,paint,-.012,6)
  }
  for(const u of [1.51,(1.5+w)/2,w-.05]) wall.fixture(u,u+.042,0,1.55,-.06,.026,steel)
  for(const h of [.06,.77]) wall.fixture(1.51,w,h,h+.061,-.042,.029,steel)
  wall.fixture(1.52,1.64,.86,1.05,.029,.073,dark)
  wall.round(1.58,.094,.92,.995,.039,.039,steel)
  for(const h of [.26,1.32]) wall.fixture(w-.086,w,h,h+.14,.015,.075,dark)
}
