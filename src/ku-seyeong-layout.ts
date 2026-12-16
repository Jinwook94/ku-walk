const origin=[-211.1,-221.3] as const
const extent=Math.hypot(5.6,18.5)
const tx=-5.6/extent,tz=-18.5/extent

export const seyeongEnd=[[-211.1,-221.3],[-202.7,-223.8]] as const
export const seyeongRoofBearing=253.16
export const seyeongRoofRise=.83

export function isSeyeongArtVille(ring:readonly number[]) {
  return ring.length===18 && ring[0]===origin[0] && ring[1]===origin[1] &&
    ring[16]===-216.7 && ring[17]===-239.8
}

export function seyeongPoint(u:number,d:number):[number,number] {
  return [origin[0]+u*tx+d*tz,origin[1]+u*tz-d*tx]
}

function view(x:number,z:number,targetX:number,targetZ:number) {
  return [x,z,Math.atan2(targetX-x,targetZ-z)] as const
}

export const seyeongFrontView=view(-229.00,-228.5,-213.7,-230.79)
export const seyeongEndView=view(-205.74,-211.0,-207.25,-222.27)
export const seyeongPines = [[-.5,2.2,4.4],[2.32,2.0,5.05],[6.10,2.2,6.25],[9.69,2.1,5.8],
  [13.38,2.2,5.52],[17.18,2.32,5.32],[19.00,1.62,4.75]].map(([u,d,height])=>({point:seyeongPoint(u,d),height}))

export function seyeongSidewalkEdge(u:number) {
  return 4.05+.63*Math.max(0,1-Math.abs(u+1.1)/3.1)
}

export const seyeongWalk={near:-2.6,far:19.45,width:1.74,lift:.163,parkingLift:.089} as const
export const seyeongFence={near:.20,far:18.96,depth:2.11} as const
export const seyeongStalls = [{u:.12,width:3.23},{u:3.35,width:2.43},{u:5.78,width:2.48},{u:8.26,width:2.47},
  {u:10.73,width:2.50},{u:13.23,width:2.48},{u:15.71,width:2.55}] as const

export function seyeongSurfaceHeight(x:number,z:number,ground:(x:number,z:number)=>number) {
  if(x<-231 || x>-209 || z<-245 || z>-216) return
  const dx=x-origin[0],dz=z-origin[1],u=dx*tx+dz*tz,d=dx*tz-dz*tx
  if(u<seyeongWalk.near || u>seyeongWalk.far) return
  const edge=seyeongSidewalkEdge(u)
  if(d>=edge-seyeongWalk.width && d<=edge) return ground(x,z)+seyeongWalk.lift
  if(d>edge && d<=edge+4.72 && u>=seyeongStalls[0].u && u<=18.26) return ground(x,z)+seyeongWalk.parkingLift
}

export function seyeongFenceBlocks(x:number,z:number,y:number,radius:number,ground:(x:number,z:number)=>number) {
  if(x<-221 || x>-210 || z<-241 || z>-219 || Math.abs(y-ground(x,z))>1.7) return false
  const dx=x-origin[0],dz=z-origin[1],u=dx*tx+dz*tz,d=dx*tz-dz*tx
  return u>seyeongFence.near-radius && u<seyeongFence.far+radius && Math.abs(d-seyeongFence.depth)<radius+.046
}
