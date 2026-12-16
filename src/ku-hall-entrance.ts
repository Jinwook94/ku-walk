import {Color} from 'three'
import type {Geography} from './geo'
import type {GeometryBatch,Vertex} from './meshes'
import {Wall} from './gwanak-facades'
import {campusWorld,campusYaw} from './ku-campus-layout'
import {hallApron,hallThreshold,mainHallFront,mainHallSteps,mainHallStepHeight,mainHallTowerU} from './ku-main-hall-layout'

const joint=new Color('#746b60'),stone=new Color('#c9bca7'),trim=new Color('#e0d3bd')
const dark=new Color('#221f1c'),shadow=new Color('#595249'),glass=new Color('#303945')
const iron=new Color('#302d2d'),brass=new Color('#a09273')
const block=[1,.95,.91,1.04,.98].map(f=>stone.clone().multiplyScalar(f))

// Two-centred pointed arch. The radial voussoirs and jambs step back to the door.
export function drawHallArch(batch:GeometryBatch,wall:Wall,origin:Vertex,base:number,granite:Color,cut:Color,height:number){
  const mid=wall.width/2,half=1.08,spring=base+2.02,rise=1.54
  const offset=(rise*rise-half*half)/(2*half),radius=half+offset
  const angle=Math.acos(offset/radius)
  const apex=spring+rise
  const onArch=([x,y]:[number,number],depth:number):Vertex=>[
    origin[0]+Math.cos(campusYaw)*(x-mid)+Math.sin(campusYaw)*depth,
    origin[1]+y,
    origin[2]-Math.sin(campusYaw)*(x-mid)+Math.cos(campusYaw)*depth,
  ]
  for(const [l,r] of [[0,mid-half],[mid+half,wall.width]])
    wall.surface(l,r,-1,height,granite,0,21,8.64)
  wall.surface(mid-half,mid+half,apex,height,granite,0,21,8.64)
  wall.surface(mid-half,mid+half,-1,base,cut,0,21)
  wall.surface(mid-half,mid+half,base,apex,dark,-1.15,6)
  wall.surface(mid-half,mid+half,spring+.28,apex,dark,-.68,6)
  wall.ramp(mid-half,mid+half,-1.15,.08,base,base,shadow)
  const bands=[[0,.065,.045],[.065,.097,.018],[.097,.164,.082],[.164,.207,.046],[.207,.245,.13]]
  for(const side of [-1,1]){
    const x=mid+side*half
    const point=(t:number,d:number):[number,number]=>[
      mid+side*(half*Math.cos(angle*t)-offset*(1-Math.cos(angle*t))+d*Math.cos(angle*t)*(1-t)),
      spring+(radius+d)*Math.sin(angle*t)]
    for(let i=0;i<12;i++){
      const a=i/12,b=(i+1)/12,p=point(a,0),q=point(b,0)
      wall.face([p,q,[q[0],apex],[p[0],apex]],0,granite,21,8.64)
      for(const [l,r,z] of bands)
        wall.face([point(a,l),point(a,r),point(b,r),point(b,l)],z,i%3===1?trim:cut,21)
      const nx=p[1]-q[1],ny=-Math.abs(q[0]-p[0]),len=Math.hypot(nx,ny)
      batch.quad(onArch(p,.05),onArch(q,.05),onArch(q,-1.15),onArch(p,-1.15),
        block[i%5],[side*nx*Math.cos(campusYaw)/len,ny/len,-side*nx*Math.sin(campusYaw)/len],20)
    }
    for(const [l,r,z] of bands){
      const a=x+l*side,b=x+r*side
      wall.fixture(Math.min(a,b),Math.max(a,b),base,spring,0,z,trim,21)
    }
    for(let j=0;j<7;j++){
      const a=x+side*.1
      wall.fixture(a-.102,a+.102,base+(spring-base)*j/7,base+(spring-base)*(j+1)/7-.008,-1.15,.008,block[j%5],21)
    }
    const door=mid+side*.48
    wall.fixture(door-.47,door+.47,base+.02,spring+.36,-1.15,-1.11,iron)
    wall.surface(door-.398,door+.398,base+.33,spring+.28,new Color('#252631'),-1.10,6)
    const handle=mid+side*.115
    wall.fixture(handle-.018,handle+.018,base+.87,base+1.31,-1.10,-1.02,brass)
    const center=mid+side*2.35
    wall.surface(center-.34,center+.34,base+.61,base+2.96,shadow,.012,6)
    wall.surface(center-.265,center+.265,base+.68,base+2.9,glass,.025,22,2)
    for(let j=1;j<7;j++)wall.surface(center-.27,center+.27,base+.67+j*.32,base+.7+j*.32,iron,.04,6)
    wall.surface(center-.018,center+.018,base+.68,base+2.9,iron,.04,6)
    wall.fixture(center-.415,center+.415,base+2.96,base+3.1,0,.14,cut,21)
  }
  // Slender centre pier, twin stone surrounds and tracery between the tower storeys.
  for(const x of [mid-2.8,mid,mid+2.8]){
    for(const d of [-.115,.115])
      wall.fixture(x+d-.072,x+d+.072,4.68,19.43,0,.25,cut,21)
    wall.fixture(x-.061,x+.061,4.68,19.43,.15,.29,trim,21)
  }
  for(const x of [mid-1.43,mid+1.43]){
    for(const y of [8.12,11.73,15.34,18.92]){
      wall.fixture(x-1.14,x+1.14,y-.12,y+.53,0,.128,cut,21)
      wall.fixture(x-1.22,x+1.22,y+.48,y+.58,0,.225,trim,21)
    }
  }
  // Repeated pointed blind niches beneath the first pair of tower windows.
  wall.fixture(.56,wall.width-.56,4.02,4.52,0,.13,cut,21)
  wall.fixture(.53,wall.width-.53,4.53,4.67,0,.25,trim,21)
  for(let j=0;j<23;j++){
    const x=.64+(wall.width-1.28)*(j+.5)/23
    wall.surface(x-.1,x+.1,4.04,4.24,joint,.135,6)
    wall.face([[x-.1,4.24],[x+.1,4.24],[x+.017,4.41],[x-.017,4.41]],.135,joint)
    wall.fixture(x-.142,x+.142,3.99,4.06,.13,.196,stone,21)
  }
}

export function drawHallApron(batch:GeometryBatch,geo:Geography){
  const {foot,run,half}=hallApron
  const ground=(x:number,z:number)=>geo.meshHeight(x,z)
  const level=mainHallStepHeight(0,ground)
  const at=(u:number,v:number,h:number):Vertex=>{
    const [x,z]=campusWorld(mainHallTowerU+u,v)
    return [x,h,z]
  }
  const wall=new Wall(batch,at(0,mainHallFront,level),at(1,mainHallFront,level),
    [Math.sin(campusYaw),0,Math.cos(campusYaw)],1)
  const row=(a:number,b:number,w:number,top:number,bottom:number,index:number)=>{
    const front=mainHallFront-a,back=mainHallFront-b
    wall.fixture(-w,w,bottom,top-.009,back,front,joint)
    for(let j=0,l=-w;l<w-.001;j++){
      const r=Math.min(w,l+(j===0 && index%2?.5:1.04))
      wall.fixture(l+.006,r-.006,Math.max(bottom,top-.126),top,back+.005,front+.012,block[(j+index*2)%5],20)
      l=r
    }
  }
  for(let i=0;i<3;i++)row(foot+i*run,foot+(i+1)*run,half,.135*(i-2),.135*(i-3)-.06,i)
  const start=foot+run*3,depth=(hallThreshold-start)/4
  for(let i=0;i<4;i++)row(start+i*depth,start+(i+1)*depth,half,0,-.35,i+3)
  row(hallThreshold,mainHallFront,half,0,-.34,7)
  for(let i=0;i<3;i++){
    const next=i===2?mainHallFront:hallThreshold+(i+1)*.39
    row(hallThreshold+i*.39,next,mainHallSteps.halfWidth,.164*(i+1),.164*i-.01,i)
  }
  for(const s of [-1,1]){
    const u=s*(half+.13)
    for(let i=0;i<6;i++){
      const front=(mainHallFront-foot)*(1-i/6),back=front-(mainHallFront-foot)/6
      wall.fixture(u-.13,u+.13,-.82,.055,back,front-.007,block[i%5],21,8.64)
      wall.fixture(u-.15,u+.15,.055,.124,back,front-.007,trim,20)
    }
  }
}
