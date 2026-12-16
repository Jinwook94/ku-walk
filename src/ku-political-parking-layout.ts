type Point = [number,number]
type Ground = (x:number,z:number)=>number

const origin:Point = [-392.40,262.98]
const routeX=-.744
const routeZ=-Math.sqrt(1-routeX**2)

// November 2025 panorama positions project to stations 7.0, 11.6 and 16.3.
// Their camera elevations rise by 0.55 m over those 9.3 m. The local surface
// uses that relative grade and meets the existing campus court at the mouth.
export const politicalParking = {
  start:3.95, portal:27.6, inside:47.7, edge:3.30, curb:3.48, outer:3.79,
  clearance:2.57, lintel:.56, grade:.059,
} as const

export function politicalParkingPoint(u:number,d:number):Point {
  return [origin[0]-routeZ*u+routeX*d,origin[1]+routeX*u+routeZ*d]
}

export function politicalParkingCoordinates(x:number,z:number) {
  const dx=x-origin[0],dz=z-origin[1]
  return [-routeZ*dx+routeX*dz,routeX*dx+routeZ*dz]
}

export const politicalParkingView = [...politicalParkingPoint(-.29,9.0),Math.atan2(routeX,routeZ)] as const
export const politicalParkingTrees = [
  [-4.74,8.0,2.85,'단풍나무'],[-4.65,12.48,4.2,'단풍나무'],[-6.25,19.4,9.2,'느티나무'],
  [-4.9,25.6,8.7,'느티나무'],[-5.1,31.5,10.5,'느티나무'],
] as const
export const politicalParkingPortalView = [...politicalParkingPoint(-.13,16.36),Math.PI+55.5*Math.PI/180] as const

const {start,portal,inside,edge,curb,outer,clearance,grade}=politicalParking

export function politicalParkingFloor(d:number,terrain:Ground) {
  const initial=terrain(...politicalParkingPoint(0,start))+.171
  const transition=2.1
  const run=Math.max(0,d-start)
  return initial+grade*(run<transition ? run*run/(2*transition) : run-transition*.5)
}

export const politicalParkingOpening=(()=>{
  const ring=[politicalParkingPoint(-outer,start),politicalParkingPoint(outer,start),
    politicalParkingPoint(outer,portal+1.8),politicalParkingPoint(-outer,portal+1.8)]
  const xs=ring.map(p=>p[0]),zs=ring.map(p=>p[1])
  return {
    bounds:[Math.min(...xs),Math.min(...zs),Math.max(...xs),Math.max(...zs)] as [number,number,number,number],
    planes:ring.map(([x,z],i):[number,number,number]=>{
      const [bx,bz]=ring[(i+1)%ring.length]
      const nx=bz-z,nz=x-bx
      return [nx,nz,nx*x+nz*z]
    }),
  }
})()

export function politicalParkingWallTop(u:number,d:number,terrain:Ground) {
  const floor=politicalParkingFloor(d,terrain)
  if (u<0) {
    const shoulder=terrain(...politicalParkingPoint(-outer-.27,d))
    const head=politicalParkingFloor(portal,terrain)+clearance+.43
    const run=Math.min(1,Math.max(0,(d-21)/(portal-21)))
    return Math.max(floor+.30,(shoulder+.08)*(1-run)+head*run)
  }
  return floor+.33
}

export function politicalParkingHeight(x:number,z:number,previous:number,terrain:Ground) {
  if (x<-435 || x>-391 || z<227 || z>266) return
  const [u,d]=politicalParkingCoordinates(x,z)
  if (Math.abs(u)>outer || d<start-.06 || d>inside+.04) return
  const floor=politicalParkingFloor(d,terrain)
  if (d>=portal && previous>floor+clearance-1.1) return
  return floor+(Math.abs(u)>edge ? .13 : 0)
}

export function politicalParkingBlocks(x:number,z:number,y:number,radius:number,headroom:number,terrain:Ground) {
  if (x<-435-radius || x>-391+radius || z<227-radius || z>266+radius) return false
  const [u,d]=politicalParkingCoordinates(x,z)
  if (d<start-.12-radius || d>inside+.55+radius || Math.abs(u)>outer+radius+.18) return false
  const floor=politicalParkingFloor(d,terrain)
  if (y+headroom<floor-.24) return false
  if (d+radius>=inside-.10 && Math.abs(u)<curb+radius && y<floor+clearance) return true
  if (d>=portal) {
    if(y>floor+clearance+.10) return false
    return Math.abs(u)>=curb-radius-.07 || y+headroom>floor+clearance+.02
  }
  if (Math.abs(u)<curb-radius-.13) return false
  return y<politicalParkingWallTop(u,d,terrain)+(u<0 ? .95 : .36)
}
