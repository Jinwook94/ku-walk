import type {WorldPack} from './world-archive'

// Shared by the lightweight preloader, the main camera and the secondary
// passes. Only test the horizontal extent here. The GPU still gets the exact
// original mesh, and the live camera checks all six planes before drawing.
export const reflectionFar=210
export const sunRadius=174
export const worldFov=58
export const worldFar=4800
export type SunXZ=readonly [number,number] | undefined

export function footprint(pack:Pick<WorldPack,'bounds'|'boxes'>,i:number) {
  const [x,,z,r]=pack.bounds[i],box=pack.boxes[i]
  return box ? {x:(box[0]+box[3])/2,z:(box[2]+box[5])/2,w:(box[3]-box[0])/2,h:(box[5]-box[2])/2}
    : {x,z,w:r,h:r}
}
// Keep the exact same all-direction street envelope in the baker and
// worker. A distant object sharing a shadow/frustum mask must not pin its
// entire packet just because one member is beside the starting camera.
export const streetRadius={tablet:42,desktop:64}
export function streetDistanceSquared([x,z]:readonly number[],b:ReturnType<typeof footprint>){
  return Math.max(0,Math.abs(b.x-x)-b.w)**2+Math.max(0,Math.abs(b.z-z)-b.h)**2
}
type Rect=ReturnType<typeof footprint>

// For a cube camera all six faces fit inside one axis-aligned cube. For
// the orthographic sun camera, its right vector is horizontal even at dusk.
// Keep the previous 360m caster catchment and reject only outside the strip.
export function secondaryView(x:number,z:number,sun:SunXZ) {
  const length=sun?Math.hypot(...sun):1
  const nx=sun?sun[1]/length:0,nz=sun?-sun[0]/length:0
  return (pass:number,b:Rect,pad:number)=>{
    if(!pass)return false
    const u=b.x-x,v=b.z-z
    const ax=Math.max(0,Math.abs(u)-b.w),az=Math.max(0,Math.abs(v)-b.h)
    if((pass&2) && Math.max(ax,az)<=reflectionFar+pad)return true
    return !!(pass&1) && !!sun && ax*ax+az*az<=(360+pad)**2 &&
      Math.abs(u*nx+v*nz)<=sunRadius+pad+b.w*Math.abs(nx)+b.h*Math.abs(nz)
  }
}

export function initialView([x,z,yaw]:readonly number[],aspect:number,sun:SunXZ) {
  const dx=Math.sin(yaw),dz=Math.cos(yaw)
  const vertical=Math.tan(worldFov*Math.PI/360)*1.05
  const slope=vertical*aspect
  // The farthest frustum corner bounds even a pitched view. Without
  // this check the initial pinned wedge grows with the map indefinitely.
  const reach2=(worldFar*Math.hypot(1,slope,vertical)+16)**2
  const secondary=secondaryView(x,z,sun)
  const planes=[[-dx,-dz],[dz-slope*dx,-dx-slope*dz],[-dz-slope*dx,dx-slope*dz]]
  return (pack:WorldPack)=>pack.bounds.some((_,i)=>{
    const b=footprint(pack,i)
    if(secondary(pack.pass,b,4))return true
    if(streetDistanceSquared([x,z],b)>reach2)return false
    return planes.every(([a,c])=>(b.x-x)*a+(b.z-z)*c<=Math.abs(a)*(b.w+8)+Math.abs(c)*(b.h+8))
  })
}
