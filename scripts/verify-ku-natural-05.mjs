import {after,test} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {createServer} from 'vite'

const server=await createServer({configFile:false,optimizeDeps:{noDiscovery:true},
  server:{middlewareMode:true,ws:false,watch:null},appType:'custom'})
after(()=>server.close())
const {Geography}=await server.ssrLoadModule('/src/geo.ts')
const {StreetMotion}=await server.ssrLoadModule('/src/street-motion.ts')
const {streetLamps}=await server.ssrLoadModule('/src/street-lamps.ts')
const read=file=>JSON.parse(readFileSync(new URL('../'+file,import.meta.url),'utf8'))
const data=read('public/world/korea-university.json')
const geo=new Geography(data),motion=new StreetMotion(geo,streetLamps(geo))
function traverse(points){
  const [x,z]=points[0]
  let pose=motion.place(x,z,geo.meshHeight(x,z),0,'walk')
  assert.ok(pose,'start '+[x,z])
  let peak=0
  for(const [toX,toZ] of points.slice(1)){
    const dx=toX-pose.x,dz=toZ-pose.z,length=Math.hypot(dx,dz)
    const angle=Math.atan2(dx,dz),steps=Math.ceil(length/.16)
    for(let i=0;i<steps;i++){
      const next=motion.move({...pose,angle},length/steps,0,'walk')
      const at=[next.x,next.y,next.z]
      assert.ok(!next.blocked,'blocked '+at)
      peak=Math.max(peak,Math.abs(next.y-pose.y))
      assert.ok(peak<.26,'step '+peak+' at '+at)
      pose=next
    }
    assert.ok(Math.hypot(pose.x-toX,pose.z-toZ)<.001,'drift '+[pose.x,pose.z])
  }
  return peak
}
const {hospital}=await server.ssrLoadModule('/src/ku-natural-05.ts')
test('original survey and duplicate shell are replaced together',()=>{
  assert.deepEqual(data.buildings.flatMap((b,i)=>hospital.replaces(b)?[i]:[]),[11,26,247,556,557,563,565,1008])
  for(const [x,z] of [[-737,332],[-918,357],[-672,402],[-870,343]])
    assert.ok(geo.hitsBuilding(x,z,geo.meshHeight(x,z),.22,1.8))
  assert.equal(hospital.blocks(-715,309,48,.22,1.8),false)
  assert.equal(hospital.blocks(-715,309,56,.22,1.8),true)
})
const paths={
  road:[[-594,380.1],[-606,378.5],[-655,380.7],[-691,382.55],[-715.6,386.1],[-766.2,384],[-883.5,385],[-906.6,383],[-946.3,381.7],[-965.4,401.9],[-996.1,396.1]],
  north:[[-601,368],[-626,369],[-650,371],[-683,372],[-704,372],[-720,374],[-745,375],[-770,375],[-790,375],[-853,375],[-883,373],[-895,370],[-914,370],[-946,364],[-971,359]],
  south:[[-612,394.49],[-621,395],[-636,394.3],[-660,394.6],[-696,399],[-710,400],[-719,398.8],[-729,395.4],[-746,395.5],[-783,395.8],[-812,396],[-837,397.4],[-870,397.9],[-883,398],[-895,396.8],[-912,394.5],[-927,393.3],[-940,392]],
  hospital:[[-719,398.8],[-719.9,374],[-714,363],[-715.5,342.3],[-713.5,333.3],[-711.4,329.7],[-700.7,315.4]],
  outbound:[[-722.6,333.3],[-721.3,328.7],[-717.1,321.8],[-708.8,312],[-699.2,302.4],[-690.6,292.4],[-678.2,277.4]],
  pharmacy:[[-906.6,385],[-905.2,369.6],[-902.9,350],[-902.3,331.9]],
  ramp:[[-761.2,370.4],[-761.3,368.1],[-773.1,368.1],[-773.2,365.6],[-761.7,365.5],[-762.1,363],[-770.4,363.3],[-770.4,362.3],[-765,355.9]]
}
for(const [name,p] of Object.entries(paths))test(name+' round trip',()=>traverse([...p,...p.slice(0,-1).reverse()]))

test('worker survey keeps a single copy of each new ginkgo',async()=>{
  const {avenueTrees}=await server.ssrLoadModule('/src/ku-natural-05-road.ts')
  assert.ok(avenueTrees(data.points).length>20)
  assert.deepEqual(avenueTrees(geo.data.points),[])
})

test('through vehicles clear the median on both sides',()=>{
  for(const sign of [1,-1]){
    const x=sign===1?-872:-781,z=387.5+sign*3.2
    const angle=sign*Math.PI/2
    let pose=motion.place(x,z,geo.meshHeight(x,z),angle,'drive')
    assert.ok(pose)
    for(let i=0;i<455;i++){
      pose=motion.move({...pose,angle},.2,0,'drive')
      assert.ok(!pose.blocked,'vehicle blocked at '+[pose.x,pose.z])
    }
    assert.ok(Math.abs(pose.x-x-sign*91)<.01)
  }
  assert.ok(hospital.blocks(-817,387.35,42,.22,1.8))
})
