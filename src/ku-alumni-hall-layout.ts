type Ground = (x:number,z:number)=>number

export const kuAlumniHall = '교우회관'
const origin = [4.30,-232.60] as const
const alongX=.65836
const alongZ=-Math.sqrt(1-alongX*alongX)

export const alumniHall = {
  width:47.69, depth:22.54, eaves:17.17, entry:19.02, canopyLeft:11.49, canopyRight:26.52,
  canopyEdge:-4.81, doorwayHalf:1.73, landing:-5.00, firstStep:-6.34, lobbyBack:7.73,
  lobbyLeft:12.95, lobbyRight:25.14,
} as const

export const alumniColumns = [12.25,15.69,22.33,25.80] as const
export const alumniColumnDepth = -4.11
export const alumniParkingTrees = [
  [-17.3,-27.4,8.1],[-18.1,-20.7,10.2],[-16.9,-14.4,8.6],[-17.6,-7.94,9.8],
  [-17.9,-2.65,9.6],[28.86,-5.43,9.50],[31.83,-4.88,5.05],[-1.9,-4.85,5.15],
  [8.61,-31.5,6.2],[32.5,-31.0,6.9],
] as const
export const alumniSkylight = {left:-8.75,right:-2.65,near:-11.70,far:-5.95} as const
export const alumniDesk = {left:22.31,right:24.41,near:3.81,far:5.79} as const
export const alumniParkingBooth = {left:8.30,right:10.83,near:-26.20,far:-23.59} as const

export function alumniPoint(u:number,d:number):[number,number] {
  return [origin[0]+alongX*u+alongZ*d,origin[1]+alongZ*u-alongX*d]
}

function local(x:number,z:number):[number,number] {
  const dx=x-origin[0],dz=z-origin[1]
  return [dx*alongX+dz*alongZ,dx*alongZ-dz*alongX]
}

function view(u:number,d:number,targetU:number,targetD:number) {
  const [x,z]=alumniPoint(u,d),[a,b]=alumniPoint(targetU,targetD)
  return [x,z,Math.atan2(a-x,b-z)] as const
}

export const alumniHallView = view(15.8,-27.3,19.1,0)
export const alumniHallEntryView = view(19.02,-9.98,19.02,1.36)
export const alumniHallSideView = view(-16.4,-16.4,2.2,5.6)
export const alumniParkingView = view(-1.8,-26.8,-6.3,-7.3)

export function alumniDatum(ground:Ground) {
  return ground(...alumniPoint(alumniHall.entry,alumniHall.firstStep-.3))+.74
}

export function alumniStepOffset(d:number) {
  const {landing,firstStep}=alumniHall
  return -.58+.145*Math.max(0,Math.min(4,Math.ceil((d-firstStep)*4/(landing-firstStep))))
}

export function alumniFloor(x:number,z:number,previous:number,ground:Ground) {
  if (x<-8 || x>46 || z<-273 || z>-206) return
  const [u,d]=local(x,z)
  if (u<alumniHall.lobbyLeft || u>alumniHall.lobbyRight || d<alumniHall.firstStep || d>alumniHall.lobbyBack) return
  const floor=alumniDatum(ground)
  if (d>0 && Math.abs(previous-floor)>1.15) return
  return floor+alumniStepOffset(d)
}

export function alumniEntryAllows(x:number,z:number,y:number,radius:number,headroom:number,ground:Ground) {
  const floor=alumniDatum(ground)
  if (y<floor-.57 || y+headroom>floor+3.12) return false
  const [u,d]=local(x,z)
  if (d<alumniHall.canopyEdge-radius-.09 || d>alumniHall.lobbyBack-radius ||
      u<alumniHall.lobbyLeft+radius || u>alumniHall.lobbyRight-radius) return false
  if (Math.abs(d)<radius+.075) return Math.abs(u-alumniHall.entry)<alumniHall.doorwayHalf-radius
  return true
}

export function alumniFixtureBlocks(x:number,z:number,y:number,radius:number,ground:Ground) {
  if (x<-20-radius || x>56+radius || z<-280-radius || z>-201+radius) return false
  const [u,d]=local(x,z)
  const touches = ({left,right,near,far}:typeof alumniDesk|typeof alumniParkingBooth) =>
    u>left-radius && u<right+radius && d>near-radius && d<far+radius
  if (y<ground(x,z)+2.5 && touches(alumniParkingBooth)) return true
  const floor=alumniDatum(ground)
  if (y>floor+3.13) return false
  if (Math.abs(d-alumniColumnDepth)<.51+radius &&
      alumniColumns.some(column=>Math.hypot(u-column,d-alumniColumnDepth)<.45+radius)) return true
  if (Math.abs(u+15.48)<.11+radius && d>-29.3-radius && d<1.4+radius &&
      !(d>-23.7+radius && d<-20.24-radius) && y<ground(x,z)+.88) return true
  return touches(alumniDesk)
}

export function alumniPedestrianOnly(x:number,z:number) {
  if (x<0 || x>43 || z<-270 || z>-210) return false
  const [u,d]=local(x,z)
  return u>=alumniHall.lobbyLeft && u<=alumniHall.lobbyRight && d>=alumniHall.firstStep && d<=alumniHall.lobbyBack
}

const outline = [
  alumniPoint(alumniHall.lobbyLeft-.08,alumniHall.firstStep),alumniPoint(alumniHall.lobbyLeft-.08,alumniHall.lobbyBack+.14),
  alumniPoint(alumniHall.lobbyRight+.08,alumniHall.lobbyBack+.14),alumniPoint(alumniHall.lobbyRight+.08,alumniHall.firstStep),
].reverse()
export const alumniFloorOpening = {
  bounds:[Math.min(...outline.map(([x])=>x)),Math.min(...outline.map(([,z])=>z)),
    Math.max(...outline.map(([x])=>x)),Math.max(...outline.map(([,z])=>z))] as [number,number,number,number],
  planes:outline.map(([x,z],i):[number,number,number]=>{
    const [qx,qz]=outline[(i+1)%outline.length]
    return [qz-z,x-qx,(qz-z)*x+(x-qx)*z]
  }),
}
