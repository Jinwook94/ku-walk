import {hillStripeCorner} from './chamsari-hill'
import type { GeometryBatch,Vertex } from './meshes'
import { kuRoadPaint,kuAnamGranitePavers,kuTactileDots } from './ku-street-materials'
import { Color } from 'three'
import type { Geography, RoadSegment } from './geo'

type Ground = [number,number]
type Surface = (outline:Ground[],lift:number,tint:Color,kind:number)=>void
type Fixture = (x:number,y:number,z:number,w:number,h:number,d:number,tint:Color)=>void

export const chamsariGreen = new Color('#3d8e62')
const stripe = new Color('#f0efdf')
const paving = new Color('#b6b3a9')
const tactile = new Color('#dcb548')
const bollard = new Color('#353b38')
const concrete = new Color('#82837c')
const darkMetal = new Color('#454b49')

// Crossings on 고려대로24길, seen in the July Kakao and September Naver 2026 views.
// Extents and curb offsets are estimated against the public road centerlines.
const crossings = [[-542.9,492.8],[-539.4,597.2],[-536.7,677.6]] as const

// The north entrance's green paint continues past the turn towards Yeopsari-gil.
export function chamsariEntrancePaint(surface:Surface,batch:GeometryBatch,geo:Geography,label:number) {
  const point=(u:number,z:number):Ground=>[-545.58+(z-407.2)*.032+u,z]
  const band=(l:number,r:number,a:number,b:number,lift:number,tint:Color,kind=kuRoadPaint)=>
    surface([point(l,a),point(r,a),point(r,b),point(l,b)],lift,tint,kind)
  const yellow=new Color('#e5ad33')
  band(-2.62,2.49,395.1,414.21,.211,chamsariGreen)
  for(const x of [-1.86,-.72,.44,1.59])band(x-.29,x+.29,410.24,413.49,.229,stripe)
  // The two side streets are staggered. The west arm runs diagonally towards the station.
  for(const side of [-1,1]){
    const z=side<0?403.7:407.2
    // The zebra stripes come from the mapped side-street polygons.
    if(side<0)band(-4.1,-2.62,z-2.71,z+2.71,.212,chamsariGreen)
    else band(2.49,4.07,z-2.71,z+2.71,.212,chamsariGreen)
    const edge=side<0?-2.6:2.47
    for(const [a,b] of [[395.1,z-2.71],[z+2.71,414.21]]){
      band(edge-.051,edge+.051,a,b,.226,yellow)
      const l=side<0?-4.76:2.55,r=side<0?-2.68:4.81
      band(l,r,a,b,.21,paving,kuAnamGranitePavers)
      const t=a===395.1?b-.67:a+.1
      band(l+.39,r-.34,t,t+.56,.224,tactile,kuTactileDots)
    }
  }
  band(-2.39,2.3,395.68,396.03,.228,stripe)
  band(.31,.417,396.13,403.77,.228,stripe)
  band(-1.18,-1,397.81,400.24,.228,stripe)
  surface([point(-1.61,398.14),point(-1.09,396.87),point(-.57,398.14)],.23,stripe,kuRoadPaint)
  anamRoadText(batch,geo,label,(u,v)=>point(-2.34+2.47*u,403.52-2.93*v))
}

export function anamRoadText(batch:GeometryBatch,geo:Geography,label:number,at:(u:number,v:number)=>Ground){
  const vertex=(u:number,v:number):Vertex=>{
    const [x,z]=at(u,v)
    return [x,geo.meshHeight(x,z)+.238,z]
  }
  for(let i=0;i<6;i++)for(let j=0;j<6;j++){
    const l=i/6,r=(i+1)/6,b=j/6,t=(j+1)/6
    batch.tri(vertex(l,b),vertex(r,b),vertex(r,t),stripe,[0,1,0],37,label,[[l,b],[r,b],[r,t]])
    batch.tri(vertex(l,b),vertex(r,t),vertex(l,t),stripe,[0,1,0],37,label,[[l,b],[r,t],[l,t]])
  }
}

export function isChamsariMain(segment:RoadSegment) {
  const [kind,,lanes,layer,oneway,name] = segment.road
  return kind===4 && lanes===1 && !layer && Boolean(oneway) && name==='고려대로24길'
}

// The first straight section of 고려대로26길 is gray interlocking paving.
export function isYeopsariMain(segment:RoadSegment) {
  return segment.road[5]==='고려대로26길' && segment.road[4]===1 &&
    !segment.road[3] && Math.abs(segment.dx)<Math.abs(segment.dz)*.10 &&
    segment.ax>-501 && segment.ax<-488 && segment.az<590
}

export function anamStreetDetails(geo:Geography,surface:Surface,fixture:Fixture,index:number) {
  const [x,z] = crossings[index]
  const yaw = -.033
  const a = Math.cos(yaw), b = Math.sin(yaw)
  const at = (u:number,v:number):Ground => [x+a*u-b*v,z+b*u+a*v]
  const ground = (left:number,right:number,near:number,far:number,lift:number,tint:Color,kind:number) =>
    surface([at(left,near),at(right,near),at(right,far),at(left,far)],lift,tint,kind)
  const post = (u:number,v:number,width:number,height:number,tint:Color,raise=0) => {
    const [px,pz] = at(u,v)
    fixture(px,geo.meshHeight(px,pz)+raise,pz,width,height,width,tint)
  }
  // The asphalt and sidewalk ribbons already rise .175 and .186 m above terrain.
  ground(-2.06,2.06,-6.9,6.9,.211,chamsariGreen,kuRoadPaint)
  ground(index===0?-2.06:-5.2,index===2?6.4:5.45,-3.21,3.21,.213,chamsariGreen,kuRoadPaint)
  for(const side of [-1,1]){
    const a=side<0?-6.46:3.56
    for(const u of [-1.5,-.5,.5,1.5])ground(u-.26,u+.26,a,a+2.89,.231,stripe,kuRoadPaint)
    if(index===2 && side<0){
      for(const v of [-2.4,-1.2,0,1.2,2.4])ground(-5.06,-2.12,v-.31,v+.31,.231,stripe,kuRoadPaint)
    }
  }
  for (const side of [-1,1]) {
    const lo = Math.min(side*2.07,side*3.35), hi = Math.max(side*2.07,side*3.35)
    for(const v of [-5,5]){
      if(index===0&&side<0)continue
      ground(lo,hi,v-1.74,v+1.74,.215,paving,kuAnamGranitePavers)
      ground(lo+.2,hi-.2,v-.69,v+.69,.226,tactile,kuTactileDots)
      post(side*2.7,v+1.27,.093,.77,bollard,.18)
      post(side*2.7,v+1.27,.098,.10,stripe,.82)
    }
  }
  if(index===0)return
  post(-3.0,-3.6,.23,8.3,concrete,.06)
  const [px,pz] = at(-2.97,-3.6)
  fixture(px,geo.meshHeight(px,pz)+7.63,pz,.84,.10,.11,darkMetal)
}

export const chamsariCrossings = crossings

// Keep each marking in the tile under its centre. Distances follow the
// northbound one-way street, with a change of heading at the CU junction.
export function chamsariSouthPaint(geo:Geography,tile:(x:number,z:number)=>GeometryBatch,
  surface:(batch:GeometryBatch,...args:Parameters<Surface>)=>void,
  [oneWay,limit,bike,priority]:[number,number,number,number]){
  const p=(u:number,z:number):Ground=>[-536.7+(z-677.6)*(z<677.6?2.7/80.4:2.5/64)+u,z]
  function word(label:number,z:number,w:number,h:number){
    anamRoadText(tile(...p(0,z)),geo,label,(u,v)=>p((u-.5)*w,z+(.5-v)*h))
  }
  function stroke(x:number,z:number,a:number,b:number,w:number){
    const length=Math.hypot(x-a,z-b),dx=(b-z)*w/(2*length),dz=(x-a)*w/(2*length)
    surface(tile(...p(0,(z+b)/2)),[p(x-dx,z-dz),p(a-dx,b-dz),p(a+dx,b+dz),p(x+dx,z+dz)],.226,stripe,kuRoadPaint)
  }
  function cycle(z:number,double:boolean){
    for(const x of [-.59,.59]){
      for(let i=0;i<16;i++){
        const a=i*Math.PI/8,b=a+Math.PI/8
        stroke(x+.38*Math.cos(a),z+.62*Math.sin(a),x+.38*Math.cos(b),z+.62*Math.sin(b),.093)
      }
      for(let i=0;i<(double?2:1);i++)stroke(x*1.49,z-1.18-i*.81,0,z-1.98-i*.81,.19)
    }
    stroke(-.59,z,-.21,z-1,.096)
    stroke(-.34,z-.68,.3,z-.68,.1)
    stroke(.3,z-.68,.59,z,.105)
    stroke(-.24,z-1,.08,z-1,.092)
    stroke(.15,z-.81,.48,z-.81,.095)
  }
  cycle(618.5,true)
  word(oneWay,613.56,2.76,2.71)
  word(limit,659.8,1.9,3.38)
  for(const side of [-1,1]){
    stroke(0,705.92,side*.81,708.18,.18)
    stroke(side*.81,708.18,0,710.47,.18)
  }
  cycle(716.38,false)
  word(bike,719.05,2.48,1.94)
  word(priority,721.63,2.65,2.03)
}

// Match side streets by the first surveyed vertex, leaving the arterial
// crossing at Anam Five-way on its original asphalt.
const branchCrossings=[hillStripeCorner,[-541.66,409.64],[-552.34,400.82],[-537.88,496.64],[-548.89,490.69],
  [-544.6,600.4],[-534.09,600.31],[-530.51,683.22]]
export const chamsariBranch=(x:number,z:number)=>branchCrossings.some(([a,b])=>a===x && b===z)

// West-edge paint is now drawn from the same centreline as the kerb.
const westDashes=[[-537.34,688.52],[-539.04,675.06],[-545.36,488.89],[-541.14,593.13]]
export const chamsariDash=(x:number,z:number)=>westDashes.some(([a,b])=>a===x && b===z)
