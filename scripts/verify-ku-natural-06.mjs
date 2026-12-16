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
const at=([x,z],y=geo.rawHeight(x,z))=>motion.place(x,z,y,0,'walk')
function roundtrip(points,y,maxStep=.48){
  let pos=at(points[0],y)
  assert.ok(pos,'start '+points[0])
  const start=pos.y
  let worst=0,total=0
  for(const [x,z] of [...points.slice(1),...points.slice(0,-1).reverse()]){
    const dx=x-pos.x,dz=z-pos.z,angle=Math.atan2(dx,dz)
    const len=Math.hypot(dx,dz),n=Math.ceil(len/.22)
    total+=len
    for(let j=0;j<n;j++){
      const next=motion.move({...pos,angle},len/n,0,'walk')
      assert.ok(!next.blocked,'blocked '+[pos.x,pos.z,pos.y]+' toward '+[x,z])
      worst=Math.max(worst,Math.abs(next.y-pos.y))
      pos=next
    }
    assert.ok(Math.hypot(x-pos.x,z-pos.z)<.001)
  }
  assert.ok(Math.abs(pos.y-start)<.05)
  assert.ok(worst<maxStep,'height change '+worst)
  console.log('walk',points[0],points.at(-1),{metres:+total.toFixed(2),maxStep:+worst.toFixed(3)})
}
const {lots,zone}=await server.ssrLoadModule('/src/ku-natural-06.ts')
test('06 replaces only the surveyed unnamed parcels and blocks the new interiors',()=>{
 const removed=data.buildings.filter(zone.replaces)
 assert.equal(removed.length,47)
 assert.equal(lots.length,70)
 assert.ok(removed.every(b=>!b[4]))
 for(const {a,depth} of lots){
  for(const [u,v] of [[a.length/2,-depth/2],[.2,-depth+.2],[a.length-.2,-depth+.2]]){
   const [x,z]=a.at(u,v)
   assert.ok(zone.blocks(x,z,geo.meshHeight(x,z),.2,1.8),'interior '+[x,z])
  }
 }
})
// Exercise the actual vehicle footprint and front/rear axle support.
// Orient at each mapped vertex, then traverse the segment in drive mode.
function drive(points){
 const [[x,z],[x1,z1]]=points
 const angle=Math.atan2(x1-x,z1-z)
 let pos=motion.place(x,z,geo.rawHeight(x,z),angle,'drive')
 assert.ok(pos,'drive start '+[x,z])
 pos.angle=angle
 for(const [u,v] of points.slice(1)){
  const heading=Math.atan2(u-pos.x,v-pos.z),delta=heading-pos.angle
  const turn=motion.move(pos,0,Math.atan2(Math.sin(delta),Math.cos(delta)),'drive')
  assert.ok(!turn.blocked,'turn '+[pos.x,pos.z])
  pos=motion.move(turn,Math.hypot(u-pos.x,v-pos.z),0,'drive')
  assert.ok(!pos.blocked,'drive '+[pos.x,pos.z]+' toward '+[u,v])
  assert.ok(Math.hypot(u-pos.x,v-pos.z)<.001)
 }
}
// Stop at the last complete junction before clipped survey edges.
for(const id of [167,168,171,289,290,291,1228,1277]){
 const road=data.roads[id]
 const p=road[6].flatMap((x,i)=>i%2?[]:[[x,road[6][i+1]]])
 if(id===171){
  // Approach the last house, keeping room for the axles at the map cut.
  const end=p.at(-1),before=p.at(-2)
  p[p.length-1]=end.map((v,i)=>v+.09*(before[i]-v))
 }else if(id===290||id===291)p.pop()
 test('06 '+road[5]+' '+id+' both ways',()=>roundtrip(p))
 const vehiclePath=p.slice()
 // F's temporary pedestrian stairs end on the surveyed axis. Pass
 // beside that landing rather than driving through the pedestrian strip.
 if(id===289){
  const s=Math.hypot(25.9,34.8)
  const pass=(u,v)=>[-721.2+(25.9*u+34.8*v)/s,887+(-34.8*u+25.9*v)/s]
  vehiclePath.splice(5,0,pass(6,2.2),pass(15,2.2))
 }
 for(const route of [vehiclePath,[...vehiclePath].reverse()])test('drive '+id+' from '+route[0],()=>drive(route))
}

test('06 leaves clearance for cars down both street axes and the side lane',()=>{
 for(const id of [167,168,171,289,290,291,1088,1228,1273,1277]){
  const p=data.roads[id][6]
  for(let i=2;i<p.length;i+=2){
   const dx=p[i]-p[i-2],dz=p[i+1]-p[i-1],n=Math.ceil(Math.hypot(dx,dz)/.2)
   for(let j=0;j<=n;j++){
    const x=p[i-2]+dx*j/n,z=p[i-1]+dz*j/n
    assert.ok(!zone.blocks(x,z,geo.meshHeight(x,z),1.2,2),id+' at '+[x,z])
   }
  }
 }
})

test('06 Bomun stair landings and grade both ways',()=>{
 const point=(s,d)=>[-1035.6+(21.2*s+9.7*d)/Math.hypot(21.2,9.7),724.4+(21.2*d-9.7*s)/Math.hypot(21.2,9.7)]
 roundtrip([point(.5,2),point(21,2)],undefined,.25)
 roundtrip([point(.5,-.8),point(21,-.8)],undefined,.14)
})

test('06 leaves the temporary student detour open to walkers only',async()=>{
 const {rearWalk}=await server.ssrLoadModule('/src/ku-sci-f-access.ts')
 const leg=rearWalk.slice(-4)
 roundtrip([leg.slice(0,2),leg.slice(2)])
 const [x,z]=leg.slice(2)
 assert.equal(motion.place(x,z,geo.meshHeight(x,z),0,'drive'),undefined)
})
test('06 recessed garages allow the opening and stop at the rear wall',()=>{
 for(const {a,entry} of lots)if(entry==='porch'){
  for(const [u,v,solid] of [[4.6,-2,false],[4.6,-4,true],[2.75,.3,true],[6.6,.3,true]]){
   const [x,z]=a.at(u,v)
   assert.equal(zone.blocks(x,z,geo.meshHeight(x,z),.22,1.8),solid,JSON.stringify([x,z]))
  }
 }
})

test('06 keeps the simulated traffic lanes clear of house walls and posts',async()=>{
 const {makeTrafficNetwork,lanePoint}=await server.ssrLoadModule('/src/traffic-network.ts')
 const {playerVehicleSpec}=await server.ssrLoadModule('/src/vehicle-catalog.ts')
 const roads=new Set(['보문로22길','보문로18길','안암로9길','안암로9가길','안암로9나길','고려대로16길'])
 let samples=0
 for(const edge of makeTrafficNetwork(geo).edges){
  if(!roads.has(edge.segment.road[5]))continue
  for(const i of edge.lanes.keys()){
   const steps=Math.ceil(edge.length/.2)
   for(let j=0;j<=steps;j++){
    const [x,z]=lanePoint(edge,i,edge.length*j/steps)
    assert.ok(!zone.blocks(x,z,geo.meshHeight(x,z),playerVehicleSpec.width/2,playerVehicleSpec.height),edge.id+' near '+[x,z])
    samples++
   }
  }
 }
 assert.ok(samples>10000)
 console.log('traffic lane samples',samples)
})

test('06 Bomun 22-gil shutter, stair, open parking and garden entrance',()=>{
 const east=lots.find(({a})=>Math.abs(a.x+1039.71)<.1&&Math.abs(a.z-705.36)<.1)
 const west=lots.find(({a})=>Math.abs(a.x+1044.82)<.1&&Math.abs(a.z-714.28)<.1)
 assert.ok(east&&west)
 for(const [lot,u,v,solid] of [[east,1.6,0,true],[east,7,.1,true],[east,10,-2,false],[east,10,-4,true],
   [west,3,.9,true],[west,9,.7,false],[west,9,0,true]]){
  const [x,z]=lot.a.at(u,v)
  assert.equal(zone.blocks(x,z,geo.meshHeight(x,z),.2,1.8),solid,JSON.stringify([u,v]))
 }
})

test('06 keeps the school-zone paving close to the road grade across both lanes',()=>{
 const len=Math.hypot(34.8,89.4)
 const elevation=(s,d)=>geo.meshHeight(-1065.8+(34.8*s-89.4*d)/len,772.6+(89.4*s+34.8*d)/len)
 let worst=0
 for(let s=21;s<=95;s+=.25)worst=Math.max(worst,Math.abs(elevation(s,2)-elevation(s,-2)))
 console.log('school zone maximum 4m crossfall',worst)
 assert.ok(worst<.18)
})

test('06 corner piloti leaves the side opening between the two support piers',()=>{
 const {a}=lots.find(({a})=>Math.abs(a.x+1040.42)<.1&&Math.abs(a.z-849.64)<.1)
 for(const [u,v,solid] of [[.1,-.2,true],[.1,-1.8,false],[1.46,0,false],[2.76,-.2,true],[2.76,-2,false],[1.46,-4,true]]){
  const [x,z]=a.at(u,v)
  assert.equal(zone.blocks(x,z,geo.meshHeight(x,z),.2,1.8),solid,JSON.stringify([u,v]))
 }
})

test('06 raised lane over 14-gil supports both axles, with clearance below the parapet',()=>{
 const len=Math.hypot(72,13.7)
 const atLane=(u,v)=>[-1037.4+(72*u-13.7*v)/len,388.2+(13.7*u+72*v)/len]
 const surface=(u,v,mode)=>{
  const [x,z]=atLane(u,v)
  return geo.surfaceHeight(x,z,geo.rawHeight(x,z),mode)
 }
 let crossfall=0
 for(let v=0;v<=36;v+=.25){
  const [x,z]=atLane(-3,v)
  assert.ok(zone.blocks(x,z,geo.meshHeight(x,z),.21,1.8))
  for(const mode of ['walk','drive']){
   crossfall=Math.max(crossfall,Math.abs(surface(-2,v,mode)-surface(2,v,mode)))
   assert.ok(!zone.blocks(...atLane(0,v),surface(0,v,mode),1.2,2))
  }
 }
 console.log('16-gil maximum 4m crossfall',crossfall)
 assert.ok(crossfall<.23)
 const parallel=[[-1054.5,444.6],[-1053.8,437.3],[-1045.6,377.7]]
 roundtrip(parallel)
 drive(parallel)
 drive([...parallel].reverse())
})
