import { campusLocal, campusWorld } from './ku-campus-layout'

// East verge between the gate-side pedestrian gap and the parking control booth.
// The hedge ends before the upper flight and leaves the curved approach clear.
export const eastVerge={start:31.35,end:49.35,rail:28.15,bed:31.45,back:34.55,road:.21,walk:.335}
export const eastDirectory={u:38.80,v:31.68,width:2.56,height:1.34}
export const eastVergeView=[...campusWorld(37.73,25.42),-2.489] as const
export const eastVergeTrees=[
  [32.61,32.93,6.86],[34.95,33.86,6.35],[37.68,33.06,7.26],[39.57,34,6.94],
  [41.46,32.96,7.39],[44.32,33.57,6.1],[47.72,32.91,5.88],
] as const

export function eastVergeBlocks(x:number,z:number,y:number,r:number,ground:(x:number,z:number)=>number) {
  if(x< -132-r || x> -111+r || z<101-r || z>125+r) return false
  const [u,v]=campusLocal(x,z)
  const {start,end,rail,bed,back}=eastVerge
  if(u<start-r-.06 || u>end+r+.06 || v<rail-r-.06 || v>back+r) return false
  const lift=y-ground(x,z)
  if(lift<-.45) return false
  return (lift<1.36 && Math.abs(v-rail)<r+.05) ||
    (lift<2.55 && v>bed-r && u>start+.3-r && u<end-.6+r)
}

export function eastVergeLift(x:number,z:number) {
  if(x< -136 || x> -96 || z<96 || z>135) return
  const [u,v]=campusLocal(x,z)
  const {start,end,rail,bed,road,walk}=eastVerge
  if(u<start || u>end || v<19.55 || v>bed) return
  return v<rail-.11 ? road : walk
}
