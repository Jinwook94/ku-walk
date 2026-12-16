import {gymPoint,gymDoor} from '../src/anam-gym-layout.ts'
import {exit2Point} from '../src/ku-anam-exit2-layout.ts'
import {fishRow,coffeeRow,serviceTruck,kioskPosts,stopFloor,cafeRise} from '../src/gaeunsa-stop-layout.ts'
import {towers,lobbyY,levelRise,furniture,replaceCheongpyeong} from '../src/gaeunsa-towers-layout.ts'
import {westPoint,haEunBase,storey,textileCars,westReplaced} from '../src/gaeunsa-west-layout.ts'
import {dinersReplace,dinerPoint,kimbap,noodles} from '../src/gaeunsa-diners-layout.ts'
import {stationNorth,replacedNorthRoof,sehanSigns,sehan} from '../src/anam-station-north-layout.ts'
import {point56,store56,laundry56} from '../src/anam-56-layout.ts'
import {templePoint,templePosts,templeBase} from '../src/anam-temple-layout.ts'
import {test} from 'node:test'
import assert from 'node:assert/strict'
import {createServer} from 'vite'
import {readFileSync} from 'node:fs'
import {canopyPosts,pillars,stops,courtTrees,portico} from '../src/anam-frontier-layout.ts'

test('Main gate, Anam Station, Frontier passage, CU and Hwajeong Gym connect on foot',async t=>{
  const server=await createServer({configFile:false,optimizeDeps:{noDiscovery:true},
    server:{middlewareMode:true,ws:false,watch:null},appType:'custom'})
  t.after(()=>server.close())
  const {Geography}=await server.ssrLoadModule('/src/geo.ts')
  const {StreetMotion}=await server.ssrLoadModule('/src/street-motion.ts')
  const {streetLamps}=await server.ssrLoadModule('/src/street-lamps.ts')
  const {anamObservations}=await server.ssrLoadModule('/src/anam-places.ts')
  const geo=new Geography(JSON.parse(readFileSync(new URL('../public/world/korea-university.json',import.meta.url))))
  const motion=new StreetMotion(geo,streetLamps(geo))
  const blocked=(x,z)=>geo.hitsBuilding(x,z,geo.meshHeight(x,z),.25,1.8)
  for(const {x,z} of [...canopyPosts,...pillars,...stops])assert.ok(blocked(x,z))
  for(const [x,z] of courtTrees)assert.ok(blocked(x,z))
  for(const key of ['court','passage','east','house']){
    const [x,z]=anamObservations['frontier-'+key].camera
    assert.ok(!blocked(x,z),key)
  }
  for(const x of [portico.west+.15,portico.east-.15])assert.ok(blocked(x,-130))
  assert.ok(geo.hitsBuilding(-572,-130,portico.ceiling-1,.25,1.8))
  function walk(points,mode='walk'){
    const [x,z]=points[0]
    let pose={x,z,y:geo.meshHeight(x,z),angle:0}
    for(const [tx,tz] of [...points.slice(1),...points.slice(0,-1).reverse()]){
      const angle=Math.atan2(tx-pose.x,tz-pose.z)
      pose=motion.move({...pose,angle},Math.hypot(tx-pose.x,tz-pose.z),0,mode)
      assert.ok(!pose.blocked && Math.hypot(tx-pose.x,tz-pose.z)<.03,JSON.stringify({tx,tz,pose}))
    }
  }
  walk([[-577.9,-121.7],[-578,-130],[-572,-134],[-572,-149.8]])
  walk([[-589,-146.7],[-527,-146.7]])
  for(const key of ['anam-hill','anam-hill-turn','gaeunsa-56','gaeunsa-laundry','anam-cu','anam-cu-door','gaeunsa-gate','gaeunsa-pillar']){
    const [x,z]=anamObservations[key].camera
    assert.ok(!blocked(x,z),key)
  }
  for(const [x,z] of [[-600.07,-164.6],[-597,-167.9],[-596,-166],[-605.84,-163]])assert.ok(blocked(x,z))
  walk([[-572,-146.7],[-592,-146.7],[-592,-162],[-596,-162]])
  walk([[-596,-162],[-596,-165.24],[-598.92,-165.24],[-598.92,-167],[-597.6,-167]])
  assert.ok(!geo.data.buildings.some(replacedNorthRoof))
  for(const u of sehanSigns)assert.ok(blocked(...sehan.point(u,-.54)))
  for(const key of ['gaeunsa-12','gaeunsa-14','gaeunsa-12-table','sehan','tiger-building','daehak-pharmacy','sowon-pharmacy','gaeunsa-crossroad']){
    const [x,z]=anamObservations[key].camera
    assert.ok(!blocked(x,z),key)
  }
  for(const key of ['gaeunsa-19','gaeunsa-keys','gaeunsa-gong','gaeunsa-22','gaeunsa-driveway','gaeunsa-south']){
    const {camera:[x,z],floor}=anamObservations[key]
    assert.ok(!geo.hitsBuilding(x,z,floor?.()??geo.meshHeight(x,z),.25,1.8),key)
  }
  for(const mode of ['walk','drive']){
    for(const [v,rise] of [[11.4,0],[12.65,.09],[13.9,0]]){
      const x=-553.1+.054*v,z=261.9+.998*v,y=geo.meshHeight(x,z)
      assert.ok(Math.abs(geo.surfaceHeight(x,z,y,mode)-y-rise)<.001,mode+' at '+v)
    }
  }
  const {gaeunsaObservations}=await server.ssrLoadModule('/src/gaeunsa-places.ts')
  for(const id of ['gaeunsa-hair','gaeunsa-church','gaeunsa-meal','gaeunsa-reason','gaeunsa-mart',
    'gaeunsa-wall','gaeunsa-return','hwajeong-arch','hwajeong-bend','hwajeong-cross','hwajeong-door','hwajeong-return']){
    const [x,z,angle]=(gaeunsaObservations[id]??anamObservations[id]).camera
    assert.ok(motion.place(x,z,geo.meshHeight(x,z),angle,'walk'),id)
  }
  const stair=geo.footFlights.get(geo.data.roads.find(r=>r[6][0]===-662.8&&r[6][1]===-237))
  assert.ok(stair?.length,'keep the ridge stair, not just the slope')
  assert.ok(stair.every(f=>f.rails.length===2))
  const {northUnits,oldNorthRoof}=await server.ssrLoadModule('/src/gaeunsa-north-layout.ts')
  assert.ok(!geo.data.buildings.some(oldNorthRoof))
  for(const {frame,shop,name} of northUnits){
    assert.equal(geo.data.buildings.filter(b=>b[4]===name).length,1,name)
    if(!shop)continue
    const door=(shop.plan.doorLeft+shop.plan.doorRight)/2
    walk([-2.2,-.5,1,3].map(d=>frame.point(door,d)))
    assert.ok(blocked(...frame.point(shop.plan.left+.44,2)),name)
  }
  const {sangun,ise,lobby31,rise31,posts31,studyDesks,chickenTables}=await server.ssrLoadModule('/src/gaeunsa-sangun-layout.ts')
  const {shabu,manbokFloor,manbokTables}=await server.ssrLoadModule('/src/gaeunsa-manbok-layout.ts')
  const {fence,bollards,oldGaeunsaBlock}=await server.ssrLoadModule('/src/gaeunsa-works-layout.ts')
  assert.ok(!geo.data.buildings.some(oldGaeunsaBlock))
  walk([fence.point(.32,-.89),fence.point(41.75,-.89)])
  for(const u of bollards)assert.ok(blocked(...fence.point(u,-1.88)))
  for(const u of [1,15,29,36,41])assert.ok(blocked(...fence.point(u,0)))
  for(const key of ['gaeunsa-34','gaeunsa-34-door','gaeunsa-manbok','gaeunsa-works','gaeunsa-screen']){
    const {camera:[x,z],floor}=gaeunsaObservations[key]
    assert.ok(!geo.hitsBuilding(x,z,floor?.()??geo.meshHeight(x,z),.25,1.8),key)
  }
  const eat=shabu.point
  walk([eat(-.79,-3),eat(-.79,3.1),eat(3.21,3.1),eat(3.21,12.95)])
  walk([eat(5.24,-3.6),eat(5.24,4.24)])
  for(let i=0;i<9;i++)assert.ok(Math.abs(geo.surfaceHeight(...eat(-.79,-.34+i*.29),30)-manbokFloor-.17*(8-i))<.001)
  for(const {u,d} of manbokTables)assert.ok(geo.hitsBuilding(...eat(u,d),manbokFloor,.24,1.8))
  for(const [u,d] of [[-1.65,1],[.08,.4],[3.98,-1.91]])assert.ok(blocked(...eat(u,d)))
  const pub=sangun.point
  for(const key of ['gaeunsa-31','gaeunsa-kebab','gaeunsa-cream','gaeunsa-pub','gaeunsa-lobby','gaeunsa-32']){
    const {camera:[x,z],floor}=gaeunsaObservations[key]
    assert.ok(!geo.hitsBuilding(x,z,floor?.()??geo.meshHeight(x,z),.25,1.8),key)
  }
  assert.equal(geo.data.buildings.find(b=>b[4]==='개운사길 31')[1],6)
  walk([pub(6.05,-3.42),pub(6.05,4.61),pub(3.23,4.61)])
  for(const [u,f] of [[8.17,1],[9.41,-1]]){
    walk([pub(u,-3.13),pub(u,9.04),pub(5.04,9.04),pub(5.04,1.19)])
    assert.ok(geo.hitsBuilding(...pub(f>0?9.41:8.17,8.36),lobby31+f*rise31,.2,1.8))
    for(let i=1;i<=17;i++)assert.ok(Math.abs(geo.surfaceHeight(...pub(u,1.96+(i-1)*.305),lobby31)-lobby31-f*i*.18)<.001)
    for(const {u,d} of f>0?chickenTables:studyDesks)assert.ok(geo.hitsBuilding(...pub(u,d),lobby31+f*rise31,.2,1.8))
    assert.ok(geo.hitsBuilding(...pub(5.04,0),lobby31+f*rise31,.2,1.8))
  }
  for(const u of posts31)assert.ok(blocked(...pub(u,-2.1)))
  assert.ok(blocked(...pub(4.19,0)))
  assert.ok(blocked(...ise.point(5.92,-.78)))
  walk([ise.point(3.78,-4.69),ise.point(3.78,3.86)])
  const {daeheung,garden,ediyaFloor,baekFloor,baekTables,laneCars,gardenPole}=await server.ssrLoadModule('/src/gaeunsa-daeheung-layout.ts')
  const cafe=daeheung.point,drive=garden.point
  for(const key of ['gaeunsa-30','gaeunsa-30-stairs','gaeunsa-baek','gaeunsa-29','gaeunsa-27-parking']){
    const {camera:[x,z],floor}=gaeunsaObservations[key]
    assert.ok(!geo.hitsBuilding(x,z,floor?.()??geo.meshHeight(x,z),.25,1.8),key)
  }
  assert.ok(blocked(...cafe(6.62,-1.37)))
  walk([cafe(2.53,-3.8),cafe(2.53,3.28)])
  walk([cafe(5.58,-3.1),cafe(5.58,9),cafe(2.47,9),cafe(2.47,.73)])
  for(let i=0;i<16;i++)assert.ok(Math.abs(geo.surfaceHeight(...cafe(5.58,1.8+i*.31),ediyaFloor)-ediyaFloor-.18*(i+1))<.001)
  for(const {u,d} of baekTables)assert.ok(geo.hitsBuilding(...cafe(u,d),baekFloor,.25,1.8))
  assert.ok(geo.hitsBuilding(...cafe(2.47,0),baekFloor,.25,1.8))
  assert.ok(geo.hitsBuilding(...cafe(4.93,6.6),baekFloor,.25,1.8))
  walk([drive(3.04,-4.16),drive(3.04,12.57)])
  walk([drive(.44,-1.72),drive(20.7,-1.72)])
  for(const car of laneCars)assert.ok(blocked(car.x,car.z))
  for(const a of [gardenPole,drive(4.31,1.01),drive(7.13,.16),drive(18.03,.72)])assert.ok(blocked(...a))
  assert.ok(geo.hitsBuilding(...drive(2.63,.51),30,.3,2.9))
  const {suite,rise,suitePole,posts}=await server.ssrLoadModule('/src/gaeunsa-wonyoung-layout.ts')
  const {hyein,pokeRise,replaceHyein,curbPosts,hyeinPole}=await server.ssrLoadModule('/src/gaeunsa-hyein-layout.ts')
  const q=hyein.point
  assert.ok(!geo.data.buildings.some(replaceHyein))
  assert.equal(geo.data.buildings.filter(b=>b[4]==='개운사길 28 혜인').length,1)
  for(const key of ['gaeunsa-shutter','gaeunsa-28','gaeunsa-jeje','gaeunsa-hyein-stair','gaeunsa-jeje-door','gaeunsa-poke']){
    const {camera:[x,z],floor}=gaeunsaObservations[key]
    assert.ok(!geo.hitsBuilding(x,z,floor?.()??geo.meshHeight(x,z),.25,1.8),key)
  }
  walk([q(2.68,-4.22),q(2.68,12.24)])
  walk([q(5.91,-2.49),q(5.91,12.42),q(2.49,12.42),q(2.49,.92)])
  for(const i of [1,8,19])assert.ok(Math.abs(geo.surfaceHeight(...q(5.91,3.39+(i-1)*.305),stopFloor)-stopFloor-i*pokeRise/19)<.001)
  for(const u of curbPosts)assert.ok(blocked(...q(u,-3.08)))
  assert.ok(blocked(...hyeinPole))
  assert.ok(blocked(...q(9.51,.65)))
  assert.ok(!blocked(...q(9.51,-1.44)))
  assert.ok(blocked(...q(.99,5.29)))
  assert.ok(geo.hitsBuilding(...q(4.94,9.28),stopFloor+pokeRise,.25,1.8))
  const p=suite.point
  for(const key of ['gaeunsa-27','gaeunsa-bibi','gaeunsa-doran','gaeunsa-tata','gaeunsa-27-hall','gaeunsa-27-stair']){
    const {camera:[x,z],floor}=gaeunsaObservations[key]
    assert.ok(!geo.hitsBuilding(x,z,floor?.()??geo.meshHeight(x,z),.25,1.8),key)
  }
  walk([p(1.85,-4.4),p(1.85,9.5)])
  walk([p(14.5,-4.4),p(14.5,10.41),p(9.19,10.41),p(9.19,1.26)])
  walk([p(12.5,-2.6),p(12.5,10.36),p(9.12,10.36),p(9.12,1.16)])
  walk([p(12.5,-2.6),p(12.5,10.36),p(10.5,10.36),p(10.5,.86),p(3.5,.86)])
  for(const [u,f] of [[12.5,1],[14.5,-1]])assert.equal(geo.surfaceHeight(...p(u,8.7),stopFloor+f*rise),stopFloor+f*rise)
  assert.ok(blocked(...suitePole))
  for(const u of posts)assert.ok(blocked(...p(u,-3.15)))
  assert.ok(blocked(...p(7.06,0)))
  assert.ok(geo.hitsBuilding(...p(4.56,5.36),stopFloor-rise,.25,1.8))
  const east=coffeeRow.point,west=fishRow.point
  walk([east(3.51,-4.3),east(3.51,.85),east(2.17,2.36),east(2.17,7.93)])
  walk([east(7.27,-2.16),east(7.27,6.92)])
  walk([east(10.74,-4.32),east(10.74,8.91)])
  walk([west(.96,-2.43),west(.96,2.31)])
  walk([west(5.95,-4.3),west(5.95,.78),west(7.73,.78),west(7.73,9.38)])
  walk([west(3.07,-4.3),west(3.07,1.53),west(3.07,10.41),west(6.5,10.41),west(6.5,9.52),west(7.71,9.52),west(7.71,1.62)])
  assert.ok(Math.abs(geo.surfaceHeight(...west(3.07,10.41),stopFloor+cafeRise)-stopFloor-cafeRise)<.01)
  for(const p of kioskPosts)assert.ok(blocked(...east(p,-2.91)))
  assert.ok(blocked(...east(7.24,-2.87)))
  assert.ok(blocked(serviceTruck.x,serviceTruck.z))
  assert.ok(blocked(...west(8.92,-.46)))
  assert.ok(!geo.data.buildings.some(replaceCheongpyeong))
  for(const key of ['gaeunsa-15','gaeunsa-18','gaeunsa-mass','gaeunsa-gym','gaeunsa-gs']){
    const {camera:[x,z],floor}=anamObservations[key]
    const y=floor?.()??geo.meshHeight(x,z)
    assert.ok(!geo.hitsBuilding(x,z,y,.25,1.8),key)
  }
  for(const t of towers){
    const {point,first,second,levels}=t
    for(const door of [first,second])walk([point(door,-4.3),point(door,1.15),point(door,8.9)])
    for(const [n,fixtures] of furniture.get(t).entries()){
      for(const o of fixtures)assert.ok(geo.hitsBuilding(...point(o.u,o.d),lobbyY+levelRise*n,.25,1.8))
    }
    const path=[[1.07,-3,0],[1.07,1.41,0]]
    for(let n=1;n<levels.length;n++){
      for(const [u,d] of [[1.07,10.23],[6.73,10.23],[6.73,1.45],[6.73,10.23],[2.54,10.23],[2.54,1.41],[1.07,1.41]])path.push([u,d,n])
    }
    const [x,z]=point(1.07,-3)
    let position={x,z,y:geo.meshHeight(x,z),angle:0}
    for(const [u,d,n] of [...path.slice(1),...path.slice(0,-1).reverse()]){
      const [tx,tz]=point(u,d)
      const angle=Math.atan2(tx-position.x,tz-position.z)
      position=motion.move({...position,angle},Math.hypot(tx-position.x,tz-position.z),0,'walk')
      assert.ok(!position.blocked&&Math.hypot(position.x-tx,position.z-tz)<.03,JSON.stringify({u,d,n,position}))
      if(d>0)assert.ok(Math.abs(position.y-lobbyY-n*levelRise)<.01,JSON.stringify({u,d,n,position}))
    }
  }
  assert.ok(!geo.data.buildings.some(westReplaced))
  for(const key of ['gaeunsa-9','gaeunsa-11','gaeunsa-11-north']){
    const [x,z]=anamObservations[key].camera
    assert.ok(!blocked(x,z),key)
  }
  walk([westPoint(-12,-4),westPoint(-12,9)])
  walk([westPoint(-2,-4),westPoint(-2,11)])
  walk([westPoint(4.35,-4),westPoint(4.35,9.1)])
  walk([westPoint(14.33,-4),westPoint(14.33,9)])
  for(const u of textileCars)assert.ok(blocked(...westPoint(u,2)))
  const [sx,sz]=westPoint(9.86,-4)
  let visitor={x:sx,z:sz,y:geo.meshHeight(sx,sz),angle:0}
  const route=[[9.86,1.86]]
  for(let i=1;i<=3;i++){
    route.push([9.86,10.7],[7.52,10.7],[7.52,9.45],[4.4,9.45],[4.4,1.11],[4.4,9.45],[7.52,9.45],[7.52,10.7],[11.58,10.7],[11.58,1.86],[9.86,1.86])
  }
  const visit=(u,d)=>{
    const [x,z]=westPoint(u,d)
    const angle=Math.atan2(x-visitor.x,z-visitor.z)
    visitor=motion.move({...visitor,angle},Math.hypot(x-visitor.x,z-visitor.z),0,'walk')
    assert.ok(!visitor.blocked&&Math.hypot(x-visitor.x,z-visitor.z)<.03,JSON.stringify({u,d,visitor}))
  }
  for(const [i,[u,d]] of route.entries()){
    visit(u,d)
    assert.ok(Math.abs(visitor.y-haEunBase-storey*Math.ceil(i/11))<.01,JSON.stringify({i,visitor}))
  }
  for(const [u,d] of route.slice(0,-1).reverse())visit(u,d)
  visit(9.86,-4)
  assert.ok(Math.abs(visitor.y-geo.meshHeight(sx,sz))<.26)
  assert.ok(!geo.data.buildings.some(dinersReplace))
  walk([dinerPoint(29.82,-4),dinerPoint(29.82,8)])
  for(const shop of [kimbap,noodles]){
    const {doorLeft,doorRight,obstacles}=shop.plan
    const u=(doorLeft+doorRight)/2
    walk([dinerPoint(u,-5),dinerPoint(u,1.1),dinerPoint(u,7)])
    assert.ok(blocked(...dinerPoint(u-1.26,.1)))
    for(const o of obstacles)assert.ok(geo.hitsBuilding(...dinerPoint((o.left+o.right)/2,(o.near+o.far)/2),shop.base,.25,1.8))
  }
  for(const {shop,point,door,obstacles} of stationNorth){
    assert.equal(geo.data.buildings.filter(b=>b[4]===shop.name).length,1,shop.name)
    walk([point(door,-3.3),point(door,-.21),point(door,1.4),point(door,shop.plan.depth-2.69)])
    assert.ok(geo.hitsBuilding(...point(door-1.37,.02),shop.base,.25,1.8),shop.name)
    for(const o of obstacles)assert.ok(geo.hitsBuilding(...point((o.left+o.right)/2,(o.near+o.far)/2),shop.base,.25,1.8),shop.name)
  }
  for(const shop of [store56,laundry56]){
    const {doorLeft,doorRight,left,obstacles}=shop.plan
    const u=(doorLeft+doorRight)/2
    walk([point56(u,-3.41),point56(u,1.69),point56(u+.4,4.97)])
    assert.ok(geo.hitsBuilding(...point56(left+.071,.02),shop.base,.25,1.8))
    for(const o of obstacles)assert.ok(geo.hitsBuilding(...point56((o.left+o.right)/2,(o.near+o.far)/2),shop.base,.25,1.8))
  }
  for(const u of templePosts)assert.ok(blocked(...templePoint(u,0)))
  assert.ok(geo.hitsBuilding(...templePoint(0,0),templeBase,.25,4.2))
  for(const u of [-1.7,0,1.7])walk([templePoint(u,-7),templePoint(u,5)])
  assert.ok(blocked(...point56(6.27,-.58)))
  walk([[-566.6,-88.2],[-577.6,-91.3],[-616.5,-101.4],[-621.3,-103.7],[-625.7,-107.6],
    [-627.4,-111],[-628.6,-118.3],[-630,-159.1],[-630.1,-163.2]])
  // Continuous round trip using the game collision solver, including both stairways.
  walk([
    [-106.9,198.16],[-143,247],[-180.9,290.9],[-197.5,311.5],[-200.2,314.8],[-226.5,331.1],
    [-243.9,348.5],[-249.6,353.8],[-251.3,351.5],[-259.3,357.1],[-274.3,357.4],[-284.3,357.8],
    [-349.0,360.5],[-351.2,360.5],[-416.6,365.6],[-439,374],exit2Point(61,0),
    exit2Point(2.15,0),exit2Point(2.15,2.27),exit2Point(-20.24,2.27),[-540.1,366.9],[-541.3,365.7],
    [-541.9,364.4],[-547.7,364.3],[-554.0,364.3],[-554.8,365.5],[-554.0,364.3],[-553.5,361.5],
    [-553.3,358.2],[-553.7,353.1],[-557.1,262.0],[-553.1,261.9],[-557.0,190.1],[-557.9,174.7],
    [-558.1,170.3],[-558.3,161.0],[-558.3,154.8],[-558.7,149.6],[-560.4,94.8],[-561.0,76.8],
    [-562.6,66.6],[-568.9,35.9],[-572.9,13.5],[-571.0,8.5],[-567.9,-0.1],[-563.4,-12.1],
    [-552.9,-32.2],[-554.9,-42.6],[-557.1,-54.5],[-553.4,-72.9],[-552.6,-81.6],[-559,-86],
    [-566.6,-88.2],[-566.9,-95.0],[-566.5,-108.1],[-573.7,-108.5],[-573.5,-114.7],[-574.7,-117.4],
    [-577.9,-121.7],[-578,-130],[-572,-134],[-572,-146.7],[-592,-146.7],[-592,-162],
    [-596,-162],[-596,-159.8],[-615,-159.8],[-630.1,-163.2],[-629.4,-169.3],[-635.4,-185.1],
    [-636.5,-187.9],[-641.1,-199.4],[-644.5,-207.7],[-649.5,-222.0],[-656.3,-231.1],[-657.7,-232.9],
    [-659.8,-234.8],[-662.8,-237.0],[-665.1,-237.9],[-668.1,-238.6],[-674.3,-239.2],[-680.0,-239.3],
    [-690.4,-239.0],[-703.6,-236.9],[-712.1,-236.7],[-718.3,-237.7],[-725.8,-239.6],[-740.3,-246.6],
    [-751.4,-253.5],[-757.3,-257.2],[-785.2,-280.0],[-788.6,-283.2],[-797.5,-273.5],[-802.6,-267.0],
    [-818.2,-247.4],[-825.4,-238.2],[-836.9,-247.9],[-851,-249],[-861.7,-256.5],[-873.7,-267],
  ])
  walk([[-861.7,-256.5],[-873.7,-267],gymPoint(0,gymDoor+1),gymPoint(7,gymDoor+1)])
  for(const u of [-8,0,8])assert.ok(blocked(...gymPoint(u,gymDoor-.1)))
  for(const u of [-5.64,5.64])assert.ok(blocked(...gymPoint(u,7)))
  assert.ok(blocked(-902,-292),'the public apron must end before the auditorium')
  // Use the actual walks on both sides, including the shared narrow lane
  // above the temple. No re-spawn at the CU or at the gym parking portal.
  const eastWalk=[
    [-544.2,364.3],[-544.9,353.2],[-549.6,261.9],[-553.5,190.1],[-554.4,174.7],[-554.6,170.3],
    [-554.8,161],[-554.8,154.8],[-555.2,149.6],[-556.9,94.8],[-557.5,76.8],[-557.8,66.6],
    [-564.7,35.9],[-568.6,13.5],[-565.23,.88],[-560.79,-10.94],[-549.91,-31.76],[-552.1,-43.13],
    [-554.2,-54.48],[-551.2,-73],[-551,-82],[-559,-86],[-566.6,-88.2],
  ]
  const court=[
    [-566.9,-95],[-566.5,-108.1],[-573.7,-108.5],[-573.5,-114.7],[-574.7,-117.4],[-577.9,-121.7],
    [-578,-130],[-572,-134],[-572,-146.7],[-592,-146.7],[-592,-162],[-596,-162],
    [-596,-159.8],[-615,-159.8],[-630.1,-163.2],
  ]
  const upper=[
    [-627.41,-169.55],[-633.58,-185.8],[-634.69,-188.62],[-639.29,-200.13],[-642.68,-208.39],
    [-647.76,-222.93],[-654.75,-232.28],[-656.27,-234.23],[-658.57,-236.31],[-661.85,-238.72],
    [-664.52,-239.77],[-667.78,-240.53],[-674.19,-241.15],[-680.01,-241.25],[-690.58,-240.95],
    [-703.78,-238.85],[-711.97,-238.65],[-717.9,-239.61],[-725.13,-241.44],[-739.36,-248.31],
    [-750.37,-255.15],[-756.16,-258.79],[-783.91,-281.47],[-788.1,-276.5],[-827.7,-228.1],
    [-834.4,-233.7],[-861.7,-256.5],[-873.7,-267],gymPoint(0,gymDoor+1),
  ]
  const westWalk=[
    [-554,364.3],[-553.1,353.2],[-558.4,261.9],[-555.95,262.05],[-558.3,220],[-558.9,216],
    [-559.15,207.5],[-559.7,205.1],[-560.1,201.6],[-560.7,190],[-561.4,174.7],[-561.6,170],
    [-561.8,161],[-561.8,154.8],[-562.7,149.6],[-564.4,94.8],[-564.5,76.8],[-565,66],
    [-571.7,36.44],[-575.84,13.22],[-573.67,7.51],[-570.57,-1.08],[-566.01,-13.26],
    [-555.89,-32.64],[-556.4,-42],[-558.55,-54],[-554.45,-73],[-554.3,-79.2],
  ]
  const bypass=[
    [-577.09,-93.18],[-615.83,-103.24],[-620.21,-105.34],[-624.12,-108.81],[-625.52,-111.61],
    [-626.66,-118.49],[-628.05,-159.16],[-628.15,-163.11],
  ]
  const full=[...eastWalk,...court,...upper]
  const metres=full.slice(1).reduce((s,[x,z],i)=>s+Math.hypot(x-full[i][0],z-full[i][1]),0)
  t.diagnostic('station east walk to gym doors, one way '+metres.toFixed(1)+' m')
  walk(full)
  walk([...westWalk,[-552.6,-81.6],[-559,-86],[-566.6,-88.2],...bypass,...upper])
  // The partially lowered shutter blocks the old straight cut. Walk around
  // the block and approach the same alley from the other side.
  assert.ok(blocked(-548,174.86))
  for(const sign of [-1,1]){
    const x=-548-sign,z=174.86
    const stop=motion.move({x,z,y:geo.meshHeight(x,z),angle:sign*Math.PI/2},2,0,'walk')
    assert.ok(stop.blocked&&(stop.x+548)*sign<0)
  }
  for(const branch of [
    [[-544.9,353.2],[-553.7,353.1],[-577,352.45]],
    [[-554.4,174.7],[-549,174.7],[-554.4,174.7],[-554.8,161],[-529.5,161],[-529.5,174.7],[-540,174.7],[-523,174.7]],
    [[-561.8,161],[-579.1,161.6],[-592,161.6]],
    [[-555,122.5],[-537,122.5]],[[-563,106.5],[-579,106.5]],
    [[-561,-2],[-539,-5.5]],
    [[-833.3,-252.6],[-830,-249],[-831,-242],[-839,-243],[-848,-247]],
    [[-862,-280],[-868,-285],[-873,-286],[-882,-276],[-873.7,-267]],
  ])walk(branch)
  function points(x,z){
    const line=geo.data.roads.find(r=>r[6][0]===x&&r[6][1]===z)[6]
    return line.flatMap((v,i)=>i%2?[]:[[v,line[i+1]]])
  }
  for(const start of [[-662.8,-237],[-690.4,-239],[-641.1,-199.4],[-860.8,-188.1],[-854.4,-286.8]])walk(points(...start))
  const lane=points(-514.2,158.1)
  walk(lane)
  walk(lane.slice(1),'drive')
  walk(points(-561,76.8).slice(0,10),'drive')
  const ridgeDrive=points(-788.6,-283.2)
  // Take the inside of the bend around the stair toe.
  walk([...ridgeDrive.slice(0,12),[-668,-237.8],[-665,-236.4],[-662.8,-235.1],[-659.8,-233.55],...ridgeDrive.slice(17)],'drive')
  const {archPosts,boundaries}=await server.ssrLoadModule('/src/anam-ridge-layout.ts')
  for(const [x,z] of [...archPosts,...boundaries.flat()])assert.ok(blocked(x,z))
  assert.ok(blocked(-596,-166),'CU stairs occupy the old straight shortcut')
  walk([[-604.7,-162.3],[-604.7,-168.5]])

  // A blocked sample silently removes an entire student circuit at load time.
  const {createWalkLoops}=await server.ssrLoadModule('/src/pedestrian-paths.ts')
  const north=(await createWalkLoops(geo)).find(loop=>loop.name==='안암역 → 안암학사 → 화정체육관')
  assert.ok(north?.people>0 && north.circuit)
  for(const [x,z] of [[-547.9,307.4],[-627.355,-138.825],[-854,-252],[-842.5,-239]]){
    assert.ok(north.frames.some((v,i)=>i%4===0 && Math.hypot(v-x,north.frames[i+2]-z)<.4),[x,z].join(','))
  }
})
