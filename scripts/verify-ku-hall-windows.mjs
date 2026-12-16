import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {test,after} from 'node:test'
import {createServer} from 'vite'
const server=await createServer({configFile:false,server:{middlewareMode:true,hmr:false,watch:null},optimizeDeps:{noDiscovery:true}})
after(()=>server.close())
const load=name=>server.ssrLoadModule('/src/'+name+'.ts')
const {hallStoreys}=await load('ku-hall-windows')
const {Geography}=await load('geo')
const {GeometryBatch}=await load('meshes')
const {kuMainHall}=await load('ku-main-hall')
const {campusLocal}=await load('ku-campus-layout')
const data=JSON.parse(readFileSync(new URL('../public/world/korea-university.json',import.meta.url)))
const hall=data.buildings.find(b=>b[4]==='본관')

test('Front bays follow the observed sash counts and the alternating tower arches',()=>{
  for(const w of [19.83,21.65]){
    const rows=hallStoreys(w,'wing')
    for(const row of rows)assert.deepEqual(row.bays.map(b=>b.count),[1,2,3,2,1])
    assert.deepEqual(rows.map(r=>r.bays.every(b=>b.arch)),[false,true,false])
  }
  for(const w of [13.24,11.4]){
    const rows=hallStoreys(w,'gable')
    assert.deepEqual(rows.map(r=>r.bays.map(b=>b.count)),[[5],[1,3,1],[4]])
    assert.deepEqual(rows[1].bays.map(b=>b.arch),[false,true,false])
  }
  assert.deepEqual(hallStoreys(8.52,'tower').map(r=>r.bays.map(b=>b.arch)),
    [[false,false],[true,true],[false,false],[true,true]])
})

test('Recessed glazing on the actual mesh includes both attic triplets',()=>{
  const batch=new GeometryBatch()
  kuMainHall(batch,new Geography(data),hall)
  assert.ok(batch.positions.every(Number.isFinite) && batch.normals.every(Number.isFinite))
  // Measure the glass planes in the campus grid, independent of the bay generator.
  const faces=[[-40.49,-27.24,203.88,203.82,17],[-27.26,-7.42,207.93,207.84,27],
    [-7.42,1.1,206.41,206.41,16],[1.1,22.75,207.8,207.71,27],[22.77,34.17,202.4,202.31,17]]
  for(const [l,r,a,b,count] of faces){
    let vertices=0
    for(let i=0;i<batch.details.length;i+=2){
      if(batch.details[i]!==22||batch.details[i+1]!==.12)continue
      const j=i*1.5
      const [u,v]=campusLocal(batch.positions[j],batch.positions[j+2])
      if(u<l||u>r)continue
      const depth=v-(a+(b-a)*(u-l)/(r-l))
      if(depth>.20 && depth<.34)vertices++
    }
    assert.equal(vertices,count*4,'glass at '+l)
  }
})
