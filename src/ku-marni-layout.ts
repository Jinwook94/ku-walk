import sites from './ku-rear-alley.json'
import { shopTerrainOpening } from './naks-shop-layout'

export const marniBuilding = sites.marniHouse.building
const [[x,z],[endX,endZ]] = sites.marniHouse.footprint
export const marniWidth = Math.hypot(endX-x,endZ-z)
const ax = (endX-x)/marniWidth, az = (endZ-z)/marniWidth
export const marniNormal = [-az,ax] as const
export const daeshinShop = { left:.27, right:marniWidth-.24, door:marniWidth*.574, gap:1.17, back:4.44 }
export const daeshinCounter = { left:.65, right:3.21, near:2.73, far:3.38 }
export const daeshinPrinter = { left:3.53, right:4.47, near:1.08, far:1.97 }
type Ground = (x:number,z:number)=>number

export function marniPoint(u:number,d:number):[number,number] {
  return [x+ax*u+az*d,z+az*u-ax*d]
}

function marniLocal(px:number,pz:number) {
  return [(px-x)*ax+(pz-z)*az,(px-x)*az-(pz-z)*ax] as const
}

export const marniPole = marniPoint(-.64,-.77)
export const marniOpening = shopTerrainOpening({x,z,ax,az,width:marniWidth},daeshinShop.left/marniWidth,daeshinShop.right/marniWidth,.02,daeshinShop.back)

export function marniFloor(ground:Ground) {
  return ground(...marniPoint(daeshinShop.door,-.81))+.19
}

export function marniSurface(px:number,pz:number,ground:Ground) {
  const [u,d] = marniLocal(px,pz)
  if (u < daeshinShop.left || u > daeshinShop.right || d < -.82 || d > daeshinShop.back) return undefined
  return marniFloor(ground) - (d < -.41 ? .10 : 0)
}

export function marniPrintPassage(px:number,pz:number,feet:number,radius:number,head:number,ground:Ground) {
  const [u,d] = marniLocal(px,pz)
  const floor = marniFloor(ground)
  const { left,right,door,gap,back } = daeshinShop
  if (u < left+radius || u > right-radius || d < -.31-radius || d > back-radius || feet < floor-.19 || feet+head > floor+2.46) return false
  if (d < .05+radius && Math.abs(u-door)+radius >= gap*.5) return false
  return ![daeshinCounter,daeshinPrinter].some(({left:a,right:b,near,far}) =>
    Math.hypot(Math.max(0,a-u,u-b),Math.max(0,near-d,d-far))<=radius)
}

export function marniFrontBlocks(px:number,pz:number,feet:number,radius:number,head:number,ground:Ground) {
  if (printWallBlocks(px,pz,feet,radius,head,ground)) return true
  const [u,d] = marniLocal(px,pz)
  if (d < -.09-radius || d > .085+radius || u < 0 || u > marniWidth) return false
  const floor = marniFloor(ground)
  if (feet > floor+2.73 || feet+head < floor-.17) return false
  return Math.abs(u-daeshinShop.door)+radius >= daeshinShop.gap*.5
}

// Join the surveyed corners without moving either doorway onto the road.
const [sx,sz]=sites.marniHouse.footprint[1]
const [ex,ez]=sites.mammothHouse.footprint[0]
const span=Math.hypot(ex-sx,ez-sz)
const tx=(ex-sx)/span,tz=(ez-sz)/span
export const printWall={sx,sz,ex,ez,span,tx,tz,stoneEnd:5.15,gate:span-1.63}
export const printBollards=[.14,5.02]
export const printBins=[span-1.26,span-.72]

function printWallBlocks(px:number,pz:number,feet:number,radius:number,head:number,ground:Ground) {
  const u=(px-sx)*tx+(pz-sz)*tz
  const out=(pz-sz)*tx-(px-sx)*tz
  if(u < -radius || u > span+radius || out < -.32-radius || out > .84+radius) return false
  const y=feet-ground(sx,sz)-.16
  if(y+head<-.32 || y>3.22) return false
  if(u<=printWall.stoneEnd+radius && out<=.14+radius) return true
  if(out<=-.09+radius && (u<=printWall.gate+radius ? y<2.78 : y<1.27)) return true
  if(y<.97 && printBollards.some(x=>Math.hypot(x-u,.71-out)<radius+.09)) return true
  if(y<1.01 && out<=.53+radius && Math.abs(u-.75)<.265+radius) return true
  return y<1.05 && out<=.56+radius && printBins.some(x=>Math.abs(x-u)<.24+radius)
}
