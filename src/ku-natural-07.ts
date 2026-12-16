import { iron, metal, white, wood, type Model } from './ku-sci-c-geometry'
import { depth } from './ku-sci-c-layout'
import { sign } from './ku-sci-c-signs'

// Estimated bay boundaries. The bakery map places the convenience store next door.
const north = ['UNISTORE', '이마트24', '고대빵', '하나은행', '샌드프레소', '맘스터치']
const trim = [0x283537, 0x413e40, 0x722d32, 0x007b72, 0x56372a, 0x233553]
export function gallery(m: Model) {
  for (const side of [1, -1]) {
    const line = side === 1 ? -34 : -24
    const z = (d: number) => line - side * d
    for (const [i, name] of north.entries()) {
      const u = -47 + i * 8
      const block = (x: number, w: number, d: number, l: number, h: number, H: number, color: number, kind = 20) => {
        const a = z(d),
          b = z(d + l)
        m.box([u + x, u + x + w, Math.min(a, b), Math.max(a, b)], h - depth, H - depth, color, kind)
      }
      const accent = side === 1 ? trim[i] : [wood, iron, 0x916035][i % 3]
      const span = i === 5 ? 10 : 8
      block(-1, span, 0, 3.6, -0.12, 0, 0xc8bdab)
      block(-1, span, 0, 3.6, 4.55, 4.7, white)
      block(-1, span, 3.5, 0.1, 0, 4.55, i % 2 ? 0xc9c4ba : 0xdeceba)
      block(-1, 1, 0, 3.5, 0, 4.55, 0xb9b3a6, 21)
      if (i === 5) block(7, 2, 0, 3.5, 0, 4.55, 0xb9b3a6, 21)
      block(0, 7, -0.1, 0.28, 3.14, 4.55, white)
      block(0, 7, -0.17, 0.16, 3.17, 3.96, accent)
      if (side === 1) sign(m, name, u + 3.5, z(-0.19), 3.32 - depth, Math.min(4, name.length * 0.49), -1)
      // Clear viewing area with reflective transoms and steel door stiles.
      block(0, 7, -0.05, 0.04, 2.49, 3.14, 0x76939a, 13)
      // Continuous pale safety mark on the fixed panes, interrupted at the door.
      const door = i % 2 ? 1.4 : 4.2
      for (let j = 0; j <= 5; j++) block(j * 1.4, 0.044, -0.09, 0.12, 0, 3.14, metal)
      for (const y of [0.04, 2.44]) block(0, 7, -0.09, 0.12, y, y + 0.055, metal)
      for (let j = 0; j < 5; j++) {
        const start = j * 1.4
        if (Math.abs(start - door) > 0.01) {
          block(start + 0.05, 1.34, -0.055, 0.012, 1.06, 1.09, 0xbacbca)
          block(start + 0.05, 1.34, -0.055, 0.012, 0.1, 0.19, 0x92a2a5, 13)
        }
      }
      for (const dx of [0.61, 0.82]) block(door + dx, 0.033, -0.155, 0.05, 0.76, 1.6, white)
      block(door + 0.7, 0.02, -0.06, 0.05, 0, 2.44, metal)
      block(door, 1.4, -0.102, 0.015, 1.04, 1.1, accent)
      for (const x of [0.55, 4.1]) block(x, 2.25, 0.7, 0.32, 3.64, 3.72, 0xffefc9, 14)
      block(0, 7, 0.18, 3.32, 3.73, 3.81, 0xeee4ce)
      const x = i % 2 ? 3.32 : 0.35
      if (side === 1 && i === 3) {
        for (const a of [3.36, 4.68]) {
          block(a, 1.15, 0.6, 0.86, 0, 2.22, 0xe1e5e4)
          block(a + 0.08, 1, -0.01, 0.62, 1.04, 1.83, iron)
          block(a + 0.21, 0.74, -0.035, 0.04, 1.21, 1.72, 0x569da6)
          block(a, 1.15, 0.29, 0.36, 0.9, 1.04, accent)
          block(a, 1.15, 0.54, 0.1, 1.91, 2.18, accent)
        }
        block(0.35, 2.5, 2.72, 0.6, 0, 1.04, accent)
      } else if (side === 1 && i < 3) {
        const bread = i === 2
        for (let j = 0; j < (bread ? 3 : 5); j++) {
          const y = 0.25 + j * 0.39
          block(x, 3, 0.5, 0.75, y, y + 0.06, bread ? wood : iron)
          for (let k = 0; k < 9; k++) {
            const c = bread ? [0xd39950, 0xa8562b, 0xe4ba79] : [0x803331, 0x417273, white, 0xc78e42, 0x536186]
            block(
              x + 0.06 + k * 0.32,
              bread ? 0.25 : 0.21,
              0.55,
              0.35,
              y + 0.06,
              y + (bread ? 0.21 : 0.31 + 0.036 * (k % 3)),
              c[(j + k * 3 + (k % 2)) % c.length],
            )
          }
        }
        for (const sx of [x + 0.12, x + 2.8]) block(sx, 0.065, 0.62, 0.52, 0, bread ? 1.1 : 1.88, iron)
        block(0.22, 6.55, 3, 0.48, 0, 2.28, bread ? wood : metal)
        for (const sx of [0.34, 1.92, 3.5, 5.08]) {
          block(sx, 1.48, 2.92, 0.07, 0.36, 2.1, bread ? 0x543222 : 0x3a5057)
          for (const y of [0.84, 1.4, 1.96]) block(sx, 1.48, 2.86, 0.08, y, y + 0.04, white)
        }
        if (i === 1) block(0, 7, -0.182, 0.02, 3.17, 3.26, 0xe7ab2b)
      } else if (side === 1 || i % 3 === 0) {
        block(x, 3.25, 1.13, 0.81, 0, 1.03, accent)
        block(x - 0.05, 3.35, 1.03, 0.93, 1.03, 1.12, 0xd9bb93)
        // A raised till, menu panels, and a small table beside the service queue.
        block(x + 0.38, 0.53, 1.28, 0.24, 1.12, 1.43, iron)
        block(x + 0.43, 0.43, 1.26, 0.04, 1.22, 1.39, 0x789598)
        block(x + 1.46, 1.54, 1.2, 0.57, 1.12, 1.54, i === 5 ? white : metal)
        for (const sx of [x + 1.6, x + 2.05, x + 2.5])
          block(sx, 0.25, 1.16, 0.04, 1.18, 1.4, iron)
        const seat = i % 2 ? 1.62 : 5.36
        block(seat, 0.08, 2.16, 0.1, 0, 0.72, iron)
        block(seat - 0.44, 0.96, 1.84, 0.76, 0.72, 0.8, wood)
        for (const dx of [-0.83, 0.59]) {
          block(seat + dx, 0.4, 1.94, 0.52, 0, 0.43, accent)
          block(seat + dx, 0.4, 2.41, 0.05, 0.43, 0.86, wood)
        }
        for (const a of [x + 0.28, x + 1.23, x + 2.18]) {
          block(a, 0.86, 3.34, 0.14, 1.6, 2.36, i === 5 ? 0xe5b159 : iron)
          block(a + 0.39, 0.03, 1.44, 0.03, 2.54, 3.73, iron)
          block(a + 0.23, 0.35, 1.3, 0.31, 2.38, 2.55, 0xffd28b, 14)
        }
      } else {
        for (const a of [0.4, 2.55, 4.7]) {
          block(a, 1.73, 1.32, 0.82, 0.7, 0.79, wood)
          for (const leg of [a + 0.1, a + 1.52]) block(leg, 0.08, 1.4, 0.62, 0, 0.7, iron)
          block(a + 0.53, 0.7, 2.38, 0.62, 0, 0.46, accent)
          block(a + 0.53, 0.7, 2.95, 0.08, 0.46, 0.88, accent)
          if (i % 3 === 1) {
            block(a + 0.72, 0.07, 1.7, 0.1, 0.79, 1.2, iron)
            block(a + 0.32, 0.85, 1.65, 0.09, 0.95, 1.48, iron)
          }
        }
      }
    }
  }
}
