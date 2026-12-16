import { test, after } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { createServer } from 'vite'
import { MeshBasicMaterial, Raycaster, DoubleSide, Vector3 } from 'three'
const server = await createServer({
  configFile: false,
  optimizeDeps: { noDiscovery: true },
  server: { middlewareMode: true, ws: false, watch: null },
  appType: 'custom',
})
after(() => server.close())
const { Geography } = await server.ssrLoadModule('/src/geo.ts')
const { buildMeshes } = await server.ssrLoadModule('/src/meshes.ts')
const { point, grade, depth, flights, stepHeight } = await server.ssrLoadModule('/src/ku-sci-c-layout.ts')
const geo = new Geography(
  JSON.parse(readFileSync(new URL('../public/world/korea-university.json', import.meta.url), 'utf8'))
)
const scene = await buildMeshes(
  geo,
  new MeshBasicMaterial({ side: DoubleSide }),
  new AbortController().signal,
  async () => {}
)
const surfaces = scene.children.filter((m) => m.name.startsWith('Road tile ') || m.name.startsWith('Building tile '))
function hits(u, v, y, dir, length) {
  const [x, z] = point(u, v)
  const ray = new Raycaster(new Vector3(x, y, z), new Vector3(0, dir, 0), 0, length)
  return ray.intersectObjects(surfaces, false).map((hit) => Number(hit.point.y.toFixed(3)))
}
for (const [u, v, y, cover] of [
  [-110.72, -28.93, -depth - 0.3, true],
  [-50.14, -19.75, -depth, true],
  [9.12, 0.23, 0, false],
  [-7.15, -57.32, null, false],
  [9.12, 12.3, 0, true],
  [9.12, -14.51, -depth, true],
  [32.41, -28.82, -depth, false],
  [26.46, -28.74, -depth, true],
  [1.31, -28.71, -depth, true],
  [-50.17, -37.85, -depth, true],
  [-68.83, -30.12, -depth, false],
  [-87.12, -28.76, -depth, true],
])
  test('vertical clearance ' + [u, v], () => {
    const [x, z] = point(u, v)
    const base = y === null ? geo.surfaceHeight(x, z, grade) : grade + y
    const floors = hits(u, v, base + 1.72, -1, 1.93)
    assert.ok(floors.length && Math.abs(floors[0] - base) < 0.2, JSON.stringify(floors))
    const above = hits(u, v, base + 1.72, 1, 14)
    assert.equal(above.length > 0, cover, JSON.stringify(above))
  })
for (const f of flights)
  test('flight ' + f.rect, () => {
    const [a, b, v, w] = f.rect
    for (let j = 0; j < f.steps; j++) {
      const t = f.dir < 0 ? 1 - (j + 0.43) / f.steps : (j + 0.43) / f.steps
      const x = a + (b - a) * (Math.abs(f.dir) === 1 ? t : 0.46),
        z = v + (w - v) * (Math.abs(f.dir) === 2 ? t : 0.46)
      const h = grade + stepHeight(f, j)
      const layers = hits(x, z, h + 1.72, -1, 1.8)
      assert.ok(Math.abs(layers[0] - h) < 0.002, JSON.stringify({ x, z, layers, h }))
      assert.deepEqual(hits(x, z, h + 1.72, 1, 6), [])
    }
  })

test('continuous B1 line of sight through doorways at eye level', () => {
  const eye = grade - depth + 1.72
  for (const [u, v, U, V] of [
    [42, -29, -50, -29],
    [-50, -29, -50, -38],
    [-50, -38, -69, -38],
    [-69, -38, -69, -29],
    [-69, -29, -94, -29],
    [9, -29, 9, 9],
    [-50, -29, -50, -20],
    [-50, -20, -69, -20],
    [-69, -20, -69, -29],
    [-94, -33, -106, -33],
    [-106, -33, -106, -25],
    [-106, -25, -94, -25],
    [-106, -29, -112, -29],
    [-99, -25, -99, -22.5],
  ]) {
    const [x, z] = point(u, v),
      [X, Z] = point(U, V)
    const direction = new Vector3(X - x, 0, Z - z)
    const length = direction.length()
    const ray = new Raycaster(new Vector3(x, eye, z), direction.normalize(), 0.01, length - 0.01)
    const walls = ray.intersectObjects(surfaces, false).map((hit) => hit.distance)
    assert.deepEqual(walls, [], JSON.stringify({ u, v, U, V, walls }))
  }
})

test('exclude shared generated planting inside the replacement lobby', async () => {
  const {
    local,
    lobby: [a, b, v, w],
  } = await server.ssrLoadModule('/src/ku-sci-c-layout.ts')
  const conflicts = []
  for (const group of scene.children) {
    if (!group.isInstancedMesh) continue
    for (let j = 0; j < group.count; j++) {
      const m = group.instanceMatrix.array,
        x = m[j * 16 + 12],
        z = m[j * 16 + 14]
      const [u, d] = local(x, z)
      if (u > a && u < b && d > v && d < w) conflicts.push([group.name, x, z])
    }
  }
  assert.deepEqual(conflicts, [], 'Shared instances in lobby: ' + JSON.stringify(conflicts))
})

test('C02 hanging bar agrees with the signed 2.15 m clearance', async () => {
  const { rampFloor, layout } = await server.ssrLoadModule('/src/ku-sci-c-layout.ts')
  const base = rampFloor(76.25)
  // A vertical ray runs parallel to the marker's lower web. Probe it
  // from uphill and bracket the visible lower edge to within a millimetre.
  const [x, z] = point(77, -49.1),
    [X, Z] = point(76, -49.1)
  const direction = new Vector3(X - x, 0, Z - z).normalize()
  const crosses = (h) =>
    new Raycaster(new Vector3(x, base + h, z), direction, 0, 1).intersectObjects(surfaces, false).length > 0
  assert.equal(crosses(2.149), false)
  assert.equal(crosses(2.151), true)
  assert.equal(crosses(2.269), true)
  assert.equal(crosses(2.271), false)
  assert.equal(layout.blocks(...point(76.25, -49), base, 0.2, 2.14), false)
  assert.equal(layout.blocks(...point(76.25, -49), base, 0.2, 2.16), true)
})

test('C01 return is a continuous ramp with a matching walking surface', async () => {
  const { returnHeight } = await server.ssrLoadModule('/src/ku-sci-c-layout.ts')
  for (let u = 99.61; u < 110.5; u += 0.43) {
    const height = returnHeight(u)
    const floors = hits(u, -19.12, height + 1.72, -1, 1.9)
    assert.ok(Math.abs(floors[0] - height) < 0.002, JSON.stringify({ u, height, floors }))
  }
})

test('both rows have recessed displays behind clear shop windows', () => {
  for (const side of [-1, 1]) {
    for (let i = 0; i < 6; i++) {
      const u = -47 + 8 * i + 0.77
      const [x, z] = point(u, -29)
      const [X, Z] = point(u, -29 + side * 9)
      const direction = new Vector3(X - x, 0, Z - z).normalize()
      const eye = new Vector3(x, grade - depth + 1.72, z)
      const hit = new Raycaster(eye, direction, 0, 9).intersectObjects(surfaces, false)[0]
      assert.ok(hit && hit.distance > 5.4 && hit.distance < 8.6, JSON.stringify({ u, side, distance: hit?.distance }))
    }
  }
})

test('west lounge seats block walking only within their footprint at B1', async () => {
  const { layout, loungeSeats } = await server.ssrLoadModule('/src/ku-sci-c-layout.ts')
  for (const [a, b, v, w] of loungeSeats) {
    const u = (a + b) / 2
    assert.ok(layout.blocks(...point(u, (v + w) / 2), grade - depth, 0.23, 1.72))
    assert.equal(layout.blocks(...point(u, v < -29 ? -33 : -25), grade - depth, 0.23, 1.72), false)
  }
})
