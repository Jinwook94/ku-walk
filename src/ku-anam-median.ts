import { paveAnamExit2 } from './ku-anam-exit2'
import { Color } from 'three'
import type { Geography } from './geo'
import type { GeometryBatch, Normal, Vertex } from './meshes'

import { kuRoadAsphalt,kuRoadPaint } from './ku-street-materials'

type Point=[number,number]
type Pave=(outline:Point[],lift:number,color:Color,kind:number)=>void
function run(start:Point,end:Point,pitch:number){
  const length=Math.hypot(end[0]-start[0],end[1]-start[1])
  return {start,length,east:(end[0]-start[0])/length,south:(end[1]-start[1])/length,count:Math.round(length/pitch)}
}
// Leave the marked political gate and Anam Station crossings clear.
const station=run([-515.21,377.40],[-448.8,374.78],3.1)
const west=run([-406.31,372.99],[-346,370.14],2.15)
const eastSide=run([-346,370.14],[-274.55,366.26],2.15)
const runs=[station,west,eastSide]
const cones:Point[]=[-408.4,-410.6,-412.8,-415,-417.2,-419.4,-421.6,-423.8].map(x=>[x,372.99-(x+406.31)*.044])
for(const x of [-517.6,-519.8,-522])cones.push([x,377.4-(x+515.21)*.0395])
const iron=new Color('#333534')
const wrap=new Color('#e3b137')
const cap=new Color('#4c4e47')

export function kuAnamMedianBlocks(x:number,z:number,radius=0) {
  if(x< -530-radius || x> -274+radius || z<366-radius || z>379+radius)return false
  if(cones.some(([a,b])=>Math.hypot(a-x,b-z)<.091+radius))return true
  return runs.some(({start,length,east,south})=>{
    const dx=x-start[0],dz=z-start[1]
    const u=dx*east+dz*south,v=dz*east-dx*south
    return Math.hypot(Math.max(0,-u,u-length),Math.max(0,Math.abs(v)-.108))<=radius
  })
}

export function kuAnamMedian(batch:GeometryBatch,geo:Geography,pave:Pave) {
  paveAnamExit2(batch,geo,pave)
  for(const section of runs)drawRun(batch,geo,section)
  const orange=new Color('#ec6228'),white=new Color('#f0ede0')
  for(const [x,z] of cones){
    const y=geo.meshHeight(x,z)+.184
    const rim=(i:number,h:number,r:number):Vertex=>[x+Math.cos(i*Math.PI/5)*r,y+h,z+Math.sin(i*Math.PI/5)*r]
    for(let j=0;j<10;j++){
      const a=(j+.5)*Math.PI/5
      for(const [lo,hi,r,c] of [[0,.043,.113,orange],[.043,.72,.048,orange],[.44,.49,.049,white],[.567,.617,.049,white]] as const){
        batch.quad(rim(j,lo,r),rim(j+1,lo,r),rim(j+1,hi,r),rim(j,hi,r),c,[Math.cos(a),0,Math.sin(a)],6)
      }
      batch.tri([x,y+.723,z],rim(j+1,.72,.048),rim(j,.72,.048),orange,[0,1,0],6)
    }
  }
  const amber=new Color('#e1a234'),chalk=new Color('#e6e3df'),red=new Color('#a65d53')
  function point(x:number,d:number):Point {
    const {start,east,south}=x< -448?station:x< -346?west:eastSide
    return [x,start[1]+(x-start[0])*south/east+d]
  }
  function stripe(a:number,b:number,d:number,t:number,w:number){
    pave([point(a,d-w),point(b,t-w),point(b,t+w),point(a,d+w)],.21,amber,kuRoadPaint)
  }
  for(const side of [-1,1])stripe(-530,-515.21,.439*side,.274*side,.062)
  const rose=new Color('#e995b9')
  for(const d of [-1.75,-5.028]){
    for(let x=-529;x< -497;x+=8){
      pave([point(x,d-.177),point(x+6.6,d-.177),point(x+6.6,d+.177),point(x,d+.177)],.211,rose,kuRoadPaint)
      pave([point(x+6.6,d-.177),point(x+7.32,d),point(x+6.6,d+.177)],.211,chalk,kuRoadPaint)
    }
  }
  const width=(x:number)=>.31+Math.max(0,Math.min(1,(x+375)/10,(-337-x)/8))*.47
  for(let x=-428;x< -275;x++){
    for(const sign of [-1,1])stripe(x,x+1,sign*width(x),sign*width(x+1),.062)
    if(x>=-372 && x<=-342 && x%2===0)stripe(x,x+.78,-width(x),width(x+.78),.116)
  }
  // Follow the terrain above the +0.175 m road surface and below the surveyed +0.202 m lines.
  const pavement=new Color('#818182')
  for(const [a,b] of [[-429,-346],[-346,-275]]){
    pave([point(a,-6.42),point(b,-6.42),point(b,7.6),point(a,7.6)],.182,pavement,kuRoadAsphalt)
  }
  // Faded curbside strip east of the construction hoarding.
  pave([point(-316,5.47),point(-277,5.47),point(-277,8.47),point(-316,8.47)],.191,red,kuRoadAsphalt)
  for(const d of [5.49,8.39]){
    pave([point(-298,d),point(-280,d),point(-280,d+.094),point(-298,d+.094)],.209,chalk,kuRoadPaint)
  }
  // Two eastbound arrows before the turn-off at the island.
  for(const d of [1.87,4.774]){
    pave([point(-281.3,d-.106),point(-278.33,d-.106),point(-278.33,d+.106),point(-281.3,d+.106)],.212,chalk,kuRoadPaint)
    pave([point(-278.33,d-.548),point(-276.29,d),point(-278.33,d+.548)],.212,chalk,kuRoadPaint)
  }
  for(const center of [-360,-499.8])for(const offset of [2.23,5.46]){
    for(const sign of [-1,1])for(const side of [-1,1]){
      const u=center+sign*1.877
      pave([point(u,offset),point(center,offset+side*.713),point(center,offset+side*.536),point(u-sign*.411,offset)],center===-360?.195:.214,chalk,kuRoadPaint)
    }
  }
}
function drawRun(batch:GeometryBatch,geo:Geography,section:ReturnType<typeof run>){
  const {start,east,south,count,length}=section
  const across:Normal=[-south,0,east], up:Normal=[0,1,0]
  const at=(distance:number,offset:number,h:number):Vertex=>{
    const x=start[0]+east*distance-south*offset,z=start[1]+south*distance+east*offset
    return [x,geo.meshHeight(x,z)+(section===station?.164:.198)+h,z]
  }
  const rail=(u0:number,u1:number,h:number)=>{
    const b=.022
    batch.quad(at(u0,b,h-b),at(u1,b,h-b),at(u1,b,h+b),at(u0,b,h+b),iron,across,6)
    batch.quad(at(u1,-b,h-b),at(u0,-b,h-b),at(u0,-b,h+b),at(u1,-b,h+b),iron,[south,0,-east],6)
    batch.quad(at(u0,-b,h+b),at(u1,-b,h+b),at(u1,b,h+b),at(u0,b,h+b),cap,up,6)
  }
  for(let i=0;i<=count;i++) {
    const u=length*i/count
    const [x,y,z]=at(u,0,0)
    const rim=(side:number,h:number,r:number):Vertex=>[x+Math.cos(side*Math.PI/5)*r,y+h,z+Math.sin(side*Math.PI/5)*r]
    if(section!==eastSide || i>0)for(let j=0;j<10;j++) {
      const theta=(j+.5)*Math.PI/5
      const n:Normal=[Math.cos(theta),0,Math.sin(theta)]
      for(const [lo,hi,r,c] of [[0,.04,.11,cap],[.04,.77,.072,iron],[.32,.382,.075,wrap],[.59,.657,.075,wrap]] as const) {
        batch.quad(rim(j,lo,r),rim(j+1,lo,r),rim(j+1,hi,r),rim(j,hi,r),c,n,6)
      }
      batch.tri([x,y+.80,z],rim(j+1,.77,.072),rim(j,.77,.072),cap,up,6)
    }
    if(i<count) for(const h of [.207,.419,.647]) rail(u,u+length/count,h)
  }
}

// Paired arms above the two carriageways, east of the station zebra.
export const stationSignPosts=[
  {point:[-510.54,367.58] as Point,r:.198},
  {point:[-508.63,384.96] as Point,r:.142},
]
