import type { Bounds, Polygon } from './geo'

type SurveySection = readonly [z:number, west:number, east:number]

// North of Hoegi-ro the two edges follow the mapped OSM water polygon. The
// continuation follows the mapped stream, deck and bank path in the photos.
const survey:readonly SurveySection[] = [
  [-419,364.0,364.6],[-399,356.8,364.6],[-369,347.2,354.8],
  [-282,318.5,325.7],[-215,295.6,302.8],[-182,283.2,291.7],
  [-158,275.2,283.2],[-138,270.4,276.9],[-110,261.7,267.2],
  [-73,248.9,254.0],[-30,233.7,239.0],[10,220.8,226.1],
  [53,202.9,209.2],[95,186.7,192.8],[143,168.7,173.8],
  [189,148.9,155.1],[232,131.5,137.0],
  [275,114.1,119.5],[307,100.3,105.4],
  [354,78.7,84.9],[395,64.3,70.0],[444,44.8,50.6],
]

// Longitudinal survey, Seoul Development Institute report 2006-R-38,
// figure 3-7. Bridge station 43+34 (Jongam Bridge) is at Hoegi-ro.
// Approximate the dated bed profile with its longitudinal trend and 35 cm
// of dry-weather water. Seasonal water heights are not available.
const bedGrade:readonly [station:number,elevation:number][] = [
  [1350,13.19],[1500,13.45],[1618,13.49],[1750,14.29],[1809,14.58],
  [1900,14.73],[1957,15.03],[2050,15.15],[2184,15.17],[2250,15.27],
  [2350,15.57],[2450,15.91],[2500,16.15],
]
const jongamBridgeZ=-171.7
const jongamBridgeStation=2184
const waterDepth=.35

const mix=(a:number,b:number,t:number)=>a+(b-a)*t
const eastMapEdge=364.6
export const kuStreamPathBand=8
// Existing OpenStreetMap cycleway centreline in the world projection.
const cycleway:readonly [z:number,x:number][] = [
  [-347.1,364.6],[-338.5,361.8],[-270.3,340.9],[-254.9,336.5],[-184.9,316.3],
  [-176.2,312.5],[-145.3,298.9],[-137.5,295.5],[-82.8,274],[-16.8,249.4],
  [52.6,221.7],[115.3,197.6],[170.8,176.3],[237.8,149.3],[328.8,109.8],
  [392.5,82.6],[448.3,61.6],
]

function eastPathEdges(z:number):[number,number] {
  const i=cycleway.findIndex(([next])=>next>=z)
  if (i<=0) return [eastMapEdge,eastMapEdge]
  const [az,ax]=cycleway[i-1],[bz,bx]=cycleway[i]
  const slope=(bx-ax)/(bz-az)
  const across=1.5*Math.hypot(1,slope)
  const center=ax+(z-az)*slope
  return [center-across,center+across]
}


export interface KuStreamSection {
  z:number
  west:number
  east:number
  water:number
  x:number[]
}

function makeSection(z:number,west:number,east:number):KuStreamSection {
  const toe=Math.min(.62,(east-west)*.25)
  const [left,right]=eastPathEdges(z)
  const exposedPath=z>=cycleway[0][0]
  const outer=exposedPath ? right+4.4 : east+6.7
  const bankTop=Math.min(eastMapEdge,outer)
  const shelf=Math.min(bankTop,east+1.6)
  const verge=Math.min(bankTop,exposedPath ? Math.max(shelf,left-.7) : bankTop)
  return {
    z,west,east,water:0,
    x:[west-5.5,west-1.4,west,west+toe,east-toe,east,shelf,verge,
      Math.min(bankTop,Math.max(verge,left)),Math.min(bankTop,Math.max(verge,right)),
      Math.min(bankTop,Math.max(verge,right+.65)),bankTop],
  }
}

export const kuStreamSections:KuStreamSection[] = [makeSection(...survey[0])]
for (let i=1;i<survey.length;i++) {
  const [az,aw,ae]=survey[i-1],[bz,bw,be]=survey[i]
  const count=Math.ceil((bz-az)/6)
  const stations=Array.from({length:count},(_,j)=>mix(az,bz,(j+1)/count))
  for (const [z] of cycleway) if (z>az && z<bz) stations.push(z)
  for (const z of [...new Set(stations)].sort((a,b)=>a-b)) {
    const t=(z-az)/(bz-az)
    kuStreamSections.push(makeSection(z,mix(aw,bw,t),mix(ae,be,t)))
  }
}

const distances=[0]
let bridgeDistance=0
for (let i=1;i<kuStreamSections.length;i++) {
  const a=kuStreamSections[i-1],b=kuStreamSections[i]
  const length=Math.hypot((b.west+b.east-a.west-a.east)*.5,b.z-a.z)
  if (a.z<=jongamBridgeZ && b.z>jongamBridgeZ) {
    bridgeDistance=distances[i-1]+length*(jongamBridgeZ-a.z)/(b.z-a.z)
  }
  distances.push(distances[i-1]+length)
}
for (const [i,section] of kuStreamSections.entries()) {
  const station=jongamBridgeStation+bridgeDistance-distances[i]
  const index=bedGrade.findIndex(([next])=>next>=station)
  const high=index<0 ? bedGrade.length-1 : index
  const a=bedGrade[Math.max(0,high-1)],b=bedGrade[high]
  section.water=(a===b ? a[1] : mix(a[1],b[1],Math.min(1,(station-a[0])/(b[0]-a[0]))))+waterDepth
}

const start=kuStreamSections[0].z,end=kuStreamSections.at(-1)!.z
export const kuStreamOpenings=kuStreamSections.slice(1).map((b,i)=>{
  const a=kuStreamSections[i],left=a.x[0],right=a.x.at(-1)!,nextLeft=b.x[0],nextRight=b.x.at(-1)!
  const span=b.z-a.z,leftSlope=(nextLeft-left)/span,rightSlope=(nextRight-right)/span
  return {
    bounds:[Math.min(left,nextLeft),a.z,Math.max(right,nextRight),b.z] as Bounds,
    planes:[[0,1,a.z], [0,-1,-b.z], [1,-leftSlope,left-leftSlope*a.z],
      [-1,rightSlope,-right+rightSlope*a.z]] as [number,number,number][],
  }
})

function streamSectionAt(x:number,z:number) {
  if (x<38 || x>eastMapEdge || z<start || z>end) return
  let low=0,high=kuStreamSections.length-1
  while (high-low>1) {
    const middle=(low+high)>>1
    if (kuStreamSections[middle].z<=z) low=middle
    else high=middle
  }
  const a=kuStreamSections[low],b=kuStreamSections[high]
  const t=(z-a.z)/(b.z-a.z)
  if(x<mix(a.x[0],b.x[0],t) || x>mix(a.x.at(-1)!,b.x.at(-1)!,t)) return
  return {a,b,t}
}

export function isKuStreamArea(shape:Polygon) {
  return shape[0].some((x,i)=>i%2===0 && x>300 && shape[0][i+1]<-310)
}

export function kuStreamWaterLevel(x:number,z:number) {
  const section=streamSectionAt(x,z)
  if (!section) return
  const {a,b,t}=section
  if (x>mix(a.west,b.west,t) && x<mix(a.east,b.east,t)) return mix(a.water,b.water,t)
}

export function kuStreamHeights(section:KuStreamSection,base:(x:number,z:number)=>number) {
  const {x,z,water}=section
  const west=base(x[0],z),east=base(x.at(-1)!,z)
  // At the ends join the surrounding terrain so the cut cannot expose a wall.
  const blend=Math.min(1,(z-start)/12,(end-z)/16)
  const height=[west,water+.48,water+.07,water-waterDepth,water-waterDepth,water+.07,water+.52,
    water+.70,water+.84,water+.84,water+.89,east]
  for (let i=x.length-2;i>5 && x[i]===x.at(-1);i--) height[i]=east
  return height.map((y,i)=>mix(base(x[i],z),y,blend))
}

export function kuStreamTerrainHeight(x:number,z:number,base:(x:number,z:number)=>number) {
  const section=streamSectionAt(x,z)
  if (!section) return
  const {a,b,t}=section
  const heightsA=kuStreamHeights(a,base),heightsB=kuStreamHeights(b,base)
  // Intersect the two rendered triangles with the player's z before sampling x.
  for (let i=1;i<a.x.length;i++) {
    const right=mix(a.x[i],b.x[i],t)
    if (x>right) continue
    const left=mix(a.x[i-1],b.x[i-1],t)
    const diagonal=mix(a.x[i-1],b.x[i],t)
    const shared=mix(heightsA[i-1],heightsB[i],t)
    const edge=x<diagonal ? left : right
    const edgeY=x<diagonal ? mix(heightsA[i-1],heightsB[i-1],t) : mix(heightsA[i],heightsB[i],t)
    return Math.abs(edge-diagonal)>.00001 ? mix(shared,edgeY,(x-diagonal)/(edge-diagonal)) : shared
  }
}
