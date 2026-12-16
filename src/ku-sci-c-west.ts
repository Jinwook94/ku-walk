import { depth, loungeSeats, parking, parkingRise, southPassage } from './ku-sci-c-layout'
import { iron, metal, pane, stone, white, type Model } from './ku-sci-c-geometry'
import { sign } from './ku-sci-c-signs'

// West-side branch from the 2025 B112 direction plan. The B2 naming
// belongs to the car park, not to another full storey under the gallery.
export function westPassage(m: Model) {
  const { box, bar, floor } = m
  const B = -depth
  for (const r of southPassage) {
    box(r, B - 0.26, B, 0xd4cbbb, 49.25)
    box(r, -1.65, -0.55, white)
  }
  box([-71, -48, -18, -17.8], B, -0.42, stone)
  box([-71.2, -71, -21.8, -18], B, -0.42, stone)
  box([-48, -47.8, -24, -18], B, -0.42, stone)
  box([-52.2, -52, -24, -21.8], B, -0.42, stone)
  for (const v of [-38.1, -19.9]) {
    for (let x = -70; x < -49; x += 4) {
      floor([x, x + 2, v - 0.16, v + 0.16], -1.68, white, 14)
      for (const i of [-1, 1]) floor([x, x + 4, v + i * 1.3, v + i * 1.3 + 0.11], B + 0.01, iron)
    }
  }
  // Photo KU 2154, frame 22. Leave both aisles open at the stair.
  for (const [a, b, v, w] of loungeSeats) {
    const back = v < -29 ? v : w - .14
    box([a, b, v, w], B, B + .27, iron)
    box([a, b, back, back + .14], B + .27, B + .92, 0x704637)
    for (let i = 0; i < 3; i++) {
      const x = a + .83 * i
      box([x, x + .79, v, w], B + .27, B + .46, i === 1 ? 0x925f41 : 0xb27955)
    }
  }
  // Closed hall doors beyond the publicly visible foyer.
  box([-102, -97, -22.27, -22.01], B, B + 3.15, iron)
  for (const x of [-101.85, -99.5]) {
    box([x, x + 2.2, -22.31, -22.28], B + 0.07, B + 2.97, 0x815740)
    bar([x + 1, -22.36, B + 1], [x + 1, -22.36, B + 1.53], 0.03)
  }
  box([-102, -97, -22.29, -22], B + 3.15, B + 3.84, 0x742039)
  sign(m, 'B112', -99.5, -22.31, B + 3.28, 2.05)
  // The stair landing bridges the central entrance. Both side aisles
  // continue under it so the stair mass does not close off the doorway.
  box([-108, -104, -36.2, -21.8], B + 2.94, -0.45, stone)
  box([-108.3, -108, -36.2, -21.8], B + 2.94, 5.955, stone)
  for (const [v, w] of [
    [-36.2, -32],
    [-26, -21.8],
  ])
    box([-108.3, -108, v, w], B, B + 2.94, stone)
  const [a, b, v, w] = parking
  const y = B - 2 * parkingRise
  box([a, b - 0.36, v, w], y - 0.25, y, 0x969997)
  box([b - 0.36, b, v, w], y - 0.25, y + parkingRise, stone)
  floor([b - 0.39, b - 0.35, v, w], y + parkingRise + 0.003, 0xeab449)
  box([a, b, v, w], B + 2.94, B + 3.5, 0x908f86)
  for (const edge of [v, w]) {
    box([a, b, edge - 0.09, edge + 0.09], y, B + 2.94, 0xe4ddd1)
    bar([a, edge, B + 2.68], [b, edge, B + 2.68], 0.075, iron)
  }
  // Door leaves retracted to the sides. End precisely at the handoff.
  for (const d of [-32, -27.8]) {
    box([-109.15, -109.08, d, d + 1.8], y, B + 2.39, pane, 13)
    for (const z of [d, d + 1.8]) box([-109.2, -109, z - 0.035, z + 0.035], y, B + 2.39, metal)
    for (const h of [B + 0.74, B + 1.15]) box([-109.21, -109, d, d + 1.8], h, h + 0.085, white)
  }
  box([-109.22, -109, v, w], B + 2.39, B + 2.94, 0x742039)
  sign(m, 'HANA SQUARE', -109.24, -29, B + 2.49, 4.23, 2)
  for (const x of [-113, -110.5, -106.3]) floor([x, x + 0.24, -30, -28], B + 2.91, white, 14)
  box([a, a + 0.08, v, w], y, B + 2.94, 0x42454a)
  for (const d of [-31.2, -27.4]) {
    box([a, a + 0.92, d, d + 0.69], y, B + 2.94, 0xc5c2bb)
    box([a, a + 0.94, d, d + 0.7], y, B + 0.79, 0x585d63)
    sign(m, 'B2', a + 0.94, d + 0.35, B + 1.32, 0.59, -2, iron)
  }
}
