import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { after, test } from 'node:test'
import { fileURLToPath } from 'node:url'
import { createServer } from 'vite'

const root=fileURLToPath(new URL('../',import.meta.url))
const vite=await createServer({root,configFile:false,server:{middlewareMode:true,ws:false},appType:'custom'})
after(()=>vite.close())

const {StreetMotion}=await vite.ssrLoadModule('/src/street-motion.ts')
const {Geography}=await vite.ssrLoadModule('/src/geo.ts')
const {campusWorld,campusHeading}=await vite.ssrLoadModule('/src/ku-campus-layout.ts')
const {streetLamps}=await vite.ssrLoadModule('/src/street-lamps.ts')
const campus=new Geography(JSON.parse(readFileSync(new URL('../public/world/korea-university.json',import.meta.url),'utf8')))
const {fountain,bollards}=await vite.ssrLoadModule('/src/ku-plaza-fountain-layout.ts')
const {addPlazaFountain}=await vite.ssrLoadModule('/src/ku-plaza-fountain.ts')
const {Group}=await import('three')
const point=(u,v)=>campusWorld(fountain.u+u,fountain.v+v)
const level=fountain.grade+fountain.lift

test('KU plaza fountain level deck, stone posts and entrances',()=>{
  const motion=new StreetMotion(campus,streetLamps(campus))
  for(const {u,v} of bollards){
    const [x,z]=point(u,v)
    assert.equal(campus.meshHeight(x,z),fountain.grade)
    assert.equal(motion.place(x,z,level,campusHeading,'walk'),undefined)
  }
  const [x,z]=point(0,0)
  assert.equal(campus.surfaceHeight(x,z,fountain.grade),level)
  assert.equal(motion.place(x,z,level,campusHeading,'drive'),undefined)
  const [a,b]=point(0,-3)
  const pose={x:a,y:level,z:b,angle:campusHeading}
  assert.ok(motion.move(pose,6,0,'walk').travelled>5.99)
  motion.fountainLit=true
  assert.ok(motion.move(pose,6,0,'walk').blocked)
  const [footX,footZ]=point(7.26*Math.sin(Math.PI/8),7.26*Math.cos(Math.PI/8))
  assert.equal(motion.place(footX,footZ,level,campusHeading,'walk'),undefined)
  const [p,q]=point(.86,-9.5)
  assert.ok(motion.move({x:p,y:level,z:q,angle:campusHeading},4,0,'walk').travelled>3.99)
})

test('KU plaza fountain switches between jets and lights and releases its meshes',()=>{
  const parent=new Group()
  const scene=addPlazaFountain(parent)
  const root=parent.children[0]
  const [x,z]=point(0,0)
  for(const night of [false,true,false]){
    scene.advance(8,night,x,z)
    const visible=[]
    root.traverseVisible(item=>{if(item.isPoints)visible.push(item)})
    assert.equal(visible.length,1)
    assert.equal(visible[0].parent===root,!night)
    assert.equal(visible[0].material.uniforms.time.value,8)
  }
  scene.advance(10,false,x+500,z)
  assert.equal(root.visible,false)
  scene.dispose()
  assert.equal(parent.children.length,0)
})

test('Central Plaza anniversary plan keeps 47 seats off the main walks and the B1 concourse',async()=>{
  const {plazaBenches,plazaGardenBlocks,gardenLift}=await vite.ssrLoadModule('/src/ku-plaza-garden-layout.ts')
  assert.deepEqual(plazaBenches.map(p=>p.id),Array.from({length:47},(_,i)=>i+1))
  for(const {id,u,v} of plazaBenches){
    const [x,z]=campusWorld(u,v)
    const h=campus.meshHeight(x,z)
    assert.ok(campus.hitsBuilding(x,z,h+.267,.22,1.8),'seat '+id)
  }
  for(const u of [-35,-21.5,21.5,30.6,38]){
    for(let v=62;v<116;v+=.5)assert.equal(plazaGardenBlocks(u,v,.23),false)
  }
  const [x,z]=campusWorld(-25,75)
  const h=campus.meshHeight(x,z)
  for(const [u,v] of [[-30.5,78],[-26,86],[-30.5,94],[-26,102]]){
    assert.equal(plazaGardenBlocks(u,v,.23),false)
    assert.equal(gardenLift(u,v),gardenLift(-35,v))
  }
  assert.equal(campus.surfaceHeight(x,z,h,'walk'),h+.242)
  const {campusWalk,campusB1,centralConcourse}=await vite.ssrLoadModule('/src/ku-campus-layout.ts')
  const [a,b]=campusWorld(-25,(centralConcourse[1]+centralConcourse[3])/2)
  const below=campusWalk(a,b,campusB1,(x,z)=>campus.meshHeight(x,z),'중앙광장 지하')
  assert.equal(below?.y,campusB1)
  assert.equal(campusWalk(a,b,campus.meshHeight(a,b),(x,z)=>campus.meshHeight(x,z),''),undefined)
})
