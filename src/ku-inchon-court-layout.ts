type Point = readonly [number,number]
type Terrain = (x:number,z:number)=>number
type Opening = {bounds:[number,number,number,number];planes:[number,number,number][]}

// Basin centres aligned to the September 2026 panorama minimaps.
export const inchonFountains = [
  {center:[-390.50,39.00],radius:4.22,hedge:6.18,tiered:true},
  {center:[-380.90,27.90],radius:4.36,hedge:6.09,tiered:false},
] as const

const [south,north]=inchonFountains
const length=Math.hypot(north.center[0]-south.center[0],north.center[1]-south.center[1])
const axis=[(north.center[0]-south.center[0])/length,(north.center[1]-south.center[1])/length] as const
export const inchonCourtSpan=length
export const inchonCourtCurb=6.86
export const inchonCourtPaving=10.9
export const inchonCourtLamps = [[27.0,22.6],[43.3,22.8],[26.8,36.65],[42.9,36.09]] as const

export function inchonCourtPoint(u:number,d:number):[number,number] {
  return [south.center[0]+u*axis[0]-d*axis[1],south.center[1]+u*axis[1]+d*axis[0]]
}

export function inchonCourtLocal(x:number,z:number):[number,number] {
  const dx=x-south.center[0],dz=z-south.center[1]
  return [dx*axis[0]+dz*axis[1],-dx*axis[1]+dz*axis[0]]
}

function courtDistance(x:number,z:number) {
  const [u,d]=inchonCourtLocal(x,z)
  return Math.hypot(u-Math.min(length,Math.max(0,u)),d)
}

export function inchonCourtHeight(x:number,z:number,terrain:Terrain) {
  if(x< -404 || x> -367 || z<15 || z>52) return
  const dist=courtDistance(x,z)
  if (dist>inchonCourtPaving) return
  // Blend the carriageway's overlay into the adjoining mapped paths.
  const feather=Math.min(1,(inchonCourtPaving-dist)/1.32)
  const curb=dist<=inchonCourtCurb?.088:0
  let grade=terrain(x,z)+(.112+curb)*feather
  for(const {center,radius,hedge} of inchonFountains) {
    const reach=Math.hypot(x-center[0],z-center[1])
    if(reach>=hedge) continue
    const blend=Math.min(1,(hedge-reach)/(hedge-radius-.32))
    grade+=(terrain(center[0],center[1])+.08-grade)*blend
  }
  return grade
}

export function inchonBasinBlocks(x:number,z:number,radius:number) {
  return inchonFountains.some(({center,hedge})=>Math.hypot(x-center[0],z-center[1])<hedge+radius)
}

export function inchonBasinOcclusion() {
  return inchonFountains.map(({center:[x,z],hedge}):Opening=>{
    const reach=hedge-.04
    const planes=Array.from({length:24},(_,i):[number,number,number]=>{
      const angle=i*Math.PI/12,nx=Math.cos(angle),nz=Math.sin(angle)
      return [-nx,-nz,-reach*Math.cos(Math.PI/24)-x*nx-z*nz]
    })
    return {bounds:[x-reach,z-reach,x+reach,z+reach],planes}
  })
}

// The mapped polygon is the rock-face catch basin, dry in all surveyed 2026 views.
// Keeping it out of the regional water raster prevents its path from being dug down to river level.
export function isInchonRockCatchment(shape:readonly (readonly number[])[]) {
  const ring=shape[0]
  return ring.length===22 && Math.abs(ring[0]+376.5)<.011 && Math.abs(ring[1]-10.2)<.011
}

export function isInchonCourtLoop(ring:readonly number[]) {
  return ring.length===54 && ring[0]===-393.4 && ring[1]===46.2
}

export function isInchonCourtCrossPath(ring:readonly number[]) {
  return ring.length===4 && ring[0]===-396.1 && ring[1]===25.2 && ring[2]===-379.7 && ring[3]===39.3
}

export function inchonCourtView(from:Point,target:Point) {
  return [from[0],from[1],Math.atan2(target[0]-from[0],target[1]-from[1])] as const
}
