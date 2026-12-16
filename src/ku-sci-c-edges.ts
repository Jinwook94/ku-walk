import { cluster } from './ku-forest'
import { Color } from 'three'
import type { ScienceContext } from './ku-sci-types'
import { grade, hedgeCenters, point, westBeds } from './ku-sci-c-layout'
import { iron, metal, stone, white, type Model } from './ku-sci-c-geometry'
import { shrubs, winterTree } from './ku-sci-c-planting'

export function streetEdges(ctx: ScienceContext, m: Model) {
  const { box, bar, floor } = m
  const ground = (u: number, v: number) => ctx.geo.meshHeight(...point(u, v)) - grade
  for (const [a, b, v, w] of westBeds) {
    for (let x = a; x < b; x += 2) {
      const y = ground(x + 0.5, w)
      box([x, Math.min(b, x + 2), v, w], y - 0.66, y + 0.51, stone, 21, 1)
      floor([x, Math.min(b, x + 2), v + 0.1, w - 0.18], y + 0.52, 0x6b6444)
      for (const d of [v + 0.76, w - 0.82]) shrubs(m, x + 0.5, d, y + 0.51, 1.07 + 0.15 * Math.cos(5 * x + d))
      if ((x - a) % 6 === 0) winterTree(m, x + 0.5, v + 1.32, y + 0.52, 9.4)
    }
  }
  for (const u of [-140, -134, -128]) {
    const y = ground(u, 2.6)
    winterTree(m, u, 2.6, y, 9)
    for (const side of [-1, 1]) {
      const [x, z] = point(u + side, 1.5)
      cluster(ctx.tile(x,z), [x, grade + y + 6 + side*.62, z], 2.4, 2, 2.65, new Color(0x536735), 241-u+side)
    }
  }
  for (const u of hedgeCenters) {
    box([u - 1.55, u + 1.55, 6.93, 8.22], 0, 0.25, stone)
    for (const dx of [-1, 0, 1]) {
      shrubs(m, u + dx, 7.42, 0.25, .72)
      shrubs(m, u + dx + .15, 7.95, 0.25, .98 + .17*Math.cos(u+dx))
    }
  }
  for (const u of [20, 26, 32, 38, 44, 50]) {
    box([u, u + 0.08, -2.65, -2.39], 0.02, 0.24, iron)
    bar([u, -2.48, 0.16], [u, -2.48, 0.81], 0.063, 0xc34930)
    bar([u, -2.48, 0.5], [u, -2.48, 0.62], 0.069, white)
  }
  floor([16, 60, -2.37, -2.22], 0.012, iron)
  for (let x = 17; x < 60; x += 0.45) floor([x, x + 0.043, -2.37, -2.22], 0.015, metal)
  // C01 outer entry. The centre divider ends ahead of A's lower crossing.
  const d = -5.9
  for (let x = 91; x <= 111; x++) {
    const y = ground(x, d)
    bar([x, d, y + 0.04], [x, d, y + 1.13], 0.039, iron)
    if (x < 111) for (const h of [0.33, 0.76, 1.13]) bar([x, d, y + h], [x + 1, d, ground(x + 1, d) + h], 0.038, metal)
  }
  function paint(pts: [number, number][], color = white) {
    const outline = pts.map(([u, v]) => point(u, v))
    ctx.pave(ctx.tile(...outline[0]), outline, 0.202, new Color(color), 48)
  }
  for (const [dir, x, z] of [
    [-1, 110, -8.26],
    [1, 102, -3.42],
  ]) {
    paint([
      [x, z - 0.13],
      [x + dir * 3, z - 0.13],
      [x + dir * 3, z + 0.13],
      [x, z + 0.13],
    ])
    paint([
      [x + dir * 3, z - 0.54],
      [x + dir * 4.35, z],
      [x + dir * 3, z + 0.54],
    ])
  }
  for (let i = 0; i < 8; i++) {
    const z = -10 + i * 0.5
    paint(
      [
        [95, z],
        [96, z],
        [96, z + 0.5],
        [95, z + 0.5],
      ],
      i % 2 ? iron : 0xe1b552
    )
  }
  for (let x = 49; x <= 75; x++) shrubs(m, x, -52.9, ground(x, -52.9), 0.63)
}
