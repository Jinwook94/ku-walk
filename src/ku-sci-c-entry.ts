import type { Model } from './ku-sci-c-geometry'
import { iron, metal, stone, white } from './ku-sci-c-geometry'
import { grade, gateStep, gateSteps, returnHeight } from './ku-sci-c-layout'

// Stair on the south flank. The transverse bridge and its deck belong to A.
export function eastEntry({ box, bar, floor, face }: Model) {
  const y = (i: number) => gateStep(i) - grade
  for (let i = 0; i < gateSteps; i++) {
    const a = 106 - (i + 1) * 0.36
    box([a, a + 0.36, -17.6, -13.2], 1.9, y(i), 0x90918e)
    floor([a + 0.305, a + 0.355, -17.6, -13.2], y(i) + 0.004, white)
  }
  const end = 106 - 0.36 * gateSteps,
    h = y(gateSteps - 1)
  box([end - 3, end, -20.95, -13.2], 1.9, h, stone, 21, 1)
  const r = end + 11,
    finish = returnHeight(r) - grade
  face([end, -17.6, h], [r, -17.6, finish], [r, -20.95, finish], [end, -20.95, h], 0x90948e)
  for (const v of [-17.6, -20.95]) face([end, v, 1.9], [r, v, 1.9], [r, v, finish], [end, v, h], stone, 21, 1)
  face([r, -17.6, 1.9], [r, -20.95, 1.9], [r, -20.95, finish], [r, -17.6, finish], stone)
  for (let j = 0; j < 44; j++) {
    const x = end + j * 0.25,
      Y = returnHeight(x) - grade
    if (j % 4 === 0) for (const v of [-20.95, -17.6]) bar([x, v, Y], [x, v, Y + 1.05], 0.04)
  }
  for (const v of [-20.95, -17.6])
    for (const l of [0.6, 1.06]) bar([end, v, h + l], [end + 10, v, h + l - 2.32], 0.044, metal)
  for (const v of [-17.6, -13.2]) {
    for (let i = 0; i < gateSteps; i += 3) {
      const x = 106 - (i + 0.5) * 0.36
      bar([x, v, y(i)], [x, v, y(i) + 1.08], 0.04, iron)
    }
    for (const lift of [0.5, 1.08]) bar([106, v, y(0) + lift], [end, v, h + lift], 0.05, metal)
  }
  for (const u of [end - 3, end]) {
    bar([u, -13.2, h], [u, -13.2, h + 1.1], 0.04)
  }
  bar([end - 3, -13.2, h + 1.1], [end, -13.2, h + 1.1], 0.05)
  bar([end - 3, -13.2, h + 1.1], [end - 3, -20.95, h + 1.1], 0.05)
  for (let i = 0; i < 5; i++) {
    const v = -14 - i * 1.5
    bar([end - 3, v, h], [end - 3, v, h + 1.1], 0.04)
  }
}
