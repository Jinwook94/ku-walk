import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { studentUnionSideCanopy, studentUnionEndPoint } from '../src/ku-student-union-end-layout.ts'
import { createServer } from 'vite'
import {
  kuMemorialSaplings, kuMemorialBike, kuMemorialLights, kuMemorialRail, kuMemorialPavingCuts,
  kuMemorialPoint as point, kuMemorialDirectory, kuMemorialPoster, kuMemorialPots, kuMemorialSideTrees, kuMemorialHandrails, kuMemorialFloor, kuMemorialStairs, kuMemorialRamp, kuMemorialPavingLift, kuMemorialBay,
} from '../src/ku-memorial-hall-layout.ts'

test('4.18 Memorial Hall forecourt joins Student Union and the ramp around signs and planters',async context=>{
  const server=await createServer({
    configFile:false,optimizeDeps:{noDiscovery:true},
    server:{middlewareMode:true,ws:false,watch:null},appType:'custom',
  })
  context.after(()=>server.close())
  const {Geography}=await server.ssrLoadModule('/src/geo.ts')
  const {StreetMotion}=await server.ssrLoadModule('/src/street-motion.ts')
  const {streetLamps,streetLampLightPoints}=await server.ssrLoadModule('/src/street-lamps.ts')
  const geo=new Geography(JSON.parse(readFileSync(new URL('../public/world/korea-university.json',import.meta.url),'utf8')))
  const lamps=streetLamps(geo)
  const motion=new StreetMotion(geo,lamps)
  for(const [i,{u,depth}] of kuMemorialSideTrees.entries()) {
    const tree=kuMemorialSaplings[i]
    assert.deepEqual([tree.x,tree.z],point(u,depth))
    assert.equal(tree.lift,kuMemorialPavingLift)
  }
  const columns=lamps.filter(lamp=>lamp.profile==='memorial')
  assert.equal(columns.length,kuMemorialLights.length)
  const [x0,z0]=studentUnionEndPoint(0,0),[x1,z1]=studentUnionEndPoint(1,0)
  for(const lamp of columns) {
    const u=(lamp.x-x0)*(x1-x0)+(lamp.z-z0)*(z1-z0)
    const d=(lamp.z-z0)*(x1-x0)-(lamp.x-x0)*(z1-z0)
    const {left,right,depth}=studentUnionSideCanopy
    assert.ok(u<left-.16 || u>right+.16 || d>depth+.16,'lamp cuts through student entrance canopy')
    const [emitter]=streetLampLightPoints(lamp)
    assert.ok(emitter.y-lamp.y>2.9 && emitter.y-lamp.y<3.25)
    assert.ok(geo.hitsBuilding(lamp.x,lamp.z,lamp.y,.22,1.8))
  }
  const paved=(u,d)=>{
    const [x,z]=point(u,d)
    return kuMemorialPavingCuts.some(cut=>cut.planes.every(([nx,nz,c])=>nx*x+nz*z>=c-1e-6))
  }
  for(const [u,d] of [[9.8,1.8],[13.1,14.9],[13.4,26.4],[9.65,15]]) assert.ok(paved(u,d))
  for(const [u,d] of [[8,15],[21.2,19],[13.4,31]]) assert.ok(!paved(u,d))
  for(const [u,d] of [[kuMemorialBike.u,kuMemorialBike.d],[kuMemorialRail.u,5.5],...kuMemorialPots,...kuMemorialSideTrees.map(t=>[t.u,t.depth]),
    ...[kuMemorialPoster,kuMemorialDirectory].map(b=>[b.u,b.d])]) {
    const [x,z]=point(u,d)
    assert.ok(geo.hitsBuilding(x,z,geo.meshHeight(x,z),.22,1.8),`missing fixture at ${u},${d}`)
  }
  const level=kuMemorialFloor((x,z)=>geo.meshHeight(x,z))
  const stair=kuMemorialStairs
  for(const u of [stair.left+.04,13,15.43,17,stair.right-.04]) {
    const grade=geo.meshHeight(...point(u,stair.bottom))+kuMemorialPavingLift
    const lastRise=level-2*stair.rise-grade
    assert.ok(lastRise>.05 && lastRise<.13,`buried or floating bottom tread at ${u}: ${lastRise}`)
  }
  for(const d of [7.53,7.55,14.6,15.78,20.5,27.4]) {
    const p=point(13.05,d),base=geo.meshHeight(...p)
    assert.ok(Math.abs(geo.walkHeight(...p,base)-base-kuMemorialPavingLift)<.001,`pavement height at ${d}`)
  }
  const foot=point((kuMemorialRamp.left+kuMemorialRamp.right)/2,kuMemorialRamp.bottom)
  assert.ok(Math.abs(geo.walkHeight(...foot,level)-geo.meshHeight(...foot)-kuMemorialPavingLift)<.001)
  assert.ok(kuMemorialPoster.u+kuMemorialPoster.half<5*kuMemorialBay-.31)
  for(const u of kuMemorialHandrails.sides) {
    for(const d of [kuMemorialHandrails.start,2.49,kuMemorialHandrails.end]) {
      assert.ok(geo.hitsBuilding(...point(u,d),level,.22,1.8),`missing rail at ${u},${d}`)
    }
    assert.equal(geo.hitsBuilding(...point(u,1.32),level,.22,1.8),false)
  }
  const route=[[10.43,12.08],[13.05,12.08],[13.05,5.87],[8.72,5.87],[10.53,5.87],[13.05,5.87],[13.05,28.4],[13.05,12.1],[15.43,12.1],[15.43,-.83],
    [15.43,1.32],[22.24,1.32],[22.24,7.2],[22.24,15.4]].map(([u,d])=>point(u,d))
  let pose=motion.place(...route[0],geo.meshHeight(...route[0]),0,'walk')
  assert.ok(pose)
  for(const [x,z] of [...route.slice(1),...route.slice(0,-1).reverse()]) {
    const angle=Math.atan2(x-pose.x,z-pose.z)
    const length=Math.hypot(x-pose.x,z-pose.z),steps=Math.ceil(length/.14)
    for(let i=0;i<steps;i++) pose=motion.move({...pose,angle},length/steps,0,'walk')
    assert.ok(Math.hypot(x-pose.x,z-pose.z)<.04,`missed ${x},${z} at ${pose.x},${pose.z}`)
  }
})
