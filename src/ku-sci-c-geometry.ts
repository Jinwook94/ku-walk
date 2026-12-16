import { Color } from 'three'
import type { Normal, Vertex } from './meshes'
import type { ScienceContext } from './ku-sci-types'
import { depth, grade, point, type Rect } from './ku-sci-c-layout'
import { tube } from './traffic-fixtures'
export const stone = 0xbab8b1,
  metal = 0x939fa8,
  iron = 0x373f46,
  pane = 0x344859,
  white = 0xe6e3d9,
  wood = 0x79513c
export function geometry({ tile }: ScienceContext) {
  const colors = new Map<number, Color>()
  function tint(n: number) {
    if (!colors.has(n)) colors.set(n, new Color(n))
    return colors.get(n)!
  }
  function world([u, v, h]: Vertex): Vertex {
    const [x, z] = point(u, v)
    return [x, grade + h, z]
  }
  // Bevel small untextured parts with shared corner normals. The archive
  // welds equal vertices. Keep masonry, glazing and paving normals flat.
  const normals = new Map<string, Normal>()
  const pending: (() => void)[] = []
  function smooth(point: Vertex, color: number, normal: Normal) {
    const key = point.join(',') + ':' + color
    const n = normals.get(key)
    if (!n) {
      normals.set(key, normal)
      return normal
    }
    for (let i = 0; i < 3; i++) n[i] += normal[i]
    return n
  }
  function finish() {
    for (const n of normals.values()) {
      const l = Math.hypot(...n)
      if (l < 1e-6) {
        n[0] = 0
        n[1] = 1
        n[2] = 0
      } else for (let i = 0; i < 3; i++) n[i] /= l
    }
    for (const emit of pending) emit()
  }
  function face(a: Vertex, b: Vertex, c: Vertex, d: Vertex, color: number, kind = 21, style = 0) {
    if ((kind === 21 || kind === 6) && !style) kind = 20
    const plain = kind === 20 || kind === 6
    const A = world(a),
      B = world(b),
      C = world(c),
      D = world(d)
    const x = B[0] - A[0],
      y = B[1] - A[1],
      z = B[2] - A[2],
      p = D[0] - A[0],
      q = D[1] - A[1],
      r = D[2] - A[2]
    const i = y * r - z * q,
      j = z * p - x * r,
      k = x * q - y * p,
      n = Math.hypot(i, j, k)
    if (!n) return
    const batch = tile((A[0] + C[0]) / 2, (A[2] + C[2]) / 2)
    if (plain) {
      const corner = (p: Vertex) => smooth(p, color, [i / n, j / n, k / n])
      const ns = [corner(A), corner(B), corner(C), corner(D)] as const
      pending.push(() => batch.quad(A, B, C, D, tint(color), ns, kind, style))
      return
    }
    batch.quad(A, B, C, D, tint(color), [i / n, j / n, k / n], kind, style, Math.hypot(x, y, z), Math.hypot(p, q, r))
  }
  function floor([a, b, v, w]: Rect, h: number, col: number, kind = 21, style = 0) {
    face([a, w, h], [b, w, h], [b, v, h], [a, v, h], col, kind, style)
  }
  function box([a, b, v, w]: Rect, h: number, H: number, col: number, kind = 21, style = 0) {
    // The surface shader is double-sided. Only a single skin is visible
    // through a window frame or flush luminaire. Keep the glass towers solid.
    const dx = b - a,
      dz = w - v,
      dy = H - h
    if ((kind === 13 && Math.min(dx, dz, dy) < 0.35) || (kind === 14 && dy < 0.15)) {
      if (dy <= dx && dy <= dz) return floor([a, b, v, w], kind === 14 ? h : H, col, kind, style)
      if (dz <= dx) {
        const z = (v + w) / 2
        return face([b, z, h], [a, z, h], [a, z, H], [b, z, H], col, kind, style)
      }
      const x = (a + b) / 2
      return face([x, v, h], [x, w, h], [x, w, H], [x, v, H], col, kind, style)
    }
    if (kind === 21 && dx < 0.025 && dz < 0.025)
      return face([a, w, h], [b, w, h], [b, w, H], [a, w, H], col, kind, style)
    const ring: Vertex[] = [
      [a, v, h],
      [b, v, h],
      [b, w, h],
      [a, w, h],
    ]
    // Only exposed faces of embedded strips and mullions. A narrow raised
    // strip has a top, and vertical frames keep two intersecting webs.
    if (kind === 21 && Math.min(dx, dz) <= 0.18 && Math.max(dx, dz) < 0.4 && dy > 0.28) {
      const x = (a + b) / 2,
        z = (v + w) / 2
      face([a, z, h], [b, z, h], [b, z, H], [a, z, H], col, kind, style)
      return face([x, v, h], [x, w, h], [x, w, H], [x, v, H], col, kind, style)
    }
    if (dy <= 0.09 && kind === 21 && Math.min(dx, dz) < 0.25) {
      floor([a, b, v, w], H, col, kind, style)
      if (dx > dz) return face([a, v, h], [b, v, h], [b, v, H], [a, v, H], col, kind, style)
      return face([a, v, h], [a, w, h], [a, w, H], [a, v, H], col, kind, style)
    }
    for (let i = 0; i < 4; i++) {
      if (h < -depth && H <= -depth) continue
      const A = ring[i],
        B = ring[(i + 1) % 4]
      face(B, A, [A[0], A[1], H], [B[0], B[1], H], col, kind, style)
    }
    floor([a, b, v, w], H, col, kind, style)
    if (h <= -depth || (h <= 0 && H < 1) || (h < 0 && H > 0)) return
    face(...(ring as [Vertex, Vertex, Vertex, Vertex]), col, kind, style)
  }
  function bar(a: Vertex, b: Vertex, r = 0.04, col = metal) {
    if (r <= 0.063) {
      const [x, z, y] = a,
        [X, Z, Y] = b
      const dx = X - x,
        dz = Z - z,
        l = Math.hypot(dx, dz)
      const u = l < 0.001 ? r : (-dz * r) / l,
        v = l < 0.001 ? 0 : (dx * r) / l
      const w = l < 0.001 ? r : 0,
        h = l < 0.001 ? 0 : r
      face([x + u, z + v, y], [X + u, Z + v, Y], [X - u, Z - v, Y], [x - u, z - v, y], col, 6)
      face([x, z + w, y + h], [X, Z + w, Y + h], [X, Z - w, Y - h], [x, z - w, y - h], col, 6)
      return
    }
    tube(tile(...point((a[0] + b[0]) / 2, (a[1] + b[1]) / 2)), world(a), world(b), r, tint(col), r, r < 0.08 ? 3 : 4)
  }
  return { tile, face, floor, box, bar, world, finish }
}
export type Model = ReturnType<typeof geometry>
