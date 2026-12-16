import {dakjangPoint,dakjangExitLift} from '../src/ku-dakjang-layout.ts'
import {campusB1} from '../src/ku-campus-layout.ts'
import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {createServer} from 'vite'
import {futureSunken, sunkenLevel, futureParkedBikes,futureArcade,kuFutureFrontPoint as frontPoint,kuFutureEntranceGrade,futurePlazaPoint as point, futureSteps, futureStairBase, futureStairRun, futureGlass, futurePlazaFloor} from '../src/ku-future-front-layout.ts'

test('SK Future Hall plaza has a walkable staircase, closed glazing and a recessed entrance', async context=>{
  const server=await createServer({configFile:false,optimizeDeps:{noDiscovery:true},
    server:{middlewareMode:true,ws:false,watch:null},appType:'custom'})
  context.after(()=>server.close())
  const {Geography}=await server.ssrLoadModule('/src/geo.ts')
  const {StreetMotion}=await server.ssrLoadModule('/src/street-motion.ts')
  const {streetLamps}=await server.ssrLoadModule('/src/street-lamps.ts')
  const data=JSON.parse(readFileSync(new URL('../public/world/korea-university.json',import.meta.url),'utf8'))
  const geo=new Geography(data),motion=new StreetMotion(geo,streetLamps(geo))
  const terrain=(x,z)=>geo.meshHeight(x,z)
  const start=(u,d)=>{
    const p=point(u,d)
    const pose=motion.place(...p,terrain(...p),0,'walk')
    assert.ok(pose)
    return pose
  }
  const walk=(pose,u,d,project=point)=>{
    const [x,z]=project(u,d)
    const angle=Math.atan2(x-pose.x,z-pose.z)
    const length=Math.hypot(x-pose.x,z-pose.z),count=Math.ceil(length/.11)
    for(let i=0;i<count;i++) pose=motion.move({...pose,angle},length/count,0,'walk')
    assert.ok(Math.hypot(x-pose.x,z-pose.z)<.03,`missed u=${u} d=${d} at ${pose.x},${pose.z}, y=${pose.y}`)
    return pose
  }
  const entry=frontPoint(48,15.9)
  let pedestrian=motion.place(...entry,terrain(...entry),0,'walk')
  for(const [u,d] of [[73.2,15.9],[73.2,4.57],[45.55,4.57],[45.55,2.6],[45.55,4.57],
    [73.2,4.57],[73.2,15.9],[48,15.9],[41.4,15.9],[48,15.9]]) {
    pedestrian=walk(pedestrian,u,d,frontPoint)
    assert.ok(Math.abs(pedestrian.y-terrain(...frontPoint(u,d))-.302)<.02)
  }
  for(const u of [48,64,80]) {
    const p=frontPoint(u,14.62)
    assert.ok(geo.hitsBuilding(...p,terrain(...p)+.3,.22,1.8))
  }
  for(const [u,d] of [[53.7,18.6],[61,22.2],[51,17.9],[74,24.2]]) {
    const p=frontPoint(u,d)
    assert.ok(geo.hitsBuilding(...p,terrain(...p)+.32,.22,1.8))
  }
  const ramp=dakjangPoint(44.8,6)
  const rampY=terrain(...ramp)+dakjangExitLift(6)
  assert.ok(Math.abs(motion.place(...ramp,rampY,0,'walk').y-rampY)<.02)
  const {low,high,count,rise}=futureSteps
  const base=futureStairBase(terrain)
  let pose=start(low+1,13)
  for(let i=0;i<count;i++) {
    pose=walk(pose,low-(i+.5)*futureStairRun,13)
    assert.ok(Math.abs(pose.y-base-(i+1)*rise)<.02,`tread ${i}: ${pose.y-base}`)
  }
  pose=walk(pose,high-1,13)
  walk(pose,low+1,13)
  const {door,front,portal}=futureGlass
  const inside=walk(start(door,16.7),door,front+.56)
  assert.ok(Math.abs(inside.y-futurePlazaFloor(terrain))<.03)
  assert.ok(geo.hitsBuilding(...point(door,front),inside.y,.22,1.8))
  assert.ok(geo.hitsBuilding(...point(door+1.63,portal-.15),inside.y,.22,1.8))
  walk(inside,door,16.7)

  const {bay,end,height,run,rise:arcadeRise,steps}=futureArcade
  const grade=kuFutureEntranceGrade(terrain)
  assert.ok(geo.hitsBuilding(...point(20,6.92),terrain(...point(20,6.92)),.22,1.8))
  assert.ok(!geo.hitsBuilding(...point(20.66,7.52),terrain(...point(20.66,7.52)),.22,1.8))
  const rack=point(28,5),ground=terrain(...rack)
  assert.ok(geo.hitsBuilding(...rack,ground,.22,1.8))
  assert.ok(!geo.hitsBuilding(...rack,ground+2.6,.22,1.8))
  assert.ok(geo.hitsBuilding(...point(21.55,9),ground,.22,1.8))
  for(const [u,d] of futureParkedBikes) assert.ok(geo.hitsBuilding(...point(u,d),ground,.22,1.8))
  pose=walk(start(19,13.1),32.65,13.1)
  pose=walk(pose,-6,-3,frontPoint)
  for(let i=steps-1;i>=0;i--) {
    pose=walk(pose,(.5-i)*run,-3,frontPoint)
    assert.ok(Math.abs(pose.y-grade-height+i*arcadeRise)<.02,`arcade tread ${i} at ${pose.y}`)
  }
  for(let i=0;i<=Math.round(end/bay);i++)
    assert.ok(geo.hitsBuilding(...frontPoint(i*bay,-.4),pose.y,.22,1.8))
  const exit=end-bay/2
  for(const [u,d] of [[exit,-3],[exit,4],[44.67,4],[44.67,-1],[44.67,4],[exit,4],[exit,-3],[-6,-3]])
    pose=walk(pose,u,d,frontPoint)

  const {left,split,top,turn,foot,upper,lower,base:bottom}=futureSunken
  assert.equal(bottom,campusB1)
  const path=[]
  for(let i=0;i<upper;i++) path.push([(left+split)/2,top-(i+.5)*(top-turn)/upper,i+1])
  path.push([(left+split)/2,2.8,upper])
  for(let i=0;i<lower;i++) path.push([split+(i+.5)*(foot-split)/lower,2.8,upper+i+1])
  pose=start(18.58,12)
  const traverse=([u,d,step])=>{
    pose=walk(pose,u,d)
    assert.ok(Math.abs(pose.y-sunkenLevel(step,terrain))<.01,`step ${step} at ${pose.y}`)
  }
  path.forEach(traverse)
  for(const [u,d] of [[24.32,2.8],[24.32,5.3],[22.55,5.3],[22.55,6.42]])
    pose=walk(pose,u,d)
  assert.ok(Math.abs(pose.y-bottom)<.01)
  for(const [u,d] of [[22.55,6.83],[20.08,5.3],[22.4,3.9],[24.98,4.31]])
    assert.ok(geo.hitsBuilding(...point(u,d),bottom,.22,1.8))
  pose=walk(pose,24.32,5.3)
  pose=walk(pose,24.32,2.8)
  path.reverse().forEach(traverse)
  walk(pose,18.58,12)
})
