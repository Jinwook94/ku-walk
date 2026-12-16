import sites from './ku-rear-alley.json'
import { shopTerrainOpening } from './naks-shop-layout'

export const mammothBuilding = sites.mammothHouse.building
const [[x, z], [endX, endZ]] = sites.mammothHouse.footprint
const width = Math.hypot(endX - x, endZ - z)
const ax = (endX - x) / width
const az = (endZ - z) / width
export const mammothNormal = [-az, ax] as const
export const mammothWidth = width
export const mammothStair = { left: .29, right: 1.56, start: .98, run: .247, count: 16, rise: .183 }
export const mammothCafe = { left: 1.72, right: width - .19, door: 2.70, span: 1.10, back: 5.25 }
const floorRise = mammothStair.rise * mammothStair.count
export const mammothUpper = floorRise
const stairEnd = mammothStair.start + mammothStair.run * mammothStair.count
export const mammothCounter = { left: 1.83, right: 3.23, near: 3.40, far: 4.10 }
export const mammothTable = { left: 3.95, right: 4.47, near: .27, far: 2.49 }

type Ground = (x: number, z: number) => number

export function mammothPoint(u: number, d: number): [number, number] {
  return [x + ax * u + az * d, z + az * u - ax * d]
}

function toLocal(px: number, pz: number) {
  return [(px - x) * ax + (pz - z) * az, (px - x) * az - (pz - z) * ax] as const
}

export const mammothOpening = shopTerrainOpening({ x, z, ax, az, width }, .25 / width, (width - .15) / width, .02, 5.6)

export function mammothFloor(ground: Ground) {
  return ground(...mammothPoint(1.75, -.58)) + .105
}

export function mammothSurface(px: number, pz: number, previous: number, ground: Ground) {
  const [u, d] = toLocal(px, pz)
  if (u < .22 || u > width - .12 || d < -.59 || d > 5.56) return undefined
  const base = mammothFloor(ground)
  if (d <= 0) return base
  if (u < mammothStair.right + .02) {
    const step = Math.max(0, Math.min(mammothStair.count, Math.floor((d - mammothStair.start) / mammothStair.run) + 1))
    return base + step * mammothStair.rise
  }
  if (previous > base + floorRise - .43) return base + floorRise
  return base
}

export function mammothAllows(px: number, pz: number, feet: number, radius: number, head: number, ground: Ground) {
  const [u, d] = toLocal(px, pz)
  if (d < -.26 - radius || d > 5.53 - radius) return false
  const base = mammothFloor(ground)
  const upstairs = feet >= base + floorRise - .07 && feet + head < base + 5.64
  if (upstairs && d >= stairEnd + radius && u >= mammothStair.left + radius && u <= mammothCafe.right - radius) return true
  if (u >= mammothStair.left + radius && u <= mammothStair.right - radius) {
    const surface = mammothSurface(px, pz, feet, ground) ?? base
    return Math.abs(feet - surface) < .37 && feet + head < base + 5.65
  }
  if (u < mammothCafe.left + radius || u > mammothCafe.right - radius) return false
  if (upstairs) return d > .20 + radius
  if (Math.abs(feet - base) > .25 || feet + head > base + 2.60 || d > mammothCafe.back - radius) return false
  if (d < radius + .055 && Math.abs(u - mammothCafe.door) + radius > mammothCafe.span / 2) return false
  return ![mammothCounter, mammothTable].some(({left, right, near, far}) =>
    Math.hypot(Math.max(0, left-u, u-right), Math.max(0, near-d, d-far)) <= radius)
}

export function mammothFrontBlocks(px: number, pz: number, feet: number, radius: number, head: number, ground: Ground) {
  const [u,d] = toLocal(px,pz)
  const base = mammothFloor(ground)
  if (u < 0 || u > width || d < -.17 - radius || d > .04 + radius || feet > base + 2.60 || feet + head < base) return false
  const stairGap = u > mammothStair.left + radius && u < mammothStair.right - radius
  const cafeGap = Math.abs(u - mammothCafe.door) + radius < mammothCafe.span / 2
  return !stairGap && !cafeGap
}
