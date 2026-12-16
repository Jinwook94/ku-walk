import { Color } from 'three'
import { Wall } from './gwanak-facades'
import type { Geography } from './geo'
import type { GeometryBatch, Normal, Vertex } from './meshes'
import { artistsShelterLength, artistsShelterPoint, artistsShelterDepth } from './sadang-artists-stop-layout'

type Ground=[number,number]
type Pave=(outline:Ground[],lift:number,pigment:Color,kind:number)=>void
const coal=new Color('#30393b')
const roof=new Color('#3c4445')
const fabric=new Color('#56615d')
const pale=new Color('#adad9e')
const slate=new Color('#888d8f')
const glass=new Color('#789e9d')
const display=new Color('#d2e1dd')
const asphalt=new Color('#5c6063')
const soil=new Color('#595341')
const tactile=new Color('#bc9847')
const green=new Color('#596748')

// Southern kerb traced just outside the city's yellow edge marking.
// Last value sets the building-side paving width at each break in the kerb.
const kerb=[
  [897.3,125.40,2.80],[903,123.97,9.14],[911,121.93,9.42],
  [919.3,119.68,9.45],[926.8,117.68,9.66],[935.8,115.24,10.36],
  [945.6,112.50,11.72],[955,109.78,11.87],[966,107.20,7.0],
  [973.7,105.32,9.52],[986.2,102.48,9.42],[996,100.33,9.04],[999,99.71,9.09],[1001.5,99.16,2.8],
] as const

export function sadangArtistsStreet(batch:GeometryBatch,glazing:GeometryBatch,geo:Geography,signOffset:number,pave:Pave) {
  for(let i=1;i<kerb.length;i++){
    const [ax,az,aw]=kerb[i-1],[bx,bz,bw]=kerb[i]
    const edge=(t:number,d:number):Ground=>[ax+(bx-ax)*t,az+(bz-az)*t+d]
    const tint=i>9?new Color('#92928a'):slate
    pave([edge(0,-3.1),edge(1,-3.1),edge(1,0),edge(0,0)],.169,asphalt,4)
    pave([edge(0,0),edge(1,0),edge(1,bw),edge(0,aw)],.237,tint,36)
    pave([edge(0,.01),edge(1,.01),edge(1,.23),edge(0,.23)],.270,pale,20)
    const tactileOffset=i<3||i>9?2.57:3.52
    pave([edge(0,tactileOffset),edge(1,tactileOffset),edge(1,tactileOffset+.24),edge(0,tactileOffset+.24)],.256,tactile,9)
    const wall=(t:number,d:number,height:number):Vertex=>{
      const [x,z]=edge(t,d)
      return [x,geo.meshHeight(x,z)+height,z]
    }
    const length=Math.hypot(bx-ax,bz-az)
    const n:Normal=[(bz-az)/length,0,-(bx-ax)/length]
    batch.quad(wall(0,.015,.164),wall(1,.015,.164),wall(1,.015,.270),wall(0,.015,.270),pale,n,20)
    // Continuous low beds in the photo, with clear boarding area and stair entrances.
    if(i===2||i===3||i===11||i===12){
      pave([edge(.06,.38),edge(.94,.38),edge(.94,1.50),edge(.06,1.50)],.275,soil,20)
      const count=Math.floor(length/.78)
      for(let j=1;j<count;j++){
        const t=j/count, start=edge(t,.87),end=edge(Math.min(.99,t+.09),.87)
        if(i===3 && start[0]>913.8)continue
        const y=geo.meshHeight(...start)+.269
        const shrubs=new Wall(batch,[start[0],y,start[1]],[end[0],y,end[1]],n,1)
        shrubs.leaves(.31,.04,0,.38,.39)
        shrubs.round(.31,.04,.08,.46,.31,.26,green,green,29)
      }
    }
  }
  const back=artistsShelterDepth,w=artistsShelterLength
  const under=artistsShelterPoint(w*.5,back*.5)
  const y=geo.meshHeight(...under)+.247
  const point=(u:number,d:number):Vertex=>{
    const [x,z]=artistsShelterPoint(u,d)
    return [x,y,z]
  }
  const [a,b]=[point(0,0),point(w,0)]
  const span=Math.hypot(b[0]-a[0],b[2]-a[2])
  const shelter=new Wall(batch,a,b,[ (a[2]-b[2])/span,0,(b[0]-a[0])/span ],2.57)
  for(const u of [.045,w-.045])for(const d of [.065,back-.070]){
    shelter.fixture(u-.044,u+.045,-.135,2.46,d-.045,d+.047,coal)
  }
  shelter.fixture(-.111,w+.114,2.434,2.544,-.119,back+.22,roof,20)
  shelter.fixture(-.100,w+.103,2.364,2.446,-.121,-.074,coal)
  shelter.translucentPane(glazing,.075,w-.084,.25,2.34,glass,.058,.38)
  for(const p of [0,w]){
    const side=shelter.segment([p,.082],[p,back-.061])
    side.translucentPane(glazing,.02,side.width-.025,.22,2.36,glass,.013,.26)
    side.panel(.018,side.width-.02,.18,.221,coal,.029)
  }
  shelter.fixture(.16,.95,.306,2.251,.038,.125,coal)
  shelter.panel(.205,.903,.361,2.196,display,.145)
  const routesLeft=1.094,routesRight=3.63
  shelter.fixture(routesLeft,routesRight,.377,2.24,.037,.125,coal)
  shelter.naksSign('sadangArtistsStop',signOffset,2.37,2.164,.150)
  shelter.naksSign('sadangArtistsStopNumber',signOffset,.52,2.278,.155)
  shelter.naksSign('sadangArtistsBusRoutes',signOffset,2.36,1.303,.148)
  shelter.fixture(1.18,3.63,.419,.495,.184,.595,fabric)
  for(const u of [1.34,3.47]) shelter.fixture(u-.05,u+.05,0,.418,.208,.53,coal)
  shelter.fixture(3.78,4.08,1.64,2.16,.032,.142,coal)
  for(const h of [1.81,1.90,1.99]){
    shelter.panel(3.82,4.04,h,h+.015,display,.155,42)
  }
  const band=(u1:number,u2:number,v1:number,v2:number)=>[
    artistsShelterPoint(u1,v1),artistsShelterPoint(u2,v1),
    artistsShelterPoint(u2,v2),artistsShelterPoint(u1,v2),
  ]
  pave(band(-.18,w+.56,back+.09,back+.37),.278,tactile,9)
  pave(band(-.18,.12,back+.37,back+1.02),.270,tactile,9)
}
