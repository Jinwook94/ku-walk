import type { Point, SurveyCrossing, WorldData } from './geo'

type Ground = [number,number]
export const bongcheon244Center:Ground=[-26.5,67.2]
export const bongcheon244Axis:Ground=[.898,.440]
export const bongcheon244Poles = [
  {position:[-28.78,53.98] as Ground,height:10.55,radius:.192,transformer:true},
  {position:[2.30,68.98] as Ground,height:9.55,radius:.156,transformer:false},
  {position:[-39.19,49.92] as Ground,height:9.90,radius:.158,transformer:false},
]
const west:SurveyCrossing=[-.45173,.89215,[[-33.09,52.47,-27.81,55.00,-34.14,67.50,-39.41,64.95]],.51]
const south:SurveyCrossing=[.898,.440,[[-31.71,69.68,-26.02,72.20,-27.13,74.68,-32.86,72.15]]]
const oldCrossings:Ground[]=[[-28.9,74.8],[-32.7,61.6],[-20.9,57.6]]
const easternCrossingCorner:Ground=[-24.41,73.72]

function samePoint(x:number,z:number,[a,b]:Ground) {
  return Math.abs(x-a)<.02 && Math.abs(z-b)<.02
}

const streetTreeCorrections:{source:Ground;along:number;across:number}[]=[
  {source:[-34.7,54.6],along:-13.02,across:-10.98},
  {source:[-33.8,70.7],along:-5.17,across:7.82},
  {source:[-16.6,62.4],along:6.82,across:-9.67},
]

export function bongcheon244TreePoints(points:Point[]) {
  const [x,z]=bongcheon244Center,[east,south]=bongcheon244Axis
  return points.map((point):Point=>{
    const [kind,px,pz,...details]=point
    const survey=kind===4 && streetTreeCorrections.find(({source})=>samePoint(px,pz,source))
    if(!survey) return point
    const {along,across}=survey
    return [kind,x+east*along-south*across,z+south*along+east*across,...details]
  })
}

export function bongcheon244Markings(markings:WorldData['markings'],points:Point[]) {
  if(!markings) return markings
  const crossings=markings.crossings.map((crossing):SurveyCrossing=>{
    const [x,z]=crossing[2][0]
    return samePoint(x,z,easternCrossingCorner) ? [crossing[0],crossing[1],crossing[2],.51] : crossing
  })
  for(const crossing of [west,south]) {
    if(!crossings.some(existing=>samePoint(existing[2][0][0],existing[2][0][1],
      [crossing[2][0][0],crossing[2][0][1]]))) crossings.push(crossing)
  }
  const replacedPoints=new Set(markings.replacedPoints)
  for(const [i,[kind,x,z]] of points.entries()) {
    if(kind===5 && oldCrossings.some(at=>samePoint(x,z,at))) replacedPoints.add(i)
  }
  return {...markings,crossings,replacedPoints:[...replacedPoints]}
}

export function bongcheon244Obstacle(x:number,z:number) {
  return bongcheon244Poles.some(({position:[a,b],radius})=>(x-a)**2+(z-b)**2<radius**2)
}
