import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { createServer } from 'vite'
import { cornerLift, cornerPosts, cornerSign } from '../src/ku-democracy-corner-layout.ts'
import { kuMemorialPoint,kuMemorialShelters } from '../src/ku-memorial-hall-layout.ts'
import { dakjangCycles, dakjangCorner, dakjangBed, dakjangIsland, dakjangHump, dakjangRoadFurniture, dakjang, dakjangPoint, dakjangPlanters } from '../src/ku-dakjang-layout.ts'
import { kuFutureFrontPoint, kuFutureDoorCenter } from '../src/ku-future-front-layout.ts'

test('Democracy Plaza connects via Dakjang court to the SK Future Hall arch in both directions', async context => {
  const server=await createServer({
    configFile:false,optimizeDeps:{noDiscovery:true},
    server:{middlewareMode:true,ws:false,watch:null},appType:'custom',
  })
  context.after(()=>server.close())
  const {Geography}=await server.ssrLoadModule('/src/geo.ts')
  const {StreetMotion}=await server.ssrLoadModule('/src/street-motion.ts')
  const {streetLamps,streetLampLightPoints}=await server.ssrLoadModule('/src/street-lamps.ts')
  const data=JSON.parse(readFileSync(new URL('../public/world/korea-university.json',import.meta.url),'utf8'))
  const geo=new Geography(data),motion=new StreetMotion(geo,streetLamps(geo))
  const lanterns=streetLamps(geo).filter(lamp=>lamp.profile==='dakjang')
  assert.equal(lanterns.length,dakjangRoadFurniture.lamps.length)
  for(const lamp of lanterns) {
    const lights=streetLampLightPoints(lamp)
    assert.equal(lights.length,2)
    assert.ok(Math.hypot(lights[0].x-lights[1].x,lights[0].z-lights[1].z)>.8)
    assert.ok(geo.hitsBuilding(lamp.x,lamp.z,lamp.y,.22,1.8))
  }
  const {pine,benches,benchEdge}=dakjangIsland
  for(const [u,d] of [[pine.u,pine.d],...benches.map(center=>[center,benchEdge])]) {
    const at=dakjangPoint(u,d)
    assert.ok(geo.hitsBuilding(...at,geo.meshHeight(...at)+.254,.22,1.8))
  }
  for(const d of [-17.61,-14.02]) for(let u=-5;u<2;u+=.2) {
    const at=dakjangPoint(u,d)
    assert.ok(!geo.hitsBuilding(...at,geo.meshHeight(...at)+.254,.22,1.8))
  }
  const {start,end,rise}=dakjangHump
  for(const mode of ['walk','drive']) {
    const heights=[start,(start+end)/2,end].map(u=>{
      const point=dakjangPoint(u,-7.1),ground=geo.meshHeight(...point)
      return geo.surfaceHeight(...point,ground+.18,mode)-ground
    })
    assert.ok(Math.abs(heights[1]-heights[0]-rise)<.001)
    assert.ok(Math.abs(heights[2]-heights[0])<.001)
  }
  // Exercise axle support, lamp clearance and the continuous rise on both passes.
  for(const [a,b] of [[1,8],[8,1]]) {
    const from=dakjangPoint(a,-7.1),to=dakjangPoint(b,-7.1)
    const angle=Math.atan2(to[0]-from[0],to[1]-from[1])
    let car=motion.place(...from,geo.meshHeight(...from),angle,'drive')
    assert.ok(car)
    const flat=car.y-geo.meshHeight(...from)
    let peak=0
    for(let i=0;i<70;i++) {
      car=motion.move({...car,angle},.1,0,'drive')
      peak=Math.max(peak,car.y-geo.meshHeight(car.x,car.z)-flat)
    }
    assert.ok(Math.hypot(car.x-to[0],car.z-to[1])<.03)
    assert.ok(Math.abs(peak-rise)<.002)
    assert.ok(Math.abs(car.y-geo.meshHeight(...to)-flat)<.002)
  }
  for(const [x,z] of [...cornerPosts,cornerSign]) {
    const y=geo.meshHeight(x,z)+cornerLift
    assert.ok(geo.hitsBuilding(x,z,y,.22,1.8),`missing curb fixture at ${x},${z}`)
  }
  // A wheelchair-sized gap remains at the dropped curb between the rows.
  const ramp=[-279.35,267.35]
  const rampBase=geo.meshHeight(...ramp)
  assert.ok(Math.abs(geo.surfaceHeight(...ramp,rampBase)-rampBase-cornerLift)<.01)
  assert.equal(geo.hitsBuilding(...ramp,rampBase+cornerLift,.45,1.8),false)
  const gate=(dakjang.gateLeft+dakjang.gateRight)*.5
  const route=[
    [-312.2,260.6],dakjangPoint(-10,-9),dakjangPoint(gate,-7.1),
    dakjangPoint(gate,4.6),dakjangPoint(gate,-7.1),dakjangPoint(45,-7.1),
    kuFutureFrontPoint(kuFutureDoorCenter,4.1),kuFutureFrontPoint(kuFutureDoorCenter,-1.03),
  ]
  let pose=motion.place(...route[0],geo.meshHeight(...route[0]),0,'walk')
  assert.ok(pose)
  for(const [x,z] of [...route.slice(1),...route.slice(0,-1).reverse()]) {
    const angle=Math.atan2(x-pose.x,z-pose.z)
    const length=Math.hypot(x-pose.x,z-pose.z)
    const steps=Math.ceil(length/.2)
    for(let i=0;i<steps;i++) pose=motion.move({...pose,angle},length/steps,0,'walk')
    assert.ok(Math.hypot(x-pose.x,z-pose.z)<.04,`missed ${x},${z} at ${pose.x},${pose.z}`)
  }
  // The Memorial Hall end opens between the short fence and the stone bed.
  for(const {u,d} of [dakjangBed,...dakjangCycles,{u:dakjangCorner.bench,d:3.1},
    {u:dakjangCorner.post,d:0},{u:0,d:dakjangCorner.side}]) {
    const p=dakjangPoint(u,d)
    assert.ok(geo.hitsBuilding(...p,geo.meshHeight(...p),.22,1.8),`missing corner fixture at ${u},${d}`)
  }
  for(const {u,depth,half} of kuMemorialShelters) {
    const p=kuMemorialPoint(u+half,depth-half)
    assert.ok(geo.hitsBuilding(...p,geo.meshHeight(...p),.22,1.8))
  }
  const entrance=[[1.38,-2.24],[1.38,2],[4,3.8],[1.38,3.8],[1.38,-1.44],[-5.18,-1.44],[-5.18,4.55],[-1.29,4.87],[-1.29,20]]
    .map(([u,d])=>dakjangPoint(u,d))
  pose=motion.place(...entrance[0],geo.meshHeight(...entrance[0]),0,'walk')
  assert.ok(pose)
  for(const [x,z] of [...entrance.slice(1),...entrance.slice(0,-1).reverse()]) {
    const angle=Math.atan2(x-pose.x,z-pose.z)
    const length=Math.hypot(x-pose.x,z-pose.z),steps=Math.ceil(length/.11)
    for(let i=0;i<steps;i++) pose=motion.move({...pose,angle},length/steps,0,'walk')
    assert.ok(Math.hypot(x-pose.x,z-pose.z)<.04,`missed corner route ${x},${z} at ${pose.x},${pose.z}`)
  }
  for(const u of dakjangPlanters) {
    const at=dakjangPoint(u,-4.4)
    assert.ok(geo.hitsBuilding(...at,geo.meshHeight(...at)+.18,.22,1.8))
  }
})
