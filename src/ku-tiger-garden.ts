import {Color} from 'three'
import {tigerPines,tigerGardenTrees} from './ku-tiger-layout'
import {Wall} from './gwanak-facades'
import type {Geography} from './geo'
import type {GeometryBatch,Vertex} from './meshes'
import {campusWorld,campusYaw} from './ku-campus-layout'
import {cluster} from './ku-forest'
import {hallTree,type HallPave} from './ku-hall-garden'
import {tube} from './traffic-fixtures'

const leaf=['#2e4d22','#465e2a','#607933','#354e23'].map(c=>new Color(c))
const bark=new Color('#614331'),stone=new Color('#b3afa3'),iron=new Color('#35413c')
const blossom=new Color('#d07790'),opal=new Color('#fcf6e3')
export function drawTigerGarden(batch:GeometryBatch,geo:Geography,pave:HallPave){
  function point(u:number,v:number,h=0):Vertex{
    const [x,z]=campusWorld(u,v)
    return [x,geo.meshHeight(x,z)+h,z]
  }
  // The west walk runs downhill between the wing and a stand of high-crowned pines.
  pave([[78.7,125.6],[90.5,125.6],[90.5,98],[78.7,98]].map(([u,v])=>campusWorld(u,v)),.29,stone,8)
  for(const [i,[x,z]] of tigerPines.entries()){
    const y=geo.meshHeight(x,z),h=10.9+2.2*Math.sin(13*i)
    const at=(t:number,a=0,r=0):Vertex=>[x+t*.46*Math.sin(i)+Math.cos(a)*r,y+t*h,z+t*.59*Math.cos(i)+Math.sin(a)*r]
    tube(batch,at(-.01),at(.56),.245,bark,.142,9)
    tube(batch,at(.56),at(.98),.145,bark,.032,7)
    for(let j=0;j<11;j++){
      const a=i+j*2.4,t=.52+j*.047,r=2.29-j*.193+.24*Math.sin(i+j)
      tube(batch,at(t-.13),at(t,a,r),.073,bark,.025,5)
      cluster(batch,at(t,a,r),1.56-j*.046,.67,1.52-j*.043,leaf[(i+j)%4],217*i+j)
    }
  }
  for(let i=0;i<48;i++){
    const u=i<22?60+i*.83:78,v=i<22?125:124.5-(i-22)*.97
    cluster(batch,point(u,v,.65),.79,.58+.16*Math.sin(i),.85,leaf[i%4],611+i)
  }
  for(const [i,[u,v]] of tigerGardenTrees.entries()){
    hallTree(batch,point(u,v),i===0?6.6:9.5+1.6*Math.sin(i),i+14)
    for(let j=0;j<6;j++){
      const a=j*2.4
      cluster(batch,point(u+1.03*Math.cos(a),v+1.1*Math.sin(a),1.56+.74*Math.sin(j+i)),1.62,1.72,1.39,leaf[(j+i)%4],547+i*19+j)
    }
  }
  for(let i=0;i<39;i++){
    const h=i<20?1.12:3.9,r=i<20?1.34:1.87
    cluster(batch,point(74.65+r*Math.sin(i*2.4),138.4+r*Math.cos(i*2.4),h+.56*Math.sin(i)),.14,.11,.13,blossom,81+i)
  }
  // Narrow stone directory with a metal edge and globe light at the end of the hedge.
  const sign=new Wall(batch,point(76.5,135.72),point(77.5,135.72),[Math.sin(campusYaw),0,Math.cos(campusYaw)],3)
  sign.fixture(-.07,.57,.03,.31,-.18,.2,stone,20)
  sign.fixture(-.02,.52,.31,2.14,-.1,.11,iron)
  sign.fixture(0,.5,.34,2.11,-.12,.125,stone,20)
  for(let i=0;i<18;i++)sign.fixture(.065,i%6===0?.3:.43,.54+i*.084,.553+i*.084,.125,.129,iron)
  const lamp=(h:number)=>point(77.31,136.06,h)
  tube(batch,lamp(.07),lamp(2.35),.057,iron,.042)
  tube(batch,lamp(2.27),lamp(2.44),.056,iron,.15)
  for(let i=0;i<8;i++){
    const a=i*Math.PI/8,b=(i+1)*Math.PI/8
    tube(batch,lamp(2.63-.236*Math.cos(a)),lamp(2.63-.236*Math.cos(b)),.236*Math.sin(a),opal,.236*Math.sin(b),12)
  }
}
