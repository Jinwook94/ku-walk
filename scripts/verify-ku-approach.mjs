import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { after, test } from 'node:test'
import { fileURLToPath } from 'node:url'
import { createServer } from 'vite'

const root=fileURLToPath(new URL('../',import.meta.url))
const vite=await createServer({root,configFile:false,server:{middlewareMode:true,ws:false},appType:'custom'})
after(()=>vite.close())

const {StreetMotion}=await vite.ssrLoadModule('/src/street-motion.ts')
const {exit2Point,kuAnamExit2,exit2Pole,cuCornerPole,exit2Bins}=await vite.ssrLoadModule('/src/ku-anam-exit2-layout.ts')
const {exit2Shops,oldExit2Roof}=await vite.ssrLoadModule('/src/ku-exit2-shops-layout.ts')
const {entranceFrame}=await vite.ssrLoadModule('/src/stations.ts')
const {Geography}=await vite.ssrLoadModule('/src/geo.ts')
const {kuCinemaPoint}=await vite.ssrLoadModule('/src/ku-media-hall-layout.ts')
const {naporiFittings,naporiFloor,naporiPlan,politicalBankBase,politicalBankFixtures,politicalBankFloor,politicalBankParkingPoint,politicalBankPoint,politicalBankPlan,politicalSalonFloor,politicalSalonFurniture,politicalSalonStairs,politicalSalonView}=
  await vite.ssrLoadModule('/src/ku-political-lane-layout.ts')
const {politicalGatePoint}=await vite.ssrLoadModule('/src/ku-political-gate-layout.ts')
const {westHallPortal,westHallPoint,westHallOut}=await vite.ssrLoadModule('/src/ku-liberal-arts-layout.ts')
const {politicsEntrances,politicsTreadHeight,sangnamSouth,southPorch}=await vite.ssrLoadModule('/src/ku-politics-hall-layout.ts')
const {campusWorld,campusHeading}=await vite.ssrLoadModule('/src/ku-campus-layout.ts')
const {monumentPoint,kuMonumentCourt,kuMonumentHeight,kuMonumentLevel}=await vite.ssrLoadModule('/src/ku-monument-layout.ts')
const {tigerPoint,tigerYaw,tigerCourtLevel,tigerTop}=await vite.ssrLoadModule('/src/ku-tiger-layout.ts')
const {sobaParkingLevel,sobaSurface,sobaCars,sobaName,sobaPoint,sobaYaw,sobaFloor,sobaBoards,oldSobaRoof,fantastic}=await vite.ssrLoadModule('/src/ku-soba-layout.ts')
const {elim,elimName,elimRoof}=await vite.ssrLoadModule('/src/ku-political-gate-shops-layout.ts')
const {ricoStair,passage,passagePoint,parkingMarker,printPoint,printRooms,printFrontNormal,printFloorLevel}=await vite.ssrLoadModule('/src/ku-print-house-layout.ts')
const {printWall,printBollards,printBins,marniPoint,marniNormal,marniPole,marniFloor,daeshinShop}=await vite.ssrLoadModule('/src/ku-marni-layout.ts')
const {mammothPoint,mammothNormal,mammothFloor,mammothUpper}=await vite.ssrLoadModule('/src/ku-mammoth-layout.ts')
const {darlingPoint,darlingNormal,darlingFloor,darlingStreetPole,rearShop}=await vite.ssrLoadModule('/src/ku-darling-layout.ts')
const {exitOneLamp,exitOneLowerShrubs,exitOneStairsView,exitOneHedge,exitOneIncline,exitOneInclineOpening,inclinePoint,exitOnePassagePoint,exitOnePassage,exitOneLowerLink,exitOneMarker,exitOneLimit,exitOneTaxiPoint}=await vite.ssrLoadModule('/src/ku-exit-one-approach-layout.ts')
const {streetLamps}=await vite.ssrLoadModule('/src/street-lamps.ts')
const {bongousseFloor,bongoussePlan,goryeodae101Name,goryeodae101Point,totoTeaFloor,totoTeaPlan}=
  await vite.ssrLoadModule('/src/ku-goryeodae-101-layout.ts')
const {alphaEntry,alphaLanding,juniperName,juniperPoint,juniperView}=await vite.ssrLoadModule('/src/ku-juniper-layout.ts')
const {mainHallTowerU,mainHallFront,mainHallSteps}=await vite.ssrLoadModule('/src/ku-main-hall-layout.ts')
const campus=new Geography(JSON.parse(readFileSync(new URL('../public/world/korea-university.json',import.meta.url),'utf8')))

test('Anam Exit 2 connects on foot through the campus to Korea University Station',()=>{
  const route=[
    // Walk straight to the crossing, then turn north into Goryeodae-ro 27-gil.
    exit2Point(1.57,0),exit2Point(39,0),[-481.7,360.6],[-484.8,357],
    // Jeonggyeongdae rear gate and the footpaths across the humanities campus.
    [-499.3,325],politicalGatePoint(-.65,-2.5),politicalGatePoint(-.65,4.2),[-487.6,311.5],[-480.5,318.4],
    // Stay on the paved apron in front of the projecting Sangnam stair walls.
    sangnamSouth.point(-4.34,7.44),sangnamSouth.point(4.34,7.44),[-465.1,330.5],[-460.2,325.2],[-433.5,297.1],
    [-431,294.5],[-427.1,290.3],[-416.5,277.8],kuCinemaPoint(-5.1,13.7),kuCinemaPoint(-2.8,18),
    kuCinemaPoint(-1.6,24.3),kuCinemaPoint(-.9,29.2),[-399,267],[-392,258.7],
    [-350.1,209.1],[-341.2,195.7],[-338,198.6],[-308.8,166],[-305.5,162.5],[-288.1,142.5],
    [-274.4,132.8],[-262.8,126.6],[-257.2,124.2],[-254.1,120.9],
    // Walk along the upper pavement behind the projecting staircase cheeks.
    ...[-34.75,-21.65,-.45,21.6,38.2,56.9].map(u=>campusWorld(u,126.8)),
    [-165.9,23.2],[-141.4,44.2],
    [-118.8,63.5],[-114.2,58.3],[-94.1,74.8],[-89.9,78.1],[-75.9,61.7],[-65.3,49.6],
    [-59.6,42.5],[-53.8,46.5],[-49.7,49.9],[-40.9,39.3],[-40.85,37.65],
    exitOnePassagePoint(-.21,2.20),exitOnePassagePoint(exitOnePassage.run+.35,2.20),
    ...exitOneLowerLink.slice(0,-1).toReversed(),[.1,3],
  ]
  const [x,z]=route[0]
  const motion=new StreetMotion(campus,streetLamps(campus))
  let pose={x,z,y:campus.rawHeight(x,z),angle:0}
  for (const [targetX,targetZ] of route.slice(1)) {
    for (let step=0;step<325;step++) {
      const dx=targetX-pose.x, dz=targetZ-pose.z
      const distance=Math.hypot(dx,dz)
      if (distance<.06) break
      pose=motion.move({...pose,angle:Math.atan2(dx,dz)},Math.min(distance,.20),0,'walk')
      assert.ok(pose.travelled>.002,`blocked before ${targetX},${targetZ} at ${pose.x},${pose.z}`)
    }
    assert.ok(Math.hypot(targetX-pose.x,targetZ-pose.z)<.06)
  }
})

test('Anam Exit 2 fits entirely between the shops and the north curb of Goryeodae-ro',()=>{
  const point=campus.data.points.find(p=>p[3]===kuAnamExit2.label)
  assert.deepEqual(point.slice(1,3),kuAnamExit2.mouth)
  assert.ok(!campus.data.buildings.some(oldExit2Roof))
  const {local,width,depth}=entranceFrame(campus,point)
  const motion=new StreetMotion(campus,streetLamps(campus))
  for(let j=0;j<=40;j++){
    const u=-depth*j/40
    const [x,,z]=local(-width/2-.12,0,u)
    const road=campus.nearest(x,z,true).segment
    assert.equal(road.road[5],'고려대로')
    const across=((z-road.az)*road.dx-(x-road.ax)*road.dz)/road.length
    assert.ok(across<road.leftEdge-.35,JSON.stringify({x,z,across,left:road.leftEdge}))
    assert.ok(z<exit2Point(u,kuAnamExit2.curb)[1]-.35)
  }
  const place=(u,d)=>motion.place(...exit2Point(u,d),28.3,0,'walk')
  const walk=(pose,u,d)=>{
    const [x,z]=exit2Point(u,d),dx=x-pose.x,dz=z-pose.z
    const to=motion.move({...pose,angle:Math.atan2(dx,dz)},Math.hypot(dx,dz),0,'walk')
    assert.ok(Math.hypot(to.x-x,to.z-z)<.03,JSON.stringify({u,d,to}))
    return to
  }
  // A single heading must clear the whole CU wall and the bank in both directions.
  for(const d of [-.55,0,.55,1.15]){
    const east=walk(place(1.98,d),61,d)
    walk(east,1.98,d)
  }
  let pose=place(-20.24,2.267)
  for(const u of [19.22,-20.24])pose=walk(pose,u,2.267)
  for(const {door,d} of exit2Shops){
    pose=place(door,2.267)
    pose=walk(pose,door,d+1.17)
    walk(pose,door,2.267)
  }
  for(const [u,d] of [[cuCornerPole.u,cuCornerPole.d],[exit2Pole.u,exit2Pole.d],...exit2Bins.map(u=>[u,-1.38]),[12,-2.035],[-depth,0],[2.91,-1.39]])assert.equal(place(u,d),undefined)
  const approach=place(2.15,0)
  const down=walk(approach,-5.24,0)
  assert.ok(down.y<approach.y-2.4)
  assert.ok(Math.abs(walk(down,2.15,0).y-approach.y)<.01)
})

test('Anam Exit 2 admits walking down the stairs while its glazed side is solid',()=>{
  const [point]=campus.data.points.filter(p=>p[0]===1 && p[3]==='안암|2')
  assert.ok(point)
  const {local,fx,fz}=entranceFrame(campus,point)
  const motion=new StreetMotion(campus,[])
  const [x,y,z]=local(0,0,1.2)
  const down=motion.move({x,y,z,angle:Math.atan2(-fx,-fz)},4.5,0,'walk')
  assert.equal(down.blocked,false)
  assert.ok(down.y<y-1.3)
  const [edgeX,edgeY,edgeZ]=local(2.35,0,-2.35)
  const side=motion.move({x:edgeX,y:edgeY,z:edgeZ,angle:Math.atan2(-fz,fx)},1.5,0,'walk')
  assert.equal(side.blocked,true)
})

test('both Sangnam Hall outdoor stairs reach their separate door levels',()=> {
  const motion = new StreetMotion(campus,[])
  const approachedHeights=[]
  for (const entrance of politicsEntrances) {
    const [x,z]=entrance.point(0,entrance.reach+.30)
    const y=campus.meshHeight(x,z)
    const angle=Math.atan2(-entrance.normal[0],-entrance.normal[1])
    const ascent=entrance.reach-.05
    const result=motion.move({x,y,z,angle},ascent,0,'walk')
    assert.equal(result.blocked,false)
    assert.ok(result.travelled>ascent-.03)
    assert.ok(result.y>y+.55)
    approachedHeights.push(result.y)
  }
  assert.ok(approachedHeights[1]-approachedHeights[0]>3)
})

test('Sangnam south stairs connect both vestibules and stop at the glazed doors and side walls',()=>{
  const entry=sangnamSouth
  const terrain=(x,z)=>campus.meshHeight(x,z)
  const floor=politicsTreadHeight(entry,0,terrain)
  const motion=new StreetMotion(campus,streetLamps(campus))
  const angle=Math.atan2(-entry.normal[0],-entry.normal[1])
  for(const side of [-1,1]){
    const u=side*1.54
    const [x,z]=entry.point(u,entry.reach+.52)
    const distance=entry.reach+.52+southPorch.depth-.54
    const inside=motion.move({x,z,angle,y:terrain(x,z)},distance,0,'walk')
    assert.ok(inside.travelled>distance-.02,'reach vestibule '+side)
    assert.ok(Math.abs(inside.y-floor)<.01)
    const stopped=motion.move(inside,1,0,'walk')
    assert.ok(stopped.travelled<.53)
    const outside=motion.move(inside,-distance,0,'walk')
    assert.ok(Math.hypot(outside.x-x,outside.z-z)<.02,'return to plaza '+side)
    for(let i=1;i<=entry.steps;i++){
      const d=.5+(i-.5)*(entry.reach-.5)/entry.steps
      const y=politicsTreadHeight(entry,i,terrain)
      assert.ok(Math.abs(campus.walkHeight(...entry.point(u,d),y)-y)<1e-6)
      assert.ok(campus.hitsBuilding(...entry.point(side*(entry.half+.15),d),y,.2,1.8))
    }
    const wall=entry.point(6*side,-.45)
    assert.ok(campus.hitsBuilding(...wall,terrain(...wall),.2,1.8))
  }
  assert.ok(campus.hitsBuilding(...entry.point(0,-.2),floor,.2,1.8))
})

test('West Hall admits pedestrians under the front arch and blocks both stone piers',()=> {
  const motion=new StreetMotion(campus,[])
  const angle=Math.atan2(-westHallOut[0],-westHallOut[1])
  for (const offset of [0,-3.01,3.01]) {
    const [x,z]=westHallPoint(westHallPortal.center+offset,3.6)
    const result=motion.move({x,z,y:campus.meshHeight(x,z),angle},2.8,0,'walk')
    assert.equal(result.blocked,offset!==0)
    assert.ok(offset===0 ? result.travelled>2.76 : result.travelled<.92)
  }
})


test('Main Hall front steps are walkable and end at the closed stone portal',()=> {
  const motion=new StreetMotion(campus,[])
  const [x,z]=campusWorld(mainHallTowerU,mainHallFront-mainHallSteps.length-.50)
  const y=campus.meshHeight(x,z)
  const approach={x,y,z,angle:campusHeading}
  const steps=motion.move(approach,1.92,0,'walk')
  assert.equal(steps.blocked,false)
  assert.ok(steps.travelled>1.89 && steps.y>y+.55)
  const portal=motion.move(approach,4,0,'walk')
  assert.equal(portal.blocked,true)
  assert.ok(portal.travelled>1.89 && portal.travelled<2.46)
})


test('the 4.18 Monument court has an open stair approach and solid stonework',()=> {
  const motion=new StreetMotion(campus,[])
  const {front,count}=kuMonumentCourt
  const [x,z]=monumentPoint(0,front-.5)
  const ground=(px,pz)=>campus.meshHeight(px,pz)
  const entry={x,z,y:ground(x,z),angle:campusHeading}
  const landing=motion.move(entry,4.8,0,'walk')
  const top=kuMonumentLevel(count,ground)
  assert.equal(landing.blocked,false)
  assert.ok(Math.abs(landing.y-top)<.015)
  assert.ok(landing.y>entry.y+2)
  const wall=motion.move(entry,10,0,'walk')
  assert.equal(wall.blocked,true)
  assert.ok(wall.travelled>4.8 && wall.travelled<6)
  assert.equal(campus.hitsBuilding(...monumentPoint(0,0),top+kuMonumentHeight+.05,.25,1.8),false)
  const [sideX,sideZ]=monumentPoint(3.06,-1.10)
  const edge=motion.move({x:sideX,z:sideZ,y:top,angle:campusHeading-Math.PI/2},1.4,0,'walk')
  assert.equal(edge.blocked,true)
  assert.ok(edge.travelled<.7)
})


test('the Tiger Statue forecourt opens onto the path and the sculpture is solid',()=> {
  const motion=new StreetMotion(campus,[])
  const [x,z]=tigerPoint(0,7)
  const ground=(px,pz)=>campus.meshHeight(px,pz)
  const entry={x,z,y:ground(x,z),angle:tigerYaw+Math.PI}
  const court=motion.move(entry,4.9,0,'walk')
  const level=tigerCourtLevel(ground)
  assert.equal(court.blocked,false)
  assert.ok(Math.abs(court.y-level)<.03)
  const statue=motion.move(entry,12,0,'walk')
  assert.equal(statue.blocked,true)
  assert.ok(statue.travelled>4.9 && statue.travelled<6)
  assert.equal(campus.hitsBuilding(...tigerPoint(.38,0),level+tigerTop+.05,.22,1.8),false)
  assert.equal(campus.hitsBuilding(...tigerPoint(.38,0),level+1.9,.22,1.8),true)
})


test('the print shop doorways admit pedestrians while glass and counters stay solid',()=> {
  const motion=new StreetMotion(campus,[])
  const angle=Math.atan2(-printFrontNormal[0],-printFrontNormal[1])
  const ground=(x,z)=>campus.meshHeight(x,z)
  for (const room of printRooms) {
    const start=(offset)=>{
      const [x,z]=printPoint(room.door+offset,-1.8)
      return {x,z,y:ground(x,z),angle}
    }
    const inside=motion.move(start(0),4.3,0,'walk')
    assert.equal(inside.blocked,false)
    assert.ok(Math.abs(inside.y-printFloorLevel(room.door,ground))<.02)
    const glass=motion.move(start(.85),4.3,0,'walk')
    assert.equal(glass.blocked,true)
    assert.ok(glass.travelled<1.8)
    const counter=motion.move(start(0),9,0,'walk')
    assert.equal(counter.blocked,true)
    assert.ok(counter.travelled>4.3 && counter.travelled<room.counter+1.95)
  }
})

test('No. 17 has a clear restaurant aisle, solid glazing and menu stands along the lane',()=>{
  const matches=campus.data.buildings.filter(b=>b[4]===sobaName)
  assert.equal(matches.length,1)
  assert.equal(matches[0][1],4)
  assert.ok(!campus.data.buildings.some(oldSobaRoof))
  const motion=new StreetMotion(campus,[])
  const ground=(x,z)=>campus.meshHeight(x,z)
  const start=(u,d=-2.82)=>{
    const [x,z]=sobaPoint(u,d)
    return {x,z,y:ground(x,z),angle:sobaYaw}
  }
  const inside=motion.move(start(5.67),6.18,0,'walk')
  assert.ok(inside.travelled>6.14,JSON.stringify(inside))
  assert.ok(Math.abs(inside.y-sobaFloor(ground))<.01)
  const back=motion.move({...inside,angle:sobaYaw+Math.PI},6.18,0,'walk')
  assert.ok(back.travelled>6.14)
  const window=motion.move(start(6.47),4,0,'walk')
  assert.ok(window.blocked && window.travelled<2.82)
  const seat=motion.move({...inside,angle:sobaYaw-Math.PI/2},3,0,'walk')
  assert.ok(seat.blocked && seat.travelled<2.1)
  for(const [u,d] of sobaBoards){
    const board=motion.move(start(u),3,0,'walk')
    assert.ok(board.blocked && board.travelled<2.82-d,JSON.stringify({u,d,board}))
  }
  const lane=motion.move({...start(-2),angle:sobaYaw-Math.PI/2},14.4,0,'walk')
  assert.ok(lane.travelled>14.35,JSON.stringify(lane))
})

test('No. 17 parking bays stop a walker before the bumpers and leave the street clear',()=>{
  const motion=new StreetMotion(campus,[])
  const x=-507.83
  const ground=(x,z)=>campus.meshHeight(x,z)
  const pavement=sobaFloor(ground)+sobaParkingLevel
  for(const u of [-3.5,-2,-.6]){
    const approach=[-2.28,-1.71,-1.14,-.57,0,.57].map(d=>sobaSurface(...sobaPoint(u,d),ground))
    assert.ok(approach.every((y,i)=>Number.isFinite(y) && (!i||Math.abs(y-approach[i-1])<.11)))
    assert.ok(Math.abs(approach.at(-1)-pavement)<.003)
  }
  for(const {z} of sobaCars){
    const start={x,z,y:campus.meshHeight(x,z),angle:-Math.PI/2}
    const walk=motion.move(start,5.4,0,'walk')
    assert.ok(walk.blocked && walk.travelled>2.3 && walk.travelled<3.3,JSON.stringify(walk))
  }
  const z=296.7
  const lane=motion.move({x,z,y:campus.meshHeight(x,z),angle:Math.PI},5.6,0,'walk')
  assert.ok(lane.travelled>5.55)
})

test('Fantastic has a separate stair to B1 with a solid divider and return path',()=>{
  const motion=new StreetMotion(campus,[])
  const ground=(x,z)=>campus.meshHeight(x,z)
  const [x,z]=sobaPoint(1.04,-2.51)
  const start={x,z,y:ground(x,z),angle:sobaYaw}
  const down=motion.move(start,9,0,'walk')
  assert.ok(down.travelled>8.96,JSON.stringify(down))
  assert.ok(Math.abs(down.y-sobaFloor(ground)+fantastic.count*fantastic.rise)<.01)
  for(const angle of [sobaYaw,sobaYaw+Math.PI/2,sobaYaw-Math.PI/2]){
    const wall=motion.move({...down,angle},1.7,0,'walk')
    assert.ok(wall.blocked && wall.travelled<.72,JSON.stringify(wall))
  }
  const back=motion.move({...down,angle:sobaYaw+Math.PI},9,0,'walk')
  assert.ok(back.travelled>8.96 && Math.abs(start.y-back.y)<.21)
})

test('No. 15 replaces one anonymous roof and has a walkable Mega Coffee doorway',()=>{
  const shops=campus.data.buildings.filter(b=>b[4]===elimName)
  assert.equal(shops.length,1)
  assert.equal(shops[0][1],4)
  assert.ok(!campus.data.buildings.some(elimRoof))
  const motion=new StreetMotion(campus,[])
  const ground=(x,z)=>campus.meshHeight(x,z)
  const start=(u,d)=>{
    const [x,z]=elim.point(u,d)
    return {x,z,y:ground(x,z),angle:-Math.PI/2}
  }
  const walk=(u,d,travel)=>motion.move(start(u,d),travel,0,'walk')
  const inside=walk(3.85,-2.86,6.02)
  assert.ok(inside.travelled>5.97,JSON.stringify(inside))
  assert.ok(Math.abs(inside.y-elim.base(ground)-elim.plan.floor)<.01)
  const back=motion.move({...inside,angle:Math.PI/2},6.02,0,'walk')
  assert.ok(back.travelled>5.97)
  for(const [u,limit] of [[1.57,1.4],[3.26,2.0],[5.18,2.86],[7.51,.8],[-3.2,3.4]]){
    const result=walk(u,-2.86,4)
    assert.ok(result.blocked && result.travelled<limit,JSON.stringify({u,result}))
  }
  const lane=motion.move({...start(-6.75,-3.2),angle:Math.PI},15,0,'walk')
  assert.ok(lane.travelled>14.95,JSON.stringify(lane))
})

test('Rico Queen steps lead to a contained lower landing and back to the print street',()=>{
  const stair=ricoStair,ground=(x,z)=>campus.meshHeight(x,z)
  const angle=Math.atan2(-printFrontNormal[0],-printFrontNormal[1])
  const [x,z]=printPoint(stair.center,-1.52)
  const motion=new StreetMotion(campus,[])
  const down=motion.move({x,z,y:ground(x,z),angle},7.2,0,'walk')
  assert.ok(down.travelled>7.16,JSON.stringify(down))
  assert.ok(Math.abs(down.y-printFloorLevel(stair.center,ground)+stair.count*stair.rise)<.01)
  for(const turn of [0,Math.PI/2,-Math.PI/2]){
    const edge=motion.move({...down,angle:angle+turn},1.8,0,'walk')
    assert.ok(edge.blocked && edge.travelled<.84)
  }
  const back=motion.move({...down,angle:angle+Math.PI},7.2,0,'walk')
  assert.ok(back.travelled>7.16 && Math.abs(back.y-ground(x,z))<.2)
})

test('the meter wall, brick pier, metal gate and print shop parking marker stop pedestrians',()=>{
  const motion=new StreetMotion(campus,[])
  const start=([x,z],angle)=>({x,z,y:campus.meshHeight(x,z),angle})
  for(const u of [.44,1.19,2.06,3.05]) {
    const result=motion.move(start(passagePoint(u,.83),Math.atan2(passage.uz,-passage.ux)),1.7,0,'walk')
    assert.ok(result.blocked && result.travelled<.84, 'gate at '+u+' travelled '+result.travelled)
  }
  const heading=Math.atan2(-printFrontNormal[0],-printFrontNormal[1])
  const marker=motion.move(start(printPoint(parkingMarker.u,-2.4),heading),1.9,0,'walk')
  assert.ok(marker.blocked && marker.travelled<1)
  const lane=motion.move(start(printPoint(-3,-2.9),heading-Math.PI/2),12,0,'walk')
  assert.equal(lane.blocked,false)
})

test('Goryeodae-ro 27-gil preserves the measured rise and the crest past the rear gate',()=>{
  // 2026-09-22 12:23:40 to 12:23:05. Relative camera elevations from the
  // southernmost station. Check the actual triangular terrain at survey X/Z.
  const stations=[
    [-478.98,365.84,0.00],[-480.39,360.95,0.18],[-483.05,356.58,0.28],[-485.69,352.42,0.36],
    [-487.95,347.91,0.52],[-490.14,343.25,0.67],[-492.26,338.58,0.78],[-494.76,334.08,0.92],
    [-497.08,329.63,0.99],[-498.88,324.93,1.00],[-500.69,320.30,1.06],[-502.47,315.64,1.11],
    [-503.70,310.92,1.14],[-504.87,306.20,1.09],[-505.71,301.45,1.07],[-506.08,296.73,1.02],
  ]
  const [x0,z0]=stations[0],datum=campus.meshHeight(x0,z0)
  assert.ok(Math.abs(datum-28.67)<.02)
  for(const [x,z,rise] of stations) {
    const y=campus.meshHeight(x,z)
    assert.ok(Math.abs(y-datum-rise)<.05,JSON.stringify({x,z,expected:rise,actual:y-datum}))
  }
  const gate=campus.meshHeight(-500.69,320.30),crest=campus.meshHeight(-503.70,310.92)
  assert.ok(crest>gate && crest>campus.meshHeight(-506.08,296.73))
})

test('Seoksil side passage opens from the alley but the bank service door and chained cones stay solid',async()=>{
  const {bankAlleyPoint:point,seoksilFloor,bankBlackCone,politicalBankStops}=await vite.ssrLoadModule('/src/ku-political-lane-layout.ts')
  const ground=(x,z)=>campus.meshHeight(x,z)
  const motion=new StreetMotion(campus,streetLamps(campus))
  const start=point(1.56,-2.04),end=point(1.56,4.14)
  const angle=Math.atan2(end[0]-start[0],end[1]-start[1])
  const pose=motion.place(...start,ground(...start),angle,'walk')
  assert.ok(pose)
  const inside=motion.move({...pose,angle},6.18,0,'walk')
  assert.ok(Math.hypot(inside.x-end[0],inside.z-end[1])<.03,JSON.stringify(inside))
  assert.ok(Math.abs(inside.y-seoksilFloor(ground))<.01)
  const outside=motion.move({...inside,angle},-6.18,0,'walk')
  assert.ok(Math.hypot(outside.x-start[0],outside.z-start[1])<.03)
  for(const p of [point(1.56,4.82),point(2.73,1),point(3.94,.01),bankBlackCone,...politicalBankStops,point(6.9,-1.31)]) {
    assert.ok(campus.hitsBuilding(...p,ground(...p),.22,1.8),JSON.stringify(p))
  }
  const gap=point(4.33,-1.31)
  assert.ok(!campus.hitsBuilding(...gap,ground(...gap),.22,1.8))
})

test('the rear copy shop opens from the alley and its glazing, walls and utility pole are solid',()=> {
  const motion=new StreetMotion(campus,[])
  const angle=Math.atan2(-darlingNormal[0],-darlingNormal[1])
  const ground=(x,z)=>campus.meshHeight(x,z)
  const start=(offset=0)=>{
    const [x,z]=darlingPoint(rearShop.door+offset,-1.9)
    return {x,z,y:ground(x,z),angle}
  }
  const inside=motion.move(start(),4.3,0,'walk')
  assert.equal(inside.blocked,false)
  assert.ok(Math.abs(inside.y-darlingFloor(rearShop.door,ground))<.02)
  const glass=motion.move(start(.94),4.3,0,'walk')
  assert.equal(glass.blocked,true)
  assert.ok(glass.travelled<1.9)
  const rearWall=motion.move(start(),10,0,'walk')
  assert.equal(rearWall.blocked,true)
  assert.ok(rearWall.travelled>4.3 && rearWall.travelled<9)
  assert.equal(campus.walkable(...darlingStreetPole),false)
})

test('the cafe and Dajeong Sobaan staircase have separate usable entrances',()=> {
  const motion=new StreetMotion(campus,[])
  const angle=Math.atan2(-mammothNormal[0],-mammothNormal[1])
  const ground=(x,z)=>campus.meshHeight(x,z)
  function walk(u,distance) {
    const [x,z]=mammothPoint(u,-1.9)
    let pose={x,z,y:ground(x,z),angle}
    for(let i=0;i<Math.round(distance/.05);i++) {
      pose=motion.move(pose,.05,0,'walk')
      if(pose.blocked && pose.travelled<.002) break
    }
    return {...pose,total:Math.hypot(pose.x-x,pose.z-z)}
  }
  const cafe=walk(2.70,3.30), base=mammothFloor(ground)
  assert.ok(cafe.total>3.23 && Math.abs(cafe.y-base)<.03)
  assert.ok(walk(3.49,3.30).total<1.9)
  assert.ok(walk(2.70,7).total<5.21)
  const landing=walk(.925,7.15)
  assert.ok(landing.total>7.09 && Math.abs(landing.y-base-mammothUpper)<.03)
  const upstairs=motion.move({...landing,angle:angle-Math.PI/2},1.46,0,'walk')
  assert.equal(upstairs.blocked,false)
  assert.ok(upstairs.travelled>1.41 && Math.abs(upstairs.y-landing.y)<.03)
  assert.ok(walk(.925,8).total<7.33)
})

test('Daeshin poster wall, gate and curb fixtures stop walkers without closing the lane',()=>{
  const {sx,sz,tx,tz,span}=printWall
  const motion=new StreetMotion(campus,[])
  const start=(u)=>{
    const x=sx+tx*u-tz*1.65,z=sz+tz*u+tx*1.65
    return {x,z,y:campus.meshHeight(x,z),angle:Math.atan2(tz,-tx)}
  }
  for(const u of [2.6,6.4,span-.22,...printBollards,...printBins]) {
    const result=motion.move(start(u),2.5,0,'walk')
    assert.ok(result.blocked && result.travelled<2, 'wall at '+u+' travelled '+result.travelled)
  }
  const lane=motion.move({...start(0),angle:Math.atan2(tx,tz)},span,0,'walk')
  assert.equal(lane.blocked,false)
})

test('Daeshin can be entered through its glass door and the curbside pole is solid',()=> {
  const motion=new StreetMotion(campus,[])
  const angle=Math.atan2(-marniNormal[0],-marniNormal[1])
  const ground=(x,z)=>campus.meshHeight(x,z)
  const start=(offset=0)=>{
    const [x,z]=marniPoint(daeshinShop.door+offset,-1.85)
    return {x,z,y:ground(x,z),angle}
  }
  const inside=motion.move(start(),3.55,0,'walk')
  assert.equal(inside.blocked,false)
  assert.ok(Math.abs(inside.y-marniFloor(ground))<.03)
  const glass=motion.move(start(.87),3.55,0,'walk')
  assert.equal(glass.blocked,true)
  assert.ok(glass.travelled<1.85)
  const counter=motion.move(start(),7,0,'walk')
  assert.equal(counter.blocked,true)
  assert.ok(counter.travelled>3.55 && counter.travelled<4.58)
  assert.equal(campus.walkable(...marniPole),false)
})

test('Stone tiger steps join the subway landing to the POSCO lounge in both directions',async()=>{
  const {tigerStair:t,tigerStepEdges,tigerStairY}=await vite.ssrLoadModule('/src/ku-exit-one-approach-layout.ts')
  const motion=new StreetMotion(campus,streetLamps(campus))
  const mid=(t.left+t.right)/2,turn=(t.turn+t.end)/2
  for(const s of tigerStepEdges) {
    const [x,z]=inclinePoint(s+.03,mid)
    assert.ok(Math.abs(campus.surfaceHeight(x,z,tigerStairY(s)) - tigerStairY(s))<.001)
    assert.ok(Math.abs(tigerStairY(s+.03)-tigerStairY(s-.03)-t.rise)<.001)
    assert.equal(motion.place(x,z,tigerStairY(s),0,'drive'),undefined)
  }
  for(const p of [[10,t.left],[16,t.right],[t.end,9],[t.turn,11]]) {
    const [x,z]=inclinePoint(...p)
    assert.ok(campus.hitsBuilding(x,z,tigerStairY(p[0]),.19,1.8))
  }
  const {poscoWestPoint:west,poscoWestDoor:door}=await vite.ssrLoadModule('/src/ku-posco-west-layout.ts')
  const {lyceumPorchPoint:point,lyceumThird}=await vite.ssrLoadModule('/src/ku-station-court-layout.ts')
  const route=[inclinePoint(.12,mid),inclinePoint(turn,mid),inclinePoint(turn,t.exit),[-31.91,25.95],[-32.02,21.77],
    [-33.10,18.46],west(door,-2.55),west(door,0),west(door,2.44),point(-36.10,17.59),point(-29.1,17.59)]

  for(const path of [route,route.toReversed()]) {
    const [x,z]=path[0]
    let pose=motion.place(x,z,path===route?campus.meshHeight(x,z):lyceumThird,0,'walk')
    assert.ok(pose)
    for(const [u,v] of path.slice(1)) {
      const angle=Math.atan2(u-pose.x,v-pose.z)
      pose=motion.move({...pose,angle},Math.hypot(u-pose.x,v-pose.z),0,'walk')
      assert.ok(Math.hypot(pose.x-u,pose.z-v)<.03,JSON.stringify({pose,u,v}))
    }
    if(path===route) assert.ok(Math.abs(pose.y-lyceumThird)<.01)
    else assert.ok(Math.abs(pose.y-motion.place(...route[0],25,0,'walk').y)<.025)
  }
})

test('Exit 1 bend keeps both tracks open above the booth and blocks reverse travel into the bollards',async()=>{
  const {bendSegments,bendRoad,bendWalk,poscoBendLift}=await vite.ssrLoadModule('/src/ku-posco-west-layout.ts')
  const {bendTrees,bendHedge,exitOneSignPost}=await vite.ssrLoadModule('/src/ku-exit-one-approach-layout.ts')
  const motion=new StreetMotion(campus,streetLamps(campus))
  for(const p of [...bendTrees,...bendHedge,exitOneSignPost])assert.equal(campus.walkable(p[0],p[1]),false)
  for(const side of [-1,1]) {
    const segments=side===1?bendSegments:bendSegments.toReversed()
    const [x,z]=segments[0].point(side===1?0:1,side*1.39)
    let pose={x,z,y:campus.meshHeight(x,z)+bendRoad,angle:0}
    for(const segment of segments) {
      const {point}=segment
      const p=point(.5,side*1.39),q=point(.5,side*4.45)
      assert.equal(poscoBendLift(...p),bendRoad)
      assert.equal(poscoBendLift(...q),bendWalk)
      assert.equal(motion.place(...q,campus.meshHeight(...q),0,'drive'),undefined)
      const [a,b]=point(side===1?1:0,side*1.39)
      const angle=Math.atan2(a-pose.x,b-pose.z)
      pose=motion.move({...pose,angle},Math.hypot(a-pose.x,b-pose.z),0,'drive')
      if(side===-1 && segment===bendSegments[0]){
        assert.ok(pose.blocked && pose.travelled>1 && pose.travelled<4,JSON.stringify(pose))
      } else assert.ok(Math.hypot(pose.x-a,pose.z-b)<.04,JSON.stringify({a,b,pose}))
    }
  }
  const {point}=bendSegments[0]
  const a=point(.635,-4.64),b=point(.635,4.64)
  const angle=Math.atan2(b[0]-a[0],b[1]-a[1])
  const start=motion.place(...a,campus.meshHeight(...a),angle,'walk')
  assert.ok(start)
  const result=motion.move({...start,angle},Math.hypot(b[0]-a[0],b[1]-a[1]),0,'walk')
  assert.ok(Math.hypot(result.x-b[0],result.z-b[1])<.04,JSON.stringify(result))
})

test('Centennial booth admits a car through the raised arm, separates pedestrians and follows the parking turn',async()=>{
  const {gatePoint:at,garagePoint,garageLength,garageEdge,boothView,centennialGarageView,gateRoadView,gateBollards,gatePlanters,
    gardenTrees,gardenPines,gardenRocks,gardenLamp,gardenCabinet,parkingGardenView}=
    await vite.ssrLoadModule('/src/ku-centennial-gate-layout.ts')
  const {bendCrossView}=await vite.ssrLoadModule('/src/ku-posco-west-layout.ts')
  const motion=new StreetMotion(campus,streetLamps(campus))
  for(const [x,z,a] of [boothView,centennialGarageView,gateRoadView,bendCrossView,parkingGardenView]){
    assert.ok(motion.place(x,z,campus.meshHeight(x,z),a,'walk'),JSON.stringify({x,z}))
  }
  const travel=(route,mode)=>{
    const [[x,z],[qx,qz]]=route
    let pose=motion.place(x,z,campus.meshHeight(x,z),Math.atan2(qx-x,qz-z),mode)
    assert.ok(pose,JSON.stringify({x,z,mode}))
    for(const [a,b] of route.slice(1)){
      const angle=Math.atan2(a-pose.x,b-pose.z)
      pose=motion.move({...pose,angle},Math.hypot(a-pose.x,b-pose.z),0,mode)
      assert.ok(Math.hypot(a-pose.x,b-pose.z)<.05,JSON.stringify({a,b,pose,mode}))
    }
  }
  travel([at(-23,1.65),at(13,1.65)],'drive')
  const sidewalk=[at(-47.5,7.4),at(-32,6.35),at(-25,5.1),at(-13,4.97),at(11,4.97)]
  travel(sidewalk,'walk')
  travel([...sidewalk].reverse(),'walk')
  travel([at(-16.3,2.8),at(-16.3,5.5)],'walk')
  for(const [s,u] of [...gardenTrees,...gardenPines,...gardenRocks,gardenLamp,gardenCabinet,[-21,3.65]]){
    const p=at(s,u)
    assert.ok(!motion.place(...p,campus.meshHeight(...p),0,'walk'),'garden fixture '+[s,u])
  }
  travel([at(5.51,-5.22),at(5.51,5.29)],'walk')
  const arc=Array.from({length:56},(_,i)=>garagePoint(6+(garageLength-7)*i/55,0))
  const turn=Array.from({length:17},(_,i)=>{
    const a=i*Math.PI/32
    return at(-4.35+4.35*Math.sin(a),6-4.35*Math.cos(a))
  })
  travel([at(-15,1.65),...turn,...arc.slice(1)],'drive')
  for(const d of [7.1,10,14,16,19,23,26,29])for(const side of [-1,1])
    assert.equal(campus.walkable(...garagePoint(d,garageEdge*side)),false)
  for(const p of [at(1,0),at(3.62,3.14),...gateBollards.map(u=>at(3.79,u)),...gatePlanters.map(s=>at(s,0))])
    assert.equal(campus.walkable(...p),false)
})

test('Both channels of the Exit 1 incline pass between the stones and the handrails',()=>{
  const motion=new StreetMotion(campus,streetLamps(campus))
  const {divider,stops,end}=exitOneIncline
  for(const d of [-.7,1.26]) {
    const [x,z]=inclinePoint(0,d),[u,v]=inclinePoint(end,d)
    const angle=Math.atan2(u-x,v-z)
    const pose=motion.place(x,z,campus.meshHeight(x,z),angle,'walk')
    assert.ok(pose)
    const result=motion.move({...pose,angle},end,0,'walk')
    assert.ok(Math.hypot(result.x-u,result.z-v)<.03,JSON.stringify({d,result,u,v}))
  }
  for(const [s,d] of [[4,divider],[end-.1,divider],[3.5,3],[3.04,4.18],...stops.map(d=>[3.33,d])]) {
    assert.equal(campus.walkable(...inclinePoint(s,d)),false)
  }
})

test('Exit 1 granite tiger sits on its plinth and the globe lamp posts stay outside the ramp',async()=>{
  const {inclineGlobes}=await vite.ssrLoadModule('/src/ku-exit-one-approach-layout.ts')
  for(const [s,d] of inclineGlobes){
    assert.equal(campus.walkable(...inclinePoint(s,d)),false)
    assert.equal(campus.walkable(...inclinePoint(s,-1.8)),true)
  }
  const {inclineTigerGeometry}=await vite.ssrLoadModule('/src/ku-incline-landmarks.ts')
  const {graniteMaterial}=await vite.ssrLoadModule('/src/ku-stone-carving.ts')
  const material=graniteMaterial()
  const tiger=inclineTigerGeometry(material)
  tiger.computeBoundingBox()
  const {min,max}=tiger.boundingBox
  assert.ok(min.y<=0 && min.y>-.04 && max.y>.5 && max.y<.55)
  assert.ok(min.x>-.265 && max.x<.265 && min.z>-.48 && max.z<.487)
  const color=tiger.getAttribute('color')
  assert.ok(color.count===tiger.getAttribute('position').count && color.array.every(Number.isFinite))
  tiger.dispose()
  material.dispose()
})

test('Exit 1 stone joints stay aligned across the ramp and meet the subway apron',async()=>{
  const {drawExitOneApproach}=await vite.ssrLoadModule('/src/ku-exit-one-approach.ts')
  const {inclineY,plantedBankY,tigerStair,tigerStairY,tigerStepEdges}=await vite.ssrLoadModule('/src/ku-exit-one-approach-layout.ts')
  const {kuSidewalkPavers,kuEvergreenFoliage}=await vite.ssrLoadModule('/src/ku-street-materials.ts')
  const {GeometryBatch}=await vite.ssrLoadModule('/src/meshes.ts')
  const {Group,MeshBasicMaterial}=await import('three')
  const ground=(x,z)=>campus.meshHeight(x,z)
  const {half,forecourt}=exitOneIncline
  for(const d of [-half,-1,0,1,half])
    assert.ok(Math.abs(inclineY(forecourt,d,ground)-ground(...inclinePoint(forecourt,d))-.22)<.001)
  for(const s of [0,1,1.65,2,3.2]){
    const crossfall=inclineY(s,half,ground)-inclineY(s,-half,ground)
    assert.ok(Math.abs(crossfall)<(s===0?.31:s===1?.13:.08))
    assert.equal(inclineY(s,half,ground),plantedBankY(s,half,ground))
  }
  for(const d of [tigerStair.left,5.64,tigerStair.right])
    assert.equal(plantedBankY(tigerStair.start,d,ground),tigerStairY(tigerStair.start))
  const batch=new GeometryBatch(),group=new Group(),material=new MeshBasicMaterial()
  drawExitOneApproach(batch,campus,()=>{})
  batch.finish(group,material,'incline')
  const mesh=group.children[0].geometry
  const {position,normal,textureMeters:uv,detail}=mesh.attributes
  const [stepX,stepZ]=inclinePoint(tigerStepEdges[0],tigerStair.left)
  let stones=0,needles=0,firstRiser=false
  for(let i=0;i<position.count;i++){
    if(detail.getX(i)===20 && Math.hypot(position.getX(i)-stepX,position.getZ(i)-stepZ)<.001){
      assert.ok(Math.abs(position.getY(i)-tigerStair.bottom)<.001)
      firstRiser=true
    }
    if(detail.getX(i)===kuEvergreenFoliage && detail.getY(i)===2)needles++
    if(detail.getX(i)!==kuSidewalkPavers || detail.getY(i)!==11)continue
    const s=uv.getY(i),d=uv.getX(i),[x,z]=inclinePoint(s,d)
    const y=(d>half?plantedBankY:inclineY)(s,d,ground)
    const actual=[position.getX(i),position.getY(i),position.getZ(i)]
    assert.ok(Math.hypot(x-actual[0],y-actual[1],z-actual[2])<.001,JSON.stringify({s,d,x,y,z,actual}))
    assert.ok(normal.getY(i)>0)
    stones++
  }
  assert.ok(stones>1000 && needles>1000 && firstRiser)
  mesh.dispose()
  material.dispose()
})

test('Exit 1 uphill paving follows the path instead of the adjacent bank',()=>{
  const motion=new StreetMotion(campus,streetLamps(campus))
  const height=([x,z])=>campus.surfaceHeight(x,z,campus.meshHeight(x,z))
  const {length,half}=exitOneIncline
  for(let s=5;s<length-5;s+=.5) {
    const center=inclinePoint(s,0)
    assert.ok(exitOneInclineOpening.planes.every(([a,b,c])=>a*center[0]+b*center[1]>c))
    assert.ok(Math.abs(height(inclinePoint(s,-2))-height(inclinePoint(s,2)))<.081)
    assert.ok(Math.abs(height(center)-height(inclinePoint(s-.5,0)))<.05)
    assert.equal(motion.place(...center,height(center),0,'drive'),undefined)
    for(const side of [-half,half]) assert.equal(campus.walkable(...inclinePoint(s,side)),false)
  }
  assert.equal(campus.walkable(...exitOneLamp),false)
  assert.equal(campus.walkable(exitOneStairsView[0],exitOneStairsView[1]),true)
  for(const [x,z,s] of exitOneLowerShrubs) {
    assert.equal(campus.walkable(x,z),false)
    assert.equal(campus.walkable(...exitOnePassagePoint(s,2.13)),true)
  }
  for(const shrub of exitOneHedge) assert.equal(campus.walkable(...shrub),false)
})

test('Anam-ro sidewalk joints maintain the same physical pitch across alleys',async()=>{
  const {stationSlab,stationRepeat}=await vite.ssrLoadModule('/src/ku-station-finishes.ts')
  const {ranges}=await vite.ssrLoadModule('/src/ku-anam-station-road-layout.ts')
  for(const [start,end] of [[0,40.6],...ranges]){
    const slab=stationSlab(start,end)
    const {uv,position}=slab.attributes
    for(let j=0;j<uv.count;j++){
      const u=position.getX(j)-(start+end)/2
      assert.ok(Math.abs(uv.getX(j)*stationRepeat-u)<.00002,'slab '+start+' '+end)
    }
    slab.dispose()
  }
})

test('Korea University Exit 1 has a continuous return route down the stairwell and solid side walls',async()=>{
  const {entranceStairs,streetStairAt,stairRise}=await vite.ssrLoadModule('/src/stations.ts')
  const exit=campus.data.points.find(p=>p[3]==='고려대|1')
  const stairs=entranceStairs(campus).get(exit)
  assert.equal(stairs.steps,21)
  const {local,fx,fz}=entranceFrame(campus,exit)
  const motion=new StreetMotion(campus,streetLamps(campus))
  for(const u of [-1.4,0,1.4]) {
    const [x,,z]=local(u,0,3.54)
    const start=motion.place(x,z,campus.meshHeight(x,z),0,'walk')
    assert.ok(start)
    const angle=Math.atan2(-fx,-fz)
    const down=motion.move({...start,angle},9.82,0,'walk')
    assert.ok(Math.abs(down.travelled-9.82)<.02)
    assert.ok(Math.abs(down.y-(stairs.y+stairs.landingY-stairs.steps*stairRise))<.015)
    assert.equal(streetStairAt(campus,down.x,down.z),exit)
    assert.equal(motion.place(down.x,down.z,down.y,angle,'drive'),undefined)
    const up=motion.move({...down,angle:angle+Math.PI},9.82,0,'walk')
    assert.ok(Math.hypot(up.x-x,up.z-z,up.y-start.y)<.03)
  }
  for(const side of [-1,1]) {
    const [x,y,z]=local(3.18*side,-1,-2)
    assert.equal(campus.hitsBuilding(x,z,y,.19,1.8),true)
  }
})

test('LG-POSCO lounge connects the Lyceum link and west door around solid study furniture',async()=>{
  const {lyceumPorchPoint:point,lyceumThird,poscoStudyTables,poscoPillars,poscoLoungeSeats}=
    await vite.ssrLoadModule('/src/ku-station-court-layout.ts')
  const {poscoWestPoint:west,poscoWestDoor:door,poscoWestPortal:portal}=
    await vite.ssrLoadModule('/src/ku-posco-west-layout.ts')
  const motion=new StreetMotion(campus,streetLamps(campus))
  const path=[point(-18.86,10.33),point(-18.86,14.95),point(-29.1,14.95),point(-29.1,17.59),
    point(-36.10,17.59),west(door,2.44),west(door,0)]
  for(const route of [path,path.toReversed()]) {
    let [x,z]=route[0],y=route===path?lyceumThird:portal.floor
    for(const [a,b] of route.slice(1)) {
      const moved=motion.move({x,z,y,angle:Math.atan2(a-x,b-z)},Math.hypot(a-x,b-z),0,'walk')
      assert.ok(Math.hypot(moved.x-a,moved.z-b)<.025,JSON.stringify({a,b,moved}))
      ;({x,z,y}=moved)
    }
    assert.ok(Math.abs(y-(route===path?portal.floor:lyceumThird))<.01)
  }
  for(const [u,d] of [...poscoStudyTables,...poscoPillars,...poscoLoungeSeats,[-30.54,20.21]]) {
    assert.equal(campus.hitsBuilding(...point(u,d),lyceumThird,.2,1.8),true)
  }
  assert.equal(campus.hitsBuilding(...point(-29.1,16.48),lyceumThird,.2,1.8),false)
})

test('Lyceum book lounge stairs reach the POSCO bridge and reverse without using a lift',async()=>{
  const {lyceumPorchPoint:point,lyceumPorch,lyceumThird}=await vite.ssrLoadModule('/src/ku-station-court-layout.ts')
  const {atrium,atriumRise,atriumTread,atriumColumn,atriumKiosk,atriumDesks,atriumTables}=await vite.ssrLoadModule('/src/ku-lyceum-atrium-layout.ts')
  const motion=new StreetMotion(campus,streetLamps(campus))
  const start=[[3.515,-1],[3.515,6.18],[15,6.18],[15,15.62]]
  const pair=[[18.64,15.62],[18.64,9.72],[16.94,9.72],[16.94,15.62]]
  const route=[...start,...pair,...pair,[15,15.62],[15,6.18],[4,6.18],[4,7.77],
    [-.45,7.77],[-16.51,10.33],[-18.86,10.33],[-18.86,14.95],[-22.16,14.95]]
  for(const path of [route,route.toReversed()]) {
    const [x,z]=point(...path[0])
    let pose={x,z,y:path===route?lyceumPorch.floor:lyceumThird}
    let changes=0
    for(const [u,d] of path.slice(1)) {
      const [a,b]=point(u,d),angle=Math.atan2(a-pose.x,b-pose.z)
      const distance=Math.hypot(a-pose.x,b-pose.z),n=Math.ceil(distance/.14)
      for(let i=0;i<n;i++) {
        const next=motion.move({...pose,angle},distance/n,0,'walk')
        if(u>12 && Math.abs(next.y-pose.y)>.01) {
          assert.ok(Math.abs(Math.abs(next.y-pose.y)-atriumRise/atrium.steps)<.001,JSON.stringify({pose,next}))
          changes++
        }
        pose=next
      }
      assert.ok(Math.hypot(a-pose.x,b-pose.z)<.02,JSON.stringify({u,d,pose}))
    }
    assert.equal(changes,atrium.steps*4)
  }
  for(const [u,d] of [atriumColumn,atriumKiosk,...atriumDesks.map(x=>[x,12.74]),...atriumTables.map(x=>[x,11.57]),[16.94,12]]) {
    assert.ok(campus.hitsBuilding(...point(u,d),lyceumPorch.floor,.2,1.8))
  }
  const p=point(18.64,atrium.far-atriumTread*4.5)
  assert.equal(motion.place(...p,lyceumPorch.floor+atriumRise*5/atrium.steps,0,'drive'),undefined)
})

test('Lyceum lifts board at 1F and 3F and the covered walk turns into LG-POSCO 2F',async()=>{
  const {lyceumPorchPoint:point,lyceumLiftAt,lyceumThird,lyceumPorch,lyceumLifts}=
    await vite.ssrLoadModule('/src/ku-station-court-layout.ts')
  const {lyceumLiftFrame}=await vite.ssrLoadModule('/src/ku-lyceum-lift.ts')
  const motion=new StreetMotion(campus,streetLamps(campus))
  for(const car of lyceumLifts) for(const from of [lyceumPorch.floor,lyceumThird]) {
    const start=lyceumLiftAt(...point(car,8.38),from)
    assert.equal(start.car,car)
    for(let i=0;i<=72;i++) {
      const frame=lyceumLiftFrame({...start,elapsed:i/10})
      if(Math.abs(frame.height-from)>.001 && Math.abs(frame.height-start.to)>.001) {
        assert.equal(frame.origin+frame.destination,0)
        assert.ok(frame.d>10)
      }
      if(frame.done) {
        assert.equal(frame.height,start.to)
        assert.equal(campus.hitsBuilding(...point(car,frame.d),frame.height,.23,1.8),false)
      }
    }
  }
  const route=[[3.06,8.45],[3.06,7.77],[0,7.77],[-16,10.33],[-18.86,10.33],[-18.86,15.7]]
  for(const points of [route,route.toReversed()]) {
    let [x,z]=point(...points[0])
    for(const target of points.slice(1)) {
      const [a,b]=point(...target)
      const result=motion.move({x,z,y:lyceumThird,angle:Math.atan2(a-x,b-z)},Math.hypot(a-x,b-z),0,'walk')
      assert.ok(Math.hypot(result.x-a,result.z-b)<.025,JSON.stringify({target,result}))
      assert.equal(result.y,lyceumThird)
      x=result.x
      z=result.z
    }
  }
  assert.equal(campus.hitsBuilding(...point(-8,7.38),lyceumThird,.25,1.8),true)
  assert.equal(campus.hitsBuilding(...point(-17.3,12.08),lyceumThird,.25,1.8),true)
  assert.notEqual(campus.surfaceHeight(...point(-8,9),23,'walk'),lyceumThird)
})

test('Lyceum station porch leads through the sliding doors to the lift bank and back',async()=>{
  const {lyceumPorch,lyceumPorchPoint:point,stationLinkA:a,stationLinkB:b}=
    await vite.ssrLoadModule('/src/ku-station-court-layout.ts')
  const motion=new StreetMotion(campus,streetLamps(campus))
  const u=(lyceumPorch.left+lyceumPorch.right)/2
  const [x,z]=point(u,-1.52),[tx,tz]=point(u,2.72)
  const angle=Math.atan2(tx-x,tz-z)
  const inside=motion.move({x,z,y:campus.meshHeight(x,z),angle},4.24,0,'walk')
  assert.ok(Math.hypot(inside.x-tx,inside.z-tz)<.025)
  assert.equal(inside.y,lyceumPorch.floor)
  const lobby=motion.move({...inside,angle},5.52,0,'walk')
  assert.ok(Math.hypot(lobby.x-point(u,8.24)[0],lobby.z-point(u,8.24)[1])<.025,JSON.stringify(lobby))
  assert.equal(lobby.y,lyceumPorch.floor)
  assert.equal(motion.move({...lobby,angle},2,0,'walk').blocked,true)
  const outside=motion.move({...lobby,angle:angle+Math.PI},9.76,0,'walk')
  assert.ok(Math.hypot(outside.x-x,outside.z-z)<.025)
  for(const side of [-1,1]) assert.equal(campus.hitsBuilding(...point(u+side*1.36,lyceumPorch.depth),inside.y,.19,1.8),true)
  assert.equal(campus.hitsBuilding(...point(5.64,8.66),inside.y,.19,1.8),false)
  assert.equal(campus.hitsBuilding(...point(lyceumPorch.left-.26,.4),inside.y,.19,1.8),true)
  const px=(a[0]+b[0])/2-1,pz=(a[2]+b[2])/2-1
  assert.equal(campus.hitsBuilding(px,pz,a[1]-.6,.22,1.8),true)
  assert.equal(campus.hitsBuilding(px,pz,a[1]-3,.22,1.8),false)
})

test('the Exit 1 street fixtures leave the paved taxi approach open',()=> {
  assert.equal(campus.walkable(...exitOneMarker.point),false)
  assert.equal(campus.walkable(...exitOneLimit.point),false)
  assert.equal(campus.walkable(...exitOneTaxiPoint(.48,-.35)),false)
  const [x,z]=exitOneTaxiPoint(.60,.64)
  const [tx,tz]=exitOneTaxiPoint(-1.29,.64)
  assert.equal(campus.walkable(x,z),true)
  const motion=new StreetMotion(campus,streetLamps(campus))
  const y=campus.surfaceHeight(x,z,campus.meshHeight(x,z))
  const free=motion.move({x,y,z,angle:Math.atan2(tx-x,tz-z)},1.88,0,'walk')
  assert.equal(free.blocked,false)
  assert.ok(free.travelled>1.83)
})

test('the salon portal connects the external stair and public room without opening the solid fixtures',()=> {
  const motion=new StreetMotion(campus,[])
  const ground=(x,z)=>campus.meshHeight(x,z)
  const [x,z,angle]=politicalSalonView(-1.65,.85,3.35,.85)
  const street={x,z,y:ground(x,z),angle}
  const landing=motion.move(street,7.86,0,'walk')
  assert.equal(landing.blocked,false,JSON.stringify(landing))
  assert.ok(Math.abs(landing.y-politicalBankBase(ground)-politicalSalonStairs.upper)<.06)
  const returned=motion.move(landing,-7.86,0,'walk')
  assert.ok(Math.hypot(returned.x-x,returned.z-z)<.08,JSON.stringify(returned))
  assert.ok(Math.abs(returned.y-street.y)<.08)
  assert.equal(motion.move(landing,1.12,0,'walk').blocked,true)
  let pose=landing
  for(const [u,out] of [[6.21,.85],[6.21,-5.42],[8.46,-5.42],[6.21,-5.42],[6.21,.85]]) {
    const [x,z]=politicalBankParkingPoint(u,out)
    const dx=x-pose.x,dz=z-pose.z
    pose=motion.move({...pose,angle:Math.atan2(dx,dz)},Math.hypot(dx,dz),0,'walk')
    assert.ok(!pose.blocked && Math.hypot(pose.x-x,pose.z-z)<.08,JSON.stringify({u,out,pose}))
    assert.ok(Math.abs(pose.y-politicalSalonFloor(ground))<.06)
  }
  const counter=politicalSalonFurniture.counter
  const blocked=politicalBankParkingPoint((counter.left+counter.right)*.5,-2.64)
  assert.equal(campus.hitsBuilding(...blocked,politicalSalonFloor(ground),.22,1.8),true)
  for(const [u,d] of [[politicalSalonStairs.portal,1.63],[4.80,.46]]) {
    const point=politicalBankParkingPoint(u,d)
    assert.equal(campus.hitsBuilding(...point,ground(...point),.22,1.8),true)
  }
})

test('the Woori branch entrance reaches the public room while glazing and equipment remain solid',()=> {
  const motion=new StreetMotion(campus,[])
  const ground=(x,z)=>campus.meshHeight(x,z)
  const stops=[[5.52,-2.45],[5.52,1.82],[6.08,1.82],[6.08,4.46],[5.76,4.46],[5.76,6.70]]
  const [x,z]=politicalBankPoint(...stops[0])
  let pose={x,z,y:ground(x,z),angle:0}
  for(const point of [...stops.slice(1),...stops.slice(0,-1).reverse()]) {
    const [x,z]=politicalBankPoint(...point)
    const dx=x-pose.x,dz=z-pose.z
    pose=motion.move({...pose,angle:Math.atan2(dx,dz)},Math.hypot(dx,dz),0,'walk')
    assert.ok(!pose.blocked && Math.hypot(pose.x-x,pose.z-z)<.08,JSON.stringify({point,pose}))
  }
  const floor=politicalBankFloor(ground)
  for(const [u,d] of [[politicalBankPlan.doorLeft-.47,.055],[6,politicalBankPlan.depth-.02]]) {
    assert.equal(campus.hitsBuilding(...politicalBankPoint(u,d),floor,.22,1.8),true)
  }
  for(const box of Object.values(politicalBankFixtures)) {
    const point=politicalBankPoint((box.left+box.right)*.5,(box.near+box.far)*.5)
    assert.equal(campus.hitsBuilding(...point,floor,.22,1.8),true)
  }
})

test('the Napori front door leads to the displays, with solid side windows and a separate bank',()=> {
  const motion=new StreetMotion(campus,[])
  const ground=(x,z)=>campus.meshHeight(x,z)
  const [x,z]=politicalBankPoint(14.96,-2.16)
  const [a,b]=politicalBankPoint(14.96,3.30)
  const angle=Math.atan2(a-x,b-z)
  const entry={x,z,y:ground(x,z),angle}
  const inside=motion.move(entry,5.46,0,'walk')
  assert.equal(inside.blocked,false,JSON.stringify(inside))
  assert.ok(Math.hypot(inside.x-a,inside.z-b)<.08)
  const floor=naporiFloor(ground)
  assert.ok(Math.abs(inside.y-floor)<.04)
  assert.equal(motion.move(inside,3.1,0,'walk').blocked,true)
  const returned=motion.move(inside,-5.46,0,'walk')
  assert.ok(Math.hypot(returned.x-x,returned.z-z)<.08)
  for(const [u,d] of [[naporiPlan.doorLeft-.51,.08],[9.6,2.44]]) {
    assert.equal(campus.hitsBuilding(...politicalBankPoint(u,d),floor,.22,1.8),true)
  }
  for(const {left,right,near,far} of Object.values(naporiFittings)) {
    assert.equal(campus.hitsBuilding(...politicalBankPoint((left+right)*.5,(near+far)*.5),floor,.22,1.8),true)
  }
})

test('the Juniper building keeps an open Alpha entrance and supported basement steps',()=> {
  const motion=new StreetMotion(campus,streetLamps(campus))
  const ground=(x,z)=>campus.meshHeight(x,z)
  const center=(alphaEntry.left+alphaEntry.right)*.5
  const [x,z,angle]=juniperView(center,-2.16,center,3)
  const start={x,z,y:ground(x,z),angle}
  assert.equal(campus.data.buildings.filter(building=>building[4]===juniperName).length,1)
  const landing=motion.move(start,7.25,0,'walk')
  assert.equal(landing.blocked,false,JSON.stringify(landing))
  assert.ok(Math.abs(landing.y-alphaLanding(ground))<.05)
  assert.equal(motion.move(landing,1.0,0,'walk').blocked,true)
  const returned=motion.move(landing,-7.25,0,'walk')
  assert.ok(!returned.blocked && Math.hypot(returned.x-x,returned.z-z)<.08,JSON.stringify(returned))
  for(const [u,d] of [[alphaEntry.left-.17,.11],[alphaEntry.right+.055,2.90]]) {
    const point=juniperPoint(u,d)
    assert.equal(campus.hitsBuilding(...point,ground(...point),.22,1.8),true)
  }
})

test('Goryeodae-ro 101 has separate walkable tea and rice-burger shops with solid fixtures',()=> {
  const ground=(x,z)=>campus.meshHeight(x,z)
  const motion=new StreetMotion(campus,streetLamps(campus))
  assert.equal(campus.data.buildings.filter(building=>building[4]===goryeodae101Name).length,1)
  for(const [plan,floor,path] of [
    [totoTeaPlan,totoTeaFloor,[[4.24,-2.13],[4.24,1.53],[2.47,1.53],[2.47,4.66]]],
    [bongoussePlan,bongousseFloor,[[6.51,-2.13],[6.51,2.04],[6.61,2.62],[6.61,6.92]]],
  ]) {
    const [x,z]=goryeodae101Point(...path[0])
    let pose={x,z,y:ground(x,z),angle:0}
    for(const direction of [path.slice(1),path.slice(0,-1).reverse()]) {
      for(const point of direction) {
        const [x,z]=goryeodae101Point(...point)
        const dx=x-pose.x,dz=z-pose.z
        pose=motion.move({...pose,angle:Math.atan2(dx,dz)},Math.hypot(dx,dz),0,'walk')
        assert.ok(!pose.blocked && Math.hypot(pose.x-x,pose.z-z)<.08,JSON.stringify({point,pose}))
      }
      if(direction[0]===path[1]) assert.ok(Math.abs(pose.y-floor(ground))<.04)
    }
    const fixedGlass=goryeodae101Point(plan.right-.28,.02)
    assert.equal(campus.hitsBuilding(...fixedGlass,floor(ground),.22,1.8),true)
    for(const {left,right,near,far} of plan.obstacles) {
      const point=goryeodae101Point((left+right)*.5,(near+far)*.5)
      assert.equal(campus.hitsBuilding(...point,floor(ground),.22,1.8),true)
    }
  }
})

test('Goryeodae-ro 103 connects both storefront entrances and the basement practice room', async () => {
  const {fromzeroFloor, goryeodae103Point, ultraFloor} = await vite.ssrLoadModule('/src/ku-goryeodae-103-layout.ts')
  const ground = (x,z) => campus.meshHeight(x,z)
  const motion = new StreetMotion(campus,streetLamps(campus))
  for (const [path,floor] of [
    [[[7.62,-2.14],[7.62,1.6],[7.62,5.3]],ultraFloor],
    [[[1.65,-2.14],[1.65,1.4],[1.65,5.48],[4.66,5.48],[4.66,8.25]],fromzeroFloor],
  ]) {
    const [x,z] = goryeodae103Point(...path[0])
    let pose = {x,z,y:ground(x,z),angle:0}
    const walk = ([u,d]) => {
      const [x,z] = goryeodae103Point(u,d)
      const dx=x-pose.x, dz=z-pose.z
      pose=motion.move({...pose,angle:Math.atan2(dx,dz)},Math.hypot(dx,dz),0,'walk')
      assert.ok(!pose.blocked && Math.hypot(pose.x-x,pose.z-z)<.07,JSON.stringify({u,d,pose}))
    }
    path.slice(1).forEach(walk)
    assert.ok(Math.abs(pose.y-floor(ground))<.04)
    path.slice(0,-1).reverse().forEach(walk)
  }
  const display = goryeodae103Point(5.81,.16)
  const partition = goryeodae103Point(6.2,6.11)
  assert.ok(campus.hitsBuilding(...display,ultraFloor(ground),.22,1.8))
  assert.ok(campus.hitsBuilding(...partition,fromzeroFloor(ground),.22,1.8))
})

test('CJ colonnade keeps both doorways open and the café panes transparent',async()=>{
  const {kuCjLawWall}=await vite.ssrLoadModule('/src/ku-library-facades.ts')
  const {Wall}=await vite.ssrLoadModule('/src/gwanak-facades.ts')
  const {kuLawCafeDoor,kuLawCafeDoorHalf,kuLawCafeFloor}=await vite.ssrLoadModule('/src/ku-law-cafe-layout.ts')
  const {cjLobbyDoorStation,cjLobbyDoor,cjLobbyFloor}=await vite.ssrLoadModule('/src/ku-cj-lobby-layout.ts')
  const faces=[],panes=[]
  const record=out=>({quad:(a,b,c,d,tint,normal,kind)=>out.push({points:[a,b,c,d],kind}),tri:()=>{}})
  const width=Math.hypot(23.7,21.5)
  const ax=23.7/width,az=21.5/width
  const wall=new Wall(record(faces),[0,40,0],[23.7,40,21.5],[-az,0,ax],18)
  kuCjLawWall(wall,-150.25,40,0,record(panes))
  assert.equal(panes.filter(f=>f.kind===38).length,3)
  for(const [door,half,floor] of [[kuLawCafeDoor,kuLawCafeDoorHalf,kuLawCafeFloor],[cjLobbyDoorStation,cjLobbyDoor.half,cjLobbyFloor]]) {
    for(const {points} of [...faces,...panes]) {
      const xs=points.map(([x,,z])=>x*ax+z*az),ys=points.map(p=>p[1])
      assert.ok(Math.max(...xs)<=door-half+.05 || Math.min(...xs)>=door+half-.05 ||
        Math.max(...ys)<=floor+.025 || Math.min(...ys)>=floor+2.1,JSON.stringify(points))
    }
  }
})

test('CJ Law planters flank an open passage from the street to the tactile strip',async()=>{
  const {cjLobbyPlanters}=await vite.ssrLoadModule('/src/ku-cj-lobby-layout.ts')
  const {kuLawCafePoint:point}=await vite.ssrLoadModule('/src/ku-law-cafe-layout.ts')
  for(const {u,d} of cjLobbyPlanters) {
    const p=point(u,d)
    assert.ok(campus.hitsBuilding(...p,campus.meshHeight(...p),.22,1.8))
  }
  const [left,right]=cjLobbyPlanters
  const u=(left.u+left.r+right.u-right.r)/2
  for(let d=-5.8;d<=-3.1;d+=.10) {
    const p=point(u,d)
    assert.equal(campus.hitsBuilding(...p,campus.meshHeight(...p),.22,1.8),false)
  }
})

test('Business Hall vestibule opens onto the garden between solid piers',async()=>{
  const {mainHallCourtPoint:point,businessEntry,businessCourtBench:bench,businessCourtStone,businessCanopyPiers,businessCourtPines,businessCourtPosts}=
    await vite.ssrLoadModule('/src/ku-business-court-layout.ts')
  const motion=new StreetMotion(campus,streetLamps(campus))
  const [x,z]=point(0,9.1),[a,b]=point(0,-2.7),angle=Math.atan2(a-x,b-z)
  const inside=motion.move({x,z,y:campus.meshHeight(x,z),angle},11.8,0,'walk')
  assert.ok(Math.hypot(inside.x-a,inside.z-b)<.03,JSON.stringify(inside))
  assert.equal(inside.y,businessEntry.floor)
  const stop=motion.move(inside,2,0,'walk')
  assert.ok(Math.hypot(stop.x-a,stop.z-b)<businessEntry.depth-2.7)
  const outside=motion.move(inside,-11.8,0,'walk')
  assert.ok(Math.hypot(outside.x-x,outside.z-z)<.03,JSON.stringify(outside))
  for(const [u,d] of [[bench.u,bench.d],businessCourtStone,...businessCanopyPiers.map(u=>[u,2.77]),...businessCourtPines,...businessCourtPosts.map(d=>[2.31,d])]) {
    const p=point(u,d)
    assert.ok(campus.hitsBuilding(...p,campus.meshHeight(...p),.19,1.8),JSON.stringify({u,d}))
  }
})

test('Business Hall inner doors, startup lounge and four flights connect both ways to the bridge',async()=>{
  const {walkBusinessRoute:walk,businessY:y,businessFloors:f,hallRise}=await vite.ssrLoadModule('/src/ku-business-route.ts')
  const {walkBusinessBasement}=await vite.ssrLoadModule('/src/ku-business-basement.ts')
  const path=[[233.32,108.92],[242.4,108.92],[242.4,117.8],[244.1,117.8],[244.1,109],
    [239.52,109],[239.52,94.3],[239.52,109],[242.4,109],[242.4,117.8],[244.1,117.8],
    [244.1,109],[244.1,112.2],[248.56,112.2],[248.56,141]]
  for(const reverse of [false,true]) {
    const points=reverse?[...path].reverse():path
    let state={section:reverse?f.bridge:'',y:reverse?y.lower:y.ground}
    let count=0
    for(let i=1;i<points.length;i++) {
      const [a,b]=points[i-1],[x,z]=points[i]
      const n=Math.ceil(Math.hypot(x-a,z-b)/.1)
      for(let j=1;j<=n;j++){
        const u=a+(x-a)*j/n,v=b+(z-b)*j/n
        const next=walkBusinessBasement(u,v,state.y,state.section) ?? walk(u,v,state.y,state.section,33.64,v-(z-b)/n)
        assert.ok(next,JSON.stringify({u,v,state}))
        if(next.y!==state.y) {
          assert.ok(Math.abs(Math.abs(next.y-state.y)-hallRise/10)<.0001)
          count++
        }
        state=next
      }
      if(z===94.3) assert.equal(state.section,f.startup)
    }
    assert.equal(count,40)
    assert.equal(state.section,reverse?'':f.bridge)
  }
  for(const [u,v] of [[236.72,96.54],[242.45,101.15],[235.75,106.17],[241,103.68],[243.25,113.8]]) {
    assert.equal(walk(u,v,y.startup,f.startup,0,v),false)
  }
  assert.equal(walk(244.1,113.4,y.ground,f.ground,0,110.69),false)
  assert.equal(walk(242.4,113.4,y.lower,f.landing,0,110.69),false)
})

test('Business Hall garden lamp has a suspended light and keeps the central walk clear',async()=>{
  const {mainHallCourtPoint:point}=await vite.ssrLoadModule('/src/ku-business-court-layout.ts')
  const {streetLampLightPoints}=await vite.ssrLoadModule('/src/street-lamps.ts')
  const lamps=streetLamps(campus)
  const garden=lamps.filter(l=>l.profile==='business-globe')
  assert.equal(garden.length,1)
  const [lamp]=garden,[light]=streetLampLightPoints(lamp)
  assert.ok(Math.abs(light.y-lamp.y-3.12)<.001)
  assert.ok(Math.abs(Math.hypot(light.x-lamp.x,light.z-lamp.z)-.72)<.001)
  const motion=new StreetMotion(campus,lamps)
  assert.equal(motion.place(lamp.x,lamp.z,lamp.y,0,'walk'),undefined)
  const start=point(0,55),end=point(0,7)
  const angle=Math.atan2(end[0]-start[0],end[1]-start[1])
  const pose=motion.place(...start,campus.meshHeight(...start),angle,'walk')
  assert.ok(pose)
  const result=motion.move({...pose,angle},48,0,'walk')
  assert.ok(Math.hypot(result.x-end[0],result.z-end[1])<.05,JSON.stringify({pose,result,end}))
})

test('Cinema Trap junction follows the raised yellow and white hump on both slopes',async()=>{
  const {cinemaJunction:j}=await vite.ssrLoadModule('/src/ku-media-hall-layout.ts')
  const start=kuCinemaPoint(0,j.far+.5),end=kuCinemaPoint(0,j.near-.5)
  const angle=Math.atan2(end[0]-start[0],end[1]-start[1])
  const motion=new StreetMotion(campus,streetLamps(campus))
  for(const t of [0,.25,.5,.75,1]) {
    const p=kuCinemaPoint(0,j.near+(j.far-j.near)*t)
    const ground=campus.meshHeight(...p)
    assert.ok(Math.abs(campus.walkHeight(...p,ground)-ground-j.base-4*j.rise*t*(1-t))<1e-6)
  }
  for(const mode of ['walk','drive']) {
    const pose=motion.place(...start,campus.meshHeight(...start),angle,mode)
    assert.ok(pose)
    const result=motion.move({...pose,angle},j.far-j.near+1,0,mode)
    assert.ok(Math.hypot(result.x-end[0],result.z-end[1])<.03,mode)
  }
})

test('27-gil mouth replaces only its own marker and keeps paint clear of the utility cover', async()=>{
  const {paintPoliticalCrossing,isPoliticalLaneCrossing}=await vite.ssrLoadModule('/src/ku-political-crossing.ts')
  const markers=campus.data.points.filter(([k,x,z])=>(k===5||k===3)&&isPoliticalLaneCrossing(x,z))
  assert.equal(markers.length,1)
  const pieces=[]
  paintPoliticalCrossing((points,lift,color,kind)=>pieces.push({points,lift,color,kind}))
  const paint=pieces.filter(p=>p.lift===.231)
  assert.equal(paint.length,7)
  const lid=pieces.find(p=>p.points.length===32)
  const center=lid.points.reduce((m,p)=>m.map((v,i)=>v+p[i]/32),[0,0])
  const local=([x,z])=>[(x-center[0]-.115*(z-center[1]))/1.00506,(z-center[1]+.044*(x-center[0]))/1.00506]
  for(const {points} of paint){
    assert.ok(points.every(([,z])=>z>363&&z<368))
    assert.ok([0,1].some(i=>[-1,1].some(sign=>points.every(p=>sign*local(p)[i]>.366))))
  }
  assert.equal(pieces.filter(p=>p.kind===59).length,2)
})

test('CU pavement stays open beside the full grille and both bank posts and street trees are solid',async()=>{
  const {laneStreetTrees,bankCornerPoles,politicalCuPoint:point,politicalCuRail:vent}=
    await vite.ssrLoadModule('/src/ku-political-lane-layout.ts')
  const motion=new StreetMotion(campus,[])
  const stand=([x,z])=>motion.place(x,z,campus.meshHeight(x,z),0,'walk')
  for(const {point:p} of [...laneStreetTrees,...bankCornerPoles]){
    assert.ok(campus.walkable(...p))
    assert.ok(!stand(p))
  }
  for(const {point:[x,z]} of laneStreetTrees){
    assert.equal(campus.data.points.filter(([k,a,b])=>k===4 && a===x && b===z).length,1)
  }
  for(const u of [vent.start+.02,9.95,vent.end-.02]){
    for(const delta of [-.44,0,.44])assert.ok(!stand(point(u,vent.depth+delta)))
  }
  const [x,z]=point(13.26,-1.53),[a,b]=point(1.72,-1.53)
  const end=motion.move({x,z,y:campus.meshHeight(x,z),angle:Math.atan2(a-x,b-z)},Math.hypot(a-x,b-z),0,'walk')
  assert.ok(Math.hypot(end.x-a,end.z-b)<.03)
})

test('CU alley display cases, stacked crates and window shelving stop pedestrians without closing the alley',async()=>{
  const {politicalCuAlleyFixtures,politicalCuAlleyPoint,politicalCuPoint,cuWindowShelf}=
    await vite.ssrLoadModule('/src/ku-political-lane-layout.ts')
  const blocked=([x,z])=>campus.hitsBuilding(x,z,campus.meshHeight(x,z)+.23,.22,1.8)
  for(const {from,to,out} of politicalCuAlleyFixtures){
    const u=(from+to)/2
    assert.ok(blocked(politicalCuAlleyPoint(u,out)))
    assert.ok(!blocked(politicalCuAlleyPoint(u,2.48)))
  }
  assert.ok(blocked(politicalCuPoint((cuWindowShelf.left+cuWindowShelf.right)/2,.3)))
  assert.ok(!blocked(politicalCuPoint(9.95,.30)))
})

test('Law gate to Old Law has the shallow CJ approach grade from the September camera pass',()=>{
  // Omit raised speed tables. These samples describe the underlying road bed.
  const readings=[
    [-222.86,-163.46,67],[-219.15,-160.08,66.96],[-215.35,-156.9,66.94],
    [-211.97,-153.51,66.89],[-208.39,-149.92,66.81],[-204.64,-146.76,66.78],
    [-200.93,-143.61,66.74],[-197.21,-140.45,66.74],[-193.55,-137.19,66.69],
    [-190.23,-133.56,66.62],[-187.57,-129.42,66.59],[-184.88,-125.19,66.60],
    [-181.53,-121.49,66.61],[-177.66,-118.33,66.65],[-173.65,-115.52,66.68],
    [-161.89,-106.54,66.68],[-158.27,-103.28,66.66],[-154.74,-99.90,66.67],
  ]
  const reference=campus.meshHeight(-193.55,-137.19)
  for(const [x,z,altitude] of readings)
    assert.ok(Math.abs(campus.meshHeight(x,z)-reference-(altitude-66.69))<.065,`grade at ${x},${z}`)
})

test('Law rear gate replaces its own surveyed polygon and follows both slopes of the striped hump',async()=>{
  const {kuLawGatePoint:point,lawHump,lawGateSurveyReplaced}=await vite.ssrLoadModule('/src/ku-law-rear-gate-layout.ts')
  const {lawGatePaint}=await vite.ssrLoadModule('/src/ku-law-gate-paving.ts')
  assert.equal(campus.data.markings.crossings.filter(c=>lawGateSurveyReplaced(c[2][0])).length,1)
  const {near,far,lift,rise,skew}=lawHump
  for(const u of [-3.7,-1,0,2.45]){
    for(const t of [0,.25,.5,.75,1]){
      const [x,z]=point(u,near+t*(far-near)-skew*u)
      const ground=campus.meshHeight(x,z)
      for(const mode of ['walk','drive'])
        assert.ok(Math.abs(campus.surfaceHeight(x,z,ground,mode)-ground-lift-4*t*(1-t)*rise)<1e-5)
    }
  }
  const paint=[]
  lawGatePaint((polygon,y,tint,k)=>{if(y===.204&&k===48)paint.push(polygon)})
  assert.equal(paint.length,10) // Eight visible bars, two interrupted at the covers.
})

test('west gate crossing, trail gap and SK sidewalk meet at walkable grades',async()=>{
  const {westLift,innerGateBlocks}=await vite.ssrLoadModule('/src/ku-gate-inner-layout.ts')
  const {bankHeight,outer,inner,verge}=await vite.ssrLoadModule('/src/ku-gate-west-layout.ts')
  const {kuFutureFrontPoint}=await vite.ssrLoadModule('/src/ku-future-front-layout.ts')
  for(const [edge,d] of [[outer,14.4],[inner,6.4],[verge,17.4]]){
    const [x,z]=campusWorld(...edge.at(-1)),[a,b]=kuFutureFrontPoint(88,d)
    assert.ok(Math.hypot(x-a,z-b)<.001)
  }
  for(const [u,v,h] of [[-24,9.7,.233],[-54,19,.298],[-54,24,.191],[-40,28,.298]]){
    assert.equal(westLift(u,v),h)
  }
  assert.ok(bankHeight(-60,14.6)>.8)
  for(const [u,v,blocked] of [[-51,20.46,false],[-51,27.45,false],[-56,20.07,true]]){
    assert.equal(innerGateBlocks(...campusWorld(u,v),.3,.22,()=>0),blocked)
  }
})

test('the main gate uses a single west centerline and follows both crossing tables',async()=>{
  const {replacesGateLine,drawKuGateForecourt}=await vite.ssrLoadModule('/src/ku-gate-forecourt.ts')
  const removed=campus.data.markings.lines.filter(([ink,pattern,[x,z]])=>replacesGateLine(x,z,ink,pattern))
  assert.equal(removed.length,7)
  assert.equal(removed.filter(([ink])=>ink===1).length,2)
  const {campusLocal}=await vite.ssrLoadModule('/src/ku-campus-layout.ts')
  const center=[]
  drawKuGateForecourt({quad(){}},campus,(points,lift,tint)=>{
    if(tint.getHexString()!=='d7a541') return
    const uv=points.map(p=>campusLocal(...p))
    if(uv.every(([u])=>u< -15) && Math.min(...uv.map(p=>p[1]))< -11 && Math.max(...uv.map(p=>p[1]))> -11) center.push(uv)
  })
  assert.equal(center.length,1)
  for(const [u,v,rise] of [[-16,-7,.244],[16,-7,.244],[-14,-14,.178],[0,-22,.178],[-19,4,.191],[19,4,.191],[0,-9,.286]]){
    const [x,z]=campusWorld(u,v), h=campus.meshHeight(x,z)
    assert.ok(Math.abs(campus.walkHeight(x,z,h)-h-rise)<.001,`gate at ${u},${v}`)
  }
})

test('KU portals have continuous stone arches, three clear openings and solid leaf tips',async()=>{
  const {Group,Texture,Raycaster,Vector3}=await import('three')
  const {drawKuMainGate}=await vite.ssrLoadModule('/src/ku-main-gate.ts')
  const {MetroFixtures}=await vite.ssrLoadModule('/src/metro-fixtures.ts')
  const {campusGateLeaves,campusGateBlocks}=await vite.ssrLoadModule('/src/ku-campus-layout.ts')
  const group=new Group(),texture=new Texture(),fixtures=new MetroFixtures()
  const gate=drawKuMainGate(group,fixtures,texture,0)
  fixtures.attach(group)
  group.updateMatrixWorld(true)
  const cast=(x,y,z,dx,dy,dz,far)=>new Raycaster(new Vector3(x,y,z),new Vector3(dx,dy,dz),0,far)
    .intersectObject(group,true)
  try {
    const carvings=group.children.filter(mesh=>mesh.name==='KU gateway carved stone')
    assert.ok(carvings.length>0 && carvings.length<=10)
    for(const mesh of carvings)assert.ok(mesh.geometry.attributes.position.array.every(Number.isFinite))
    for(const u of [-7.375,0,7.375]){
      for(const offset of [-.86,0,.86])assert.equal(cast(u+offset,2.04,2,0,0,-1,7.2).length,0)
      if(!u)continue
      for(const offset of [-1,-.45,0,.45,1]){
        const [hit]=cast(u+offset,2,0,0,1,0,4)
        assert.ok(hit && hit.point.y>3.65 && hit.point.y<4.71)
      }
    }
    for(const {u,near,length} of campusGateLeaves){
      assert.ok(campusGateBlocks(u,near+length,.02))
      assert.ok(cast(u-.36,1.5,-near-length,1,0,0,.72).length)
      assert.ok(!campusGateBlocks(u,near+length+.21,.02))
    }
  } finally {
    fixtures.dispose()
    gate.dispose()
    texture.dispose()
  }
})

test('main gate apron, crossing paint and hedges keep separate materials and finite geometry',async()=>{
  const {drawKuGateForecourt}=await vite.ssrLoadModule('/src/ku-gate-forecourt.ts')
  const {drawGateIslands}=await vite.ssrLoadModule('/src/ku-gate-islands.ts')
  const {kuGateAsphalt,kuGatePaint,kuRoadAsphalt,kuRoadPaint,kuEvergreenFoliage}=await vite.ssrLoadModule('/src/ku-street-materials.ts')
  assert.equal(new Set([kuGateAsphalt,kuGatePaint,kuRoadAsphalt,kuRoadPaint]).size,4)
  const layers=new Set()
  let hedgeFaces=0
  const batch={
    tri(a,b,c){assert.ok([...a,...b,...c].every(Number.isFinite))},
    quad(a,b,c,d,ink,normal,kind,style){
      assert.ok([...a,...b,...c,...d].every(Number.isFinite))
      if(kind===kuEvergreenFoliage){
        assert.equal(style,1.23)
        hedgeFaces++
      }
    },
  }
  const pave=(outline,lift,color,kind)=>{
    assert.ok(outline.flat().every(Number.isFinite) && Number.isFinite(lift))
    layers.add(kind)
  }
  drawKuGateForecourt(batch,campus,pave)
  drawGateIslands(batch,campus,pave)
  assert.ok(hedgeFaces>0)
  assert.ok(layers.has(kuGateAsphalt) && layers.has(kuGatePaint))
  assert.ok(!layers.has(kuRoadAsphalt) && !layers.has(kuRoadPaint))
})

test('both one-way lanes clear the median planters and pedestrians can cross the inner gate roads',async()=>{
  const {entryPoint,entryPots,entryCones,gateUrns,gateRails,shadePost}=await vite.ssrLoadModule('/src/ku-gate-inner-layout.ts')
  const motion=new StreetMotion(campus,streetLamps(campus))
  const route=(a,b,mode)=>{
    const [x,z]=campusWorld(...a),[u,v]=campusWorld(...b)
    const angle=Math.atan2(u-x,v-z)
    const start=motion.place(x,z,campus.meshHeight(x,z),angle,mode)
    assert.ok(start)
    const end=motion.move({...start,angle},Math.hypot(u-x,v-z),0,mode)
    assert.ok(Math.hypot(end.x-u,end.z-v)<.025,`${mode} from ${a} to ${b}`)
  }
  for(const t of [-2.02,2.02])route(entryPoint(-13.8,t),entryPoint(5.7,t),'drive')
  route(entryPoint(0,-5.5),entryPoint(0,4.9),'walk')
  route([-23,4.12],[-12.4,4.12],'walk')
  for(const u of [-.35,0,.35])route([u,-1.5],[u,7.3],'walk')
  for(const p of [shadePost,...entryPots,...entryCones,...gateUrns,...gateRails.flat()]){
    const [x,z]=campusWorld(...p)
    assert.equal(motion.place(x,z,campus.meshHeight(x,z),0,'walk'),undefined,`fixture at ${p}`)
  }
  for(const [p,h] of [[entryPoint(0,-1.9),.233],[entryPoint(-8,1.9),.191],[[15,.49],.216],[[9,7],.298]]){
    const [x,z]=campusWorld(...p),ground=campus.meshHeight(x,z)
    assert.ok(Math.abs(campus.walkHeight(x,z,ground)-ground-h)<.001,`lift at ${p}`)
  }
})

test('the gate islands stop walkers and cars while four adjacent paths fit the vehicle',()=>{
  const motion=new StreetMotion(campus,streetLamps(campus))
  for(const [u,v] of [[-17,-19],[16,-20],[11,-22]]){
    const [x,z]=campusWorld(u,v)
    for(const mode of ['walk','drive']) assert.equal(motion.place(x,z,campus.meshHeight(x,z),0,mode),undefined)
  }
  for(const [a,b,c,d] of [[-10,-22,-14,-14],[-22,-19,-18,-13],[6,-21,14,-12],[22,-18,18,-12]]){
    const [sx,sz]=campusWorld(a,b),[ex,ez]=campusWorld(c,d)
    const angle=Math.atan2(ex-sx,ez-sz)
    for(let i=0;i<=12;i++){
      const x=sx+(ex-sx)*i/12,z=sz+(ez-sz)*i/12
      assert.ok(motion.place(x,z,campus.meshHeight(x,z),angle,'drive'),`lane from ${a},${b} at ${i}/12`)
    }
  }
})

test('the outer gate footways connect through both rail gaps and match the raised paving',()=>{
  const motion=new StreetMotion(campus,streetLamps(campus))
  for(const side of [-1,1]){
    const walk=(u,v)=>{
      const [x,z]=campusWorld(side*u,v)
      return motion.place(x,z,campus.meshHeight(x,z),0,'walk')
    }
    for(let u=19;u<=23.5;u+=.125) assert.ok(walk(u,-6),`landing ${side*u}`)
    for(let v=-10;v<=0;v+=.25){
      const u=side<0 ? 23.64 : 23.36
      const [x,z]=campusWorld(side*u,v)
      const rise=walk(u,v)?.y-campus.meshHeight(x,z)
      assert.ok(rise>.26 && rise<.29,`footway ${side*u},${v}: ${rise}`)
    }
  }
  for(const [u,v] of [[-25.60,-5.065],[24.96,-6.1],[-21.831,-8.724],[21.692,-9.167]]){
    const [x,z]=campusWorld(u,v)
    assert.equal(motion.place(x,z,campus.meshHeight(x,z),0,'walk'),undefined)
  }
})

test('the gate warning and paired lamps are solid and the two restrictions share the island post',async()=>{
  const {gatePairedLamps,gateWarningPoint,gateNoEntryPoint}=await vite.ssrLoadModule('/src/ku-gate-forecourt.ts')
  const {kuGateTrafficSigns}=await vite.ssrLoadModule('/src/traffic-fixtures.ts')
  const {campusLocal}=await vite.ssrLoadModule('/src/ku-campus-layout.ts')
  const motion=new StreetMotion(campus,[])
  for(const [u,v] of [...gatePairedLamps,gateWarningPoint,gateNoEntryPoint]){
    const [x,z]=campusWorld(u,v)
    assert.equal(motion.place(x,z,campus.meshHeight(x,z),0,'walk'),undefined)
  }
  // Screen-centre offsets in the four 36-degree views, converted to
  // compass bearings. Check perpendicular distance to each observed ray.
  const [px,pz]=campusWorld(...gateNoEntryPoint)
  for(const [x,z,bearing] of [[-99.54,181.54,-73.91],[-123.52,184.02,47.10],
    [-128.32,182.68,66.41],[-104.14,183.08,-62.46]]){
    const yaw=bearing*Math.PI/180
    assert.ok(Math.abs((px-x)*Math.cos(yaw)+(pz-z)*Math.sin(yaw))<.25)
  }
  for(const [u,v,lift] of [[-4.16,-15,.286],[-4.16,-16,.178],[-9.84,-15.79,.178]]){
    const [x,z]=campusWorld(u,v),base=campus.meshHeight(x,z)
    assert.ok(Math.abs(campus.walkHeight(x,z,base)-base-lift)<.001)
  }
  const panels=[]
  kuGateTrafficSigns({tri(){},quad(a,b,c,d,tint,normal,kind,cell){
    if(kind===40)assert.notEqual(cell,80)
    if(kind!==40 || (cell!==74 && cell!==75))return
    const [u,v]=campusLocal((a[0]+c[0])/2,(a[2]+c[2])/2)
    if(u<15){
      assert.ok(Math.hypot(u-10.99,v+22.13)<.15)
      assert.ok(normal[2]>.75)
      panels.push(cell)
    }
  }},campus)
  assert.deepEqual(panels,[74,75])
})

test('Bukaksan-ro west of the gate follows the September climb and leaves both footways clear',async()=>{
  const {kuLawGatePoint:point,kuLawDirections,kuLawProhibition,kuLawGateLights,hillCenter,lawHill}=await vite.ssrLoadModule('/src/ku-law-rear-gate-layout.ts')
  const {lawWayfinding}=await vite.ssrLoadModule('/src/ku-law-wayfinding.ts')
  const {anamSign}=await vite.ssrLoadModule('/src/anam-signs.ts')
  const ground=(x,z)=>campus.meshHeight(x,z)
  const samples=[[-231.15,-179.3,67.29],[-235.73,-177.68,67.81],[-240.27,-176.06,68.52],
    [-245.09,-174.39,69.36],[-249.82,-172.76,69.98],[-254.48,-171.1,70.68],[-259.2,-169.45,71.36],
    [-263.75,-167.76,72.01],[-268.31,-166.03,72.70],[-273.03,-164.35,73.47],[-277.60,-162.73,74.07],
    [-282.15,-161.09,74.69],[-286.77,-159.44,75.32],[-291.37,-157.89,75.96]]
  for(const [x,z,h] of samples)assert.ok(Math.abs(ground(x,z)+25.74-h)<.20)
  const at=(s,d)=>point(-s,hillCenter(s)+d)
  for(const [offset,lift,mode] of [[4.46,.268,'walk'],[-5.10,.264,'walk'],[1.4,.19,'drive'],[-1.45,.19,'drive']]){
    for(let s=8;s<62;s+=.5){
      const [x,z]=at(s,offset),y=ground(x,z)
      const h=campus.surfaceHeight(x,z,y,mode)
      const t=Math.max(0,Math.min(1,(s-12.5)/3.22))
      assert.ok(Math.abs(h-y-lift-(mode==='drive'?.352*t*(1-t):0))<.001)
      assert.ok(!campus.hitsBuilding(x,z,h,.22,1.8))
    }
  }
  for(const [x,z] of [point(...kuLawDirections),point(...kuLawProhibition),point(...kuLawGateLights[0]),
    at(20,lawHill.rail),at(25,lawHill.guard)])assert.ok(campus.hitsBuilding(x,z,ground(x,z)+.26,.22,1.8))
  const labels=[]
  lawWayfinding({tri(a,b,c,tint){assert.ok(tint?.isColor)},quad(a,b,c,d,tint,n,k,id){
    assert.ok(tint?.isColor)
    if(k===15)labels.push(id)
  }},(u,v)=>ground(...point(u,v)),0)
  assert.deepEqual(labels,['lawDirectionTitle','lawDirectionAnam','lawDirectionGreen','lawDirectionDorm',
    'lawLaneProhibition','cjLimit30'].map(key=>anamSign(key,0)))
})

test('Law gate hump warning faces approaching traffic and three bowls leave the tactile turn clear',async()=>{
  const {humpWarning}=await vite.ssrLoadModule('/src/ku-law-rear-gate.ts')
  const {kuLawBank,kuLawBankTrees,kuLawHumpPole,kuLawGatePlanters,kuLawGatePoint:point,kuLawGateFixturesBlock:block}=
    await vite.ssrLoadModule('/src/ku-law-rear-gate-layout.ts')
  const ground=(x,z)=>campus.meshHeight(x,z)
  assert.equal(kuLawGatePlanters.length,3)
  for(const p of [kuLawHumpPole,...kuLawGatePlanters,...kuLawBankTrees,[kuLawBank.outer-.2,kuLawBank.axis]]){
    const [x,z]=point(...p)
    assert.ok(campus.hitsBuilding(x,z,ground(x,z)+.258,.21,1.8))
  }
  for(let v=-3.24;v< -1.64;v+=.08){
    const [x,z]=point(-5.82,v)
    assert.equal(block(x,z,ground(x,z)+.288,.21,ground),false)
  }
  const field=[],symbol=[]
  humpWarning({quad(){},tri(a,b,c,color,n){
    if(color.getHexString()==='ffbd18')field.push({a,b,c,n})
    if(color.getHexString()==='30312c')symbol.push(a,b,c)
  }},(u,v)=>ground(...point(u,v)))
  const [x,z]=point(...kuLawHumpPole)
  assert.ok(field.length>=3 && symbol.length>=3)
  for(const {a,n} of field){
    assert.ok((x+226.03)*n[0]+(z+172.83)*n[2]<0)
    assert.ok(a[1]>ground(x,z)+2.1)
  }
  const y=symbol.map(p=>p[1])
  assert.ok(Math.max(...y)-Math.min(...y)>.12)
})

test('Law gate pine sprays stay on both banks and share walk blockers with the trunks',async()=>{
  const {drawLawPines}=await vite.ssrLoadModule('/src/ku-law-pines.ts')
  const {garagePines,garageBlocks,lawGarage}=await vite.ssrLoadModule('/src/ku-law-garage-layout.ts')
  const {kuLawGateTrees,kuLawGatePoint}=await vite.ssrLoadModule('/src/ku-law-rear-gate-layout.ts')
  const {kuLawCafePoint:point}=await vite.ssrLoadModule('/src/ku-law-cafe-layout.ts')
  const {lawApproachLocal:local}=await vite.ssrLoadModule('/src/ku-law-approach-layout.ts')
  const ground=(x,z)=>campus.meshHeight(x,z)
  const roots=garagePines.map(({u,d})=>point(u,d))
  for(const [x,z] of roots)assert.ok(garageBlocks(x,z,ground(x,z),.22,ground))
  for(const [u,v] of kuLawGateTrees)if(u<0 && campus.walkable(...kuLawGatePoint(u,v)))roots.push(kuLawGatePoint(u,v))
  const hits=roots.map(()=>0), banks=[0,0]
  let triangles=0
  drawLawPines({quad(a,b,c,d,tint,n,kind,style,w,h){
    triangles+=2
    for(const p of [a,b,c,d])assert.ok(p.every(Number.isFinite))
    if(kind===81){
      assert.deepEqual([style,w,h],[2,1,1])
      const [u]=local(a[0],a[2])
      banks[Number(u>lawGarage.left)]++
      for(const [x,y,z] of [a,b,c,d]){
        const [station]=local(x,z)
        if(station>lawGarage.right && station<lawGarage.left)assert.ok(y>ground(x,z)+2.65)
      }
    }else if(a[1]<ground(a[0],a[2])){
      roots.forEach(([x,z],i)=>{if(Math.hypot(a[0]-x,a[2]-z)<.26)hits[i]++})
    }
  }},campus)
  assert.ok(hits.every(n=>n>0))
  assert.ok(banks.every(n=>n>0))
  assert.ok(triangles<24000)
})

test('New Law garage tower has paired lights above the coping and four rows around the stair corner',async()=>{
  const {newLawTower}=await vite.ssrLoadModule('/src/ku-new-law-front.ts')
  const {kuNewLawWall}=await vite.ssrLoadModule('/src/ku-library-facades.ts')
  const {Wall}=await vite.ssrLoadModule('/src/gwanak-facades.ts')
  const {lawGarage:{left,right,face}}=await vite.ssrLoadModule('/src/ku-law-garage-layout.ts')
  const panes=[]
  const batch={quad(a,b,c,d,tint,n,kind){
    assert.ok([...a,...b,...c,...d].every(Number.isFinite))
    if(kind===22) panes.push({x:(a[0]+b[0])*.5,y:a[1],z:a[2]})
  }}
  newLawTower(new Wall(batch,[0,0,0],[1,0,0],[0,0,1],8))
  assert.equal(panes.length,8)
  for(const y of new Set(panes.map(p=>p.y))){
    const pair=panes.filter(p=>p.y===y)
    assert.equal(pair.length,2)
    assert.ok(y>7.46 && pair.every(p=>p.z<face && p.z>face-.4))
    assert.ok(Math.abs(pair[0].x+pair[1].x-left-right)<.01)
  }
  for(const [w,normal,count] of [[21.02,[.637,0,-.771],6],[76.78,[.771,0,.637],3]]){
    panes.length=0
    kuNewLawWall(new Wall(batch,[0,0,0],[w,0,0],normal,21.6))
    const upper=panes.filter(p=>p.y>7.35 && (w<30 || p.x>w-6))
    assert.equal(upper.length,count*4)
    assert.equal(new Set(upper.map(p=>p.y)).size,4)
  }
})

test('Law parking ramp falls under the lintel, keeps the gate path open and stops at the arm',async()=>{
  const {lawGarage,garageOpening,garageView,garageReverseView,garageBollards,lawGarageY}=
    await vite.ssrLoadModule('/src/ku-law-garage-layout.ts')
  const {kuLawCafePoint:point}=await vite.ssrLoadModule('/src/ku-law-cafe-layout.ts')
  const {left,right,posts,hinge,barrier,face}=lawGarage
  const ground=(x,z)=>campus.meshHeight(x,z)
  const motion=new StreetMotion(campus,[])
  for(const [x,z,angle] of [garageView,garageReverseView]){
    assert.ok(motion.place(x,z,ground(x,z),angle,'walk'))
  }
  const u=-28.65
  const [x,z]=point(u,-8.33),[a,b]=point(u,barrier)
  const angle=Math.atan2(a-x,b-z)
  const pose=motion.place(x,z,ground(x,z),angle,'walk')
  assert.ok(pose)
  const onRamp=motion.move({...pose,angle},5.62,0,'walk')
  assert.ok(Math.hypot(onRamp.x-x,onRamp.z-z)>5.59)
  assert.ok(onRamp.y<pose.y-.24)
  const stopped=motion.move(onRamp,2.21,0,'walk')
  const gap=Math.hypot(stopped.x-a,stopped.z-b)
  assert.ok(gap>.20 && gap<.55,JSON.stringify(stopped))
  for(let i=0;i<=24;i++) {
    const d=hinge-i*.125,p=point(u,d)
    const floor=lawGarageY(u,d,ground)
    assert.ok(Math.abs(campus.walkHeight(...p,floor)-floor)<.005)
    if(i)assert.ok(garageOpening.planes.every(([nx,nz,c])=>nx*p[0]+nz*p[1]>c))
  }
  for(const [s,d] of [[left,face],[right,hinge-.5],[left-.36,barrier],[u,barrier],...garageBollards.map(d=>[posts,d])]){
    assert.equal(campus.hitsBuilding(...point(s,d),lawGarageY(s,d,ground),.21,1.8),true,`${s},${d}`)
  }
})

test('Law directory and angled rental bikes leave the tactile line open from the gate to the stairs',async()=>{
  const {lawParkedCycles:cycles,lawDirectory:board,lawStairGuide,lawDirectoryBlocked}=await vite.ssrLoadModule('/src/ku-law-approach-layout.ts')
  const {kuLawCafePoint:point}=await vite.ssrLoadModule('/src/ku-law-cafe-layout.ts')
  const blocked=(u,d)=>{
    const p=point(u,d)
    return campus.hitsBuilding(...p,campus.meshHeight(...p)+.263,.22,1.8)
  }
  assert.deepEqual(cycles.map(b=>b.model).sort(),['blue','ivory','ivory','ivory','lime','lime','scooter'])
  for(const {u,d,angle} of cycles) {
    for(const along of [-.46,0,.46]) assert.ok(blocked(u+along*Math.cos(angle),d+along*Math.sin(angle)))
    assert.equal(lawDirectoryBlocked(u,d,.22,3),false)
  }
  for(const side of [-1,0,1]) assert.ok(blocked(board.u+side*board.width/2,board.d))
  const {kuLawGatePoint:gate}=await vite.ssrLoadModule('/src/ku-law-rear-gate-layout.ts')
  for(let i=0;i<=240;i++) {
    const p=gate(0,10+i*.025)
    assert.equal(campus.hitsBuilding(...p,campus.meshHeight(...p)+.263,.22,1.8),false,`gate approach ${i}`)
  }
  const motion=new StreetMotion(campus,[])
  const [x,z]=point(-24.8,lawStairGuide.through),[a,b]=point(lawStairGuide.axis,lawStairGuide.through)
  const angle=Math.atan2(a-x,b-z)
  for(let u=-24.8;u<lawStairGuide.axis;u+=.025)
    assert.equal(blocked(u,lawStairGuide.through),false,`blocked by fixture at ${u}`)
  for(const reverse of [false,true]){
    const from=reverse ? [a,b] : [x,z], to=reverse ? [x,z] : [a,b]
    const yaw=reverse ? angle+Math.PI : angle
    const pose=motion.place(...from,campus.meshHeight(...from),yaw,'walk')
    assert.ok(pose)
    const end=motion.move({...pose,angle:yaw},Math.hypot(a-x,b-z),0,'walk')
    assert.ok(Math.hypot(to[0]-end.x,to[1]-end.z)<.04,JSON.stringify(end))
  }
})

test('New Law stair mesh stays behind the sidewalk, including the fieldstones under the hedge',async()=>{
  const {drawNewLawStairs}=await vite.ssrLoadModule('/src/ku-new-law-stairs.ts')
  const {newLawStairPoint}=await vite.ssrLoadModule('/src/ku-new-law-stairs-layout.ts')
  const [x,z]=newLawStairPoint(0,0),[a,b]=newLawStairPoint(0,1)
  let front=Infinity
  const check=([px,y,pz])=>{
    assert.ok(Number.isFinite(y))
    front=Math.min(front,(px-x)*(a-x)+(pz-z)*(b-z))
  }
  const batch={
    quad:(p,q,r,s)=>[p,q,r,s].forEach(check),
    tri:(p,q,r)=>[p,q,r].forEach(check),
  }
  drawNewLawStairs(batch,campus,points=>points.forEach(([x,z])=>check([x,0,z])),0)
  assert.ok(front>1.20 && front<2.1,`nearest planting or stair at ${front}m`)
})

test('New Law stairs leave a continuous sidewalk across the first landing and meet the tactile spur',async()=>{
  const {lawStairGuide:{axis,through,inner,outer}}=await vite.ssrLoadModule('/src/ku-law-approach-layout.ts')
  const {newLawStairPoint,newLawFlights,newLawRailFoot,newLawStairHalf,newLawStairRailBlocks}=
    await vite.ssrLoadModule('/src/ku-new-law-stairs-layout.ts')
  const {kuLawCafePoint:point}=await vite.ssrLoadModule('/src/ku-law-cafe-layout.ts')
  const ground=(x,z)=>campus.meshHeight(x,z)
  const motion=new StreetMotion(campus,[])
  const traverse=(a,b)=>{
    const angle=Math.atan2(b[0]-a[0],b[1]-a[1])
    const start=motion.place(...a,ground(...a),angle,'walk')
    assert.ok(start)
    const end=motion.move({...start,angle},Math.hypot(b[0]-a[0],b[1]-a[1]),0,'walk')
    assert.ok(Math.hypot(b[0]-end.x,b[1]-end.z)<.04,JSON.stringify({a,b,end}))
  }
  assert.ok(inner<through-.9 && through<outer-.55)
  const [x,z]=newLawStairPoint(0,newLawFlights[0].start)
  const [u,v]=point(axis,inner)
  assert.ok(Math.abs(Math.hypot(x-u,z-v)-.12)<.001)
  traverse(point(axis-3.3,through),point(axis+3.3,through))
  traverse(point(axis,outer+.15),newLawStairPoint(0,newLawFlights[0].end+.35))
  for(const side of [-1,1]){
    const at=d=>newLawStairPoint(side*newLawStairHalf,d)
    assert.equal(newLawStairRailBlocks(...at(newLawRailFoot-.65),ground(...at(0)),.22,ground),false)
    assert.equal(newLawStairRailBlocks(...at(newLawRailFoot),ground(...at(0)),.22,ground),true)
  }
})

test('Law gate bends into the CJ road with a raised table, closed arm and open parallel walk',async()=>{
  const {lawArm,lawReader,lawPots,lawSigns,lawBicycles,lawWalkRails,lawFlexPosts}=await vite.ssrLoadModule('/src/ku-law-approach-layout.ts')
  const {kuLawCafePoint:point}=await vite.ssrLoadModule('/src/ku-law-cafe-layout.ts')
  const motion=new StreetMotion(campus,[])
  const ground=([x,z])=>campus.meshHeight(x,z)
  const blocked=p=>campus.hitsBuilding(...p,ground(p),.22,1.8)
  for(const [u,d] of [...lawSigns,...lawFlexPosts])assert.ok(blocked(point(u,d)))
  for(const [a,b,d] of lawWalkRails)assert.ok(blocked(point((a+b)*.5,d)))
  for(const {u,d} of lawBicycles)assert.ok(blocked(point(u,d)))
  for(const u of lawPots)assert.ok(blocked(point(u,-4.33)))
  assert.ok(blocked(point(lawArm.u,-6)))
  assert.ok(blocked(point(lawReader.u,lawReader.d)))
  assert.equal(blocked(point(lawReader.u,-9.41)),false)
  const lift=u=>{
    const p=point(u,-6)
    return campus.walkHeight(...p,ground(p))-ground(p)
  }
  for(let u=-31;u<=-12;u+=.25)assert.ok(Number.isFinite(lift(u)),`gate lane ${u}`)
  assert.ok(Math.abs(lift(-15)-lift(-22)-.073)<.001)
  const [x,z]=point(-23,-2.6),[a,b]=point(3,-2.6)
  const angle=Math.atan2(a-x,b-z)
  const pose=motion.place(x,z,ground([x,z]),angle,'walk')
  assert.ok(pose)
  const end=motion.move({...pose,angle},Math.hypot(a-x,b-z),0,'walk')
  assert.ok(Math.hypot(a-end.x,b-end.z)<.03,JSON.stringify(end))
})

test('No. 18 has a side entrance, closed street windows and a clear route between parked cars',async()=>{
  const {bohemianPoint,bohemianYaw,bohemianFloor,bohemianName,oldBohemianRoof,garageRise,bohemianCars}=await vite.ssrLoadModule('/src/ku-bohemian-layout.ts')
  assert.deepEqual(campus.data.buildings.filter(b=>b[4]===bohemianName).map(b=>b[1]),[5])
  assert.ok(!campus.data.buildings.some(oldBohemianRoof))
  const motion=new StreetMotion(campus,[])
  const ground=(x,z)=>campus.meshHeight(x,z)
  const floor=bohemianFloor(ground)
  const approach=u=>{
    const [x,z]=bohemianPoint(u,-2.8)
    return motion.move({x,z,y:ground(x,z),angle:bohemianYaw},5.14,0,'walk')
  }
  const patio=approach(14.19)
  assert.ok(!patio.blocked && Math.abs(patio.y-floor)<.01)
  const turn=(from,angle,distance)=>motion.move({...from,angle:bohemianYaw+angle},distance,0,'walk')
  assert.ok(turn(patio,-Math.PI/2,2).blocked)
  const inside=turn(patio,Math.PI/2,4)
  assert.ok(inside.travelled>3.99 && Math.abs(inside.y-floor)<.01)
  const back=turn(inside,-Math.PI/2,4)
  assert.ok(turn(back,Math.PI,5.14).travelled>5.13)
  for(const u of [.38,8.5,...bohemianCars.map(car=>car.u)]){
    const hit=approach(u)
    assert.ok(hit.blocked && hit.travelled<3.1,JSON.stringify(hit))
  }
  const garage=approach(1.74)
  assert.ok(!garage.blocked && Math.abs(garage.y-floor-garageRise)<.01)
})

test('Jeonggadon stair, pitched paving, shop threshold and street furniture share the walking surface',async()=>{
  const {jeongMenuPost,jeongName,jeongPoint,jeongYaw,jeongBase,jeongFloor,landing,hill}=await vite.ssrLoadModule('/src/ku-jeonggadon-layout.ts')
  assert.equal(campus.data.buildings.filter(b=>b[4]===jeongName).length,1)
  const motion=new StreetMotion(campus,[])
  const ground=(x,z)=>campus.meshHeight(x,z)
  const base=jeongBase(ground)
  const start=(u,d)=>{
    const [x,z]=jeongPoint(u,d)
    return {x,z,y:campus.surfaceHeight(x,z,ground(x,z)),angle:jeongYaw}
  }
  const inside=motion.move(start(0,-2.8),18.35,0,'walk')
  assert.ok(!inside.blocked && Math.abs(inside.y-base-jeongFloor)<.01,JSON.stringify(inside))
  const back=motion.move({...inside,angle:jeongYaw+Math.PI},18.35,0,'walk')
  assert.ok(!back.blocked && Math.hypot(back.x-start(0,-2.8).x,back.z-start(0,-2.8).z)<.01)
  for(let i=0;i<hill.count;i++){
    const d=hill.start+(i+.5)*hill.run
    assert.ok(Math.abs(start(0,d).y-base-(i+1)*hill.rise)<.01)
    assert.ok(Math.abs(start(-.84,d).y-base-(i+.5)*hill.rise)<.01)
  }
  const ramp=motion.move(start(-.84,.3),10.68,0,'walk')
  assert.ok(!ramp.blocked && Math.abs(ramp.y-base-landing)<.01)
  for(const u of [-2.72,-1.17,jeongMenuPost.u])assert.ok(motion.move(start(u,-2.8),4,0,'walk').blocked)
  assert.ok(motion.move(start(-1.64,11.56),3,0,'walk').blocked)
})

test('Sunnyside and Todam share a frontage but only the B1 stair leads to the dining room',async()=>{
  const {todamPoint,todamYaw,todamStair,shopLevel}=await vite.ssrLoadModule('/src/ku-todam-layout.ts')
  const {politicalFlower}=await vite.ssrLoadModule('/src/ku-political-gate-shops-layout.ts')
  const motion=new StreetMotion(campus,[])
  const ground=(x,z)=>campus.meshHeight(x,z)
  const floor=politicalFlower.base(ground)+shopLevel
  const start=(u,d=-2.8)=>{
    const [x,z]=todamPoint(u,d)
    return {x,z,y:campus.surfaceHeight(x,z,ground(x,z)),angle:todamYaw}
  }
  const {count,rise,run,start:top}=todamStair
  for(let i=0;i<count;i++){
    const d=top+run*(i+.5)
    assert.ok(Math.abs(start(2.28,d).y-floor+(i+1)*rise)<.01)
    assert.ok(Math.abs(start(.77,d).y-floor)<.01)
  }
  for(const [u,distance,level] of [[2.28,10.79,floor-count*rise],[.77,5.62,floor]]){
    const from=start(u)
    const inside=motion.move(from,distance,0,'walk')
    assert.ok(!inside.blocked && Math.abs(inside.y-level)<.01,JSON.stringify(inside))
    const out=motion.move({...inside,angle:todamYaw+Math.PI},distance,0,'walk')
    assert.ok(!out.blocked && Math.hypot(out.x-from.x,out.z-from.z)<.015)
    const end=motion.move(inside,3,0,'walk')
    assert.ok(end.blocked && end.travelled<1.32)
  }
  for(const u of [-.52,1.47])assert.ok(motion.move(start(u),5,0,'walk').blocked)
  assert.ok(motion.move({...start(2.28,3),angle:todamYaw+Math.PI/2},1.4,0,'walk').blocked)
})

test('The pedestrian lane stays open past the CU coolers, gate boards and café terraces',async()=>{
  const {laneAt,laneEnd,lanePosts,gateBoards,replacesLaneDash}=await vite.ssrLoadModule('/src/ku-pedestrian-lane-layout.ts')
  const motion=new StreetMotion(campus,[])
  for(const offset of [-.55,0,.55]){
    const [x,z]=laneAt(7).point(offset)
    let pose={x,z,y:campus.meshHeight(x,z),angle:0}
    for(let s=7.25;s<laneEnd;s+=.25){
      const [px,pz]=laneAt(s).point(offset)
      const angle=Math.atan2(px-pose.x,pz-pose.z)
      const next=motion.move({...pose,angle},Math.hypot(px-pose.x,pz-pose.z),0,'walk')
      assert.ok(!next.blocked && Math.hypot(px-next.x,pz-next.z)<.015,JSON.stringify({s,offset,next}))
      pose=next
    }
  }
  for(const [x,z] of [...lanePosts.map(p=>[p.x,p.z]),...gateBoards.map(([u,d])=>politicalGatePoint(u,d))]){
    assert.ok(campus.hitsBuilding(x,z,campus.meshHeight(x,z),.22,1.8))
  }
  const replaced=campus.data.markings.lines.filter(([ink,pattern,coords])=>ink===1&&pattern===1&&replacesLaneDash(coords))
  assert.equal(replaced.length,6)
  assert.deepEqual(replaced.map(([, ,coords])=>coords).filter(c=>c[1]<270).sort((a,b)=>a[0]-b[0]),[
    [-529.86,256.31,-510.79,255.76,-509.41,256.38,-508.57,276.96,-508.2,299.4],
    [-494.07,255.12,-505.31,255.71,-505.13,260.12],
  ])
  assert.ok(!replacesLaneDash([-482.24,364.84,-481.35,367.64,-530.37,371]))
})

test('Parked cycles and collection bin leave the Political Science gate accessible from the lane',async()=>{
  const {gateCycles,gateBin,gateSidewalkRise,politicalGateHeight}=await vite.ssrLoadModule('/src/ku-political-gate-layout.ts')
  for(const item of [...gateCycles,gateBin]){
    const [x,z]=politicalGatePoint(item.u,item.d)
    const y=campus.meshHeight(x,z)
    assert.ok(campus.hitsBuilding(x,z,y,.16,1.8))
    assert.ok(!campus.hitsBuilding(x,z,y+1.6,.16,1.8))
  }
  const terrain=(x,z)=>campus.meshHeight(x,z)
  const sidewalk=politicalGatePoint(5.1,-.97)
  assert.ok(Math.abs(campus.walkHeight(...sidewalk,terrain(...sidewalk))-terrain(...sidewalk)-gateSidewalkRise)<1e-6)
  for(const bike of gateCycles){
    const wheel=bike.model==='graphite'?.607:.48
    for(const axle of [wheel,-wheel]){
      const point=politicalGatePoint(bike.u+Math.cos(bike.angle)*axle,bike.d+Math.sin(bike.angle)*axle)
      assert.equal(politicalGateHeight(...point,terrain),undefined,'wheel on raised sidewalk '+bike.model)
    }
  }
  const motion=new StreetMotion(campus,[])
  for(const u of [-.58,0,.42]){
    const [x,z]=politicalGatePoint(u,-3.1),[tx,tz]=politicalGatePoint(u,3.4)
    const angle=Math.atan2(tx-x,tz-z)
    const entry=motion.move({x,z,y:campus.meshHeight(x,z),angle},6.5,0,'walk')
    assert.ok(!entry.blocked && Math.hypot(entry.x-tx,entry.z-tz)<.015,JSON.stringify(entry))
    const exit=motion.move({...entry,angle:angle+Math.PI},6.5,0,'walk')
    assert.ok(!exit.blocked && Math.hypot(exit.x-x,exit.z-z)<.015,JSON.stringify(exit))
  }
})

test('The poster walk continues uphill between the Sangnam planting beds and past the ramp rail',async()=>{
  const {uphillPoint,uphillBeds,uphillTrees,politicalGateTrees,gateBank,gateRampRail,uphillEdge,gateWalkBlocks}=
    await vite.ssrLoadModule('/src/ku-political-gate-layout.ts')
  const ground=(x,z)=>campus.meshHeight(x,z)
  const motion=new StreetMotion(campus,[])
  for(const [u,d] of politicalGateTrees){
    const [x,z]=politicalGatePoint(u,d)
    assert.ok(!gateWalkBlocks(x,z,ground(x,z),.23,ground),'tree trunk clear of rail and wall')
  }
  for(const offset of [-1,0,1]){
    const [x,z]=uphillPoint(offset,13.4),[tx,tz]=uphillPoint(offset,66.4)
    const angle=Math.atan2(tx-x,tz-z),distance=Math.hypot(tx-x,tz-z)
    const end=motion.move({x,z,y:ground(x,z),angle},distance,0,'walk')
    assert.ok(!end.blocked && Math.hypot(end.x-tx,end.z-tz)<.04,JSON.stringify({offset,end}))
    const back=motion.move({...end,angle:angle+Math.PI},distance,0,'walk')
    assert.ok(!back.blocked && Math.hypot(back.x-x,back.z-z)<.04,JSON.stringify({offset,back}))
  }
  for(const [x,z] of [
    ...uphillTrees.map(t=>uphillPoint(t.offset,t.d)),
    ...uphillBeds.map(b=>uphillPoint(b.side*(uphillEdge+.1),(b.start+b.end)*.5)),
    ...[...gateBank,...gateRampRail].map(([u,d])=>politicalGatePoint(u,d)),
  ]){
    assert.ok(gateWalkBlocks(x,z,ground(x,z),.18,ground))
    assert.ok(campus.hitsBuilding(x,z,ground(x,z),.18,1.8))
  }
})

test('Woodang west court connects the bicycle row to the side landing with a free return path',async()=>{
  const {cinemaCourtSteps:s,cinemaCourtPosts,cinemaCourtMouth,cinemaCourtCycles,cinemaCourtLamp,cinemaCourtWall,cinemaCourtDatum}=
    await vite.ssrLoadModule('/src/ku-media-hall-layout.ts')
  const ground=(x,z)=>campus.meshHeight(x,z)
  const motion=new StreetMotion(campus,streetLamps(campus))
  const foot=cinemaCourtDatum(ground),u=(s.left+s.right)/2
  const [x,z]=kuCinemaPoint(u,26.24),[tx,tz]=kuCinemaPoint(u,9.08)
  const angle=Math.atan2(tx-x,tz-z),distance=Math.hypot(tx-x,tz-z)
  const up=motion.move({x,z,y:ground(x,z),angle},distance,0,'walk')
  assert.ok(!up.blocked && Math.hypot(up.x-tx,up.z-tz)<.02,JSON.stringify(up))
  assert.ok(Math.abs(up.y-foot-s.count*s.rise)<1e-6)
  for(let step=1;step<=s.count;step++){
    const d=s.bottom-(step-.5)*(s.bottom-s.top)/s.count
    const level=foot+step*s.rise
    assert.ok(Math.abs(campus.walkHeight(...kuCinemaPoint(u,d),level)-level)<1e-6)
    for(const edge of [s.left,s.right])assert.ok(campus.hitsBuilding(...kuCinemaPoint(edge,d),level,.2,1.8))
  }
  const back=motion.move(up,-distance,0,'walk')
  assert.ok(!back.blocked && Math.hypot(back.x-x,back.z-z)<.02,JSON.stringify(back))
  for(const [u,d] of [...cinemaCourtPosts.map(u=>[u,cinemaCourtMouth]),...cinemaCourtCycles.map(c=>[c.u,c.d]),
    cinemaCourtLamp,[cinemaCourtWall(18),18],[7,3.91]]){
    const q=kuCinemaPoint(u,d)
    assert.ok(campus.hitsBuilding(...q,ground(...q),.2,1.8),JSON.stringify({u,d}))
  }
  const [a,b]=kuCinemaPoint(7.04,25.57)
  const clear=motion.move({x:a,z:b,y:ground(a,b),angle},20.24,0,'walk')
  assert.ok(!clear.blocked,JSON.stringify(clear))
})

test('The Media Hall approach stays walkable through the Woodang court and below the cinema stairs',async()=>{
  const {kuMediaApproachCenterline,kuMediaEntryPoint}=await vite.ssrLoadModule('/src/ku-media-entry-layout.ts')
  const motion=new StreetMotion(campus,streetLamps(campus))
  const path=[...kuMediaApproachCenterline,kuMediaEntryPoint(0,-3),kuMediaEntryPoint(0,-9.8)]
  for(const route of [path,path.toReversed()]){
    const [x,z]=route[0]
    let pose={x,z,y:campus.walkHeight(x,z,campus.meshHeight(x,z)),angle:0}
    for(const [tx,tz] of route.slice(1)){
      const angle=Math.atan2(tx-pose.x,tz-pose.z)
      const next=motion.move({...pose,angle},Math.hypot(tx-pose.x,tz-pose.z),0,'walk')
      assert.ok(!next.blocked && Math.hypot(next.x-tx,next.z-tz)<.02,JSON.stringify({pose,next,tx,tz}))
      pose=next
    }
  }
})

test('Crimson Store connects the crossing to both aisles and keeps fixtures solid',async()=>{
  const {storePoint:at,storeStreetView,storeShelfView,storeCounterView,storeCycles,storeIslands}=
    await vite.ssrLoadModule('/src/ku-centennial-layout.ts')
  const {gatePoint}=await vite.ssrLoadModule('/src/ku-centennial-gate-layout.ts')
  const motion=new StreetMotion(campus,streetLamps(campus))
  for(const [x,z,a] of [storeStreetView,storeShelfView,storeCounterView])
    assert.ok(motion.place(x,z,campus.meshHeight(x,z),a,'walk'),JSON.stringify({x,z}))
  const path=[gatePoint(5.53,4.70),gatePoint(5.53,-5.03),at(6.72,-1.33),at(6.72,5.95),
    at(16.66,5.95),at(16.66,3.58),at(6.72,3.58),at(6.72,1.65),at(11.19,1.65),at(11.19,.98),at(15.88,.98)]
  for(const route of [path,[...path].reverse()]){
    const [x,z]=route[0]
    let pose=motion.place(x,z,campus.meshHeight(x,z),0,'walk')
    assert.ok(pose)
    for(const [a,b] of route.slice(1)){
      const angle=Math.atan2(a-pose.x,b-pose.z)
      pose=motion.move({...pose,angle},Math.hypot(a-pose.x,b-pose.z),0,'walk')
      assert.ok(Math.hypot(a-pose.x,b-pose.z)<.05,JSON.stringify({a,b,pose}))
    }
  }
  for(const [u,d] of [[9.92,-.1],[7.7,.9],[5.5,3],[11,7.31],[5.14,-.44],...storeIslands,...storeCycles.map(b=>[b.u,b.d])])
    assert.ok(!motion.place(...at(u,d),30.065,0,"walk"),JSON.stringify({u,d}))
  const [x,z]=at(6.72,3)
  assert.ok(!motion.place(x,z,campus.meshHeight(x,z),0,'drive'))
})

test('Centennial east vestibule passes both thresholds and blocks the angled stone bays',async()=>{
  const {museumPoint:at,museumStreetView,museumInsideView,museumFloor,museumStep,storePoint}=
    await vite.ssrLoadModule('/src/ku-centennial-layout.ts')
  const motion=new StreetMotion(campus,streetLamps(campus))
  for(const [x,z,a] of [museumStreetView,museumInsideView])
    assert.ok(motion.place(x,z,campus.meshHeight(x,z),a,'walk'),JSON.stringify({x,z}))
  for(const u of [0,2.72]){
    const path=[at(u,-2.33),at(u,-.22),at(0,.53),at(0,2.91),at(0,9.9)]
    for(const route of [path,[...path].reverse()]){
      const [x,z]=route[0]
      let pose=motion.place(x,z,campus.meshHeight(x,z),0,'walk')
      assert.ok(pose,JSON.stringify({x,z}))
      for(const [a,b] of route.slice(1)){
        const angle=Math.atan2(a-pose.x,b-pose.z)
        pose=motion.move({...pose,angle},Math.hypot(a-pose.x,b-pose.z),0,'walk')
        assert.ok(Math.hypot(a-pose.x,b-pose.z)<.05,JSON.stringify({a,b,pose}))
      }
    }
  }
  assert.ok(museumStep(2.72,-1.4)<museumStep(0,-1.4))
  for(const p of [at(-5.98,-1.2),storePoint(2.23,-1.2),at(1.5,1.42),at(-2,4.42),at(3.49,11.5)])
    assert.ok(!motion.place(...p,museumFloor,0,'walk'),JSON.stringify(p))
  assert.ok(!motion.place(...at(0,3),museumFloor,0,'drive'))
})

test('Centennial east doors lead past both lifts into the rotunda and History Hall',async()=>{
  const {museumPoint:at,museumFloor,rotundaView,canopyView,historyView,lobbyFixtures}=
    await vite.ssrLoadModule('/src/ku-centennial-layout.ts')
  const motion=new StreetMotion(campus,streetLamps(campus))
  for(const [x,z,a] of [rotundaView,canopyView,historyView])
    assert.ok(motion.place(x,z,campus.meshHeight(x,z),a,'walk'),JSON.stringify({x,z}))
  const path=[[0,-2.22],[0,11.5],[0,18.1],[-5.17,21.55],[-5.17,31.51],[0,33.46],[13.3,33.46],
    [13.3,31.9],[17.8,31.9],[17.8,36.6]].map(([u,d])=>at(u,d))
  for(const route of [path,[...path].reverse()]){
    const [x,z]=route[0]
    let pose=motion.place(x,z,campus.meshHeight(x,z),0,'walk')
    assert.ok(pose)
    for(const target of route.slice(1)){
      const [a,b]=target,angle=Math.atan2(a-pose.x,b-pose.z)
      pose=motion.move({...pose,angle},Math.hypot(a-pose.x,b-pose.z),0,'walk')
      assert.ok(Math.hypot(a-pose.x,b-pose.z)<.05,JSON.stringify({a,b,pose}))
      if(target!==path[0])assert.ok(Math.abs(pose.y-museumFloor)<.02)
    }
  }
  for(const [l,r,b,f] of lobbyFixtures)
    assert.ok(!motion.place(...at((l+r)/2,(b+f)/2),museumFloor,0,'walk'),JSON.stringify({l,r,b,f}))
  for(const p of [at(0,44.57),at(10.38,31.2),at(-11.2,33.46)])
    assert.ok(!motion.place(...p,museumFloor,0,'walk'))
  assert.ok(!motion.place(...at(0,33.46),museumFloor,0,'drive'))
})

test('Centennial rotunda mesh has finite coordinates including stair nosings',async()=>{
  const {drawMuseumRotunda}=await vite.ssrLoadModule('/src/ku-museum-rotunda.ts')
  const {Wall}=await vite.ssrLoadModule('/src/gwanak-facades.ts')
  const {GeometryBatch}=await vite.ssrLoadModule('/src/meshes.ts')
  const {Group,MeshBasicMaterial}=await import('three')
  const batch=new GeometryBatch(),group=new Group(),material=new MeshBasicMaterial()
  drawMuseumRotunda(batch,new Wall(batch,[0,0,0],[1,0,0],[0,0,1],18),18,1)
  batch.finish(group,material,'rotunda')
  const mesh=group.children[0]
  assert.ok(mesh.geometry.attributes.position.array.every(Number.isFinite))
  assert.ok(Number.isFinite(mesh.geometry.boundingSphere.radius))
  mesh.geometry.dispose()
  material.dispose()
})

test('Centennial stair climbs under the gallery, turns, circles the atrium and returns without changing levels through the slab',async()=>{
  const {museumPoint:at,museumFloor,rotundaPoint, galleryStair, galleryTurn, galleryLevel, galleryRiser,
    galleryPoint, galleryStartView, galleryView}=await vite.ssrLoadModule('/src/ku-centennial-layout.ts')
  const motion=new StreetMotion(campus,streetLamps(campus))
  const p=(s,t)=>at(...galleryPoint(s,t))
  const {start,run,lower,upper}=galleryStair
  for(const [view,y] of [[galleryStartView,museumFloor],[galleryView,galleryLevel]]){
    const [x,z,a]=view
    assert.equal(motion.place(x,z,y,a,'walk')?.y,y)
  }
  const path=[[p(0,7),museumFloor]]
  for(let j=0;j<lower;j++)path.push([p(0,start+run*(j+.5)),museumFloor+(j+1)*galleryRiser])
  for(const s of [0,-2.18])path.push([p(s,galleryTurn+.85),museumFloor+lower*galleryRiser])
  for(let j=0;j<upper;j++)path.push([p(-2.18,galleryTurn-run*(j+.5)),museumFloor+(lower+1+j)*galleryRiser])
  path.push([p(-2.18,12.06),galleryLevel])
  const rim=Array.from({length:65},(_,i)=>[at(...rotundaPoint(6+i,12.23)),galleryLevel])
  const [[x,z]]=path[0]
  let pose=motion.place(x,z,museumFloor,0,'walk')
  assert.ok(pose)
  for(const [[a,b],y] of [...path.slice(1),...rim,...[...path].reverse()]){
    const angle=Math.atan2(a-pose.x,b-pose.z)
    pose=motion.move({...pose,angle},Math.hypot(a-pose.x,b-pose.z),0,'walk')
    assert.ok(Math.hypot(a-pose.x,b-pose.z)<.04 && Math.abs(y-pose.y)<.02,JSON.stringify({a,b,y,pose}))
  }
  assert.equal(motion.place(...p(0,12),galleryLevel,0,'walk')?.y,galleryLevel)
  assert.ok(motion.place(...p(0,12),museumFloor,0,'walk').y<galleryLevel-3)
  for(const pt of [at(...rotundaPoint(0,10.58)),at(...rotundaPoint(3,13.83)),p(-1.09,14.54),p(0,17.8)])
    assert.ok(!motion.place(...pt,galleryLevel,0,'walk') || Math.abs(motion.place(...pt,galleryLevel,0,'walk').y-galleryLevel)>1)
  assert.ok(!motion.place(...p(0,12),galleryLevel,0,'drive'))
})

test('Centennial gallery clears the straight stair opening off centre and leads to the wooden benches',async()=>{
  const {museumPoint:at,rotundaD, galleryPoint, gallerySeats, galleryTurn, galleryExit, galleryLevel,
    galleryRiser, galleryStair, benchView}=await vite.ssrLoadModule('/src/ku-centennial-layout.ts')
  const motion=new StreetMotion(campus,streetLamps(campus))
  for(const s of [-2.8,-2.34,-2.18,-1.62]){
    const p=t=>at(...galleryPoint(s,t))
    const [x,z]=p(12.04),[u,d]=p(galleryTurn+.77),angle=Math.atan2(u-x,d-z)
    let pose=motion.place(x,z,galleryLevel,angle,'walk')
    assert.ok(pose)
    for(let t=12.07;t<galleryTurn+.7;t+=.03){
      pose=motion.move({...pose,angle},.03,0,'walk')
      const [a,b]=p(t)
      assert.ok(Math.hypot(a-pose.x,b-pose.z)<.01,JSON.stringify({t,s,pose}))
      if(t<galleryExit)assert.ok(Math.abs(galleryLevel-pose.y)<.01)
    }
    assert.ok(Math.abs(pose.y-galleryLevel+galleryRiser*galleryStair.upper)<.01)
  }
  const [x,z]=at(-12.1,rotundaD),angle=benchView[2]
  let pose=motion.place(x,z,galleryLevel,angle,'walk')
  assert.ok(pose)
  pose=motion.move({...pose,angle},10.34,0,'walk')
  const [a,b]=at(-22.44,rotundaD)
  assert.ok(Math.hypot(a-pose.x,b-pose.z)<.03 && Math.abs(galleryLevel-pose.y)<.02)
  for(const [l,r,start,end] of gallerySeats){
    const p=motion.place(...at(-(l+r)/2,rotundaD+(start+end)/2),galleryLevel,0,'walk')
    assert.ok(!p || Math.abs(galleryLevel-p.y)>1)
  }
})

test('Centennial twin lifts serve four separate landings and both upper rings are walkable',async()=>{
  const {museumPoint:at,museumCars,museumStops,museumFloor,rotundaPoint}=await vite.ssrLoadModule('/src/ku-centennial-layout.ts')
  const {createMuseumLift}=await vite.ssrLoadModule('/src/ku-library-lift.ts')
  const {libraryLiftFrame}=await vite.ssrLoadModule('/src/ku-library-lift-motion.ts')
  const motion=new StreetMotion(campus,streetLamps(campus))
  for(const u of museumCars){
    const lift=createMuseumLift(u)
    const {path,stopAt}=lift.site
    for(const [from,h] of museumStops.entries()){
      const y=museumFloor+h
      assert.equal(stopAt(...path.landing,h),from)
      assert.equal(stopAt(-u,path.landing[1],h),undefined)
      assert.ok(!motion.place(...at(...path.center),y,0,'walk'))
      const landing=motion.place(...at(...path.landing),y,0,'walk')
      assert.ok(landing && Math.abs(landing.y-y)<.01,JSON.stringify({u,y,landing}))
      for(const to of museumStops.keys()){
        if(to===from)continue
        const ride={from,to,dock:(from+1)%4,start:path.landing}
        for(let step=0;step<=220;step++){
          const frame=libraryLiftFrame({...ride,elapsed:step*.05},path)
          if(frame.door>0)assert.equal(frame.altitude,museumStops[frame.stop])
          if(frame.phase==='travel'){
            assert.equal(frame.door,0)
            assert.deepEqual(frame.position,path.center)
            assert.equal(frame.playerHeight,frame.altitude)
          }
          if(step===220){
            assert.equal(frame.phase,'complete')
            assert.equal(frame.playerHeight,museumStops[to])
            assert.deepEqual(frame.position,path.landing)
          }
        }
      }
      if(from<2)continue
      let pose=landing
      const start=u>0?31:-31
      for(let i=start;i<=start+64;i++){
        const [a,b]=at(...rotundaPoint(i,12.23))
        const angle=Math.atan2(a-pose.x,b-pose.z)
        pose=motion.move({...pose,angle},Math.hypot(a-pose.x,b-pose.z),0,'walk')
        assert.ok(Math.hypot(a-pose.x,b-pose.z)<.04 && Math.abs(y-pose.y)<.02,JSON.stringify({i,a,b,y,pose}))
        assert.ok(!motion.place(a,b,y,angle,'drive'))
      }
    }
    lift.disposeMaterials()
  }
})

test('Both gaps between the Tiger Plaza blocks connect the poster walk to the plaza',async()=>{
  const {uphillPoint:p,tigerStops,tigerStopDepth,tigerDirectory,tigerShade}=
    await vite.ssrLoadModule('/src/ku-political-gate-layout.ts')
  const {anamObservations}=await vite.ssrLoadModule('/src/anam-places.ts')
  const motion=new StreetMotion(campus,streetLamps(campus))
  const blocked=([x,z])=>campus.hitsBuilding(x,z,campus.meshHeight(x,z),.22,1.8)
  for(const view of ['ku-gate-bend','ku-gate-directory','ku-gate-stops']){
    assert.ok(!blocked(anamObservations[view].camera),view)
  }
  for(const [u,d] of [tigerDirectory,...tigerShade,...tigerStops.map(u=>[u,tigerStopDepth])]){
    assert.ok(blocked(p(u,d)),JSON.stringify({u,d}))
  }
  for(const u of tigerStops.slice(1).map((v,i)=>(v+tigerStops[i])/2)){
    const [x,z]=p(u,13.4),[tx,tz]=p(u,98.5)
    const angle=Math.atan2(tx-x,tz-z),distance=Math.hypot(tx-x,tz-z)
    const end=motion.move({x,z,y:campus.meshHeight(x,z),angle},distance,0,'walk')
    assert.ok(!end.blocked && Math.hypot(end.x-tx,end.z-tz)<.04,JSON.stringify({u,end}))
    const back=motion.move(end,-distance,0,'walk')
    assert.ok(!back.blocked && Math.hypot(back.x-x,back.z-z)<.04,JSON.stringify({u,back}))
  }
})

test('North portico has a level centre passage through both piers to the glass doors',async()=>{
  const {sangnamNorth:entry,northPorch}=await vite.ssrLoadModule('/src/ku-politics-hall-layout.ts')
  const {anamObservations}=await vite.ssrLoadModule('/src/anam-places.ts')
  const terrain=(x,z)=>campus.meshHeight(x,z)
  const floor=politicsTreadHeight(entry,0,terrain)
  const motion=new StreetMotion(campus,streetLamps(campus))
  for(const v of ['ku-sangnam-arch','ku-sangnam-north','ku-sangnam-doors','ku-politics-upper']){
    const {camera:[x,z]}=anamObservations[v]
    assert.ok(Number.isFinite(campus.walkHeight(x,z,terrain(x,z))),v)
  }
  for(const u of [-1.4,0,1.4]){
    const [x,z]=entry.point(u,entry.reach+.55)
    const angle=Math.atan2(-entry.normal[0],-entry.normal[1])
    const distance=entry.reach+.55-.59
    const end=motion.move({x,z,y:terrain(x,z),angle},distance,0,'walk')
    assert.ok(!end.blocked && Math.abs(end.y-floor)<.01,JSON.stringify({u,end}))
    assert.ok(motion.move(end,1,0,'walk').blocked)
    const back=motion.move(end,-distance,0,'walk')
    assert.ok(!back.blocked && Math.hypot(back.x-x,back.z-z)<.04,JSON.stringify({u,back}))
  }
  for(const side of [-1,1]){
    assert.ok(campus.hitsBuilding(...entry.point(side*(entry.half+.2),northPorch.depth-.2),floor,.2,1.8))
  }
})

test('Globe bearings agree from four stations and the street meets five traversable treads',async()=>{
  const {campusLocal,campusYaw}=await vite.ssrLoadModule('/src/ku-campus-layout.ts')
  const {tigerCourt,tigerStair,tigerCourtY}=await vite.ssrLoadModule('/src/ku-tiger-layout.ts')
  const [u,v]=campusLocal(...tigerPoint(.38,0))
  for(const [a,b,heading,x,width] of [[72.43,133.28,0,303,540],[77.43,133.23,-12,292,520],
      [82.56,133.24,-31,427,760],[87.49,133.23,-54,349,650]]){
    const angle=heading*Math.PI/180+campusYaw+Math.atan((x/width-.5)/.343)
    assert.ok(Math.abs(u-a-(v-b)*Math.tan(angle))<.55,'globe at station '+a)
  }
  const ground=(x,z)=>campus.meshHeight(x,z)
  const motion=new StreetMotion(campus,[])
  for(const a of [-.65,2,5.9]){
    const [x,z]=tigerPoint(a,7.35)
    const entry={x,z,y:ground(x,z),angle:tigerYaw+Math.PI}
    const heights=Array.from({length:5},(_,i)=>tigerCourtY(...tigerPoint(a,tigerCourt.front-(i+.5)*tigerStair.run/5),ground))
    assert.equal(new Set(heights).size,5)
    assert.ok(heights.every((h,i)=>i===0||h>heights[i-1]&&h-heights[i-1]<.25))
    const top=motion.move(entry,3.1,0,'walk')
    assert.ok(!top.blocked && Math.abs(top.y-tigerCourtLevel(ground))<.03)
    assert.equal(motion.move({...top,angle:tigerYaw},3.1,0,'walk').blocked,false)
  }
  const [x,z]=tigerPoint(-4,7.5)
  assert.ok(motion.move({x,z,y:ground(x,z),angle:tigerYaw+Math.PI},2,0,'walk').blocked)
})

test('Gate wall has a level coping and a higher end against the gacha shop',async()=>{
  const {gateWallDatum,politicalGateWall,politicalGateBlocks,wallCoping,wallCourse}=await vite.ssrLoadModule('/src/ku-political-gate-layout.ts')
  const terrain=(x,z)=>campus.meshHeight(x,z)
  const top=gateWallDatum(terrain)+wallCoping
  for(const [i,[u,d]] of politicalGateWall.entries()){
    // The start of the first course is embedded in the taller stone pier.
    const [x,z]=i===0?politicalGatePoint(u+.875,d-.6675):politicalGatePoint(u,d)
    assert.ok(politicalGateBlocks(x,z,top-.1,.14,terrain))
    assert.equal(politicalGateBlocks(x,z,top+.18,.14,terrain),i===2)
    assert.ok(!politicalGateBlocks(x,z,top+wallCourse*2+.1,.14,terrain))
  }
  assert.ok(!campus.hitsBuilding(-501.11,327.22,terrain(-501.11,327.22),.25,1.8))
})
