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
const {scienceObservations,sciencePlaces}=await server.ssrLoadModule('/src/anam-places.ts')
const {rearWalk,worksRing,scienceMapRoads}=await server.ssrLoadModule('/src/ku-sci-f-access.ts')
const {ringContains}=await server.ssrLoadModule('/src/geo.ts')
const {scienceZones,scienceFallbacks}=await server.ssrLoadModule('/src/ku-sci.ts')
const { point: squarePoint } = await server.ssrLoadModule('/src/ku-sci-c-layout.ts')
const read=name=>JSON.parse(readFileSync(new URL('../docs/ku-science/'+name+'.json',import.meta.url)))
const at=(x,z,a=0,mode='walk')=>motion.place(x,z,geo.rawHeight(x,z),a,mode)
function walk(points){
  let pos=at(...points[0])
  assert.ok(pos,'start '+points[0])
  for(const [x,z] of points.slice(1)){
    const angle=Math.atan2(x-pos.x,z-pos.z)
    const next=motion.move({...pos,angle},Math.hypot(x-pos.x,z-pos.z),0,'walk')
    assert.ok(!next.blocked&&Math.hypot(next.x-x,next.z-z)<1e-5,
      'stopped at '+[next.x,next.z]+' toward '+[x,z])
    assert.ok(Number.isFinite(next.y))
    pos=next
  }
}
function both(points){walk(points);walk(points.slice().reverse())}

test('60 original cameras and public placements',()=>{
  const photos=scienceObservations(true),starts=scienceObservations()
  assert.equal(Object.keys(photos).length,60)
  for(const {key,view,camera,pitch} of read('views')){
    assert.deepEqual(photos[view].camera,camera)
    assert.equal(photos[view].pitch,pitch)
    const alt=read('alternatives').find(a=>a.key===key)
    assert.deepEqual(starts[view].camera,alt?.camera??camera)
    for(const point of [camera,starts[view].camera]){
      const pos=at(...point)
      assert.ok(pos&&Number.isFinite(pos.y),view)
    }
  }
  for(const [a,b] of [['d04','f02'],['e09','f10'],['f08','f09']]){
    const u=photos['ku-sci-'+a].camera,v=photos['ku-sci-'+b].camera
    assert.deepEqual(u.slice(0,2),v.slice(0,2))
    assert.notEqual(u[2],v[2])
  }
})

test('science menu starts face the landmark with room to walk forward',()=>{
  const gate='ku-sci-a03'
  for(const [id,{camera,landmark,zoom}] of Object.entries({...sciencePlaces,[gate]:scienceObservations()[gate]})){
    const [x,z,angle]=camera
    assert.ok(zoom>=.65&&zoom<=2,id)
    if(landmark){
      const dx=landmark[0]-x,dz=landmark[1]-z
      assert.ok((dx*Math.sin(angle)+dz*Math.cos(angle))>.9*Math.hypot(dx,dz),id)
    }
    walk([[x,z],[x+Math.sin(angle)*3,z+Math.cos(angle)*3]])
  }
})

test('pedestrian plaza views keep cars outside the square and reach a usable road',()=>{
  for(const id of ['ku-sci-asan','ku-sci-hana-square','ku-sci-life-west']){
    const [x,z,angle]=sciencePlaces[id].camera
    const start=at(x,z,angle)
    assert.ok(start,id)
    assert.equal(motion.placeNearby({...start,angle},'drive'),undefined,id)
    const car=motion.placeOnRoad(x,z,angle)
    assert.ok(car && Math.hypot(car.x-x,car.z-z)<35,id)
    const hit=geo.nearest(car.x,car.z,true)
    assert.ok(hit && hit.distance<.01,id)
    assert.ok(motion.place(car.x,car.z,car.y,car.angle,'drive'),id)
    assert.ok(motion.move(car,4,0,'drive').travelled>3.99,id)
  }
})

test('one industry building in both render and collision input',()=>{
  const source=data.buildings.filter(b=>b[4]==='산학관')
  assert.equal(source.length,2)
  assert.equal(scienceFallbacks(source,[]).length,1)
  const buildings=geo.data.buildings
  const owners=scienceZones.filter(zone=>zone.replaces?.(source[0]))
  assert.equal(buildings.filter(b=>b[4]==='산학관').length+owners.length,1)
  assert.ok(geo.hitsBuilding(-980,613,geo.meshHeight(-980,613),.22,1.8))
  for(const name of ['안암변전소','제2실험관','환경실험관'])assert.ok(buildings.some(b=>b[4]===name))
  assert.equal(scienceZones.length,8)
  assert.equal(new Set(scienceZones).size,scienceZones.length)
  assert.equal(geo.data.roads.length,data.roads.length)
  assert.deepEqual(geo.data.roadSources,data.roadSources)
})

const seams=read('seams')
assert.deepEqual(seams.map(s=>s.id),['AB','AC','AD','CD','BC','BE','CE','CF','DF','DF-east','EF'])
for(const {id,name,x,z,y,yaw,width,road} of seams)test(id+' '+name,()=>{
  const line=data.roads[road][6]
  assert.ok(line.some((value,i)=>i%2===0&&value===x&&line[i+1]===z),'lost survey junction')
  assert.ok(Math.abs(at(x,z).y-y)<.01)
  const dx=Math.sin(yaw),dz=Math.cos(yaw)
  for(const side of [0,width/2-.25,.25-width/2]){
    both([-3,0,3].map(t=>[x+t*dx+side*dz,z+t*dz-side*dx]))
  }
})
test('December 1 rear pedestrian detour and stair exclusion',()=>{
  both(Array.from({length:rearWalk.length/2},(_,i)=>rearWalk.slice(2*i,2*i+2)))
  assert.equal(at(-701.5,827.5,0,'drive'),undefined)
  assert.ok(geo.segments.some(s=>s.road[5]==='학생회관 뒤 임시 보행로'))
})
test('December 22 closure not active at south gate',()=>{
  both([[-645.2,802.2],[-649.8,797.7],[-658,789.7]])
  assert.ok(at(-650,797,-2.35,'drive'))
})
test('closed parking lanes are neither traversable nor drawn',()=>{
  assert.equal(at(-708.8,748.6),undefined)
  const from=at(-739,728)
  assert.ok(from)
  assert.ok(motion.move({...from,angle:0},20,0,'walk').blocked)
  const map=scienceMapRoads(data.roads)
  for(const index of [745,1002])assert.ok(!map.includes(data.roads[index]))
  for(const {ax,az,bx,bz} of geo.segments){
    assert.ok(!ringContains(worksRing,(ax+bx)/2,(az+bz)/2),'closed road '+[ax,az,bx,bz])
  }
})

const path=index=>{
  const ring=data.roads[index][6]
  return Array.from({length:ring.length/2},(_,i)=>ring.slice(2*i,2*i+2))
}
const routes={
  '안암역 4번 맞은편 → 자연계 정문 → 우정 → 정운오 → 동문':
    [[-612,382],[-660,386],[-719,386],[-719,399],[-717,428],[-708.5,472],[-706,490],[-704,528],[-695,560],[-675,581],[-668,596],[-640,652],[-636,672],[-664,693]],
  '서관 램프 → 아산 → 산학관 → 광장 서단 → 과도관':path(90),
  '하나과학관 → 서관':path(706),
  '과도관 → 생활관':path(710),
  '광장 서단 → 창의관 → 신공학관 → 학생회관':
    [[-860.1,580.5],[-856,600],[-827,696],[-787,756],[-752,814],[-705,784],[-677,775],[-650,798]],
  '동문 → 노벨광장 → 공사장 북측 → 창의관':[[-636,672],[-665,691],[-727,726],[-813,701],[-818,703],[-784,760]],
}
for(const [name,points] of Object.entries(routes))test(name,()=>both(points))

test('Anam exit 4 descends below pavement and both cheeks stop side exits',async()=>{
  const {entranceStairs,streetStairDrop}=await server.ssrLoadModule('/src/stations.ts')
  const s=entranceStairs(geo).get(data.points.find(p=>p[3]==='안암|4'))
  assert.ok(s)
  assert.equal(s.steps,20)
  const axis=t=>[s.x+t*s.fx,s.z+t*s.fz]
  both([1.7,0,-1,-3,-6].map(axis))
  for(const t of [-1,-3,-6]){
    const [x,z]=axis(t),p=at(x,z)
    assert.ok(Math.abs(p.y-(s.y+s.landingY-streetStairDrop(s,-t)))<.001)
    for(const dir of [1,-1]){
      const angle=Math.atan2(s.fz*dir,-s.fx*dir)
      const v=motion.move({...p,angle},2,0,'walk')
      assert.ok(v.blocked&&v.travelled<1.2)
    }
  }
})
test('A10 preserves both original lines and switches off only replaced spans',()=>{
  const [a]=scienceZones
  for(const line of [[-739.7,483,-752.3,490.4],[-743.6,472.2,-758.1,480.7]]){
    const i=data.roads.findIndex(r=>r[6].join()===line.join())
    assert.ok(i>=0)
    assert.deepEqual(geo.data.roads[i],data.roads[i])
    const spans=geo.segments.filter(s=>s.road===geo.data.roads[i])
    if(a.draw)assert.equal(spans.length,0)
    else assert.equal(spans.length,Math.ceil(Math.hypot(line[0]-line[2],line[1]-line[3])/10))
  }
})

test('A10 underpass carries vehicles both ways but stops at abutments',()=>{
  const point=(u,v)=>[-751-Math.cos(.534)*u+Math.sin(.534)*v,482+Math.sin(.534)*u+Math.cos(.534)*v]
  for(const sign of [-1,1]){
    const angle=.534+(sign<0?Math.PI:0)
    const start=at(...point(0,-sign*8),angle,'drive')
    assert.ok(start)
    const end=motion.move({...start,angle},16,0,'drive')
    assert.ok(!end.blocked&&end.travelled>15.99&&end.y<37,JSON.stringify(end))
    if(scienceZones[0].draw){
      const yaw=angle+Math.PI/2
      const centre=at(...point(0,0),yaw,'drive')
      assert.ok(centre)
      const hit=motion.move({...centre,angle:yaw},9,0,'drive')
      assert.ok(hit.blocked&&hit.travelled<6,JSON.stringify(hit))
    }
  }
})

test('A10 north approach has one walk surface and preserves the source steps',()=>{
  const index=Object.keys(data.roadSources).find(i=>data.roadSources[i][0]==='803710530')
  const road=data.roads[index]
  assert.deepEqual(road[6],[-758.1,480.7,-762.6,483.6])
  assert.deepEqual(geo.data.roads[index],road)
  const active=!!scienceZones[0].draw
  assert.equal(geo.footFlights.has(road),!active)
  assert.equal(geo.segments.some(s=>s.road===road),!active)
  if(!active)return
  for(const dir of [1,-1]){
    const [x,z,X,Z]=dir===1?road[6]:[...road[6].slice(2),...road[6].slice(0,2)]
    const angle=Math.atan2(X-x,Z-z)
    const height=(x,z)=>scienceZones[0].surface(x,z,Infinity,'walk',(a,b)=>geo.meshHeight(a,b))
    let p=motion.place(x,z,height(x,z),angle,'walk')
    assert.ok(p)
    for(let i=0;i<60;i++){
      p=motion.move({...p,angle},Math.hypot(X-x,Z-z)/60,0,'walk')
      assert.ok(!p.blocked&&Math.abs(p.y-height(p.x,p.z))<.001,JSON.stringify(p))
    }
    assert.ok(Math.hypot(p.x-X,p.z-Z)<.01)
  }
})

test('E07 western hoarding closes the former parking shortcut without closing the footway',()=>{
  const west=at(-787.71,755.92)
  assert.ok(west)
  const hit=motion.move({...west,angle:2.094},10,0,'walk')
  assert.ok(hit.blocked&&hit.travelled>1&&hit.travelled<5,JSON.stringify(hit))
  for(const [x,z] of [[-785,745],[-796,721],[-756,743]]){
    assert.ok(ringContains(worksRing,x,z))
    for(const y of [25.38,geo.meshHeight(x,z)])assert.equal(motion.place(x,z,y,0,'walk'),undefined)
  }
  for(const [a,b] of [[[-727,726],[-784,760]],[[-784,760],[-727,726]]]){
    const p=at(...a)
    assert.ok(p)
    const angle=Math.atan2(b[0]-a[0],b[1]-a[1])
    assert.ok(motion.move({...p,angle},Math.hypot(b[0]-a[0],b[1]-a[1]),0,'walk').blocked)
  }
})

// Keep the original map endpoints. A nearby parallel line does not verify the crossing.
// Audit IDs count surviving roads. Resolve by source way, since closed roads
// shift the audit index of 851.0 relative to the original road array.
for(const [id,way,count] of [
  ['440.1','803710521',2],['441.2','803710522',2],
  ['450.1','803710532',3],['851.0','916128952',2],
]){
  test('Hana Square footway '+id+' connects both endpoints in both directions',()=>{
    const index=data.roads.findIndex((_,i)=>data.roadSources[i]?.[0]===way)
    assert.ok(index>=0,'source way '+way)
    const start=Number(id.split('.')[1])
    const points=path(index).slice(start,start+count)
    assert.equal(points.length,count)
    both(points)
  })
}
test('Hana Square footway gaps preserve the raised beds and sunken court rails',()=>{
  for(const [u,v] of [[-54,-48],[-44,-48],[-126,-7],[-117,-7],[36,-7],[32,-48],[40,-37.5]]){
    assert.equal(at(...squarePoint(u,v)),undefined,'solid at '+[u,v])
  }
})

test('east court cross paths remain clear of both raised planters',()=>{
  both([[-663,463.7],[-701.8,484.3]])
  both([[-663,463.7],[-629.5,517.2]])
  both([[-701.4,486.1],[-669.5,468.8],[-666.4,470.9],[-662.1,473.8],[-647.6,498.2]])
})

test('Anam-ro to Nobel Plaza follows the fork in both directions',()=>{
  // Road 244 ends at the start of 49. Reversing 244 cuts through the shops.
  const route=[...path(244),...path(49).slice(1),...path(454)]
  assert.deepEqual(route[0],[-555.1,731.9])
  assert.deepEqual(route.at(-1),[-664.4,692.8])
  both(route)
})

test('surveyed crossings still reference the same points after tree removal',async()=>{
  const {oldTree24}=await server.ssrLoadModule('/src/chamsari-insaeng-layout.ts')
  const replaced=new Set(data.markings.replacedPoints)
  const expected=[]
  let retained=0
  data.points.forEach((point,index)=>{
    if(oldTree24(point))return
    if(replaced.has(index))expected.push(retained)
    retained++
  })
  assert.deepEqual(geo.data.markings.replacedPoints,expected)
})
