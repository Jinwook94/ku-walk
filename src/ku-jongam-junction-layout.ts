import { bugaksanWallEastEnd } from './ku-bugaksan-wall-layout'

type Point = readonly [number,number]
type Terrain = (x:number,z:number)=>number

export const jongamJunctionBrickHouse='종암로5길 갈림길 주택'
export const jongamJunctionRoadView=[-187.25,-208.65,1.81] as const
export const jongamJunctionBranchView=[-180.79,-220.53,.24] as const
export const jongamJunctionHomeView=[-179.55,-211.30,2.47] as const

// Front edges follow the change in alignment at the T-junction.
const retainingEdge = [
  [-195.23,-205.03],[-191.15,-204.96],[-186.64,-205.71],
  [-177.74,-208.57],[-165.03,-213.17],[-152.38,-217.76],
] as const

const retainingRuns = retainingEdge.slice(1).map(([bx,bz],index)=>{
  const [ax,az]=retainingEdge[index]
  const width=Math.hypot(bx-ax,bz-az)
  return {ax,az,bx,bz,width,tx:(bx-ax)/width,tz:(bz-az)/width}
})

function cornerOffset(index:number):Point {
  const a=retainingRuns[Math.max(0,index-1)],b=retainingRuns[Math.min(index,retainingRuns.length-1)]
  const scale=1/(1+a.tx*b.tx+a.tz*b.tz)
  return [-(a.tz+b.tz)*scale,(a.tx+b.tx)*scale]
}

export const jongamJunctionWall = retainingRuns.map((section,index)=>({
  ...section,startOffset:cornerOffset(index),endOffset:cornerOffset(index+1),
}))

export const jongamJunctionCabinet = [-178.27,-208.62] as const

export const jongamJunctionFixtures = [
  {point:[-179.64,-208.54],height:8.45,radius:.14},
  {point:[-178.84,-208.77],height:2.32,radius:.060},
  {point:[-176.14,-209.72],height:2.24,radius:.061},
] as const

export const jongamHouseFence:Point[] = [
  [-178.20,-226.91],[-175.28,-216.35],[-174.01,-214.94],[-159.88,-219.91],
]

export const jongamJunctionPlantings = [
  [-183.15,-201.15,8.5,'수양버들'],[-168.37,-208.38,8.1,'느티나무'],
  [-191.62,-212.53,5.85,'단풍나무'],[-187.04,-214.11,6.55,'느티나무'],
  [-172.50,-216.02,4.92,'단풍나무'],[-158.1,-221.08,4.75,'느티나무'],
] as const

export const jongamWallCap = 1.65
export const jongamWallRetreat = 3.05
export const jongamWallCrest = (x:number)=>4.88+Math.sin((x+195)*.079)*.36

export function jongamJunctionBlocks(x:number,z:number,y:number,radius:number,terrain:Terrain) {
  if (x< -197-radius || x> -151+radius || z< -228-radius || z> -202+radius) return false
  if (Math.abs(x-jongamJunctionCabinet[0])<radius+.40 && Math.abs(z-jongamJunctionCabinet[1])<radius+.23) {
    const floor=terrain(...jongamJunctionCabinet)
    if (y<floor+1.23 && y>=floor-.22) return true
  }
  if (jongamJunctionFixtures.some(({point:[px,pz],height,radius:width})=>{
    if (Math.hypot(x-px,z-pz)>=radius+width) return false
    const floor=terrain(px,pz)
    return y<floor+height && y>=floor-.25
  })) return true
  for (const {ax,az,width,tx,tz} of jongamJunctionWall) {
    const dx=x-ax,dz=z-az
    const station=dx*tx+dz*tz,depth=dz*tx-dx*tz
    if (station< -radius || station>width+radius || depth<-.04-radius || depth>jongamWallRetreat+.13+radius) continue
    if(ax+tx*station<bugaksanWallEastEnd) continue
    const foot=terrain(ax+tx*station,az+tz*station)
    if (y>=foot-.25 && y<foot+jongamWallCap) return true
    if (Math.abs(depth-jongamWallRetreat-.07)<radius+.06) {
      const cap=foot+jongamWallCrest(ax+tx*station)
      if (y>=cap-.24 && y<cap+1.02) return true
    }
  }
  for(let i=1;i<jongamHouseFence.length;i++) {
    const [a,b]=jongamHouseFence[i-1],[c,d]=jongamHouseFence[i]
    const dx=c-a,dz=d-b,width=Math.hypot(dx,dz)
    const along=((x-a)*dx+(z-b)*dz)/width
    const aside=((z-b)*dx-(x-a)*dz)/width
    if (along>=-radius && along<=width+radius && Math.abs(aside)<.15+radius) {
      const foot=terrain(a+along*dx/width,b+along*dz/width)
      if (y>=foot-.21 && y<foot+1.43) return true
    }
  }
  return false
}
