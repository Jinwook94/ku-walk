import { hanaPlazaDatum, hanaPlazaLocal, hanaPlazaPoint } from './ku-hana-plaza-layout'

type Ground = (x:number,z:number)=>number
type Rect = readonly [left:number,right:number,near:number,far:number]
export const hanaGsStoreName='GS25 뉴고대민주광장점'
export const hanaGsWall = -9.88
export const hanaGsStairs={left:10.11,right:17.29,top:-16.56,landing:-11.54,treads:14} as const
export const hanaGsRoom={left:6.75,right:21.85,near:-9.88,far:-1.13} as const
export const hanaGsDoor={left:10.30,right:17.14,openLeft:12.66,openRight:14.64,at:-9.91} as const
export const hanaGsBankStairs={left:5.32,right:9.88,top:-10.58,bottom:-15.71,treads:8,rise:1.09} as const
// The campus vestibule occupies the level above the B1 shelving.
export const hanaRearPortal={left:6.55,right:8.71,depth:2.34,slide:.71} as const
export const hanaRearFloor=(ground:Ground)=>hanaGsGrade(ground)+hanaGsBankStairs.rise
export const hanaGsPlantBeds:readonly Rect[]=[
  [17.44,21.95,-16.15,-10.18],
  [1.14,5.13,-15.27,-10.08],
]
export const hanaGsPines = [[19.0,-13.65,3.6],[3.64,-13.21,4.2]] as const
export const hanaCampusBoard={u:9.49,d:-15.95,width:.73,height:1.79}
export function hanaRearTread(i:number,ground:Ground) {
  const stairs=hanaGsBankStairs
  const lower=ground(...hanaPlazaPoint(stairs.left,stairs.bottom))+.046
  return lower+(hanaRearFloor(ground)-lower)*(i+1)/stairs.treads
}
export const hanaGsAisles:readonly Rect[]=[
  [8.05,8.90,-7.64,-2.53],
  [10.44,11.39,-6.66,-2.09],
  [15.13,16.10,-6.82,-2.07],
  [17.52,18.44,-6.68,-2.09],
]
export const hanaGsFridges:Rect=[7.16,19.13,-1.92,-1.28]
export const hanaGsCounter:Rect=[15.02,17.65,-8.78,-7.99]
export const hanaGsSeats:Rect=[18.75,21.62,-9.37,-8.74]
export const hanaGsRoute=[[13.52,-18.12],[13.52,-15.86],[13.52,-11.66],[13.52,-10.58],[13.52,-8.1],[13.52,-4.9]] as const

export function hanaGsView(u:number,d:number,v:number,e:number): [number,number,number] {
  const [x,z]=hanaPlazaPoint(u,d),[qx,qz]=hanaPlazaPoint(v,e)
  return [x,z,Math.atan2(qx-x,qz-z)]
}

export const hanaGsBase=(ground:Ground)=>hanaPlazaDatum(ground)-2.71
export const hanaGsGrade=(ground:Ground)=>ground(...hanaPlazaPoint(13.42,hanaGsStairs.top))+.043

export function hanaGsTread(index:number,ground:Ground) {
  const stairs=hanaGsStairs,grade=hanaGsGrade(ground)
  return grade+(hanaGsBase(ground)-grade)*(index+1)/stairs.treads
}

function opening(left:number,right:number,near:number,far:number) {
  const outline=[hanaPlazaPoint(left,near),hanaPlazaPoint(left,far),hanaPlazaPoint(right,far),hanaPlazaPoint(right,near)]
  const xs=outline.map(([x])=>x),zs=outline.map(([,z])=>z)
  const bounds:[number,number,number,number]=[Math.min(...xs),Math.min(...zs),Math.max(...xs),Math.max(...zs)]
  const planes=outline.map(([x,z],i):[number,number,number]=>{
    const [qx,qz]=outline[(i+1)%outline.length],nx=qz-z,nz=x-qx
    return [nx,nz,nx*x+nz*z]
  })
  return {bounds,planes}
}

export const hanaGsOpenings=[
  opening(hanaGsStairs.left,hanaGsStairs.right,hanaGsStairs.top,hanaGsRoom.near+.14),
  opening(hanaGsRoom.left,hanaGsRoom.right,hanaGsRoom.near,hanaGsRoom.far),
]

function nearby(x:number,z:number,padding=0) {
  return x>=-331-padding && x<=-299+padding && z>=336-padding && z<=356+padding
}

function contains(u:number,d:number,[left,right,near,far]:Rect,padding=0) {
  return u>left-padding && u<right+padding && d>near-padding && d<far+padding
}

export function hanaGsSurface(x:number,z:number,previous:number,ground:Ground) {
  if(!nearby(x,z)) return
  const [u,d]=hanaPlazaLocal(x,z),{left,right,top,landing,treads}=hanaGsStairs
  const base=hanaGsBase(ground)
  if(contains(u,d,[left,right,top,landing])) {
    const step=Math.min(treads-1,Math.max(0,Math.floor((d-top)/(landing-top)*treads)))
    const height=hanaGsTread(step,ground)
    if(Math.abs(height-previous)<.47) return height
  }
  if(Math.abs(previous-base)<.45 && (contains(u,d,[left,right,landing,hanaGsRoom.near+.01]) ||
    contains(u,d,[hanaGsRoom.left,hanaGsRoom.right,hanaGsRoom.near,hanaGsRoom.far]))) return base
  const stairs=hanaGsBankStairs
  const portal=hanaRearPortal
  if(contains(u,d,[portal.left,portal.right,hanaGsWall-.11,hanaGsWall+portal.depth]) &&
      Math.abs(previous-hanaRearFloor(ground))<.38) return hanaRearFloor(ground)
  if(contains(u,d,[stairs.left,stairs.right,stairs.bottom,hanaGsWall+.04])) {
    const t=Math.min(1,(d-stairs.bottom)/(stairs.top-stairs.bottom))
    const steps=Math.min(stairs.treads,Math.floor(t*stairs.treads)+1)
    const height=hanaRearTread(steps-1,ground)
    if(Math.abs(previous-height)<.38) return height
  }
}

export function hanaGsAllows(x:number,z:number,y:number,radius:number,headroom:number,ground:Ground) {
  if(!nearby(x,z,radius)) return false
  const [u,d]=hanaPlazaLocal(x,z),base=hanaGsBase(ground),room=hanaGsRoom
  const rear=hanaRearFloor(ground)
  if(y>=rear-.22 && y+headroom<rear+2.35) {
    const {left,right,depth,slide}=hanaRearPortal
    if(d<hanaGsWall-.56 || d+radius>=hanaGsWall+depth || u-radius<=left || u+radius>=right) return false
    return Math.abs(d-hanaGsWall)>radius+.05 || u-radius>left+slide+.025
  }
  if(y<base-.16 || y+headroom>base+2.48) return false
  const door=hanaGsDoor
  if(d>=door.at-radius-.04 && d<=door.at+radius+.10) return u>door.openLeft+radius && u<door.openRight-radius
  return contains(u,d,[room.left,room.right,room.near,room.far],-radius)
}

export function hanaGsBlocks(x:number,z:number,y:number,radius:number,headroom:number,ground:Ground) {
  if(!nearby(x,z,radius)) return false
  const [u,d]=hanaPlazaLocal(x,z),base=hanaGsBase(ground),grade=hanaGsGrade(ground),stairs=hanaGsStairs
  const room=hanaGsRoom,door=hanaGsDoor
  const hit=(rect:Rect)=>contains(u,d,rect,radius)
  const board=hanaCampusBoard
  if(Math.abs(u-board.u)<radius+board.width/2 && Math.abs(d-board.d)<radius+.19 && y<grade+board.height) return true
  const rear=grade+hanaGsBankStairs.rise
  if(y>rear-.38 && y<rear+2.34) {
    const {left,right,slide}=hanaRearPortal
    if(hit([left-.33,left+.32,hanaGsWall-.41,hanaGsWall-.12]) ||
       hit([left,left+slide+.025,hanaGsWall-.05,hanaGsWall+.05]) ||
       hit([right-.04,right+.04,hanaGsWall-.05,hanaGsWall+.05])) return true
  }
  if(y<grade+.30 && y+headroom>grade-.38 && hanaGsPlantBeds.some(hit)) return true
  if(y>grade+1.39 || y+headroom<base-.14) return false
  if(hit([stairs.left-.16,stairs.left+.035,stairs.top,room.near]) ||
    hit([stairs.right-.035,stairs.right+.16,stairs.top,room.near])) return true
  if(y>base+1.15) return false
  if(hit([room.left-.12,room.left+.04,room.near,room.far]) ||
    hit([room.right-.04,room.right+.15,room.near,room.far]) ||
    hit([room.left,room.right,room.far-.07,room.far+.11])) return true
  if(hit([room.left,door.openLeft,door.at-.07,door.at+.09]) ||
    hit([door.openRight,room.right,door.at-.07,door.at+.09])) return true
  return [...hanaGsAisles,hanaGsCounter,hanaGsFridges,hanaGsSeats].some(hit)
}
