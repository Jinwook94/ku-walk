import { iron, metal, pane, stone, white, wood, type Model } from './ku-sci-c-geometry'
import { piers, type Rect } from './ku-sci-c-layout'

export function library({ face, box, bar, floor }: Model) {
  const limestone = 0x99958e, reveal = 0x655f55
  // U-shaped back and central stack, with an open ground-floor reception bay.
  const wing = (r: Rect, h = -4) => box(r, h, 25.6, limestone, 21, 1)
  wing([-49, -24, 8.8, 29.5])
  wing([39, 66.5, 8.8, 29.5])
  wing([-49, -28, 29.5, 47.5])
  wing([42.5, 66.5, 29.5, 48.8])
  wing([-3.6, 25.4, 29.5, 33.5])
  wing([-24, 39, 22, 29.5])
  wing([-24, -2, 11, 22])
  wing([20, 39, 11, 22])
  wing([-2, 20, 11, 22], 6.8)

  box([-22, 34, 14, 28], 25.6, 30.1, 0xb6b3a9, 21, 8)
  box([-22.1, 34.1, 13.9, 28.1], 30.1, 30.28, metal)
  for (let i = 0; i <= 28; i++) bar([-22 + i * 2, 14, 30.25], [-22 + i * 2, 14, 31], 0.022)
  bar([-22, 14, 31], [34, 14, 31], 0.03)
  for (const u of [-36, 47, 53]) {
    box([u, u + 3, 17, 22], 25.6, 28, metal)
    for (let i = 0; i < 6; i++) box([u, u + 3, 16.94, 17], 26 + i * 0.28, 26.1 + i * 0.28, iron)
  }
  // Paired punched openings wrap the end walls, stepping around the returns.
  function windows(a: number, b: number, v: number, n: number, normal: number, side = false) {
    const rect = (x: number, X: number, t: number, T: number): Rect => {
      const p = v + t * normal,
        q = v + T * normal
      return side ? [Math.min(p, q), Math.max(p, q), x, X] : [x, X, Math.min(p, q), Math.max(p, q)]
    }
    // Backing masonry already closes each bay. Keep a projecting sill and
    // only the visible frame and pane, without six-sided boxes behind glass.
    function front(left: number, right: number, t: number, y: number, Y: number, color: number, kind = 21) {
      const [a, b, c, d] = rect(left, right, t, t)
      const reverse = side ? normal < 0 : normal > 0
      const x = reverse ? b : a,
        z = reverse ? d : c,
        X = reverse ? a : b,
        Z = reverse ? c : d
      face([X, Z, y], [x, z, y], [x, z, Y], [X, Z, Y], color, kind)
    }
    for (let i = 0; i < n; i++) {
      const u = a + ((i + 0.5) * (b - a)) / n
      for (let j = 0; j < 5; j++) {
        if (side && j === 3 && i > 0 && i < n - 1) continue
        const y = 1.25 + j * 4.63
        front(u - 0.93, u + 0.93, 0.07, y, y + 2.25, iron)
        front(u - 0.81, u + 0.81, 0.11, y + 0.12, y + 2.13, j % 2 ? 0x485767 : 0x324053, 13)
        front(u - 0.93, u + 0.93, 0.22, y - 0.08, y, metal)
        floor(rect(u - 0.93, u + 0.93, 0, 0.22), y, metal)
      }
    }
  }
  for (const x of [-49, 39]) for (const i of [0, 1]) windows(x + 4 + i * 7.4, x + 10.6 + i * 7.4, 8.8, 2, -1)
  windows(10, 46, -49, 8, -1, true)
  windows(10, 48, 66.5, 8, 1, true)
  windows(-48, -29, 47.5, 5, 1)
  windows(43, 66, 48.8, 6, 1)
  windows(-28, -4, 29.5, 6, 1)
  windows(-3, 25, 33.5, 7, 1)
  windows(26, 42, 29.5, 4, 1)
  windows(30, 47, -28, 4, 1, true)
  windows(31, 48, 42.5, 4, -1, true)
  for (const [y, Y, v] of [
    [14.2, 16, 8.6],
    [22.2, 25.6, 7.7],
    [18.7, 19, 9.1],
  ]) {
    box([-24.1, 39.1, v, 11], y, Y, limestone, 21, 1)
  }
  // Dark spandrels and deep returns behind the upper stone lintels.
  for(const [v,y] of [[8.6,14.2],[7.7,22.2]]){
    box([-24,39,v,10.49],y-.12,y,reveal)
    box([-24,39,v-.07,v+.02],y,y+.12,metal)
  }
  // Continuous curtain wall behind the stone fins.
  for (const [a, b, h, H] of [
    [-24, 39, 16.1, 19.04],
    [-24, 39, 19.1, 22.04],
    [-24, 39, 6.8, 14.2],
    [-24, 0.5, -0.5, 6.8],
    [18, 39, -0.5, 6.8],
  ]) {
    box([a, b, 10.62, 10.72], h, H, 0x1e2427)
    face([b, 10.44, h], [a, 10.44, h], [a, 10.44, H], [b, 10.44, H], 0x273338, 13)
  }
  for (let i = 0; i <= 18; i++) {
    const x = -24 + (i * 63) / 18
    if (i < 18) {
      for (const y of [8.1, 10.6, 12.9, 17.8, 20.8]) box([x, x + 3.5, 10.27, 10.44], y, y + 0.09, iron)
    }
    box([x - 0.32, x + 0.32, 8.95, 10.82], 16, 22.2, stone, 21, 1)
    box([x - 0.38, x + 0.38, 8.96, 10.82], i >= 7 && i <= 12 ? 6.7 : -0.35, 14.2, stone, 21, 1)
    if (i < 18) {
      if (i < 7 || i >= 12) {
        box([x+1.7,x+1.78,10.26,10.45],0,6.8,iron)
        for (const y of [1.05,3.25,5.45]) box([x+.38,x+3.12,10.28,10.45],y,y+.074,iron)
      }
      for (const y of [6.8,16]) {
        box([x + 1.6, x + 1.68, 10.3, 10.44], y, y===16?22.2:14.2, iron)
        box([x+.38,x+.47,9.01,10.43],y,y===16?22.2:14.2,reveal)
      }
      for (const y of [6.8, 14.18, 16, 22.14]) box([x, x + 3.5, 9.42, 10.46], y, y + 0.08, iron)
    }
  }
  // Curved aluminium canopy. Both skins follow the same quarter-section.
  const profile = [
    [10.8, 5.12],
    [8.5, 5.12],
    [7.7, 5.18],
    [7.15, 5.29],
    [6.6, 5.46],
    [6.1, 5.72],
    [5.57, 6.12],
  ]
  for (let j = 0; j < profile.length - 1; j++) {
    const [v, y] = profile[j],
      [w, Y] = profile[j + 1]
    for (let i = 0; i < 6; i++) {
      const a = -5.3 + i * 3.86,
        b = a + 3.86
      face([a, v, y + 0.24], [b, v, y + 0.24], [b, w, Y + 0.24], [a, w, Y + 0.24], metal)
      face([a, w, Y], [b, w, Y], [b, v, y], [a, v, y], i % 2 ? 0x858e99 : 0x9ba4ae)
      bar([a, v, y], [a, w, Y], 0.055, iron)
    }
    face([17.86, v, y], [17.86, v, y + 0.24], [17.86, w, Y + 0.24], [17.86, w, Y], metal)
    face([-5.3, v, y], [-5.3, w, Y], [-5.3, w, Y + 0.24], [-5.3, v, y + 0.24], metal)
  }
  box([-5.3, 17.86, 5.51, 5.61], 6.12, 6.37, white)
  for (const x of [-3.4, 0.48, 4.34, 8.2, 12.06, 15.92]) {
    box([x - 0.18, x + 0.18, 7.68, 8.06], 5.055, 5.15, iron)
    floor([x - 0.13, x + 0.13, 7.72, 8.02], 5.045, white, 14)
  }
  for (const u of piers) box([u - 0.4, u + 0.4, 7.5, 9], 0, 5.5, stone, 21, 1)
  for (const u of [-1.44, 6.28, 14]) bar([u, 5.57, 6.36], [u, 9, 10], 0.038)
  for (const [a, b] of [
    [-2, 6.8],
    [11.5, 20],
  ]) {
    box([a, b, 8.75, 8.87], 0, 5.5, 0x758891, 13)
    for (let x = a; x < b; x += 1.7) box([x, x + 0.07, 8.64, 8.94], 0, 5.5, metal)
    for (const y of [2.36,4.53]) box([a,b,8.64,8.87],y,y+.075,metal)
    box([a, b, 8.65, 8.75], 0.1, 1.05, 0xafbcc2)
  }
  for (const x of [6.8, 11.5]) {
    box([x - 0.08, x + 0.08, 8.78, 8.94], 2.65, 5.5, metal)
    box([x - 0.055, x + 0.055, 9.4, 11], 0, 2.66, metal)
    box([x - 0.03, x + 0.03, 9.46, 10.8], 0.24, 2.45, pane, 13)
  }
  for (const x of [6.8, 11.5]) box([x - 0.1, x + 0.1, 8.82, 9.4], 0, 2.66, white)
  box([6.7, 11.6, 8.82, 9.4], 2.36, 2.66, white)
  box([6.7, 11.6, 8.85, 8.97], 2.66, 5.5, pane, 13)
  floor([-2, 20, 8.8, 22], 0.012, 0xcdc7bb, 49.25)
  box([-2, 20, 9, 22], 5.5, 6.8, white)
  for (const x of [-2, 19.9]) {
    box([x, x + 0.1, 8.8, 11], 0, 5.55, stone)
    for (let i = 0; i < 4; i++) {
      const v = 11.2 + i * 1.85
      box([x - 0.03, x + 0.13, v, v + 1.6], 1, 2.72, wood)
      box([x - 0.055, x + 0.155, v + 0.1, v + 1.5], 1.1, 2.62, white)
      box([x - 0.065, x + 0.165, v + 0.1, v + 1.5], 2.26, 2.62, 0x812439)
      for (let j = 0; j < 4; j++) box([x - 0.065, x + 0.165, v + 0.21, v + 1.34], 1.3 + 0.2 * j, 1.34 + 0.2 * j, metal)
    }
  }
  for (let x = 0; x < 20; x += 3) for (const v of [11, 15, 18]) floor([x, x + 1.5, v, v + 0.22], 5.48, white, 14)
  box([-2, 20, 19, 22], 0, 5.5, wood)
  for (const [a, b] of [
    [-1.8, 3.8],
    [14.2, 19.8],
  ]) {
    box([a, b, 18.83, 19], 0.1, 4.18, 0x40515a, 13)
    for (let x = a; x <= b; x += 1.4) box([x, x + 0.08, 18.71, 18.83], 0.1, 4.18, iron)
  }
  for (const x of [7, 11]) floor([x, x + 0.3, 9.6, 17.7], 0.02, 0x927650, 58)
  for (let x = 0; x < 20; x += 2) box([x, x + 0.2, 18.96, 19], 0, 5.5, 0xa38360)
  for (let x = 4; x <= 14; x += 1.25) {
    box([x, x + 0.27, 17.7, 19], 0, 1, white)
    box([x, x + 0.27, 17.7, 19], 1, 1.08, iron)
    box([x, x + 0.27, 17.68, 17.71], 0.86, 0.95, 0x418eba)
  }
  for (const x of [-1, 16]) {
    box([x, x + 3, 13, 14.2], 0, 0.95, wood)
    box([x - 0.1, x + 3.1, 12.9, 14.3], 0.95, 1.04, white)
    box([x + 0.8, x + 1.45, 13.4, 13.52], 1.04, 1.52, iron)
  }
}
