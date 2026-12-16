// Coordinates in the campus frame. The north-south road bends slightly east
// as it passes the Business School lawn.
export const forkAxis=(v:number)=>169.26+(v-131.4)*.058
export const forkPines=[
  [147.71,124.85,11.8],[150.5,125.11,12.4],[152.7,124.83,9.7],
  [155.77,124.93,13.4],[158.86,124.82,11.4],[161.38,124.28,10.2],
  [154.6,121.7,12.8],[156.17,119.48,12.5],[155.61,116,11.5],
  [160.09,121.07,12.7],[161.15,117.24,11.4],[160.18,113.71,10.7],
] as const
export const forkTrees=[[177.3,126.8,8.6],[178.83,132.04,8.1],[179.4,136.9,9.3],[175.96,117.18,8.7],[175.46,110.31,7.6],[178.55,141.54,10.2],[178.39,149.16,10.5]] as const
export const forkMirrors=[[161.04,128.01,-.43],[160.8,136.25,.41]] as const
export const forkTurn=[157.12,128.21] as const
export const forkLamp=[152.63,128.07] as const
export const forkBan=[164.01,125.56] as const
export const forkDirection=[173.61,124.53] as const
const obstacles=[...forkPines.map(([u,v])=>[u,v,.18]),...forkTrees.map(([u,v])=>[u,v,.135]),
  ...forkMirrors.map(([u,v])=>[u,v,.052]),[...forkTurn,.044],[...forkLamp,.12],[...forkBan,.05],[...forkDirection,.045]]
export function forkBlocks(u:number,v:number,r:number){
  return u>146-r && u<181+r && v>109-r && v<150+r &&
    obstacles.some(([a,b,rad])=>(u-a)**2+(v-b)**2<(rad+r)**2)
}

// The rubber modules meet the road on each side. Use the same longitudinal
// profile for the tyre contact, pedestrian height and visible strips.
export const humpStart=148.11,humpSpan=2.12,humpHalf=3.32
export function humpLift(v:number){
  const t=Math.min(1,Math.max(0,(v-humpStart)/humpSpan))
  return .187+.083*4*t*(1-t)
}
export function forkRoadLift(u:number,v:number){
  if(v<137 || v>153.37)return
  const offset=Math.abs(u-forkAxis(v))
  if(offset<=humpHalf && v>=humpStart && v<=humpStart+humpSpan)return humpLift(v)
  if(offset<=3.65)return .187
}
export const libraryBend={start:148.7,radius:10.6,width:3.26}
export const bendU=forkAxis(libraryBend.start)+3.65+libraryBend.radius
export const bendV=libraryBend.start+libraryBend.radius
export function bendPoint(angle:number,inset=0):[number,number]{
  const r=libraryBend.radius-inset
  return [bendU-r*Math.cos(angle),libraryBend.start+r*Math.sin(angle)]
}
export const libraryGinkgo=[186.65,192.1,197.42,202.83,208.32]
export const libraryTimber={left:187.42,right:201.28,near:152.54,far:156.02}
export const librarySeatCenters=[189.26,192.52,196.04,199.4]
export const libraryGlobe=[179.28,150.54] as const
export const librarySign=[173.18,165.35] as const
export function libraryBendBlocks(u:number,v:number,r:number){
  if(v<149-r || v>166+r || u<172-r || u>209+r)return false
  if(Math.hypot(u-libraryGlobe[0],v-libraryGlobe[1])<r+.08 ||
     Math.hypot(u-librarySign[0],v-librarySign[1])<r+.066)return true
  if(Math.abs(v-158.62)<r+.24 && libraryGinkgo.some(a=>Math.hypot(u-a,v-158.62)<r+.235))return true
  const d=libraryTimber
  if(u<d.left-r||u>d.right+r||v<d.near-r||v>d.far+r)return false
  if(v<d.near+.12+r || u<d.left+.1+r || u>d.right-.1-r)return true
  return Math.abs(v-153.42)<.3+r && librarySeatCenters.some(a=>Math.abs(u-a)<1.12+r)
}
export function libraryBendLift(u:number,v:number){
  if(u<161 || u>210 || v<137 || v>181)return
  const b=libraryBend
  if(v>=b.start && u<=bendU){
    const inset=b.radius-Math.hypot(bendU-u,v-b.start)
    if(inset>=0 && inset<=b.width)return .29
  }
  if(v>=156.02 && v<=bendV && u>=bendU)return .29
  if(v>=153.37 && v<=165 && u>=166.45 && u<=184.38)return .226
  if(v>=165 && v<=180.35 && u>=174.98 && u<=179.49)return .27
  if(v<153.37){
    const offset=Math.abs(u-forkAxis(v))
    if(offset<=6.43 && (u<forkAxis(v)||v<=b.start))return .29
  }
}
