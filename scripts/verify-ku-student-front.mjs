import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { createServer } from 'vite'
import { studentUnionBoards, studentUnionLamps, studentUnionOutside as at,
  studentUnionSaplings, studentUnionPiers } from '../src/ku-student-union-forecourt.ts'

test('Student Union crossing, stairs and transparent lobby lead to Routine Coffee in both directions',async context=>{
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
  for(const {u,v} of [...studentUnionBoards,...studentUnionLamps,...studentUnionSaplings,...studentUnionPiers.map(u=>({u,v:.49}))]) {
    const [x,z]=at(u,v)
    assert.ok(geo.hitsBuilding(x,z,geo.meshHeight(x,z),.22,1.8),`missing fixture at ${u},${v}`)
  }
  const route=[[0,19],[0,9.1],[0,3.5],[0,-4.63],[-3.73,-4.63],[-3.73,-5.67]].map(([u,v])=>at(u,v))
  let pose=motion.place(...route[0],geo.meshHeight(...route[0]),0,'walk')
  assert.ok(pose)
  for(const [x,z] of [...route.slice(1),...route.slice(0,-1).reverse()]) {
    const angle=Math.atan2(x-pose.x,z-pose.z)
    const length=Math.hypot(x-pose.x,z-pose.z),steps=Math.ceil(length/.12)
    for(let i=0;i<steps;i++) pose=motion.move({...pose,angle},length/steps,0,'walk')
    assert.ok(Math.hypot(x-pose.x,z-pose.z)<.04,`missed ${x},${z} at ${pose.x},${pose.z}`)
  }
  const {studentUnionCrossing}=await server.ssrLoadModule('/src/ku-student-union-street.ts')
  const {kuRoadPaint,kuRoadAsphalt}=await server.ssrLoadModule('/src/ku-street-materials.ts')
  const layers=[]
  studentUnionCrossing((points,y,color,kind)=>layers.push({points,y,kind}))
  const street=layers.find(p=>p.kind===kuRoadAsphalt)
  assert.ok(street.y>.11+.065,'red pavement hidden under default road')
  const stripes=layers.filter(p=>p.kind===kuRoadPaint)
  assert.equal(stripes.length,8)
  assert.ok(stripes.every(p=>p.y>street.y))
  const {studentUnionFront}=await server.ssrLoadModule('/src/ku-student-union-front.ts')
  const opaque=[],glazing=[]
  const capture=list=>({quad:(a,b,c,d,color,normal,kind)=>list.push({points:[a,b,c,d],kind})})
  studentUnionFront(capture(opaque),capture(glazing),0,19.7,0)
  const [ox,oz]=at(0,0),[ex,ez]=at(1,0)
  const across=([x,,z])=>(x-ox)*(ex-ox)+(z-oz)*(ez-oz)
  const panes=glazing.filter(({kind,points})=>kind===38 && points.some(p=>p[1]<1.8))
  assert.ok(panes.some(({points})=>points.some(p=>across(p)<-4)))
  assert.ok(panes.some(({points})=>points.some(p=>across(p)>4)))
  for(const {points} of [...panes,...opaque]) {
    if(points.every(p=>p[1]>=2.2)) continue
    assert.ok(points.every(p=>across(p)<-.80)||points.every(p=>across(p)>.80),'mesh obstructs the lobby opening')
  }
})
