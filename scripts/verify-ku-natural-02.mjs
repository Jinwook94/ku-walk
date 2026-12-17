import {test,after} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {createServer} from 'vite'

const server=await createServer({configFile:false,optimizeDeps:{noDiscovery:true},
  server:{middlewareMode:true,ws:false,watch:null},appType:'custom'})
after(()=>server.close())
const {Geography}=await server.ssrLoadModule('/src/geo.ts')
const {StreetMotion}=await server.ssrLoadModule('/src/street-motion.ts')
const {streetLamps}=await server.ssrLoadModule('/src/street-lamps.ts')
const data=JSON.parse(readFileSync(new URL('../public/world/korea-university.json',import.meta.url),'utf8'))
const geo=new Geography(data),motion=new StreetMotion(geo,streetLamps(geo))
const at=([x,z])=>motion.place(x,z,geo.rawHeight(x,z),0,'walk')
function walk(points){
  let pos=at(points[0])
  assert.ok(pos,'start '+points[0])
  for(const [x,z] of points.slice(1)){
    const {x:a,z:b}=pos,angle=Math.atan2(x-a,z-b)
    const n=Math.ceil(Math.hypot(x-a,z-b)/.21)
    for(let i=1;i<=n;i++){
      const next=motion.move({...pos,angle},Math.hypot(x-a,z-b)/n,0,'walk')
      assert.ok(!next.blocked&&Math.hypot(next.x-a-(x-a)*i/n,next.z-b-(z-b)*i/n)<1e-4,
        'stopped at '+[next.x,next.z,next.y]+' toward '+[x,z])
      assert.ok(Math.abs(next.y-pos.y)<.45,'height '+[pos.y,next.y,next.x,next.z])
      pos=next
    }
  }
}
const {zone}=await server.ssrLoadModule('/src/ku-natural-02.ts')
const {lots}=await server.ssrLoadModule('/src/ku-natural-02-layout.ts')
test('only the unnamed blocks inside the fork are retired',()=>{
  assert.deepEqual(data.buildings.flatMap((b,i)=>zone.replaces(b)?[i]:[]),[841,842,844,845,846,870,871])
})
test('convex walls face out, all centres solid',()=>{
  for(const {ring} of lots){
    const x=ring.reduce((s,p)=>s+p[0],0)/ring.length,z=ring.reduce((s,p)=>s+p[1],0)/ring.length
    assert.ok(zone.blocks(x,z,0,.2,2))
    ring.forEach(([a,b],i)=>{
      const [c,d]=ring[(i+1)%ring.length]
      for(const [u,v] of ring)assert.ok((c-a)*(v-b)-(d-b)*(u-a)>=-1e-6,String(ring))
    })
  }
})
const fork=[-593.3,700.9]
for(const [name,points] of Object.entries({
  // Follow sidewalk 631 and road 244 into the fork before turning north on 49.
  // Reversing 244 would shortcut through the shops on the way to the gate.
  'Anam-ro to Nobel Plaza (201 m)':[
    [-536.5,724],[-536,736.3],[-549.7,742.8],[-555.1,731.9],[-555.2,731.8],fork,
    [-587.7,679.3],[-587.5,673.7],[-613.7,666.1],[-624.6,672.1],[-651.5,686.9],[-661,692.1],[-664.4,692.8],
  ],
  north:[[-587.5,673.7],[-587.7,679.3],fork],
  west:[fork,[-607.3,689.9],[-610.4,686.1]],
  south:[fork,[-623.6,749.2]],
  east:[fork,[-555.2,731.8],[-555.1,731.9]],
}))test(name+' round trip',()=>walk([...points,...points.slice(0,-1).reverse()]))

test('street frontage clearances and non-overlapping parcels',()=>{
  const separates=(a,b)=>a.some(([x,z],i)=>{
    const [u,v]=a[(i+1)%a.length]
    return b.every(([p,q])=>(u-x)*(q-z)-(v-z)*(p-x)<=0)
  })
  for(const [i,a] of lots.entries())for(const b of lots.slice(i+1)){
    assert.ok(separates(a.ring,b.ring)||separates(b.ring,a.ring),String(a.ring)+' / '+b.ring)
  }
})
test('M01 first line of sight reaches #846',()=>{
  const angle=169*Math.PI/180
  for(let d=0;d<26;d+=.1)assert.equal(zone.blocks(-612.2+Math.sin(angle)*d,668.5-Math.cos(angle)*d,0,0,1.8),false,String(d))
  assert.ok(zone.blocks(-606.75,696.47,0,0,1.8))
})
// At the mouth the long axis must turn east before passing the existing
// Anam-ro 75 corner (-555.9,730.1). The pedestrian line above stays straight.
for(const [start,end] of [
  [fork,[-587.7,679.3]],[fork,[-619.6,742.8]],[fork,[-607.3,689.9]],
  [fork,[-565,723.85]],[[-565,723.85],[-558.6,731.3]],[[-558.6,731.3],[-555.2,731.8]],
]){
  test('vehicle footprint both ways to '+end,()=>{
    const angle=Math.atan2(end[0]-start[0],end[1]-start[1])
    for(let j=0;j<=80;j++){
      const [x,z]=start.map((a,k)=>a+(end[k]-a)*j/80)
      for(const yaw of [angle,angle+Math.PI])assert.ok(motion.place(x,z,geo.rawHeight(x,z),yaw,'drive'),String([x,z]))
    }
  })
}
