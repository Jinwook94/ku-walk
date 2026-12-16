type Ground = (x:number,z:number)=>number

export const kuHaesongLibrary = '해송법학도서관'
const origin = [-259.3,-89.4] as const
const cos = .779
const sin = Math.sqrt(1-cos*cos)

export const haesong = {
  width:28.25, depth:21.69, cantilever:8.7, eaves:10.50, soffit:3.58,
  lowerLeft:.46, lowerRight:27.62, lowerBack:21.57,
  courtNear:-3.55, courtFar:9.76, courtRight:32.44,
  stairsLeft:28.32, stairsRight:32.05, stairNear:.83, stairFar:9.76, steps:18,
  courtDrop:2.95, door:14.30, doorHalf:1.16,
  entryDeckRight:36.7, entryDeckNear:9.76, entryDeckFar:20.72,
  lobbyBack:19.38, lobbyNear:10.26, lobbyFar:18.24,
} as const

export function haesongPoint(u:number,d:number):[number,number] {
  return [origin[0]+cos*u+sin*d,origin[1]+sin*u-cos*d]
}

export function haesongLocal(x:number,z:number):[number,number] {
  const ax=x-origin[0],az=z-origin[1]
  return [cos*ax+sin*az,sin*ax-cos*az]
}

export const haesongFrontView = [...haesongPoint(43.36,10.73),-2.2845] as const
export const haesongCourtView = [...haesongPoint(29.46,-1.11),Math.atan2(-.779,-.627)] as const
export const haesongEntryView = [...haesongPoint(35.6,haesong.door),Math.atan2(-cos,-sin)] as const
export const haesongStairView = [...haesongPoint(30.1,13.05),Math.atan2(-sin,cos)] as const

export function haesongDatum(ground:Ground) {
  return ground(...haesongPoint(28.8,14.3))+.19
}

export function haesongStairOffset(d:number) {
  const step=Math.ceil((d-haesong.stairNear)/(haesong.stairFar-haesong.stairNear)*haesong.steps)
  return -haesong.courtDrop*(1-Math.min(haesong.steps,Math.max(0,step))/haesong.steps)
}

export function haesongEntryOffset(u:number,d:number,ground:Ground) {
  const flat=35.05
  const t=Math.max(0,(u-flat)/(haesong.entryDeckRight-flat))
  return (ground(...haesongPoint(haesong.entryDeckRight,d))+.13-haesongDatum(ground))*t
}

function inLobby(u:number,d:number,pad=0) {
  return u>haesong.lobbyBack+pad && u<haesong.lowerRight+pad &&
    d>haesong.lobbyNear+pad && d<haesong.lobbyFar-pad
}

export function haesongLobbyAllows(x:number,z:number,y:number,radius:number,headroom:number,ground:Ground) {
  const offset=y-haesongDatum(ground)
  if (offset<-.25 || offset+headroom>haesong.soffit) return false
  const [u,d]=haesongLocal(x,z)
  const atDoor=u>haesong.lowerRight-radius-.055 && d>haesong.door-haesong.doorHalf+radius &&
    d<haesong.door+haesong.doorHalf-radius
  if (Math.abs(u-haesong.lowerRight)<radius+.055) return atDoor
  return inLobby(u,d,radius)
}

export function haesongHeight(x:number,z:number,previous:number,ground:Ground) {
  if (x<-263 || x>-211 || z<-110 || z>-63) return
  const [u,d]=haesongLocal(x,z)
  if (u<.08 || u>haesong.entryDeckRight || d<haesong.courtNear || d>haesong.lowerBack) return
  const base=haesongDatum(ground)
  if (inLobby(u,d) && Math.abs(previous-base)<1.05) return base
  if (u>=haesong.lowerRight-.10 && d>=haesong.entryDeckNear && d<=haesong.entryDeckFar)
    return base+haesongEntryOffset(u,d,ground)
  if (d<haesong.courtFar && u>=haesong.stairsLeft && u<=haesong.stairsRight)
    return base+haesongStairOffset(d)
  if ((d<haesong.cantilever && u<haesong.stairsLeft) ||
      (d<=haesong.stairNear && u<haesong.courtRight)) return base-haesong.courtDrop
}

export const haesongLobbyFixtures = [
  [21.02,25.14,16.36,17.25],[20.03,20.69,11.8,12.20],
  [20.03,20.69,12.95,13.35],[20.03,20.69,14.12,14.54],
] as const
export const haesongPlanters = [3.06,8.49,13.93,19.37,24.8].map(u=>[u-1.63,u+1.63,1.32,3.68] as const)

export function haesongCourtyardBlocks(x:number,z:number,y:number,radius:number,ground:Ground) {
  if (x<-263-radius || x>-211+radius || z<-110-radius || z>-63+radius) return false
  const [u,d]=haesongLocal(x,z)
  const base=haesongDatum(ground)
  const collides = ([l,r,a,b]:readonly number[])=>u>l-radius && u<r+radius && d>a-radius && d<b+radius
  if (Math.abs(y-base)<.85 && haesongLobbyFixtures.some(collides)) return true
  if (y<base-haesong.courtDrop+.47 && haesongPlanters.some(collides)) return true
  if (d<haesong.courtNear-radius || d>haesong.courtFar+radius ||
      u<-radius || u>haesong.courtRight+radius) return false
  if (y>base+1.20) return false
  if (Math.abs(d-haesong.courtNear)<radius+.12 || Math.abs(u)<radius+.13 ||
      Math.abs(u-haesong.courtRight)<radius+.14 ||
      (u<haesong.stairsLeft-radius && Math.abs(d-haesong.cantilever)<radius+.13)) return true
  return d>haesong.stairNear+radius &&
    (Math.abs(u-haesong.stairsLeft)<radius+.10 || Math.abs(u-haesong.stairsRight)<radius+.12)
}

export function haesongPedestrianOnly(x:number,z:number) {
  if (x<-264 || x>-210 || z<-110 || z>-63) return false
  const [u,d]=haesongLocal(x,z)
  return (u>0 && u<haesong.courtRight && d>haesong.courtNear && d<haesong.courtFar) ||
    (u>haesong.lobbyBack && u<haesong.entryDeckRight && d>=haesong.entryDeckNear && d<=haesong.entryDeckFar)
}

const rect = (l:number,r:number,a:number,b:number) => [haesongPoint(l,a),haesongPoint(l,b),haesongPoint(r,b),haesongPoint(r,a)].reverse()

export const haesongCuts = [rect(0,haesong.stairsLeft,haesong.courtNear,haesong.cantilever),
  rect(haesong.stairsLeft,haesong.courtRight,haesong.courtNear,haesong.courtFar),
  rect(haesong.lobbyBack-.045,haesong.lowerRight-.005,haesong.lobbyNear-.035,haesong.lobbyFar+.035)].map(outline=>({
  bounds:[Math.min(...outline.map(([x])=>x)),Math.min(...outline.map(([,z])=>z)),
    Math.max(...outline.map(([x])=>x)),Math.max(...outline.map(([,z])=>z))] as [number,number,number,number],
  planes:outline.map(([x,z],i):[number,number,number]=>{
    const [qx,qz]=outline[(i+1)%outline.length]
    return [qz-z,x-qx,(qz-z)*x+(x-qx)*z]
  }),
}))

export const haesongLowerShape = [rect(haesong.lowerLeft,haesong.lowerRight,haesong.cantilever,haesong.lowerBack).flat()]
