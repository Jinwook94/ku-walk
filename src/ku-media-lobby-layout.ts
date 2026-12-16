type Ground = (x:number,z:number)=>number
type Rect = readonly [left:number,right:number,near:number,far:number]
const origin = [-374.5,339.5] as const
const across = .654
const along = Math.sqrt(1-across**2)
export const lobbyForward: [number,0,number] = [along,0,across]

export function mediaLobbyPoint(u:number,d:number):[number,number] {
  return [origin[0]+u*across+d*along,origin[1]-u*along+d*across]
}

export function mediaLobbyLocal(x:number,z:number):[number,number] {
  const dx=x-origin[0],dz=z-origin[1]
  return [dx*across-dz*along,dx*along+dz*across]
}

export const mediaLobbyThreshold={at:3.14,left:1.45,right:9.05,openLeft:4.02,openRight:6.82} as const
export const mediaLobbyBody=[.68,9.06,-8.3,3.14] as const
export const mediaLounge=[-7.6,1.56,-12.8,1.15] as const
export const mediaLoungeDoor={near:-3.72,far:-.87} as const
export const mediaLobbyWoodang={start:7.06,top:15.98,bottom:20.64,end:22.3,near:-14.94,far:-11.08,steps:9} as const
export const mediaBackLink=[4.05,8.01,-14.94,-7.79] as const
export const woodangLobbyFront={u:31.82,d:-13.0,doorLeft:-14.09,doorRight:-11.88} as const
export const woodangLobbyRoom=[20.55,32.25,-20.32,-5.9] as const
export const woodangLobbyEntry={inner:28.92,outer:31.93,left:-16.55,right:-9.39,middleLeft:-13.18,middleRight:-12.46} as const
export const woodangLanding=(ground:Ground)=>ground(...mediaLobbyPoint(33.6,-13))+.16
export const woodangStairHeight=(ground:Ground)=>mediaLobbyDatum(ground)-woodangLanding(ground)
export const woodangLobbyRoute=[
  [36.1,-13.04],[33.75,-13.04],[30.10,-13.04],[29.72,-14.18],[27.66,-14.18],[24.32,-13.54],
  [21.36,-13.54],[15.7,-13.54],[5.55,-13.54],[5.55,-5.35],[5.38,2.04],
] as const
export const mediaLobbyPiers: readonly Rect[]=[
  [1.48,1.96,5.12,5.72],
  [8.48,8.96,5.12,5.72],
  [-4.40,-3.62,-8.76,-8.01],
  [-4.40,-3.62,-4.82,-4.07],
]
export const mediaLoungeTables: readonly (readonly [number,number,number])[]=[
  [-6.23,-.52,.56],[-3.96,-.52,.52],[-6.20,-3.37,.58],
  [-2.24,-5.36,.51],[-6.22,-6.54,.58],[-2.20,-8.68,.52],
  [-6.22,-9.92,.56],[-4.08,-11.38,.56],[-1.85,-11.45,.56],
]
export const mediaLobbyRoute = [[4.92,12.4],[5.27,6.8],[5.32,2.22],[5.52,-13.54],[21.36,-13.54]] as const
export const mediaLobbyDatum=(ground:Ground)=>ground(...mediaLobbyPoint(5.4,3.14))+.71

function includes(u:number,d:number,[left,right,near,far]:Rect,padding=0) {
  return u>left-padding && u<right+padding && d>near-padding && d<far+padding
}

function nearby(x:number,z:number,padding=0) {
  return x>=-398-padding && x<=-347+padding && z>=294-padding && z<=355+padding
}

export function woodangLobbyHeight(x:number,z:number,previous:number,ground:Ground) {
  if(!nearby(x,z)) return
  const [u,d]=mediaLobbyLocal(x,z)
  const floor=woodangLanding(ground)
  if(Math.abs(previous-floor)>.48) return
  const entry=woodangLobbyEntry
  if(includes(u,d,[woodangLobbyRoom[0],entry.inner,woodangLobbyRoom[2],woodangLobbyRoom[3]]) ||
    includes(u,d,[entry.inner-.01,woodangLobbyFront.u+.19,entry.left,entry.right])) return floor
  if(includes(u,d,[woodangLobbyFront.u+.16,36.28,woodangLobbyFront.d-2.70,woodangLobbyFront.d+2.70])) {
    const t=Math.min(1,Math.max(0,(u-woodangLobbyFront.u-.18)/4.28))
    return floor*(1-t)+(ground(...mediaLobbyPoint(36.28,d))+.068)*t
  }
}

export function mediaLobbyHeight(x:number,z:number,previous:number,ground:Ground) {
  if(!nearby(x,z)) return
  const [u,d]=mediaLobbyLocal(x,z)
  const base=mediaLobbyDatum(ground),floor=woodangLanding(ground)
  const w=mediaLobbyWoodang
  if(includes(u,d,[w.start,w.end,w.near,w.far])) {
    const step=Math.min(w.steps,Math.max(0,1+Math.floor((u-w.top)/(w.bottom-w.top)*w.steps)))
    const y=base-(base-floor)*step/w.steps
    if(Math.abs(y-previous)<.48) return y
  }
  const lobbyFloor=woodangLobbyHeight(x,z,previous,ground)
  if(lobbyFloor!==undefined) return lobbyFloor
  if(Math.abs(previous-base)<.92 &&
    (includes(u,d,mediaLobbyBody) || includes(u,d,mediaLounge) || includes(u,d,mediaBackLink))) return base
  if(includes(u,d,[2.1,8.44,3.13,13.25])) {
    const t=(d-3.13)/(13.25-3.13)
    return base*(1-t)+(ground(...mediaLobbyPoint(u,13.25))+.06)*t
  }
}

export function mediaLobbyAllows(x:number,z:number,y:number,radius:number,headroom:number,ground:Ground) {
  if(!nearby(x,z,radius)) return false
  const [u,d]=mediaLobbyLocal(x,z),base=mediaLobbyDatum(ground)
  const entry=woodangLobbyEntry
  const w=mediaLobbyWoodang
  const floor=woodangLanding(ground)
  if(y>=floor-.18 && y+headroom<base+3.18) {
    if(includes(u,d,[w.start,w.end,w.near,w.far],-radius) ||
      includes(u,d,woodangLobbyRoom,-radius) ||
      includes(u,d,[entry.inner-.39,entry.outer+.67,entry.left,entry.right],-radius)) return true
  }
  if(y<base-.25 || y+headroom>base+3.18) return false
  return includes(u,d,mediaLounge,-radius) || includes(u,d,mediaLobbyBody,-radius) ||
    includes(u,d,mediaBackLink,-radius) ||
    includes(u,d,[.68,1.63,mediaLoungeDoor.near,mediaLoungeDoor.far],-radius*.25)
}

export const woodangLobbyFixtures:readonly Rect[]=[
  [25.7,28.10,-19.38,-18.06],
  [24.97,25.78,-8.34,-7.76],
  [24.95,25.84,-18.02,-17.34],
  [23.45,24.02,-15.98,-15.34],
  [22.87,23.45,-9.98,-9.37],
  [28.77,29.14,-13.18,-12.46],
]

export function mediaLobbyFixturesBlock(x:number,z:number,y:number,radius:number,headroom:number,ground:Ground) {
  if(!nearby(x,z,radius)) return false
  const [u,d]=mediaLobbyLocal(x,z),base=mediaLobbyDatum(ground),floor=woodangLanding(ground)
  if(y>base+3.2 || y+headroom<floor-.05) return false
  const hit=(rect:Rect)=>includes(u,d,rect,radius)
  const t=mediaLobbyThreshold,w=mediaLobbyWoodang,f=woodangLobbyFront,e=woodangLobbyEntry
  const [roomLeft,,roomNear,roomFar]=woodangLobbyRoom
  if(hit([f.u-.28,f.u+.43,e.left,f.doorLeft]) || hit([f.u-.28,f.u+.43,f.doorRight,e.right])) return true
  if(hit([roomLeft-.06,roomLeft+.05,roomNear,w.near]) ||
    hit([roomLeft-.06,roomLeft+.05,w.far,roomFar]) ||
    hit([roomLeft,e.inner,roomNear-.07,roomNear+.07]) ||
    hit([roomLeft,e.inner,roomFar-.07,roomFar+.07])) return true
  if(y<floor+1.23 && woodangLobbyFixtures.some(hit)) return true
  if(hit([t.left,t.openLeft,t.at-.075,t.at+.075]) || hit([t.openRight,t.right,t.at-.075,t.at+.075])) return true
  if(hit([8.96,9.18,mediaLobbyBody[2],t.at])) return true
  if(hit([.55,.79,mediaLobbyBody[2],mediaLoungeDoor.near]) ||
    hit([.55,.79,mediaLoungeDoor.far,t.at]) || hit([.55,4.05,-8.49,-8.29]) ||
    hit([8.01,9.02,-8.49,-8.29])) return true
  if(hit([w.start,roomLeft,w.near-.084,w.near+.084]) || hit([w.start,roomLeft,w.far-.084,w.far+.084])) return true
  if(mediaLobbyPiers.some(hit)) return true
  if(y>=base+.88) return false
  return mediaLoungeTables.some(([a,b,size])=>Math.hypot(u-a,d-b)<size+radius+.26)
}

const lobbyTerrainRing = [[15.8,-14.96],[15.8,-11.06],[20.56,-11.06],[20.56,-5.84],[32.2,-5.84],
  [32.2,-20.36],[20.56,-20.36],[20.56,-14.96]] as const
// The floor inside the downhill side of the foyer sits below the smoothed exterior DEM.
export const woodangLobbyTerrainOpenings = [
  [lobbyTerrainRing[0],lobbyTerrainRing[1],[20.56,-11.06],lobbyTerrainRing[7]],
  [[20.56,-20.36],[20.56,-5.84],[32.2,-5.84],[32.2,-20.36]],
].map(corners=>{
  const outline=corners.map(([u,d])=>mediaLobbyPoint(u,d))
  const xs=outline.map(([x])=>x),zs=outline.map(([,z])=>z)
  const bounds:[number,number,number,number]=[Math.min(...xs),Math.min(...zs),Math.max(...xs),Math.max(...zs)]
  const planes=outline.map(([x,z],i):[number,number,number]=>{
    const [qx,qz]=outline[(i+1)%outline.length],nx=qz-z,nz=x-qx
    return [nx,nz,nx*x+nz*z]
  })
  return {bounds,planes}
})

// Project a corridor opening back onto the surveyed stone wall segment.
export function woodangLobbyCut(start:readonly [number,number,number],end:readonly [number,number,number]) {
  const [u0,d0]=mediaLobbyLocal(start[0],start[2]),[u1,d1]=mediaLobbyLocal(end[0],end[2])
  if(Math.abs(u0-9.16)>.3 || Math.abs(u1-9.16)>.3 || Math.abs(d1-d0)<12) return
  const left=(mediaLobbyWoodang.near-.06-d0)/(d1-d0),right=(mediaLobbyWoodang.far+.06-d0)/(d1-d0)
  if(Math.min(left,right)<0 || Math.max(left,right)>1) return
  const length=Math.hypot(end[0]-start[0],end[2]-start[2])
  return [Math.min(left,right)*length,Math.max(left,right)*length] as const
}
