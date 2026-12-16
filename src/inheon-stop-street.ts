import { Color } from 'three'
import type { Geography } from './geo'
import { Wall } from './gwanak-facades'
import { inheonStopCenter, inheonStopDepth, inheonStopHeight, inheonStopLength, inheonStopLift,
  inheonStopPoint } from './inheon-stop-layout'
import type { GeometryBatch, Vertex, Normal } from './meshes'

type Point=[number,number]
type Pave=(outline:Point[],lift:number,pigment:Color,kind:number)=>void
const pavers=new Color('#aaa8a2'), wornStone=new Color('#cac6bb')
const tactile=new Color('#b99854'), frame=new Color('#303c37'), canopy=new Color('#46534b')
const glass=new Color('#739d92'), panel=new Color('#b0bdb5')

// Curb follows the surveyed yellow edge line. The last coordinate is the
// block-paved width up to the shop or the edge of the forecourt.
const sidewalks=[
  [[211,119.75,7.3],[220,124.12,8.7],[235,131.98,9.7],[255,142.43,9.05],
    [272,150.13,10.3],[288,157.37,9.9],[306,165.52,9.6],[316.4,170.24,8.55]],
  [[330.5,178.05,9.74],[339.5,181.49,10.21],[352.5,186.46,10.46],[359,189.20,7.35]],
] as const

export function inheonSouthSidewalk(batch:GeometryBatch,geo:Geography,pave:Pave) {
  for(const row of sidewalks)for(let i=1;i<row.length;i++){
    const [ax,az,left]=row[i-1],[bx,bz,right]=row[i]
    const at=(t:number,d:number):Point=>[ax+(bx-ax)*t,az+(bz-az)*t+d]
    const strip=(d:number,e:number)=>[at(0,d),at(1,d),at(1,e),at(0,e)]
    pave([at(0,0),at(1,0),at(1,right),at(0,left)],.222,pavers,36)
    pave(strip(0,.20),.249,wornStone,20)
    if(row===sidewalks[0])pave(strip(4.31,4.59),.235,tactile,9)
    const dy=(t:number,h:number):Vertex=>{
      const [x,z]=at(t,.014)
      return [x,geo.meshHeight(x,z)+h,z]
    }
    const length=Math.hypot(bx-ax,bz-az)
    const normal:Normal=[(bz-az)/length,0,-(bx-ax)/length]
    batch.quad(dy(0,.073),dy(1,.073),dy(1,.249),dy(0,.249),wornStone,normal,20)
  }
}

export function inheonShelter(batch:GeometryBatch,glazing:GeometryBatch,geo:Geography,signOffset:number,pave:Pave) {
  const y=geo.meshHeight(...inheonStopCenter)+inheonStopLift
  const point=(u:number,d:number):Vertex=>{
    const [x,z]=inheonStopPoint(u,d)
    return [x,y,z]
  }
  const w=inheonStopLength,d=inheonStopDepth
  const a=point(0,0),b=point(w,0)
  const shelter=new Wall(batch,a,b,[(b[2]-a[2])/w,0,(a[0]-b[0])/w],inheonStopHeight)
  // Positive depth in these coordinates is toward the shop. Wall depth is toward the road.
  for(const u of [.055,w-.055])for(const depth of [-.062,-d+.062]){
    shelter.fixture(u-.044,u+.044,-.24,2.42,depth-.044,depth+.044,frame)
  }
  shelter.fixture(-.16,w+.15,2.37,inheonStopHeight,-d-.14,.14,canopy,20)
  shelter.fixture(-.09,w+.085,2.34,2.412,-.061,.105,frame)
  shelter.translucentPane(glazing,.081,w-.088,.17,2.34,glass,-d+.067,.24)
  shelter.fixture(w*.385,w*.405,.12,2.40,-d+.022,-d+.091,frame)
  for(const u of [.05,w-.055]){
    const side=shelter.segment([u,-d+.082],[u,-.067])
    side.translucentPane(glazing,.02,side.width-.02,.16,2.33,glass,.009,.31)
  }
  const west=shelter.segment([.059,-d+.082],[.059,-.067])
  west.fixture(.05,west.width-.05,.23,2.17,.017,.052,frame)
  west.panel(.113,west.width-.113,.30,2.10,panel,.060)
  shelter.fixture(1.07,w-.35,1.63,2.28,-d+.094,-d+.126,frame)
  shelter.naksSign('inheonStopName',signOffset,2.72,2.096,-d+.145)
  shelter.naksSign('inheonStopNumber',signOffset,1.44,1.79,-d+.146)
  shelter.naksSign('inheonStopRoutes',signOffset,2.88,1.314,-d+.147)
  shelter.fixture(1.44,3.46,.412,.48,-d+.09,-1.00,canopy)
  for(const u of [1.63,3.27])shelter.fixture(u-.038,u+.038,-.13,.417,-d+.17,-1.052,frame)
  pave([inheonStopPoint(-.22,-.36),inheonStopPoint(w+.25,-.36),inheonStopPoint(w+.25,-.09),
    inheonStopPoint(-.22,-.09)],.255,tactile,9)
}
