import { test, after } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { createServer } from 'vite'
const server = await createServer({
  configFile: false,
  optimizeDeps: { noDiscovery: true },
  server: { middlewareMode: true, ws: false, watch: null },
  appType: 'custom',
})
after(() => server.close())
const load = (name) => server.ssrLoadModule('/src/' + name + '.ts')
const { Geography } = await load('geo')
const { StreetMotion } = await load('street-motion')
const { streetLamps } = await load('street-lamps')
const { point, local, grade, depth, replaces } = await load('ku-sci-c-layout')
const read = (path) => JSON.parse(readFileSync(new URL('../' + path, import.meta.url), 'utf8'))
const data = read('public/world/korea-university.json')
const geo = new Geography(data),
  motion = new StreetMotion(geo, streetLamps(geo))
const at = (u, v, y = grade) => motion.place(...point(u, v), y, 0, 'walk')
function walk(path) {
  let p = at(...path[0])
  assert.ok(p, 'invalid start ' + path[0])
  for (const [u, v, expected] of path.slice(1)) {
    const [x, z] = point(u, v),
      angle = Math.atan2(x - p.x, z - p.z)
    const n = Math.ceil(Math.hypot(x - p.x, z - p.z) / 0.13)
    for (let i = n; i > 0; i--) {
      const q = motion.move({ ...p, angle }, Math.hypot(x - p.x, z - p.z) / i, 0, 'walk')
      assert.ok(
        !q.blocked && Math.abs(q.y - p.y) < 0.32,
        'from ' + local(p.x, p.z) + ' y ' + p.y + ' toward ' + [u, v] + ' next ' + q.y
      )
      p = q
    }
    assert.ok(Math.hypot(p.x - x, p.z - z) < 1e-5)
    if (expected != null) assert.ok(Math.abs(p.y - expected) < 0.01, 'height ' + p.y)
  }
}
function both(label, path) {
  test(label, () => walk(path))
  test(label + ' reverse', () => walk([...path].reverse()))
}
test('only surveyed originals removed', () => {
  assert.deepEqual(
    data.buildings.flatMap((b, i) => (replaces(b) ? [i] : [])),
    [0, 122, 123, 292, 293]
  )
  assert.equal(geo.data.buildings.some(replaces), false)
})
test('ten street placements', () => {
  for (const v of read('docs/ku-science/views.json').filter((v) => v.zone === 'C')) {
    const [x, z, a] = v.camera
    assert.ok(motion.place(x, z, geo.rawHeight(x, z), a, 'walk'), v.key)
  }
})
const ground = [
  [115, -9],
  [91, -9],
  [77, -1],
  [9, 0],
  [9, 15, grade],
  [9, 0],
  [-59, 0],
  [-115, 0],
  [-148, -3.4],
]
both('gate, lobby, west', ground)
const b = grade - depth
const entry = [
  [59, -29, grade],
  [41, -29, b],
  [9, -29, b],
  [-50, -29, b],
  [-50, -38, b],
  [-69, -38, b],
  [-69, -32, b],
]
for (const side of [-1, 1])
  both('sunken ' + side, [
    ...entry,
    [-69, -29 + side * 6.4, b],
    [-62.8, -29 + side * 6.4],
    [-62.8, -29],
    [-52, -29, grade],
  ])
both('library B1 approach', [
  [9, -29, b],
  [9, 9, b],
])
both('atrium', [
  [-69, -32, b],
  [-75, -29, b],
  [-94, -29, b],
])
both('north walk', [
  [79, -56],
  [-7, -57],
  [-110, -59],
])
both('plaza crosswalk', [
  [5, 2],
  [5, -57],
])
// The library bridge and the sunken court flank the sloping east edge of the square.
for (const v of [-41, -39, -35, -14]) {
  const [x, z] = point(78, v)
  both('Hana Square east hillside ' + v, [
    [59, v, grade],
    [68, v, Math.max(grade, geo.meshHeight(...point(68, v)))],
    [78, v, geo.surfaceHeight(x, z, grade)],
  ])
}
both('ramp', [
  [81, -49],
  [79, -49],
  [47, -49],
])
test('guards and access control', () => {
  for (const [u, v, y] of [
    [9, 10, b],
    [9, 19],
    [58, -24],
    [44, -20.5],
    [20, -29],
    [0, 9],
    [45, -49],
    [50, -52],
  ])
    assert.equal(at(u, v, y), undefined, [u, v].join())
})
both('east entry steps to bridge seam', [
  [108, -15],
  [98, -15],
  [98, -20],
])
both('side return to east approach', [
  [108, -15],
  [98, -15],
  [98, -19],
  [111, -19],
  [111, -27],
])
both('south side of west court', [
  [9, -29, b],
  [-50, -29, b],
  [-50, -20, b],
  [-69, -20, b],
  [-69, -29, b],
])
for (const v of [-33, -25])
  both('gallery to B2 threshold ' + v, [
    [-94, -29, b],
    [-94, v],
    [-106, v],
    [-106, -29],
    [-108.2, -29, b - 0.15],
    [-112, -29, b - 0.3],
  ])
test('B112 doors, stair mass and glazed edges', () => {
  for (const [u, v] of [
    [-101, -22.29],
    [-98, -29],
    [-109.1, -31],
    [-109.1, -27],
    [-114, -29],
  ])
    assert.equal(at(u, v, b), undefined)
})
both('gate to west via both courts', [
  [115, -9],
  [91, -9],
  [77, -1],
  [69, -2],
  [59, -15],
  ...entry,
  [-69, -22.6],
  [-62.8, -22.6],
  [-62.8, -29],
  [-52, -29, grade],
])

both('road 90 stays clear of the library tree row', [local(-805, 549.7), local(-745.3, 515.8)])
test('trunks, bollards and ramp walls still block sideways shortcuts', () => {
  for (const [u, v] of [
    [55, 5.1],
    [10, 2.32],
    [19.9, 3.82],
    [76, -46.1],
    [76, -51.9],
  ])
    assert.equal(at(u, v), undefined, [u, v].join())
})
test('median, hedge and library planting leave the surveyed walk open', () => {
  for (const [u, v] of [
    [106, -5.9],
    [-132, -6.2],
    [35, 7.5],
    [50, -2.48],
    [69, -52.88],
  ]) {
    assert.equal(at(u, v), undefined, [u, v].join())
  }
  for (const [u, v] of [
    [106, -8.8],
    [-132, -3.4],
    [35, 6.2],
    [50, 0],
    [69, -55],
  ]) {
    assert.ok(at(u, v), [u, v].join())
  }
})
