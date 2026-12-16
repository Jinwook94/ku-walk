import type { Model } from './ku-sci-c-geometry'
import type { Vertex } from './meshes'

// Winter deciduous crowns. Repeatable branching keeps reloaded tiles aligned.
export function winterTree({ bar, face }: Model, u: number, v: number, h: number, size: number) {
  const bark = 0x51473d
  const p = (x: number, z: number, y: number): Vertex => [u + x * size, v + z * size, h + y * size]
  bar(p(0, 0, 0), p(0.012, 0, 0.39), 0.017 * size, bark)
  // Terminal twigs are tapered strips. Different planes at the fork keep
  // both silhouettes visible when walking around the tree.
  for (let i = 0; i < 5; i++) {
    const angle = u * 1.37 + i * 2.4,
      x = Math.cos(angle),
      z = Math.sin(angle)
    const H = 0.61 + i * 0.043,
      spread = 0.29 - i * 0.026
    const fork = p(x * spread * 0.48, z * spread * 0.48, H - 0.12)
    bar(p(0.01, 0, 0.27 + i * 0.024), fork, size * 0.009, bark)
    for (const side of [-1, 1]) {
      const end = p(x * spread - z * side * 0.075, z * spread + x * side * 0.075, H)
      bar(fork, end, 0.005 * size, bark)
      for (let branch = 0; branch < (i % 2 === 0 ? 2 : 1); branch++) {
        const [a, b, c] = end
        const r = size * 0.003,
          angle2 = angle + branch * 1.57
        const dx = Math.cos(angle2) * r,
          dz = Math.sin(angle2) * r
        const [A, B, C] = branch
          ? p(x * spread - z * side * 0.05, z * spread + x * side * 0.05, H + 0.11)
          : p(x * spread * 1.21 - z * side * 0.12, z * spread * 1.21 + x * side * 0.12, H + 0.14)
        face(
          [a - dx, b - dz, c],
          [a + dx, b + dz, c],
          [A + dx * 0.28, B + dz * 0.28, C],
          [A - dx * 0.28, B - dz * 0.28, C],
          bark,
          6
        )
      }
    }
  }
}

// Low evergreen crowns with a wider skirt. Each bed follows its own grade.
export function shrubs({ face }: Model, u: number, v: number, base: number, radius: number) {
  const hue = Math.sin(u * 37 + v * 11)
  const top = base + radius * (1.28 + 0.26 * hue)
  const ring = (i: number, y: number, s: number): Vertex => {
    const a = (i * Math.PI) / 3
    return [u + radius * s * Math.cos(a), v + radius * s * Math.sin(a), y]
  }
  for (let i = 0; i < 6; i++) {
    face(
      ring(i, base, 1),
      ring(i, top, 0.59),
      ring(i + 1, top, 0.59),
      ring(i + 1, base, 1),
      i % 2 ? 0x485335 : 0x535937,
      20
    )
  }
  for (const i of [0, 3])
    face(
      ring(i, top, 0.59),
      ring(i + 3, top, 0.59),
      ring(i + 2, top, 0.59),
      ring(i + 1, top, 0.59),
      hue > 0 ? 0x656b43 : 0x576044,
      20
    )
}
