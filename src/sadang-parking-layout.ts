// The sidewalk opens on the west at the actual driveway. This is an open lot.
export const fenceStart = 1364.12
export const fenceEnd = 1381.65
export const fenceZ = (x:number) => 23.65-(x-fenceStart)*.041

export function sadangParkingBlocks(x:number,z:number,y:number,radius:number,headroom:number,terrain:(x:number,z:number)=>number) {
  if(x<fenceStart-radius||x>fenceEnd+radius||Math.abs(z-23.3)>radius+.63)return false
  const nearest=Math.min(fenceEnd,Math.max(fenceStart,x))
  const nz=fenceZ(nearest), base=terrain(nearest,nz)+.17
  return y+headroom>base && y<base+1.26 && Math.hypot(x-nearest,z-nz)<radius+.055
}
