import {campusWorld} from './ku-campus-layout'
import type { Road } from './geo'

type Point = [number,number]
type Tags = Record<string,string>
type Ground = (x:number,z:number)=>number
type Plane = [number,number,number]

// Keep surveyed geometry in control at the dorms, lawn, station entrances,
// library, memorial, political gate, Hwajeong and the old exchange.
const custom = new Set([
  // The retained paths below overlap building or retaining-wall collisions.
  '803710533','393240562','448713871','1459536136',
  '792411487','808222742','828743227','394382780','802936077','803044658',
  '803623213','943702813','804525724','804525725','804525727','804525728','804525730',
  '819103568','819103570','860888128','860888132','860888135','944932590',
  '807198495','837483266','829085903','1494626163','1494626164','1495140502','1495140511',
])

function direction(a:Point,b:Point):Point {
  const dx=b[0]-a[0],dz=b[1]-a[1],len=Math.hypot(dx,dz)
  return [dx/len,dz/len]
}

function joint([x,z]:Point,[a,b]:Point):Point {
  const scale=1/(1+x*a+z*b)
  return [-(z+b)*scale,(x+a)*scale]
}

// A common cross-section at each OSM node keeps bends closed. Project the
// same tread boundaries for the visible surface and foot contact.
function flight(a:Point,b:Point,start:Point,end:Point,half:number,low:number,high:number,count:number,tags:Tags,landing=0) {
  const [dx,dz]=direction(a,b),length=Math.hypot(b[0]-a[0],b[1]-a[1])
  const at=(t:number,u:number):Point=>[
    a[0]+dx*length*t+u*(start[0]+t*(end[0]-start[0])),
    a[1]+dz*length*t+u*(start[1]+t*(end[1]-start[1])),
  ]
  const corners=[at(0,-half),at(1,-half),at(1,half),at(0,half)]
  const xs=corners.map(p=>p[0]),zs=corners.map(p=>p[1])
  const bounds:[number,number,number,number]=[Math.min(...xs),Math.min(...zs),Math.max(...xs),Math.max(...zs)]
  const planes=corners.map(([x,z],i):Plane=>{
    const [xx,zz]=corners[(i+1)%4],nx=z-zz,nz=xx-x
    return [nx,nz,nx*x+nz*z]
  })
  const skewA=start[0]*dx+start[1]*dz,skewB=end[0]*dx+end[1]*dz
  function local(x:number,z:number) {
    const u=(z-a[1])*dx-(x-a[0])*dz
    const t=((x-a[0])*dx+(z-a[1])*dz-u*skewA)/(length+u*(skewB-skewA))
    return {u,t}
  }
  // Distribute any extra run over level rests between flights.
  const rests=Math.floor((count-1)/12)
  const extra=rests ? Math.max(0,Math.min(1.05,(length-landing-count*.29)/rests)) : 0
  const run=(length-landing-rests*extra)/count
  const edges=Array.from({length:count+1},(_,i)=>(i*run+(i?landing:0)+Math.min(rests,Math.floor(i/12))*extra)/length)
  const y=(i:number)=>low+(high-low)*(i+.5)/count
  function height(t:number) {
    let i=0
    while(i+1<count && edges[i+1]<=t)i++
    return y(i)
  }
  const rails=[-1,1].filter(side=>{
    const name=side<0?'left':'right'
    return (tags['handrail:'+name] ?? tags.handrail)==='yes' || tags.handrail===name || tags.handrail==='both'
  }).map(side=>side*(half-.065))
  return {bounds,planes,at,local,height,edges,y,rails,half,dx,dz,length,tags}
}

export type FootFlight=ReturnType<typeof flight>

export function stairFlights(road:Road,id:string,tags:Tags,terrain:Ground):FootFlight[] {
  if(tags.highway!=='steps'||road[3]||custom.has(id)||tags.indoor==='yes'||Number(tags.layer)<0)return []
  // BxLHtsqPheqxrWaSV6veOA shows the timber landing west of the hump.
  if(id==='923278842')tags={...tags,handrail:'both',surface:'concrete'}
  const timber=id==='787353488'
  if(timber)tags={...tags,surface:'wood',handrail:'both',material:'wood'}
  const ring=road[6],half=timber?1.25:road[1]/2
  const mapped=Array.from({length:ring.length/2},(_,i):Point=>[ring[i*2],ring[i*2+1]])
  // The mapped upper endpoint is inside the surveyed north basin hedge.
  // Meet the open paving instead, retaining the source polyline in WorldData.
  if(id==='392740612')mapped[mapped.length-1]=[-372.2,26.1]
  if(timber)mapped[0]=campusWorld(121.6,135.85)
  // Both OSM nodes sit on the service-road centrelines. The physical
  // stair and railings stop at the kerbs, leaving both turns clear.
  if(id==='923278842'){
    const [dx,dz]=direction(mapped[0],mapped[1])
    mapped[0]=[mapped[0][0]+3.45*dx,mapped[0][1]+3.45*dz]
    mapped[1]=[mapped[1][0]-2.8*dx,mapped[1][1]-2.8*dz]
  }
  const points=[mapped[0]]
  function refine(a:Point,b:Point){
    const len=Math.hypot(b[0]-a[0],b[1]-a[1])
    if(len>6 && !tags.step_count){
      const mid:Point=[(a[0]+b[0])/2,(a[1]+b[1])/2]
      const error=Math.abs(terrain(...mid)-(terrain(...a)+terrain(...b))/2)
      if(len>12 || error>.22){
        refine(a,mid)
        refine(mid,b)
        return
      }
    }
    points.push(b)
  }
  for(let i=1;i<mapped.length;i++)refine(mapped[i-1],mapped[i])
  const levels=points.map(p=>terrain(...p)+.15)
  const rise=levels.at(-1)!-levels[0]
  // A coarse DEM cannot resolve every short flight. Never reverse a tagged
  // incline or create a fictitious drop at a flat junction.
  if(Math.abs(rise)<.28 || (tags.incline==='up' && rise<0) || (tags.incline==='down' && rise>0))return []
  const dirs=points.slice(1).map((p,i)=>direction(points[i],p))
  const joints=points.map((_,i)=>joint(dirs[i-1]??dirs[0],dirs[i]??dirs.at(-1)!))
  // The deck meets the curb squarely, then turns into the uphill flight.
  // Preserve unit lateral projection so local() still inverts at() at both rails.
  if(timber){
    const [x,z]=campusWorld(122.6,135.85),[a,b]=points[0],[dx,dz]=dirs[0]
    const projection=(z-b)*dx-(x-a)*dz
    if(projection>.45)joints[0]=[(x-a)/projection,(z-b)/projection]
  }
  const result:FootFlight[]=[]
  const measured=Number(tags.step_count)
  let assigned=0,travel=0
  const total=levels.slice(1).reduce((s,y,i)=>s+Math.abs(y-levels[i]),0)
  for(let i=0;i<dirs.length;i++){
    const diff=Math.abs(levels[i+1]-levels[i])
    travel+=diff
    const count=Number.isInteger(measured)&&measured>0 ? Math.round(measured*travel/total)-assigned :
      Math.max(1,Math.round(diff/.16))
    assigned+=count
    const len=Math.hypot(points[i+1][0]-points[i][0],points[i+1][1]-points[i][1])
    if(!count || count>len/.20 || diff/count>.22 || !Number.isFinite(len) || len<.3)return []
    const f=flight(points[i],points[i+1],joints[i],joints[i+1],half,levels[i],levels[i+1],count,tags,timber && !i?Math.min(2.18,Math.max(0,len-count*.29)):0)
    for(const side of [-half,half]){
      const [x,z]=f.at(0,side),[u,v]=f.at(1,side)
      if(!((u-x)*f.dx+(v-z)*f.dz>.20*count))return []
    }
    result.push(f)
  }
  return result
}
