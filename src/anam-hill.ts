import {Color} from 'three'
import type {Geography} from './geo'
import type {GeometryBatch,Vertex,Normal} from './meshes'

type Point=[number,number]
type Surface=(ring:Point[],height:number,tint:Color,kind:number)=>void
const lane:Point[]=[[-577.6,-91.3],[-616.5,-101.4],[-621.3,-103.7],[-625.7,-107.6],
  [-627.4,-111],[-628.6,-118.3],[-630,-159.1],[-630.1,-163.2]]
const distance=(a:Point,b:Point)=>Math.hypot(b[0]-a[0],b[1]-a[1])
const lengths=lane.slice(1).map((b,i)=>distance(lane[i],b))
const run=lengths.reduce((a,b)=>a+b)
function point(at:number,offset:number):Point{
  let i=0
  while(i<lengths.length-1 && at>lengths[i])at-=lengths[i++]
  const a=lane[i],b=lane[i+1],dx=(b[0]-a[0])/lengths[i],dz=(b[1]-a[1])/lengths[i]
  return [a[0]+at*dx-offset*dz,a[1]+at*dz+offset*dx]
}
export const hillTrees:[number,number,number][]=[]
const lamps=[4,27,54,77,97].map(at=>point(at,3.78))
for(let i=0;i<23;i++){
  const at=1.7+i*4.59
  for(const side of [-1,1]){
    if((side<0 && at>85 && at<99)||lamps.some(([x,z])=>distance(point(at,4.6*side),[x,z])<1.8))continue
    hillTrees.push([...point(at,side*(4.65+.52*Math.sin(i*4.31))),6.3+2.64*Math.cos(i*2.56+side)])
    if(i%2===0 && (side>0||at<28))hillTrees.push([...point(at+1.78,side*7.72),8.66])
  }
}
const stones=Array.from({length:54},(_,i)=>point(i*1.08,3.25))
export function hillBlocks(x:number,z:number,r:number){
  if(x> -574||x< -642||z< -166||z> -82)return false
  return lamps.some(([a,b])=>Math.hypot(x-a,z-b)<.107+r) ||
    stones.some(([a,b])=>Math.hypot(x-a,z-b)<.43+r) ||
    hillTrees.some(([a,b])=>Math.hypot(x-a,z-b)<.158+r)
}
const kerb=new Color('#c1bdae'),stripe=new Color('#e8e2d2'),amber=new Color('#e5ae35')
const granite=['#625f5a','#77756c','#8c8b82','#99958d','#575956'].map(c=>new Color(c))
const shaft=new Color('#b5b6b2'),light=new Color('#fff7d9')
export function hillPaving(surface:Surface){
  function ribbon(a:number,b:number,l:number,r:number,lift:number,tint:Color){
    surface([point(a,l),point(b,l),point(b,r),point(a,r)],lift,tint,5)
  }
  const asphalt=new Color('#49494b'),drain=new Color('#4d5050')
  let start=0
  for(const length of lengths){
    surface([point(start+.001,-2.71),point(start+length-.001,-2.71),
      point(start+length-.001,2.71),point(start+.001,2.71)],.182,asphalt,4)
    if(start>0){
      const joint=Array.from({length:16},(_,i):Point=>{
        const [x,z]=point(start,0)
        return [x+2.7*Math.cos(i*Math.PI/8),z+2.7*Math.sin(i*Math.PI/8)]
      })
      surface(joint,.184,asphalt,4)
    }
    for(const sign of [-1,1]){
      ribbon(start+.001,start+length-.001,sign*2.69,sign*2.93,.194,kerb)
      ribbon(start+.001,start+length-.001,sign*2.47,sign*2.57,.202,stripe)
    }
    start+=length
  }
  for(const a of [6,20,36,53,71,88,101]){
    ribbon(a,a+.68,2.34,2.73,.206,drain)
    for(let j=0;j<12;j++)ribbon(a+.021+j*.055,a+.044+j*.055,2.36,2.71,.213,kerb)
  }
  ribbon(run-11,run-8,-2.51,2.51,.215,amber)
  for(let i=0;i<6;i++){
    const l=-2.43+i*.77
    surface([point(run-11,l),point(run-8,l+.48),point(run-8,l+.84),point(run-11,l+.36)],.226,stripe,5)
  }
}

export function hillFixtures(batch:GeometryBatch,geo:Geography){
  function ring(x:number,z:number,y:number,rx:number,rz:number,phase:number,n=8):Vertex[]{
    return Array.from({length:n},(_,i)=>{
      const t=phase+i*Math.PI*2/n
      return [x+Math.cos(t)*rx,y,z+Math.sin(t)*rz]
    })
  }
  function connect(a:Vertex[],b:Vertex[],color:Color,cap=false){
    const center:Vertex=[(b[0][0]+b[b.length/2][0])/2,b[0][1],(b[0][2]+b[b.length/2][2])/2]
    for(let i=0;i<a.length;i++){
      const j=(i+1)%a.length,dx=a[j][0]-a[i][0],dz=a[j][2]-a[i][2]
      const length=Math.hypot(dx,dz)
      const normal:Normal=[dz/length,0,-dx/length]
      batch.quad(a[i],a[j],b[j],b[i],color,normal,6)
      if(cap)batch.tri(b[i],b[j],center,color,[0,1,0],6)
    }
  }
  for(const [i,[x,z]] of stones.entries()){
    const y=geo.meshHeight(x,z),h=.66+.137*Math.cos(i*3.8)
    const foot=ring(x,z,y-.22,.59,.47,i)
    const shoulder=ring(x,z,y+h-.17,.56,.37,i+.074)
    for(const [j,v] of shoulder.entries()){
      v[1]+=.063*Math.sin(i*2.68+j*3.47)
      v[0]+=.05*Math.sin(j*3.89)
    }
    connect(foot,shoulder,granite[(i*7)%5])
    connect(shoulder,ring(x+.052,z,y+h,.38,.28,i+.11),granite[(i*7+1)%5],true)
  }
  for(const [x,z] of lamps){
    const y=geo.meshHeight(x,z)
    const section=(bottom:number,top:number,r:number,s:number,tint:Color)=>
      connect(ring(x,z,y+bottom,r,r,0,12),ring(x,z,y+top,s,s,0,12),tint,true)
    section(-.1,.21,.14,.115,granite[0])
    section(.2,3.67,.069,.045,shaft)
    section(3.65,3.78,.12,.14,granite[1])
    section(3.78,4.09,.14,.22,light)
    section(4.09,4.15,.51,.51,shaft)
    section(4.15,4.23,.51,.12,kerb)
  }
}
