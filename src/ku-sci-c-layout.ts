import type { Building } from './geo'
import type { ScienceCut, ScienceLayout } from './ku-sci-types'

// u faces the gate, v the library. Heights are relative to the plaza.
export const grade = 31.88,
  depth = 6.2,
  axis = -29
const angle = Math.atan2(0.515, 0.857),
  c = Math.cos(angle),
  s = Math.sin(angle)
export const point = (u: number, v: number): [number, number] => [-810 + c * u + s * v, 549.25 - s * u + c * v]
export const local = (x: number, z: number): [number, number] => [
  c * (x + 810) - s * (z - 549.25),
  s * (x + 810) + c * (z - 549.25),
]
export type Rect = [number, number, number, number]
const nearby = (x: number, z: number) => x > -960 && x < -680 && z > 405 && z < 680
const inside = (u: number, v: number, [a, b, d, e]: Rect, r = 0) => u >= a - r && u <= b + r && v >= d - r && v <= e + r
function cut([a, b, d, e]: Rect): ScienceCut {
  const [x, z] = point(a, d),
    [X, Z] = point(b, e)
  return {
    bounds: [x, point(b, d)[1], X, point(a, e)[1]],
    planes: [
      [c, -s, c * x - s * z],
      [-c, s, -c * X + s * Z],
      [s, c, s * x + c * z],
      [-s, -c, -s * X - c * Z],
    ],
  }
}

const originals: [string, number, number, number][] = [
  ['과학도서관', -809.6, 604.4, 24],
  ['하나스퀘어 유리건물', -813.5, 510.4, 10],
  ['하나스퀘어 유리건물', -912.7, 588.2, 8],
  ['', -908.9, 603, 8],
  ['', -931.5, 565.2, 8],
]
export function replaces(b: Building) {
  const ring = b[5][0]
  return originals.some(([name, x, z, len]) => b[4] === name && ring.length === len && ring[0] === x && ring[1] === z)
}
export const east: Rect = [28, 58, -37.5, -20.5],
  west: Rect = [-73, -55, -36.2, -21.8]
export const atrium: Rect = [-108, -73, -36.2, -21.8]
export const glass: Rect = [17, 28, -34.5, -23.5]
export const corridor: Rect = [-55, 17, -34, -24],
  branch: Rect = [5, 13, -24, 19]
export const lobby: Rect = [-2, 20, 8.8, 22]
export const planters: Rect[] = [
  [-12.49, -9, -9.4, -5.08],
  [-22, -16, -12, -5.8],
  [20, 52, -9, -4],
  [12.2, 19.9, -9, -3.45],
  [-47, -26, -13, -6],
  [-106, -61, -16, -6],
  [27, 43, -52, -45],
  // The west crosswalk continues through the planting strip to the square.
  [-105, -52, -52, -45],
  [-46, -25, -52, -45],
]
export const tables: Rect[] = []
for (const u of [-7, -3, 1]) for (const v of [-6.7, -10.5]) tables.push([u - 1.35, u + 1.35, v - 1, v + 1])
export const towers: Rect[] = [
  [-112.4, -107, -11.3, -5],
  [-112.4, -107, -55.6, -49],
]
export const piers = [-1, 3, 15, 19]
export const poles = [
  [19.9, 3.82, 3.18],
  [-15.45, -15],
  [11, -3],
  [-34, 3],
  [-52, -17],
  [42, -16],
  [-88, -18],
  [-88, -41],
]
export const ramp: Rect = [45, 79, -52, -46]
export const rampFloor = (u: number) => 34.24 - (79 - u) * 0.14
// C02 clearance is measured at the uphill edge of the suspended bar.
export const rampClearance = 2.15
export const clearanceY = rampFloor(76.25) - grade + rampClearance
export type Flight = { rect: Rect; start: number; end: number; steps: number; dir: 1 | -1 | 2 | -2 }
export const flights: Flight[] = [
  { rect: [51, 58, -31.1, -26.9], start: 0, end: -3.1, steps: 18, dir: -1 },
  { rect: [43, 50, -31.1, -26.9], start: -3.1, end: -depth, steps: 18, dir: -1 },
  { rect: [-62, -55, -29.8, -28.2], start: 0, end: -3, steps: 18, dir: -1 },
]
for (const side of [-1, 1] as const) {
  const a = axis + side * 0.8,
    b = axis + side * 5.6
  flights.push(
    { rect: [-63.6, -62, Math.min(a, b), Math.max(a, b)], start: -3, end: -5, steps: 12, dir: side === 1 ? 2 : -2 },
    {
      rect: [-66.6, -63.6, Math.min(b, b + side * 1.6), Math.max(b, b + side * 1.6)],
      start: -5,
      end: -depth,
      steps: 8,
      dir: -1,
    }
  )
}
export const landings: [Rect, number][] = [
  [[50, 51, -31.1, -26.9], -3.1],
  [[-63.6, -62, -29.8, -28.2], -3],
  [[-63.6, -62, -36.2, -34.6], -5],
  [[-63.6, -62, -23.4, -21.8], -5],
]
export const stepHeight = (f: Flight, i: number) => f.start + ((f.end - f.start) * (i + 0.5)) / f.steps
function stairs(u: number, v: number) {
  for (const f of flights)
    if (inside(u, v, f.rect)) {
      const [a, b, d, e] = f.rect
      const t = Math.abs(f.dir) === 1 ? (u - a) / (b - a) : (v - d) / (e - d)
      return stepHeight(f, Math.min(f.steps - 1, Math.floor((f.dir > 0 ? t : 1 - t) * f.steps)))
    }
  return landings.find(([r]) => inside(u, v, r))?.[1]
}
export const rampTrees = [-45, -54.3].flatMap(v => [48, 54, 60, 66, 72, 78].map(u => [u, v] as const))
export const hedgeCenters = [-20, -15, -10, -5, 25, 30, 35, 40, 45, 50]
export const frontageTrees = [23, 31, 39, 47, 55, -8, -15, -22, -29, -35, -42].map((u) => [u, 5.1] as const)
export const flexPosts = [-44, -41, -38, 10, 13, 16]
export const gateSteps = 18
// End the return at the public approach outside A’s continuous parapet.
export const returnHeight = (u: number) => 37.968 - 0.232 * (u - 99.52)
export const gateStep = (i: number) => 35.18 + 0.164 * i
export const westBeds: Rect[] = [
  [-145, -123, -9.6, -5.45],
  [-119, -114, -9.6, -5.45],
]
const solid: Rect[] = [
  ...westBeds,
  [91, 111, -5.96, -5.84],
  [49, 75, -53.42, -52.3],
  ...[-140, -134, -128].map((x): Rect => [x - 0.15, x + 0.15, 2.45, 2.75]),
  ...rampTrees.map(([u, v]): Rect => [u - .14, u + .14, v - .14, v + .14]),
  ...hedgeCenters.map((x): Rect => [x - 1.55, x + 1.55, 6.93, 8.22]),
  ...[20, 26, 32, 38, 44, 50].map((x): Rect => [x - 0.08, x + 0.08, -2.65, -2.39]),
  ...frontageTrees.map(([u, v]): Rect => [u - 0.15, u + 0.15, v - 0.15, v + 0.15]),
  [91, 100, -10.44, -10.36],
  [104, 111, -10.44, -10.36],
  [96.42, 96.52, -20.95, -13.2],
  [96.52, 106, -13.22, -13.12],
  [99.52, 109.5, -17.72, -17.59],
  [96.52, 109.5, -21.03, -20.95],
  [-48, 0, -53, -49],
  [8, 16, -53, -49],
  ...planters,
  ...tables,
  ...towers,
  ...piers.map((u): Rect => [u - 0.4, u + 0.4, 7.5, 9]),
  [-49, -2, 8.8, 29.5],
  [20, 66.5, 8.8, 30.6],
  [-49, -28, 29.5, 47.5],
  [42.5, 66.5, 30.6, 48.8],
  [-3.6, 25.4, 29.5, 33.5],
  [-2, 20, 22, 29.5],
  [-2, 6.8, 8.6, 11],
  [11.5, 20, 8.6, 11],
  [-2, 20, 17.7, 19.4],
  [-1, 2, 13, 14.2],
  [16, 19, 13, 14.2],
  [-21, -18.9, -5.7, -5.2],
  [-17, -14.9, -5.7, -5.2],
  [-8, -6, -5.7, -5.2],
  glass,
  atrium,
]
export const rails: Rect[] = [
  [28, 58, -37.6, -37.4],
  [28, 58, -20.6, -20.4],
  [57.9, 58.1, -37.5, -31.1],
  [57.9, 58.1, -26.9, -20.5],
  [27.9, 28.1, -37.5, -34.5],
  [27.9, 28.1, -23.5, -20.5],
  [-73, -55, -36.3, -36.1],
  [-73, -55, -21.9, -21.7],
  [-55.1, -54.9, -36.2, -29.8],
  [-55.1, -54.9, -28.2, -21.8],
]
export const stairEdges: Rect[] = [
  [43, 58, -31.17, -31.07],
  [43, 58, -26.93, -26.83],
  [-62, -55, -29.9, -29.8],
  [-62, -55, -28.2, -28.1],
  [-63.7, -63.6, -34.6, -23.4],
  [-62, -61.9, -36.2, -29.8],
  [-62, -61.9, -28.2, -21.8],
  [-66.6, -63.6, -34.6, -34.5],
  [-66.6, -63.6, -23.5, -23.4],
]
export const bypass: Rect[] = [
  [-71, -48, -40, -36.2],
  [-52, -48, -36.2, -34],
  [-71, -67, -36.2, -35],
]
export const parking: Rect = [-114, -108, -32, -26]
export const parkingRise = 0.15
export const southPassage: Rect[] = [
  [-71, -48, -21.8, -18],
  [-52, -48, -24, -21.8],
]
export const below: Rect[] = [parking, ...southPassage, ...bypass, east, west, atrium, glass, corridor, branch]
export const plaza: Rect = [-108, 70, -44, -4]
// Keep the paired auditorium doors between load-bearing piers.
export const atriumPosts = (v: number) =>
  Array.from({ length: 9 }, (_, i) => -107 + i * 4).filter((x) => v < axis || x !== -99)
export const loungeSeats: Rect[] = [-91, -87, -83, -79].flatMap(u =>
  [-34.48, -24.38].map((v): Rect => [u - 1.24, u + 1.24, v, v + .86])
)
const restricted: Rect[] = [
  ...loungeSeats,
  ...[18, 21, 24, 27].flatMap((x) => [-33.1, -24.9].map((v): Rect => [x - 0.12, x + 0.12, v - 0.12, v + 0.12])),
  ...[-35.1, -22.9].flatMap((v) => atriumPosts(v).map((x): Rect => [x - 0.18, x + 0.18, v - 0.18, v + 0.18])),
  [27.9, 28.1, -37.5, -30.7],
  [27.9, 28.1, -27.3, -20.5],
  [-55.1, -54.9, -36.2, -21.8],
  [5, 13, 10, 10.4],
  [-114, -113.88, -32, -26],
  [-114, -113, -31.2, -30.5],
  [-114, -113, -27.4, -26.71],
  [-109.22, -109, -32, -30.2],
  [-109.22, -109, -27.8, -26],
  [-102, -97, -22.36, -22],
  [-104, -96, -31.4, -26.6],
  [30, 41, -36.8, -33],
  [30, 41, -25, -21.2],
]
const nearWall = (u: number, v: number, r: number, list: Rect[]) => list.some((rect) => inside(u, v, rect, r))
export const layout: ScienceLayout = {
  excludeTree(x, z) {
    return nearby(x, z) && inside(...local(x, z), lobby)
  },
  openings: [east, west, atrium, glass, ramp].map(cut),
  pavingCuts: [plaza, [-122, -54, -5, 1.7] as Rect, [-48, 16, -54, -45] as Rect, [-54, 61, -4, 10] as Rect, ramp].map(
    cut
  ),
  grade(x, z, base) {
    if (!nearby(x, z)) return
    const [u, v] = local(x, z)
    const edge = Math.max(-110 - u, u - 71, -45 - v, v + 3)
    const lib = Math.max(-53 - u, u - 61, -6 - v, v - 23)
    const fade = Math.max(0, Math.min(edge, lib) / 9)
    if (fade < 1) return grade - 0.12 + (base(x, z) - grade + 0.12) * fade
  },
  surface(x, z, prev, mode, terrain) {
    if (!nearby(x, z)) return
    const [u, v] = local(x, z)
    if (inside(u, v, [99.52, 110.52, -20.95, -17.6])) return returnHeight(u)
    if (inside(u, v, [96.52, 99.52, -20.95, -13.2])) return gateStep(gateSteps - 1)
    if (inside(u, v, [99.52, 106, -17.6, -13.2])) return gateStep(Math.min(gateSteps - 1, Math.floor((106 - u) / 0.36)))
    if (inside(u, v, ramp)) return rampFloor(u)
    if (inside(u, v, east) || inside(u, v, west)) return grade + (stairs(u, v) ?? -depth)
    if (prev < grade - 4 && inside(u, v, parking)) return grade - depth - parkingRise * (u < -108.36 ? 2 : 1)
    if (prev < grade - 4 && below.some((rect) => inside(u, v, rect))) return grade - depth
    if (inside(u, v, [-46.15, 0.15, -38.2, -17.8])) {
      return grade + (u < -45.85 || u > -0.15 || v < -37.8 || v > -18.2 ? 0.27 : 0.014)
    }
    // The rising terrain covers the flat paving before it ends by the bridge.
    // Stay on the exposed surface instead of stepping up a metre at the slab edge.
    if (inside(u, v, plaza)) return u > east[1] ? Math.max(grade, terrain(x, z)) : grade
    if (inside(u, v, [-60, 61, -4, 4]) || inside(u, v, [-54, 61, -4, 23])) return grade
  },
  blocks(x, z, y, r, h) {
    if (!nearby(x, z)) return false
    const [u, v] = local(x, z)
    if (inside(u, v, ramp, r)) {
      const portal = u > 76 - r && u < 76.25 + r && y + h > grade + clearanceY
      return portal || u < 46 + r || v < -52 + r || v > -46 - r
    }
    if (nearWall(u, v, r, stairEdges) || (y > grade - 1 && nearWall(u, v, r, rails))) return true
    if (
      r > 0.5 &&
      (inside(u, v, [96.52, 110.52, -20.95, -13.2], r) || inside(u, v, plaza, r) || inside(u, v, lobby, r))
    )
      return true
    if (y < grade - 0.21 && (inside(u, v, east) || inside(u, v, west) || nearWall(u, v, 0, below))) {
      if (y < grade - 5 && nearWall(u, v, r, restricted)) return true
      return [
        [r, 0],
        [-r, 0],
        [0, r],
        [0, -r],
      ].some(([i, j]) => !nearWall(u + i, v + j, 0, below))
    }
    return (
      nearWall(u, v, r, solid) ||
      flexPosts.some((x) => Math.hypot(x - u, 2.32 - v) < r + 0.056) ||
      poles.some(([a, b]) => Math.hypot(a - u, b - v) < r + 0.09)
    )
  },
}
