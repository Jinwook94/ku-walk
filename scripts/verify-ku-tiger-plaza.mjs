import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { createServer } from 'vite'
import { tigerPlazaPoint as point,tigerStores,tigerBase,tigerFurniture,tigerPiers,tigerFront,tigerTables,tigerTableDepth } from '../src/ku-tiger-plaza-layout.ts'

test('Tiger Plaza shop entrances connect to the plaza past the columns and shelves',async context=>{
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
  const {anamObservations}=await server.ssrLoadModule('/src/anam-places.ts')
  for(const view of ['plaza','roof','terrace','shops','emart','moms','lobby','stairs','gallery','coffee','seats']){
    const {camera:[x,z],floor}=anamObservations['ku-tiger-'+view]
    const start=floor?.((x,z)=>geo.meshHeight(x,z))??geo.meshHeight(x,z)
    const y=geo.walkHeight(x,z,start)
    if(floor)assert.equal(y,start,view)
    assert.ok(Number.isFinite(y),view)
    assert.ok(!geo.hitsBuilding(x,z,y,.25,1.8),view)
  }
  const blocked=(u,d)=>geo.hitsBuilding(...point(u,d),tigerBase,.21,1.8)
  for(const u of tigerPiers.filter(u=>u>22))assert.ok(blocked(u,-.34))
  for(const [l,r,b,f] of tigerFurniture)assert.ok(blocked((l+r)/2,(b+f)/2))
  for(const u of tigerTables)assert.ok(blocked(u,tigerTableDepth))
  for(const [a,b,d] of [[6.8,34.28,3.68],[22.5,34.45,-1.45]]){
    const [x,z]=point(a,d),[tx,tz]=point(b,d)
    const angle=Math.atan2(tx-x,tz-z)
    const y=geo.walkHeight(x,z,d<0?tigerBase:geo.meshHeight(x,z))
    assert.ok(Number.isFinite(y))
    const arrival=motion.move({x,z,angle,y},b-a,0,'walk')
    assert.ok(!arrival.blocked && Math.hypot(arrival.x-tx,arrival.z-tz)<.03,JSON.stringify(arrival))
    const back=motion.move(arrival,a-b,0,'walk')
    assert.ok(!back.blocked && Math.hypot(back.x-x,back.z-z)<.03,JSON.stringify(back))
  }
  for(const {door} of tigerStores){
    assert.ok(blocked(door+1.2,tigerFront))
    assert.ok(blocked(door,-7.56))
    const [x,z]=point(door,6),[tx,tz]=point(door,-6.54)
    const angle=Math.atan2(tx-x,tz-z),distance=Math.hypot(tx-x,tz-z)
    const arrival=motion.move({x,z,angle,y:geo.meshHeight(x,z)},distance,0,'walk')
    assert.ok(!arrival.blocked && Math.hypot(arrival.x-tx,arrival.z-tz)<.03,JSON.stringify(arrival))
    assert.ok(Math.abs(arrival.y-tigerBase)<.02)
    const back=motion.move(arrival,-distance,0,'walk')
    assert.ok(!back.blocked && Math.hypot(back.x-x,back.z-z)<.03,JSON.stringify(back))
  }
})

test('Tiger Plaza stair, gallery and café connect in both directions without crossing the stores below',async context=>{
  const server=await createServer({
    configFile:false,optimizeDeps:{noDiscovery:true},
    server:{middlewareMode:true,ws:false,watch:null},appType:'custom',
  })
  context.after(()=>server.close())
  const {Geography}=await server.ssrLoadModule('/src/geo.ts')
  const {StreetMotion}=await server.ssrLoadModule('/src/street-motion.ts')
  const {streetLamps}=await server.ssrLoadModule('/src/street-lamps.ts')
  const {cafeFloor,cafeLobby,cafeEntrance,cafeTables,cafePatio}=await import('../src/ku-tiger-plaza-layout.ts')
  const geo=new Geography(JSON.parse(readFileSync(new URL('../public/world/korea-university.json',import.meta.url),'utf8')))
  const motion=new StreetMotion(geo,streetLamps(geo))
  const route=[[cafeEntrance,4],[cafeEntrance,-2],[16.97,-2],[16.97,-5.49],[21.18,-5.49],[21.18,-4.1],
    [16.91,-4.1],[16.91,-2.1],[9.45,-2.1],[16.91,-2.1],[16.91,-6.75],[22.64,-6.75],[22.64,-5.16],[32.78,-5.16]]
  const [x,z]=point(...route[0])
  let pose={x,z,y:geo.meshHeight(x,z),angle:0}
  for(const [u,d] of [...route.slice(1),...route.slice(0,-1).reverse()]){
    const [a,b]=point(u,d),angle=Math.atan2(a-pose.x,b-pose.z)
    const result=motion.move({...pose,angle},Math.hypot(a-pose.x,b-pose.z),0,'walk')
    assert.ok(!result.blocked && Math.hypot(result.x-a,result.z-b)<.03,JSON.stringify({u,d,result}))
    if(u>22||u===9.45)assert.ok(Math.abs(result.y-cafeFloor)<.01)
    pose=result
  }
  for(const u of cafeTables)assert.ok(geo.hitsBuilding(...point(u,-4),cafeFloor,.22,1.8))
  for(const u of cafePatio)assert.ok(geo.hitsBuilding(...point(u,-1.13),cafeFloor,.22,1.8))
  assert.equal(geo.walkHeight(...point(16.91,-4.10),cafeLobby),cafeLobby)
  assert.equal(geo.walkHeight(...point(16.91,-4.10),cafeFloor),cafeFloor)
  assert.ok(geo.hitsBuilding(...point(15.3,-.1),cafeFloor,.22,1.8))
})
