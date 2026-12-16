import type { Building } from './geo'

export const sevenSeongbukAddress='북악산로29길 24'
export const sevenSeongbukHeight=15.4
export const sevenSeongbukFloor=23.60
export const sevenSeongbukWidth=10.18
export const sevenSeongbukDepth=12.90
export const sevenSeongbukCut=2.7
const root=[-58.48,-396.57] as const
const east=[.9604,-.2786] as const
const north=[-.2786,-.9604] as const
const invRoot2=Math.SQRT1_2

export function sevenSeongbukPoint(e:number,n:number):[number,number] {
  return [root[0]+e*east[0]+n*north[0],root[1]+e*east[1]+n*north[1]]
}

export const sevenSeongbukEntryWidth=sevenSeongbukCut*Math.SQRT2
export const sevenSeongbukDoor={left:1.08,right:2.73} as const
export const sevenSeongbukRoom={east:9.89,north:11.44,soffit:2.88} as const
export const sevenSeongbukShelf=[
  {left:3.30,right:4.15,near:3.76,far:9.06},
  {left:5.08,right:5.91,near:2.98,far:8.82},
  {left:6.92,right:7.76,near:3.06,far:8.82},
] as const
export const sevenSeongbukFreezer={left:2.09,right:3.06,near:2.91,far:3.98} as const
export const sevenSeongbukCounter={left:.20,right:1.43,near:4.43,far:6.62} as const
export const sevenSeongbukCoolers={left:8.91,right:9.89,near:.56,far:11.27} as const
export const sevenSeongbukBackShelf={left:.29,right:9.02,near:10.73,far:11.41} as const
const fixtures=[...sevenSeongbukShelf,sevenSeongbukFreezer,sevenSeongbukCounter,sevenSeongbukCoolers,sevenSeongbukBackShelf]

export const sevenSeongbukPlanters=[
  {left:4.22,right:9.20,near:-1.04,far:-.28},
  {left:-1.07,right:-.16,near:3.68,far:8.14},
] as const
export const sevenSeongbukCrates={left:3.03,right:3.74,near:-.84,far:-.27} as const

const outline=[
  sevenSeongbukPoint(0,sevenSeongbukCut),sevenSeongbukPoint(sevenSeongbukCut,0),sevenSeongbukPoint(sevenSeongbukWidth,0),
  sevenSeongbukPoint(sevenSeongbukWidth,sevenSeongbukDepth),sevenSeongbukPoint(0,sevenSeongbukDepth),
].flat()
export const sevenSeongbukBuilding:Building=[sevenSeongbukHeight,5,2,0,sevenSeongbukAddress,[outline]]

const oldRing=[-59.0,-408.0,-58.0,-401.4,-51.4,-402.3,-52.3,-409.0]
export function isSevenSeongbukRoofFootprint([height,,,,name,[ring]]:Building) {
  return height===10.2 && !name && ring.length===oldRing.length && ring.every((coord,i)=>coord===oldRing[i])
}

function local(x:number,z:number) {
  const [dx,dz]=[x-root[0],z-root[1]]
  return [dx*east[0]+dz*east[1],dx*north[0]+dz*north[1]] as const
}

function entry(e:number,n:number) {
  return [(e-n)*invRoot2+sevenSeongbukEntryWidth*.5,(e+n-sevenSeongbukCut)*invRoot2] as const
}

function nearBuilding(x:number,z:number) {
  return x>=-64 && x<=-47 && z>=-414 && z<=-395
}

const overlaps=(e:number,n:number,radius:number,box:{left:number;right:number;near:number;far:number})=>
  e+radius>box.left && e-radius<box.right && n+radius>box.near && n-radius<box.far

export function sevenSeongbukPassage(x:number,z:number,y:number,radius:number,headroom:number) {
  if(!nearBuilding(x,z) || y<sevenSeongbukFloor-.45 || y+headroom>sevenSeongbukFloor+sevenSeongbukRoom.soffit) return false
  const [e,n]=local(x,z)
  const [u,d]=entry(e,n)
  if(d< -radius || e<radius || n<radius || e>sevenSeongbukRoom.east-radius || n>sevenSeongbukRoom.north-radius) return false
  if(d<radius+.029 && (u<sevenSeongbukDoor.left+radius || u>sevenSeongbukDoor.right-radius)) return false
  return !fixtures.some(box=>overlaps(e,n,radius,box))
}

export function sevenSeongbukSurface(x:number,z:number,y:number) {
  if(!nearBuilding(x,z) || Math.abs(y-sevenSeongbukFloor)>.48) return
  const [e,n]=local(x,z)
  const [u,d]=entry(e,n)
  if(d>=0 && e>=0 && n>=0 && e<=sevenSeongbukRoom.east && n<=sevenSeongbukRoom.north) return sevenSeongbukFloor
  if(d>=-.49 && d<0 && u>=sevenSeongbukDoor.left && u<=sevenSeongbukDoor.right) {
    return sevenSeongbukFloor+(d>=-.23?0:-.12)
  }
}

export function sevenSeongbukFixturesBlock(x:number,z:number,y:number,radius:number) {
  if(!nearBuilding(x,z) || y<sevenSeongbukFloor-.49 || y>sevenSeongbukFloor+1.22) return false
  const [e,n]=local(x,z)
  return [...sevenSeongbukPlanters,sevenSeongbukCrates].some(box=>overlaps(e,n,radius,box))
}

const heading=Math.atan2(east[0]+north[0],east[1]+north[1])
export const sevenSeongbukStreetView=[...sevenSeongbukPoint(-8.20,-8.44),heading] as const
export const sevenSeongbukDoorView=[...sevenSeongbukPoint(-.108,-.108),heading] as const
export const sevenSeongbukRoomView=[...sevenSeongbukPoint(3.69,2.36),Math.atan2(...north)] as const
