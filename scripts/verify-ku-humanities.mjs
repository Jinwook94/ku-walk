import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { createServer } from 'vite'
import { humanitiesPoint as point,humanitiesRail,humanitiesFence } from '../src/ku-humanities-layout.ts'
test('Humanities barriers enclose the site and leave both public paths open',async context=>{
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
  const blocked=([x,z])=>geo.hitsBuilding(x,z,geo.meshHeight(x,z),.25,1.8)
  for(const view of ['ku-humanities','ku-humanities-hill','ku-humanities-plaza']){
    assert.ok(!blocked(anamObservations[view].camera),view)
  }
  for(let d=humanitiesRail.start;d<=humanitiesRail.end;d++)assert.ok(blocked(point(humanitiesRail.u,d)))
  const {left,right,front,back}=humanitiesFence
  for(let d=front;d<=back;d++){
    for(const u of [left,right])assert.ok(blocked(point(u,d)))
  }
  for(let u=left;u<=right;u++){
    for(const d of [front,back])assert.ok(blocked(point(u,d)))
  }
  for(const [a,b] of [[[-9.65,-6.9],[-9.65,35.8]],[[-8,-7.6],[58,-7.6]]]){
    const [x,z]=point(...a),[tx,tz]=point(...b)
    const angle=Math.atan2(tx-x,tz-z),distance=Math.hypot(tx-x,tz-z)
    const arrival=motion.move({x,z,angle,y:geo.meshHeight(x,z)},distance,0,'walk')
    assert.ok(!arrival.blocked && Math.hypot(arrival.x-tx,arrival.z-tz)<.03,JSON.stringify(arrival))
    const back=motion.move(arrival,-distance,0,'walk')
    assert.ok(!back.blocked && Math.hypot(back.x-x,back.z-z)<.03,JSON.stringify(back))
  }
})
