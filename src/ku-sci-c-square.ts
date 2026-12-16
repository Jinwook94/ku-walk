import { gallery } from './ku-natural-07'
import { westPassage } from './ku-sci-c-west'
import { shrubs, winterTree } from './ku-sci-c-planting'
import { atriumPosts, axis, depth, flights, landings, rails, stepHeight, type Rect } from './ku-sci-c-layout'
import { iron, metal, pane, stone, white, wood, type Model } from './ku-sci-c-geometry'
const B = -depth
export function square(m: Model) {
  const { box, bar, face, floor } = m
  for (const d of [-31.1, -26.9]) for (const h of [0.53, 1.03]) bar([50, d, -3.1 + h], [51, d, -3.1 + h])
  for (const h of [0.53, 1.03]) bar([-63.6, -29.8, -3 + h], [-63.6, -28.2, -3 + h])
  for (const v of [-35.4, -22.6]) bar([-62, v, -5], [-62, v, -3.94])
  for (const u of [-98, -88, -78]) for (const v of [-34, -24]) box([u, u + 0.2, v, v + 1], -0.9, -0.82, white, 14)
  // Separate runs share their bearing surfaces and end points with StreetMotion.
  for (const f of flights) {
    const [a, b, v, w] = f.rect,
      along = Math.abs(f.dir) === 1
    const position = (i: number) => (f.dir > 0 ? i / f.steps : 1 - i / f.steps)
    const x = (i: number) => a + (b - a) * position(i),
      z = (i: number) => v + (w - v) * position(i)
    for (let i = 0; i < f.steps; i++) {
      const j = i,
        k = i + 1
      const r: Rect = along
        ? [Math.min(x(j), x(k)), Math.max(x(j), x(k)), v, w]
        : [a, b, Math.min(z(j), z(k)), Math.max(z(j), z(k))]
      const height = stepHeight(f, i),
        next = i + 1 === f.steps ? f.end : stepHeight(f, i + 1)
      const color = i % 2 ? 0xaba9a5 : 0xb4b0a8
      floor(r, height, color)
      if (along) {
        face([x(k), v, next], [x(k), w, next], [x(k), w, height], [x(k), v, height], color)
        for (const d of [v, w]) face([x(j), d, B], [x(k), d, B], [x(k), d, height], [x(j), d, height], color)
      } else {
        face([a, z(k), next], [b, z(k), next], [b, z(k), height], [a, z(k), height], color)
        for (const u of [a, b]) face([u, z(j), B], [u, z(k), B], [u, z(k), height], [u, z(j), height], color)
      }
    }
    for (const side of [0, 1]) {
      const u = side ? b : a,
        d = side ? w : v
      for (const h of [0.53, 1.03])
        bar(
          [along ? x(0) : u, along ? d : z(0), f.start + h],
          [along ? x(f.steps) : u, along ? d : z(f.steps), f.end + h],
          0.042
        )
      for (let i = 0; i <= f.steps; i += 3) {
        const y = f.start + ((f.end - f.start) * i) / f.steps
        bar([along ? x(i) : u, along ? d : z(i), y - 0.13], [along ? x(i) : u, along ? d : z(i), y + 1.04], 0.035)
      }
    }
  }
  for (const [r, y] of landings) box(r, B - 0.02, y, stone)
  for (const [a, b, v, w] of rails) {
    const long = b - a > w - v
    box([a, b, v, w], -0.25, 0.28, stone)
    const n = Math.ceil(Math.max(b - a, w - v) / 1.5)
    for (let j = 0; j <= n; j++) {
      const x = long ? a + ((b - a) * j) / n : (a + b) / 2,
        d = long ? (v + w) / 2 : v + ((w - v) * j) / n
      bar([x, d, 0.28], [x, d, 1.22], 0.036)
    }
    for (const h of [0.45, 0.64, 0.83, 1.02, 1.2])
      bar(
        [long ? a : (a + b) / 2, long ? (v + w) / 2 : v, h],
        [long ? b : (a + b) / 2, long ? (v + w) / 2 : w, h],
        0.036
      )
  }
  // Plenum walls stop below grade wherever the passage runs under the lawn.
  function wall(r: Rect, top = -0.38) {
    box(r, B, top, 0xb9b3a6, 21, 1)
  }
  function ceiling(r: Rect) {
    box(r, -1.65, -0.55, white)
  }
  const floors: Rect[] = [
    [-108, -55, -36.2, -21.8],
    [-55, 17, -34, -24],
    [17, 28, -34.5, -23.5],
    [28, 58, -37.5, -20.5],
    [-71, -48, -40, -36.2],
    [-52, -48, -36.2, -34],
    [5, 13, -24, 19],
  ]
  for (const r of floors) box(r, B - 0.26, B, 0xd4cbbb, 49.25)
  for (const r of [floors[1], floors[4], floors[5], floors[6]]) ceiling(r)
  wall([-55, -52, -24, -23.8])
  wall([2, 5, -24, -23.8])
  wall([13, 17, -24, -23.8])
  wall([-55, -52, -34.2, -34])
  wall([2, 17, -34.2, -34])
  wall([-55.2, -55, -36.2, -21.8])
  // Back of the sunken court, facing the T junction between both bypasses.
  for (let v = -33.8; v < -24.1; v += 1.4) {
    box([-55, -54.95, v, v + 1.37], B + 0.28, B + 3.18, 0xb8aa95)
    box([-54.95, -54.9, v, v + 0.046], B + 0.28, B + 3.18, metal)
  }
  for (const v of [-33.1, -25.1]) box([-54.94, -54.86, v, v + 0.14], B + 1.2, B + 2.64, white, 14)
  for (const v of [-33.9, -24.9]) floor([-54.86, -48, v, v + 0.13], B + 0.01, iron)
  wall([-71, -48, -40.2, -40])
  wall([-71.2, -71, -40, -36.2])
  wall([-48, -47.8, -40, -34])
  wall([-67, -52, -36.4, -36.2])
  wall([-52.2, -52, -36.2, -34])
  wall([-73, -71, -36.4, -36.2])
  wall([-73, -71, -21.8, -21.6])
  wall([-67, -52, -21.8, -21.6])
  for (const u of [5, 13]) wall([u - 0.08, u + 0.08, -24, 19])
  for (let v = -22; v < 10; v += 3.4) {
    for (const x of [6, 11]) floor([x, x + 1, v, v + 0.32], -1.67, white, 14)
    floor([5, 13, v, v + 0.08], B + 0.01, iron)
  }
  for (const x of [5.6, 12.2]) floor([x, x + 0.2, -24, 10], B + 0.012, iron)
  for (let x = 5; x < 13; x += 1.22) {
    box([x, x + 0.25, 10, 11.1], B, B + 1.04, white)
    box([x, x + 0.25, 9.98, 10.04], B + 0.78, B + 0.91, 0x3969c0)
  }
  for (let i = 0; i < 18; i++) box([7, 11, 11 + i * 0.39, 11.39 + i * 0.39], B, B + 0.18 * (i + 1), 0x6e7478)
  for (const u of [7, 11]) bar([u, 11, B + 1], [u, 18, B + 4.25], 0.042, iron)
  box([5, 13, 18.02, 19], B, -1.63, 0x55666d)
  box([5, 13, 10, 10.1], B, B + 1.1, 0x58717a, 13)
  for (const u of [-50, -35, -20, -5, 10]) {
    for (const v of [-32, -27]) floor([u, u + 8, v, v + 0.35], -1.68, white, 14)
  }
  for (const v of [-32, -26]) floor([-54, 28, v, v + 0.23], B + 0.014, iron)
  for (const x of [-45, -30, -15, 0, 13]) {
    for (const d of [-31, -29, -27]) floor([x, x + 0.32, d, d + 0.32], -1.68, white, 14)
  }
  for (const u of [5.12,12.88]) {
    for(let v=-21;v<9;v+=3) {
      box([u-.055,u+.055,v,v+.045],B,B+3.6,metal)
      box([u-.04,u+.04,v+.05,v+2.98],B+.86,B+1.04,0x732439)
    }
  }
  gallery(m)
  // East glazed vestibule and planted court.
  for (const v of [-37.5, -20.5]) {
    wall([28, 58, v - 0.1, v + 0.1], 0.08)
    for (let x = 28; x <= 58; x += 2) box([x, x + 0.08, v - 0.16, v + 0.16], B, 0.09, metal)
  }
  wall([58, 58.2, -37.5, -20.5], 0.06)
  for (const v of [-36.8, -25]) {
    box([30, 41, v, v + 3.8], B, B + 0.55, stone)
    floor([30, 41, v, v + 3.8], B + 0.56, 0x526039)
    for(let j=0;j<2;j++) for(let x=30.7;x<40.8;x+=1.14) shrubs(m,x,v+.71+j*2.27,B+.56,.73)
    for (let x = 31; x <= 40; x += 3) winterTree(m, x, v + 2, B + 0.55, 6.8)
  }
  for (const v of [-34.5, -23.5]) {
    box([17, 28, v - 0.09, v + 0.09], B, 4.9, 0x70969d, 13)
    for (let u = 17; u <= 28; u += 1.5) box([u, u + 0.07, v - 0.15, v + 0.15], B, 5, metal)
    for (let h = -4; h < 5; h += 2.2) box([17, 28, v - 0.13, v + 0.13], h, h + 0.055, metal)
  }
  for (const v of [-33.1, -24.9]) bar([17, v, -0.4], [28, v, -0.4], 0.15, metal)
  for (const u of [18, 21, 24, 27]) {
    bar([u, -34.5, 4.7], [u, -23.5, 4.7], 0.105, metal)
    for (const v of [-33.1, -24.9]) bar([u, v, B], [u, v, 4.9], 0.12, metal)
  }
  for (const [a, b] of [
    [-37.5, -30.7],
    [-27.3, -20.5],
  ]) {
    box([27.94, 28.06, a, b], B, 0, pane, 13)
  }
  box([27.94, 28.06, -34.5, -23.5], B + 3.2, 4.9, 0x799aa4, 13)
  for (let v = -34.5; v <= -23.5; v += 1.375)
    box([27.88, 28.12, v, v + 0.06], v > -30.7 && v < -27.3 ? B + 3.2 : B, 5, metal)
  for (const [a, b] of [
    [-34.5, -34],
    [-24, -23.5],
  ])
    wall([16.96, 17.04, a, b], -1.65)
  box([17, 28, -34.5, -23.5], 4.9, 5.04, 0x7f9da4, 13)
  box([16.96, 17.04, -34.5, -23.5], -1.65, 5, 0x779596, 13)
  for (let u = 17; u <= 28; u += 3) box([u, u + 0.1, -34.5, -23.5], 4.73, 5.13, metal)
  for (const v of [-30.7, -27.3]) box([27.8, 28.2, v - 0.07, v + 0.07], B, B + 3.2, metal)
  box([27.8, 28.2, -30.7, -27.3], B + 3.15, B + 3.32, metal)
  // Sloping roof, retaining walls, forked posts and interior stair landing.
  const roof = (u: number) => 0.18 + (-73 - u) * 0.165
  for (const v of [-36.2, -21.8]) {
    wall([-108, -73, v - 0.13, v + 0.13], 0.1)
    face([-108, v, 0.1], [-73, v, 0.1], [-73, v, roof(-73)], [-108, v, roof(-108)], 0x678c98, 13)
    for (const u of atriumPosts(v)) {
      const d = v < axis ? v + 1.1 : v - 1.1
      bar([u, d, B], [u, d, -2.4], 0.18)
      for (const x of [u - 1.85, u + 1.85]) bar([u, d, -2.4], [x, d, roof(x) - 0.16], 0.105)
    }
  }
  for (let u = -108; u < -73; u += 1.75) {
    const w = u + 1.75
    face([u, -21.8, roof(u)], [w, -21.8, roof(w)], [w, -36.2, roof(w)], [u, -36.2, roof(u)], 0x86a6ac, 13)
    bar([u, -36.2, roof(u)], [u, -21.8, roof(u)], 0.073)
    if ((u + 108) % 7 === 0) box([u, u + 0.24, -36.2, -21.8], roof(u) - 0.38, roof(u), white)
  }
  for (let v = -36.2; v < -21.7; v += 1.8) bar([-108, v, roof(-108)], [-73, v, roof(-73)], 0.064)
  bar([-103, -22.9, -2.4], [-95, -22.9, -2.4], 0.16)
  westPassage(m)
  for (let j = 0; j < 20; j++) {
    const u = -96 - j * 0.4
    box([u - 0.4, u, -31.4, -26.6], B, B + (j + 1) * 0.165, 0x908984)
  }
  for (const d of [-31.4, -26.6]) {
    bar([-96, d, B + 1], [-104, d, B + 4.3], 0.05)
    for (let i = 0; i <= 8; i++) bar([-96 - i, d, B + i * 0.4125], [-96 - i, d, B + i * 0.4125 + 1], 0.035)
  }
  box([-104, -103.8, -31.5, -26.5], B + 3.3, B + 5.55, pane, 13)
  for (const v of [-36.1, -22.1]) {
    for (let u = -103; u < -74; u += 4) {
      box([u, u + 3.9, v, v + 0.15], B, B + 3.05, wood)
      box([u + 0.12, u + 3.77, v - 0.025, v + 0.18], B + 0.16, B + 2.99, 0x645648, 13)
      box([u, u + 4, v - 0.18, v + 0.28], B + 3.05, B + 3.49, white)
    }
  }
  for (const v of [-33.2, -25.2]) floor([-103, -73, v, v + 0.32], B + 0.01, iron)
  for (let u = -103; u < -74; u += 6) for (const v of [-35, -24]) floor([u, u + 3, v, v + 0.25], B + 0.015, iron)
}
