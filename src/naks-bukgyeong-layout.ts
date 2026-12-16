import type { ShopFront } from './naks-shop-layout'

type Area = {left:number;right:number;near:number;far:number}
type Point = [number,number]

export const bukEntry = {left:7.16,right:8.57,near:-.36,far:1.02,floor:.31,lintel:2.87}
export const bukFirst = {left:7.16,right:8.57,near:1.02,far:3.77,steps:10,tread:.275}
export const bukTurn = {left:5.66,right:8.57,near:3.77,far:5.02}
export const bukSecond = {left:5.66,right:6.95,near:1.27,far:3.77,steps:10,tread:.25}
export const bukTop = {left:5.66,right:6.95,near:.20,far:1.42}
export const bukDoor = {left:5.52,right:5.70,near:.32,far:1.30}
export const bukHall = {left:1.80,right:5.66,near:.20,far:1.42}
export const bukStreet = {left:.10,right:1.85,near:.17,far:12.77}
export const bukRoom = {left:1.85,right:7.15,near:5.19,far:12.77}
export const bukRise=.168
export const bukHalf=bukEntry.floor+bukFirst.steps*bukRise
export const bukFloor=bukHalf+bukSecond.steps*bukRise
export const bukCeiling=6.28

export const bukTables = [
  ...[1.30,3.71,6.12,8.53,10.94].map((near,i)=>({left:.23,right:i===0?.80:1.11,near,far:near+1.1})),
  ...[5.59,8.04,10.49,12.03].map((near,i)=>({left:3.34,right:i===3?4.0:4.55,near,far:near+.64})),
]
export const bukBench={left:.14,right:.58,near:2.83,far:12.70}
export const bukService={left:5.88,right:7.12,near:5.36,far:12.70}
const tablesAndFixtures=[bukBench,bukService,...bukTables]
const upperAreas=[bukTop,bukDoor,bukHall,bukStreet,bukRoom]
const contains=(area:Area,u:number,d:number)=>u>=area.left&&u<=area.right&&d>=area.near&&d<=area.far
const above=(u:number,d:number)=>upperAreas.some(area=>contains(area,u,d))

// The east corner follows the surveyed market footprint. This is the same
// origin and pair of axes as the east facade, whose local depth points outward.
export function bukLocal(front:ShopFront,x:number,z:number): Point {
  const dx=x-front.x-front.ax*front.width,dz=z-front.z-front.az*front.width
  return [dx*front.az-dz*front.ax,-dx*front.ax-dz*front.az]
}

function stairHeight(u:number,d:number) {
  if(contains(bukEntry,u,d)) return bukEntry.floor
  if(contains(bukTurn,u,d)) return bukHalf
  if(contains(bukFirst,u,d)) return bukEntry.floor+Math.min(bukFirst.steps,1+Math.floor((d-bukFirst.near)/bukFirst.tread))*bukRise
  if(contains(bukSecond,u,d)) return bukHalf+Math.min(bukSecond.steps,1+Math.floor((bukSecond.far-d)/bukSecond.tread))*bukRise
}

export function bukHeight(front:ShopFront,x:number,z:number,previous:number) {
  const [u,d]=bukLocal(front,x,z),level=previous-front.base
  if(Math.abs(level-bukFloor)<.72 && above(u,d)) return front.base+bukFloor
  const stair=stairHeight(u,d)
  if(stair!==undefined && Math.abs(stair-level)<.67) return front.base+stair
}

export function bukPassage(front:ShopFront,x:number,z:number,y:number,radius:number,headroom:number) {
  const [u,d]=bukLocal(front,x,z),level=y-front.base
  if(level<bukEntry.floor-.40 || level+headroom>=bukCeiling) return false
  const samples=[[u,d],[u-radius,d],[u+radius,d],[u,d-radius],[u,d+radius]]
  if(level>=bukFloor-bukRise-.04 && (above(u,d) || contains(bukSecond,u,d))) {
    if(u+radius>bukDoor.left && u-radius<bukDoor.right && d-radius<bukTop.far &&
      (d-radius<bukDoor.near || d+radius>bukDoor.far)) return false
    return samples.every(([a,b])=>{
      const floor=above(a,b)?bukFloor:stairHeight(a,b)
      return floor!==undefined&&Math.abs(floor-level)<.44
    }) &&
      !tablesAndFixtures.some(a=>u+radius>a.left&&u-radius<a.right&&d+radius>a.near&&d-radius<a.far)
  }
  if(d-radius<.06 && level+headroom>bukEntry.lintel) return false
  return samples.every(([a,b])=>{
    const stair=stairHeight(a,Math.max(bukEntry.near,b))
    return stair!==undefined&&Math.abs(level-stair)<.44
  })
}
