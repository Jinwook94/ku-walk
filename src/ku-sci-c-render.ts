import { streetEdges } from './ku-sci-c-edges'
import { signs } from './ku-sci-c-signs'
import { eastEntry } from './ku-sci-c-entry'
import { Color } from 'three'
import { cluster } from './ku-forest'
import { shrubs, winterTree } from './ku-sci-c-planting'
import type { ScienceContext } from './ku-sci-types'
import { geometry, iron, metal, pane, stone, white, wood } from './ku-sci-c-geometry'
import {
  clearanceY,
  frontageTrees,
  flexPosts,
  grade,
  planters,
  point,
  poles,
  rampFloor,
  rampTrees,
  tables,
  towers,
  type Rect,
} from './ku-sci-c-layout'
import { library } from './ku-sci-c-library'
import { square } from './ku-sci-c-square'
export function draw(ctx: ScienceContext) {
  const m = geometry(ctx),
    { floor, face, box, bar } = m
  streetEdges(ctx, m)
  signs(m)
  eastEntry(m)
  const facade = geometry({ ...ctx, tile: ctx.buildingTile ?? ctx.tile })
  library(facade)
  facade.finish()
  square(m)
  function pave(r: Rect, col = 0xaaa8a1, kind = 49.25) {
    floor(r, 0, col, kind)
    for (const d of [r[2], r[3]]) face([r[0], d, -0.29], [r[1], d, -0.29], [r[1], d, 0], [r[0], d, 0], col)
    for (const x of [r[0], r[1]]) face([x, r[2], -0.29], [x, r[3], -0.29], [x, r[3], 0], [x, r[2], 0], col)
  }
  pave([-108, 70, -44, -40])
  pave([-108, -55, -40, -36.2])
  pave([-108, -55, -21.8, -4])
  pave([-55, 17, -40, -4])
  pave([17, 28, -40, -34.5])
  pave([17, 28, -23.5, -4])
  pave([28, 58, -40, -37.5])
  pave([28, 58, -20.5, -4])
  pave([58, 70, -40, -4])
  pave([-54, 61, -4, -2.65])
  pave([-54, 61, -2.65, 2.6], 0x757579, 47)
  pave([-54, 61, 2.6, 11], 0x94766b, 49)
  for (const v of [-2.65, 2.6]) box([-54, 61, v - 0.08, v + 0.08], 0, 0.08, stone)
  for (const u of [8.5, -40])
    for (let i = 0; i < 6; i++) floor([u, u + 2.8, -2.15 + i * 0.75, -1.75 + i * 0.75], 0.015, white, 48)
  for (const x of [-45, -39, -33, -27, -21, -15, -9, -3, 19, 25, 31, 37, 43, 49, 55]) {
    for (const v of [3.37, 5.75]) floor([x, x + 0.37, v, v + 0.37], 0.014, 0xc8b697)
  }
  // Flush tactile approach on the entrance apron.
  for (const u of [7.15, 11.15]) floor([u,u+.3,2.72,9.6],.024,0xbc964b,58)
  for (const v of [2.74,8.29]) floor([6.86,11.73,v,v+.32],.031,0xd6ac51,58)
  for (const u of [-38, -15, 28, 49]) {
    floor([u,u+.58,1.53,2.1],.017,iron)
    for(let j=0;j<6;j++) floor([u+.04,u+.54,1.56+j*.09,1.59+j*.09],.022,metal)
  }
  for (const u of flexPosts) {
    bar([u, 2.32, 0], [u, 2.32, 0.76], 0.056, 0xc3462d)
    bar([u, 2.32, 0.5], [u, 2.32, 0.61], 0.058, white)
  }
  floor([-46, 0, -38, -18], 0.014, 0x857459, 4)
  for(let i=0;i<29;i++){
    const [x,z]=point(-45+i*1.55,-18.63-.16*Math.sin(i))
    cluster(ctx.tile(x,z),[x,grade+.29,z],.85,.29,.52,new Color(i%3?'#766747':'#696341'),90+i)
  }
  for (const v of [-38, -18]) box([-46, 0, v - 0.2, v + 0.2], 0, 0.27, stone)
  for (const x of [-46, 0]) box([x - 0.15, x + 0.15, -38, -18], 0, 0.27, stone)
  for (const v of [-15, -12, -4.7]) floor([-54, 17, v, v + 0.52], 0.013, 0x696970)
  for (const [a, b, v, w] of planters) {
    const y = ctx.geo.meshHeight(...point((a + b) / 2, (v + w) / 2)) - grade + 0.12
    box([a, b, v, w], y - 1.4, y + 0.55, 0x989795, 21, 1)
    box([a - 0.04, b + 0.04, v - 0.04, w + 0.04], y + 0.54, y + 0.59, stone)
    for (let t = a + 0.58; t < b; t += 0.58) box([t, t + 0.014, w, w + 0.009], y - 0.13, y + 0.54, 0x656566)
    floor([a + 0.26, b - 0.26, v + 0.26, w - 0.26], y + 0.6, 0x838358, 4)
    if (b-a > 9 || w >= -4) {
      for (let x=a+.82; x<b-.45; x+=1.03) shrubs(m,x,w-.82,y+.61,.62+.12*Math.cos(x))
    }
    for (let x = a + (a === planters[0][0] ? 1.62 : 2); x < b; x += 7) {
      const avenue = w >= -4
      const d = avenue && x < 20 ? w - 1.25 : (v + w) / 2
      const size = avenue ? 11.6 : x < -8 && x > -22 ? 6.8 : 9.3
      winterTree(m, x, d, y + 0.6, size)
      const [X,Z] = point(x,d)
      for(let j=0;j<5;j++){
        const angle=x+2.4*j
        const radius = size * (j === 4 ? 0.07 : avenue ? 0.23 : 0.17)
        cluster(ctx.tile(X,Z),[X+Math.cos(angle)*radius,grade+y+.6+size*(.55+j*.06),Z+Math.sin(angle)*radius],
          size*(avenue ? .25 : .19),size*.16,size*(avenue ? .24 : .18),new Color(j%2?'#536035':'#65703d'),Math.abs(Math.round(x*31))+j)
      }
    }
  }
  for (const [a, b, v, w] of tables) {
    const d = (v + w) / 2
    for (const x of [a + 0.4, b - 0.4]) for (const e of [v, w]) bar([x, e, 0], [x, d, 0.82], 0.062, wood)
    for (const e of [v + 0.15, w - 0.15]) box([a, b, e - 0.17, e + 0.17], 0.36, 0.44, wood)
    box([a, b, d - 0.4, d + 0.4], 0.76, 0.83, wood)
  }
  for (const u of [-21, -17, -8]) {
    box([u, u + 2, -5.7, -5.2], 0.37, 0.45, wood)
    for (const x of [u, u + 1.8]) box([x, x + 0.2, -5.7, -5.2], 0, 0.37, stone)
  }
  for (const [x, v, h = 4] of poles) {
    bar([x, v, 0], [x, v, h], 0.063, iron)
    bar([x, v, 0], [x, v, 0.4], 0.135, iron)
    box([x - 0.15, x + 0.15, v - 0.15, v + 0.15], h - 0.3, h + 0.04, white, 14)
    box([x - 0.23, x + 0.23, v - 0.23, v + 0.23], h + 0.04, h + 0.14, iron)
  }
  // Brick lane on the west incline, and the planting band opposite Asan.
  function strip(a: number, b: number, v: number, w: number, color: number, kind: number) {
    const outline: [number, number][] = [point(a, v), point(b, v), point(b, w), point(a, w)]
    ctx.pave(ctx.tile(...point((a + b) / 2, (v + w) / 2)), outline, 0.16, new Color(color), kind)
  }
  for (let x = -122; x < -54; x += 4) {
    strip(x, x + 4, -3.4, 1.7, x < -66 && x >= -90 ? 0x9b514a : 0x66666a, x < -66 && x >= -90 ? 49 : 47)
    strip(x, x + 4, -5, -3.4, 0x957769, 49)
    if (x < -70) {
      const [X,Z] = point(x,2.6)
      const base = ctx.geo.meshHeight(X,Z)
      winterTree(m,x,2.6,base-grade,8.7)
      for(let j=0;j<3;j++) {
        const [a,b] = point(x+Math.cos(x+j),2.6-j*1.14)
        cluster(ctx.tile(X,Z),[a,base+5.4+j*.77,b],2.35,1.68,2.1,new Color(j===1?'#536936':'#44572e'),-x*11+j)
      }
    }
  }
  for (let u = -48; u < 16; u += 4) {
    strip(u, u + 4, -54, -45, 0xb9b4a7, 49.25)
    if (u >= 0 && u < 8) continue
    const y = ctx.geo.meshHeight(...point(u + 2, -52)) - grade
    box([u, u + 4, -53, -52.75], y - 0.25, y + 0.58, 0xa09e96)
    box([u, u + 0.13, -53, -49], y - 0.14, y + 0.58, stone)
    box([u, u + 4, -49.2, -49], y - 0.5, y + 0.57, stone)
    floor([u + 0.14, u + 3.99, -52.74, -49.2], y + 0.45, 0x84755a)
  }
  for (const [a, b, v, w] of towers) {
    box([a, b, v, w], -1, 5.5, pane, 13)
    for (let i = 0; i <= 4; i++) {
      const x = a + ((b - a) * i) / 4
      for (const d of [v, w]) box([x - 0.045, x + 0.045, d - 0.06, d + 0.06], 0, 5.65, metal)
    }
    box([a, b, v, w], 5.5, 5.65, metal)
  }
  for (const [u, v] of frontageTrees) {
    winterTree(m, u, v, 0, 8.4)
    // The broad crowns overhang the pavement, keeping the curb clear.
    const [x,z] = point(u,v)
    for(let j=0;j<7;j++){
      const a=u*.63+j*1.91
      cluster(ctx.tile(x,z),[x+Math.cos(a)*1.65,grade+4.65+j*.46,z+Math.sin(a)*1.54],
        1.91,1.42,1.72,new Color(u===31?'#945a2e':j%2?'#42572b':'#556139'),Math.abs(u)*7+j)
    }
    floor([u - 0.58, u + 0.58, v - 0.6, v + 0.6], 0.022, iron)
  }
  for (const [u, v] of rampTrees) {
    const [x, z] = point(u, v)
    const base = ctx.geo.meshHeight(x, z)
    winterTree(m, u, v, base - grade, 8.8)
    for (let j = 0; j < 4; j++) {
      const angle = u + v + j * 2.4
      cluster(ctx.tile(x, z), [x + Math.cos(angle) * 1.55, base + 4.87 + j * .72, z + Math.sin(angle) * 1.55],
        2.12, 1.58, 2.02, new Color(j % 2 ? '#4b632e' : '#65723c'), u * 17 + j + Math.round(v))
    }
  }
  for (let x = 43; x < 79; x += 4) strip(x, x + 4, -55.7, -53.4, 0x967863, 49)
  for (let x = 75; x < 115; x += 4) {
    strip(x, x + 4, -11.6, -10.45, 0x997665, 49)
    if (x >= 91 && x !== 99 && x !== 111) {
      const h = ctx.geo.meshHeight(...point(x, -10.4)) - grade
      bar([x, -10.4, h], [x, -10.4, h + 0.98], 0.056, iron)
      for (const y of [0.48, 0.95])
        bar([x, -10.4, h + y], [x + 4, -10.4, ctx.geo.meshHeight(...point(x + 4, -10.4)) - grade + y], 0.044, metal)
    }
  }
  const y = (u: number) => rampFloor(u) - grade
  face([45, -46, y(45)], [79, -46, y(79)], [79, -52, y(79)], [45, -52, y(45)], 0x686663, 47)
  for (const d of [-46, -52]) {
    box([45, 79, d - 0.12, d + 0.12], y(45) - 0.1, 3.36, stone, 21, 1)
    for (let x = 46; x < 79; x += 2) floor([x, x + 0.9, d - 0.06, d + 0.06], 3.37, 0xf0ae39)
  }
  box([45, 46, -52, -46], y(45), 3.36, iron)
  box([45, 56, -52, -46], 2.6, 3.36, stone)
  const header = clearanceY + 0.56
  for (const d of [-51.8, -46.2]) {
    box([76, 76.25, d - 0.13, d + 0.13], y(76), header + 0.52, stone)
    bar([76.17, d, clearanceY + 0.06], [76.17, d, header], 0.015, iron)
    const edge = d < -49 ? -51.84 : -46.16
    for (let i = 0; i < 96; i++) {
      const x = 45.4 + i * 0.35
      bar([x, edge, y(x) + 0.18], [x + 0.35, edge, y(x + 0.35) + 0.18], 0.12, i % 2 ? iron : 0xe1ac35)
    }
  }
  for (let i = 0; i < 28; i++) {
    const v = -51.8 + i * 0.2
    bar([76.17, v, clearanceY + 0.06], [76.17, v + 0.2, clearanceY + 0.06], 0.06, i % 2 ? iron : 0xe1ac35)
  }
  box([76, 76.25, -52, -46], header, header + 0.54, 0x702133)
  m.finish()
}
