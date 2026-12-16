export const namhyeon2020='남부순환로 2020'
export const jeongyunBuilding='정윤빌딩'
export const namhyeonShade=[865.75,139.84] as const
export const namhyeonCornerBollards=[[876.37,135.45],[877.20,138.91]] as const

// The driveway and the two zebra crossings each have a break in the railing.
export const namhyeonCrossingRails=[
  [[836.72,145.57],[844.41,143.10]],
  [[848.72,141.77],[853.12,140.45]],
  [[864.42,137.83],[871.41,135.80]],
  [[874.05,135.21],[876.12,134.66]],
] as const

export function namhyeonCrossingBlocks(x:number,z:number,y:number,radius:number,ground:(x:number,z:number)=>number){
  const [sx,sz]=namhyeonShade
  if(Math.hypot(x-sx,z-sz)<radius+.62&&y<ground(sx,sz)+.67)return true
  if(namhyeonCornerBollards.some(([bx,bz])=>Math.hypot(x-bx,z-bz)<radius+.086&&y<ground(bx,bz)+.80))return true
  return namhyeonCrossingRails.some(([[ax,az],[bx,bz]])=>{
    const dx=bx-ax,dz=bz-az
    const t=Math.max(0,Math.min(1,((x-ax)*dx+(z-az)*dz)/(dx*dx+dz*dz)))
    const rx=ax+t*dx,rz=az+t*dz
    return Math.hypot(x-rx,z-rz)<radius+.09&&y<ground(rx,rz)+1.08
  })
}
