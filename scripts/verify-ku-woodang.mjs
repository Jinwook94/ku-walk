import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { createServer } from 'vite'
import { boardDepth, woodangBoards, woodangGardenPoint as point } from '../src/ku-woodang-garden-layout.ts'

test('Woodang notice boards block their feet but leave both gaps and the main approach walkable', async context => {
  const server=await createServer({
    configFile:false,optimizeDeps:{noDiscovery:true},
    server:{middlewareMode:true,ws:false,watch:null},appType:'custom',
  })
  context.after(()=>server.close())
  const {Geography}=await server.ssrLoadModule('/src/geo.ts')
  const geo=new Geography(JSON.parse(readFileSync(new URL('../public/world/korea-university.json',import.meta.url),'utf8')))
  const blocked=(u,v)=>{
    const [x,z]=point(u,v),y=geo.meshHeight(x,z)
    const hit=geo.hitsBuilding(x,z,y,.23,1.8)
    if(!hit) assert.notEqual(geo.walkHeight(x,z,y),undefined)
    return hit
  }
  assert.equal(woodangBoards.length,3)
  for(const u of woodangBoards) {
    for(const offset of [-.86,0,.86]) assert.ok(blocked(u+offset,boardDepth+.42))
    assert.ok(!blocked(u,boardDepth-1))
    assert.ok(!blocked(u,boardDepth+1))
  }
  for(const u of [-7,0]) {
    for(let v=boardDepth+2;v>=(u===0?1.6:boardDepth-2);v-=.16) {
      assert.ok(!blocked(u,v),`obstructed approach at ${u},${v}`)
    }
  }
})

test('Woodang entrance is walkable from the brick plaza past the parked cycles and garden seats',async context=>{
  const server=await createServer({
    configFile:false,optimizeDeps:{noDiscovery:true},
    server:{middlewareMode:true,ws:false,watch:null},appType:'custom',
  })
  context.after(()=>server.close())
  const {woodangCycles,woodangSeats,woodangSeatDepth}=await import('../src/ku-woodang-garden-layout.ts')
  const {Geography}=await server.ssrLoadModule('/src/geo.ts')
  const {StreetMotion}=await server.ssrLoadModule('/src/street-motion.ts')
  const {streetLamps}=await server.ssrLoadModule('/src/street-lamps.ts')
  const geo=new Geography(JSON.parse(readFileSync(new URL('../public/world/korea-university.json',import.meta.url),'utf8')))
  const motion=new StreetMotion(geo,streetLamps(geo))
  for(const {u,d} of [...woodangCycles,...woodangSeats.map(u=>({u,d:woodangSeatDepth}))]){
    const [x,z]=point(u,d),y=geo.meshHeight(x,z)
    assert.ok(geo.hitsBuilding(x,z,y,.20,1.8),JSON.stringify({u,d}))
    assert.ok(!geo.hitsBuilding(x,z,y+1.65,.20,1.8),JSON.stringify({u,d}))
  }
  for(const [start,end] of [[point(-23,7.36),point(23,7.36)],[point(0,26.4),point(0,-1)]]){
    const [x,z]=start,[tx,tz]=end
    const angle=Math.atan2(tx-x,tz-z),distance=Math.hypot(tx-x,tz-z)
    const arrival=motion.move({x,z,angle,y:geo.meshHeight(x,z)},distance,0,'walk')
    assert.ok(!arrival.blocked && Math.hypot(arrival.x-tx,arrival.z-tz)<.03,JSON.stringify(arrival))
    const back=motion.move(arrival,-distance,0,'walk')
    assert.ok(!back.blocked && Math.hypot(back.x-x,back.z-z)<.03,JSON.stringify(back))
  }
})

test('Woodang detailed trees stay inside the two raised beds and the central approach stays open',async context=>{
  const server=await createServer({
    configFile:false,optimizeDeps:{noDiscovery:true},
    server:{middlewareMode:true,ws:false,watch:null},appType:'custom',
  })
  context.after(()=>server.close())
  const {plazaTrees,plazaTreeAnchors,woodangTrees}=await server.ssrLoadModule('/src/ku-plaza-trees.ts')
  const {woodangPlantingBlocks}=await import('../src/ku-woodang-garden-layout.ts')
  assert.equal(woodangTrees.length,7)
  for(const tree of woodangTrees){
    assert.equal(plazaTrees.filter(({x,z})=>x===tree.x && z===tree.z).length,1)
    assert.ok(plazaTreeAnchors.some(({x,z})=>Math.hypot(x-tree.x,z-tree.z)<158))
    assert.ok(Object.values(tree).every(Number.isFinite))
    for(const h of [0,2.1]){
      const x=tree.x+h*tree.leanX,z=tree.z+h*tree.leanZ
      for(const dx of [-1,1])for(const dz of [-1,1]){
        assert.ok(woodangPlantingBlocks(x+dx*tree.diameter/2,z+dz*tree.diameter/2))
      }
    }
    const [cx,cz]=point(0,4.7)
    assert.ok(Math.hypot(tree.x-cx,tree.z-cz)>Math.max(tree.width,tree.depth)/2+2)
  }
})
