import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { after, test } from 'node:test'
import { createServer } from 'vite'
import { signalAspect, canPassSignal, makeSignalCycle, mustStopForRightTurn, pedestrianSignal, pedestrianTrip, vehicleLamps, vehiclesOverlap } from '../src/traffic-rules.ts'

const server=await createServer({server:{middlewareMode:true,hmr:false,watch:null},appType:'custom'})
after(()=>server.close())
const {Geography}=await server.ssrLoadModule('/src/geo.ts')
const {createTrafficFlow}=await server.ssrLoadModule('/src/traffic-flow.ts')
const {cityFleetEntry,vehicleSpecs}=await server.ssrLoadModule('/src/vehicle-catalog.ts')
const {buildVehicle}=await server.ssrLoadModule('/src/vehicle-model.ts')
const {services,TransitPath}=await server.ssrLoadModule('/src/transit-routes.ts')

const {makeTrafficNetwork}=await server.ssrLoadModule('/src/traffic-network.ts')
const {surveyedSignalPoles}=await server.ssrLoadModule('/src/traffic-signals.ts')

test('Anam Station pedestrian heads on one surveyed pole control different crosswalks',async()=>{
  const world=JSON.parse(await readFile(new URL('../public/world/korea-university.json',import.meta.url),'utf8'))
  const {signalPlan:plan}=makeTrafficNetwork(new Geography(world))
  const pole=surveyedSignalPoles(world.id).find(({position:[x,z]})=>x===-539.58&&z===364.83)
  assert.ok(pole)
  const [x,z]=pole.position
  const views=pole.heads.filter(head=>head[4]===7)
  assert.equal(views.length,2)
  const [across,along]=views.map(([,,fx,fz])=>plan.pedestrianHead(x,z,fx,fz))
  assert.ok(across.crossing && along.crossing)
  assert.notEqual(across.crossing,along.crossing)
  assert.notEqual(across.crossing.axis,along.crossing.axis)
  for (const {fx,fz,crossing} of [across,along]) {
    assert.equal(plan.lens(x,z,fx,fz,0,true),crossing.row*8+4)
  }
})

test('Gaeunsan entrance controls the Jongam-ro zebra from both sidewalks and both directions',async()=>{
  const world=JSON.parse(await readFile(new URL('../public/world/korea-university.json',import.meta.url),'utf8'))
  const {gaeunsanVehiclePosts}=await server.ssrLoadModule('/src/ku-gaeunsan-junction-layout.ts')
  const {signalPlan:plan,edges}=makeTrafficNetwork(new Geography(world))
  const [west,east]=gaeunsanVehiclePosts.map(({position:[x,z],heads})=>{
    const [,,fx,fz]=heads.find(head=>head[4]===7)
    return plan.pedestrianHead(x,z,fx,fz)
  })
  assert.ok(west?.crossing)
  assert.equal(west.crossing,east?.crossing)
  const {countdown,junction,axis,length}=west.crossing
  assert.ok(countdown && length>24 && junction.standalone)
  const approaches=edges.filter(edge=>edge.segment.road[5]==='종암로'&&
    edge.gates.some(gate=>gate.id===junction.id&&gate.surveyed))
  assert.equal(approaches.length,2)
  assert.deepEqual(approaches.map(edge=>edge.lanes.length),[3,3])
  assert.equal(new Set(approaches.map(edge=>Math.sign(edge.fz))).size,2)
  const gate=approaches[0].gates.find(gate=>gate.id===junction.id)
  assert.ok(gate)
  let opened=false
  for(let time=0;time<junction.cycle.period;time++) {
    const pedestrian=pedestrianSignal(time,junction.cycle,axis,length)
    if(pedestrian.aspect==='red') continue
    opened=true
    assert.equal(signalAspect(time,gate),'red')
  }
  assert.ok(opened)
})

test('Northbound 148 boards at the surveyed Sungrye curb and leaves with its doors closed',async()=>{
  const {sungryeBoarding,sungryeStopId,sungryePoint}=await server.ssrLoadModule('/src/ku-sungrye-stop-layout.ts')
  const route=services['korea-university'].find(candidate=>candidate.number==='148')
  assert.ok(route)
  const path=new TransitPath(route)
  const arrival=path.initialPhase(sungryeStopId)+2.5
  const pose={}
  path.sample(arrival+1.7,pose)
  assert.equal(pose.stopId,sungryeStopId)
  assert.equal(pose.phase,'at-stop')
  assert.equal(pose.speed,0)
  assert.equal(pose.door,1)
  assert.ok(Math.hypot(pose.x-sungryeBoarding[0],pose.z-sungryeBoarding[1])<.05)
  assert.ok(pose.x<sungryePoint(1.94,-1.08)[0]-1.25)
  const stoppedZ=pose.z
  path.sample(arrival+8.4,pose)
  assert.equal(pose.door,0)
  assert.ok(pose.z<stoppedZ-1.5)
})

test('Engineering Hall vehicle and pedestrian heads share the surveyed crossing and control both stop lines',async()=>{
  const world=JSON.parse(await readFile(new URL('../public/world/nakseongdae.json',import.meta.url),'utf8'))
  const network=makeTrafficNetwork(new Geography(world))
  const plan=network.signalPlan
  const north=plan.pedestrianHead(849.3,109.6), south=plan.pedestrianHead(864.81,135.92)
  assert.ok(north?.crossing)
  assert.equal(north.crossing,south?.crossing)
  const crossing=north.crossing,junction=crossing.junction
  assert.ok(crossing.length>24)
  const east=plan.lens(874.2,132.56,-.962,.273,0),west=plan.lens(857.6,107.58,.96,-.278,0)
  assert.ok(east>=8)
  assert.equal(east,west)
  const inbound=network.edges.filter(edge=>edge.segment.road[5]==='남부순환로'&&
    edge.gates.some(gate=>gate.id===junction.id&&gate.surveyed))
  assert.ok(inbound.some(edge=>edge.fx>.8)&&inbound.some(edge=>edge.fx<-.8))
  const lamps=new Uint8Array(plan.lampRows*4)
  const states=new Set()
  for(let t=0;t<180;t+=.25){
    plan.writeLamps(t,lamps)
    const car=lamps[(east/8)*4],walk=lamps[crossing.row*4+1]
    states.add(car+'/'+walk)
    if(car&4)assert.equal(walk,1)
  }
  assert.ok(states.has('4/1')&&states.has('1/2'))
})

test('Westbound 461 serves the Engineering Hall and arts high school at the north kerb',()=>{
  const route=services.nakseongdae.find(r=>r.number==='461'&&r.destination==='여의도공원')
  assert.deepEqual(route.stops.map(s=>s.id),['20142','21101','21102'])
  const path=new TransitPath(route)
  for(const {id,point} of route.stops){
    const pose={}
    path.sample(path.initialPhase(id)+4,pose)
    assert.equal(pose.stopId,id)
    assert.equal(pose.phase,'at-stop')
    assert.ok(pose.door>.1)
    assert.ok(Math.hypot(pose.x-point[0],pose.z-point[1])<.05)
    assert.ok(Math.sin(pose.heading)<-.85)
  }
})

test('four-lamp signals show straight, yellow, red with a left arrow, then red with yellow',()=>{
  const cycle=makeSignalCycle([{green:24,amber:3,allRed:2,turn:8,crossing:0,vehicles:true},
    {green:17,amber:3,allRed:2,turn:0,crossing:0,vehicles:true}],0)
  const primary={id:0,cycle,axis:0,protectedTurn:true,unprotectedLeft:false,rightArrow:false}
  const cross={...primary,axis:1,protectedTurn:false}
  for (const [time,aspect,lamps] of [[0,'green',4],[24,'amber',2],[27,'red',1],
    [29,'arrow',9],[37,'arrow-amber',3],[40,'red',1],[42,'red',1]]) {
    assert.equal(signalAspect(time,primary),aspect)
    assert.equal(vehicleLamps[aspect],lamps)
  }
  assert.equal(signalAspect(42,cross),'green')
  for (let clock=0;clock<cycle.period;clock+=.25) {
    const a=signalAspect(clock,primary),b=signalAspect(clock,cross)
    assert(a==='red'||b==='red')
    assert.equal(canPassSignal(a,'left',primary),a==='arrow')
    assert.equal(canPassSignal(a,'uturn',primary),a==='arrow')
    assert.equal(canPassSignal(a,'straight',primary),a==='green')
  }
  assert.equal(canPassSignal('green','left',cross),false)
  assert.equal(canPassSignal('green','left',{...cross,unprotectedLeft:true}),true)
  assert.equal(canPassSignal('amber','right',{...cross,rightArrow:true}),false)
  assert.equal(canPassSignal('amber','right',cross),true)
  assert.equal(mustStopForRightTurn('arrow'),true)
})

test('a midblock walk phase separates entry from clearance and blanks the last six seconds of red',()=>{
  const cycle=makeSignalCycle([{green:44,amber:3,allRed:2,turn:0,crossing:0,vehicles:true},
    {green:0,amber:0,allRed:2,turn:0,crossing:20,vehicles:false}],0)
  const road={id:0,cycle,axis:0,protectedTurn:false,unprotectedLeft:false,rightArrow:false}
  assert.deepEqual(pedestrianSignal(43,cycle,1,20),{aspect:'red',lamps:1,seconds:7})
  assert.deepEqual(pedestrianSignal(44,cycle,1,20),{aspect:'red',lamps:1,seconds:0})
  assert.deepEqual(pedestrianSignal(50,cycle,1,20),{aspect:'walk',lamps:2,seconds:0})
  assert.deepEqual(pedestrianSignal(61,cycle,1,20),{aspect:'clearance',lamps:2,seconds:16})
  assert.deepEqual(pedestrianSignal(61.5,cycle,1,20),{aspect:'clearance',lamps:0,seconds:16})
  assert.deepEqual(pedestrianSignal(76.5,cycle,1,20),{aspect:'clearance',lamps:0,seconds:1})
  for(let clock=50;clock<77;clock+=.25) assert.equal(signalAspect(clock,road),'red')
  assert.equal(pedestrianSignal(77,cycle,1,20).aspect,'red')
  assert.deepEqual(pedestrianTrip(49,cycle,1,20,1,1.36),{progress:1,moving:false,reverse:true})
  assert.equal(pedestrianTrip(52,cycle,1,20,1,1.36).moving,true)
  assert.equal(pedestrianTrip(62,cycle,1,20,1,1.36).moving,true)
  assert.equal(pedestrianTrip(62,cycle,1,20,12,1.36).moving,false)
  assert.deepEqual(pedestrianTrip(77,cycle,1,20,1,1.36),{progress:1,moving:false,reverse:false})
})

test('registered fleet has distinctive full-size meshes and an orange taxi',()=>{
  const fleet=Array.from({length:190},(_,i)=>cityFleetEntry(i))
  const models=[...new Set(fleet.map(car=>car.model))]
  assert.equal(models.length,12)
  assert(fleet.some(car=>car.taxi&&car.model==='sonata-the-edge'))
  for (const model of models) {
    const spec=vehicleSpecs[model]
    for (const detail of [true,false]) {
      const parts=buildVehicle(model,detail,false,true,!detail)
      let high=0,low=Infinity
      for (const geometry of parts.values()) {
        assert(geometry.getAttribute('position').array.every(Number.isFinite),model)
        geometry.computeBoundingBox()
        high=Math.max(high,geometry.boundingBox.max.y)
        low=Math.min(low,geometry.boundingBox.min.y)
        geometry.dispose()
      }
      assert(Math.abs(high-low-spec.height)<.13,model+' height')
    }
  }
})

function verifySpacing(cars) {
  const table=new Map()
  for (const {pose,size,id} of cars) {
    assert([pose.x,pose.y,pose.z,pose.heading].every(Number.isFinite))
    const f={...pose,...size,id}
    const cx=Math.floor(f.x/8),cz=Math.floor(f.z/8)
    for (let dx=-1;dx<=1;dx++) for (let dz=-1;dz<=1;dz++) {
      for (const other of table.get((cx+dx)+','+(cz+dz)) ?? []) {
        assert(!vehiclesOverlap(f,other,-.055),'vehicle bodies overlap: '+id+' and '+other.id)
      }
    }
    const key=cx+','+cz
    if (!table.has(key)) table.set(key,[])
    table.get(key).push(f)
  }
}

const regions=JSON.parse(await readFile(new URL('../src/regions.json',import.meta.url)))
for (const region of Object.keys(regions)) {
  test(region+' keeps traffic light while cars stop and follow mapped turns',async()=>{
    const data=JSON.parse(await readFile(new URL('../public/world/'+region+'.json',import.meta.url)))
    const geo=new Geography(data)
    const [x,z]=data.spawn
    const flow=createTrafficFlow(geo,index=>{
      const {model}=cityFleetEntry(index)
      return {style:model,size:vehicleSpecs[model]}
    })
    let stopped=0, localPeak=0
    for (let tick=0;tick<1800;tick++) {
      flow.advance(.05,x,z,()=>false)
      if (tick%20===0) {
        verifySpacing(flow.cars)
        localPeak=Math.max(localPeak,flow.snapshot().within180m)
      }
      if (flow.cars.some(car=>car.waiting&&car.speed<.1)) stopped++
    }
    const current=flow.snapshot()
    assert(current.total<=130&&localPeak<=55&&current.within180m>=12,JSON.stringify({...current,localPeak}))
    assert(current.network.stopLines>10 && current.network.markedApproaches>10)
    assert(stopped>50&&current.redStops>5&&current.releases>5,JSON.stringify(current))
    assert(current.turns.left>8 && current.turns.right>8,JSON.stringify(current))
    const hasUTurns=data.markings.arrows.some(arrow=>[10,11,15,20].includes(arrow[5]))
    if (hasUTurns) assert(current.turns.uturn>0,JSON.stringify(current))
    else assert.equal(current.turns.uturn,0,JSON.stringify(current))
    assert(current.moving>40,JSON.stringify(current))
  })
}

test('Anam-ro southbound heads share a live signal beyond the KU gate',async()=>{
  const world=JSON.parse(await readFile(new URL('../public/world/korea-university.json',import.meta.url),'utf8'))
  const {signalPlan:plan}=makeTrafficNetwork(new Geography(world))
  const pole=surveyedSignalPoles(world.id).find(({position:[x,z]})=>Math.hypot(x+135.94,z-217.08)<.25)
  assert.ok(pole)
  const [[,,fx,fz,kind,count]]=pole.heads
  assert.equal(kind,2)
  assert.equal(count,2)
  const row=plan.lens(...pole.position,fx,fz,0)/8
  assert.ok(row>0)
  const data=new Uint8Array(plan.lampRows*4),phases=new Set()
  for(let t=0;t<240;t++){
    plan.writeLamps(t,data)
    phases.add(data[row*4])
  }
  for(const phase of ['green','amber','red'])assert.ok(phases.has(vehicleLamps[phase]),phase)
})

test('Godae-ap four arms share one junction and have no internal stop lines',async()=>{
  const world=JSON.parse(await readFile(new URL('../public/world/korea-university.json',import.meta.url),'utf8'))
  const {signalPlan:plan,edges}=makeTrafficNetwork(new Geography(world))
  const x=-240.7,z=364.8
  const local=plan.junctions.filter(j=>Math.hypot(j.x-x,j.z-z)<28)
  assert.equal(local.length,1,JSON.stringify(local.map(j=>[j.x,j.z])))
  const [junction]=local
  const poles=surveyedSignalPoles(world.id).filter(({position:[u,v],heads})=>
    Math.hypot(u-x,v-z)<32 && heads.some(h=>h[4]!==7))
  assert.equal(poles.length,4)
  const rows=poles.map(({position:[u,v],heads})=>{
    const [,,fx,fz]=heads.find(h=>h[4]!==7)
    return {row:plan.lens(u,v,fx,fz,0)/8,horizontal:Math.abs(fx)>.85}
  })
  const main=rows.filter(r=>r.horizontal),cross=rows.filter(r=>!r.horizontal)
  assert.equal(main.length,2)
  assert.equal(main[0].row,main[1].row)
  assert.equal(cross[0].row,cross[1].row)
  assert.notEqual(main[0].row,cross[0].row)
  const bytes=new Uint8Array(plan.lampRows*4)
  const green=new Set()
  for(let t=0;t<240;t++){
    plan.writeLamps(t,bytes)
    const active=rows.filter(r=>bytes[4*r.row]&vehicleLamps.green)
    assert.ok(active.length<=2,'conflicting green at '+t)
    for(const r of active)green.add(r.row)
  }
  assert.equal(green.size,2)
  const ways=[]
  for(const edge of edges)for(const gate of edge.gates){
    if(gate.id!==junction.id || !['제기로','안암로','고려대로'].includes(edge.segment.road[5]))continue
    const dx=edge.x+edge.fx*gate.distance-x,dz=edge.z+edge.fz*gate.distance-z
    assert.ok(Math.hypot(dx,dz)>14 && dx*edge.fx+dz*edge.fz<0,'interior or outbound stop '+edge.id)
    ways.push(edge.segment.road[5])
  }
  assert.deepEqual(ways.sort(),['고려대로','안암로','안암로','제기로'])
})

test('Science campus cars follow the inbound checkpoint and east gate at campus speed',async t=>{
  const geo=new Geography(JSON.parse(await readFile(new URL('../public/world/korea-university.json',import.meta.url))))
  const flow=createTrafficFlow(geo,index=>{
    const {model}=cityFleetEntry(index)
    return {style:model,size:vehicleSpecs[model]}
  })
  const sites=[['자연계 정문',-716,427],['미래융합기술관',-696,560],['동문',-635,666]]
    .map(([name,x,z])=>({name,x,z,passes:new Set()}))
  let peak=0
  for(let tick=0;tick<2400;tick++){
    flow.advance(.05,-741,503,()=>false)
    if(tick%4)continue
    const campus=flow.cars.filter(car=>car.route[0].edge.campusAccess==='science')
    peak=Math.max(peak,campus.length)
    for(const {pose:{x,y,z,heading},speed,travelled,id} of campus){
      assert.ok(speed<5 && x> -741 && z<680,'outside campus traffic corridor '+[x,z,speed])
      for(const offset of [-1.55,0,1.55]){
        assert.ok(!geo.hitsBuilding(x+Math.sin(heading)*offset,z+Math.cos(heading)*offset,y,.97,1.7),'blocked at '+[x,z])
      }
      if(speed>1 && travelled>5)for(const site of sites){
        if(Math.hypot(site.x-x,site.z-z)<16)site.passes.add(id)
      }
    }
  }
  for(const site of sites){
    t.diagnostic(site.name+' moving cars in 120s '+site.passes.size)
    assert.ok(site.passes.size>0,site.name)
  }
  assert.ok(peak<=7,'excessive campus traffic '+peak)
})

test('Anam station, dormitory hill and Hwajeong driveway receive moving traffic',async t=>{
  const data=JSON.parse(await readFile(new URL('../public/world/korea-university.json',import.meta.url)))
  const geo=new Geography(data)
  const flow=createTrafficFlow(geo,index=>{
    const {model}=cityFleetEntry(index)
    return {style:model,size:vehicleSpecs[model]}
  })
  const sites=[['개운사길',-555,240],['안암학사',-553,-72],['숲길',-630,-142],['체육관',-830,-236]]
    .map(([name,x,z])=>({name,x,z,passes:new Set(),peak:0}))
  for(let tick=0;tick<1800;tick++){
    flow.advance(.05,-612,-85,()=>false)
    if(tick%20!==0)continue
    verifySpacing(flow.cars)
    for(const site of sites){
      const cars=flow.cars.filter(c=>c.route[0].edge.campusAccess==='dorm' &&
        Math.hypot(c.pose.x-site.x,c.pose.z-site.z)<55)
      site.peak=Math.max(site.peak,cars.length)
      for(const car of cars)if(car.speed>1 && car.travelled>10)site.passes.add(car.id)
    }
  }
  for(const {name,passes,peak} of sites){
    t.diagnostic(name+' moving cars in 90s '+passes.size+', peak within 55m '+peak)
    assert.ok(passes.size>=2 && peak<=4,name)
  }
})

test('Chamsari and Yeopsari keep moving traffic in their signed directions',async t=>{
  const data=JSON.parse(await readFile(new URL('../public/world/korea-university.json',import.meta.url)))
  const flow=createTrafficFlow(new Geography(data),index=>{
    const {model}=cityFleetEntry(index)
    return {style:model,size:vehicleSpecs[model]}
  })
  const directions=new Map([['고려대로24길',-1],['고려대로26길',1]])
  const passing=new Map([...directions.keys()].map(name=>[name,new Set()]))
  for(let tick=0;tick<1800;tick++){
    flow.advance(.05,-517,523,()=>false)
    if(tick%20!==0)continue
    verifySpacing(flow.cars)
    for(const car of flow.cars){
      const {edge}=car.route[0]
      if(!edge.shoppingStreet)continue
      const name=edge.segment.road[5]
      assert.equal(Math.sign(edge.fz),directions.get(name))
      assert.deepEqual(edge.lanes,[0])
      if(car.speed>1 && car.travelled>10)passing.get(name).add(car.id)
    }
  }
  for(const [name,ids] of passing){
    t.diagnostic(name+' moving cars in 90s '+ids.size)
    assert.ok(ids.size>=3 && ids.size<=10,name)
  }
})
