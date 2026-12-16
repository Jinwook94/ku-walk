import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { createServer } from 'vite'
import { blueBin, plazaBin, plazaCabinet, plazaPlanes, benchEnds, postDepth, rootBeds, trellisPosts, wisteriaBenches, wisteriaPoint as at } from '../src/ku-wisteria-layout.ts'

test('Democracy Plaza wisteria shelters both bench rows with open crossing aisles',async context=>{
  const server=await createServer({
    configFile:false,optimizeDeps:{noDiscovery:true},
    server:{middlewareMode:true,ws:false,watch:null},appType:'custom',
  })
  context.after(()=>server.close())
  const {Geography}=await server.ssrLoadModule('/src/geo.ts')
  const {StreetMotion}=await server.ssrLoadModule('/src/street-motion.ts')
  const {streetLamps}=await server.ssrLoadModule('/src/street-lamps.ts')
  const geo=new Geography(JSON.parse(readFileSync(new URL('../public/world/korea-university.json',import.meta.url),'utf8')))
  const motion=new StreetMotion(geo,streetLamps(geo))
  const hits=(u,d,headroom=1.8)=>{
    const [x,z]=at(u,d)
    return geo.hitsBuilding(x,z,geo.meshHeight(x,z)+.10,.22,headroom)
  }
  for(const side of benchEnds) {
    for(const u of rootBeds) assert.ok(hits(u,1.65*side))
    for(const u of trellisPosts) assert.ok(hits(u,postDepth*side))
    for(const u of wisteriaBenches) assert.ok(hits(u,1.4*side))
  }
  for(const {u,d} of [blueBin,plazaBin,plazaCabinet]) assert.ok(hits(u,d),'missing fixture at '+[u,d])
  assert.ok(!hits(plazaBin.u,plazaBin.d+.9))
  assert.equal(plazaPlanes.length,6)
  for(const {u,d,x,z} of plazaPlanes) {
    assert.ok(hits(u,d),'trunk missing at '+[u,d])
    assert.ok(hits(u+.95,d),'curb missing at '+[u,d])
    assert.ok(!hits(u+1.4,d),'blocked beyond the curb at '+[u,d])
    const ground=geo.meshHeight(x,z)
    assert.ok(geo.hitsBuilding(x,z,ground+1,.22,1.8))
    assert.ok(!geo.hitsBuilding(x+.97,z,ground+1,.22,1.8))
  }
  assert.ok(hits(0,0,3.2))
  assert.ok(!hits(0,0))
  for(const [u,d] of [[0,24],[6,0],[-3.7,5],[5.3,5],[-5.32,4]]) {
    for(const side of [-1,1]) {
      const start=at(d?u:u*side,d*side),end=d?at(u,-d*side):at(-u*side,0)
      const angle=Math.atan2(end[0]-start[0],end[1]-start[1])
      let pose=motion.place(...start,geo.meshHeight(...start),angle,'walk')
      assert.ok(pose)
      const length=Math.hypot(end[0]-start[0],end[1]-start[1])
      for(let i=0;i<100;i++) pose=motion.move({...pose,angle},length/100,0,'walk')
      assert.ok(Math.hypot(pose.x-end[0],pose.z-end[1])<.08,'blocked at '+[u,d,side,pose.x,pose.z])
    }
  }
})

test('Democracy Plaza basketweave extends along both axes between four brick panels',async context=>{
  const server=await createServer({
    configFile:false,optimizeDeps:{noDiscovery:true},
    server:{middlewareMode:true,ws:false,watch:null},appType:'custom',
  })
  context.after(()=>server.close())
  const {democracyPlazaPaving}=await server.ssrLoadModule('/src/ku-democracy-plaza.ts')
  const {kuPlazaRunningBond,kuPlazaBasketweave}=await server.ssrLoadModule('/src/ku-street-materials.ts')
  const layers=[]
  democracyPlazaPaving((points,y,color,kind)=>layers.push({points,y,kind}))
  function surface(u,d) {
    const [x,z]=at(u,d)
    const covers=({points})=>points.every(([a,b],i)=>{
      const [c,e]=points[(i+1)%points.length]
      return (c-a)*(z-b)>=(e-b)*(x-a)
    })
    return layers.filter(covers).sort((a,b)=>b.y-a.y)[0]?.kind
  }
  for(let i=-20;i<=20;i++) {
    assert.equal(surface(i,0),kuPlazaBasketweave)
    assert.equal(surface(0,i),kuPlazaBasketweave)
  }
  for(const u of [-10,10]) for(const d of [-10,10]) assert.equal(surface(u,d),kuPlazaRunningBond)
})
