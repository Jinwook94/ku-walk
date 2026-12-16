import { fenceEnd, fenceStart, fenceZ } from './sadang-parking-layout'
import { Color } from 'three'
import type { Geography } from './geo'
import { Wall } from './gwanak-facades'
import type { GeometryBatch, Vertex } from './meshes'

type Ground = [number,number]
type Pave = (outline: Ground[], lift: number, pigment: Color, kind: number) => void

const asphalt = new Color('#626466')
const pavers = new Color('#aaa99e')
const white = new Color('#e0ddd2')
const tactile = new Color('#c0a350')
const fence = new Color('#49715f')
const plinth = new Color('#868b80')


export function sadangParking(geo:Geography,batch:GeometryBatch,pave:Pave,signOffset:number) {
  pave([[1357.52,10.88],[1381.70,10.12],[1382.03,22.98],[1357.76,24.06]],.191,asphalt,4)
  pave([[1357.10,22.19],[1362.01,21.98],[1362.21,31.06],[1357.20,31.24]],.184,asphalt,4)
  pave([[1362.22,31.04],[1386.66,29.92],[1386.70,23.00],[1382.03,23.01],[1362.19,23.91]],.226,pavers,36)
  pave([[1362.29,29.05],[1386.70,27.89],[1386.71,27.66],[1362.28,28.82]],.248,tactile,9)
  for(const x of [1363.09,1365.53,1367.97,1370.41,1372.85,1375.29,1377.73,1380.17]) {
    const z=10.98-(x-1363.09)*.037
    pave([[x,z],[x+.088,z],[x+.091,z+4.56],[x+.004,z+4.56]],.221,white,20)
  }
  for(const x of [1366.96,1369.44,1371.92,1374.40,1376.88,1379.36,1381.84]) {
    const z=23.26-(x-1366.96)*.041
    pave([[x,z],[x+.087,z],[x+.087,z-4.56],[x,z-4.56]],.221,white,20)
  }
  const count=9
  for(let i=0;i<count;i++) {
    const x=fenceStart+(fenceEnd-fenceStart)*i/count
    const end=fenceStart+(fenceEnd-fenceStart)*(i+1)/count
    const point=(u:number):Vertex=>[u,geo.meshHeight(u,fenceZ(u))+.18,fenceZ(u)]
    const panel=new Wall(batch,point(x),point(end),[.041,0,.999],1.23)
    panel.fixture(0,panel.width,0,.112,-.059,.059,plinth,20)
    panel.fixture(-.025,.025,.01,1.10,-.026,.028,fence)
    if(i===count-1)panel.fixture(panel.width-.024,panel.width+.025,.01,1.10,-.026,.028,fence)
    for (const y of [.16,.55,1.05])panel.fixture(0,panel.width,y-.012,y+.012,-.025,.025,fence)
    for(let u=.10;u<panel.width-.08;u+=.112)panel.fixture(u-.007,u+.007,.166,1.047,-.008,.010,fence)
    if(i===1) {
      panel.fixture(.41,1.62,.58,1.49,-.014,.087,white)
      panel.naksSign('sadangParking',signOffset,1.014,1.032,.104)
    }
  }
}
