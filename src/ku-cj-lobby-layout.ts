import { kuLawCafeDoor, kuLawCafePoint } from './ku-law-cafe-layout'

export const cjLobbyFloor = 41.44
export const cjLobbyDoor = {u:10.22,half:.80,recess:.87,height:2.58}
export const cjLobbyVestibule = {left:9.34,right:11.13,near:-.20,far:12.10}
export const cjLobbyRoom = {left:4.07,right:11.13,near:11.80,far:24.36,height:3.05}
export const cjLobbyMarker = {left:11.58,right:13.48,near:1.08,far:1.53}
export const cjLobbyDoorStation = kuLawCafeDoor+cjLobbyDoor.u

// Along the road edge, clear of the yellow guide and the approach to the lobby.
export const cjLobbyPlanters = [
  {u:11.66,d:-4.26,r:.40,height:1.27},
  {u:13.43,d:-4.26,r:.46,height:1.51},
] as const

export const cjLobbySeats = [14.75,16.35,18.36,20.02,22.30] as const
export const cjLobbyGroupTables = [14.87,17.35,20.28,22.67] as const
export const cjLobbyBenches = [[13.72,17.16],[17.70,20.77],[21.44,23.35]] as const

const [ox,oz]=kuLawCafePoint(0,0)
const [ux,uz]=kuLawCafePoint(1,0)
const alongX=ux-ox,alongZ=uz-oz

function local(x:number,z:number) {
  const dx=x-ox,dz=z-oz
  return [alongX*dx+alongZ*dz,alongZ*dx-alongX*dz] as const
}

const nearby = (x:number,z:number) => x>-199 && x<-168 && z>-172 && z<-129
const contains = (rect:{left:number;right:number;near:number;far:number},u:number,d:number,padding=0) =>
  u>=rect.left-padding && u<=rect.right+padding && d>=rect.near-padding && d<=rect.far+padding

export function cjLobbyHeight(x:number,z:number,previous:number,terrain:(x:number,z:number)=>number) {
  if (!nearby(x,z) || Math.abs(previous-cjLobbyFloor)>.8) return
  const [u,d]=local(x,z)
  if (contains(cjLobbyVestibule,u,d) || contains(cjLobbyRoom,u,d)) return cjLobbyFloor
  if (Math.abs(u-cjLobbyDoor.u)>1.17 || d< -2.25 || d>cjLobbyVestibule.near) return
  const mix=(d+2.25)/2.05
  return terrain(x,z)*(1-mix)+cjLobbyFloor*mix
}

export function cjLobbyPassage(x:number,z:number,y:number,radius:number,headroom:number) {
  if (!nearby(x,z) || radius>.5 || Math.abs(y-cjLobbyFloor)>.23 || headroom>cjLobbyDoor.height-.39) return false
  const [u,d]=local(x,z)
  const inside=(a:number,b:number)=>contains(cjLobbyVestibule,a,b) || contains(cjLobbyRoom,a,b)
  if (d<=cjLobbyDoor.recess+radius) return d>-.55 && Math.abs(u-cjLobbyDoor.u)<cjLobbyDoor.half-radius
  return [[u-radius,d],[u+radius,d],[u,d-radius],[u,d+radius]].every(([a,b])=>inside(a,b))
}

export function cjLobbyFixtureBlocks(x:number,z:number,y:number,radius:number,terrain:(x:number,z:number)=>number) {
  if (!nearby(x,z)) return false
  const [u,d]=local(x,z)
  for(const pot of cjLobbyPlanters) {
    if(Math.hypot(u-pot.u,d-pot.d)<pot.r+radius && y<terrain(x,z)+.18+pot.height) return true
  }
  if (contains(cjLobbyMarker,u,d,radius) && Math.abs(y-terrain(x,z))<.88) return true
  if (Math.abs(y-cjLobbyFloor)>.22 || !contains(cjLobbyRoom,u,d)) return false
  return u>10.47-radius && cjLobbyBenches.some(([a,b])=>d>a-radius && d<b+radius) ||
    u>8.71-radius && u<10.42+radius && cjLobbySeats.some(a=>Math.abs(d-a)<.69+radius) ||
    u<6.02+radius && cjLobbyGroupTables.some(a=>Math.abs(d-a)<.82+radius) ||
    (u>10.82-radius && Math.abs(d-11.99)<.27+radius)
}

function view(u:number,d:number,a:number,b:number) {
  const [x,z]=kuLawCafePoint(u,d),[tx,tz]=kuLawCafePoint(a,b)
  return [x,z,Math.atan2(tx-x,tz-z)] as const
}

export const cjLobbyEntryView = view(11.43,-6.7,9.64,1.4)
export const cjLobbyRoomView = view(6.76,21.05,10.88,18.70)
export const cjLobbyLabels = [
  {text:'CJ 법학관',caption:'CJ LAW HALL',background:'transparent',ink:'#d4d3c7',width:1.21,height:.47},
  {text:'김·장 법률사무소',caption:'KIM & CHANG LOUNGE',background:'#702d27',ink:'#f1e7d8',width:.45,height:.44},
  {text:'',artwork:'cj-lobby-screen',ink:'#fff',width:3.20,height:1.92},
] as const
