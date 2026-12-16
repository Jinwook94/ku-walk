import {Color} from 'three'
import {Wall} from './gwanak-facades'
import type {Geography} from './geo'
import type {GeometryBatch,Vertex,Normal} from './meshes'
import {campusWorld,campusYaw} from './ku-campus-layout'
import {hallFigure,hallShrubs} from './ku-main-hall-lawn-layout'
import {cluster} from './ku-forest'
import {tube} from './traffic-fixtures'

const bronze=new Color('#395047'),edge=new Color('#506357'),dark=new Color('#243b34')
const plinth=new Color('#cec6b2'),grey=new Color('#918979'),plate=new Color('#483e32')
const leaf=['#36481e','#59652b','#697639'].map(c=>new Color(c))

// Static bronze on the lawn side of the walk. The photos resolve the suit,
// stance and proportions. Facial features and the small plaque are indistinct.
export function drawHallFigure(batch:GeometryBatch,geo:Geography){
  const {u,v,half}=hallFigure
  const base=geo.meshHeight(...campusWorld(u,v))+.21
  const at=(x:number,y:number,z:number):Vertex=>{
    const [a,b]=campusWorld(u+x,v-z)
    return [a,base+y,b]
  }
  const c=Math.cos(campusYaw),s=Math.sin(campusYaw)
  const stone=new Wall(batch,at(0,0,0),at(1,0,0),[s,0,c],3)
  stone.fixture(-half,half,-.33,.11,-half,half,grey,20)
  stone.fixture(-.89,.89,.11,.34,-.89,.89,plinth,20)
  stone.fixture(-.81,.81,.34,2.57,-.81,.81,grey,20)
  for(let i=0;i<5;i++){
    const y=.35+i*.444
    stone.fixture(-.828,.828,y,y+.437,-.828,.828,plinth,20)
  }
  stone.fixture(-.77,.77,2.57,2.63,-.77,.77,grey,20)
  stone.fixture(-.59,.59,2.63,2.72,-.47,.47,dark)
  stone.fixture(-.18,.18,1.44,1.8,-.856,-.828,plate)
  // Elliptical cross sections with independent centres for the folds,
  // lapels, turned head and offset trouser legs.
  type Ring=[height:number,x:number,z:number,rx:number,rz:number]
  function cast(rings:Ring[],color:Color){
    const n=14
    for(let j=1;j<rings.length;j++){
      const [y,x,z,w,d]=rings[j-1],[h,a,b,r,t]=rings[j]
      function side(i:number):[Vertex,Vertex,Normal]{
        const angle=i*2*Math.PI/n,dx=Math.sin(angle),dz=Math.cos(angle)
        const nx=dx*(d+t),nz=dz*(w+r)
        const ny=-((a-x+dx*(r-w))*nx+(b-z+dz*(t-d))*nz)/(h-y)
        const length=Math.hypot(nx,ny,nz)
        return [at(x+w*dx,2.72+y,z+d*dz),at(a+r*dx,2.72+h,b+t*dz),
          [(nx*c+nz*s)/length,ny/length,(nz*c-nx*s)/length]]
      }
      for(let i=0;i<n;i++){
        const [p,q,m]=side(i),[k,l,o]=side(i+1)
        batch.quad(p,k,l,q,color,[m,o,o,m],6)
      }
    }
  }
  for(const sign of [-1,1]){
    const a=sign*.185,b=sign*.09
    cast([[0,a,b+.08,.145,.294],[.105,a,b+.08,.143,.28],[.19,a,b,.124,.152]],dark)
    cast([[.12,a,b,.156,.18],[.23,a,b,.165,.194],[.28,a,b,.151,.16],
      [.86,a,b*.56,.154,.177],[.93,a,b*.54,.168,.188],[1.55,a*.91,0,.19,.226]],bronze)
    cast([[1.66,sign*.422,.17,.097,.116],[1.86,sign*.46,.034,.124,.153],
      [2.31,sign*.392,0,.141,.164],[2.45,sign*.344,0,.096,.132],[2.51,sign*.302,0,.02,.05]],bronze)
    tube(batch,at(sign*.44,4.45,.12),at(sign*.31,4.75,.36),.119,bronze,.092)
    tube(batch,at(sign*.32,4.74,.36),at(sign*.104,4.83,.405),.092,edge,.073)
  }
  cast([[1.34,0,-.025,.409,.279],[1.42,0,-.02,.405,.272],[1.87,0,0,.349,.226],
    [2.26,0,.016,.407,.253],[2.42,0,0,.397,.23],[2.55,0,.01,.159,.156],[2.7,0,.022,.118,.125]],bronze)
  for(const sign of [-1,1]){
    tube(batch,at(sign*.18,5.216,.147),at(0,4.898,.278),.047,edge,.019)
    tube(batch,at(sign*.03,4.734,.4),at(sign*.024,5.054,.387),.041,plate,.033)
  }
  cast([[2.59,0,.092,.088,.09],[2.66,0,.063,.148,.176],[2.82,0,.048,.177,.197],
    [2.97,0,.037,.164,.174],[3.047,0,.027,.084,.103],[3.063,0,.028,0,0]],edge)
  cast([[2.86,0,-.017,.172,.147],[2.985,0,.016,.17,.187],[3.05,0,.024,.11,.123],[3.076,0,.032,0,0]],dark)
  for(const x of hallShrubs){
    const dx=x-u,z=v-169.72
    const y=geo.meshHeight(...campusWorld(x,169.72))-base+.2
    stone.fixture(dx-1.07,dx+1.07,y-.2,y+.2,z-.91,z+.91,grey,20)
    tube(batch,at(dx,y,z),at(dx,y+1.65,z),.094,dark,.062)
    for(let i=0;i<12;i++){
      const a=i*2.4,r=.67-i*.055
      cluster(batch,at(dx+r*Math.sin(a),y+.55+i*.139,z+r*Math.cos(a)),.54,.57,.54,leaf[i%3],55+i)
    }
  }
}
