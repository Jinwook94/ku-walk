import { politicalParkingCoordinates, politicalParkingPoint as point } from './ku-political-parking-layout'

type Ground = (x:number,z:number)=>number

export const politicalTerraceView = [-392.567,265.521,-1.501] as const
export const politicalTerraceStairs = {left:-10.65,right:-5.35,center:-8.0,start:5.8,end:14.9} as const
export const politicalTerraceRail = {u:-8.0,start:8.04,end:11.72} as const
export const politicalTerraceBeds = [
  {left:-15.35,right:-10.92,start:8.62,end:12.65,height:.24},
  {left:-19.85,right:-10.65,start:12.65,end:16.05,height:.96},
  {left:-5.27,right:-4.10,start:6.78,end:13.55,height:.38},
] as const
export const politicalTerraceShrubs = [
  [-14.86,9.52,.64],[-14.32,9.62,.64],[-13.71,9.69,.78],[-13.04,9.78,.80],
  [-12.35,9.89,.77],[-11.73,9.92,.68],[-15.13,10.65,.67],[-14.44,10.61,.74],
  [-13.72,10.68,.83],[-13.05,10.76,.92],[-12.32,10.72,.83],[-11.62,10.81,.78],
  [-19.07,14.88,.78],[-18.32,14.88,.85],[-17.60,14.89,.89],[-16.83,14.91,.82],
  [-5.11,9.43,1.35],[-4.75,10.54,1.44],[-4.92,12.14,1.58],
] as const
export const politicalTerraceTrees = [
  [-16.7,16.8,9.8,'느티나무'],[-20.3,15.2,6.2,'소나무'],
] as const
export const politicalTerraceLamp = [-6.17,14.62,3.4] as const

const {left,right,center,start,end}=politicalTerraceStairs
const treadRuns=[.82,.72,.89,...Array.from({length:10},()=>.309)]
let depth=start
export const politicalTerraceTreads = treadRuns.map((run,i)=>{
  const near=depth
  depth+=run
  return {near,far:depth,rise:.14+i*.157}
})
export const politicalTerraceLanding = {near:depth,far:end,rise:politicalTerraceTreads.at(-1)!.rise+.157}
const floors=[...politicalTerraceTreads,politicalTerraceLanding]

export function politicalTerraceDatum(ground:Ground) {
  return ground(...point(center,start-.17))-.015
}

export function politicalTerraceFloor(d:number,ground:Ground) {
  const datum=politicalTerraceDatum(ground)
  const section=floors.find(({near,far})=>d>=near && d<far)
  if (!section) return datum
  const y=datum+section.rise
  // Tie the top landing back to the sloping campus terrain.
  const blend=Math.max(0,(d-12.6)/(end-12.6))
  return y+(ground(...point(center,end))-y)*blend
}

export function politicalTerraceHeight(x:number,z:number,terrain:Ground) {
  if (x< -414 || x> -396 || z<253 || z>269) return
  const [u,d]=politicalParkingCoordinates(x,z)
  if (u>=left && u<=right && d>=start && d<end) return politicalTerraceFloor(d,terrain)
}

export function politicalTerraceBedTop(bed:typeof politicalTerraceBeds[number],terrain:Ground) {
  return terrain(...point(bed.right,bed.start)) + bed.height
}

export function politicalTerraceBlocks(x:number,z:number,y:number,radius:number,terrain:Ground) {
  if (x< -422-radius || x> -396+radius || z<252-radius || z>277+radius) return false
  const [u,d]=politicalParkingCoordinates(x,z)
  if (politicalTerraceBeds.some(bed=>u>bed.left-radius && u<bed.right+radius && d>bed.start-radius &&
      d<bed.end+radius && y<politicalTerraceBedTop(bed,terrain)+.35)) return true
  const rail=politicalTerraceRail
  if (d>rail.start-radius && d<rail.end+radius && Math.abs(u-rail.u)<radius+.041) return true
  if (d>=start && d<end) {
    const edge=Math.min(Math.abs(u-left),Math.abs(u-right))
    if (edge<radius+.12 && y<politicalTerraceFloor(d,terrain)+.37) return true
  }
  const [lampU,lampD]=politicalTerraceLamp
  return Math.hypot(u-lampU,d-lampD)<radius+.095
}

export const politicalTerraceOpening=(()=>{
  const ring=[point(left-.18,start),point(right+.16,start),point(right+.16,end),point(left-.18,end)]
  const xs=ring.map(([x])=>x),zs=ring.map(([,z])=>z)
  return {
    bounds:[Math.min(...xs),Math.min(...zs),Math.max(...xs),Math.max(...zs)] as [number,number,number,number],
    planes:ring.map(([x,z],i):[number,number,number]=>{
      const [bx,bz]=ring[(i+1)%ring.length]
      const nx=bz-z,nz=x-bx
      return [nx,nz,nx*x+nz*z]
    }),
  }
})()
