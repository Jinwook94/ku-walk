import { inchonCourtPoint, inchonCourtSpan, inchonFountains, isInchonCourtCrossPath, isInchonCourtLoop } from '../src/ku-inchon-court-layout.ts'
import { campusCclBlocks, cclBounds, cclRooms, cclRoomAt } from '../src/ku-campus-layout.ts'
import { createServer } from 'vite'
import { hwajeongWalkHeight, hwajeongStairPoint, hwajeongStairs, hwajeongStairLevels } from '../src/anam-gym-layout.ts'
import { bakeDoor, bakePlacement, bakePlazaDoor, bakeShop, campusB1, campusStairs, campusTerrainOpenings, campusWalk, campusWorld, cclPlacement, centralConcourse, eastCourtRing, juicePlacement, juicePlazaDoor, juiceShop, juiceSideDoor, plazaCurveHeight, plazaCurveLength, plazaCurveU, plazaCurvedFlights, plazaPoint, plazaStudyDesks, poscoEscalator, readingPoint, uniPlacement } from '../src/ku-campus-layout.ts'
import { jeongyunBuilding, namhyeon2020, namhyeonCrossingBlocks, namhyeonCrossingRails, namhyeonShade } from '../src/namhyeon-crossing-layout.ts'
import { whiteCubeName, whiteCubeParking, whiteCubeParkingPassage, whiteCubeParkingPoint } from '../src/namhyeon-white-cube-layout.ts'
import { chungangAlumniHall, gyeongsinBuilding, engineeringHall, engineeringScope, engineeringStopBlocks, engineeringStopPoint } from '../src/engineering-stop-layout.ts'
import { siloEntry, siloFloor } from '../src/naks-shop-layout.ts'
import { inheonBoardingLane, inheonStopBlocks, inheonStopDepth, inheonStopPoint } from '../src/inheon-stop-layout.ts'
import { sadangGarageBuilding } from '../src/naks-shop-layout.ts'
import { fenceZ, sadangParkingBlocks } from '../src/sadang-parking-layout.ts'
import { namhyeonBoardingLane, namhyeonStopBlocks, namhyeonStopPoint } from '../src/namhyeon-street-layout.ts'
import { artistsBoardingLane, artistsShelterBlocks, artistsShelterPoint } from '../src/sadang-artists-stop-layout.ts'
import { schoolBridgeBlocks, schoolBridgeLevel, schoolBridgeMedianRail, schoolBridgePoint, schoolBridgeSurface } from '../src/sadang-school-bridge-layout.ts'
import { donghaeBuilding, donghaeDosirak, kikoBuilding, kikoSalon, bonito, saeinBuilding, daboa, solbatWestBuilding, dolSushi, haengunBuilding, haengunParking } from '../src/naks-shop-layout.ts'
import { bongcheon597, burnettTerraceBlocks, coffeeBurnett, daehoBuilding, hangukTongdak, saligo, tugari, tugariBuilding } from '../src/naks-shop-layout.ts'
import { bongcheon244Center, bongcheon244Markings, bongcheon244Obstacle, bongcheon244Poles, bongcheon244TreePoints } from '../src/naks-bongcheon-244-layout.ts'
import { evergreenAudrey, evergreenAudreyPlan, evergreenBuilding, evergreenMarket, hansolBuilding, hansolGroundDrop, hansolParking } from '../src/naks-shop-layout.ts'
import { basementMens, paichichiBuilding } from '../src/naks-shop-layout.ts'
import { solbatBonjuk, solbatFourBuilding, solbatHansot, solbatMara, solbatOneBuilding, solbatOneLobby, solbatPrime, solbatSioldon, solbatTwoBuilding, solbatSixBuilding, solbatSixParking } from '../src/naks-shop-layout.ts'
import assert from 'node:assert/strict'
import { usongBuilding, usongMarket } from '../src/naks-shop-layout.ts'
import { test } from 'node:test'
import { nakseongdaeGilCrossingMarkings } from '../src/naks-nakseongdae-gil-crossing.ts'
import { donglimAgu, donglimAguFloor, donglimBuilding, donglimGukbap, f45Floor, f45SecondFlight, kyungdongDiningFloor, kyungdongF45, kyungdongRear, hyeongjeBuilding, lensmeShop, milhyanggi } from '../src/naks-shop-layout.ts'
import { donglimStreet, donglimStreetPoint, naksFuelCenter, naksFuelDirection as stationBearing, naksStationObstacle as blocksAtStation, naksWash } from '../src/naks-station-layout.ts'
import { edenOfficetel, edenSubway, geumgangBuilding, geumgangJeonju } from '../src/naks-shop-layout.ts'
import { readFileSync } from 'node:fs'
import { artbox, cheongdongBuilding, banaBuilding, banaCafe, burgerBuilding, burgerShop, cafeBuilding, centralBuilding, centralNoodles, duesungBuilding, duesungParking, gamsungCafe, gimbapBuilding, gimbapShop, naks1932Stair, naks1932UpperFloor, phoBuilding, phoShop, seaExplorers, seaExplorersBuilding, seaExplorersUpperFloor, shopAllowsPassage, shopFloor, shopFront, starbucksBuilding, starbucksCafe, twosomeBuilding, twosomeCafe } from '../src/naks-shop-layout.ts'
import { kkachiBridgeEnds, kkachiBridgePiers, kkachiGround, kkachiPierBlocks, kkachiProfile, kkachiRoadbed, kkachiSections, kkachiServiceGuard, kkachiServiceBarrierBlocks, kkachiServiceSpan, kkachiSouthService, kkachiServiceTerrace, kkachiStairPath, kkachiWallBlocks, kkachiWestRetainingWall } from '../src/kkachigogae-layout.ts'
import { RideSession } from '../src/ride-session.ts'
import { ahnmill, ahnmillBuilding, socratesBuilding, socratesPorch, spaghettiStory, spaghettiStoryBuilding, dongdongDining, exitSixCornerBuilding, hojeonBuilding, hojeonLobby, hojeonPizza, shopTerrainOpening, solCityBays, solCityBuilding } from '../src/naks-shop-layout.ts'
import { gateBuilding, gateEastPlan, gateGarage, gateLunaEntry, gateLunaFloor, gateLunaHeight, gateLunaPassage, gateNorthPlan, gateRealty, gateSoba, gateWhite } from '../src/naks-gate-layout.ts'
import { naksEightEastCurb, naksDaangnRack, naksFuelDirection, naksStationObstacle, solbatPole } from '../src/naks-station-layout.ts'
import { snackFloor, snackObstructs, snackShop } from '../src/naks-namjeong-layout.ts'
import { minervaBooths, minervaEntry, minervaFloor, minervaHeight, minervaOpenDesks, minervaPassage, minervaWallDesks } from '../src/naks-minerva-layout.ts'
import { bukFloor, bukHeight, bukPassage } from '../src/naks-bukgyeong-layout.ts'

import { catchingDuck, cheeseBuilding, cheeseShop, minervaBuilding } from '../src/naks-shop-layout.ts'
import { hongkong, hongFloor, hongKongHeight, hongKongObstacle, hongKongTerrainCut, hongStairEnd } from '../src/naks-cheongdong-layout.ts'
import { MetroNavigation } from '../src/metro-navigation.ts'
import { RenderQuality } from '../src/render-quality.ts'
import { liftPhaseAt, naksTrain, platformTrain, trainPhaseAt } from '../src/transit-phases.ts'

test('latest region request wins after failure, retry and an out-of-order completion', () => {
  const session = new RideSession()
  session.graphicsStarted()
  const initial = session.startRegion('nakseongdae','naks-exit5')
  session.finishRegion(initial)
  const stale = session.startRegion('nakseongdae','naks-exit3')
  const latest = session.startRegion('nakseongdae','naks-lift')
  assert.equal(stale.controller.signal.aborted,true)
  session.finishRegion(stale)
  session.failRegion(stale)
  assert.equal(session.active,'nakseongdae')
  assert.equal(session.selected,'nakseongdae')
  assert.equal(session.pending,latest)
  assert.equal(session.pending.observation,'naks-lift')
  session.failRegion(latest)
  assert.equal(session.selected,'nakseongdae')
  assert.equal(session.overlay.kind,'region-failed')
  assert.deepEqual(session.failedTarget,{region:'nakseongdae',observation:'naks-lift'})

  const {region,observation} = session.failedTarget
  const retry = session.startRegion(region,observation)
  session.finishRegion(retry)
  assert.equal(session.active,'nakseongdae')
  assert.equal(session.overlay.kind,'hidden')
})

test('graphics recovery cannot hide pending or failed region loading', () => {
  const session = new RideSession()
  session.graphicsStarted()
  const first = session.startRegion('nakseongdae','')
  session.contextLost()
  assert.equal(session.canRender,false)
  assert.equal(session.overlay.kind,'graphics-recovery')
  session.contextRestored()
  assert.equal(session.overlay.kind,'region-loading')
  session.contextLost()
  session.failRegion(first)
  assert.equal(session.overlay.kind,'graphics-recovery')
  session.contextRestored()
  assert.equal(session.overlay.kind,'region-failed')

  const second = session.startRegion('nakseongdae','')
  session.contextLost()
  session.finishRegion(second)
  assert.equal(session.overlay.kind,'graphics-recovery')
  session.contextRestored()
  assert.equal(session.overlay.kind,'hidden')
})

test('enter, change floors, board and leave retain a single surface return point', () => {
  const nav = new MetroNavigation()
  const street = {pose:{x:4},subtitle:'exit 4'}
  const hall = {floor:'hall'}
  const platform = {floor:'platform2'}
  const entry = {x:1,z:2,angle:0}
  assert.equal(nav.begin('stairs'),undefined)
  const entrance = nav.begin('entrance')
  assert.equal(nav.begin('lift'),undefined)
  nav.enter(hall,entry,street)
  nav.finish(entrance)
  assert.equal(nav.room,hall)
  assert.equal(nav.entry,entry)
  const stairs = nav.begin('stairs')
  nav.move(platform,entry)
  nav.finish(stairs)
  assert.equal(nav.room,platform)
  assert.equal(nav.begin('entrance'),undefined)
  const request = nav.begin('lift')
  const ride = {cab:{},route:{},destination:hall,elapsed:0,phase:'boarding',motor:0,doors:false}
  nav.board(ride,{pose:{x:3},subtitle:'different'})
  nav.finish(request)
  assert.equal(nav.ride,ride)
  assert.equal(nav.room,platform)
  assert.equal(nav.begin('stairs'),undefined)
  nav.arrive(hall,entry)
  assert.equal(nav.room,hall)
  assert.deepEqual(nav.leave().surface,street)
  assert.equal(nav.snapshot().position,'street')
})

test('cancelled passage completions cannot unlock a newer passage', () => {
  const nav = new MetroNavigation()
  const stale = nav.begin('lift')
  nav.leave()
  const latest = nav.begin('entrance')
  nav.finish(stale)
  assert.equal(nav.isCurrent(stale),false)
  assert.equal(nav.isCurrent(latest),true)
  assert.equal(nav.busy,true)
  nav.finish(latest)
  assert.equal(nav.busy,false)
})

test('failed passages can be retried and old failures cannot overwrite the retry', () => {
  const nav = new MetroNavigation()
  const initial = nav.begin('entrance')
  nav.fail(initial)
  nav.finish(initial)
  assert.equal(nav.snapshot().passage,'failed')
  assert.equal(nav.failed,'entrance')
  const retry = nav.begin('entrance')
  assert.equal(nav.failed,undefined)
  assert.equal(nav.pending,'entrance')
  nav.fail(initial)
  assert.equal(nav.isCurrent(retry),true)
  nav.finish(retry)
  assert.equal(nav.snapshot().passage,'idle')
})

test('automatic render quality samples a trend and fixed presets ignore it', () => {
  const quality = new RenderQuality()
  quality.select('auto',2)
  assert.equal(quality.ratio,1.2)
  assert.equal(quality.sample(38,25,2),false)
  assert.deepEqual(quality.snapshot().adaptation,{phase:'lowering',samples:1})
  assert.equal(quality.sample(38,25,2),true)
  assert.ok(Math.abs(quality.ratio-1.08)<1e-9)
  for (let i=0;i<4;i++) assert.equal(quality.sample(12,60,2),false)
  assert.equal(quality.sample(12,60,2),true)
  assert.ok(Math.abs(quality.ratio-1.14)<1e-9)
  quality.select('sharp',2)
  assert.equal(quality.sample(60,15,2),false)
  assert.equal(quality.ratio,1.6)
})

test('lift and both train schedules handle phase boundaries', () => {
  for (const [time,phase] of [[0,'boarding'],[.71,'closing'],[1.67,'waiting'],[1.82,'travelling'],
    [8,'opening'],[8.76,'exiting'],[9.91,'complete']]) assert.equal(liftPhaseAt(time,8),phase)
  for (const [time,phase] of [[6.2,'announcing'],[7,'stopped'],[9,'departing'],[28,'away'],[48,'arriving']]) {
    assert.equal(trainPhaseAt(time,platformTrain),phase)
  }
  for (const [time,phase] of [[9.1,'announcing'],[9.9,'stopped'],[11.2,'departing'],[46,'away'],[46.01,'arriving']]) {
    assert.equal(trainPhaseAt(time,naksTrain),phase)
  }
})

test('Exit 5 restaurant admits a pedestrian through the open door and keeps the rest of the footprint solid', () => {
  const data = JSON.parse(readFileSync(new URL('../public/world/nakseongdae.json',import.meta.url),'utf8'))
  const building = data.buildings.find((entry) => entry[4] === phoBuilding)
  const front = shopFront(phoBuilding,building[5][0],49)
  assert.ok(front)
  const {x,z,width,ax,az,base} = front
  const point = (u,depth) => [x+u*width*ax+depth*az,z+u*width*az-depth*ax]
  const floor = base+phoShop.floor
  const door = (phoShop.doorLeft+phoShop.doorRight)/2
  assert.equal(shopFloor(front,...point(door,.05)),floor)
  assert.equal(shopFloor(front,...point(.72,-.15)),undefined)
  assert.ok(shopAllowsPassage(front,...point(door,-.12),floor,.22,1.8))
  assert.ok(shopAllowsPassage(front,...point(door,3),floor,.22,1.8))
  assert.ok(!shopAllowsPassage(front,...point(door,.03),floor,.94,1.63))
  assert.ok(!shopAllowsPassage(front,...point(.80,.05),floor,.22,1.8))
  assert.ok(!shopAllowsPassage(front,...point(.52,1.75),floor,.22,1.8))
  assert.ok(!shopAllowsPassage(front,...point(door,phoShop.depth),floor,.22,1.8))
})

test('Exit 8 restaurant has stepped pedestrian access and blocks closed panes and furniture', () => {
  const data=JSON.parse(readFileSync(new URL('../public/world/nakseongdae.json',import.meta.url),'utf8'))
  const building=data.buildings.find(entry=>entry[4]===gimbapBuilding)
  const front=shopFront(gimbapBuilding,building[5][0],52)
  assert.ok(front)
  const {x,z,width,ax,az,base}=front
  const point=(u,depth)=>[x+u*width*ax+depth*az,z+u*width*az-depth*ax]
  const floor=base+gimbapShop.floor, door=(gimbapShop.doorLeft+gimbapShop.doorRight)*.5
  assert.equal(shopFloor(front,...point(door,.8)),floor)
  assert.equal(shopFloor(front,...point(door,-1.5)),floor-gimbapShop.landing.riser)
  assert.equal(shopFloor(front,...point(door,-2.02)),floor-gimbapShop.landing.riser*3)
  assert.equal(shopFloor(front,...point(.81,-1.5)),undefined)
  assert.ok(shopAllowsPassage(front,...point(door,-.12),floor,.22,1.8))
  assert.ok(shopAllowsPassage(front,...point(door,4),floor,.22,1.8))
  assert.ok(!shopAllowsPassage(front,...point(door,.12),floor,.94,1.63))
  assert.ok(!shopAllowsPassage(front,...point(.84,.04),floor,.22,1.8))
  assert.ok(!shopAllowsPassage(front,...point(.45,2.75),floor,.22,1.8))
  assert.ok(!shopAllowsPassage(front,...point(door,8.23),floor,.22,1.8))
})

test('Exit 2 facade has a walkable doorway and garage recess, bounded by solid glazing, furniture and the shutter', () => {
  const data=JSON.parse(readFileSync(new URL('../public/world/nakseongdae.json',import.meta.url),'utf8'))
  const building=data.buildings.find(entry=>entry[4]===burgerBuilding)
  const front=shopFront(burgerBuilding,building[5][0],47.88)
  assert.ok(front)
  const {x,z,width,ax,az,base}=front
  assert.ok(ax<0 && az<0)
  const point=(u,depth)=>[x+u*width*ax+depth*az,z+u*width*az-depth*ax]
  const floor=base+burgerShop.floor, door=(burgerShop.doorLeft+burgerShop.doorRight)*.5
  assert.equal(shopFloor(front,...point(door,.5)),floor)
  assert.ok(shopAllowsPassage(front,...point(door,-.10),floor,.22,1.80))
  assert.ok(shopAllowsPassage(front,...point(door,4.7),floor,.22,1.80))
  assert.ok(!shopAllowsPassage(front,...point(door,.07),floor,.94,1.63))
  assert.ok(!shopAllowsPassage(front,...point(.528,.10),floor,.22,1.80))
  assert.ok(!shopAllowsPassage(front,...point(.325,4.15),floor,.22,1.80))
  assert.ok(!shopAllowsPassage(front,...point(door,9.02),floor,.22,1.80))
  const garage=(burgerShop.garage.left+burgerShop.garage.right)*.5
  const garageFloor=base+burgerShop.garage.floor
  assert.equal(shopFloor(front,...point(garage,1.1)),garageFloor)
  assert.ok(shopAllowsPassage(front,...point(garage,1.1),garageFloor,.94,1.63))
  assert.ok(!shopAllowsPassage(front,...point(garage,2.66),garageFloor,.22,1.80))
})

test('Exit 2 corner cafe uses the arterial front and has a usable opening beside the takeout sash', () => {
  const data=JSON.parse(readFileSync(new URL('../public/world/nakseongdae.json',import.meta.url),'utf8'))
  const building=data.buildings.find(entry=>entry[4]===cafeBuilding)
  const front=shopFront(cafeBuilding,building[5][0],47.75)
  assert.ok(front)
  const {x,z,width,ax,az,base}=front
  assert.deepEqual([x,z],[18.2,29.7])
  const point=(u,depth)=>[x+u*width*ax+depth*az,z+u*width*az-depth*ax]
  const floor=base+gamsungCafe.floor, door=(gamsungCafe.doorLeft+gamsungCafe.doorRight)*.5
  assert.equal(shopFloor(front,...point(door,.6)),floor)
  assert.ok(shopAllowsPassage(front,...point(door,-.12),floor,.22,1.80))
  assert.ok(shopAllowsPassage(front,...point(door,4.9),floor,.22,1.80))
  assert.ok(!shopAllowsPassage(front,...point(door,.02),floor,.94,1.63))
  assert.ok(!shopAllowsPassage(front,...point(.726,.16),floor,.22,1.80))
  assert.ok(!shopAllowsPassage(front,...point(.974,3.2),floor,.22,1.80))
  assert.ok(!shopAllowsPassage(front,...point(.835,8.3),floor,.22,1.80))
  assert.ok(!shopAllowsPassage(front,...point(.856,10.24),floor,.22,1.80))
})

test('1932 stair and the shared second-floor landing have a continuous pedestrian route', () => {
  const data=JSON.parse(readFileSync(new URL('../public/world/nakseongdae.json',import.meta.url),'utf8'))
  const building=data.buildings.find(entry=>entry[4]===cafeBuilding)
  const front=shopFront(cafeBuilding,building[5][0],47.75)
  assert.ok(front)
  const {x,z,width,ax,az,base}=front
  const point=(u,depth)=>[x+u*width*ax+depth*az,z+u*width*az-depth*ax]
  const u=(naks1932Stair.left+naks1932Stair.right)*.5
  let y=base+naks1932Stair.floor
  assert.ok(shopAllowsPassage(front,...point(u,-.11),y,.22,1.80))
  assert.ok(!shopAllowsPassage(front,...point(u,.08),y,.94,1.63))
  for(let d=.12;d<6.07;d+=.084) {
    const at=point(u,d), next=shopFloor(front,...at,y)
    assert.ok(next>=y-1e-6 && next-y<.19,`step height at ${d.toFixed(2)} m`)
    assert.ok(shopAllowsPassage(front,...at,next,.22,1.80),`clearance at ${d.toFixed(2)} m`)
    y=next
  }
  const floor=base+naks1932UpperFloor
  assert.ok(Math.abs(y-floor)<1e-6)
  for(const [u,depth] of [[.573,6.07],[.573,2.61],[.627,.84],[.527,.84],[.446,.84],[.717,.84],[.795,.84]]) {
    assert.equal(shopFloor(front,...point(u,depth),floor),floor)
    assert.ok(shopAllowsPassage(front,...point(u,depth),floor,.22,1.80))
  }
  assert.ok(!shopAllowsPassage(front,...point(.534,2.42),floor,.22,1.80))
  assert.ok(!shopAllowsPassage(front,...point(.469,3.64),floor,.22,1.80))
  assert.ok(!shopAllowsPassage(front,...point(.971,4.21),floor,.22,1.80))
  assert.equal(shopFloor(front,...point(.443,.80),base+.43),undefined)
})


test('Exit 1 dining room opens through the paired doors and keeps the kitchen counter solid', () => {
  const data=JSON.parse(readFileSync(new URL('../public/world/nakseongdae.json',import.meta.url),'utf8'))
  const building=data.buildings.find(entry=>entry[4]===centralBuilding)
  const front=shopFront(centralBuilding,building[5][0],49.64)
  assert.ok(front)
  const {x,z,width,ax,az,base}=front
  const point=(u,d)=>[x+u*width*ax+d*az,z+u*width*az-d*ax]
  const door=(centralNoodles.doorLeft+centralNoodles.doorRight)*.5
  const floor=base+centralNoodles.floor
  for(const d of [-.12,.06,.22,2.18,7.60,10.91,12.49]) {
    assert.ok(Math.abs(shopFloor(front,...point(door,d))-floor)<1e-6)
    assert.ok(shopAllowsPassage(front,...point(door,d),floor,.22,1.80),`aisle at ${d} m`)
  }
  assert.ok(!shopAllowsPassage(front,...point(door,.09),floor,.94,1.63))
  assert.ok(!shopAllowsPassage(front,...point(.358,.14),floor,.22,1.80))
  assert.ok(!shopAllowsPassage(front,...point(.492,4.32),floor,.22,1.80))
  assert.ok(!shopAllowsPassage(front,...point(.722,7.20),floor,.22,1.80))
  assert.ok(!shopAllowsPassage(front,...point(door,12.92),floor,.22,1.80))
})

test('Exit 1 cafe connects the ramp, vestibule and lounge through separate doors', () => {
  const data=JSON.parse(readFileSync(new URL('../public/world/nakseongdae.json',import.meta.url),'utf8'))
  const building=data.buildings.find(entry=>entry[4]===banaBuilding)
  const front=shopFront(banaBuilding,building[5][0],49.80)
  assert.ok(front)
  const {x,z,width,ax,az,base}=front
  const point=(u,d)=>[x+u*width*ax+d*az,z+u*width*az-d*ax]
  const door=(banaCafe.doorLeft+banaCafe.doorRight)*.5
  const floor=base+banaCafe.floor
  const toe=shopFloor(front,...point(door,-.765))
  const top=shopFloor(front,...point(door,-.21))
  assert.ok(toe<top && top<floor && floor-toe<.23)
  assert.ok(shopAllowsPassage(front,...point(door,.15),floor,.22,1.80))
  assert.ok(!shopAllowsPassage(front,...point(door,.15),floor,.94,1.63))
  assert.ok(!shopAllowsPassage(front,...point(.447,.12),floor,.22,1.80))
  assert.ok(shopAllowsPassage(front,...point(door,2.98),floor,.22,1.80))
  assert.ok(!shopAllowsPassage(front,...point(door,3.41),floor,.22,1.80))
  assert.ok(shopAllowsPassage(front,...point(.477,3.41),floor,.22,1.80))
  assert.ok(shopAllowsPassage(front,...point(.477,4.42),floor,.22,1.80))
  assert.ok(!shopAllowsPassage(front,...point(.656,5.42),floor,.22,1.80))
})


test('Exit 7 cafe admits pedestrians through the door and keeps windows and counters solid', () => {
  const data=JSON.parse(readFileSync(new URL('../public/world/nakseongdae.json',import.meta.url),'utf8'))
  const building=data.buildings.find(entry=>entry[4]===starbucksBuilding)
  assert.ok(building)
  const front=shopFront(starbucksBuilding,building[5][0],0)
  assert.ok(front)
  const {x,z,width,ax,az}=front
  const point=(u,d)=>[x+u*width*ax+d*az,z+u*width*az-d*ax]
  const door=(starbucksCafe.doorLeft+starbucksCafe.doorRight)*.5
  const floor=starbucksCafe.floor
  assert.equal(shopFloor(front,...point(door,-.12)),floor)
  for(const depth of [-.12,1.4,5.25,8.4]) {
    assert.ok(shopAllowsPassage(front,...point(door,depth),floor,.22,1.80))
  }
  assert.ok(!shopAllowsPassage(front,...point(door,.09),floor,.94,1.63))
  for(const [u,depth] of [[.78,.03],[.51,2.75],[.72,6.4],[.991,4.5],[door,11.18]]) {
    assert.ok(!shopAllowsPassage(front,...point(u,depth),floor,.22,1.80))
  }
})


test('The 1935 hall keeps the pedestrian route to the clinic separate from the parking recess', () => {
  const data=JSON.parse(readFileSync(new URL('../public/world/nakseongdae.json',import.meta.url),'utf8'))
  const building=data.buildings.find(entry=>entry[4]===seaExplorersBuilding)
  assert.ok(building)
  const front=shopFront(seaExplorersBuilding,building[5][0],0)
  assert.ok(front)
  const {x,z,width,ax,az}=front
  const point=(u,d)=>[x+u*width*ax+d*az,z+u*width*az-d*ax]
  const {floor,parking}=seaExplorers
  const u=.872
  let prior=floor
  for(let depth=.03;depth<9.5;depth+=.053) {
    const at=point(u,depth)
    const y=shopFloor(front,...at,prior)
    assert.ok(y!==undefined && y>=prior-.01 && y-prior<.25, `floor at ${depth.toFixed(2)} m`)
    assert.ok(shopAllowsPassage(front,...at,y,.22,1.8),`passage at ${depth.toFixed(2)} m`)
    prior=y
  }
  assert.equal(prior,seaExplorersUpperFloor)
  assert.ok(!shopAllowsPassage(front,...point(.56,10.18),prior,.22,1.8))
  assert.ok(!shopAllowsPassage(front,...point(.763,8.62),prior,.22,1.8))
  assert.ok(!shopAllowsPassage(front,...point(u,.07),floor,.94,1.63))
  assert.ok(shopAllowsPassage(front,...point(.127,1.12),parking.floor,.94,1.63))
})


test('The rear piloti accepts cars between the columns and stops them at the back wall', () => {
  const data=JSON.parse(readFileSync(new URL('../public/world/nakseongdae.json',import.meta.url),'utf8'))
  const building=data.buildings.find(entry=>entry[4]===duesungBuilding)
  assert.ok(building)
  const front=shopFront(duesungBuilding,building[5][0],0)
  assert.ok(front)
  const {x,z,width,ax,az}=front
  const point=(u,d)=>[x+u*width*ax+d*az,z+u*width*az-d*ax]
  for(const {left,right,floor,depth} of duesungParking) {
    const center=(left+right)*.5
    assert.ok(shopAllowsPassage(front,...point(center,1.55),floor,.94,1.63))
    assert.ok(!shopAllowsPassage(front,...point(center,depth),floor,.94,1.63))
    assert.ok(!shopAllowsPassage(front,...point(right,.30),floor,.94,1.63))
  }
})


test('Exit 3 cafe opens at the street-facing door but keeps the remaining facade solid', () => {
  const data=JSON.parse(readFileSync(new URL('../public/world/nakseongdae.json',import.meta.url),'utf8'))
  const building=data.buildings.find(entry=>entry[4]===twosomeBuilding)
  assert.ok(building)
  const front=shopFront(twosomeBuilding,building[5][0],0)
  assert.ok(front)
  const {x,z,width,ax,az}=front
  const point=(u,d)=>[x+u*width*ax+d*az,z+u*width*az-d*ax]
  const {doorLeft,doorRight,floor}=twosomeCafe
  const door=(doorLeft+doorRight)*.5
  assert.ok(shopFloor(front,...point(door,-.60))<floor)
  assert.equal(shopFloor(front,...point(door,-.15)),floor)
  for(const [u,d] of [[door,-.10],[door,1.51],[.773,4.68],[.773,8.88]]) {
    assert.ok(shopAllowsPassage(front,...point(u,d),floor,.22,1.8))
  }
  assert.ok(!shopAllowsPassage(front,...point(door,.09),floor,.94,1.63))
  for(const [u,d] of [[.657,.04],[.922,4.45],[.638,4.75],[door,10.26]]) {
    assert.ok(!shopAllowsPassage(front,...point(u,d),floor,.22,1.8))
  }
})

test('Exit 4 shops preserve a walkable ground floor above the basement entrance', () => {
  const data=JSON.parse(readFileSync(new URL('../public/world/nakseongdae.json',import.meta.url),'utf8'))
  const building=data.buildings.find(entry=>entry[4]===cheongdongBuilding)
  assert.ok(building)
  const front=shopFront(cheongdongBuilding,building[5][0],0)
  assert.ok(front)
  const {x,z,width,ax,az}=front
  const point=(u,d)=>[x+u*width*ax+d*az,z+u*width*az-d*ax]
  const {floor,doorLeft,doorRight}=artbox
  const door=(doorLeft+doorRight)*.5
  for(const depth of [-.1,1,3,4.9,8.6,10.2]) {
    const at=point(door,depth)
    assert.equal(shopFloor(front,...at),floor)
    assert.equal(hongKongHeight(front,...at,floor),undefined)
    assert.ok(shopAllowsPassage(front,...at,floor,.22,1.8))
  }
  assert.ok(!shopAllowsPassage(front,...point(.82,.08),floor,.22,1.8))
  assert.ok(!shopAllowsPassage(front,...point(.392,5),floor,.22,1.8))

  const {stairs,room}=hongkong
  const center=(stairs.left+stairs.right)*.5
  const high=stairs.street
  let prior=high
  for(let depth=stairs.near-.40;depth<room.near+.89;depth+=.063) {
    const at=point(center,depth)
    const y=hongKongHeight(front,...at,prior)
    assert.ok(y!==null && y!==undefined && y<=prior+.001 && prior-y<.18,`stair height at ${depth.toFixed(2)}`)
    assert.ok(!hongKongObstacle(front,...at,y,.22,1.8),`pedestrian clearance at ${depth.toFixed(2)}`)
    prior=y
  }
  assert.equal(prior,hongFloor)
  for(let depth=room.near+.82;depth>stairs.near-.30;depth-=.061) {
    const at=point(center,depth)
    const y=hongKongHeight(front,...at,prior)
    assert.ok(y!==null && y!==undefined && prior<=y+.001 && y-prior<.18,`ascent at ${depth.toFixed(2)}`)
    prior=y
  }
  assert.equal(prior,high)
  assert.equal(hongKongHeight(front,...point(center,hongStairEnd-.45),floor),null)
  assert.equal(hongKongHeight(front,...point(.77,room.near+2),floor),undefined)
  assert.equal(hongKongHeight(front,...point(.77,room.near+2),hongFloor),hongFloor)
  assert.ok(hongKongObstacle(front,...point(.857,9.6),hongFloor,.22,1.8))
  assert.ok(hongKongObstacle(front,...point(center,hongkong.portal.near-.7),high,.94,1.63))
  const {planes}=shopTerrainOpening(front,hongKongTerrainCut.left,hongKongTerrainCut.right,hongKongTerrainCut.near,hongKongTerrainCut.far)
  const inCut=([x,z])=>planes.every(([nx,nz,c])=>nx*x+nz*z>=c)
  assert.ok(inCut(point(center,1.5)))
  assert.ok(!inCut(point(door,1.5)))
  assert.ok(!inCut(point(center,6)))
})

test('Exit 6 alley door connects both stair flights and the second-floor study rooms', () => {
  const world=JSON.parse(readFileSync(new URL('../public/world/nakseongdae.json',import.meta.url),'utf8'))
  const footprint=world.buildings.find(building=>building[4]===minervaBuilding)[5][0]
  const front=shopFront(minervaBuilding,footprint,0)
  assert.ok(front)
  const {x,z,ax,az}=front
  const local=(u,d)=>[x+ax*u+az*d,z+az*u-ax*d]
  const route=[[-.18,2.61],[4.17,2.61],[4.17,4.16],[.54,4.16],[.54,6.40],[9.24,6.40]]
  let previous=minervaEntry.floor
  function follow(points) {
    for(let i=1;i<points.length;i++) {
      const [a,b]=points[i-1],[u,d]=points[i]
      const slices=Math.ceil(Math.hypot(a-u,b-d)/.054)
      for(let j=0;j<=slices;j++) {
        const at=local(a+(u-a)*j/slices,b+(d-b)*j/slices)
        const y=minervaHeight(front,...at,previous)
        assert.ok(y!==undefined && Math.abs(y-previous)<.181,`step height at ${a},${b} → ${u},${d} (${j}/${slices})`)
        assert.ok(minervaPassage(front,...at,y,.22,1.80),`wall clearance at ${a},${b} → ${u},${d} (${j}/${slices})`)
        previous=y
      }
    }
  }
  follow(route)
  assert.equal(previous,minervaFloor)
  assert.equal(minervaHeight(front,...local(8.06,6.4),minervaEntry.floor),undefined)
  for(const [u,d] of [[3.52,8.1],[6.51,2.60],[.30,7.45]]) {
    assert.ok(!minervaPassage(front,...local(u,d),minervaFloor,.22,1.80))
  }
  assert.ok(!minervaPassage(front,...local(.21,2.63),minervaEntry.floor,.94,1.63))
  assert.equal(minervaBooths.length+minervaWallDesks.length+minervaOpenDesks.length,43)
  follow(route.slice().reverse())
  assert.equal(previous,minervaEntry.floor)
})

test('Exit 5 bakery doorway reaches the counter while the adjacent glass stays solid', () => {
  const data=JSON.parse(readFileSync(new URL('../public/world/nakseongdae.json',import.meta.url),'utf8'))
  const building=data.buildings.find(entry=>entry[4]===cheeseBuilding)
  assert.ok(building)
  const front=shopFront(cheeseBuilding,building[5][0],0)
  assert.ok(front)
  const {x,z,ax,az,width}=front
  const point=(u,d)=>[x+ax*u*width+az*d,z+az*u*width-ax*d]
  const {doorLeft,doorRight,floor,counter}=cheeseShop
  const center=(doorLeft+doorRight)*.5
  assert.equal(shopFloor(front,...point(center,-.11)),floor)
  assert.ok(shopAllowsPassage(front,...point(center,.04),floor,.22,1.8))
  assert.ok(shopAllowsPassage(front,...point(center,2.44),floor,.22,1.8))
  assert.ok(!shopAllowsPassage(front,...point(.58,.04),floor,.22,1.8))
  assert.ok(!shopAllowsPassage(front,...point(center,counter.near+.08),floor,.22,1.8))
})

test('The prize shop admits pedestrians between the machines without opening the neighboring wall', () => {
  const data=JSON.parse(readFileSync(new URL('../public/world/nakseongdae.json',import.meta.url),'utf8'))
  const building=data.buildings.find(entry=>entry[4]===cheeseBuilding)
  assert.ok(building)
  const front=shopFront(cheeseBuilding,building[5][0],0)
  assert.ok(front)
  const {x,z,ax,az,width}=front
  const point=(u,d)=>[x+ax*u*width+az*d,z+az*u*width-ax*d]
  const {doorLeft,doorRight,floor,backRow}=catchingDuck
  const center=(doorLeft+doorRight)*.5
  for(const d of [-.11,.14,2.3,5.62]) {
    assert.equal(shopFloor(front,...point(center,d)),floor)
    assert.ok(shopAllowsPassage(front,...point(center,d),floor,.22,1.8))
  }
  for(const [u,d] of [[.714,.03],[.962,3],[.663,2],[center,backRow.near+.08]]) {
    assert.ok(!shopAllowsPassage(front,...point(u,d),floor,.22,1.8))
  }
})

test('Bukgyeong stair connects the shared entrance with the second-floor dining room', () => {
  const nakseongdae=JSON.parse(readFileSync(new URL('../public/world/nakseongdae.json',import.meta.url),'utf8'))

  const building=nakseongdae.buildings.find(record=>record[4]===cheeseBuilding)
  const front=shopFront(cheeseBuilding,building[5][0],0)
  assert.ok(front)
  const {x,z,ax,az,width}=front
  const at=(u,d)=>[x+ax*(width-d)+az*u,z+az*(width-d)-ax*u]
  let height=.28
  const path=[[7.84,-.20],[7.84,4.33],[6.31,4.33],[6.31,.83],[1.29,.83],[1.29,2.85]]
  const traverse=waypoints=>{
    for(let i=1;i<waypoints.length;i++) {
      const [u,d]=waypoints[i-1],[v,e]=waypoints[i]
      for(let step=0;step<=100;step++) {
        const p=at(u+(v-u)*step/100,d+(e-d)*step/100)
        const next=bukHeight(front,...p,height)
        assert.ok(next!==undefined,`floor at segment ${i}, point ${step}`)
        assert.ok(bukPassage(front,...p,next,.22,1.8),`clearance at segment ${i}, point ${step}`)
        height=next
      }
    }
  }
  traverse(path)
  assert.equal(height,bukFloor)
  traverse([...path].reverse())
  assert.equal(height,.31)
  assert.ok(!bukPassage(front,...at(6.85,.04),.31,.22,1.8))
  assert.ok(!bukPassage(front,...at(.55,3.91),bukFloor,.22,1.8))
})


test('Jjangga alley entrance has clearance while the counter, glazing and chairs block movement', () => {
  const data=JSON.parse(readFileSync(new URL('../public/world/nakseongdae.json',import.meta.url),'utf8'))
  const building=data.buildings.find(record=>record[4]===phoBuilding)
  const front=shopFront(phoBuilding,building[5][0],0)
  assert.ok(front)
  const {x,z,ax,az}=front
  const at=(d,out)=>[x+az*d-ax*out,z-ax*d-az*out]
  const {far,floor}=snackShop
  assert.equal(snackFloor(front,...at(far+.04,.65),floor-.30),floor)
  for(const [d,out] of [[far+.40,.65],[far,.65],[far-.32,.65],[4.85,.65],[4.85,1.58]]) {
    assert.ok(!snackObstructs(front,...at(d,out),floor,.22,1.8))
  }
  for(const [d,out] of [[far,.20],[4.85,1.03],[4.85,.16],[2.91,1.30]]) {
    assert.ok(snackObstructs(front,...at(d,out),floor,.22,1.8))
  }
})


test('Hojeon admits pedestrians through both observed openings and blocks the pizza window and furniture', () => {
  const data=JSON.parse(readFileSync(new URL('../public/world/nakseongdae.json',import.meta.url),'utf8'))
  const building=data.buildings.find(record=>record[4]===hojeonBuilding)
  const front=shopFront(hojeonBuilding,building[5][0],0)
  assert.ok(front)
  const {x,z,ax,az,width}=front
  const at=(u,d)=>[x+ax*u*width+az*d,z+az*u*width-ax*d]
  const center=(hojeonPizza.doorLeft+hojeonPizza.doorRight)*.5
  for(const d of [-.15,.05,1.25,4.71]) {
    const level=shopFloor(front,...at(center,d))
    assert.equal(level,hojeonPizza.floor)
    assert.ok(shopAllowsPassage(front,...at(center,d),level,.22,1.8))
  }
  assert.equal(shopFloor(front,...at(.20,1.20)),hojeonLobby.floor)
  assert.ok(shopAllowsPassage(front,...at(.20,1.20),hojeonLobby.floor,.22,1.8))
  assert.ok(!shopAllowsPassage(front,...at(.20,hojeonLobby.depth+.11),hojeonLobby.floor,.22,1.8))
  for(const [u,d] of [[.88,.05],[.87,2.72],[.73,6.21],[.51,.03]]) {
    assert.ok(!shopAllowsPassage(front,...at(u,d),hojeonPizza.floor,.22,1.8))
  }
})


test('The freestanding meetup display blocks its footprint but leaves the storefront approach free', () => {
  const {x,z,halfWidth,halfDepth}=naksDaangnRack
  const [east,south]=naksFuelDirection
  const at=(u,v)=>[x+u*east-v*south,z+u*south+v*east]
  assert.ok(naksStationObstacle(x,z))
  assert.ok(naksStationObstacle(...at(halfWidth-.02,halfDepth-.02)))
  assert.ok(!naksStationObstacle(...at(-halfWidth-.35,.05)))
  assert.ok(!naksStationObstacle(...at(.03,halfDepth+.29)))
})


test('Sol&City exposes both piloti entrances and clips terrain only inside their walls', () => {
  const world=JSON.parse(readFileSync(new URL('../public/world/nakseongdae.json',import.meta.url)))
  const building=world.buildings.find(entry=>entry[4]===solCityBuilding)
  const base=49.76
  const front=shopFront(solCityBuilding,building[5][0],base)
  assert.deepEqual([front.x,front.z],[10.6,-52.5])
  const point=(u,d)=>[front.x+front.ax*u*front.width+front.az*d,front.z+front.az*u*front.width-front.ax*d]
  for (const bay of [solCityBays.parking,solCityBays.lobby]) {
    const middle=(bay.left+bay.right)/2
    const floor=base+bay.floor
    assert.equal(shopFloor(front,...point(middle,2.5)),floor)
    assert.ok(shopAllowsPassage(front,...point(middle,2.5),floor,.94,1.63))
    assert.ok(!shopAllowsPassage(front,...point(bay.right-.02,2.5),floor,.94,1.63))
    assert.ok(!shopAllowsPassage(front,...point(middle,bay.depth-.25),floor,.94,1.63))
    const {planes}=shopTerrainOpening(front,bay.left,bay.right,0,bay.depth)
    const inside=([x,z])=>planes.every(([nx,nz,c])=>nx*x+nz*z>=c)
    assert.ok(inside(point(middle,2.5)))
    assert.ok(!inside(point(middle,-.15)))
    assert.ok(!inside(point(bay.right+.02,2.5)))
  }
  const gym=solCityBays.gym
  const gymCenter=point((gym.left+gym.right)/2,.5)
  assert.ok(shopAllowsPassage(front,...gymCenter,base+gym.floor,.22,1.8))
  assert.ok(!shopAllowsPassage(front,...gymCenter,base+gym.floor,.94,1.63))
})


test('Kkachigogae retaining wall collision matches the edge and clears the roadway', () => {
  const groundHeight=()=>65
  for (const [x,north,south,northWall,southWall] of kkachiSections.slice(1,-1)) {
    const middle=(north+south)/2
    assert.ok(kkachiRoadbed(x,middle))
    assert.ok(!kkachiWallBlocks(x,middle,65,.94,groundHeight))
    assert.ok(kkachiWallBlocks(x,north+.35,65,.94,groundHeight))
    assert.ok(kkachiWallBlocks(x,south-.35,65,.94,groundHeight))
    assert.ok(!kkachiWallBlocks(x,north,65+northWall+.16,.22,groundHeight))
    assert.ok(!kkachiWallBlocks(x,south,65+southWall+.16,.22,groundHeight))
  }
  for(const [x,z,wall] of kkachiWestRetainingWall.slice(1,-1)){
    assert.ok(kkachiWallBlocks(x,z,65,.30,groundHeight))
    assert.ok(!kkachiWallBlocks(x,z,65+wall+.16,.30,groundHeight))
    assert.ok(!kkachiWallBlocks(x,z+5,65,.94,groundHeight))
  }
  assert.ok(!kkachiRoadbed(290,140))
  assert.ok(!kkachiRoadbed(650,240))
})


test('Kkachigogae keeps the surveyed longitudinal grade and blends the crossfall into the hillside', () => {
  const [riseX,riseNorth,riseSouth]=kkachiSections[2]
  const [crestX,crestNorth,crestSouth]=kkachiSections[6]
  const [dropX,dropNorth,dropSouth]=kkachiSections[11]
  const crestZ=(crestNorth+crestSouth)/2
  assert.equal(kkachiGround(crestX,crestZ,72),65)
  assert.ok(kkachiGround(riseX,(riseNorth+riseSouth)/2,72)<65)
  assert.ok(kkachiGround(dropX,(dropNorth+dropSouth)/2,72)<60)
  assert.ok(Math.abs(kkachiGround(crestX,crestZ+10,58)-64.82)<1e-6)
  assert.equal(kkachiGround(crestX,crestSouth+23,76),76)
  assert.equal(kkachiGround(140,80,53),53)
  assert.equal(kkachiGround(1250,52,20.5),20.5)
  const level=x=>{
    const [,z,y]=kkachiProfile.find(point=>point[0]===x)
    assert.ok(Math.abs(kkachiGround(x,z,y)-y)<1e-6)
    return y
  }
  assert.ok(level(360)-level(280)>3)
  assert.ok(level(770)-level(1065)>20)
  assert.ok(level(1220)<level(1065))
})

test('The Gate connects its alley shops and raised staircase without opening their solid partitions', () => {
  const world=JSON.parse(readFileSync(new URL('../public/world/nakseongdae.json',import.meta.url)))
  const ring=world.buildings.find(entry=>entry[4]===gateBuilding)[5][0]
  const base=51.25
  const east=shopFront(gateBuilding,ring,base,gateEastPlan)
  const north=shopFront(gateBuilding,ring,base,gateNorthPlan)
  assert.deepEqual([east.x,east.z],[26.5,-51.1])
  assert.deepEqual([north.x,north.z],[33,-64])
  const at=(front,u,d)=>[front.x+front.ax*u*front.width+front.az*d,front.z+front.az*u*front.width-front.ax*d]
  const office=(gateRealty.doorLeft+gateRealty.doorRight)*.5
  assert.ok(shopAllowsPassage(east,...at(east,office,.08),base+gateRealty.floor,.22,1.8))
  assert.ok(!shopAllowsPassage(east,...at(east,.745,.08),base+gateRealty.floor,.22,1.8))
  assert.ok(!shopAllowsPassage(east,...at(east,.755,1.9),base+gateRealty.floor,.22,1.8))
  const parking=(gateGarage.left+gateGarage.right)*.5
  assert.ok(shopAllowsPassage(east,...at(east,parking,1.6),base+gateGarage.floor,.94,1.63))
  assert.ok(!shopAllowsPassage(east,...at(east,parking,gateGarage.depth-.4),base+gateGarage.floor,.94,1.63))
  const white=(gateWhite.doorLeft+gateWhite.doorRight)*.5
  assert.ok(shopAllowsPassage(north,...at(north,white,.06),base+gateWhite.floor,.22,1.8))
  assert.ok(!shopAllowsPassage(north,...at(north,.435,1.5),base+gateWhite.floor,.22,1.8))
  const soba=(gateSoba.doorLeft+gateSoba.doorRight)*.5
  assert.ok(shopAllowsPassage(north,...at(north,soba,.06),base+gateSoba.floor,.22,1.8))
  assert.ok(!shopAllowsPassage(north,...at(north,.432,.06),base+gateWhite.floor,.22,1.8))
  const center=.118
  let previous=base+gateLunaEntry.floor
  for(let n=-3;n<49;n++){
    const depth=n*.1
    const position=at(north,center,depth)
    const y=gateLunaHeight(north,...position,previous)
    assert.ok(y!==undefined && y>=previous)
    assert.ok(gateLunaPassage(north,...position,y,.22,1.8),String(depth))
    previous=y
  }
  const room=at(north,center,5.57)
  assert.equal(gateLunaHeight(north,...room,previous),base+gateLunaFloor)
  assert.equal(gateLunaHeight(north,...room,base),undefined)
  assert.ok(!gateLunaPassage(north,...at(north,.298,7.5),base+gateLunaFloor,.22,1.8))
})

test('The 1929 street footprint aligns the dining entrance and protects the glazed bays and furniture', () => {
  const world=JSON.parse(readFileSync(new URL('../public/world/nakseongdae.json',import.meta.url)))
  const building=world.buildings.find(entry=>entry[4]===exitSixCornerBuilding)
  const front=shopFront(exitSixCornerBuilding,building[5][0],0)
  assert.ok(front.width>13.7 && front.width<14.1)
  assert.deepEqual([front.x,front.z],[.69,-27.1])
  const point=(u,d)=>[front.x+front.ax*u*front.width+front.az*d,front.z+front.az*u*front.width-front.ax*d]
  const entrance=(dongdongDining.doorLeft+dongdongDining.doorRight)*.5
  for (const depth of [-.15,0,.75,3.15,5.95]) {
    const position=point(entrance,depth)
    const y=shopFloor(front,...position)
    assert.ok(y>0)
    assert.ok(shopAllowsPassage(front,...position,y,.22,1.8))
  }
  for (const [u,depth] of [[.38,.01],[.80,.01],[.325,1.6],[.89,3.3],[.84,5.2]]) {
    assert.ok(!shopAllowsPassage(front,...point(u,depth),dongdongDining.floor,.22,1.8))
  }
  assert.equal(shopFloor(front,...point(.55,6.5)),undefined)
})

test('The Exit 6 karaoke doorway admits walkers to the basement without opening its fixed glass', () => {
  const world=JSON.parse(readFileSync(new URL('../public/world/nakseongdae.json',import.meta.url)))
  const building=world.buildings.find(entry=>entry[4]===exitSixCornerBuilding)
  const front=shopFront(exitSixCornerBuilding,building[5][0],0)
  const point=(u,d)=>[front.x+front.ax*u*front.width+front.az*d,front.z+front.az*u*front.width-front.ax*d]
  let previous=siloEntry.floor
  for(let d=-.1;d<5.16;d+=.10){
    const position=point(.085,d)
    const next=shopFloor(front,...position,previous)
    assert.ok(next!==undefined && next<=previous)
    assert.ok(shopAllowsPassage(front,...position,next,.22,1.8),String(d))
    previous=next
  }
  assert.equal(previous,siloFloor)
  assert.ok(!shopAllowsPassage(front,...point(.158,.10),siloEntry.floor,.22,1.8))
  assert.equal(shopFloor(front,...point(.086,5.06),siloEntry.floor),undefined)
  for(const u of [.185,.275,.335,.387,.438])
    assert.ok(shopAllowsPassage(front,...point(u,5.22),siloFloor,.22,1.8),String(u))
  assert.ok(!shopAllowsPassage(front,...point(.548,5.22),siloFloor,.22,1.8))
})

test('Engineering Hall has six floors and its westbound shelter has a clear boarding face', () => {
  const {buildings}=JSON.parse(readFileSync(new URL('../public/world/nakseongdae.json',import.meta.url)))
  assert.deepEqual(buildings.find(b=>b[4]===engineeringHall).slice(0,2),[23.8,6])
  const {length,depth}=engineeringScope
  const blocks=(u,d)=>engineeringStopBlocks(...engineeringStopPoint(u,d),48,.22,1.80,48)
  assert.ok(!blocks(length*.5,-.34))
  assert.ok(!blocks(length*.5,.22))
  assert.ok(blocks(.08,.73))
  assert.ok(blocks(3.08,depth-.33))
  assert.ok(blocks(3.08,depth))
  assert.ok(!blocks(3.08,depth+.60))
})

test('White Cube keeps its three parking openings clear without passing through piers or the rear wall', () => {
  const {buildings}=JSON.parse(readFileSync(new URL('../public/world/nakseongdae.json',import.meta.url)))
  const tower=buildings.find(b=>b[4]===whiteCubeName)
  assert.deepEqual(tower.slice(0,2),[33.2,9])
  const passes=(u,d,y=50,radius=.86,headroom=1.55)=>whiteCubeParkingPassage(
    ...whiteCubeParkingPoint(u,d),y,radius,headroom,50)
  for(const [a,b] of whiteCubeParking.bays) {
    assert.ok(passes((a+b)*.5,1))
    assert.ok(!passes((a+b)*.5,whiteCubeParking.depth))
    assert.ok(!passes((a+b)*.5,1,52))
  }
  assert.ok(!passes(.298,.3))
  assert.ok(!passes(.58,.3))
  assert.ok(passes(.58,2.4))
})

test('Namhyeon crossing allows passage at the zebra and driveway breaks while blocking the shade and rails', () => {
  const {buildings}=JSON.parse(readFileSync(new URL('../public/world/nakseongdae.json',import.meta.url)))
  for(const [name,height] of [[namhyeon2020,15.4],[jeongyunBuilding,17.9]]) {
    assert.deepEqual(buildings.find(b=>b[4]===name).slice(0,2),[height,5])
  }
  const blocked=(x,z,y=50)=>namhyeonCrossingBlocks(x,z,y,.22,()=>50)
  assert.ok(blocked(...namhyeonShade))
  const [[ax,az],[bx,bz]]=namhyeonCrossingRails[1]
  assert.ok(blocked((ax+bx)/2,(az+bz)/2))
  assert.ok(!blocked(859.3,138.0))
  assert.ok(!blocked(846.4,142.6))
  assert.ok(!blocked((ax+bx)/2,(az+bz)/2,52))
})

test('The five-storey street fronts occupy distinct parcels east of Engineering Hall', () => {
  const {buildings}=JSON.parse(readFileSync(new URL('../public/world/nakseongdae.json',import.meta.url)))
  const find=(name)=>buildings.find(b=>b[4]===name)
  const hall=find(engineeringHall), gyeongsin=find(gyeongsinBuilding), alumni=find(chungangAlumniHall)
  assert.deepEqual(gyeongsin.slice(0,4),[17.5,5,1,3])
  assert.deepEqual(alumni.slice(0,4),[21.1,5,1,3])
  assert.ok(hall[5][0][2]<gyeongsin[5][0][0])
  assert.ok(gyeongsin[5][0][2]<alumni[5][0][0])
})

test('Bongcheon Building preserves both store entrances, window collision, and the recessed lobby', () => {
  const {buildings}=JSON.parse(readFileSync(new URL('../public/world/nakseongdae.json',import.meta.url)))
  const building=buildings.find(b=>b[4]===solbatOneBuilding)
  assert.deepEqual(building.slice(0,2),[14.7,5])
  const front=shopFront(solbatOneBuilding,building[5][0],0)
  const point=(u,d)=>[front.x+front.ax*u*front.width+front.az*d,front.z+front.az*u*front.width-front.ax*d]
  for(const shop of [solbatHansot,solbatPrime]){
    const door=(shop.doorLeft+shop.doorRight)*.5
    for(const d of [-.13,.38,1.19,2.51]){
      const pos=point(door,d)
      assert.equal(shopFloor(front,...pos),shop.floor)
      assert.ok(shopAllowsPassage(front,...pos,shop.floor,.22,1.8))
    }
    const window=(shop.left+shop.doorLeft)*.5
    assert.ok(!shopAllowsPassage(front,...point(window,.09),shop.floor,.22,1.8))
    assert.ok(!shopAllowsPassage(front,...point(door,shop.depth+.2),shop.floor,.22,1.8))
  }
  assert.equal(shopFloor(front,...point(.166,.88)),solbatOneLobby.floor)
  assert.ok(shopAllowsPassage(front,...point(.166,.88),solbatOneLobby.floor,.22,1.8))
  assert.ok(!shopAllowsPassage(front,...point(.166,1.61),solbatOneLobby.floor,.22,1.8))
})

test('The Solbat-ro 2 corner shop admits entry through its door and keeps its windows and seating solid', () => {
  const {buildings}=JSON.parse(readFileSync(new URL('../public/world/nakseongdae.json',import.meta.url)))
  const building=buildings.find(b=>b[4]===solbatTwoBuilding)
  assert.deepEqual(building.slice(0,2),[12.1,4])
  const front=shopFront(solbatTwoBuilding,building[5][0],0)
  const point=(u,d)=>[front.x+front.ax*u*front.width+front.az*d,front.z+front.az*u*front.width-front.ax*d]
  const {floor,doorLeft,doorRight,landing}=solbatBonjuk
  const door=(doorLeft+doorRight)*.5
  for(const d of [-.15,.46,2.17,4.35]){
    const location=point(door,d)
    assert.equal(shopFloor(front,...location),floor)
    assert.ok(shopAllowsPassage(front,...location,floor,.22,1.8))
  }
  assert.equal(shopFloor(front,...point(door,-landing.depth-.10)),floor-landing.riser)
  assert.ok(!shopAllowsPassage(front,...point(.27,.07),floor,.22,1.8))
  assert.ok(!shopAllowsPassage(front,...point(.81,2.14),floor,.22,1.8))
})

test('Solbat-ro 4 keeps both restaurant doors clear and retains their glass and interior partitions', () => {
  const {buildings}=JSON.parse(readFileSync(new URL('../public/world/nakseongdae.json',import.meta.url)))
  const entry=buildings.find(b=>b[4]===solbatFourBuilding)
  assert.deepEqual(entry.slice(0,2),[15,5])
  const front=shopFront(solbatFourBuilding,entry[5][0],0)
  const point=(u,d)=>[front.x+front.ax*u*front.width+front.az*d,front.z+front.az*u*front.width-front.ax*d]
  for(const shop of [solbatMara,solbatSioldon]){
    const door=(shop.doorLeft+shop.doorRight)*.5
    for(const depth of [-.12,.13,.64,1.21]){
      const location=point(door,depth)
      assert.equal(shopFloor(front,...location),shop.floor)
      assert.ok(shopAllowsPassage(front,...location,shop.floor,.22,1.8))
    }
    const displayWindow=shop===solbatMara ? .268 : .519
    assert.ok(!shopAllowsPassage(front,...point(displayWindow,.06),shop.floor,.22,1.8))
    assert.ok(!shopAllowsPassage(front,...point(door,shop.depth+.05),shop.floor,.22,1.8))
  }
})

test('The south frontage guard separates the elevated sidewalk from the lower road', () => {
  const world=JSON.parse(readFileSync(new URL('../public/world/nakseongdae.json',import.meta.url)))
  const road=world.roads.find(kkachiSouthService)
  assert.ok(road)
  const [, , , , , , points]=road
  const start=points.indexOf(615.1)
  const [ax,az,bx,bz]=points.slice(start,start+4)
  const dx=bx-ax,dz=bz-az,length=Math.hypot(dx,dz)
  const segment={road,ax,az,dx,dz,length}
  assert.deepEqual(kkachiServiceSpan(segment),{from:0,to:1})
  const point=across=>[ax+dx*.5-dz*across/length,az+dz*.5+dx*across/length]
  const survey=(x,z)=>63-.12*(x-623)+.8*(z-207.63)
  const left=kkachiServiceTerrace(road,623,206.7,survey)
  const right=kkachiServiceTerrace(road,623,208.6,survey)
  assert.ok(Math.abs((right-left)-1.9*.015)<1e-6)
  assert.equal(kkachiServiceTerrace(road,623,197,survey),survey(623,197))
  const guard=point(kkachiServiceGuard.across)
  assert.ok(kkachiServiceBarrierBlocks(segment,...guard,61,.20,1.8,()=>61))
  assert.ok(!kkachiServiceBarrierBlocks(segment,...guard,57,1.0,1.65,()=>61))
  assert.ok(!kkachiServiceBarrierBlocks(segment,...point(-1.67),61,.24,1.8,()=>61))
  assert.ok(!kkachiServiceBarrierBlocks(segment,...point(.65),61,1.05,1.65,()=>61))
  assert.ok(!kkachiServiceBarrierBlocks(segment,...guard,62.4,.24,1.8,()=>61))
})

test('The ecological bridge puts its columns off the surveyed roadbed', () => {
  const world=JSON.parse(readFileSync(new URL('../public/world/nakseongdae.json',import.meta.url)))
  const bridge=world.roads.find(road=>road[5]==='관악까치자연길')
  assert.deepEqual(bridge[6],kkachiBridgeEnds.flat())
  const stairs=world.roads.filter(kkachiStairPath)
  assert.equal(stairs.length,2)
  assert.ok(stairs.every(road=>road[3]===0 && !kkachiRoadbed(road[6][0],road[6][1])))
  for(const {x,z} of kkachiBridgePiers){
    assert.ok(!kkachiRoadbed(x,z))
    assert.ok(kkachiPierBlocks(x,z,60,.25,()=>67))
    assert.ok(!kkachiPierBlocks(x,z,68,.25,()=>67))
    assert.ok(!kkachiPierBlocks(x+2,z,60,.25,()=>67))
  }
})

test('Exit 8 market admits shoppers through the open leaf and keeps its shelving and glass solid', () => {
  const world = JSON.parse(readFileSync(new URL('../public/world/nakseongdae.json',import.meta.url)))
  const ring = world.buildings.find(entry => entry[4] === usongBuilding)[5][0]
  const front = shopFront(usongBuilding,ring,50)
  assert.ok(front)
  const point = (u,depth) => [
    front.x+front.ax*front.width*u+front.az*depth,
    front.z+front.az*front.width*u-front.ax*depth,
  ]
  const y = front.base+usongMarket.floor
  const door = (usongMarket.doorLeft+usongMarket.doorRight)/2
  for (const depth of [-.15,.15,.80,1.21]) {
    const [x,z] = point(door,depth)
    assert.equal(shopFloor(front,x,z),y)
    assert.ok(shopAllowsPassage(front,x,z,y,.23,1.72))
  }
  for (const [u,depth] of [[.109,.04],[.351,.62],[.243,2.10],[.178,4.70]]) {
    const [x,z] = point(u,depth)
    assert.equal(shopAllowsPassage(front,x,z,y,.23,1.72),false)
  }
})


test('Exit 8 restaurant and cafe use their measured shop openings without admitting pedestrians through furniture',()=>{
  const world=JSON.parse(readFileSync(new URL('../public/world/nakseongdae.json',import.meta.url)))
  for(const [name,plan,usableDepth,fixture] of [
    [spaghettiStoryBuilding,spaghettiStory,3.70,spaghettiStory.display],
    [ahnmillBuilding,ahnmill,1.31,ahnmill.communal],
  ]){
    const ring=world.buildings.find(b=>b[4]===name)[5][0]
    const front=shopFront(name,ring,0)
    assert.ok(front.width>8 && front.width<9)
    const point=(u,d)=>[front.x+front.ax*u*front.width+front.az*d,front.z+front.az*u*front.width-front.ax*d]
    const u=(plan.doorLeft+plan.doorRight)*.5
    for(const d of [-.15,.08,usableDepth]){
      const position=point(u,d)
      assert.ok(shopAllowsPassage(front,...position,shopFloor(front,...position),.22,1.8))
    }
    assert.ok(!shopAllowsPassage(front,...point(plan.right-.05,.03),plan.floor,.22,1.8))
    assert.ok(!shopAllowsPassage(front,...point((fixture.left+fixture.right)/2,(fixture.near+fixture.far)/2),plan.floor,.22,1.8))
  }
})


test('The east Exit 8 sidewalk fixtures leave the pedestrian path in front of both shops clear',()=>{
  const {origin,axis,v,beds,mail,cabinets}=naksEightEastCurb
  const at=(u,across)=>[origin[0]+axis[0]*u-axis[1]*across,origin[1]+axis[1]*u+axis[0]*across]
  for(const box of [mail,...cabinets]){
    assert.ok(naksStationObstacle(...at(box.u,v)))
    assert.ok(!naksStationObstacle(...at(box.u,v-1.15)))
  }
  for(const [a,b] of beds)assert.ok(naksStationObstacle(...at((a+b)/2,v)))
})

test('Eden Subway opens onto the sidewalk while the counter and other shopfronts remain solid', () => {
  const world = JSON.parse(readFileSync(new URL('../public/world/nakseongdae.json',import.meta.url)))
  const ring = world.buildings.find(entry => entry[4] === edenOfficetel)[5][0]
  const front = shopFront(edenOfficetel,ring,46)
  assert.ok(front)
  assert.deepEqual([front.x,front.z],[-221.7,-86])
  const point = (u,depth) => [
    front.x+front.ax*front.width*u+front.az*depth,
    front.z+front.az*front.width*u-front.ax*depth,
  ]
  const door=(edenSubway.doorLeft+edenSubway.doorRight)*.5
  const y=front.base+edenSubway.floor
  assert.ok(shopFloor(front,...point(door,-.51))<y)
  for(const d of [-.18,.20,2.1,3.6]) {
    const [x,z]=point(door,d)
    assert.equal(shopFloor(front,x,z),y)
    assert.ok(shopAllowsPassage(front,x,z,y,.23,1.74))
  }
  for(const [u,d] of [[.311,.05],[.249,1.94],[door,5.99],[.802,.27]]) {
    assert.equal(shopAllowsPassage(front,...point(u,d),y,.23,1.74),false)
  }
})


test('The Socrates Building entrance provides four supported outdoor steps',()=>{
  const world=JSON.parse(readFileSync(new URL('../public/world/nakseongdae.json',import.meta.url)))
  const ring=world.buildings.find(b=>b[4]===socratesBuilding)[5][0]
  const front=shopFront(socratesBuilding,ring,0)
  const u=(socratesPorch.doorLeft+socratesPorch.doorRight)*.5
  const point=d=>[front.x+front.ax*u*front.width+front.az*d,front.z+front.az*u*front.width-front.ax*d]
  const {floor,landing}=socratesPorch
  for(let i=1;i<=landing.steps;i++){
    assert.equal(shopFloor(front,...point(-landing.depth-(i-.5)*landing.tread)),floor-i*landing.riser)
  }
  assert.equal(shopFloor(front,...point(-.16)),floor)
  assert.ok(!shopAllowsPassage(front,...point(.20),floor,.22,1.8))
})


test('Geumgang dining room admits walkers through its door and keeps the glazing and tables solid', () => {
  const world = JSON.parse(readFileSync(new URL('../public/world/nakseongdae.json',import.meta.url)))
  const ring = world.buildings.find(entry => entry[4] === geumgangBuilding)[5][0]
  const front = shopFront(geumgangBuilding,ring,46)
  assert.ok(front)
  assert.deepEqual([front.x,front.z],[-76.5,-61])
  const point = (u,depth) => [
    front.x+front.ax*front.width*u+front.az*depth,
    front.z+front.az*front.width*u-front.ax*depth,
  ]
  const door=(geumgangJeonju.doorLeft+geumgangJeonju.doorRight)*.5
  const y=front.base+geumgangJeonju.floor
  assert.ok(shopFloor(front,...point(door,-1.01))<y)
  for(const depth of [-.13,.35,2.3,5.8]) {
    assert.ok(shopAllowsPassage(front,...point(door,depth),y,.22,1.62))
  }
  assert.equal(shopAllowsPassage(front,...point(.69,.08),y,.22,1.62),false)
  assert.equal(shopAllowsPassage(front,...point(.64,2.92),y,.22,1.62),false)
  assert.equal(shopAllowsPassage(front,...point(.50,6.42),y,.22,1.62),false)
})


test('The Solbat-ro piloti bays admit pedestrians and cars, with solid columns and back walls', () => {
  const world = JSON.parse(readFileSync(new URL('../public/world/nakseongdae.json',import.meta.url)))
  const ring = world.buildings.find(entry => entry[4] === solbatSixBuilding)[5][0]
  const front = shopFront(solbatSixBuilding,ring,49)
  assert.ok(front)
  const point = (u,depth) => [
    front.x+front.ax*front.width*u+front.az*depth,
    front.z+front.az*front.width*u-front.ax*depth,
  ]
  for(const bay of solbatSixParking) {
    const center=(bay.left+bay.right)*.5,y=front.base+bay.floor
    assert.equal(shopFloor(front,...point(center,2.2)),y)
    assert.ok(shopAllowsPassage(front,...point(center,-.14),y,.24,1.80))
    assert.ok(shopAllowsPassage(front,...point(center,2.2),y,1.03,1.71))
    assert.ok(!shopAllowsPassage(front,...point(bay.left+.004,2.2),y,.22,1.80))
    assert.ok(!shopAllowsPassage(front,...point(center,bay.depth-.1),y,.22,1.80))
  }
  assert.ok(naksStationObstacle(solbatPole.x,solbatPole.z))
  assert.ok(!naksStationObstacle(solbatPole.x+solbatPole.radius+.12,solbatPole.z))
})


test('Exit 4 wash tunnel keeps the approach and lane clear of its frames and charge post', () => {
  const [x,z]=naksFuelCenter
  const [east,south]=stationBearing
  const at=(u,v)=>[x+u*east-v*south,z+u*south+v*east]
  const {left,right,front,back,sideWidth,charger,canopyPost}=naksWash
  const lane=(left+right)*.5
  assert.equal(blocksAtStation(...at(lane,front-1)),false)
  assert.equal(blocksAtStation(...at(lane,front+.3)),false)
  assert.equal(blocksAtStation(...at(lane,front+4)),false)
  assert.ok(blocksAtStation(...at(left+sideWidth*.5,front+.3)))
  assert.ok(blocksAtStation(...at(right-sideWidth*.5,front+.3)))
  assert.ok(blocksAtStation(...at(lane,back-.15)))
  assert.ok(blocksAtStation(...at(charger.u,charger.v)))
  assert.ok(blocksAtStation(...at(canopyPost.u,canopyPost.v)))
})


test('Donglim Lens Me opens from the arterial while its windows and displays stay solid', () => {
  const world=JSON.parse(readFileSync(new URL('../public/world/nakseongdae.json',import.meta.url)))
  const building=world.buildings.find(entry=>entry[4]===donglimBuilding)
  const front=shopFront(donglimBuilding,building[5][0],46)
  assert.ok(front)
  assert.deepEqual([front.x,front.z],[-42,11.3])
  const point=(u,d)=>[
    front.x+u*front.width*front.ax+d*front.az,
    front.z+u*front.width*front.az-d*front.ax,
  ]
  const floor=front.base+lensmeShop.floor
  assert.ok(shopFloor(front,...point(.451,-.36))<floor)
  assert.ok(shopAllowsPassage(front,...point(.451,-.16),floor,.20,1.60))
  assert.ok(shopAllowsPassage(front,...point(.451,1.39),floor,.20,1.60))
  assert.ok(shopAllowsPassage(front,...point(.400,3.49),floor,.20,1.60))
  assert.equal(shopAllowsPassage(front,...point(.543,.05),floor,.20,1.60),false)
  assert.equal(shopAllowsPassage(front,...point(.465,3.02),floor,.20,1.60),false)
  assert.equal(shopAllowsPassage(front,...point(.567,4.25),floor,.20,1.60),false)
})


test("Basement Men's Hair has an open doorway and solid displays, seats and windows", () => {
  const world = JSON.parse(readFileSync(new URL('../public/world/nakseongdae.json',import.meta.url)))
  const ring = world.buildings.find(entry => entry[4] === paichichiBuilding)[5][0]
  const front = shopFront(paichichiBuilding,ring,54)
  assert.ok(front)
  const point = (u,depth) => [
    front.x+front.ax*front.width*u+front.az*depth,
    front.z+front.az*front.width*u-front.ax*depth,
  ]
  const door=(basementMens.doorLeft+basementMens.doorRight)*.5
  const y=front.base+basementMens.floor
  assert.ok(shopAllowsPassage(front,...point(door,-.15),y,.22,1.8))
  assert.equal(shopFloor(front,...point(.619,3.70)),y)
  assert.ok(shopAllowsPassage(front,...point(.619,3.70),y,.22,1.8))
  for(const [u,depth] of [[.69,.022],[.41,2.56],[.80,3.70],[.48,5.60]]) {
    assert.equal(shopAllowsPassage(front,...point(u,depth),y,.22,1.8),false)
  }
})


test('Solbat-ro corner shops follow separate thresholds and the Hansol piloti is unobstructed', () => {
  const world = JSON.parse(readFileSync(new URL('../public/world/nakseongdae.json',import.meta.url)))
  const ring = name => world.buildings.find(entry => entry[4] === name)[5][0]
  const evergreen = ring(evergreenBuilding)
  const market = shopFront(evergreenBuilding,evergreen,52.40)
  const audrey = shopFront(evergreenBuilding,evergreen,52.40,evergreenAudreyPlan)
  const parking = shopFront(hansolBuilding,ring(hansolBuilding),55.31-hansolGroundDrop)
  assert.ok(market && audrey && parking)
  const point = (front,u,depth) => [
    front.x + front.ax*front.width*u + front.az*depth,
    front.z + front.az*front.width*u - front.ax*depth,
  ]
  const counter = (plan,front) => {
    const door=(plan.doorLeft+plan.doorRight)*.5
    const y=front.base+plan.floor
    assert.ok(shopAllowsPassage(front,...point(front,door,-.15),y,.22,1.8))
    assert.equal(shopFloor(front,...point(front,door,1.3)),y)
    assert.ok(!shopAllowsPassage(front,...point(front,plan.right-.05,.12),y,.22,1.8))
  }
  counter(evergreenMarket,market)
  counter(evergreenAudrey,audrey)
  const approach = shopFloor(market,...point(market,.671,-1.47))
  assert.ok(Math.abs(approach-53.59)<.28)
  assert.ok(shopAllowsPassage(parking,...point(parking,.50,-.14),54.78,.22,1.8))
  assert.ok(shopAllowsPassage(parking,...point(parking,.50,5.2),parking.base+hansolParking.floor,1.01,1.63))
  assert.ok(!shopAllowsPassage(parking,...point(parking,.57,9.1),parking.base+hansolParking.floor,.22,1.8))
})


test('Donglim restaurant uses the shared corridor and stairs with a separate dining room doorway', () => {
  const data=JSON.parse(readFileSync(new URL('../public/world/nakseongdae.json',import.meta.url)))
  const front=shopFront(donglimBuilding,data.buildings.find(entry=>entry[4]===donglimBuilding)[5][0],46)
  assert.ok(front)
  const point=(u,d)=>[
    front.x+u*front.width*front.ax+d*front.az,
    front.z+u*front.width*front.az-d*front.ax,
  ]
  const {hall,stair,door}=donglimAgu
  const aisle=(door.left+door.right)*.5
  assert.equal(shopFloor(front,...point(aisle,.45)),front.base+hall.floor)
  assert.ok(shopFloor(front,...point(aisle,stair.near+.05))>front.base+hall.floor)
  assert.equal(shopFloor(front,...point(aisle,9)),front.base+donglimAguFloor)
  assert.ok(shopAllowsPassage(front,...point(aisle,-.15),front.base+hall.floor,.20,1.60))
  assert.ok(shopAllowsPassage(front,...point(aisle,door.at),front.base+donglimAguFloor,.20,1.60))
  assert.ok(shopAllowsPassage(front,...point(aisle,9.8),front.base+donglimAguFloor,.20,1.60))
  assert.equal(shopAllowsPassage(front,...point(.790,door.at),front.base+donglimAguFloor,.20,1.60),false)
  assert.equal(shopAllowsPassage(front,...point(.487,9.85),front.base+donglimAguFloor,.20,1.60),false)
})


test('Dol Sushi and the Haengun piloti retain independent openings on the west facade', () => {
  const world = JSON.parse(readFileSync(new URL('../public/world/nakseongdae.json',import.meta.url)))
  const ring = world.buildings.find(entry=>entry[4]===haengunBuilding)[5][0]
  const front = shopFront(haengunBuilding,ring,50.67)
  assert.ok(front)
  const point = (u,depth) => [
    front.x + front.ax*front.width*u + front.az*depth,
    front.z + front.az*front.width*u - front.ax*depth,
  ]
  const door=(dolSushi.doorLeft+dolSushi.doorRight)*.5, y=front.base+dolSushi.floor
  assert.ok(shopFloor(front,...point(door,-.99))<y)
  assert.ok(shopAllowsPassage(front,...point(door,-.14),y,.22,1.80))
  assert.ok(shopAllowsPassage(front,...point(.669,5.77),y,.22,1.80))
  assert.ok(shopAllowsPassage(front,...point(.550,4.51),y,.22,1.80))
  assert.ok(!shopAllowsPassage(front,...point(.751,.097),y,.22,1.80))
  assert.ok(!shopAllowsPassage(front,...point(door,3.40),y,.22,1.80))
  assert.ok(!shopAllowsPassage(front,...point(.666,6.48),y,.22,1.80))
  const garageY=front.base+haengunParking.floor
  assert.ok(shopAllowsPassage(front,...point(.185,2.47),garageY,1.03,1.63))
  assert.ok(!shopAllowsPassage(front,...point(.185,haengunParking.depth-.09),garageY,.22,1.80))
})

test('Namhyeon storefront openings preserve stairs, solid glass and narrow aisles', () => {
  const world = JSON.parse(readFileSync(new URL('../public/world/nakseongdae.json',import.meta.url)))
  for(const [name,plan,obstacle] of [[donghaeBuilding,donghaeDosirak,donghaeDosirak.counter],[kikoBuilding,kikoSalon,kikoSalon.reception]]){
    const building=world.buildings.find(entry=>entry[4]===name)
    const front=shopFront(name,building[5][0],27)
    assert.ok(front)
    const point=(u,d)=>[front.x+front.ax*front.width*u+front.az*d,front.z+front.az*front.width*u-front.ax*d]
    const door=(plan.doorLeft+plan.doorRight)*.5,y=front.base+plan.floor
    assert.ok(shopFloor(front,...point(door,-.43))<=y)
    assert.ok(shopAllowsPassage(front,...point(door,-.063),y,.20,1.8))
    assert.ok(shopAllowsPassage(front,...point(door,1.86),y,.20,1.8))
    assert.ok(!shopAllowsPassage(front,...point(plan.right-.02,.074),y,.20,1.8))
    assert.ok(!shopAllowsPassage(front,...point((obstacle.left+obstacle.right)*.5,(obstacle.near+obstacle.far)*.5),y,.20,1.8))
  }
})

test('Namhyeon shelter blocks its bench and walls and leaves the bus lane open', () => {
  const base=23.27
  const hits=(u,d)=>namhyeonStopBlocks(...namhyeonStopPoint(u,d),23,.22,1.8,base)
  assert.equal(hits(2,.07),true)
  assert.equal(hits(2,.48),true)
  assert.equal(hits(2,1.21),false)
  assert.equal(hits(.04,1.05),true)
  assert.equal(namhyeonStopBlocks(...namhyeonBoardingLane,23,.98,1.63,base),false)
})

test('Inheon shelter blocks the panels and bench and leaves its curb lane and entrance open', () => {
  const base=61
  const blocks=(u,d)=>inheonStopBlocks(...inheonStopPoint(u,d),base,.22,1.64,base)
  assert.ok(blocks(2.4,inheonStopDepth-.08))
  assert.ok(blocks(.07,.63))
  assert.ok(blocks(2.4,1.17))
  assert.ok(!blocks(2.4,.28))
  assert.ok(!inheonStopBlocks(...inheonBoardingLane,base,.98,1.64,base))
})

test('Artists Village stop leaves room to board while its glass, ends and bench block movement', () => {
  const hits=(u,depth,r=.21)=>artistsShelterBlocks(...artistsShelterPoint(u,depth),40,r,1.8,40.19)
  assert.equal(hits(2,0),true)
  assert.equal(hits(.03,.79),true)
  assert.equal(hits(2,.59),true)
  assert.equal(hits(2,.94),false)
  assert.equal(hits(2,1.67),false)
  assert.equal(artistsShelterBlocks(...artistsBoardingLane,40,.92,1.63,40.19),false)
})

test('Bonito opens through the corner door and blocks its display glazing and counter', () => {
  const world = JSON.parse(readFileSync(new URL('../public/world/nakseongdae.json',import.meta.url)))
  const building=world.buildings.find(entry=>entry[4]===saeinBuilding)
  const front=shopFront(saeinBuilding,building[5][0],34)
  assert.ok(front)
  const point=(u,depth)=>[
    front.x+front.ax*front.width*u+front.az*depth,
    front.z+front.az*front.width*u-front.ax*depth,
  ]
  const y=front.base+bonito.floor,door=(bonito.doorLeft+bonito.doorRight)*.5
  assert.ok(shopFloor(front,...point(door,-.67))<y)
  assert.ok(shopAllowsPassage(front,...point(door,-.04),y,.21,1.8))
  assert.ok(shopAllowsPassage(front,...point(door,3.14),y,.21,1.8))
  assert.ok(!shopAllowsPassage(front,...point(.229,.038),y,.21,1.8))
  assert.ok(!shopAllowsPassage(front,...point(.36,10.29),y,.21,1.8))
})

test('Sadang school bridge supports both stair approaches and keeps the arterial clear underneath', () => {
  const terrain=()=>37
  const deck=schoolBridgeLevel(terrain)
  const surface=(u,v,y)=>schoolBridgeSurface(...schoolBridgePoint(u,v),y,deck,terrain)
  const blocks=(u,v,y,r=.22)=>schoolBridgeBlocks(...schoolBridgePoint(u,v),y,r,1.8,deck,terrain)
  assert.equal(surface(0,16,37),undefined)
  assert.equal(surface(0,16,deck),deck)
  assert.equal(blocks(0,23,37,.93),false)
  assert.equal(blocks(0,16,deck-1.5),true)
  assert.equal(blocks(1.90,16,deck),true)
  for(const v of [-.88,33.88]){
    for(const side of [-1,1]){
      let height=37
      for(let u=13.49;u>=1.49;u-=.12){
        const step=surface(u*side,v,height)
        assert.ok(step>=height && step-height<.25)
        assert.equal(blocks(u*side,v,step),false)
        height=step
      }
      assert.equal(height,deck)
    }
  }
  const [x,z]=schoolBridgeMedianRail[1]
  assert.equal(schoolBridgeBlocks(x,z,37,.22,1.8,deck,terrain),true)
  assert.equal(schoolBridgeBlocks(x,z-1.1,37,.22,1.8,deck,terrain),false)
})

test('Solbat-ro optician has a passable door, solid display windows and a clear central aisle', () => {
  const world = JSON.parse(readFileSync(new URL('../public/world/nakseongdae.json',import.meta.url)))
  const building=world.buildings.find(entry=>entry[4]===solbatWestBuilding)
  const front=shopFront(solbatWestBuilding,building[5][0],46)
  assert.ok(front)
  const point=(u,depth)=>[
    front.x+front.ax*front.width*u+front.az*depth,
    front.z+front.az*front.width*u-front.ax*depth,
  ]
  const y=front.base+daboa.floor
  const door=(daboa.doorLeft+daboa.doorRight)*.5
  assert.ok(shopFloor(front,...point(door,-.38))<y)
  assert.ok(shopAllowsPassage(front,...point(door,-.06),y,.21,1.8))
  assert.ok(shopAllowsPassage(front,...point(door,4.42),y,.21,1.8))
  assert.ok(!shopAllowsPassage(front,...point(.375,.065),y,.21,1.8))
  assert.ok(!shopAllowsPassage(front,...point(.572,3.55),y,.21,1.8))
})

test('Donglim Gukbap opens through its own threshold while the glass and tables stay solid', () => {
  const world=JSON.parse(readFileSync(new URL('../public/world/nakseongdae.json',import.meta.url),'utf8'))
  const building=world.buildings.find(entry=>entry[4]===donglimBuilding)
  const front=shopFront(donglimBuilding,building[5][0],0)
  assert.ok(front)
  const {doorLeft,doorRight,left,floor,tables}=donglimGukbap
  const mid=(doorLeft+doorRight)*.5
  const point=(u,d)=>[front.x+front.ax*u*front.width+front.az*d,front.z+front.az*u*front.width-front.ax*d]
  assert.equal(shopFloor(front,...point(mid,-.62)),floor)
  for(const depth of [0,.56,1.48,5.2,9.12]) {
    assert.equal(shopAllowsPassage(front,...point(mid,depth),floor,.22,1.74),true)
  }
  assert.equal(shopAllowsPassage(front,...point((left+doorLeft)*.5,0),floor,.22,1.74),false)
  const table=tables[0]
  assert.equal(shopAllowsPassage(front,...point((table.left+table.right)*.5,2),floor,.22,1.74),false)
})

test('Exit 4 hedge, hydrant and parked bicycles leave the forecourt walking line clear', () => {
  const blocked=(u,v)=>blocksAtStation(...donglimStreetPoint(u,v))
  const {rack,parking,hydrant}=donglimStreet
  assert.equal(blocked(hydrant.u,hydrant.v),true)
  assert.equal(blocked(7.3,-14.6),true)
  assert.equal(blocked(7.3,-14.19),false)
  assert.equal(blocked(rack.left+.35,rack.front+.03),true)
  for(const {u,v} of parking) assert.equal(blocked(u,v),true)
  for(let u=-8;u<15;u+=.25) assert.equal(blocked(u,-9.85),false)
})

test('Kyungdong rear door descends into the dining room while the display panes stop walking', () => {
  const world=JSON.parse(readFileSync(new URL('../public/world/nakseongdae.json',import.meta.url),'utf8'))
  const building=world.buildings.find(entry=>entry[4]===twosomeBuilding)
  const front=shopFront(twosomeBuilding,building[5][0],0)
  assert.ok(front)
  const {x,z,ax,az,doorLeft,doorRight,threshold,stair,tables}=kyungdongRear
  const point=(u,d)=>[x+ax*u+az*d,z+az*u-ax*d]
  const middle=(doorLeft+doorRight)*.5
  assert.equal(shopFloor(front,...point(middle,-.23)),threshold)
  assert.equal(shopFloor(front,...point(middle,stair.start+.09)),threshold-stair.rise)
  assert.equal(shopFloor(front,...point(middle,4)),kyungdongDiningFloor)
  assert.equal(shopAllowsPassage(front,...point(middle,.10),threshold,.22,1.74),true)
  assert.equal(shopAllowsPassage(front,...point(25.9,.10),threshold,.22,1.74),false)
  const {left,right,near,far}=tables[0]
  assert.equal(shopAllowsPassage(front,...point((left+right)*.5,(near+far)*.5),kyungdongDiningFloor,.22,1.74),false)
})

test('the Bongcheon-ro junction replaces inferred crossings with the three visible in aerial imagery', () => {
  const data=JSON.parse(readFileSync(new URL('../public/world/nakseongdae.json',import.meta.url),'utf8'))
  const near=(x,z)=>Math.hypot(x-bongcheon244Center[0],z-bongcheon244Center[1])<18
  const localCrossings=markings=>markings.crossings.filter(([, , [ring]])=>near(ring[0],ring[1]))
  const mapped=bongcheon244Markings(data.markings,data.points)
  assert.equal(localCrossings(data.markings).length,1)
  assert.equal(localCrossings(mapped).length,3)
  assert.equal(localCrossings(mapped).filter(crossing=>crossing[3]===.51).length,2)
  for(const [i,[kind,x,z]] of data.points.entries()) {
    if(kind===5 && near(x,z)) assert(mapped.replacedPoints.includes(i))
  }
  assert.deepEqual(bongcheon244Markings(mapped,data.points),mapped)
  const trees=bongcheon244TreePoints(data.points)
  const shifted=trees.filter((point,i)=>point!==data.points[i])
  assert.equal(shifted.length,3)
  assert.deepEqual(bongcheon244TreePoints(trees),trees)
  for(const {position} of bongcheon244Poles) assert(bongcheon244Obstacle(...position))
  assert(!bongcheon244Obstacle(...bongcheon244Center))
})

test('Bongcheon-ro 597 has two independent doors and keeps the shared partition solid', () => {
  const data=JSON.parse(readFileSync(new URL('../public/world/nakseongdae.json',import.meta.url),'utf8'))
  const ring=data.buildings.find(entry=>entry[5][0].slice(2,6).join(',')==='21.8,78.1,33.2,83.8')[5][0]
  const front=shopFront(bongcheon597,ring,47)
  assert(front)
  const at=(u,d)=>[front.x+front.ax*u*front.width+front.az*d,front.z+front.az*u*front.width-front.ax*d]
  for(const [u,room] of [[.424,saligo],[.670,hangukTongdak]]) {
    const y=front.base+room.floor
    assert.equal(shopFloor(front,...at(u,4)),y)
    assert(shopFloor(front,...at(u,-.4))<y)
    for (const d of [-.13,.08,2,5.88]) assert(shopAllowsPassage(front,...at(u,d),y,.22,1.58))
  }
  for(const [u,d] of [[.492,3.2],[.245,.04],[.894,.04],[.295,3.4],[.588,4.6],[.895,3.4]]) {
    assert(!shopAllowsPassage(front,...at(u,d),front.base+.38,.22,1.58))
  }
})

test('Tugari opens from Bongcheon-ro while its shutter, windows and self-service counter block passage', () => {
  const data=JSON.parse(readFileSync(new URL('../public/world/nakseongdae.json',import.meta.url),'utf8'))
  const ring=data.buildings.find(entry=>entry[5][0].slice(0,4).join(',')==='13,74.8,19.8,78.2')[5][0]
  const front=shopFront(tugariBuilding,ring,47)
  assert(front)
  const at=(u,d)=>[front.x+front.ax*u*front.width+front.az*d,front.z+front.az*u*front.width-front.ax*d]
  const aisle=(tugari.doorLeft+tugari.doorRight)*.5,y=front.base+tugari.floor
  assert.equal(shopFloor(front,...at(aisle,3.11)),y)
  assert(shopFloor(front,...at(aisle,-.43))<y)
  for(const d of [-.17,.18,3.16,5.81,7.23]) assert(shopAllowsPassage(front,...at(aisle,d),y,.22,1.58))
  for(const [u,d] of [[.405,.18],[.575,.18],[.924,.18],[.589,3.19],[.901,7.16]]) {
    assert(!shopAllowsPassage(front,...at(u,d),y,.22,1.58))
  }
})

test('Coffee Burnett opens through the terrace gate while its rail, windows and counters block walking', () => {
  const world=JSON.parse(readFileSync(new URL('../public/world/nakseongdae.json',import.meta.url),'utf8'))
  const ring=world.buildings.find(entry=>entry[5][0].slice(-6).join(',')==='2.1,66.5,9.3,70.2,14.5,59.8')[5][0]
  const front=shopFront(daehoBuilding,ring,45)
  assert(front)
  const at=(u,d)=>[front.x+front.ax*u*front.width+front.az*d,front.z+front.az*u*front.width-front.ax*d]
  const aisle=(coffeeBurnett.doorLeft+coffeeBurnett.doorRight)*.5,y=front.base+coffeeBurnett.floor
  assert.equal(shopFloor(front,...at(aisle,-1.22)),y)
  assert.equal(shopFloor(front,...at(aisle,3.85)),y)
  assert(shopFloor(front,...at(aisle,-2.42))<y)
  assert(!burnettTerraceBlocks(front,...at(aisle,-2.10),y,.22))
  assert(burnettTerraceBlocks(front,...at(.72,-2.10),y,.22))
  assert(burnettTerraceBlocks(front,...at(.85,-1.16),y,.22))
  for(const d of [-.17,.18,2.95,5.3]) assert(shopAllowsPassage(front,...at(aisle,d),y,.22,1.58))
  assert(!shopAllowsPassage(front,...at(.812,.13),y,.22,1.58))
  assert(!shopAllowsPassage(front,...at(.329,3.91),y,.22,1.58))
})

test('the Milhyanggi entrance aligns with the real footprint and leads past solid windows and tables', () => {
  const world=JSON.parse(readFileSync(new URL('../public/world/nakseongdae.json',import.meta.url),'utf8'))
  const ring=world.buildings.find(entry=>entry[5][0].slice(-4).join(',')==='-16.4,56.3,-0.7,64.2')[5][0]
  const front=shopFront(hyeongjeBuilding,ring,46)
  assert(front)
  const at=(u,d)=>[front.x+front.ax*u*front.width+front.az*d,front.z+front.az*u*front.width-front.ax*d]
  const aisle=(milhyanggi.doorLeft+milhyanggi.doorRight)*.5
  const y=front.base+milhyanggi.floor
  assert.equal(shopFloor(front,...at(aisle,3.8)),y)
  for(const d of [-.15,0,1.3,4.5,5.7]) assert(shopAllowsPassage(front,...at(aisle,d),y,.27,1.58))
  assert(!shopAllowsPassage(front,...at(.59,.075),y,.27,1.58))
  assert(!shopAllowsPassage(front,...at(.54,2),y,.27,1.58))
  assert(!shopAllowsPassage(front,...at(aisle,6.92),y,.27,1.58))
})

test('F45 is reached down two flights and the basement floor does not replace the surface above', () => {
  const world=JSON.parse(readFileSync(new URL('../public/world/nakseongdae.json',import.meta.url),'utf8'))
  const building=world.buildings.find(entry=>entry[4]===twosomeBuilding)
  const front=shopFront(twosomeBuilding,building[5][0],0)
  assert.ok(front)
  const {x,z,ax,az}=kyungdongRear
  const {doorLeft,doorRight,threshold,stair,room,rig}=kyungdongF45
  const center=(doorLeft+doorRight)*.5
  const point=(u,d)=>[x+ax*u+az*d,z+az*u-ax*d]
  assert.equal(shopFloor(front,...point(center,-.15),threshold),threshold)
  let previous=threshold
  for (const flight of [stair.start,f45SecondFlight]) {
    for(let i=0;i<stair.steps;i++) {
      const current=shopFloor(front,...point(center,flight+(i+.5)*stair.tread),previous)
      assert.ok(Math.abs(current-previous+stair.rise)<1e-8)
      previous=current
    }
  }
  assert.ok(Math.abs(previous-f45Floor)<1e-8)
  assert.equal(shopFloor(front,...point(center,room.near+.7),f45Floor),f45Floor)
  assert.notEqual(shopFloor(front,...point(center,room.near+.7),0),f45Floor)
  assert.notEqual(shopFloor(front,...point((rig.left+rig.right)*.5,rig.near+.4),f45Floor),f45Floor)
})


test('Sadang public parking has an open driveway and a solid fence east of it', () => {
  const world=JSON.parse(readFileSync(new URL('../public/world/nakseongdae.json',import.meta.url),'utf8'))
  const drive=world.roads.find(road=>road[6][0]===1359.55 && road[6][1]===13.1)
  assert.ok(drive)
  assert.equal(drive[1],4.8)
  assert.equal(drive[6].at(-1),36.4)
  const flatGround=()=>20
  for(const z of [31,26,24,23,20]) {
    assert.equal(sadangParkingBlocks(1359.6,z,20,.24,1.74,flatGround),false)
    assert.equal(sadangParkingBlocks(1359.6,z,20,.93,1.46,flatGround),false)
  }
  for(const radius of [.24,.93]) {
    assert.equal(sadangParkingBlocks(1374,fenceZ(1374),20,radius,1.74,flatGround),true)
    assert.equal(sadangParkingBlocks(1374,fenceZ(1374),22,radius,1.74,flatGround),false)
  }
})


test('the Sadang tyre workshop opens both bays and keeps its center post solid', () => {
  const world=JSON.parse(readFileSync(new URL('../public/world/nakseongdae.json',import.meta.url),'utf8'))
  const building=world.buildings.find(row=>row[4]===sadangGarageBuilding)
  const front=shopFront(sadangGarageBuilding,building[5][0],30)
  assert.ok(front)
  const point=(u,d)=>[front.x+front.ax*u*front.width+front.az*d,front.z+front.az*u*front.width-front.ax*d]
  const floor=30.18
  for(const u of [.166,.375]) {
    assert.equal(shopFloor(front,...point(u,2.10)),floor)
    assert(shopAllowsPassage(front,...point(u,1.50),floor,.22,1.74))
  }
  assert(!shopAllowsPassage(front,...point(.269,.19),floor,.22,1.74))
  assert(!shopAllowsPassage(front,...point(.095,4.10),floor,.22,1.74))
  assert(!shopAllowsPassage(front,...point(.402,5.66),floor,.22,1.74))
})

test('the south crossing at Bongcheon-ro 582 has nine yellow stripes without changing its signal geometry', () => {
  const data=JSON.parse(readFileSync(new URL('../public/world/nakseongdae.json',import.meta.url),'utf-8'))
  const markings=nakseongdaeGilCrossingMarkings(data.markings)
  const styled=markings.crossings.filter(crossing=>crossing[4])
  assert.equal(styled.length,1)
  assert.deepEqual(styled[0][4],{paint:'yellow',stripes:9})
  const source=data.markings.crossings.find(crossing=>crossing[2][0].includes(-132.08))
  assert.deepEqual(styled[0].slice(0,3),source.slice(0,3))
  assert.deepEqual(markings.replacedPoints,data.markings.replacedPoints)
  assert.deepEqual(nakseongdaeGilCrossingMarkings(markings),markings)
})


test('참살이길 오리날닭 입구는 열리고 창과 내부 벽은 통과할 수 없다', async () => {
  const server = await createServer({server:{middlewareMode:true,hmr:false,watch:null},appType:'custom'})
  const {anamShopFront,orinaldakAddress} = await server.ssrLoadModule('/src/anam-shop-layout.ts').finally(()=>server.close())
  const data = JSON.parse(readFileSync(new URL('../public/world/korea-university.json',import.meta.url),'utf8'))
  const building = data.buildings.find(row=>row[4]===orinaldakAddress)
  const front = anamShopFront(building[4],building[5][0],24)
  assert.ok(front)
  const {x,z,width,ax,az,base,plan} = front
  const point = (u,d) => [x+ax*u*width+az*d,z+az*u*width-ax*d]
  const y = base+plan.floor
  assert.ok(shopAllowsPassage(front,...point(.515,.13),y,.19,1.8))
  assert.ok(!shopAllowsPassage(front,...point(.38,.13),y,.19,1.8))
  assert.ok(!shopAllowsPassage(front,...point(.25,2),y,.19,1.8))
  assert.ok(!shopAllowsPassage(front,...point(.515,5),y,.19,1.8))
  assert.equal(shopFloor(front,...point(.515,2),y),y)
})

test('개운사길 우지커피의 모서리 출입구, 경사로, 실내 충돌이 연결된다', async (context) => {
  const server = await createServer({configFile:false,server:{middlewareMode:true,ws:false,watch:null},appType:'custom'})
  context.after(()=>server.close())
  const {Geography} = await server.ssrLoadModule('/src/geo.ts')
  const {anamShopFront,oozyAddress} = await server.ssrLoadModule('/src/anam-shop-layout.ts')
  const data = JSON.parse(readFileSync(new URL('../public/world/korea-university.json',import.meta.url),'utf8'))
  const geo = new Geography(data)
  const building = data.buildings.find(row=>row[4]===oozyAddress)
  assert.ok(building)
  const ring = building[5][0]
  const xs = ring.filter((_,i)=>i%2===0), zs = ring.filter((_,i)=>i%2===1)
  const base = geo.rawHeight((Math.min(...xs)+Math.max(...xs))*.5,(Math.min(...zs)+Math.max(...zs))*.5)-.24
  const front = anamShopFront(oozyAddress,ring,base)
  assert.ok(front)
  const point = (u,d) => [front.x+front.ax*u*front.width+front.az*d,front.z+front.az*u*front.width-front.ax*d]
  const floor = base+front.plan.floor
  const slope = geo.walkHeight(...point(.737,-1.06),base+.2)
  assert.ok(slope>base+.2 && slope<floor)
  assert.equal(geo.walkHeight(...point(.737,1.5),floor),floor)
  assert.equal(geo.hitsBuilding(...point(.737,.13),floor,.19,1.8),false)
  assert.equal(geo.hitsBuilding(...point(.30,.13),floor,.19,1.8),true)
  assert.equal(geo.hitsBuilding(...point(.35,.92),floor,.19,1.8),true)
  assert.equal(geo.hitsBuilding(...point(.737,3.58),floor,.19,1.8),true)
})

test('안암오거리 버거킹 문과 입구 뒤쪽의 충돌 경계가 연결된다', async (context) => {
  const server = await createServer({configFile:false,server:{middlewareMode:true,ws:false,watch:null},appType:'custom'})
  context.after(()=>server.close())
  const {Geography} = await server.ssrLoadModule('/src/geo.ts')
  const {anamBurgerAddress,anamShopFront} = await server.ssrLoadModule('/src/anam-shop-layout.ts')
  const data = JSON.parse(readFileSync(new URL('../public/world/korea-university.json',import.meta.url),'utf8'))
  const geo = new Geography(data)
  const building = data.buildings.find(row=>row[4]===anamBurgerAddress)
  assert.ok(building)
  const ring = building[5][0]
  const xs = ring.filter((_,i)=>i%2===0), zs = ring.filter((_,i)=>i%2===1)
  const base = geo.rawHeight((Math.min(...xs)+Math.max(...xs))*.5,(Math.min(...zs)+Math.max(...zs))*.5)-.24
  const front = anamShopFront(anamBurgerAddress,ring,base)
  assert.ok(front)
  const point = (u,d) => [front.x+front.ax*u*front.width+front.az*d,front.z+front.az*u*front.width-front.ax*d]
  const floor = base+front.plan.floor
  assert.equal(geo.walkHeight(...point(.51,1.5),floor),floor)
  assert.equal(geo.hitsBuilding(...point(.51,.14),floor,.19,1.8),false)
  assert.equal(geo.hitsBuilding(...point(.70,.14),floor,.19,1.8),true)
  assert.equal(geo.hitsBuilding(...point(.84,1.05),floor,.19,1.8),true)
  assert.equal(geo.hitsBuilding(...point(.51,3.85),floor,.19,1.8),true)
})

test('옆살이길과 개운사길 상점의 열린 문과 유리창 충돌이 연결된다', async (context) => {
  const server = await createServer({configFile:false,server:{middlewareMode:true,ws:false,watch:null},appType:'custom'})
  context.after(()=>server.close())
  const {Geography} = await server.ssrLoadModule('/src/geo.ts')
  const {anamShopBase,anamShopFront,yeopsariSquidAddress,yeopsariChickenAddress,yeopsariRamenAddress,yeopsariKumaAddress,
    yeopsariPhotoismAddress,yeopsariAeilAddress,yeopsariMeokgeoriAddress,
    yeopsariCastellaAddress,yeopsariLaundryAddress,yeopsariTelecomAddress,yeopsariOpticalAddress,yeopsariTeaAddress,
    gaeunsaDaeheungAddress,gaeunsaIseAddress,gaeunsaShabuAddress,gaeunsaCafeJAddress,
    gaeunsaAdanaAddress,gaeunsaThunderAddress,gaeunsaDongwooAddress,gaeunsaWaffleAddress,dearBreadAddress,seoulNoodlesAddress,chunjaAddress,jjokkiCornerAddress} =
    await server.ssrLoadModule('/src/anam-shop-layout.ts')
  const data = JSON.parse(readFileSync(new URL('../public/world/korea-university.json',import.meta.url),'utf8'))
  const geo = new Geography(data)

  for (const address of [yeopsariSquidAddress,yeopsariChickenAddress,yeopsariRamenAddress,yeopsariKumaAddress,
    yeopsariPhotoismAddress,yeopsariAeilAddress,yeopsariMeokgeoriAddress,
    yeopsariCastellaAddress,yeopsariLaundryAddress,yeopsariTelecomAddress,yeopsariOpticalAddress,yeopsariTeaAddress,
    gaeunsaDaeheungAddress,gaeunsaIseAddress,gaeunsaShabuAddress,gaeunsaCafeJAddress,
    gaeunsaAdanaAddress,gaeunsaThunderAddress,gaeunsaDongwooAddress,gaeunsaWaffleAddress,dearBreadAddress,seoulNoodlesAddress,chunjaAddress,jjokkiCornerAddress]) {
    const building = data.buildings.find(row=>row[4]===address)
    assert.ok(building,address)
    const ring = building[5][0]
    const xs = ring.filter((_,i)=>i%2===0), zs = ring.filter((_,i)=>i%2===1)
    const centerBase = geo.rawHeight((Math.min(...xs)+Math.max(...xs))*.5,(Math.min(...zs)+Math.max(...zs))*.5)-.24
    const base = anamShopBase(address,centerBase,(x,z)=>geo.rawHeight(x,z))
    const front = anamShopFront(address,ring,base)
    assert.ok(front,address)
    const point = (u,d) => [front.x+front.ax*u*front.width+front.az*d,front.z+front.az*u*front.width-front.ax*d]
    const floor = base+front.plan.floor
    const entrance = (front.plan.doorLeft+front.plan.doorRight)*.5-.017
    assert.equal(geo.hitsBuilding(...point(entrance,.15),floor,.19,1.8),false,address)
    assert.equal(geo.hitsBuilding(...point(front.plan.left+.035,.14),floor,.19,1.8),true,address)
    assert.equal(geo.hitsBuilding(...point(entrance,1.55),floor,.19,1.8),false,address)
    assert.equal(geo.walkHeight(...point(entrance,1.55),floor),floor,address)
    if(address===chunjaAddress) {
      for(const u of [.46,.69,.812]){
        assert.ok(Math.abs(geo.walkHeight(...point(u,-1.21),floor)-base-.328)<1e-6)
      }
      for(const u of [.585,.795])assert.equal(geo.hitsBuilding(...point(u,-1.4),floor,.19,1.8),true)
      assert.equal(geo.hitsBuilding(...point(.69,-1.4),floor,.19,1.8),false)
      const len=Math.hypot(8.8,5.9)
      const stepPoint=(u,d=.76)=>[-466.8+(8.8*u-5.9*d)/len,598.6+(5.9*u+8.8*d)/len]
      const street=geo.meshHeight(...stepPoint(1.85))
      let previous=street
      for(let step=0;step<=18;step++){
        const tread=stepPoint(2.05+step*.23)
        const y=geo.walkHeight(...tread,previous)
        assert.ok(Math.abs(y-(base+.32+Math.min(step,17)*.18))<1e-6)
        assert.equal(geo.hitsBuilding(...tread,y,.19,1.8),false)
        previous=y
      }
      assert.equal(geo.walkHeight(...stepPoint(5),street),undefined)
      for(const d of [.16,1.39])assert.equal(geo.hitsBuilding(...stepPoint(5,d),base+2.66,.19,1.8),true)
      assert.ok(Math.abs(geo.walkHeight(...stepPoint(.3,1.595),street)-base-.21)<1e-6)
      assert.equal(geo.walkHeight(...stepPoint(.3,1),street),floor)
      assert.equal(geo.hitsBuilding(...point(.12,1.7),floor,.19,1.8),true)
      for(let d=-1.4;d<8.8;d+=.1){
        const p=point(.946,d)
        const y=geo.walkHeight(...p,floor)
        assert.ok(Number.isFinite(y) && Math.abs(y-floor)<.35)
        assert.equal(geo.hitsBuilding(...p,y,.19,1.8),false)
      }
    }
    if(address===gaeunsaShabuAddress || address===gaeunsaDongwooAddress) {
      const stairs=front.plan.landing
      assert.ok(stairs && 'steps' in stairs)
      const bottom=floor-stairs.steps*stairs.riser
      for(let step=0;step<stairs.steps;step++) {
        const tread=point(entrance,-stairs.depth-(stairs.steps-step-.5)*stairs.tread)
        const height=geo.walkHeight(...tread,bottom+step*stairs.riser)
        assert.ok(Math.abs(height-(bottom+step*stairs.riser))<1e-6)
      }
    }
  }
})

test('화정체육관 보행 계단은 지형 높이와 양쪽에서 연결된다', () => {
  const terrain = x=>80-(x-hwajeongStairs.landing[0])/4
  const {upper,lower,tread,rise} = hwajeongStairLevels(terrain)
  assert.ok(rise>0 && rise<.25)
  const support = i => hwajeongWalkHeight(...hwajeongStairPoint(0,i*tread),terrain)
  assert.ok(Math.abs(support(.5)-(upper-rise))<1e-8)
  assert.ok(Math.abs(support(hwajeongStairs.steps-.5)-lower)<1e-8)
  assert.equal(hwajeongWalkHeight(...hwajeongStairPoint(7,tread),terrain),undefined)
})

test('안암학사 정문과 숲길 계단이 기존 보행로에 이어진다', async (context) => {
  const server = await createServer({configFile:false, server:{middlewareMode:true,ws:false,watch:null}, appType:'custom'})
  context.after(()=>server.close())
  const {Geography} = await server.ssrLoadModule('/src/geo.ts')
  const {dormGatePosts,dormStepLevels,dormStepPoint,dormSteps} = await server.ssrLoadModule('/src/anam-dorm-approach-layout.ts')
  const data = JSON.parse(readFileSync(new URL('../public/world/korea-university.json',import.meta.url),'utf8'))
  const geo = new Geography(data)
  const terrain = (x,z)=>geo.meshHeight(x,z)
  assert.deepEqual(dormGatePosts.map(({x,z})=>geo.hitsBuilding(x,z,terrain(x,z),.2,1.8)),[true,true,true,true])
  for (const [x,z] of [[-553.1,-76.9],[-552.7,-80.3],[-552.8,-81.6],[-556,-83.25],[-563.3,-86.6]]) {
    assert.equal(geo.hitsBuilding(x,z,terrain(x,z),.18,1.8),false)
  }
  const levels = dormStepLevels(terrain)
  assert.ok(levels.rise>.05 && levels.rise<.23)
  for (let step=0;step<dormSteps.steps;step++) {
    const point = dormStepPoint(0,levels.tread*(step+.5))
    const height = levels.lower+(step+1)*levels.rise
    assert.equal(geo.walkHeight(...point,height),height)
  }
})

function followCampus(points,ground) {
  const visited = new Set()
  let section='', y=ground(...campusWorld(...points[0])), highestInterior=campusB1
  for(let i=1;i<points.length;i++) {
    const [u0,v0]=points[i-1], [u1,v1]=points[i]
    const count=Math.ceil(Math.hypot(u1-u0,v1-v0)*14)
    for(let step=1;step<=count;step++) {
      const u=u0+(u1-u0)*step/count, v=v0+(v1-v0)*step/count
      const [x,z]=campusWorld(u,v)
      const next=campusWalk(x,z,y,ground,section)
      assert.notEqual(next,false,`blocked at ${u.toFixed(2)}, ${v.toFixed(2)}`)
      section=next?.section ?? ''
      y=next?.y ?? ground(x,z)
      visited.add(section)
      if(section==='LG-POSCO경영관 연결부') highestInterior=Math.max(highestInterior,y)
    }
  }
  return {visited,section,highestInterior}
}

test('the campus B1 paths join both surface stairs and all three building entrances', async (context) => {
  const server=await createServer({
    configFile:false,optimizeDeps:{noDiscovery:true},
    server:{middlewareMode:true,ws:false,watch:null},appType:'custom',
  })
  context.after(()=>server.close())
  const {Geography}=await server.ssrLoadModule('/src/geo.ts')
  const data=JSON.parse(readFileSync(new URL('../public/world/korea-university.json',import.meta.url),'utf8'))
  const geo=new Geography(data)
  const ground=(x,z)=>geo.meshHeight(x,z)
  const [west,east]=campusStairs
  const [,front,,back]=centralConcourse
  const middle=(front+back)/2
  const route=[
    [west.center,west.start-.5],[west.center,61.55],[-54.4,61.55],[-54.4,88.7],
    [-97,88.7],[-97,106],[-97,88.7],[-54.4,88.7],[-54.4,middle],
    [55.0,middle],[55,88.7],[97,88.7],[97,poscoEscalator.v],[184,poscoEscalator.v],
    [97,poscoEscalator.v],[97,88.7],[54.7,88.7],[54.7,61.65],[east.center,61.65],
    [east.center,east.start-.5],
  ]
  const {visited,section,highestInterior}=followCampus(route,ground)
  assert(visited.has('중앙광장 지하 1층'))
  assert(visited.has('SK미래관 지하 1층'))
  assert(visited.has('백주년기념삼성관 지하 1층'))
  assert.equal(highestInterior,campusB1+poscoEscalator.rise)
  assert.equal(section,'')
})

test('the Centennial B1 connector separates the stairs, escalator and book kiosk from the public walkways', () => {
  const east=campusStairs[1]
  const {stairs,escalator,start,end,rise}=poscoEscalator
  const route=[[east.center,east.start-.5],[east.center,61.65],[54.7,61.65],[54.7,88.7],
    [86.25,88.7],[86.25,91.68],[86.25,88.7],[97,88.7],[97,66.9],
    [149,66.9],[152.6,stairs.center],[167,stairs.center],[167,escalator.center],
    [152.6,escalator.center],[149,66.9]]
  const {visited,section,highestInterior}=followCampus(route.concat([[176,66.9]]),()=>25)
  assert(visited.has('백주년기념삼성관 지하 1층'))
  assert.equal(section,'LG-POSCO경영관 연결부')
  assert.equal(highestInterior,campusB1+rise)
  const walk=(u,v)=>campusWalk(...campusWorld(u,v),campusB1,()=>25,'백주년기념삼성관 지하 1층')
  assert.equal(walk(86.25,92.84),false)
  for(const sign of [-1,1]) assert.equal(walk((start+end)/2,escalator.center+sign*escalator.railOffset),false)
})

test('the Centennial B109 auditorium connects the vestibule, tier aisles and curved stage', () => {
  const east=campusStairs[1]
  const ground=()=>25
  const route=[[east.center,east.start-.5],[east.center,61.65],[54.7,61.65],[54.7,88.7],
    [97,88.7],[97,83.35],[104.82,83.35],[104.82,79.57],[120.55,79.57],
    [120.55,83.35],[124.16,83.35],[120.55,83.35],[120.55,79.57],
    [104.82,79.57],[104.82,83.35],[97,83.35]]
  const {visited,section}=followCampus(route,ground)
  assert(visited.has('백주년기념삼성관 국제원격회의실 B109'))
  assert.equal(section,'백주년기념삼성관 지하 1층')
  const walk=(u,v)=>campusWalk(...campusWorld(u,v),campusB1,ground,section)
  assert.equal(walk(102.9,81.0),false)
  assert.equal(walk(103.6,82.27),false)
  assert.equal(walk(108.03,76.75),false)
  assert.ok(walk(119.6,79.57).y<campusB1-1)
  assert.ok(walk(124.16,83.35).y>walk(120.55,83.35).y)
})

test('both curved side flights support bidirectional access between plaza grade and B1', () => {
  const cuts=campusTerrainOpenings()
  for(const flight of plazaCurvedFlights) {
    const v=(flight.front+flight.back)/2+.12
    const outer=plazaCurveU(flight,v,plazaCurveLength)
    const galleryU=flight.stair.side==='west'?-54.4:54.7
    const descent=[
      [outer+flight.direction*.90,v],[galleryU,v],[galleryU,61.45],[galleryU,86.5],
    ]
    const {visited,section}=followCampus([...descent,...descent.slice(0,-1).reverse()],()=>25)
    assert(visited.has('중앙광장 지하 1층'))
    assert.equal(section,'')
    assert.equal(plazaCurveHeight(4.28,25),plazaCurveHeight(6.59,25))
    assert.equal(plazaCurveHeight(plazaCurveLength,25),25)

    const [x,z]=campusWorld(plazaCurveU(flight,v,7.1),v)
    assert(cuts.some(({planes})=>planes.every(([a,b,c])=>a*x+b*z>c)))
    const [outerX,outerZ]=campusWorld(outer+flight.direction*.90,v)
    assert(!cuts.some(({planes})=>planes.every(([a,b,c])=>a*outerX+b*outerZ>c)))
  }
  const {u,v,outer}=eastCourtRing
  assert.equal(campusWalk(...campusWorld(u-outer-.12,v),21.8,()=>25,'중앙광장 지하 출입구'),false)
})

test('the west stair landing reaches the bakery courtyard and its open door', () => {
  const [west]=campusStairs
  const [u,v]=bakePlazaDoor
  const {section}=followCampus([[west.center,west.start-.5],[west.center,v-1.91],
    [u,v-1.91],plazaPoint(bakeDoor.center,64.2,bakePlacement)],()=>25)
  const walkModel=(x,z)=>campusWalk(...campusWorld(...plazaPoint(x,z,bakePlacement)),campusB1,()=>25,'더베이크')
  assert.equal(section,'더베이크')
  assert.equal(walkModel(-44,bakeShop.front),false)
  assert.equal(walkModel(bakeDoor.center,bakeShop.front)?.y,campusB1)
  assert.equal(walkModel(-41.22,61),false)
  assert.equal(walkModel(-49.66,65.2),false)
})

test('the east stair and concourse connect via both doors of the juice shop', () => {
  const east=campusStairs[1]
  const [u,v]=juicePlazaDoor
  const [sideU,sideV]=juiceSideDoor
  const toRoom=(x,z)=>plazaPoint(x,z,juicePlacement)
  const [aisleU]=toRoom(42.16,65.6)
  const {visited,section}=followCampus([
    [east.center,east.start-.5],[east.center,v-2.02],[u,v-2.02],
    toRoom(47.49,61.25),toRoom(44.05,61.25),toRoom(44.05,65.54),toRoom(42.16,65.54),
    [aisleU,sideV],[sideU-1.2,sideV],[sideU-1.2,86.75],
  ],()=>25)
  const walkModel=(x,z)=>campusWalk(...campusWorld(...toRoom(x,z)),campusB1,()=>25,'싱싱주스')
  assert(visited.has('싱싱주스'))
  assert.equal(section,'중앙광장 지하 1층')
  assert.equal(walkModel(43.5,juiceShop.front),false)
  assert.equal(walkModel(48,juiceShop.back),false)
  assert.equal(walkModel(48.98,66.18),false)
  assert.equal(walkModel(45.6,64.4),false)
})

test('the east gallery leads through the graduate reading room doors and between the study desks', () => {
  const east=campusStairs[1]
  const entryV=readingPoint(0,50.43)[1]
  const approach=[[east.center,east.start-.5],[east.center,61.7],[54.8,61.7],[54.8,entryV]]
  const room=[[185,50.43],[185,52.12],[187.82,52.12],[187.82,66.70]]
    .map(([x,z])=>readingPoint(x,z))
  const {visited,section}=followCampus([...approach,...room,...room.slice(0,-1).reverse(),approach.at(-1)],()=>25)
  assert(visited.has('대학원열람실 103호'))
  assert.equal(section,'중앙광장 지하 1층')
  const walk=(x,z)=>campusWalk(...campusWorld(...readingPoint(x,z)),campusB1,()=>25,'대학원열람실 103호')
  for (const [x,z] of [[183.44,51.82],[182.08,49.48],[181.16,56],[186.5,53.72],[184.92,64.17]]) {
    assert.equal(walk(x,z),false)
  }
})

test('the paired library vestibules lead to separate study rooms and preserve the concourse', () => {
  const east=campusStairs[1]
  const sheet=(x,y)=>[x-85,y+8.4]
  const approach=[[east.center,east.start-.5],[east.center,61.7],[54.85,61.7],[54.85,86.65]]
  const rooms=[
    {label:'일반열람실 104호', path:[[106.94,78.25],[106.94,83.78],[111.65,83.78],
      [112.03,84.94],[113.89,84.94],[113.89,110.20]]},
    {label:'유선노트북열람실 105호', path:[[101.96,78.25],[101.96,83.78],[98.46,83.78],
      [96.15,84.94],[96.15,110.20]]},
  ]
  const route=rooms.flatMap(({path})=>[...path,...path.slice(0,-1).reverse()].map(([x,y])=>sheet(x,y)))
  const {visited,section}=followCampus([...approach,...route,approach.at(-1)],()=>25)
  for(const {label} of rooms) assert(visited.has(label))
  assert.equal(section,'중앙광장 지하 1층')
  const walk=(x,y)=>campusWalk(...campusWorld(...sheet(x,y)),campusB1,()=>25,section)
  for(const [x,y] of [[98,82.03],[105.1,83.8],[100.10,85.13],[125.22,95.5],[117,95]]) {
    assert.equal(walk(x,y),false)
  }
  const seats=number=>plazaStudyDesks.filter(row=>row.number===number)
    .reduce((sum,row)=>sum+row.count*(row.double?2:1),0)
  assert.equal(seats(104),326)
  assert.equal(seats(105),258)
})

test('the east B1 gallery reaches Crimson Center through the pivot door', () => {
  const east=campusStairs[1]
  const sheet=(x,y)=>[x-85,y+8.4]
  const approach=[[east.center,east.start-.5],[east.center,61.7],[54.8,61.7],[54.8,86.65]]
  const fromGallery=[[132.1,78.25],[132.1,67.89],[127.82,67.89],[127.82,61.18],
    [127.82,72.85],[127.82,67.32],[132.1,67.32],[132.1,78.25]].map(([x,y])=>sheet(x,y))
  const {visited,section}=followCampus([...approach,...fromGallery,approach.at(-1)],()=>25)
  assert(visited.has('크림슨센터 107A호'))
  assert.equal(section,'중앙광장 지하 1층')
  const walk=(x,y)=>campusWalk(...campusWorld(...sheet(x,y)),campusB1,()=>25,section)
  for(const [x,y] of [[129.93,69.5],[129.93,67.594],[125.225,63.8],[127.49,59.96],[129.4,66.502],
    [125.82,71.37],[126.87,72.05],[129.32,72.37]]) {
    assert.equal(walk(x,y),false)
  }
})

test('the B111 and B112 entrances share an indoor waiting area and lead to the clinic', () => {
  const east=campusStairs[1]
  const sheet=(x,y)=>[x-85,y+8.4]
  const approach=[[east.center,east.start-.5],[east.center,61.7],[54.8,61.7],[54.8,86.65]]
  const route=[[77.76,78.25],[77.76,71.72],[82.56,71.72],[82.56,66.08],[86.10,66.08],
    [86.10,64.64],[86.10,66.08],[82.56,66.08],[82.56,61.77],[86.05,61.77],
    [86.05,60.30],[86.05,61.77],[82.56,61.77],[82.56,73.55],[83.86,73.55],[83.86,78.25]]
    .map(([x,y])=>sheet(x,y))
  const {visited,section}=followCampus([...approach,...route,approach.at(-1)],()=>25)
  assert(visited.has('원스탑서비스센터 B111'))
  assert(visited.has('건강센터 B112'))
  assert.equal(section,'중앙광장 지하 1층')
  const walk=(x,y)=>campusWalk(...campusWorld(...sheet(x,y)),campusB1,()=>25,section)
  for(const [x,y] of [[73.88,75.277],[74.54,75.62],[76.79,76],[80.80,70],[84.76,64.15],[88.03,64.40]]) {
    assert.equal(walk(x,y),false)
  }
})

test('the 109C GS25 entrance reaches both the retail aisles and the stepped dining bay', () => {
  const west=campusStairs[0]
  const sheet=(x,y)=>[x-85,y+8.4]
  const approach=[[west.center,west.start-.5],[west.center,61.7],[-55.5,61.7],[-55.5,86.65]]
  const route=[[58.00,78.25],[58.00,73.44],[58.02,71.32],[58.15,64.50],[54.38,64.50]]
    .map(([x,y])=>sheet(x,y))
  const {visited,section}=followCampus([...approach,...route,...route.slice(0,-1).reverse(),approach.at(-1)],()=>25)
  assert(visited.has('GS25 고대중앙광장점'))
  assert.equal(section,'중앙광장 지하 1층')
  const walk=(x,y)=>campusWalk(...campusWorld(...sheet(x,y)),campusB1,()=>25,section)
  for(const [x,y] of [[59.7,75.277],[57.50,75.88],[56.75,68],[52.35,64],[53.31,64.66],[62,61.0]]) {
    assert.equal(walk(x,y),false)
  }
})

test('the 109A Gong Cha entrance opens from the west gallery to the counter and seating', () => {
  const west=campusStairs[0]
  const sheet=(x,y)=>[x-85,y+8.4]
  const path=[[42.45,53.95],[42.45,63.46],[48.51,63.46],[48.51,65.75],[47.45,66.42]]
    .map(([x,y])=>sheet(x,y))
  const {visited,section}=followCampus([[west.center,west.start-.5],[west.center,61.55],
    ...path,...path.slice(0,-1).reverse()],()=>25)
  assert(visited.has('공차 고려대중앙광장점'))
  assert.equal(section,'중앙광장 지하 1층')
  const walk=(x,y)=>campusWalk(...campusWorld(...sheet(x,y)),campusB1,()=>25,section)
  for(const [x,y] of [[44.47,66.89],[43.72,62.49],[50.22,64.67],[46.07,60.98],[52.35,65.05]]) {
    assert.equal(walk(x,y),false)
  }
})

test('the room 125 restaurant leads from the west gallery to the shared counter and dining aisle', () => {
  const west=campusStairs[0]
  const sheet=(x,y)=>[x-85,y+8.4]
  const route=[[24.80,53.58],[29.83,53.58],[29.83,69.54],
    [17.43,69.54],[17.43,68.12],[14.45,68.12],[14.45,72.08]].map(([x,y])=>sheet(x,y))
  const {visited,section}=followCampus([[west.center,west.start-.5],[west.center,61.55],
    ...route,...route.slice(2,-1).reverse()],()=>25)
  assert(visited.has('끼니와새참 · 동경규동 125호'))
  assert.equal(section,'중앙광장 지하 1층')
  const walk=(x,y)=>campusWalk(...campusWorld(...sheet(x,y)),campusB1,()=>25,section)
  for(const [x,y] of [[28.025,72.04],[28.72,70.60],[12.94,71.95],[21.76,72.36],[17.43,74.60]]) {
    assert.equal(walk(x,y),false)
  }
})

test('the room 117 optical shop has a public aisle past solid eyewear displays', () => {
  const west=campusStairs[0]
  const sheet=(x,y)=>[x-85,y+8.4]
  const route=[[42.45,53.95],[42.45,78.89],[46.64,78.89],
    [46.64,89.52],[50.70,89.52],[50.70,90.75]].map(([x,y])=>sheet(x,y))
  const {visited,section}=followCampus([[west.center,west.start-.5],[west.center,61.55],
    ...route,...route.slice(2,-1).reverse()],()=>25)
  assert(visited.has('타이거안경원 117호'))
  assert.equal(section,'중앙광장 지하 1층')
  const walk=(x,y)=>campusWalk(...campusWorld(...sheet(x,y)),campusB1,()=>25,section)
  for(const [x,y] of [[46.06,82.61],[50.55,82.03],[48.47,86.63],[48.40,90.80],[52.08,87.56],[50.63,91.72]]) {
    assert.equal(walk(x,y),false)
  }
})

test('the SK Future Hall lobby leads through the B137 doors to cafe service and seating', () => {
  const west=campusStairs[0]
  const route=[[-54.4,88.05],[-110.20,88.05],
    [-110.20,87.35],[-117.25,87.35],[-117.25,86.01],[-117.25,89.56]]
  const {visited,section}=followCampus([[west.center,west.start-.5],[west.center,61.55],
    [-60.2,61.98],[-54.4,61.98],...route,...route.slice(1,-1).reverse(),[-96,88.05]],()=>25)
  assert(visited.has('1847 고려대SK미래관점 B137호'))
  assert.equal(section,'SK미래관 지하 1층')
  const walk=(u,v)=>campusWalk(...campusWorld(u,v),campusB1,()=>25,section)
  for(const [u,v] of [[-74,85.27],[-74,92.59],[-103,90.02],[-103.65,86.95],[-117.74,84.77],[-110.78,94.30],[-108.76,84.45]]) {
    assert.equal(walk(u,v),false)
  }
})

test('the SK Future Hall dining entrance is reachable around the stair core from both aisles', () => {
  const west=campusStairs[0]
  const lead=[[west.center,west.start-.5],[west.center,61.55],
    [-54.4,61.55],[-54.4,88.7],[-97,88.7]]
  const dining=[[-97.1,104.7],[-97.1,113.45],[-93.3,113.45]]
  const route=[...lead,...dining,...dining.slice(0,-1).reverse(),
    [-90.5,104.42],[-90.5,97.16],[-97,97.16]]
  const {visited,section}=followCampus(route,()=>25)
  assert(visited.has('SK미래관 지하 식당'))
  assert.equal(section,'SK미래관 지하 1층')
  const walk=(u,v)=>campusWalk(...campusWorld(u,v),campusB1,()=>25,section)
  for(const [u,v] of [[-94,100.3],[-101.9,105],[-99.14,105.65],[-99.31,114.66],[-106.45,110.72]]) {
    assert.equal(walk(u,v),false)
  }
})

test('the Student Union forecourt joins the campus grade and the lowered entrance', async context => {
  const server=await createServer({
    configFile:false, optimizeDeps:{noDiscovery:true},
    server:{middlewareMode:true,ws:false,watch:null},appType:'custom',
  })
  context.after(()=>server.close())
  const {Geography}=await server.ssrLoadModule('/src/geo.ts')
  const {studentUnionForecourtGeometry, studentUnionRampRails, studentUnionForecourtOpening, studentUnionPlanters} =
    await import('../src/ku-student-union-forecourt.ts')
  const data=JSON.parse(readFileSync(new URL('../public/world/korea-university.json',import.meta.url),'utf8'))
  const geo=new Geography(data)
  const terrain=(x,z)=>geo.meshHeight(x,z)
  const {at,height,stations}=studentUnionForecourtGeometry(terrain,(x,z)=>geo.rawHeight(x,z))
  const depth=stations.at(-1)
  const threshold=height(0,0)
  assert(height(0,depth)-threshold>.25)
  assert.equal(height(0,depth),terrain(...at(0,depth)))
  const center=at(0,2)
  assert(studentUnionForecourtOpening.planes.every(([nx,nz,c])=>nx*center[0]+nz*center[1]>c))
  for (const u of [0,-7,7]) {
    let previous=terrain(...at(u,depth))
    for (let v=depth;v>=.28;v-=.055) {
      const actual=geo.walkHeight(...at(u,v),previous)
      assert.notEqual(actual,undefined,`Approach blocked at u=${u}, v=${v}`)
      assert(Math.abs(actual-previous)<.25)
      assert(Math.abs(actual-height(u,v))<1e-6)
      previous=actual
    }
  }
  for (const {u,from,to} of studentUnionRampRails) {
    const v=(from+to)/2
    assert.equal(geo.walkHeight(...at(u,v),height(u,v)),undefined)
  }
  for (const {left,right,near,far} of studentUnionPlanters) {
    const u=(left+right)/2
    const v=(near+far)/2
    assert.equal(geo.walkHeight(...at(u,v),height(u,v)),undefined)
    assert.notEqual(geo.walkHeight(...at(u,near-.55),height(u,near-.55)),undefined)
  }
  assert.equal(geo.walkHeight(...at(0,1),threshold),threshold)
})

test('Uni Store accepts the open center and blocks side panes and merchandise', () => {
  const y=campusB1, section='중앙광장 지하 1층'
  const at=(u,v)=>campusWalk(...campusWorld(...plazaPoint(u,v,uniPlacement)),y,()=>25,section)
  assert.equal(at(-34,58.04)?.y,y)
  assert.equal(at(-34,56.8)?.y,y)
  assert.equal(at(-31,58.04),false)
  assert.equal(at(-36.9,55.14),false)
  assert.equal(at(-35.92,58.48),false)
})

test('CCL studios, editing and group rooms are reachable through their doors from B100', () => {
  const ground=()=>25
  const at=(u,v)=>campusWalk(...campusWorld(...plazaPoint(u,v,cclPlacement)),campusB1,ground,'중앙광장 지하 1층')
  assert.equal(at(.4,70.04)?.y,campusB1)
  assert.equal(at(.4,73)?.section,'CCL')
  assert.equal(at(8,70.04),false)
  assert.equal(at(9.22,72.64),false)
  assert.equal(at(-14.1,74.75),false)
  assert.equal(at(-1.88,82.78),false)
  const [l,f,r,b]=cclBounds
  const pitch=.125, width=Math.floor((r-l)/pitch), depth=Math.floor((b-f)/pitch)
  const entry=[Math.round((.4-l)/pitch),Math.round(.3/pitch)]
  const queue=[entry]
  const visited=new Set([entry[0]+entry[1]*width])
  const rooms=new Set()
  for(let index=0;index<queue.length;index++) {
    const [x,y]=queue[index]
    const room=cclRoomAt(l+x*pitch,f+y*pitch)
    if(room) rooms.add(room.name)
    for(const [nx,ny] of [[x-1,y],[x+1,y],[x,y-1],[x,y+1]]) {
      const id=nx+ny*width
      if(nx<0||nx>=width||ny<0||ny>=depth||visited.has(id)) continue
      visited.add(id)
      const u=l+nx*pitch,v=f+ny*pitch
      if(!campusCclBlocks(u,v)&&at(u,v)) queue.push([nx,ny])
    }
  }
  assert.deepEqual([...rooms].sort(),cclRooms.map(room=>room.name).sort())
})

test('the open Student Union doorway connects the forecourt to Routine Coffee', async context => {
  const server=await createServer({
    configFile:false,optimizeDeps:{noDiscovery:true},
    server:{middlewareMode:true,ws:false,watch:null},appType:'custom',
  })
  context.after(()=>server.close())
  const {Geography}=await server.ssrLoadModule('/src/geo.ts')
  const {routineCounter,routineTables,studentUnionInteriorPoint:point}=await server.ssrLoadModule('/src/ku-student-union-interior-layout.ts')
  const data=JSON.parse(readFileSync(new URL('../public/world/korea-university.json',import.meta.url),'utf8'))
  const geo=new Geography(data)
  const from=point(0,-1)
  const entrance=geo.walkHeight(...from,geo.meshHeight(...from))
  assert.notEqual(entrance,undefined)
  for (let v=-1;v<4.7;v+=.05) {
    const [x,z]=point(0,v)
    assert(Math.abs(geo.walkHeight(x,z,entrance)-entrance)<1e-8)
    assert.equal(geo.hitsBuilding(x,z,entrance,.21,1.8),false)
  }
  for (let u=-.25;u>-3.9;u-=.05) {
    assert.equal(geo.hitsBuilding(...point(u,4.63),entrance,.21,1.8),false)
  }
  const counterU=(routineCounter.left+routineCounter.right)/2
  assert.equal(geo.hitsBuilding(...point(counterU,6.35),entrance,.21,1.8),true)
  for (const {u,depth} of routineTables) {
    assert.equal(geo.hitsBuilding(...point(u,depth),entrance,.21,1.8),true)
  }
  assert.equal(geo.hitsBuilding(...point(1.32,.07),entrance,.21,1.8),true)
  assert.equal(geo.hitsBuilding(...point(0,20),entrance,.21,1.8),true)
})

test('Student Union visitors can reach both food counters and climb the open staircase', async context => {
  const server=await createServer({
    configFile:false,optimizeDeps:{noDiscovery:true},
    server:{middlewareMode:true,ws:false,watch:null},appType:'custom',
  })
  context.after(()=>server.close())
  const {Geography}=await server.ssrLoadModule('/src/geo.ts')
  const {studentUnionInteriorPoint:point}=await server.ssrLoadModule('/src/ku-student-union-interior-layout.ts')
  const {studentUnionCounters,studentUnionDedication,studentUnionDiningLocal,studentUnionStairs}=
    await server.ssrLoadModule('/src/ku-student-union-dining-layout.ts')
  const data=JSON.parse(readFileSync(new URL('../public/world/korea-university.json',import.meta.url),'utf8'))
  const geo=new Geography(data)
  const origin=point(0,1)
  const level=geo.walkHeight(...origin,geo.meshHeight(...origin))
  const walk=(waypoints)=>{
    let y=level
    for(let i=1;i<waypoints.length;i++) {
      const [u0,d0]=waypoints[i-1],[u1,d1]=waypoints[i]
      const steps=Math.ceil(Math.hypot(u1-u0,d1-d0)*20)
      for(let step=1;step<=steps;step++) {
        const u=u0+(u1-u0)*step/steps,d=d0+(d1-d0)*step/steps
        const [x,z]=point(u,d)
        const floor=geo.walkHeight(x,z,y)
        assert.notEqual(floor,undefined,`blocked at ${u.toFixed(2)}, ${d.toFixed(2)}`)
        assert(Math.abs(floor-y)<.23)
        assert.equal(geo.hitsBuilding(x,z,floor,.21,1.8),false,`fixture at ${u.toFixed(2)}, ${d.toFixed(2)}`)
        y=floor
      }
    }
    return y
  }
  for(const {left,right,near,far,kiosk,kioskDepth} of studentUnionCounters) {
    const u=(left+right)/2
    const at=(u,d)=>point(...studentUnionDiningLocal(u,d))
    assert.equal(walk([[0,1],[0,10.54],[-3.65,10.54],[-3.65,11.54],[-u,11.54],
      studentUnionDiningLocal(u,near-.49)]),level)
    assert.equal(geo.hitsBuilding(...at(u,(near+far)/2),level,.21,1.8),true)
    assert.equal(geo.hitsBuilding(...at(kiosk,kioskDepth),level,.21,1.8),true)
  }
  const stair=studentUnionStairs
  const at=(u,d)=>point(...studentUnionDiningLocal(u,d))
  const arrive=walk([[0,1],[0,5.7],studentUnionDiningLocal(-.91,6.2),studentUnionDiningLocal(-.91,stair.back-.46)])
  assert(Math.abs(arrive-level-stair.treads*stair.riser)<1e-7)
  assert.equal(geo.hitsBuilding(...at(-.91,stair.landing+.28),arrive+2,.21,1.8),true)
  assert.equal(geo.hitsBuilding(...at(.63,stair.firstNose+.8),level,.21,1.8),true)
  assert.equal(geo.hitsBuilding(...at(studentUnionDedication.right-.04,studentUnionDedication.near+.8),level,.21,1.8),true)
})

test('the Student Union half landing connects both floors in both directions', async context => {
  const server=await createServer({
    configFile:false,optimizeDeps:{noDiscovery:true},
    server:{middlewareMode:true,ws:false,watch:null},appType:'custom',
  })
  context.after(()=>server.close())
  const {Geography}=await server.ssrLoadModule('/src/geo.ts')
  const {studentUnionInteriorPoint}=await server.ssrLoadModule('/src/ku-student-union-interior-layout.ts')
  const {studentUnionDiningLocal:local}=await server.ssrLoadModule('/src/ku-student-union-dining-layout.ts')
  const {studentUnionUpperRise,studentUnionCafeteriaTables,studentUnionServingCounters,studentUnionCafeteria}=
    await server.ssrLoadModule('/src/ku-student-union-cafeteria-layout.ts')
  const data=JSON.parse(readFileSync(new URL('../public/world/korea-university.json',import.meta.url),'utf8'))
  const geo=new Geography(data)
  const point=(u,d)=>studentUnionInteriorPoint(...local(u,d))
  const start=point(-.88,8.8)
  const lower=geo.walkHeight(...start,geo.meshHeight(...start))
  const upper=lower+studentUnionUpperRise
  const waypoints=[[-.88,8.8],[-.88,15.02],[.76,15.02],[.76,8.46],[.76,3.15]]
  const walk=(route,initial)=>{
    let y=initial
    for(let i=1;i<route.length;i++) {
      const [u0,d0]=route[i-1],[u1,d1]=route[i]
      const steps=Math.ceil(Math.hypot(u1-u0,d1-d0)*24)
      for(let step=1;step<=steps;step++) {
        const u=u0+(u1-u0)*step/steps,d=d0+(d1-d0)*step/steps
        const [x,z]=point(u,d)
        const height=geo.walkHeight(x,z,y)
        assert.notEqual(height,undefined,`missing floor at ${u.toFixed(2)}, ${d.toFixed(2)}, y=${y}`)
        assert(Math.abs(height-y)<.21)
        assert.equal(geo.hitsBuilding(x,z,height,.21,1.8),false,`obstacle at ${u.toFixed(2)}, ${d.toFixed(2)}`)
        y=height
      }
    }
    return y
  }
  assert.equal(walk(waypoints,lower),upper)
  assert.equal(walk(waypoints.toReversed(),upper),lower)
  assert.equal(geo.walkHeight(...point(.76,5.06),lower),lower)
  assert.equal(geo.walkHeight(...point(.76,5.06),upper),upper)
  assert.equal(geo.hitsBuilding(...point(2.20,studentUnionCafeteria.far),upper,.21,1.8),true)
  for(const {center,depth} of studentUnionCafeteriaTables) {
    assert.equal(geo.hitsBuilding(...point(center,depth),upper,.21,1.8),true)
  }
  for(const {left,right,near,far} of studentUnionServingCounters) {
    assert.equal(geo.hitsBuilding(...point((left+right)/2,(near+far)/2),upper,.21,1.8),true)
  }
})

test('the business passage connects both lift stops with the main-building stairs and exterior bridge', async () => {
  const {businessFloors, businessLiftDestination, businessY, lowerBusinessLiftBlocks, walkBusinessRoute} =
    await import('../src/ku-business-route.ts')
  assert.equal(businessLiftDestination(186.4,68.95,businessY.transfer,businessFloors.lower),'upper')
  assert.equal(businessLiftDestination(186.4,68.95,businessY.upper,businessFloors.upper),'transfer')
  assert.equal(businessLiftDestination(184.2,68.95,businessY.upper,businessFloors.upper),undefined)
  assert.equal(lowerBusinessLiftBlocks(188.21,68.95),true)
  assert.equal(lowerBusinessLiftBlocks(184.6,68.95),false)

  const points = [[186.4,68.95],[183.3,68.95],[183.3,65.2],[244.1,65.2],[244.1,88],
    [248.5,88],[248.5,147],[248.5,154.8]]
  const follow = (route,start) => {
    let result = start
    const sections = new Set([result.section])
    for (let i=1;i<route.length;i++) {
      const [u0,v0] = route[i-1], [u1,v1] = route[i]
      const steps = Math.ceil(Math.hypot(u1-u0,v1-v0)*10)
      let previousV = v0
      for (let step=1;step<=steps;step++) {
        const u = u0+(u1-u0)*step/steps, v = v0+(v1-v0)*step/steps
        result = walkBusinessRoute(u,v,result.y,result.section,businessY.lower,previousV)
        assert.ok(result,`Invalid business path at ${u.toFixed(2)}, ${v.toFixed(2)}`)
        sections.add(result.section)
        previousV = v
      }
    }
    return {result,sections}
  }
  const outward = follow(points,{section:businessFloors.upper,y:businessY.upper})
  assert.deepEqual([...outward.sections],[
    businessFloors.upper,businessFloors.connector,businessFloors.main,businessFloors.stair,
    businessFloors.lobby,businessFloors.bridge,
  ])
  assert.equal(walkBusinessRoute(248.5,155.4,outward.result.y,outward.result.section,businessY.lower,155.15),undefined)
  const deckLanding = walkBusinessRoute(248.5,155.3,businessY.lower,'',businessY.lower,155.38)
  assert.equal(deckLanding?.section,businessFloors.bridge)
  const inward = follow([[248.5,155.3],...points.toReversed()],deckLanding)
  assert.equal(inward.result.section,businessFloors.upper)
  assert.equal(walkBusinessRoute(246.95,75.3,businessY.upper,businessFloors.connector,businessY.lower,75.3),false)
})

test('Woodang Hall planting keeps the plaza approach open while blocking the stone beds', async context => {
  const server=await createServer({
    configFile:false,optimizeDeps:{noDiscovery:true},
    server:{middlewareMode:true,ws:false,watch:null},appType:'custom',
  })
  context.after(()=>server.close())
  const {Geography}=await server.ssrLoadModule('/src/geo.ts')
  const {woodangGardenPoint:point,woodangPlanting,woodangCanopies}=await import('../src/ku-woodang-garden-layout.ts')
  const data=JSON.parse(readFileSync(new URL('../public/world/korea-university.json',import.meta.url),'utf8'))
  const geo=new Geography(data)
  for (const u of [-2.1,0,2.1]) {
    for (let v=1.5;v<=10;v+=.25) {
      const [x,z]=point(u,v),y=geo.meshHeight(x,z)
      assert.notEqual(geo.walkHeight(x,z,y),undefined)
      assert.equal(geo.hitsBuilding(x,z,y,.21,1.8),false)
    }
  }
  for (const {left,right,near,far} of woodangPlanting) {
    const [x,z]=point((left+right)/2,(near+far)/2)
    assert.equal(geo.hitsBuilding(x,z,geo.meshHeight(x,z),.21,1.8),true)
  }
  for (const {u,depth} of woodangCanopies) {
    assert(woodangPlanting.some(({left,right,near,far})=>u>left && u<right && depth>near && depth<far))
  }
})

test('KU Cinema Trap stairs and lane are walkable with solid rails and bollards', async context => {
  const server=await createServer({
    configFile:false,optimizeDeps:{noDiscovery:true},
    server:{middlewareMode:true,ws:false,watch:null},appType:'custom',
  })
  context.after(()=>server.close())
  const {Geography}=await server.ssrLoadModule('/src/geo.ts')
  const {StreetMotion}=await server.ssrLoadModule('/src/street-motion.ts')
  const {kuCinemaDatum,kuCinemaDecks,kuCinemaPoint,kuCinemaDoorSill,kuCinemaRails,kuCinemaLane,kuCinemaLaneBollards}=
    await import('../src/ku-media-hall-layout.ts')
  const data=JSON.parse(readFileSync(new URL('../public/world/korea-university.json',import.meta.url),'utf8'))
  const geo=new Geography(data)
  const terrain=(x,z)=>geo.meshHeight(x,z)
  const datum=kuCinemaDatum(terrain)
  let previous=datum
  for(const {left,right,near,far,rise} of kuCinemaDecks) {
    const [x,z]=kuCinemaPoint((left+right)/2,(near+far)/2)
    const height=geo.walkHeight(x,z,previous)
    assert.equal(height,datum+rise)
    assert.equal(geo.hitsBuilding(x,z,height,.21,1.8),false)
    previous=height
  }
  assert.equal(previous,datum+kuCinemaDoorSill)
  for(const {from:[u,d,low],to:[v,e,high]} of kuCinemaRails) {
    const [x,z]=kuCinemaPoint((u+v)/2,(d+e)/2)
    assert.equal(geo.hitsBuilding(x,z,datum+(low+high)/2,.21,1.8),true)
  }

  const motion=new StreetMotion(geo,[])
  const lane=[...kuCinemaLane].reverse()
  const stops=[
    kuCinemaPoint(.35,35),
    kuCinemaPoint(.32,lane[0].depth),
    ...lane.slice(1).map(({right,left,depth})=>kuCinemaPoint((left+right)/2,depth)),
  ]
  for (let i=1;i<stops.length;i++) {
    const [x,z]=stops[i-1], [endX,endZ]=stops[i]
    const angle=Math.atan2(endX-x,endZ-z)
    const start=motion.place(x,z,terrain(x,z),angle,'walk')
    assert.ok(start)
    const end=motion.move({...start,angle},Math.hypot(endX-x,endZ-z),0,'walk')
    assert.ok(Math.hypot(end.x-endX,end.z-endZ)<.025)
  }
  for (const {point:[x,z]} of kuCinemaLaneBollards) {
    assert.equal(motion.place(x,z,terrain(x,z),0,'walk'),undefined)
  }
})

test('the Media Hall approach passes under the cinema to the second-floor vestibule', async context => {
  const server=await createServer({
    configFile:false,optimizeDeps:{noDiscovery:true},
    server:{middlewareMode:true,ws:false,watch:null},appType:'custom',
  })
  context.after(()=>server.close())
  const {Geography}=await server.ssrLoadModule('/src/geo.ts')
  const {kuMediaApproachCenterline,kuMediaEntryPoint:point,kuMediaPorchPiers,kuMediaPorchRail,kuMediaVestibule}=
    await import('../src/ku-media-entry-layout.ts')
  const data=JSON.parse(readFileSync(new URL('../public/world/korea-university.json',import.meta.url),'utf8'))
  const geo=new Geography(data)
  const start=kuMediaApproachCenterline[0]
  const route=[...kuMediaApproachCenterline,point(0,-3),point(0,-9.8)]
  let y=geo.meshHeight(...start)
  for(let i=1;i<route.length;i++) {
    const [x0,z0]=route[i-1],[x1,z1]=route[i]
    const steps=Math.ceil(Math.hypot(x1-x0,z1-z0)*12)
    for(let step=1;step<=steps;step++) {
      const x=x0+(x1-x0)*step/steps,z=z0+(z1-z0)*step/steps
      const info=`${x.toFixed(2)}, ${z.toFixed(2)} (leg ${i})`
      const next=geo.walkHeight(x,z,y)
      assert.notEqual(next,undefined,`blocked at ${info}`)
      assert(Math.abs(next-y)<.28,`grade at ${info}`)
      assert.equal(geo.hitsBuilding(x,z,next,.21,1.8),false,`clearance at ${info}`)
      y=next
    }
  }
  const {door,back}=kuMediaVestibule
  assert.equal(geo.hitsBuilding(...point(2,door),y,.21,1.8),true)
  assert.equal(geo.hitsBuilding(...point(0,back-.24),y,.21,1.8),true)
  assert.equal(geo.hitsBuilding(...point(0,door),y+2.55,.21,1.8),true)
  for(const {left,right,near,far} of kuMediaPorchPiers) {
    assert.equal(geo.hitsBuilding(...point((left+right)/2,(near+far)/2),y,.21,1.8),true)
  }
  assert.equal(geo.hitsBuilding(...point(kuMediaPorchRail.u,-1),y,.21,1.8),true)
})

test('Hana Plaza campus stairs descend into the separate B1 GS25 and return to grade', async context => {
  const server=await createServer({
    configFile:false,optimizeDeps:{noDiscovery:true},
    server:{middlewareMode:true,ws:false,watch:null},appType:'custom',
  })
  context.after(()=>server.close())
  const {Geography}=await server.ssrLoadModule('/src/geo.ts')
  const {hanaPlazaPoint:point,hanaPlazaDatum}=await import('../src/ku-hana-plaza-layout.ts')
  const {hanaGsBase,hanaGsRoute,hanaGsOpenings}=await server.ssrLoadModule('/src/ku-hana-gs-layout.ts')
  const geo=new Geography(JSON.parse(readFileSync(new URL('../public/world/korea-university.json',import.meta.url),'utf8')))
  const ground=(x,z)=>geo.meshHeight(x,z),base=hanaGsBase(ground)
  let y=geo.meshHeight(...point(...hanaGsRoute[0]))
  function travel(path) {
    for(let i=1;i<path.length;i++) {
      const [u,d]=path[i-1],[v,e]=path[i]
      const n=Math.ceil(Math.hypot(v-u,e-d)*22)
      for(let j=1;j<=n;j++) {
        const [x,z]=point(u+(v-u)*j/n,d+(e-d)*j/n),next=geo.walkHeight(x,z,y)
        const info=`leg ${i}, step ${j}, ${x.toFixed(3)}, ${z.toFixed(3)}, ${y.toFixed(3)}`
        assert.notEqual(next,undefined,info)
        assert(Math.abs(next-y)<.25,info)
        assert.equal(geo.hitsBuilding(x,z,next,.21,1.76),false,info)
        y=next
      }
    }
  }
  travel(hanaGsRoute)
  assert(Math.abs(y-base)<.001)
  for(const [u,d] of [[15.6,-8.45],[15.8,-4.9],[12.1,-9.91]]) {
    assert.equal(geo.hitsBuilding(...point(u,d),base,.21,1.76),true)
  }
  for(const [u,d] of [[13.3,-14],[13.3,-4.9]]) {
    const [x,z]=point(u,d)
    assert(hanaGsOpenings.some(({planes})=>planes.every(([a,b,c])=>a*x+b*z>=c-.001)))
  }
  assert.equal(geo.hitsBuilding(...point(13.52,-4.9),hanaPlazaDatum(ground),.21,1.76),true)
  travel(hanaGsRoute.toReversed())
  assert(y-base>2.1)
})

test('Hana Plaza street entrance leads through the bank doors and keeps the glazing solid', async context => {
  const server=await createServer({
    configFile:false,optimizeDeps:{noDiscovery:true},
    server:{middlewareMode:true,ws:false,watch:null},appType:'custom',
  })
  context.after(()=>server.close())
  const {Geography}=await server.ssrLoadModule('/src/geo.ts')
  const {hanaPlazaPoint:point,hanaPlazaRoute,hanaPlazaDatum}=await import('../src/ku-hana-plaza-layout.ts')
  const geo=new Geography(JSON.parse(readFileSync(new URL('../public/world/korea-university.json',import.meta.url),'utf8')))
  const base=hanaPlazaDatum((x,z)=>geo.meshHeight(x,z))
  let y=geo.meshHeight(...point(...hanaPlazaRoute[0]))
  for(let i=1;i<hanaPlazaRoute.length;i++) {
    const [u,d]=hanaPlazaRoute[i-1],[v,e]=hanaPlazaRoute[i]
    const n=Math.ceil(Math.hypot(v-u,e-d)*22)
    for(let j=1;j<=n;j++) {
      const [x,z]=point(u+(v-u)*j/n,d+(e-d)*j/n),next=geo.walkHeight(x,z,y)
      const info=`leg ${i}, step ${j}, ${x.toFixed(3)}, ${z.toFixed(3)}`
      assert.notEqual(next,undefined,info)
      assert(Math.abs(next-y)<.23,info)
      assert.equal(geo.hitsBuilding(x,z,next,.21,1.76),false,info)
      y=next
    }
  }
  assert(Math.abs(y-base)<.001)
  assert.equal(geo.hitsBuilding(...point(15.7,.09),base,.21,1.76),true)
  assert.equal(geo.hitsBuilding(...point(12.87,-4.92),base,.21,1.76),true)
  const rail=point(11.9,4.43)
  assert.equal(geo.hitsBuilding(...rail,geo.meshHeight(...rail),.21,1.76),true)
})

test('Woodang plaza doors and main foyer lead up to Media Hall and back', async context => {
  const server=await createServer({
    configFile:false,optimizeDeps:{noDiscovery:true},
    server:{middlewareMode:true,ws:false,watch:null},appType:'custom',
  })
  context.after(()=>server.close())
  const {Geography}=await server.ssrLoadModule('/src/geo.ts')
  const {mediaLobbyPoint:point,mediaLobbyDatum,woodangLanding,woodangLobbyRoute,woodangLobbyTerrainOpenings}=
    await server.ssrLoadModule('/src/ku-media-lobby-layout.ts')
  const geo=new Geography(JSON.parse(readFileSync(new URL('../public/world/korea-university.json',import.meta.url),'utf8')))
  const ground=(x,z)=>geo.meshHeight(x,z)
  const lower=woodangLanding(ground),upper=mediaLobbyDatum(ground)
  let y=ground(...point(...woodangLobbyRoute[0]))
  function walk(route) {
    for(let i=1;i<route.length;i++) {
      const [u,d]=route[i-1],[v,e]=route[i],n=Math.ceil(Math.hypot(v-u,e-d)*22)
      for(let j=1;j<=n;j++) {
        const a=u+(v-u)*j/n,b=d+(e-d)*j/n
        const [x,z]=point(a,b),next=geo.walkHeight(x,z,y)
        const info=`leg ${i} at ${a.toFixed(2)}, ${b.toFixed(2)}, floor ${y.toFixed(2)}`
        assert.notEqual(next,undefined,info)
        assert(Math.abs(next-y)<.23,info)
        assert.equal(geo.hitsBuilding(x,z,next,.21,1.76),false,info)
        y=next
      }
    }
  }
  walk(woodangLobbyRoute)
  assert(Math.abs(y-upper)<.001)
  assert(upper-lower>1.1)
  assert.equal(geo.hitsBuilding(...point(28.9,-12.8),lower,.21,1.76),true,'frosted notice panel')
  assert.equal(geo.hitsBuilding(...point(31.8,-15.4),lower,.21,1.76),true,'front door flank')
  const [x,z]=point(23.2,-13.1)
  assert(woodangLobbyTerrainOpenings.some(({planes})=>planes.every(([a,b,c])=>a*x+b*z>=c-.001)))
  walk(woodangLobbyRoute.toReversed())
  assert(Math.abs(y-ground(...point(...woodangLobbyRoute[0])))<.12)
})

test('Media Hall first-floor doors connect to Woodang and the Dongwon Lounge', async context => {
  const server=await createServer({
    configFile:false,optimizeDeps:{noDiscovery:true},
    server:{middlewareMode:true,ws:false,watch:null},appType:'custom',
  })
  context.after(()=>server.close())
  const {Geography}=await server.ssrLoadModule('/src/geo.ts')
  const {mediaLobbyPoint:point,mediaLobbyDatum,mediaLobbyRoute,woodangLanding}=
    await import('../src/ku-media-lobby-layout.ts')
  const geo=new Geography(JSON.parse(readFileSync(new URL('../public/world/korea-university.json',import.meta.url),'utf8')))
  const base=mediaLobbyDatum((x,z)=>geo.meshHeight(x,z))
  let y=geo.meshHeight(...point(...mediaLobbyRoute[0]))
  const route=[...mediaLobbyRoute,[5.52,-13.54],[5.52,-2.42],[-2.44,-2.42]]
  for(let i=1;i<route.length;i++) {
    const [u,d]=route[i-1],[v,e]=route[i]
    const steps=Math.ceil(Math.hypot(v-u,e-d)*20)
    for(let j=1;j<=steps;j++) {
      const a=u+(v-u)*j/steps,b=d+(e-d)*j/steps
      const [x,z]=point(a,b),next=geo.walkHeight(x,z,y)
      const info=`leg ${i} at ${a.toFixed(2)}, ${b.toFixed(2)}`
      assert.notEqual(next,undefined,info)
      assert(Math.abs(next-y)<.27,info)
      assert.equal(geo.hitsBuilding(x,z,next,.21,1.78),false,info)
      y=next
    }
    if(i===mediaLobbyRoute.length-1) assert(Math.abs(y-woodangLanding((x,z)=>geo.meshHeight(x,z)))<.001)
  }
  assert(Math.abs(y-base)<.001)
  assert.equal(geo.hitsBuilding(...point(7.2,3.12),base,.21,1.78),true,'closed glass panel')
  assert.equal(geo.hitsBuilding(...point(9.4,-3.9),base-.4,.21,1.78),true,'stone beside corridor')
  assert.equal(geo.hitsBuilding(...point(-3.96,-.52),base,.21,1.78),true,'reading table')
})

test('Pi-ville forecourt and exterior stairs reach the raised studio landing', async context => {
  const server=await createServer({
    configFile:false,optimizeDeps:{noDiscovery:true},
    server:{middlewareMode:true,ws:false,watch:null},appType:'custom',
  })
  context.after(()=>server.close())
  const {Geography}=await server.ssrLoadModule('/src/geo.ts')
  const {piVillePoint:point,piVilleBase,storey}=await import('../src/ku-piville-layout.ts')
  const geo=new Geography(JSON.parse(readFileSync(new URL('../public/world/korea-university.json',import.meta.url),'utf8')))
  const base=piVilleBase((x,z)=>geo.meshHeight(x,z))
  assert.equal(geo.hitsBuilding(...point(3.5,1.4),base,.19,1.76),false,'walkable space beneath the auditorium')
  assert.equal(geo.hitsBuilding(...point(8,1.4),base,.19,1.76),true,'ground-floor container')
  assert.equal(geo.hitsBuilding(...point(26.6,1.6),base,.19,1.76),true,'raised retaining wall')
  let y=geo.meshHeight(...point(18.6,-1.5))
  for(let u=18.6;u<25.55;u+=.06) {
    const [x,z]=point(u,-1.5),next=geo.walkHeight(x,z,y)
    assert.notEqual(next,undefined)
    assert(Math.abs(next-y)<.22,`unexpected grade at ${u.toFixed(2)}`)
    assert.equal(geo.hitsBuilding(x,z,next,.19,1.76),false,`blocked at ${u.toFixed(2)}`)
    y=next
  }
  assert(Math.abs(y-base-storey)<.001)
  assert.equal(geo.hitsBuilding(...point(24.8,3.2),y,.19,1.76),true,'studio wall')
})

test('Pi-ville switchback reaches the upper bridge without stepping through its rail', async context => {
  const server=await createServer({
    configFile:false,optimizeDeps:{noDiscovery:true},
    server:{middlewareMode:true,ws:false,watch:null},appType:'custom',
  })
  context.after(()=>server.close())
  const {Geography}=await server.ssrLoadModule('/src/geo.ts')
  const {piVillePoint:point,piVilleBase,storey}=await import('../src/ku-piville-layout.ts')
  const geo=new Geography(JSON.parse(readFileSync(new URL('../public/world/korea-university.json',import.meta.url),'utf8')))
  const base=piVilleBase((x,z)=>geo.meshHeight(x,z))
  const start=[25.1,-1.5]
  const switchback=[[32.22,9.86],[37.23,9.86],[37.23,11.18],[32.22,11.18]]
  const route=[start,[32.22,-1.5],...switchback,...switchback,[32.22,4.4],[19.56,4.4]]
  let y=geo.surfaceHeight(...point(...start),base+storey)
  function traverse(points) {
    for(let i=1;i<points.length;i++) {
      const [u,d]=points[i-1],[targetU,targetD]=points[i]
      const steps=Math.ceil(Math.hypot(targetU-u,targetD-d)*24)
      for(let j=1;j<=steps;j++) {
        const a=u+(targetU-u)*j/steps,b=d+(targetD-d)*j/steps
        const [x,z]=point(a,b),next=geo.walkHeight(x,z,y)
        const info=`${a.toFixed(2)}, ${b.toFixed(2)}, ${y.toFixed(2)} at leg ${i}`
        assert.notEqual(next,undefined,info)
        assert(Math.abs(next-y)<.22,info)
        assert.equal(geo.hitsBuilding(x,z,next,.21,1.76),false,info)
        y=next
      }
    }
  }
  traverse(route)
  assert(Math.abs(y-base-3*storey)<.001)
  assert.equal(geo.hitsBuilding(...point(22,3.29),y,.2,1.76),true,'bridge guardrail')
  assert.equal(geo.hitsBuilding(...point(18.73,4.4),y,.2,1.76),true,'exhibition wing doors')
  traverse(route.toReversed())
  assert(Math.abs(y-base-storey)<.001)
})

test('4.18 Memorial Hall steps and side ramp reach the porch without passing through glass', async context => {
  const server=await createServer({
    configFile:false,optimizeDeps:{noDiscovery:true},
    server:{middlewareMode:true,ws:false,watch:null},appType:'custom',
  })
  context.after(()=>server.close())
  const {Geography}=await server.ssrLoadModule('/src/geo.ts')
  const {kuMemorialPoint:point,kuMemorialBay,kuMemorialHallName,kuMemorialRamp,kuMemorialFloor,kuMemorialPlanting}=
    await import('../src/ku-memorial-hall-layout.ts')
  const data=JSON.parse(readFileSync(new URL('../public/world/korea-university.json',import.meta.url),'utf8'))
  assert.equal(data.buildings.find(row=>row[4]===kuMemorialHallName)[1],3)
  const geo=new Geography(data)
  const level=kuMemorialFloor((x,z)=>geo.meshHeight(x,z))
  const u=4.5*kuMemorialBay
  const uRamp=(kuMemorialRamp.left+kuMemorialRamp.right)/2
  const walks = [
    Array.from({length:81},(_,i)=>point(u,7.15-i*.10)),
    [...Array.from({length:59},(_,i)=>point(uRamp,7.15-i*.10)),
      ...Array.from({length:35},(_,i)=>point(uRamp-(uRamp-u)*(i+1)/35,1.35)),point(u,-.9)],
  ]
  for(const path of walks) {
    let y=geo.meshHeight(...path[0])
    for(const [x,z] of path) {
      const floor=geo.walkHeight(x,z,y)
      assert.notEqual(floor,undefined)
      assert(Math.abs(floor-y)<.25)
      assert.equal(geo.hitsBuilding(x,z,floor,.21,1.8),false)
      y=floor
    }
    assert.equal(y,level)
  }
  assert.equal(geo.hitsBuilding(...point(u,-1.46),level,.21,1.8),true)
  assert.equal(geo.hitsBuilding(...point(4*kuMemorialBay,-.35),level,.21,1.8),true)
  for(const {left,right,near,far} of kuMemorialPlanting) {
    assert.equal(geo.hitsBuilding(...point((left+right)/2,(near+far)/2),level,.21,1.8),true)
  }
})

test('KU Language Center approach joins the street to the third-floor door with protected bridge edges', async context => {
  const server=await createServer({
    configFile:false,optimizeDeps:{noDiscovery:true},
    server:{middlewareMode:true,ws:false,watch:null},appType:'custom',
  })
  context.after(()=>server.close())
  const {Geography}=await server.ssrLoadModule('/src/geo.ts')
  const {kuLanguageBridgeDecks,kuLanguageBridgePoint,kuLanguageBridgeWidth,kuLanguageCrosswalk,kuLanguageDoorLevel,kuLawGuardRailAcross,kuLawRoadPoint}=
    await import('../src/ku-language-center-access.ts')
  const data=JSON.parse(readFileSync(new URL('../public/world/korea-university.json',import.meta.url),'utf8'))
  const geo=new Geography(data)
  assert.equal(geo.nearest(...kuLanguageCrosswalk,true).segment.road[5],'북악산로')
  const terrain=(x,z)=>geo.meshHeight(x,z)
  const guard=kuLawRoadPoint(3,kuLawGuardRailAcross)
  const opening=kuLawRoadPoint(0,kuLawGuardRailAcross)
  assert.equal(geo.hitsBuilding(...guard,terrain(...guard),.21,1.8),true)
  assert.equal(geo.hitsBuilding(...opening,terrain(...opening),.21,1.8),false)
  const street=terrain(...kuLanguageBridgePoint(0))
  let previous=street
  for (const {near,far,y} of kuLanguageBridgeDecks(terrain)) {
    const station=(near+far)/2
    const [x,z]=kuLanguageBridgePoint(station)
    assert(Math.abs(geo.walkHeight(x,z,previous)-y)<1e-6)
    assert.equal(geo.hitsBuilding(x,z,y,.21,1.8),false)
    for (const side of [-1,1]) {
      assert.equal(geo.hitsBuilding(...kuLanguageBridgePoint(station,side*kuLanguageBridgeWidth/2),y,.21,1.8),true)
    }
    previous=y
  }
  assert.equal(previous,kuLanguageDoorLevel)
})

test('KU Language Center parking can be entered under the east wing while columns and its back wall remain solid',async context=>{
  const server=await createServer({
    configFile:false,optimizeDeps:{noDiscovery:true},
    server:{middlewareMode:true,ws:false,watch:null},appType:'custom',
  })
  context.after(()=>server.close())
  const {Geography}=await server.ssrLoadModule('/src/geo.ts')
  const {StreetMotion}=await server.ssrLoadModule('/src/street-motion.ts')
  const {kuLanguageParkingFloor,kuLanguageParkingPosts,kuLanguageStopPoint}=await import('../src/ku-language-center-access.ts')
  const data=JSON.parse(readFileSync(new URL('../public/world/korea-university.json',import.meta.url),'utf8'))
  const geo=new Geography(data),motion=new StreetMotion(geo,[])
  for (const mode of ['walk','drive']) {
    const x=-229.1,z=-219.65,angle=-Math.PI/2
    const start=motion.place(x,z,geo.meshHeight(x,z),angle,mode)
    assert.ok(start)
    const entered=motion.move({...start,angle},6.95,0,mode)
    assert.ok(entered.travelled>6.90,JSON.stringify(entered))
    assert.equal(entered.y,kuLanguageParkingFloor)
    assert.equal(motion.move(entered,8,0,mode).blocked,true)
  }
  for(const [x,z] of kuLanguageParkingPosts.slice(0,-1)) assert.equal(motion.place(x,z,kuLanguageParkingFloor,0,'walk'),undefined)
  const bench=kuLanguageStopPoint(.5,.35),path=kuLanguageStopPoint(.5,1.53)
  assert.equal(motion.place(...bench,geo.meshHeight(...bench),0,'walk'),undefined)
  assert.ok(motion.place(...path,geo.meshHeight(...path),0,'walk'))
})

test('the Se-yeong Art Ville sidewalk is traversable beside a solid planted boundary',async context=>{
  const server=await createServer({
    configFile:false,optimizeDeps:{noDiscovery:true},
    server:{middlewareMode:true,ws:false,watch:null},appType:'custom',
  })
  context.after(()=>server.close())
  const {Geography}=await server.ssrLoadModule('/src/geo.ts')
  const {StreetMotion}=await server.ssrLoadModule('/src/street-motion.ts')
  const {isSeyeongArtVille,seyeongPoint,seyeongFence,seyeongWalk}=await import('../src/ku-seyeong-layout.ts')
  const data=JSON.parse(readFileSync(new URL('../public/world/korea-university.json',import.meta.url),'utf8'))
  assert.equal(data.buildings.filter(b=>isSeyeongArtVille(b[5][0])).length,1)
  const geo=new Geography(data),motion=new StreetMotion(geo,[])
  const start=seyeongPoint(1.2,3.36),end=seyeongPoint(18.8,3.36)
  const dx=end[0]-start[0],dz=end[1]-start[1],angle=Math.atan2(dx,dz)
  const pose=motion.place(...start,geo.meshHeight(...start),angle,'walk')
  assert.ok(pose)
  const walked=motion.move({...pose,angle},Math.hypot(dx,dz),0,'walk')
  assert.ok(Math.hypot(walked.x-end[0],walked.z-end[1])<.025,JSON.stringify(walked))
  assert.ok(Math.abs(walked.y-geo.meshHeight(...end)-seyeongWalk.lift)<.012)
  const onFence=seyeongPoint(9.7,seyeongFence.depth)
  assert.equal(motion.place(...onFence,geo.meshHeight(...onFence),angle,'walk'),undefined)
})

test('KU Law rear gate piers and bollards block passage while the central approach remains walkable', async context => {
  const server=await createServer({
    configFile:false,optimizeDeps:{noDiscovery:true},
    server:{middlewareMode:true,ws:false,watch:null},appType:'custom',
  })
  context.after(()=>server.close())
  const {Geography}=await server.ssrLoadModule('/src/geo.ts')
  const {kuLawGatePiers,kuLawGatePoint,kuLawGateStops,kuLawGateBlocks,kuLawGateNotice,kuLawGateNoParking,kuLawGatePlanters,kuLawGateOneWayPole}=
    await import('../src/ku-law-rear-gate-layout.ts')
  const data=JSON.parse(readFileSync(new URL('../public/world/korea-university.json',import.meta.url),'utf8'))
  const geo=new Geography(data)
  for (const [u,v] of [...kuLawGatePiers.map(pier=>[pier.u,pier.v]),...kuLawGateStops,
    kuLawGateBlocks,kuLawGateNotice,kuLawGateNoParking,...kuLawGatePlanters,kuLawGateOneWayPole]) {
    const [x,z]=kuLawGatePoint(u,v)
    assert.equal(geo.hitsBuilding(x,z,geo.meshHeight(x,z),.21,1.8),true)
  }
  for(let v=-9;v<16;v+=.5) {
    const [x,z]=kuLawGatePoint(0,v)
    assert.notEqual(geo.walkHeight(x,z,geo.meshHeight(x,z)),undefined)
  }
})

test('KU expressway lamps are installed between the carriageways and illuminate both decks',async()=>{
  const server=await createServer({configFile:false,optimizeDeps:{noDiscovery:true,include:[]},
    server:{middlewareMode:true,ws:false,watch:null},appType:'custom'})
  try {
    const {Geography}=await server.ssrLoadModule('/src/geo.ts')
    const {streetLamps,streetLampLightPoints}=await server.ssrLoadModule('/src/street-lamps.ts')
    const world=JSON.parse(readFileSync(new URL('../public/world/korea-university.json',import.meta.url),'utf8'))
    const geo=new Geography(world)
    const poles=streetLamps(geo)
    const expressway=poles.filter(pole=>pole.profile==='expressway')
    assert.equal(expressway.length,53)
    const anam=poles.filter(pole=>pole.profile==='anam-ro')
    assert.equal(anam.filter(p=>p.z<130).length,3)
    // Chamsari 85 has the same fixture profile on a separate sidewalk.
    const {lamp85}=await server.ssrLoadModule('/src/chamsari-85-layout.ts')
    const at85=p=>p.x===lamp85[0] && p.z===lamp85[1]
    assert.equal(anam.filter(at85).length,1)
    const south=anam.filter(p=>p.z>200 && !at85(p))
    assert.equal(south.length,7)
    const {southWalkLift}=await server.ssrLoadModule('/src/ku-anam-south-walk.ts')
    for(const {x,z,dx,dz} of south){
      assert.ok(southWalkLift(x,z))
      assert.ok(Math.abs(Math.hypot(dx,dz)-1)<1e-5)
      assert.equal(southWalkLift(x+dx*1.5,z+dz*1.5),undefined)
    }
    for (const pole of expressway) {
      const [a,b]=streetLampLightPoints(pole)
      assert.ok(a.y-pole.y>8)
      assert.ok(Math.abs((a.x+b.x)*.5-pole.x)<.001 && Math.abs((a.z+b.z)*.5-pole.z)<.001)
      assert.ok(Math.hypot(a.x-b.x,a.z-b.z)>5)
    }
    const byWolgok=expressway.find(({x,z})=>x>255 && x<266 && z<0)
    assert.ok(byWolgok && byWolgok.y>geo.meshHeight(byWolgok.x,byWolgok.z)+4)
  } finally {
    await server.close()
  }
})

test('CJ Law café opens only at the entrance, with floor support and fitted room collision', async context => {
  const server=await createServer({
    configFile:false,optimizeDeps:{noDiscovery:true},
    server:{middlewareMode:true,ws:false,watch:null},appType:'custom',
  })
  context.after(()=>server.close())
  const {Geography}=await server.ssrLoadModule('/src/geo.ts')
  const {kuLawCafePoint,kuLawCafeFloor,kuLawCafeRail}=
    await import('../src/ku-law-cafe-layout.ts')
  const data=JSON.parse(readFileSync(new URL('../public/world/korea-university.json',import.meta.url),'utf8'))
  const geo=new Geography(data)
  for (let d=-.14;d<8;d+=.15) {
    const at=kuLawCafePoint(0,d)
    assert.equal(geo.walkHeight(...at,kuLawCafeFloor),kuLawCafeFloor)
    assert.equal(geo.hitsBuilding(...at,kuLawCafeFloor,.21,1.8),false)
  }
  for (const uv of [[2.8,.05],[-4.9,5.5],[4.8,6.1],[0,12.1]]) {
    assert.equal(geo.hitsBuilding(...kuLawCafePoint(...uv),kuLawCafeFloor,.21,1.8),true)
  }
  const rail=kuLawCafePoint(0,kuLawCafeRail.depth)
  const railEnd=kuLawCafePoint(kuLawCafeRail.right+.65,kuLawCafeRail.depth)
  assert.equal(geo.hitsBuilding(...rail,geo.meshHeight(...rail),.21,1.8),true)
  assert.equal(geo.hitsBuilding(...railEnd,geo.meshHeight(...railEnd),.21,1.8),false)
})

test('the Old Law Hall has independent stair and ramp routes through an open entrance with a solid elevator tower', async context => {
  const server=await createServer({
    configFile:false,optimizeDeps:{noDiscovery:true},
    server:{middlewareMode:true,ws:false,watch:null},appType:'custom',
  })
  context.after(()=>server.close())
  const {Geography}=await server.ssrLoadModule('/src/geo.ts')
  const {kuOldLawPoint:point,kuOldLawLandingLevel:level,oldLawLift,oldLawPortal}=await import('../src/ku-old-law-layout.ts')
  const data=JSON.parse(readFileSync(new URL('../public/world/korea-university.json',import.meta.url),'utf8'))
  const geo=new Geography(data)
  const portal=[[oldLawPortal.door,1.78],[oldLawPortal.door,-3.55]]
  for (const route of [[[0,7.6],[0,1.78],...portal],[[5.62,6.17],[5.62,4.36],[14.48,4.36],[14.48,1.78],...portal]]) {
    let height=geo.meshHeight(...point(...route[0]))
    for (let i=1;i<route.length;i++) {
      const [a,b]=route[i-1], [c,d]=route[i]
      const samples=Math.ceil(Math.hypot(c-a,d-b)/.095)
      for(let j=1;j<=samples;j++) {
        const t=j/samples, p=point(a+(c-a)*t,b+(d-b)*t)
        const next=geo.walkHeight(...p,height)
        assert.notEqual(next,undefined)
        assert.equal(geo.hitsBuilding(...p,next,.21,1.8),false)
        assert(Math.abs(next-height)<.46)
        height=next
      }
    }
    assert(Math.abs(height-level)<1e-6)
    const returnRoute=route.toReversed().slice(0,2)
    const [au,ad]=returnRoute[0], [bu,bd]=returnRoute[1]
    for(let i=0;i<=60;i++) assert.equal(geo.walkHeight(...point(au+(bu-au)*i/60,ad+(bd-ad)*i/60),level),level)
  }
  assert.ok(geo.hitsBuilding(...point(1.37,-.03),level,.21,1.8))
  assert.ok(geo.hitsBuilding(...point(oldLawPortal.door,-5.51),level,.21,1.8))
  const tower=point(oldLawLift.right-.49,(oldLawLift.near+oldLawLift.far)/2)
  assert.ok(geo.hitsBuilding(...tower,oldLawLift.foot+.52,.21,1.8))
  const rail=point(10.1,5.24)
  const railHeight=geo.walkHeight(...point(10.1,4.72),41.39)
  assert.equal(geo.hitsBuilding(...rail,railHeight,.21,1.8),true)
})

test('Jongam coffee stairs and drive-through connect without opening the exterior walls', async context => {
  const server=await createServer({
    configFile:false,optimizeDeps:{noDiscovery:true},
    server:{middlewareMode:true,ws:false,watch:null},appType:'custom',
  })
  context.after(()=>server.close())
  const {Geography}=await server.ssrLoadModule('/src/geo.ts')
  const {StreetMotion}=await server.ssrLoadModule('/src/street-motion.ts')
  const {streetLamps}=await server.ssrLoadModule('/src/street-lamps.ts')
  const {kuJongamCoffeePoint:point,kuJongamCoffeeFloor:lower,kuJongamCoffeeUpper:upper,kuJongamDrivePath}=
    await import('../src/ku-jongam-coffee-layout.ts')
  const data=JSON.parse(readFileSync(new URL('../public/world/korea-university.json',import.meta.url),'utf8'))
  const geo=new Geography(data), motion=new StreetMotion(geo,streetLamps(geo))
  const walkRoute=[[0,-3.52],[0,.46],[-11.05,.48],[-11.05,1.54],[-3.30,1.54]].map(([u,d])=>point(u,d))
  for (const [mode,route] of [['walk',walkRoute],['drive',kuJongamDrivePath]]) {
    let height=mode==='walk' ? lower : geo.meshHeight(...route[0])
    for (let i=1;i<route.length;i++) {
      const [ax,az]=route[i-1], [bx,bz]=route[i]
      const length=Math.hypot(bx-ax,bz-az), angle=Math.atan2(bx-ax,bz-az)
      const [x,z]=route[i-1]
      const start=motion.place(x,z,height,angle,mode)
      assert.ok(start,`${mode} segment ${i} starts on the route`)
      const result=motion.move({...start,angle},length,0,mode)
      assert.ok(Math.hypot(result.x-bx,result.z-bz)<.02,`${mode} segment ${i} reaches the next waypoint`)
      height=result.y
    }
    if(mode==='walk') assert.equal(height,upper)
  }
  assert.equal(geo.hitsBuilding(...point(3,.08),lower,.22,1.8),true)
  assert.equal(geo.hitsBuilding(...point(-8.85,4.13),upper,.22,1.8),true)
  assert.equal(motion.place(...point(0,1.7),lower,-1.57,'drive'),undefined)
})

test('Jeongneung bridge piers block the river bank and leave the deck above open', async context => {
  const server=await createServer({
    configFile:false,optimizeDeps:{noDiscovery:true},
    server:{middlewareMode:true,ws:false,watch:null},appType:'custom',
  })
  context.after(()=>server.close())
  const {Geography}=await server.ssrLoadModule('/src/geo.ts')
  const geo=new Geography(JSON.parse(readFileSync(new URL('../public/world/korea-university.json',import.meta.url),'utf8')))
  const z=-187
  const deck=geo.segments.find(s=>s.road[5]==='내부순환로' && s.dz<0 && s.bz<=z && s.az>=z)
  assert.ok(deck)
  const t=(z-deck.az)/deck.dz
  const x=deck.ax+t*deck.dx
  const deckY=deck.ay+t*(deck.by-deck.ay)
  assert.equal(geo.hitsBuilding(x,z,geo.meshHeight(x,z),.2,1.76),true)
  assert.equal(geo.hitsBuilding(x,z,deckY,.2,1.76),false)
  assert.equal(geo.hitsBuilding(x+3,z,geo.meshHeight(x+3,z),.2,1.76),false)
  assert.equal(geo.hitsBuilding(313,-192,geo.meshHeight(313,-192),.2,1.76),false)
})

test('Gosanja-ro 572 opens both street-side shops and preserves the separate middle door', async context => {
  const server=await createServer({
    configFile:false,optimizeDeps:{noDiscovery:true},
    server:{middlewareMode:true,ws:false,watch:null},appType:'custom',
  })
  context.after(()=>server.close())
  const {Geography}=await server.ssrLoadModule('/src/geo.ts')
  const {StreetMotion}=await server.ssrLoadModule('/src/street-motion.ts')
  const {streetLamps}=await server.ssrLoadModule('/src/street-lamps.ts')
  const {
    gosanjaPoint:point,gosanjaFloor:floor,gosanjaMartDoor,gosanjaShoeDoor,
  }=await import('../src/ku-gosanja-shops-layout.ts')
  const world=JSON.parse(readFileSync(new URL('../public/world/korea-university.json',import.meta.url),'utf8'))
  const geo=new Geography(world), motion=new StreetMotion(geo,streetLamps(geo))
  for(const door of [gosanjaMartDoor,gosanjaShoeDoor]) {
    const start=point(door,-2.55), end=point(door,2.3)
    const angle=Math.atan2(end[0]-start[0],end[1]-start[1])
    const pose=motion.place(...start,geo.meshHeight(...start),angle,'walk')
    assert.ok(pose)
    const reached=motion.move({...pose,angle},4.85,0,'walk')
    assert.ok(Math.hypot(reached.x-end[0],reached.z-end[1])<.02)
    assert.equal(reached.y,floor)
    const returned=motion.move(reached,-4.85,0,'walk')
    assert.ok(Math.hypot(returned.x-start[0],returned.z-start[1])<.02)
  }
  for(const [u,d] of [[8.1,.08],[3,.02],[.65,1.98],[10.65,3.2],[12.65,4.83]]) {
    assert.equal(geo.hitsBuilding(...point(u,d),floor,.22,1.8),true)
  }
})

test('Jeongneung water and its bed continue under the Jongam Bridge crossing',async context=>{
  const server=await createServer({
    configFile:false,optimizeDeps:{noDiscovery:true},
    server:{middlewareMode:true,ws:false,watch:null},appType:'custom',
  })
  context.after(()=>server.close())
  const {Geography}=await server.ssrLoadModule('/src/geo.ts')
  const {kuStreamSections,kuStreamWaterLevel}=await server.ssrLoadModule('/src/ku-jeongneung-stream-layout.ts')
  const geo=new Geography(JSON.parse(readFileSync(new URL('../public/world/korea-university.json',import.meta.url),'utf8')))
  const crossing=kuStreamWaterLevel(283.5,-171.7)
  assert.ok(Math.abs(crossing-15.52)<.01)
  for (const section of kuStreamSections.filter(({z})=>z>-375 && z<425)) {
    const {west,east,z,water,x}=section
    const center=(west+east)*.5
    assert.ok(Math.abs(geo.meshHeight(center,z)-(water-.35))<.001)
    assert.equal(geo.isWater(center,z),true)
    assert.equal(geo.walkHeight(center,z,water),undefined)
    assert.equal(geo.isWater(x[0]-.08,z),false)
    assert.ok(Math.abs(geo.meshHeight(x[0],z)-geo.rawHeight(x[0],z))<.001)
  }
  const path=geo.meshHeight(321.8,-204)
  assert.equal(geo.isWater(321.8,-204),false)
  assert.equal(geo.walkHeight(321.8,-204,path),path)
})

test('Jongam-ro station shops are enterable and their equipment stays solid', async context => {
  const server=await createServer({
    configFile:false,optimizeDeps:{noDiscovery:true},
    server:{middlewareMode:true,ws:false,watch:null},appType:'custom',
  })
  context.after(()=>server.close())
  const {Geography}=await server.ssrLoadModule('/src/geo.ts')
  const {StreetMotion}=await server.ssrLoadModule('/src/street-motion.ts')
  const {streetLamps}=await server.ssrLoadModule('/src/street-lamps.ts')
  const {jongamGs,jongamRuru,jongamCornerPoint:point}=await import('../src/ku-jongam-corner-layout.ts')
  const data=JSON.parse(readFileSync(new URL('../public/world/korea-university.json',import.meta.url),'utf8'))
  const geo=new Geography(data), motion=new StreetMotion(geo,streetLamps(geo))
  for(const store of [jongamGs,jongamRuru]) {
    const start=point(store,store.door,-3.45), end=point(store,store.door,5)
    const angle=Math.atan2(end[0]-start[0],end[1]-start[1])
    const pose=motion.place(...start,geo.meshHeight(...start),angle,'walk')
    assert.ok(pose)
    const entered=motion.move({...pose,angle},8.45,0,'walk')
    assert.equal(entered.blocked,false)
    assert.ok(Math.hypot(entered.x-end[0],entered.z-end[1])<.02)
    assert.equal(entered.y,store.front.base)
    const returned=motion.move(entered,-8.45,0,'walk')
    assert.equal(returned.blocked,false)
    assert.ok(Math.hypot(returned.x-start[0],returned.z-start[1])<.02)
  }
  for(const [store,u,d] of [[jongamGs,1.06,-1.32],[jongamGs,2,4.2],[jongamRuru,1,-1.21],[jongamRuru,1.24,3.29]]) {
    assert.equal(geo.hitsBuilding(...point(store,u,d),store.front.base,.22,1.8),true)
  }
})

test('Wolgok-ro 10-gil follows the surveyed low grade along the river',async context=>{
  const server=await createServer({
    configFile:false,optimizeDeps:{noDiscovery:true},
    server:{middlewareMode:true,ws:false,watch:null},appType:'custom',
  })
  context.after(()=>server.close())
  const {Geography}=await server.ssrLoadModule('/src/geo.ts')
  const data=JSON.parse(readFileSync(new URL('../public/world/korea-university.json',import.meta.url),'utf8'))
  const geo=new Geography(data)
  const road=geo.segments.filter(s=>s.road[5]==='월곡로10길' && s.az>=-401 && s.bz<=-193)
  assert.ok(road.length>15)
  const heights=road.flatMap(segment=>[segment.ay,segment.by])
  assert.ok(Math.max(...heights)-Math.min(...heights)<.27)
  for(const s of road) assert.ok(Math.abs(s.ay-s.by)/s.length<.014)
  assert.ok(Math.abs(geo.rawHeight(60,-170)-geo.meshHeight(60,-170))<.00001)
})

test('Korea University exit 1 connects to the upper business-school road by stairs and ramp', async context => {
  const server=await createServer({
    configFile:false,optimizeDeps:{noDiscovery:true},
    server:{middlewareMode:true,ws:false,watch:null},appType:'custom',
  })
  context.after(()=>server.close())
  const {Geography}=await server.ssrLoadModule('/src/geo.ts')
  const {StreetMotion}=await server.ssrLoadModule('/src/street-motion.ts')
  const {streetLamps}=await server.ssrLoadModule('/src/street-lamps.ts')
  const {
    exitOnePassagePoint:point, exitOnePassage:{run,division}, exitOneLowerLink, exitOneLevels, exitOneRouteView,exitOneTerraceOpening,
  }=await import('../src/ku-exit-one-approach-layout.ts')
  const data=JSON.parse(readFileSync(new URL('../public/world/korea-university.json',import.meta.url),'utf8'))
  const geo=new Geography(data),motion=new StreetMotion(geo,streetLamps(geo))
  const terrain=(x,z)=>geo.meshHeight(x,z),levels=exitOneLevels(terrain)
  for(const across of [-.75,2.20]) {
    const waypoints=[...exitOneLowerLink.slice(1,-1),point(run+.35,across),point(-.21,across),[-40.85,37.65],[-38.58,34.85]]
    let [x,z]=exitOneRouteView
    let y=geo.surfaceHeight(x,z,terrain(x,z))
    for(const [tx,tz] of waypoints) {
      const distance=Math.hypot(tx-x,tz-z)
      const angle=Math.atan2(tx-x,tz-z)
      const next=motion.move({x,y,z,angle},distance,0,'walk')
      assert.ok(Math.hypot(next.x-tx,next.z-tz)<.03)
      x=next.x
      y=next.y
      z=next.z
    }
    assert.ok(y>=levels.top-.10)
  }
  const center=point(run/2,-.8), middleRail=point(run/2,division)
  assert.ok(exitOneTerraceOpening.planes.every(([nx,nz,c])=>nx*center[0]+nz*center[1]>c))
  const y=geo.surfaceHeight(...center,terrain(...center))
  assert.equal(motion.place(...center,y,1.26,'drive'),undefined)
  assert.equal(geo.hitsBuilding(...middleRail,y,.22,1.8),true)
})

test('Jongam Bridge joins Hoegi-ro and passes beneath both graded expressway decks',async context=>{
  const server=await createServer({
    configFile:false,optimizeDeps:{noDiscovery:true},
    server:{middlewareMode:true,ws:false,watch:null},appType:'custom',
  })
  context.after(()=>server.close())
  const {Geography}=await server.ssrLoadModule('/src/geo.ts')
  const {kuExpresswaySoffitDepth}=await server.ssrLoadModule('/src/ku-road-elevations.ts')
  const data=JSON.parse(readFileSync(new URL('../public/world/korea-university.json',import.meta.url),'utf8'))
  const geo=new Geography(data)
  const lower=geo.segments.filter(s=>s.road[5]==='회기로' && s.road[3]===1 && s.ax>260 && s.az<-166 && s.az>-178)
  assert.ok(lower.length>4)
  const first=lower[0],last=lower.at(-1)
  assert.ok(Math.abs(first.ay-(geo.meshHeight(first.ax,first.az)+.11))<.03)
  assert.ok(Math.abs(last.by-(geo.meshHeight(last.bx,last.bz)+.11))<.03)
  const pavement=Math.max(...lower.flatMap(s=>[s.ay,s.by]))+.065
  const upper=geo.segments.filter(s=>s.road[5]==='내부순환로')
  assert.ok(upper.length>200)
  for(const s of upper) {
    assert.ok(Math.abs(s.ay-s.by)/s.length<.012)
    const centerX=(s.ax+s.bx)*.5,centerZ=(s.az+s.bz)*.5
    const soffit=(s.ay+s.by)*.5-kuExpresswaySoffitDepth
    assert.ok(soffit>geo.meshHeight(centerX,centerZ)+3)
    if (Math.min(s.az,s.bz)<-166 && Math.max(s.az,s.bz)>-177) {
      assert.ok(Math.min(s.ay,s.by)-kuExpresswaySoffitDepth-pavement>=4.5)
    }
  }
})

test('LG-POSCO west vestibule leads from the red sidewalk to the lounge steps', async context => {
  const server=await createServer({
    configFile:false,optimizeDeps:{noDiscovery:true},
    server:{middlewareMode:true,ws:false,watch:null},appType:'custom',
  })
  context.after(()=>server.close())
  const {Geography}=await server.ssrLoadModule('/src/geo.ts')
  const {StreetMotion}=await server.ssrLoadModule('/src/street-motion.ts')
  const {streetLamps}=await server.ssrLoadModule('/src/street-lamps.ts')
  const {poscoWestDoor:door,poscoWestPoint:point,poscoWestPortal:portal,poscoWestFacade,poscoWestBikes,poscoWestTrees}=
    await import('../src/ku-posco-west-layout.ts')
  const data=JSON.parse(readFileSync(new URL('../public/world/korea-university.json',import.meta.url),'utf8'))
  const geo=new Geography(data),motion=new StreetMotion(geo,streetLamps(geo))
  assert.equal(poscoWestFacade(-34.5,12.1,-23.6,22.7),'portal')
  assert.equal(poscoWestFacade(-48.6,-1.5,-34.5,12.1),'wing')
  for(const {u,d} of poscoWestBikes) {
    const [x,z]=point(u,d)
    assert.equal(geo.hitsBuilding(x,z,geo.meshHeight(x,z)+.25,.19,1.8),true)
    assert.equal(geo.walkable(x,z),false)
  }
  for(const [x,z] of poscoWestTrees) assert.ok(Math.hypot(x-point(door,0)[0],z-point(door,0)[1])>3)
  const start=point(door,-3.6), end=point(door,2.5)
  const pose={x:start[0],z:start[1],y:geo.walkHeight(...start,geo.meshHeight(...start)),
    angle:Math.atan2(end[0]-start[0],end[1]-start[1])}
  const reached=motion.move(pose,6.1,0,'walk')
  assert.ok(Math.hypot(reached.x-end[0],reached.z-end[1])<.02)
  assert.equal(reached.y,portal.floor)
  const stairs=motion.move(reached,1.1,0,'walk')
  assert.equal(stairs.blocked,false)
  assert.ok(stairs.y>portal.floor)
  assert.equal(geo.hitsBuilding(...point(door+1.13,portal.depth-.12),portal.floor,.22,1.8),true)
  assert.equal(geo.hitsBuilding(...point(portal.right+.62,.29),portal.floor,.22,1.8),true)
})


test('Jongam Bridge carries both sidewalks at road level and keeps the rail lines solid',async context=>{
  const server=await createServer({
    configFile:false,optimizeDeps:{noDiscovery:true},
    server:{middlewareMode:true,ws:false,watch:null},appType:'custom',
  })
  context.after(()=>server.close())
  const {Geography}=await server.ssrLoadModule('/src/geo.ts')
  const {StreetMotion}=await server.ssrLoadModule('/src/street-motion.ts')
  const {kuJongamRoadHeight}=await server.ssrLoadModule('/src/ku-road-elevations.ts')
  const {jongamBridgeAxis,jongamBridgeBarrier,jongamBridgeRail,jongamBridgeWalks,jongamBridgeWalkLift}=
    await server.ssrLoadModule('/src/ku-jongam-bridge-layout.ts')
  const data=JSON.parse(readFileSync(new URL('../public/world/korea-university.json',import.meta.url),'utf8'))
  const geo=new Geography(data)
  const motion=new StreetMotion(geo,[])
  for (const {side,start,end} of jongamBridgeWalks) {
    const x=292,z=jongamBridgeAxis(x)+side*10.12
    const height=kuJongamRoadHeight(x)+jongamBridgeWalkLift
    assert.equal(geo.surfaceHeight(x,z,21),height)
    assert.ok(motion.place(x,z,height,Math.PI*.5,'walk'))
    for (let px=start+.8;px<end-.8;px+=.5) {
      const pz=jongamBridgeAxis(px)+side*10.12
      assert.ok(Math.abs(geo.walkHeight(px,pz,height)-height)<.16)
    }
    for (const offset of [jongamBridgeBarrier,jongamBridgeRail]) {
      const railZ=jongamBridgeAxis(x)+side*offset
      assert.equal(geo.hitsBuilding(x,railZ,height,.2,1.8),true)
      assert.equal(geo.hitsBuilding(x,railZ,height-2.9,.2,1.8),false)
    }
    const access=jongamBridgeAxis(end+1.5)+side*10.12
    assert.ok(Math.abs(geo.walkHeight(end+1.5,access,height)-height)<.6)
  }
})

test('Centennial Hall uses three distinct entrance stairs and solid arcade piers', async context => {
  const server=await createServer({
    configFile:false,optimizeDeps:{noDiscovery:true},
    server:{middlewareMode:true,ws:false,watch:null},appType:'custom',
  })
  context.after(()=>server.close())
  const {Geography}=await server.ssrLoadModule('/src/geo.ts')
  const {StreetMotion}=await server.ssrLoadModule('/src/street-motion.ts')
  const {streetLamps}=await server.ssrLoadModule('/src/street-lamps.ts')
  const {centennialEntrances,centennialArcades,centennialOpenings,centennialPoint:point,centennialStepY,centennialCourt,centennialBrickLift}=
    await import('../src/ku-centennial-layout.ts')
  const data=JSON.parse(readFileSync(new URL('../public/world/korea-university.json',import.meta.url),'utf8'))
  const geo=new Geography(data),motion=new StreetMotion(geo,streetLamps(geo))
  const walk=(start,end)=>{
    const angle=Math.atan2(end[0]-start[0],end[1]-start[1])
    const pose=motion.place(...start,geo.meshHeight(...start),angle,'walk')
    assert.ok(pose)
    const reached=motion.move({...pose,angle},Math.hypot(end[0]-start[0],end[1]-start[1]),0,'walk')
    assert.ok(Math.hypot(reached.x-end[0],reached.z-end[1])<.02)
    return reached
  }
  // From the gate-side corner to the entrance the brick apron is a
  // single level, including the outer edge where the DEM used to dip.
  const front=centennialEntrances[0]
  for(const [x,z] of centennialCourt)
    assert.ok(Math.abs(geo.meshHeight(x,z)+centennialBrickLift-front.landing)<.001)
  for(const depth of [-5,-9]){
    for(let u=1;u<=30;u++){
      const [x,z]=point(front,u,depth)
      const y=geo.walkHeight(x,z,front.landing)
      assert.ok(Math.abs(y-front.landing)<.015,'terrace '+[u,depth,y])
    }
    const a=point(front,1,depth),b=point(front,30,depth)
    walk(a,b)
    walk(b,a)
  }
  for(const [i,entry] of centennialEntrances.entries()) {
    const [x,z]=point(entry,entry.u,-entry.apron*.5)
    assert.ok(centennialOpenings[i].planes.every(([nx,nz,c])=>nx*x+nz*z>c))
    assert.equal(centennialStepY(entry,-entry.apron),entry.landing)
    assert.equal(centennialStepY(entry,0),entry.floor)
    const reached=walk(point(entry,entry.u,-entry.apron-2),point(entry,entry.u,2.75))
    assert.equal(reached.y,entry.floor)
    assert.equal(motion.move(reached,.65,0,'walk').blocked,true)
    assert.equal(geo.hitsBuilding(...point(entry,entry.u+entry.span/2+.27,-1),entry.floor,.22,1.8),true)
  }
  for(const arcade of centennialArcades) {
    const u=arcade.from+(arcade.to-arcade.from)/(arcade.bays*2)
    walk(point(arcade,u,-2.30),point(arcade,u,1.44))
    const pier=point(arcade,arcade.from,0)
    assert.equal(geo.hitsBuilding(...pier,geo.meshHeight(...pier),.22,1.8),true)
  }
})


test('the Political Science rear gate connects the alley to campus through three granite steps', async context=>{
  const server=await createServer({
    configFile:false,optimizeDeps:{noDiscovery:true},
    server:{middlewareMode:true,ws:false,watch:null},appType:'custom',
  })
  context.after(()=>server.close())
  const {Geography}=await server.ssrLoadModule('/src/geo.ts')
  const {StreetMotion}=await server.ssrLoadModule('/src/street-motion.ts')
  const {politicalGatePoint:point,politicalGateDatum,politicalGateSteps,politicalGatePiers,politicalGateHoops,
    politicalGateLamp,politicalGatePole,gateBoardU,gateBoardStart,gateBoardEnd,nearGateNotices}=
    await import('../src/ku-political-gate-layout.ts')
  const data=JSON.parse(readFileSync(new URL('../public/world/korea-university.json',import.meta.url),'utf8'))
  const geo=new Geography(data),motion=new StreetMotion(geo,[])
  const ground=(x,z)=>geo.meshHeight(x,z)
  const datum=politicalGateDatum(ground)
  const start=point(-.65,-2.5),end=point(-.65,4.2)
  const angle=Math.atan2(end[0]-start[0],end[1]-start[1])
  const startPose={x:start[0],z:start[1],y:ground(...start),angle}
  const destination=motion.move(startPose,6.7,0,'walk')
  assert.ok(Math.hypot(destination.x-end[0],destination.z-end[1])<.04)
  assert.ok(destination.y>startPose.y+.55)
  for (const {near,far,rise} of politicalGateSteps) {
    const tread=point(-.65,(near+far)*.5)
    assert.ok(Math.abs(geo.walkHeight(...tread,datum)-datum-rise)<1e-8)
    assert.equal(motion.place(...tread,datum,angle,'drive'),undefined)
  }
  for (const u of politicalGatePiers) {
    const pier=point(u,1.53)
    assert.ok(geo.hitsBuilding(...pier,ground(...pier),.22,1.8))
  }
  for(const pole of [politicalGateLamp,politicalGatePole]){
    const position=point(...pole)
    assert.ok(geo.hitsBuilding(...position,ground(...position),.19,1.8))
  }
  for(let depth=gateBoardStart+.1;depth<=gateBoardEnd;depth+=.2){
    const u=gateBoardU(depth)
    const board=point(u+.14,depth),path=point(u+.83,depth)
    assert.equal(nearGateNotices(...path),true)
    assert.equal(nearGateNotices(...point(u-.45,depth)),false,'behind notices')
    assert.equal(nearGateNotices(...point(u+4,depth)),false,'across the lane')
    assert.ok(geo.hitsBuilding(...board,ground(...board),.19,1.8),'notice board at '+depth)
    assert.equal(geo.hitsBuilding(...path,ground(...path),.19,1.8),false,'path at '+depth)
  }
  for (const u of politicalGateHoops) {
    assert.ok(geo.hitsBuilding(...point(u,2.2),datum+.44,.22,1.8))
  }
})
test('Dakjang has an open court gate, solid fence, and graded parking mouth', async context => {
  const server=await createServer({
    configFile:false,optimizeDeps:{noDiscovery:true},
    server:{middlewareMode:true,ws:false,watch:null},appType:'custom',
  })
  context.after(()=>server.close())
  const {Geography}=await server.ssrLoadModule('/src/geo.ts')
  const {StreetMotion}=await server.ssrLoadModule('/src/street-motion.ts')
  const {streetLamps}=await server.ssrLoadModule('/src/street-lamps.ts')
  const {dakjang,dakjangHoops,dakjangExit,dakjangExitOpening,dakjangPoint:point}=await import('../src/ku-dakjang-layout.ts')
  const data=JSON.parse(readFileSync(new URL('../public/world/korea-university.json',import.meta.url),'utf8'))
  const geo=new Geography(data),motion=new StreetMotion(geo,streetLamps(geo))
  const u=(dakjang.gateLeft+dakjang.gateRight)*.5
  const start=point(u,-2),inside=point(u,4.6)
  const angle=Math.atan2(inside[0]-start[0],inside[1]-start[1])
  const pose=motion.place(...start,geo.meshHeight(...start),angle,'walk')
  assert.ok(pose)
  const reached=motion.move({...pose,angle},6.6,0,'walk')
  assert.ok(Math.hypot(reached.x-inside[0],reached.z-inside[1])<.025)
  assert.ok(Math.abs(reached.y-geo.meshHeight(...inside)-dakjang.lift)<.02)
  const rampCenter=(dakjangExit.left+dakjangExit.right)*.5
  const rampStart=point(rampCenter,1.4),rampEnd=point(rampCenter,9)
  assert.ok(dakjangExitOpening.planes.every(([nx,nz,c])=>nx*rampEnd[0]+nz*rampEnd[1]>c))
  const startY=geo.surfaceHeight(...rampStart,geo.meshHeight(...rampStart))
  const endY=geo.surfaceHeight(...rampEnd,startY)
  assert.ok(startY-endY>1)
  assert.equal(geo.hitsBuilding(...point(rampCenter,dakjangExit.far),endY,.22,1.8),true)
  const returned=motion.move({...reached,angle:angle+Math.PI},6.6,0,'walk')
  assert.ok(Math.hypot(returned.x-start[0],returned.z-start[1])<.025)
  for(const [fenceU,fenceD] of [[17,0],[0,12],[16,dakjang.depth],...dakjangHoops.map(hoop=>[hoop.u,hoop.d])]) {
    const at=point(fenceU,fenceD)
    assert.equal(geo.hitsBuilding(...at,geo.meshHeight(...at)+dakjang.lift,.22,1.8),true)
  }
})


test('CU Anam Station has a walkable entrance, solid shelves, and room in the alley',async context=>{
  const server=await createServer({
    configFile:false,optimizeDeps:{noDiscovery:true},
    server:{middlewareMode:true,ws:false,watch:null},appType:'custom',
  })
  context.after(()=>server.close())
  const {Geography}=await server.ssrLoadModule('/src/geo.ts')
  const {StreetMotion}=await server.ssrLoadModule('/src/street-motion.ts')
  const {politicalCuPoint:point,politicalCuBase,politicalCuPlan,politicalCuAlleyPoint,politicalCuRail,politicalBankName,politicalCuName}=
    await server.ssrLoadModule('/src/ku-political-lane-layout.ts')
  const data=JSON.parse(readFileSync(new URL('../public/world/korea-university.json',import.meta.url),'utf8'))
  const geo=new Geography(data),motion=new StreetMotion(geo,[])
  const ground=(x,z)=>geo.meshHeight(x,z)
  const floor=politicalCuBase(ground)+politicalCuPlan.floor
  const street=point(9.95,-2.1),inside=point(9.95,2.35)
  const angle=Math.atan2(inside[0]-street[0],inside[1]-street[1])
  const reached=motion.move({x:street[0],z:street[1],y:ground(...street),angle},4.45,0,'walk')
  assert.ok(Math.hypot(reached.x-inside[0],reached.z-inside[1])<.02)
  assert.ok(Math.abs(reached.y-floor)<.027)
  assert.ok(geo.hitsBuilding(...point(7.71,2.35),floor,.22,1.8))
  assert.ok(geo.hitsBuilding(...point(11.99,1.15),floor,.22,1.8))
  const cooler=politicalCuAlleyPoint(3.05,.51)
  assert.ok(geo.hitsBuilding(...cooler,ground(...cooler),.22,1.8))
  const road=politicalCuAlleyPoint(3.05,3.08)
  assert.ok(motion.place(...road,ground(...road),angle,'walk'))
  const railing=point((politicalCuRail.start+politicalCuRail.end)*.5,politicalCuRail.depth)
  assert.ok(geo.hitsBuilding(...railing,ground(...railing),.22,1.8))
  for (const name of [politicalCuName,politicalBankName]) {
    assert.equal(geo.data.buildings.filter(building=>building[4]===name).length,1)
  }
})

test('New Law Hall stairs carry walkers onto the upper path and block driving and rail crossings', async context=>{
  const server=await createServer({
    configFile:false,optimizeDeps:{noDiscovery:true},
    server:{middlewareMode:true,ws:false,watch:null},appType:'custom',
  })
  context.after(()=>server.close())
  const {Geography}=await server.ssrLoadModule('/src/geo.ts')
  const {StreetMotion}=await server.ssrLoadModule('/src/street-motion.ts')
  const {newLawStairPoint:point,newLawStairDatum,newLawStairHalf,newLawStairOpening,newLawFullRise,newLawStairView}=
    await import('../src/ku-new-law-stairs-layout.ts')
  const data=JSON.parse(readFileSync(new URL('../public/world/korea-university.json',import.meta.url),'utf8'))
  const geo=new Geography(data),motion=new StreetMotion(geo,[])
  const ground=(x,z)=>geo.meshHeight(x,z)
  const [x,z,angle]=newLawStairView
  const start=motion.place(x,z,ground(x,z),angle,'walk')
  assert.ok(start)
  const distance=15.55
  const top=motion.move({...start,angle},distance,0,'walk')
  assert.ok(Math.hypot(top.x-x,top.z-z)>distance-.03)
  assert.ok(Math.abs(top.y-newLawStairDatum(ground)-newLawFullRise)<.02)
  const back=motion.move({...top,angle:angle+Math.PI},distance,0,'walk')
  assert.ok(Math.hypot(back.x-x,back.z-z)<.04)
  const path=point(-.28,19.85)
  const connected=motion.move(top,9.75,0,'walk')
  assert.ok(Math.hypot(connected.x-path[0],connected.z-path[1])<.05)
  assert.ok(Math.abs(connected.y-ground(...path))<.20)
  const tread=point(0,6)
  assert.ok(newLawStairOpening.planes.every(([nx,nz,c])=>nx*tread[0]+nz*tread[1]>c))
  assert.equal(motion.place(...tread,ground(...tread),angle,'drive'),undefined)
  for (const side of [-1,1]) {
    const rail=point(side*newLawStairHalf,6)
    assert.ok(geo.hitsBuilding(...rail,geo.walkHeight(...tread,top.y),.22,1.8))
  }
})

test('SK Future Hall permits walking under the arch up to its closed glass doors', async context => {
  const server=await createServer({
    configFile:false,optimizeDeps:{noDiscovery:true},
    server:{middlewareMode:true,ws:false,watch:null},appType:'custom',
  })
  context.after(()=>server.close())
  const {Geography}=await server.ssrLoadModule('/src/geo.ts')
  const {StreetMotion}=await server.ssrLoadModule('/src/street-motion.ts')
  const {streetLamps}=await server.ssrLoadModule('/src/street-lamps.ts')
  const {kuFutureDoorCenter:center,kuFutureFrontPoint:point,kuFutureDoorDepth,kuFuturePortalHalf}=await import('../src/ku-future-front-layout.ts')
  const data=JSON.parse(readFileSync(new URL('../public/world/korea-university.json',import.meta.url),'utf8'))
  const geo=new Geography(data),motion=new StreetMotion(geo,streetLamps(geo))
  const start=point(center,4.10), landing=point(center,-1.03)
  const angle=Math.atan2(landing[0]-start[0],landing[1]-start[1])
  const pose=motion.place(...start,geo.meshHeight(...start),angle,'walk')
  assert.ok(pose)
  const joined=motion.move({...pose,angle},Math.hypot(landing[0]-start[0],landing[1]-start[1]),0,'walk')
  assert.ok(Math.hypot(joined.x-landing[0],joined.z-landing[1])<.02)
  const blocked=motion.move(joined,1.45,0,'walk')
  assert.equal(blocked.blocked,true)
  assert.ok(Math.hypot(blocked.x-landing[0],blocked.z-landing[1])<Math.abs(kuFutureDoorDepth+1.03))
  assert.equal(geo.hitsBuilding(...point(center-kuFuturePortalHalf,-.30),joined.y,.22,1.8),true)
  const planter=point(center+5,1.2)
  assert.equal(geo.hitsBuilding(...planter,geo.meshHeight(...planter),.22,1.8),true)
})

test('the two shops by the Political Science gate retain their walkable entrances and solid fixtures',async context=>{
  const server=await createServer({
    configFile:false,optimizeDeps:{noDiscovery:true},
    server:{middlewareMode:true,ws:false,watch:null},appType:'custom',
  })
  context.after(()=>server.close())
  const {Geography}=await server.ssrLoadModule('/src/geo.ts')
  const {StreetMotion}=await server.ssrLoadModule('/src/street-motion.ts')
  const {politicalFlower,politicalFlowerBuckets,politicalGacha}=
    await server.ssrLoadModule('/src/ku-political-gate-shops-layout.ts')
  const {politicalGatePoint}=await server.ssrLoadModule('/src/ku-political-gate-layout.ts')
  const data=JSON.parse(readFileSync(new URL('../public/world/korea-university.json',import.meta.url),'utf8'))
  const geo=new Geography(data),motion=new StreetMotion(geo,[])
  const ground=(x,z)=>geo.meshHeight(x,z)
  for (const shop of [politicalFlower,politicalGacha]) {
    const [x,z,angle]=shop.view
    const y=ground(x,z)
    const entered=motion.move({x,z,y,angle},4.5,0,'walk')
    assert.ok(entered.travelled>4.48,shop.name)
    assert.ok(Math.abs(entered.y-shop.base(ground)-shop.plan.floor)<.025,shop.name)
    const exited=motion.move(entered,-4.5,0,'walk')
    assert.ok(Math.hypot(exited.x-x,exited.z-z)<.018,shop.name)
    for (const {left,right,near,far} of shop.plan.obstacles) {
      assert.equal(geo.hitsBuilding(...shop.point((left+right)*.5,(near+far)*.5),entered.y,.22,1.8),true)
    }
  }
  const leaf=politicalFlower.point(politicalFlower.plan.doorRight-.07,1.05)
  assert.equal(geo.hitsBuilding(...leaf,politicalFlower.base(ground)+politicalFlower.plan.floor,.12,1.8),true)
  const [u,d]=politicalFlowerBuckets[0],pot=politicalFlower.point(u,d)
  assert.equal(geo.hitsBuilding(...pot,ground(...pot),.22,1.8),true)
  for (const depth of [2.2,4.5,8.8,13.5]) {
    const crossing=politicalGatePoint(-.52,depth)
    assert.ok(motion.place(...crossing,ground(...crossing),2.3,'walk'))
  }
})

test('Haesong has a public lobby and a walkable sunken court below the cantilever',async context=>{
  const server=await createServer({
    configFile:false,optimizeDeps:{noDiscovery:true},
    server:{middlewareMode:true,ws:false,watch:null},appType:'custom',
  })
  context.after(()=>server.close())
  const {Geography}=await server.ssrLoadModule('/src/geo.ts')
  const {StreetMotion}=await server.ssrLoadModule('/src/street-motion.ts')
  const {haesong,haesongPoint:point,haesongDatum,haesongCuts,haesongLobbyFixtures}=
    await import('../src/ku-haesong-layout.ts')
  const data=JSON.parse(readFileSync(new URL('../public/world/korea-university.json',import.meta.url),'utf8'))
  const geo=new Geography(data),motion=new StreetMotion(geo,[])
  const ground=(x,z)=>geo.meshHeight(x,z),base=haesongDatum(ground)
  const start=point(30.15,12.6),bottom=point(30.15,-.38)
  const across=point(6,-.38)
  const walk=(from,to,previous)=>{
    const angle=Math.atan2(to[0]-from[0],to[1]-from[1])
    const pose=motion.place(...from,previous,angle,'walk')
    assert.ok(pose)
    const result=motion.move({...pose,angle},Math.hypot(to[0]-from[0],to[1]-from[1]),0,'walk')
    assert.ok(Math.hypot(result.x-to[0],result.z-to[1])<.05,JSON.stringify(result))
    return result
  }
  assert.ok(Math.abs(walk(start,bottom,base).y-base+haesong.courtDrop)<.02)
  assert.ok(Math.abs(walk(bottom,across,base-haesong.courtDrop).y-base+haesong.courtDrop)<.02)
  assert.ok(Math.abs(walk(bottom,start,base-haesong.courtDrop).y-base)<.02)
  assert.ok(haesongCuts[0].planes.every(([nx,nz,c])=>nx*across[0]+nz*across[1]>c))
  assert.ok(haesongCuts[1].planes.every(([nx,nz,c])=>nx*bottom[0]+nz*bottom[1]>c))
  assert.equal(motion.place(...bottom,base-haesong.courtDrop,0,'drive'),undefined)
  const retaining=point(14,haesong.courtNear)
  assert.equal(geo.hitsBuilding(...retaining,base-haesong.courtDrop,.22,1.8),true)
  const solidGlazing=point(haesong.lowerRight,haesong.door+2.1)
  assert.equal(geo.hitsBuilding(...solidGlazing,base,.22,1.8),true)
  const entry=point(35.4,haesong.door),lobby=point(24.0,haesong.door)
  assert.ok(Math.abs(walk(entry,lobby,base).y-base)<.02)
  const [l,r,a,b]=haesongLobbyFixtures[0]
  assert.equal(geo.hitsBuilding(...point((l+r)/2,(a+b)/2),base,.22,1.8),true)
})

test('Jayu Maru joins Democracy Plaza with four treads and keeps the back passage open', async context => {
  const server=await createServer({
    configFile:false,optimizeDeps:{noDiscovery:true},
    server:{middlewareMode:true,ws:false,watch:null},appType:'custom',
  })
  context.after(()=>server.close())
  const {Geography}=await server.ssrLoadModule('/src/geo.ts')
  const {StreetMotion}=await server.ssrLoadModule('/src/street-motion.ts')
  const {jayuBack,jayuChairs,jayuCafeTables,jayuStepSeats,jayuDatum,jayuPlanters,jayuPoint:point,jayuTreads}=await import('../src/ku-jayu-maru-layout.ts')
  const world=JSON.parse(readFileSync(new URL('../public/world/korea-university.json',import.meta.url),'utf8'))
  const geo=new Geography(world), motion=new StreetMotion(geo,[])
  const ground=(x,z)=>geo.meshHeight(x,z)
  const start=point(0,-1.60), finish=point(0,jayuBack+.38)
  const angle=Math.atan2(finish[0]-start[0],finish[1]-start[1])
  const pos=motion.place(...start,ground(...start),angle,'walk')
  assert.ok(pos)
  const end=motion.move({...pos,angle},Math.hypot(finish[0]-start[0],finish[1]-start[1]),0,'walk')
  assert.ok(Math.hypot(end.x-finish[0],end.z-finish[1])<.025)
  const base=jayuDatum(0,ground)
  for (const {near,far,rise} of jayuTreads) {
    assert.ok(Math.abs(geo.walkHeight(...point(0,(near+far)*.5),base)-base-rise)<.001)
  }
  assert.equal(motion.place(...point(0,4.5),base+.64,angle,'drive'),undefined)
  const down=motion.move({...end,angle:angle+Math.PI},Math.hypot(finish[0]-start[0],finish[1]-start[1]),0,'walk')
  assert.ok(Math.hypot(down.x-start[0],down.z-start[1])<.025)
  for(const {u,d,rise,drop,turn} of jayuStepSeats){
    const y=jayuDatum(u,ground)+rise
    assert.ok(geo.hitsBuilding(...point(u,d),y,.22,1.8))
    assert.ok(geo.hitsBuilding(...point(u+.49*Math.sin(turn),d-.49*Math.cos(turn)),y-drop,.22,1.8))
    assert.ok(Math.abs(geo.surfaceHeight(...point(u,d-.49),y)-y+drop)<.001)
    assert.equal(geo.walkHeight(...point(u,d-.49),y),undefined)
  }
  for(const [index,chairs] of jayuChairs.entries()){
    const [u,d]=jayuCafeTables[index]
    for(const seat of chairs){
      const [x,z]=point(seat.u,seat.d)
      assert.ok(geo.hitsBuilding(x,z,jayuDatum(seat.u,ground)+.64,.22,1.8))
      const angle=Math.atan2(u-seat.u,seat.d-d)
      assert.ok(Math.abs(angle-seat.turn)<.001)
    }
  }
  const rail=point(-9,jayuBack)
  assert.ok(geo.hitsBuilding(...rail,base+.64,.22,1.8))
  const planter=point(...jayuPlanters[0])
  assert.ok(geo.hitsBuilding(...planter,base+.64,.22,1.8))
})

test('the old library tower has two walkable pointed portals but solid surrounding granite',async context=>{
  const server=await createServer({
    configFile:false,optimizeDeps:{noDiscovery:true},
    server:{middlewareMode:true,ws:false,watch:null},appType:'custom',
  })
  context.after(()=>server.close())
  const {Geography}=await server.ssrLoadModule('/src/geo.ts')
  const {StreetMotion}=await server.ssrLoadModule('/src/street-motion.ts')
  const {graduateLibraryPoint:point,graduateLibraryDatum,graduatePortals,graduatePorch}=
    await import('../src/ku-graduate-library-layout.ts')
  const data=JSON.parse(readFileSync(new URL('../public/world/korea-university.json',import.meta.url),'utf8'))
  const geo=new Geography(data),motion=new StreetMotion(geo,[])
  const ground=(x,z)=>geo.meshHeight(x,z),floor=graduateLibraryDatum(ground)
  const front=point(graduatePortals.front,-4.1),side=point(6.0,graduatePortals.side)
  const crossing=point(graduatePortals.front,graduatePortals.side)
  const walk=(from,to,previous)=>{
    const angle=Math.atan2(to[0]-from[0],to[1]-from[1])
    const pose=motion.place(...from,previous,angle,'walk')
    assert.ok(pose)
    const result=motion.move({...pose,angle},Math.hypot(to[0]-from[0],to[1]-from[1]),0,'walk')
    assert.ok(Math.hypot(result.x-to[0],result.z-to[1])<.05,JSON.stringify(result))
    return result
  }
  assert.ok(Math.abs(walk(front,crossing,ground(...front)).y-floor)<.01)
  assert.ok(Math.abs(walk(side,crossing,ground(...side)).y-floor)<.01)
  assert.ok(Math.abs(walk(crossing,side,floor).y-ground(...side))<.12)
  for(const pier of [point(0,0),point(graduatePorch.right,7.42),point(-3.9,graduatePorch.back+.34)]) {
    assert.equal(geo.hitsBuilding(...pier,floor,.22,1.8),true)
  }
})

test('the KU main gate keeps all three passages open and blocks its piers and folded leaves', async context => {
  const server=await createServer({
    configFile:false,optimizeDeps:{noDiscovery:true},
    server:{middlewareMode:true,ws:false,watch:null},appType:'custom',
  })
  context.after(()=>server.close())
  const {Geography}=await server.ssrLoadModule('/src/geo.ts')
  const {StreetMotion}=await server.ssrLoadModule('/src/street-motion.ts')
  const {campusGateLeaves,campusGatePiers,campusWorld:point,campusHeading}=await import('../src/ku-campus-layout.ts')
  const world=JSON.parse(readFileSync(new URL('../public/world/korea-university.json',import.meta.url),'utf8'))
  const geo=new Geography(world), motion=new StreetMotion(geo,[])
  for (const u of [-7.375,0,7.375]) {
    const start=point(u,-2.8),end=point(u,4.2)
    const pose=motion.place(...start,geo.meshHeight(...start),campusHeading,'walk')
    assert.ok(pose)
    const reached=motion.move({...pose,angle:campusHeading},7,0,'walk')
    assert.ok(Math.hypot(reached.x-end[0],reached.z-end[1])<.025)
  }
  const barriers=[...campusGatePiers.map(u=>point(u,0)),...campusGateLeaves.map(({u,near,length})=>point(u,near+length*.62))]
  for (const barrier of barriers) {
    assert.ok(geo.hitsBuilding(...barrier,geo.meshHeight(...barrier)+.286,.22,1.8))
  }
})

test('Alumni Hall connects its Jongam-ro forecourt to an open glass entrance',async context=>{
  const server=await createServer({
    configFile:false,optimizeDeps:{noDiscovery:true},
    server:{middlewareMode:true,ws:false,watch:null},appType:'custom',
  })
  context.after(()=>server.close())
  const {Geography}=await server.ssrLoadModule('/src/geo.ts')
  const {StreetMotion}=await server.ssrLoadModule('/src/street-motion.ts')
  const {alumniHall,alumniPoint:point,alumniDatum,alumniColumns,alumniColumnDepth,alumniFloorOpening,alumniSkylight}=
    await import('../src/ku-alumni-hall-layout.ts')
  const data=JSON.parse(readFileSync(new URL('../public/world/korea-university.json',import.meta.url),'utf8'))
  const geo=new Geography(data),motion=new StreetMotion(geo,[])
  const ground=(x,z)=>geo.meshHeight(x,z),floor=alumniDatum(ground)
  const stops=[[53.7,-211.4],[31.9,-213.6],point(14.2,-30.0),point(14.2,-22.5),point(alumniHall.entry,-9.1),point(alumniHall.entry,4.2)]
  let previous=ground(...stops[0])
  for (const [i,target] of stops.slice(1).entries()) {
    const from=stops[i]
    const angle=Math.atan2(target[0]-from[0],target[1]-from[1])
    const pose=motion.place(...from,previous,angle,'walk')
    assert.ok(pose)
    const result=motion.move({...pose,angle},Math.hypot(target[0]-from[0],target[1]-from[1]),0,'walk')
    assert.ok(Math.hypot(result.x-target[0],result.z-target[1])<.04,JSON.stringify(result))
    previous=result.y
  }
  assert.ok(Math.abs(previous-floor)<.01)
  const lobby=stops.at(-1)
  assert.ok(alumniFloorOpening.planes.every(([nx,nz,c])=>nx*lobby[0]+nz*lobby[1]>c))
  assert.equal(motion.place(...lobby,floor,0,'drive'),undefined)
  for (const u of alumniColumns) {
    assert.ok(geo.hitsBuilding(...point(u,alumniColumnDepth),floor,.22,1.8))
  }
  assert.ok(geo.hitsBuilding(...point(alumniHall.entry+2.5,0),floor,.22,1.8))
  const skylight=point(alumniSkylight.left-.02,(alumniSkylight.near+alumniSkylight.far)/2)
  assert.ok(geo.hitsBuilding(...skylight,ground(...skylight),.22,1.8))
})

test('Political Science parking ramp follows its grade and supports driving below the campus ground',async context=>{
  const server=await createServer({
    configFile:false,optimizeDeps:{noDiscovery:true},
    server:{middlewareMode:true,ws:false,watch:null},appType:'custom',
  })
  context.after(()=>server.close())
  const {Geography}=await server.ssrLoadModule('/src/geo.ts')
  const {StreetMotion}=await server.ssrLoadModule('/src/street-motion.ts')
  const {politicalParking,politicalParkingPoint:point,politicalParkingFloor:floor,politicalParkingView}=
    await import('../src/ku-political-parking-layout.ts')
  const data=JSON.parse(readFileSync(new URL('../public/world/korea-university.json',import.meta.url),'utf8'))
  const geo=new Geography(data),motion=new StreetMotion(geo,[])
  const ground=(x,z)=>geo.meshHeight(x,z)
  const [x,z,angle]=politicalParkingView
  const start={...motion.place(x,z,floor(9,ground),angle,'drive'),angle}
  const entered=motion.move(start,29,0,'drive')
  assert.ok(entered.travelled>28.9)
  assert.ok(Math.abs(entered.y-floor(38,ground))<.025)
  assert.ok(geo.meshHeight(entered.x,entered.z)-entered.y>2.5)
  const reversed=motion.move(entered,-29,0,'drive')
  assert.ok(Math.hypot(reversed.x-x,reversed.z-z)<.03)
  assert.equal(motion.move(start,45,0,'drive').blocked,true)
  assert.equal(geo.hitsBuilding(...point(-politicalParking.curb,19),floor(19,ground),.24,1.8),true)
  const above=point(0,35),grade=ground(...above)
  assert.equal(geo.surfaceHeight(...above,grade),grade)
  assert.equal(geo.hitsBuilding(...above,grade,.22,1.8),false)
})

test('walkers can reach the Political Science terrace on either side of the central handrail', async context=>{
  const server=await createServer({
    configFile:false,optimizeDeps:{noDiscovery:true},
    server:{middlewareMode:true,ws:false,watch:null},appType:'custom',
  })
  context.after(()=>server.close())
  const {Geography}=await server.ssrLoadModule('/src/geo.ts')
  const {StreetMotion}=await server.ssrLoadModule('/src/street-motion.ts')
  const {politicalParkingPoint:point}=await import('../src/ku-political-parking-layout.ts')
  const {politicalTerraceFloor,politicalTerraceRail,politicalTerraceStairs,politicalTerraceBeds}=
    await server.ssrLoadModule('/src/ku-political-terrace-layout.ts')
  const data=JSON.parse(readFileSync(new URL('../public/world/korea-university.json',import.meta.url),'utf8'))
  const geo=new Geography(data), motion=new StreetMotion(geo,[])
  const ground=(x,z)=>geo.meshHeight(x,z)
  const near=politicalTerraceStairs.start-.52, far=politicalTerraceStairs.end-.25
  for(const u of [politicalTerraceRail.u-1.14,politicalTerraceRail.u+1.34]) {
    const start=point(u,near),finish=point(u,far)
    const angle=Math.atan2(finish[0]-start[0],finish[1]-start[1])
    const pose=motion.place(...start,ground(...start),angle,'walk')
    assert.ok(pose)
    const reached=motion.move({...pose,angle},far-near,0,'walk')
    assert.ok(Math.hypot(reached.x-finish[0],reached.z-finish[1])<.025)
    assert.ok(Math.abs(reached.y-politicalTerraceFloor(far,ground))<.025)
    assert.ok(reached.y-pose.y>1.8)
  }
  const d=(politicalTerraceRail.start+politicalTerraceRail.end)/2
  assert.ok(geo.hitsBuilding(...point(politicalTerraceRail.u,d),politicalTerraceFloor(d,ground),.22,1.8))
  const [bed]=politicalTerraceBeds
  const planting=point((bed.left+bed.right)/2,bed.start+.42)
  assert.ok(geo.hitsBuilding(...planting,ground(...planting),.22,1.8))
})

test('Crimson Dining connects the glass pyramid to seven B1 food counters and returns to the forecourt',async context=>{
  const server=await createServer({
    configFile:false,optimizeDeps:{noDiscovery:true},
    server:{middlewareMode:true,ws:false,watch:null},appType:'custom',
  })
  context.after(()=>server.close())
  const {Geography}=await server.ssrLoadModule('/src/geo.ts')
  const {StreetMotion}=await server.ssrLoadModule('/src/street-motion.ts')
  const {alumniPoint:point}=await import('../src/ku-alumni-hall-layout.ts')
  const {crimsonCounters,crimsonEntry,crimsonFloor,crimsonTerrainOpening,crimsonTop}=
    await server.ssrLoadModule('/src/ku-crimson-dining-layout.ts')
  const data=JSON.parse(readFileSync(new URL('../public/world/korea-university.json',import.meta.url),'utf8'))
  const geo=new Geography(data),motion=new StreetMotion(geo,[])
  const ground=(x,z)=>geo.meshHeight(x,z),top=crimsonTop(ground),floor=crimsonFloor(ground)
  const lower=point(5.14,2.86),street=point(crimsonEntry.door,-17.7)
  const stations=[street,point(crimsonEntry.door,-4.61),point(5.35,-4.61),point(5.25,-.52),lower]
  const traverse=(stops,previous)=>{
    for(const [i,to] of stops.slice(1).entries()){
      const from=stops[i],angle=Math.atan2(to[0]-from[0],to[1]-from[1])
      const pose=motion.place(...from,previous,angle,'walk')
      assert.ok(pose)
      const arrived=motion.move({...pose,angle},Math.hypot(to[0]-from[0],to[1]-from[1]),0,'walk')
      assert.ok(Math.hypot(arrived.x-to[0],arrived.z-to[1])<.05,JSON.stringify(arrived))
      previous=arrived.y
    }
    return previous
  }
  assert.ok(top-floor>5)
  assert.ok(Math.abs(traverse(stations,ground(...street))-floor)<.02)
  assert.ok(Math.abs(traverse(stations.toReversed(),floor)-ground(...street))<.06)
  const stair=point(crimsonEntry.door,-8.93)
  assert.ok(crimsonTerrainOpening.some(opening=>opening.planes.every(([nx,nz,c])=>nx*stair[0]+nz*stair[1]>c)))
  assert.equal(motion.place(...point(crimsonEntry.door,-12.1),top,0,'drive'),undefined)
  assert.equal(crimsonCounters.length,7)
  for(const {left,right,near,far} of crimsonCounters) {
    const middle=(left+right)*.5
    assert.ok(motion.place(...point(middle,near-.67),floor,0,'walk'))
    assert.ok(geo.hitsBuilding(...point(middle,(near+far)/2),floor,.22,1.8))
  }
})

test('CJ Law Hall has a separate walkable entrance to the ground-floor lounge',async context=>{
  const server=await createServer({
    configFile:false,optimizeDeps:{noDiscovery:true},
    server:{middlewareMode:true,ws:false,watch:null},appType:'custom',
  })
  context.after(()=>server.close())
  const {Geography}=await server.ssrLoadModule('/src/geo.ts')
  const {StreetMotion}=await server.ssrLoadModule('/src/street-motion.ts')
  const {kuLawCafePoint:point,kuLawCafeFloor}=await import('../src/ku-law-cafe-layout.ts')
  const {cjLobbyDoor,cjLobbyFloor,cjLobbyFixtureBlocks}=await server.ssrLoadModule('/src/ku-cj-lobby-layout.ts')
  const data=JSON.parse(readFileSync(new URL('../public/world/korea-university.json',import.meta.url),'utf8'))
  const geo=new Geography(data),motion=new StreetMotion(geo,[])
  const ground=(x,z)=>geo.meshHeight(x,z)
  const forecourt=point(cjLobbyDoor.u,-5.4)
  const lobby=[point(cjLobbyDoor.u,13.08),point(7.2,13.08),point(7.2,22.65)]
  let pose=motion.place(...forecourt,ground(...forecourt),0,'walk')
  assert.ok(pose)
  const sharedPavement=[point(cjLobbyDoor.u,-3.1),point(0,-3.1)]
  const cafe=point(0,2.65)
  for(const [x,z] of [...lobby,...lobby.slice(0,-1).reverse(),forecourt,...sharedPavement,cafe]) {
    const dx=x-pose.x,dz=z-pose.z
    pose=motion.move({...pose,angle:Math.atan2(dx,dz)},Math.hypot(dx,dz),0,'walk')
    assert.ok(Math.hypot(x-pose.x,z-pose.z)<.07,JSON.stringify({expected:[x,z],actual:pose}))
  }
  assert.ok(Math.abs(pose.y-kuLawCafeFloor)<.025)
  assert.equal(motion.place(...point(cjLobbyDoor.u,.22),cjLobbyFloor,0,'drive'),undefined)
  assert.ok(geo.hitsBuilding(...point(8.72,.28),cjLobbyFloor,.22,1.8))
  assert.ok(cjLobbyFixtureBlocks(...point(10.78,18.6),cjLobbyFloor,.22,ground))
  const marker=point(12.43,1.28)
  assert.ok(cjLobbyFixtureBlocks(...marker,ground(...marker),.22,ground))
})

test('the Old Law Hall raised crossing connects the one-way carriageway with both sidewalks',async context=>{
  const server=await createServer({
    configFile:false,optimizeDeps:{noDiscovery:true},
    server:{middlewareMode:true,ws:false,watch:null},appType:'custom',
  })
  context.after(()=>server.close())
  const {Geography}=await server.ssrLoadModule('/src/geo.ts')
  const {StreetMotion}=await server.ssrLoadModule('/src/street-motion.ts')
  const {lawStreetPoint:point,lawCrossing,lawStreet}=await import('../src/ku-law-road-layout.ts')
  const data=JSON.parse(readFileSync(new URL('../public/world/korea-university.json',import.meta.url),'utf8'))
  const geo=new Geography(data),motion=new StreetMotion(geo,[])
  const drive=(s,u)=>motion.place(...point(s,u),geo.meshHeight(...point(s,u)),0,'drive')
  assert.ok(drive(-9,0))
  const offset=(s,u)=>geo.surfaceHeight(...point(s,u),geo.meshHeight(...point(s,u)))-geo.meshHeight(...point(s,u))
  assert.ok(Math.abs(offset(-5,0)-lawStreet.roadHeight)<.003)
  assert.ok(offset(-1.5,0)>lawStreet.roadHeight+.04)
  assert.ok(Math.abs(offset(1,0)-lawCrossing.height)<.003)
  assert.ok(offset(5.2,0)<lawCrossing.height-.06)
  assert.ok(Math.abs(offset(8,0)-lawStreet.roadHeight)<.003)
  const route=(a,b,mode)=>{
    const [x,z]=point(...a),[tx,tz]=point(...b)
    const angle=Math.atan2(tx-x,tz-z)
    const pose=motion.place(x,z,geo.meshHeight(x,z),angle,mode)
    assert.ok(pose)
    const end=motion.move({...pose,angle},Math.hypot(tx-x,tz-z),0,mode)
    assert.ok(Math.hypot(end.x-tx,end.z-tz)<.05,JSON.stringify(end))
  }
  route([-7,0],[9,0],'drive')
  route([1,-3.6],[1,3.9],'walk')
  route([1,3.9],[1,-3.6],'walk')
})

test('the Asiatic Research Institute stairs and accessible ramp lead through the same vestibule',async context=>{
  const server=await createServer({
    configFile:false,optimizeDeps:{noDiscovery:true},
    server:{middlewareMode:true,ws:false,watch:null},appType:'custom',
  })
  context.after(()=>server.close())
  const {Geography}=await server.ssrLoadModule('/src/geo.ts')
  const {StreetMotion}=await server.ssrLoadModule('/src/street-motion.ts')
  const {asiaticDoor,asiaticFloor,asiaticPoint:point}=await import('../src/ku-asiatic-layout.ts')
  const data=JSON.parse(readFileSync(new URL('../public/world/korea-university.json',import.meta.url),'utf8'))
  const geo=new Geography(data),motion=new StreetMotion(geo,[])
  const finish=[asiaticDoor.center,-4.55]
  const stairs=[[1.48,3.30],finish],ramp=[[14.16,3.93],[3.79,3.93],[3.79,.37],[asiaticDoor.center,.37],finish]
  const traverse=(route,height)=>{
    const [x,z]=point(...route[0])
    let pose=motion.place(x,z,height,0,'walk')
    assert.ok(pose,JSON.stringify({entry:route[0],height}))
    for(const step of route.slice(1)) {
      const [x,z]=point(...step)
      const dx=x-pose.x,dz=z-pose.z
      pose=motion.move({...pose,angle:Math.atan2(dx,dz)},Math.hypot(dx,dz),0,'walk')
      assert.ok(Math.hypot(x-pose.x,z-pose.z)<.045,JSON.stringify({step,pose}))
    }
    return pose
  }
  for(const route of [stairs,ramp]) {
    const [x,z]=point(...route[0])
    const inside=traverse(route,geo.meshHeight(x,z))
    assert.ok(Math.abs(inside.y-asiaticFloor)<.02)
    traverse(route.toReversed(),inside.y)
  }
  assert.ok(geo.hitsBuilding(...point(2.81,-1.29),asiaticFloor,.22,1.8))
  assert.ok(geo.hitsBuilding(...point(1.53,-5.90),asiaticFloor,.22,1.8))
  const rail=point(8.2,4.61)
  assert.ok(geo.hitsBuilding(...rail,geo.meshHeight(...rail)+.32,.22,1.8))
  assert.equal(motion.place(...point(asiaticDoor.center,-2.2),asiaticFloor,0,'drive'),undefined)
})

test('the Central Library west court connects its driveway and six marked bays while the fixtures stay solid',async context=>{
  const server=await createServer({
    configFile:false,optimizeDeps:{noDiscovery:true},
    server:{middlewareMode:true,ws:false,watch:null},appType:'custom',
  })
  context.after(()=>server.close())
  const {Geography}=await server.ssrLoadModule('/src/geo.ts')
  const {StreetMotion}=await server.ssrLoadModule('/src/street-motion.ts')
  const {libraryParking,libraryWestPoint:point,libraryWestSigns,libraryServiceDoor}=await import('../src/ku-library-west-layout.ts')
  const data=JSON.parse(readFileSync(new URL('../public/world/korea-university.json',import.meta.url),'utf8'))
  const geo=new Geography(data),motion=new StreetMotion(geo,[])
  assert.equal(libraryParking.count,6)
  const move=(a,b,mode)=>{
    const [x,z]=point(...a),[tx,tz]=point(...b)
    const dx=tx-x,dz=tz-z,angle=Math.atan2(dx,dz)
    const pose=motion.place(x,z,geo.meshHeight(x,z),angle,mode)
    assert.ok(pose)
    const end=motion.move({...pose,angle},Math.hypot(dx,dz),0,mode)
    assert.ok(Math.hypot(tx-end.x,tz-end.z)<.05,JSON.stringify({a,b,end}))
  }
  move([-3.35,8.44],[22.78,8.30],'drive')
  for(let i=0;i<libraryParking.count;i++) {
    const s=libraryParking.start+(i+.5)*libraryParking.pitch
    move([s,6.52],[s,2.10],'walk')
  }
  for(const [s,d] of libraryWestSigns) {
    const sign=point(s,d)
    assert.ok(geo.hitsBuilding(...sign,geo.meshHeight(...sign)+.21,.21,1.8))
  }
  const door=point(libraryServiceDoor.station,-.12)
  assert.ok(geo.hitsBuilding(...door,geo.meshHeight(...door)+.21,.21,1.8))
})

test('the Central Library stone arch connects the forecourt, access lane and first-floor lobby',async context=>{
  const server=await createServer({
    configFile:false,optimizeDeps:{noDiscovery:true},
    server:{middlewareMode:true,ws:false,watch:null},appType:'custom',
  })
  context.after(()=>server.close())
  const {Geography}=await server.ssrLoadModule('/src/geo.ts')
  const {StreetMotion}=await server.ssrLoadModule('/src/street-motion.ts')
  const {libraryEntryFloor,libraryEntryPoint:point,libraryEntryThreshold,libraryEntryRack,libraryLobby,libraryLobbyComputer,libraryLobbyDesk,libraryLobbyGate}=
    await server.ssrLoadModule('/src/ku-library-entry-layout.ts')
  const data=JSON.parse(readFileSync(new URL('../public/world/korea-university.json',import.meta.url),'utf8'))
  const geo=new Geography(data),motion=new StreetMotion(geo,[])
  const ground=(x,z)=>geo.meshHeight(x,z)
  const forecourt=point(0,5.10),vestibule=point(0,-3.18),lobby=point(0,-6.57),
    turn=point(.99,-7.37),aisle=point(.99,-11.5),counter=point((libraryLobbyDesk.left+libraryLobbyDesk.right)*.5,libraryLobbyDesk.near+.76)
  const floor=libraryEntryFloor(ground)
  const walk=(from,to,y)=>{
    const angle=Math.atan2(to[0]-from[0],to[1]-from[1])
    const start=motion.place(...from,y,angle,'walk')
    assert.ok(start)
    const end=motion.move({...start,angle},Math.hypot(to[0]-from[0],to[1]-from[1]),0,'walk')
    assert.ok(Math.hypot(end.x-to[0],end.z-to[1])<.05,JSON.stringify({end,to}))
    return end
  }
  assert.ok(Math.abs(walk(forecourt,vestibule,ground(...forecourt)).y-floor)<.02)
  walk(vestibule,forecourt,floor)
  assert.ok(geo.hitsBuilding(...point(2.65,.53),floor,.22,1.8))
  assert.ok(geo.hitsBuilding(...point(1.13,libraryEntryThreshold),floor,.22,1.8))
  assert.ok(Math.abs(walk(vestibule,lobby,floor).y-floor)<.02)
  walk(lobby,turn,floor)
  walk(turn,aisle,floor)
  walk(aisle,counter,floor)
  walk(counter,aisle,floor)
  const computerEntrance=point(-6.05,-7.0),computerSeat=point(-6.05,-11.4)
  walk(lobby,computerEntrance,floor)
  walk(computerEntrance,computerSeat,floor)
  walk(computerSeat,computerEntrance,floor)
  assert.ok(geo.hitsBuilding(...point(libraryLobbyComputer.left+.32,-10.2),floor,.22,1.8))
  walk(aisle,turn,floor)
  walk(turn,lobby,floor)
  walk(lobby,vestibule,floor)
  assert.ok(geo.hitsBuilding(...point(libraryLobbyGate.u[1],-5.11),floor,.22,1.8))
  assert.ok(geo.hitsBuilding(...point(-5.22,libraryLobbyDesk.near-.40),floor,.22,1.8))
  assert.ok(geo.hitsBuilding(...point(0,libraryLobby.far-.07),floor,.22,1.8))
  assert.equal(motion.place(...lobby,floor,0,'drive'),undefined)
  assert.equal(motion.place(...point(0,libraryEntryThreshold),floor,0,'drive'),undefined)
  const rack=point(libraryEntryRack.first,libraryEntryRack.depth)
  assert.ok(geo.hitsBuilding(...rack,ground(...rack),.22,1.8))
})

test('Central Library reading rooms connect to the lobby and retain their seat groups and ocean steps',async context=>{
  const server=await createServer({
    configFile:false,optimizeDeps:{noDiscovery:true},
    server:{middlewareMode:true,ws:false,watch:null},appType:'custom',
  })
  context.after(()=>server.close())
  const {Geography}=await server.ssrLoadModule('/src/geo.ts')
  const {StreetMotion}=await server.ssrLoadModule('/src/street-motion.ts')
  const {libraryEntryFloor,libraryEntryPoint:point}=await server.ssrLoadModule('/src/ku-library-entry-layout.ts')
  const {forestBanks,forestRoom,oceanRoom,oceanRows,oceanPcRows,oceanTiers,oceanTierSeats}=await import('../src/ku-library-reading-layout.ts')
  const data=JSON.parse(readFileSync(new URL('../public/world/korea-university.json',import.meta.url),'utf8'))
  const geo=new Geography(data),motion=new StreetMotion(geo,[])
  const ground=(x,z)=>geo.meshHeight(x,z)
  const floor=libraryEntryFloor(ground)
  const walk=(route)=>{
    let pose=motion.place(...point(...route[0]),floor,0,'walk')
    assert.ok(pose,JSON.stringify(route[0]))
    for(const step of route.slice(1)) {
      const [x,z]=point(...step),dx=x-pose.x,dz=z-pose.z
      pose=motion.move({...pose,angle:Math.atan2(dx,dz)},Math.hypot(dx,dz),0,'walk')
      assert.ok(Math.hypot(x-pose.x,z-pose.z)<.06,JSON.stringify({step,pose}))
    }
    return pose
  }
  const forest=[[0,-6.4],[.65,-7.15],[12.36,-7.15],[21.55,-7.15],[21.55,-23.9]]
  const ocean=[[0,-6.40],[-2.65,-6.75],[-10.18,-6.75],[-15.12,-7.36],[-15.12,-18.54],[-9.65,-18.54],[-9.65,-26.61]]
  walk(forest)
  walk(forest.toReversed())
  const top=walk(ocean)
  assert.ok(Math.abs(top.y-floor-oceanTiers.rise*oceanTiers.rows)<.01)
  walk(ocean.toReversed())
  assert.equal(forestBanks.reduce((sum,b)=>sum+b.count*2,0),136)
  assert.equal(oceanRows.reduce((sum,b)=>sum+b.count,0),31)
  assert.equal(oceanPcRows.reduce((sum,b)=>sum+b.count,0),18)
  assert.equal(oceanTierSeats.length,42)
  assert.ok(geo.hitsBuilding(...point(forestRoom.left,-9.61),floor,.22,1.8))
  assert.ok(geo.hitsBuilding(...point(oceanRoom.right,-13.05),floor,.22,1.8))
  assert.ok(geo.hitsBuilding(...point(forestBanks[0].u,forestBanks[0].d),floor,.22,1.8))
  assert.equal(motion.place(...point(12.36,-7.15),floor,0,'drive'),undefined)
})

test('Central Library stair landing connects the lobby and second-floor journals without mixing floors',async context=>{
  const server=await createServer({
    configFile:false,optimizeDeps:{noDiscovery:true},
    server:{middlewareMode:true,ws:false,watch:null},appType:'custom',
  })
  context.after(()=>server.close())
  const {Geography}=await server.ssrLoadModule('/src/geo.ts')
  const {StreetMotion}=await server.ssrLoadModule('/src/street-motion.ts')
  const {libraryEntryFloor,librarySecondFloor,libraryEntryPoint:point}=await server.ssrLoadModule('/src/ku-library-entry-layout.ts')
  const {libraryStair,libraryHalfLanding,libraryGlassLift,libraryJournalShelves}=await import('../src/ku-library-second-layout.ts')
  const data=JSON.parse(readFileSync(new URL('../public/world/korea-university.json',import.meta.url),'utf8'))
  const geo=new Geography(data),motion=new StreetMotion(geo,[])
  const ground=(x,z)=>geo.meshHeight(x,z)
  const floor=libraryEntryFloor(ground), second=librarySecondFloor(ground)
  const stair=[[-1.49,-18.37],[-1.49,-23.97],[.65,-23.97],[.65,-17.57],[.65,-15],[.65,-12.34]]
  let pose=motion.place(...point(...stair[0]),floor,0,'walk')
  assert.ok(pose)
  const walk=(step)=>{
    const [x,z]=point(...step),dx=x-pose.x,dz=z-pose.z
    pose=motion.move({...pose,angle:Math.atan2(dx,dz)},Math.hypot(dx,dz),0,'walk')
    assert.ok(Math.hypot(x-pose.x,z-pose.z)<.05,JSON.stringify({step,pose}))
  }
  walk(stair[1])
  assert.ok(Math.abs(pose.y-floor-libraryHalfLanding)<.02)
  for (const step of stair.slice(2)) walk(step)
  assert.ok(Math.abs(pose.y-second)<.02)
  assert.ok(Math.abs(geo.surfaceHeight(...point(.65,-12.34),floor)-floor)<.02)
  assert.ok(Math.abs(geo.surfaceHeight(...point(.65,-12.34),second)-second)<.02)
  assert.ok(geo.hitsBuilding(...point(libraryGlassLift.left+.32,-17.8),floor,.22,1.8))
  assert.ok(geo.hitsBuilding(...point(-2.1,-16.46),second,.22,1.8))
  assert.ok(geo.hitsBuilding(...point(-7.06,libraryJournalShelves[0].near-.21),second,.22,1.8))
  assert.ok(geo.hitsBuilding(...point((libraryStair.lowerRight+libraryStair.upperLeft)/2,-21.10),floor+libraryHalfLanding,.22,1.8))
  for (const step of stair.slice(0,-1).toReversed()) walk(step)
  assert.ok(Math.abs(pose.y-floor)<.02)
  assert.equal(motion.place(...point(.65,-12.34),second,0,'drive'),undefined)
})

test('Central Library stairwell serves all four public floors and the fourth-floor memorial room',async context=>{
  const server=await createServer({
    configFile:false,optimizeDeps:{noDiscovery:true},
    server:{middlewareMode:true,ws:false,watch:null},appType:'custom',
  })
  context.after(()=>server.close())
  const {Geography}=await server.ssrLoadModule('/src/geo.ts')
  const {StreetMotion}=await server.ssrLoadModule('/src/street-motion.ts')
  const {libraryFirstFloorContains,libraryEntryFloor,librarySecondFloor,libraryThirdFloor,libraryFourthFloor,
    libraryEntryPoint:point}=await server.ssrLoadModule('/src/ku-library-entry-layout.ts')
  const {libraryThirdBookcases,libraryFourthBookcases,libraryChoRoom,libraryChoTable}=await import('../src/ku-library-second-layout.ts')
  const data=JSON.parse(readFileSync(new URL('../public/world/korea-university.json',import.meta.url),'utf8'))
  const geo=new Geography(data),motion=new StreetMotion(geo,[])
  const terrain=(x,z)=>geo.meshHeight(x,z)
  const levels=[libraryEntryFloor,librarySecondFloor,libraryThirdFloor,libraryFourthFloor].map(f=>f(terrain))
  const lower=[-1.49,-18.37], upper=[.65,-17.57]
  const climb=[lower,[-1.49,-23.97],[.65,-23.97],upper]
  const journals=[.65,-13.64]
  const cho=[[14.34,-13.64],[14.34,-12.22],[16.34,-12.22]]
  let pose=motion.place(...point(...lower),levels[0],0,'walk')
  assert.ok(pose)
  const walk=(route)=>{
    for(const [u,d] of route){
      const [x,z]=point(u,d),dx=x-pose.x,dz=z-pose.z
      pose=motion.move({...pose,angle:Math.atan2(dx,dz)},Math.hypot(dx,dz),0,'walk')
      assert.ok(Math.hypot(x-pose.x,z-pose.z)<.06,JSON.stringify({u,d,pose}))
    }
  }
  for(const y of levels.slice(1)) {
    walk(climb)
    walk([journals,upper])
    assert.ok(Math.abs(pose.y-y)<.02)
  }
  walk([journals,...cho])
  assert.ok(Math.abs(pose.y-levels[3])<.02)
  assert.ok(geo.hitsBuilding(...point(libraryChoRoom.left,-9.55),levels[3],.22,1.8))
  assert.ok(geo.hitsBuilding(...point(libraryChoTable.left+.31,-9.72),levels[3],.22,1.8))
  for(const [i,books] of [libraryThirdBookcases,libraryFourthBookcases].entries())
    assert.ok(geo.hitsBuilding(...point(books[0].left+.45,books[0].near-.31),levels[i+2],.22,1.8))
  walk([...cho.slice(0,-1).reverse(),journals,upper])
  for(const y of levels.slice(0,-1).reverse()) {
    walk(climb.toReversed())
    assert.ok(Math.abs(pose.y-y)<.02)
  }
  const stacked=point(...journals)
  assert.ok(libraryFirstFloorContains(...stacked))
  for (const y of levels) assert.ok(Math.abs(geo.surfaceHeight(...stacked,y)-y)<.02)
})

test('Central Library elevator calls an empty car and keeps both doors shut between every pair of floors',async context=>{
  const server=await createServer({
    configFile:false,optimizeDeps:{noDiscovery:true},
    server:{middlewareMode:true,ws:false,watch:null},appType:'custom',
  })
  context.after(()=>server.close())
  const {libraryLiftCenter,libraryLiftLanding,libraryLiftFrame,libraryLiftStopAt,libraryLiftStops}=
    await server.ssrLoadModule('/src/ku-library-lift-motion.ts')
  for(const [from,origin] of libraryLiftStops.entries()) for(const [to,destination] of libraryLiftStops.entries()) {
    if(from===to) continue
    const dock=(from+1)%libraryLiftStops.length
    const phases=new Set()
    let previous=libraryLiftStops[dock]
    for(let elapsed=0;elapsed<14;elapsed+=.05) {
      const frame=libraryLiftFrame({from,to,dock,start:libraryLiftLanding,elapsed})
      phases.add(frame.phase)
      assert.ok(Math.abs(frame.altitude-previous)<.47,JSON.stringify(frame))
      if(frame.phase==='calling') {
        assert.equal(frame.playerHeight,origin)
        assert.deepEqual(frame.position,libraryLiftLanding)
      }
      if(frame.phase==='travel') {
        assert.deepEqual(frame.position,libraryLiftCenter)
        assert.equal(frame.playerHeight,frame.altitude)
      }
      if(frame.phase==='travel' || frame.phase==='calling') {
        assert.equal(frame.stop,undefined)
        assert.equal(frame.door,0)
      }
      if (frame.door>0) assert.equal(frame.altitude,libraryLiftStops[frame.stop])
      if (frame.phase==='complete') {
        assert.equal(frame.playerHeight,destination)
        assert.deepEqual(frame.position,libraryLiftLanding)
        break
      }
      previous=frame.altitude
    }
    for(const phase of ['calling','boarding','travel','exiting','complete']) assert.ok(phases.has(phase),phase)
  }
  for(const [floor,offset] of libraryLiftStops.entries())
    assert.equal(libraryLiftStopAt(...libraryLiftLanding,offset),floor)
  assert.equal(libraryLiftStopAt(...libraryLiftCenter,0),undefined)
  assert.equal(libraryLiftStopAt(libraryLiftLanding[0]+2,libraryLiftLanding[1],0),undefined)

  const side=[libraryLiftLanding[0]+.87,libraryLiftLanding[1]-.47]
  const boarding=(elapsed)=>libraryLiftFrame({dock:0,from:0,to:3,start:side,elapsed})
  assert.deepEqual(boarding(.64+.71*.30).position,libraryLiftLanding)
  const throughDoor=boarding(.64+.71*.66)
  assert.equal(throughDoor.position[0],libraryLiftLanding[0])
  assert.equal(throughDoor.door,1)

  const {Geography}=await server.ssrLoadModule('/src/geo.ts')
  const {StreetMotion}=await server.ssrLoadModule('/src/street-motion.ts')
  const {libraryEntryFloor,libraryEntryPoint}=await server.ssrLoadModule('/src/ku-library-entry-layout.ts')
  const data=JSON.parse(readFileSync(new URL('../public/world/korea-university.json',import.meta.url),'utf8'))
  const geo=new Geography(data),motion=new StreetMotion(geo,[])
  const base=libraryEntryFloor((x,z)=>geo.meshHeight(x,z))
  for (const offset of libraryLiftStops) {
    const y=base+offset
    const [u,d]=libraryLiftLanding
    assert.ok(motion.place(...libraryEntryPoint(u,d),y,0,'walk'))
    assert.ok(geo.hitsBuilding(...libraryEntryPoint(...libraryLiftCenter),y,.22,1.8))
  }
})

test('the Jungang Building keeps separate restaurant doors and connects Achim Bada to its basement in both directions',async context=>{
  const server=await createServer({
    configFile:false,optimizeDeps:{noDiscovery:true},
    server:{middlewareMode:true,ws:false,watch:null},appType:'custom',
  })
  context.after(()=>server.close())
  const {Geography}=await server.ssrLoadModule('/src/geo.ts')
  const {StreetMotion}=await server.ssrLoadModule('/src/street-motion.ts')
  const {achimDoorPoint,achimEntryFloor,achimLowerY,achimStair,jungang13Point,muaEntryFloor}=
    await server.ssrLoadModule('/src/ku-jungang13-layout.ts')
  const world=JSON.parse(readFileSync(new URL('../public/world/korea-university.json',import.meta.url),'utf8'))
  const geo=new Geography(world),motion=new StreetMotion(geo,[])
  const terrain=(x,z)=>geo.meshHeight(x,z)
  const start=achimDoorPoint(1.64,-1.95)
  let pose={x:start[0],y:terrain(...start),z:start[1],angle:0}

  const walk=(target)=>{
    const dx=target[0]-pose.x,dz=target[1]-pose.z
    const distance=Math.hypot(dx,dz),steps=Math.ceil(distance/.057)
    pose.angle=Math.atan2(dx,dz)
    for(let i=0;i<steps;i++) pose=motion.move(pose,distance/steps,0,'walk')
    assert.ok(Math.hypot(target[0]-pose.x,target[1]-pose.z)<.13,JSON.stringify({target,pose}))
  }
  const ground=achimEntryFloor(terrain)
  walk(achimDoorPoint(1.64,1.10))
  assert.ok(Math.abs(pose.y-ground)<.02)
  assert.ok(geo.hitsBuilding(...jungang13Point(7.32,2.25),ground,.22,1.78))
  assert.ok(geo.hitsBuilding(...jungang13Point(3.46,2.31),muaEntryFloor(terrain),.22,1.78))
  const stairCenter=(achimStair.left+achimStair.right)*.5
  const landing=jungang13Point(stairCenter,6.68)
  const aisle=[jungang13Point(10.55,3.38),jungang13Point(10.41,6.70),landing]
  for(const point of aisle) walk(point)
  walk(jungang13Point(stairCenter,8.70))
  assert.ok(pose.y<ground-.99 && pose.y>ground-1.65)
  walk(jungang13Point(stairCenter,11.39))
  assert.ok(Math.abs(pose.y-ground-achimLowerY)<.02)
  for(const point of aisle.slice().reverse()) walk(point)
  assert.ok(Math.abs(pose.y-ground)<.02)
  walk(achimDoorPoint(1.64,1.10))
  walk(achimDoorPoint(1.64,-1.65))
  assert.ok(pose.y<ground-.14)
})

test('T’Station Seongbuk accepts pedestrians from Jongam-ro 6-gil through both open bays',async context=>{
  const server=await createServer({
    configFile:false,optimizeDeps:{noDiscovery:true},
    server:{middlewareMode:true,ws:false,watch:null},appType:'custom',
  })
  context.after(()=>server.close())
  const {Geography}=await server.ssrLoadModule('/src/geo.ts')
  const {StreetMotion}=await server.ssrLoadModule('/src/street-motion.ts')
  const {isTStationRoof,tStationFloor,tStationGaragePoint:bay,tStationName,tStationPoint:front}=
    await server.ssrLoadModule('/src/ku-seongbuk-tstation-layout.ts')
  const world=JSON.parse(readFileSync(new URL('../public/world/korea-university.json',import.meta.url),'utf8'))
  const geo=new Geography(world),motion=new StreetMotion(geo,[])
  const terrain=(x,z)=>geo.meshHeight(x,z)
  const floor=tStationFloor(terrain)
  assert.equal(world.buildings.filter(isTStationRoof).length,1)
  assert.equal(geo.data.buildings.some(isTStationRoof),false)
  assert.equal(geo.data.buildings.filter(building=>building[4]===tStationName).length,1)
  for(const u of [4.07,8.6]) {
    const [x,z]=bay(u,-2)
    let pose={x,z,y:terrain(x,z),angle:0}
    for(const depth of [2.85,-2]) {
      const target=bay(u,depth)
      const dx=target[0]-pose.x,dz=target[1]-pose.z
      const distance=Math.hypot(dx,dz),steps=Math.ceil(distance/.05)
      pose.angle=Math.atan2(dx,dz)
      for(let i=0;i<steps;i++) pose=motion.move(pose,distance/steps,0,'walk')
      assert.ok(Math.hypot(target[0]-pose.x,target[1]-pose.z)<.11,JSON.stringify({target,pose}))
      if(depth>0) assert.ok(Math.abs(pose.y-floor)<.02)
    }
  }
  for(const obstruction of [bay(4.64,.55),bay(8.6,6.16),bay(1.29,-1.33),front(5.83,-.84),front(5.5,.26)]) {
    const y=geo.surfaceHeight(...obstruction,floor) ?? floor
    assert.ok(geo.hitsBuilding(...obstruction,y,.23,1.78),JSON.stringify(obstruction))
  }
})

test('the central library sidewalk is walkable beside the clipped trees',async context=>{
  const server=await createServer({
    configFile:false,optimizeDeps:{noDiscovery:true},
    server:{middlewareMode:true,ws:false,watch:null},appType:'custom',
  })
  context.after(()=>server.close())
  const {Geography}=await server.ssrLoadModule('/src/geo.ts')
  const {StreetMotion}=await server.ssrLoadModule('/src/street-motion.ts')
  const {libraryWalkTrees,libraryWalkView,oldLawStreetPoint}=
    await server.ssrLoadModule('/src/ku-old-law-layout.ts')
  const campus=JSON.parse(readFileSync(new URL('../public/world/korea-university.json',import.meta.url),'utf8'))
  const geo=new Geography(campus),motion=new StreetMotion(geo,[])
  const [x,z,angle]=libraryWalkView
  const pose=motion.place(x,z,geo.meshHeight(x,z),angle,'walk')
  assert.ok(pose)
  const forward=motion.move({...pose,angle},8,0,'walk')
  assert.ok(forward.travelled>7.99,JSON.stringify(forward))
  const end=oldLawStreetPoint(35.2,3.24)
  const dx=end[0]-forward.x,dz=end[1]-forward.z
  const arrived=motion.move({...forward,angle:Math.atan2(dx,dz)},Math.hypot(dx,dz),0,'walk')
  assert.ok(Math.hypot(arrived.x-end[0],arrived.z-end[1])<.025,JSON.stringify(arrived))
  const {lawStreetLift}=await server.ssrLoadModule('/src/ku-law-road-layout.ts')
  assert.ok(Math.abs(arrived.y-geo.meshHeight(...end)-lawStreetLift(...end))<.012)
  const trunk=libraryWalkTrees[3].point
  assert.equal(motion.place(...trunk,geo.meshHeight(...trunk),angle,'walk'),undefined)
})

test('the library bicycle shelter is reachable from the parking aisle and its fixtures are solid',async context=>{
  const server=await createServer({
    configFile:false,optimizeDeps:{noDiscovery:true},
    server:{middlewareMode:true,ws:false,watch:null},appType:'custom',
  })
  context.after(()=>server.close())
  const {Geography}=await server.ssrLoadModule('/src/geo.ts')
  const {StreetMotion}=await server.ssrLoadModule('/src/street-motion.ts')
  const {kuOldLawPoint:point}=await server.ssrLoadModule('/src/ku-old-law-layout.ts')
  const {libraryBikeCourt,libraryBikePosts,libraryBikeShelter}=await server.ssrLoadModule('/src/ku-library-bike-layout.ts')
  const campus=JSON.parse(readFileSync(new URL('../public/world/korea-university.json',import.meta.url),'utf8'))
  const geo=new Geography(campus),motion=new StreetMotion(geo,[])
  const start=point(4.1,38.2),aim=point(4.1,51.00)
  const angle=Math.atan2(aim[0]-start[0],aim[1]-start[1])
  const distance=Math.hypot(aim[0]-start[0],aim[1]-start[1])
  const pose=motion.place(...start,geo.meshHeight(...start),angle,'walk')
  assert.ok(pose)
  const beneath=motion.move({...pose,angle},distance,0,'walk')
  assert.ok(Math.hypot(beneath.x-aim[0],beneath.z-aim[1])<.025,JSON.stringify(beneath))
  assert.ok(Math.abs(beneath.y-geo.meshHeight(...aim)-libraryBikeCourt.lift)<.012)
  const stopped=motion.move(beneath,libraryBikeShelter.back-51.00,0,'walk')
  assert.ok(stopped.blocked)
  const foot=point(...libraryBikePosts[2])
  assert.equal(motion.place(...foot,geo.meshHeight(...foot),angle,'walk'),undefined)
})

test('the Bugaksan bend stays open along the street and blocks entry into the retaining wall',async context=>{
  const server=await createServer({
    configFile:false,optimizeDeps:{noDiscovery:true},
    server:{middlewareMode:true,ws:false,watch:null},appType:'custom',
  })
  context.after(()=>server.close())
  const {Geography}=await server.ssrLoadModule('/src/geo.ts')
  const {StreetMotion}=await server.ssrLoadModule('/src/street-motion.ts')
  const {bugaksanWallCrestHeight,bugaksanWallSections}=await server.ssrLoadModule('/src/ku-bugaksan-wall-layout.ts')
  const data=JSON.parse(readFileSync(new URL('../public/world/korea-university.json',import.meta.url),'utf8'))
  const geo=new Geography(data),motion=new StreetMotion(geo,[])
  const start=[-201.5,-209.2],end=[-192.4,-208.64]
  const angle=Math.atan2(end[0]-start[0],end[1]-start[1])
  const pose=motion.place(...start,geo.meshHeight(...start),angle,'walk')
  assert.ok(pose)
  const walked=motion.move({...pose,angle},Math.hypot(end[0]-start[0],end[1]-start[1]),0,'walk')
  assert.ok(Math.hypot(walked.x-end[0],walked.z-end[1])<.05,JSON.stringify(walked))
  for(const {x,edge,crest,cap,rise} of bugaksanWallSections.slice(2,-1)) {
    assert.ok(Math.abs(geo.meshHeight(x,edge-.22)-geo.meshHeight(x,edge-2.7))<.045)
    const ground=geo.meshHeight(x,edge)
    assert.equal(geo.hitsBuilding(x,edge,ground,.19,1.8),true)
    assert.equal(geo.hitsBuilding(x,edge,ground+cap+.25,.19,1.8),false)
    const top=bugaksanWallCrestHeight(x,edge,rise,(px,pz)=>geo.meshHeight(px,pz))
    assert.equal(geo.hitsBuilding(x,crest,top+.20,.19,1.8),x>=-198.8)
    assert.equal(geo.hitsBuilding(x,crest,top+1.16,.19,1.8),false)
  }
})

test('the CJ Law Hall north sidewalk follows the grade beside the street rail',async context=>{
  const server=await createServer({
    configFile:false,optimizeDeps:{noDiscovery:true},
    server:{middlewareMode:true,ws:false,watch:null},appType:'custom',
  })
  context.after(()=>server.close())
  const {Geography}=await server.ssrLoadModule('/src/geo.ts')
  const {StreetMotion}=await server.ssrLoadModule('/src/street-motion.ts')
  const {cjFrontage,cjFrontagePoint}=await server.ssrLoadModule('/src/ku-cj-north.ts')
  const data=JSON.parse(readFileSync(new URL('../public/world/korea-university.json',import.meta.url),'utf8'))
  const geo=new Geography(data),motion=new StreetMotion(geo,[])
  for(const u of [17,29,42,50]) {
    const atRail=cjFrontagePoint(u,cjFrontage.rail.depth)
    assert.equal(geo.hitsBuilding(...atRail,geo.meshHeight(...atRail)+cjFrontage.sidewalk.lift,.20,1.8),true)
    const start=cjFrontagePoint(u,4.8), end=cjFrontagePoint(u+2.75,4.8)
    const angle=Math.atan2(end[0]-start[0],end[1]-start[1])
    const pose=motion.place(...start,geo.meshHeight(...start),angle,'walk')
    assert.ok(pose,JSON.stringify(start))
    const walked=motion.move({...pose,angle},2.75,0,'walk')
    assert.ok(Math.hypot(walked.x-end[0],walked.z-end[1])<.05,JSON.stringify(walked))
    assert.ok(Math.abs(walked.y-geo.meshHeight(...end)-cjFrontage.sidewalk.lift)<.015)
  }
})

test('CJ frontage poles and hill rail block passage while the upper road remains open',async context=>{
  const server=await createServer({
    configFile:false,optimizeDeps:{noDiscovery:true},
    server:{middlewareMode:true,ws:false,watch:null},appType:'custom',
  })
  context.after(()=>server.close())
  const {Geography}=await server.ssrLoadModule('/src/geo.ts')
  const {StreetMotion}=await server.ssrLoadModule('/src/street-motion.ts')
  const {GeometryBatch}=await server.ssrLoadModule('/src/meshes.ts')
  const {drawCjNorthStreet}=await server.ssrLoadModule('/src/ku-cj-north-street.ts')
  const {cjFrontagePoint}=await server.ssrLoadModule('/src/ku-cj-north.ts')
  const {cjUtilityPoles,cjHillGuard,cjBusFlag}=await server.ssrLoadModule('/src/ku-cj-utilities-layout.ts')
  const data=JSON.parse(readFileSync(new URL('../public/world/korea-university.json',import.meta.url),'utf8'))
  const geo=new Geography(data),motion=new StreetMotion(geo,[])
  assert.doesNotThrow(()=>drawCjNorthStreet(new GeometryBatch(),geo,()=>{}))
  for(const {u,d,h} of [...cjUtilityPoles,cjBusFlag]) {
    const p=cjFrontagePoint(u,d)
    const y=geo.meshHeight(...p)
    assert.equal(geo.hitsBuilding(...p,y,.16,1.8),true)
    assert.equal(geo.hitsBuilding(...p,y+h+.65,.16,1.8),false)
  }
  for(const station of [6,22,39,52]) {
    const left=geo.meshHeight(...cjFrontagePoint(station,-3.08))
    const right=geo.meshHeight(...cjFrontagePoint(station,3.08))
    assert.ok(Math.abs(left-right)<.095,JSON.stringify({station,left,right}))
    const edge=cjFrontagePoint(station,cjHillGuard.wRail)
    assert.equal(geo.hitsBuilding(...edge,geo.meshHeight(...edge),.19,1.8),true)
  }
  const start=cjFrontagePoint(14,-1.26),end=cjFrontagePoint(32,-1.26)
  const angle=Math.atan2(end[0]-start[0],end[1]-start[1])
  const pose=motion.place(...start,geo.meshHeight(...start),angle,'walk')
  assert.ok(pose)
  const walked=motion.move({...pose,angle},18,0,'walk')
  assert.ok(Math.hypot(walked.x-end[0],walked.z-end[1])<.05,JSON.stringify(walked))
})

test('Unchou Education Hall has an open street portico up to the glass vestibule',async context=>{
  const server=await createServer({
    configFile:false,optimizeDeps:{noDiscovery:true},
    server:{middlewareMode:true,ws:false,watch:null},appType:'custom',
  })
  context.after(()=>server.close())
  const {Geography}=await server.ssrLoadModule('/src/geo.ts')
  const {StreetMotion}=await server.ssrLoadModule('/src/street-motion.ts')
  const {GeometryBatch}=await server.ssrLoadModule('/src/meshes.ts')
  const {drawUnchouPortico,drawUnchouRoadside}=await server.ssrLoadModule('/src/ku-unchou.ts')
  const {unchouEntrance,unchouPoint,unchouPorticoHeight,unchouRoadEdge,unchouRoadRail}=await server.ssrLoadModule('/src/ku-unchou-layout.ts')
  const data=JSON.parse(readFileSync(new URL('../public/world/korea-university.json',import.meta.url),'utf8'))
  const geo=new Geography(data),motion=new StreetMotion(geo,[])
  assert.doesNotThrow(()=>drawUnchouPortico(new GeometryBatch(),geo,()=>{},data.storefronts.length))
  assert.doesNotThrow(()=>drawUnchouRoadside(new GeometryBatch(),geo,()=>{}))
  const rail=unchouRoadEdge(3,unchouRoadRail)
  assert.equal(geo.hitsBuilding(...rail,geo.meshHeight(...rail),.20,1.8),true)
  const start=unchouPoint(3.3,-2.91),end=unchouPoint(3.3,8.95)
  const dx=end[0]-start[0],dz=end[1]-start[1]
  const yaw=Math.atan2(dx,dz)
  const pose=motion.place(...start,geo.meshHeight(...start),yaw,'walk')
  assert.ok(pose)
  const walked=motion.move({...pose,angle:yaw},Math.hypot(dx,dz),0,'walk')
  assert.ok(Math.hypot(walked.x-end[0],walked.z-end[1])<.06,JSON.stringify(walked))
  assert.ok(Math.abs(walked.y-unchouPorticoHeight(3.3,8.95))<.025)
  for(const [u,d] of [[.45,.25],[6.70,4.25],[3.30,unchouEntrance.back+.22]]) {
    assert.equal(geo.hitsBuilding(...unchouPoint(u,d),unchouPorticoHeight(u,d),.21,1.8),true)
  }
})

test('Unchou Education Hall campus steps reach the fourth-floor vestibule through the open glass doors',async context=>{
  const server=await createServer({
    configFile:false,optimizeDeps:{noDiscovery:true},
    server:{middlewareMode:true,ws:false,watch:null},appType:'custom',
  })
  context.after(()=>server.close())
  const {Geography}=await server.ssrLoadModule('/src/geo.ts')
  const {StreetMotion}=await server.ssrLoadModule('/src/street-motion.ts')
  const {GeometryBatch}=await server.ssrLoadModule('/src/meshes.ts')
  const {drawUnchouUpperCourt}=await server.ssrLoadModule('/src/ku-unchou-upper.ts')
  const {unchouUpper,unchouUpperCornerView,unchouUpperPoint}=await server.ssrLoadModule('/src/ku-unchou-upper-layout.ts')
  const data=JSON.parse(readFileSync(new URL('../public/world/korea-university.json',import.meta.url),'utf8'))
  const geo=new Geography(data),motion=new StreetMotion(geo,[])
  assert.doesNotThrow(()=>drawUnchouUpperCourt(new GeometryBatch(),geo,data.storefronts.length))
  const [x,z,angle]=unchouUpperCornerView
  assert.ok(motion.place(x,z,geo.meshHeight(x,z),angle,'walk'))
  const start=unchouUpperPoint(6,-9.65),end=unchouUpperPoint(6,4.55)
  const yaw=Math.atan2(end[0]-start[0],end[1]-start[1])
  const pose=motion.place(...start,geo.meshHeight(...start),yaw,'walk')
  assert.ok(pose)
  const walked=motion.move({...pose,angle:yaw},Math.hypot(end[0]-start[0],end[1]-start[1]),0,'walk')
  assert.ok(Math.hypot(walked.x-end[0],walked.z-end[1])<.05,JSON.stringify(walked))
  assert.ok(Math.abs(walked.y-unchouUpper.floor)<.02)
  for(const [u,v] of [[0,0],[3.86,0],[9.5,3.22],[6,unchouUpper.foyer.back+.42]]) {
    assert.equal(geo.hitsBuilding(...unchouUpperPoint(u,v),unchouUpper.floor,.20,1.8),true)
  }
})

test('Education New Hall can be entered by either approach and the bridge leaves a walkable passage', async context=>{
  const server=await createServer({server:{middlewareMode:true,ws:false,watch:null},appType:'custom'})
  context.after(()=>server.close())
  const {Geography}=await server.ssrLoadModule('/src/geo.ts')
  const {StreetMotion}=await server.ssrLoadModule('/src/street-motion.ts')
  const {GeometryBatch}=await server.ssrLoadModule('/src/meshes.ts')
  const {drawEducationNewBridge,drawEducationNewCourt}=await server.ssrLoadModule('/src/ku-education-new.ts')
  const {
    educationNew:e,educationNewBridgeBottom,educationNewBridgePoints,educationNewPoint,educationNewRampHeight,
    isEducationNewBridge,
  }=await server.ssrLoadModule('/src/ku-education-new-layout.ts')
  const data=JSON.parse(readFileSync(new URL('../public/world/korea-university.json',import.meta.url),'utf8'))
  const geo=new Geography(data),motion=new StreetMotion(geo,[])
  assert.equal(data.buildings.filter(b=>!b[4]&&isEducationNewBridge(b[5][0])).length,1)
  assert.doesNotThrow(()=>{
    const court=new GeometryBatch(),glazing=new GeometryBatch()
    drawEducationNewCourt(court,glazing,geo,data.storefronts.length)
    drawEducationNewBridge(court,glazing)
  })

  const walk=(pose,u,d)=>{
    const [x,z]=educationNewPoint(u,d)
    const length=Math.hypot(x-pose.x,z-pose.z)
    const angle=Math.atan2(x-pose.x,z-pose.z)
    const walked=motion.move({...pose,angle},length,0,'walk')
    assert.ok(Math.hypot(walked.x-x,walked.z-z)<.06,JSON.stringify({pose,u,d,walked}))
    return walked
  }
  const enterFrom=(u,d)=>{
    const [x,z]=educationNewPoint(u,d)
    const y=geo.surfaceHeight(x,z,e.stairBase)??geo.meshHeight(x,z)
    const pose=motion.place(x,z,y,0,'walk')
    assert.ok(pose,JSON.stringify({u,d,y}))
    return pose
  }
  const stairEnd=walk(enterFrom(e.center,4.30),e.center,-3.94)
  assert.ok(Math.abs(stairEnd.y-e.floor)<.025)

  const middle=(e.rampInner+e.landing)*.5
  const rampStart=enterFrom(e.rampRight+.67,middle)
  const rampLanding=walk(rampStart,e.center,middle)
  assert.ok(Math.abs(rampLanding.y-e.floor)<.025)
  const rampEnd=walk(rampLanding,e.center,-3.78)
  assert.ok(Math.abs(rampEnd.y-e.floor)<.025)

  const middleRamp=(e.rampLeft+e.rampRight)*.5
  assert.equal(geo.hitsBuilding(...educationNewPoint(middleRamp,e.rampOuter),educationNewRampHeight(middleRamp),.20,1.8),true)
  assert.equal(geo.hitsBuilding(...educationNewPoint(e.center+1.25,-.25),e.floor,.20,1.8),true)
  walk(enterFrom(21.75,2.78),21.75,-7.8)
  const bridgeCenter=educationNewBridgePoints.reduce(([x,z],[px,pz])=>[x+px/4,z+pz/4],[0,0])
  const ground=geo.meshHeight(...bridgeCenter)
  assert.ok(educationNewBridgeBottom-ground>2.02)
  assert.equal(geo.hitsBuilding(...bridgeCenter,ground,.24,1.8),false)
  assert.equal(geo.hitsBuilding(...bridgeCenter,educationNewBridgeBottom-.24,.24,1.8),true)
})

test('the College of Education main building has walkable steps up to its recessed door', async context=>{
  const server=await createServer({server:{middlewareMode:true,ws:false,watch:null},appType:'custom'})
  context.after(()=>server.close())
  const {Geography}=await server.ssrLoadModule('/src/geo.ts')
  const {StreetMotion}=await server.ssrLoadModule('/src/street-motion.ts')
  const {educationMain:e,educationMainPoint}=await server.ssrLoadModule('/src/ku-education-main-layout.ts')
  const data=JSON.parse(readFileSync(new URL('../public/world/korea-university.json',import.meta.url),'utf8'))
  const geo=new Geography(data),motion=new StreetMotion(geo,[])
  const start=educationMainPoint(e.door,5.19),stop=educationMainPoint(e.door,-.37)
  const angle=Math.atan2(stop[0]-start[0],stop[1]-start[1])
  const pose=motion.place(...start,geo.meshHeight(...start)+e.pavementLift,angle,'walk')
  assert.ok(pose)
  const moved=motion.move({...pose,angle},Math.hypot(stop[0]-start[0],stop[1]-start[1]),0,'walk')
  assert.ok(Math.hypot(moved.x-stop[0],moved.z-stop[1])<.07,JSON.stringify(moved))
  assert.ok(Math.abs(moved.y-e.floor)<.03)
  assert.equal(geo.hitsBuilding(...educationMainPoint(e.door,-e.recess-.14),e.floor,.21,1.8),true)
  assert.equal(geo.hitsBuilding(...educationMainPoint(e.door-1.22,-.10),e.floor,.21,1.8),true)
  assert.equal(geo.hitsBuilding(...educationMainPoint(12,e.nosing+.27),e.road,.22,1.8),true)
  assert.equal(geo.hitsBuilding(...educationMainPoint(e.door,e.nosing+.27),e.road,.22,1.8),false)
  for(const u of [e.parkingLeft+.25,(e.parkingLeft+e.parkingRight)*.5,e.parkingRight-.25]){
    for(const d of [e.parkingStart+.15,(e.parkingStart+e.parkingEnd)*.5,e.parkingEnd-.15]){
      const point=educationMainPoint(u,d)
      assert.equal(geo.hitsBuilding(...point,geo.meshHeight(...point)+e.pavementLift,.20,1.8),false)
    }
  }
})

test('Sports and Fitness Center lobby, both staircase flights and second-floor court are connected',async context=>{
  const server=await createServer({server:{middlewareMode:true,ws:false,watch:null},appType:'custom'})
  context.after(()=>server.close())
  const {Geography}=await server.ssrLoadModule('/src/geo.ts')
  const {StreetMotion}=await server.ssrLoadModule('/src/street-motion.ts')
  const {sportsCenter:s,sportsClubHall,sportsLocal,sportsPoint}=await server.ssrLoadModule('/src/ku-sports-center-layout.ts')
  const {sportsUpperHall}=await server.ssrLoadModule('/src/ku-sports-upper-layout.ts')
  const data=JSON.parse(readFileSync(new URL('../public/world/korea-university.json',import.meta.url),'utf8'))
  const geo=new Geography(data),motion=new StreetMotion(geo,[])
  const start=sportsPoint(s.doorCenter,3.12)
  let pose=motion.place(...start,geo.meshHeight(...start)+.105,0,'walk')
  assert.ok(pose)
  const walk=(u,d)=>{
    const [x,z]=sportsPoint(u,d)
    const angle=Math.atan2(x-pose.x,z-pose.z),length=Math.hypot(x-pose.x,z-pose.z)
    pose=motion.move({...pose,angle},length,0,'walk')
    assert.ok(Math.hypot(pose.x-x,pose.z-z)<.055,JSON.stringify({target:[u,d],actual:sportsLocal(pose.x,pose.z),y:pose.y}))
  }
  walk(s.doorCenter,-7.59)
  assert.ok(Math.abs(pose.y-s.floor)<.033)
  walk(17.32,sportsClubHall.near-.49)
  walk(17.32,s.stairFar-.62)
  assert.ok(Math.abs(pose.y-(s.floor+s.secondFloor)*.5)<.035)
  walk(15.72,s.stairFar-.62)
  walk(15.72,(sportsUpperHall.doorFar+sportsUpperHall.doorNear)*.5)
  assert.ok(Math.abs(pose.y-s.secondFloor)<.035)
  walk(30.56,(sportsUpperHall.doorFar+sportsUpperHall.doorNear)*.5)
  assert.ok(Math.abs(pose.y-s.secondFloor)<.035)
  walk(15.72,(sportsUpperHall.doorFar+sportsUpperHall.doorNear)*.5)
  walk(15.72,s.stairFar-.62)
  walk(17.32,s.stairFar-.62)
  walk(17.32,sportsClubHall.near-.49)
  walk(s.doorCenter,-7.59)
  walk(s.doorCenter,3.12)
  assert.equal(geo.hitsBuilding(...sportsPoint(8.2,-.41),s.floor,.20,1.8),true)
  assert.equal(geo.hitsBuilding(...sportsPoint(s.doorCenter+1.78,s.portalDepth),s.floor,.20,1.8),true)
  assert.equal(geo.hitsBuilding(...sportsPoint(15.76,s.stairNear-.62),s.floor,.20,1.8),true)
  assert.equal(geo.hitsBuilding(...sportsPoint(29,-.20),s.secondFloor,.20,1.8),true)
})

test('Sports Center club corridor leads through all five doorways and keeps the solid walls and racks impassable',async context=>{
  const server=await createServer({server:{middlewareMode:true,ws:false,watch:null},appType:'custom'})
  context.after(()=>server.close())
  const {Geography}=await server.ssrLoadModule('/src/geo.ts')
  const {StreetMotion}=await server.ssrLoadModule('/src/street-motion.ts')
  const {sportsCenter:s,sportsClubHall:h,sportsClubFixtures,sportsClubs,sportsLocal,sportsPoint,sportsTerrainOpening}=await server.ssrLoadModule('/src/ku-sports-center-layout.ts')
  const data=JSON.parse(readFileSync(new URL('../public/world/korea-university.json',import.meta.url),'utf8'))
  const geo=new Geography(data),motion=new StreetMotion(geo,[])
  const hall=(h.far+h.near)*.5
  const clipped=(u,d)=>{
    const [x,z]=sportsPoint(u,d)
    return sportsTerrainOpening.planes.every(([nx,nz,c])=>nx*x+nz*z>=c)
  }
  assert.equal(clipped(2,-2),true)
  assert.equal(clipped(15,1.35),false)
  assert.ok(geo.meshHeight(...sportsPoint(2,-2))>s.floor+.1)
  let pose=motion.place(...sportsPoint(s.doorCenter,-7.35),s.floor,0,'walk')
  assert.ok(pose)
  const walk=(u,d)=>{
    const [x,z]=sportsPoint(u,d)
    const angle=Math.atan2(x-pose.x,z-pose.z),length=Math.hypot(x-pose.x,z-pose.z)
    pose=motion.move({...pose,angle},length,0,'walk')
    assert.ok(Math.hypot(pose.x-x,pose.z-z)<.055,JSON.stringify({target:[u,d],actual:sportsLocal(pose.x,pose.z),y:pose.y}))
    assert.ok(Math.abs(pose.y-s.floor)<.034)
  }
  walk(s.doorCenter,hall)
  for(const room of sportsClubs){
    if(room.id==='weights'){
      walk(room.left-.70,room.door)
      walk(room.left+3.37,room.door)
      walk(room.left-.70,room.door)
      assert.equal(geo.hitsBuilding(...sportsPoint(room.left+.015,room.door+1.23),s.floor,.20,1.80),true)
      continue
    }
    const edge=room.id==='fencing'?room.near:room.far
    const inward=room.id==='fencing'?-1:1
    walk(room.door,hall)
    walk(room.door,edge+inward*1.95)
    walk(room.door,hall)
    assert.equal(geo.hitsBuilding(...sportsPoint(room.door+room.doorWidth*.5+.45,edge),s.floor,.20,1.8),true)
  }
  for(const rack of sportsClubFixtures){
    assert.equal(geo.hitsBuilding(...sportsPoint((rack.left+rack.right)*.5,(rack.far+rack.near)*.5),s.floor,.20,1.8),true)
  }
})

test('Sports Center upper-level stairs connect the dance studio and third-floor rooms without opening the gym void',async context=>{
  const server=await createServer({server:{middlewareMode:true,ws:false,watch:null},appType:'custom'})
  context.after(()=>server.close())
  const {Geography}=await server.ssrLoadModule('/src/geo.ts')
  const {StreetMotion}=await server.ssrLoadModule('/src/street-motion.ts')
  const {sportsCenter:s,sportsLocal,sportsPoint}=await server.ssrLoadModule('/src/ku-sports-center-layout.ts')
  const {sportsDance,sportsFitness,sportsFitnessEquipment,sportsResearch,sportsSeminar,sportsSmallSeminar,sportsThirdFloor,sportsUpperHall:h}=
    await server.ssrLoadModule('/src/ku-sports-upper-layout.ts')
  const data=JSON.parse(readFileSync(new URL('../public/world/korea-university.json',import.meta.url),'utf8'))
  const geo=new Geography(data),motion=new StreetMotion(geo,[])
  const hall=-10.25,right=17.31,left=15.74,turn=s.stairFar-.64
  let pose=motion.place(...sportsPoint(5.64,hall),s.secondFloor,0,'walk')
  assert.ok(pose)
  const walk=(u,d)=>{
    const [x,z]=sportsPoint(u,d)
    const angle=Math.atan2(x-pose.x,z-pose.z),length=Math.hypot(x-pose.x,z-pose.z)
    pose=motion.move({...pose,angle},length,0,'walk')
    assert.ok(Math.hypot(pose.x-x,pose.z-z)<.055,JSON.stringify({goal:[u,d],actual:sportsLocal(pose.x,pose.z),y:pose.y}))
  }
  walk(sportsDance.door,hall)
  walk(sportsDance.door,-6.86)
  assert.ok(Math.abs(pose.y-(s.secondFloor+sportsDance.elevation))<.034)
  walk(sportsDance.door,hall)
  walk(right,hall)
  walk(right,turn)
  walk(left,turn)
  walk(left,hall)
  assert.ok(Math.abs(pose.y-sportsThirdFloor)<.034)
  walk(sportsFitness.door,hall)
  walk(sportsFitness.door,-13.45)
  assert.ok(Math.abs(pose.y-(sportsThirdFloor+sportsFitness.elevation))<.034)
  walk(sportsFitness.door,hall)
  for(const room of [sportsResearch,sportsSmallSeminar,sportsSeminar]){
    walk(room.door,hall)
    walk(room.door,h.near+.75)
    assert.ok(Math.abs(pose.y-sportsThirdFloor)<.034)
    if(room===sportsResearch){
      walk(room.door,-3.91)
      walk(9.15,-3.91)
      walk(room.door,-3.91)
    }
    walk(room.door,hall)
  }
  walk(left,hall)
  walk(left,turn)
  walk(right,turn)
  walk(right,hall)
  assert.ok(Math.abs(pose.y-s.secondFloor)<.034)
  const rack=sportsFitnessEquipment[0]
  assert.equal(geo.hitsBuilding(...sportsPoint((rack.left+rack.right)*.5,(rack.far+rack.near)*.5),sportsThirdFloor+.05,.20,1.8),true)
  assert.equal(geo.hitsBuilding(...sportsPoint(18.39,hall),sportsThirdFloor,.20,1.8),true)
  assert.equal(geo.hitsBuilding(...sportsPoint(4.0,h.near+.02),s.secondFloor,.20,1.8),true)
  assert.equal(geo.hitsBuilding(...sportsPoint(6.21,-7.72),sportsThirdFloor,.20,1.8),true)
})

test('Sports Center washrooms preserve both hall entrances, floor thresholds and private stall walls',async context=>{
  const server=await createServer({server:{middlewareMode:true,ws:false,watch:null},appType:'custom'})
  context.after(()=>server.close())
  const {Geography}=await server.ssrLoadModule('/src/geo.ts')
  const {StreetMotion}=await server.ssrLoadModule('/src/street-motion.ts')
  const {sportsCenter:s,sportsLocal,sportsPoint}=await server.ssrLoadModule('/src/ku-sports-center-layout.ts')
  const {sportsWashRooms,sportsShowerStalls,sportsDryWashLift,sportsWetWashLift}=await server.ssrLoadModule('/src/ku-sports-wash-layout.ts')
  const data=JSON.parse(readFileSync(new URL('../public/world/korea-university.json',import.meta.url),'utf8'))
  const geo=new Geography(data),motion=new StreetMotion(geo,[])
  for(const room of sportsWashRooms){
    const base=room.floor===1?s.floor:s.secondFloor
    const hall=room.hall+.91
    const [x,z]=sportsPoint(room.entry,hall)
    let pose=motion.place(x,z,base,0,'walk')
    assert.ok(pose)
    const walk=(u,d)=>{
      const [px,pz]=sportsPoint(u,d)
      const angle=Math.atan2(px-pose.x,pz-pose.z),length=Math.hypot(px-pose.x,pz-pose.z)
      pose=motion.move({...pose,angle},length,0,'walk')
      assert.ok(Math.hypot(pose.x-px,pose.z-pz)<.055,JSON.stringify({
        floor:room.floor,target:[u,d],actual:sportsLocal(pose.x,pose.z),y:pose.y,
      }))
    }
    walk(room.entry,room.sideDoor)
    walk(2.48,room.sideDoor)
    walk(2.48,-15.04)
    assert.ok(Math.abs(pose.y-(base+sportsDryWashLift))<.024)
    walk(2.48,room.sideDoor)
    const aisle=room.vestibuleRight+.60
    walk(aisle,room.sideDoor)
    const stalls=sportsShowerStalls(room)
    const open=stalls.find(stall=>stall.open && stall.side===1)
    const closed=stalls.find(stall=>!stall.open)
    assert.ok(open&&closed)
    walk(aisle,open.door)
    walk(open.edge-.47,open.door)
    assert.ok(Math.abs(pose.y-(base+sportsWetWashLift))<.025)
    walk(aisle,open.door)
    walk(aisle,room.sideDoor)
    walk(room.entry,room.sideDoor)
    walk(room.entry,hall)
    assert.ok(Math.abs(pose.y-base)<.025)
    assert.equal(geo.hitsBuilding(...sportsPoint(closed.edge,closed.door),base+sportsDryWashLift,.20,1.8),true)
    assert.equal(geo.hitsBuilding(...sportsPoint(room.left+.32,room.sinkFar+.26),base+sportsDryWashLift,.20,1.8),true)
  }
})

test('Sports Center support rooms are reachable through their documented doors and keep the partitions and furniture solid',async context=>{
  const server=await createServer({server:{middlewareMode:true,ws:false,watch:null},appType:'custom'})
  context.after(()=>server.close())
  const {Geography}=await server.ssrLoadModule('/src/geo.ts')
  const {StreetMotion}=await server.ssrLoadModule('/src/street-motion.ts')
  const {sportsCenter:s,sportsLocal,sportsPoint}=await server.ssrLoadModule('/src/ku-sports-center-layout.ts')
  const {sportsSupportRooms}=await server.ssrLoadModule('/src/ku-sports-support-layout.ts')
  const data=JSON.parse(readFileSync(new URL('../public/world/korea-university.json',import.meta.url),'utf8'))
  const geo=new Geography(data),motion=new StreetMotion(geo,[])
  function route(u,d,y,targets){
    let pose=motion.place(...sportsPoint(u,d),y,0,'walk')
    assert.ok(pose)
    for(const [targetU,targetD] of targets){
      const [x,z]=sportsPoint(targetU,targetD)
      const angle=Math.atan2(x-pose.x,z-pose.z),length=Math.hypot(x-pose.x,z-pose.z)
      pose=motion.move({...pose,angle},length,0,'walk')
      assert.ok(Math.hypot(pose.x-x,pose.z-z)<.056,JSON.stringify({target:[targetU,targetD],actual:sportsLocal(pose.x,pose.z),y:pose.y}))
    }
    return pose
  }
  route(38,-10.35,s.floor,[[40.24,-12.44],[40.24,-15.45],[40.24,-12.44],[42.13,-12.44],[42.13,-16.40],[42.13,-12.44]])
  route(14.10,-10.35,s.floor,[[14.10,-12.89],[14.17,-14.38],[14.17,-16.52],[14.17,-14.38],[14.10,-10.35]])
  route(12.85,-10.15,s.secondFloor,[[12.85,-6.88],[13.07,-6.88],[13.07,-3.30],[13.07,-6.88],[12.85,-6.88],[12.85,-10.15]])
  route(10.84,-10.15,s.secondFloor,[[10.84,-14.93],[10.84,-10.15]])
  const restroom=route(6.86,-10.15,s.secondFloor,[[6.86,-13.21],[6.97,-15.02],[6.97,-16.56]])
  assert.ok(Math.abs(restroom.y-(s.secondFloor+.07))<.032)
  route(6.86,-10.15,s.secondFloor,[[6.86,-14.64],[8.24,-14.64],[6.86,-14.64],[6.86,-10.15]])
  const office=sportsSupportRooms.find(room=>room.id==='department')
  const lockers=sportsSupportRooms.find(room=>room.id==='lockers')
  assert.ok(office&&lockers)
  assert.equal(geo.hitsBuilding(...sportsPoint(15.48,-6.96),s.secondFloor,.21,1.8),true)
  assert.equal(geo.hitsBuilding(...sportsPoint(lockers.right+.02,-16.39),s.floor,.21,1.8),true)
  assert.equal(geo.hitsBuilding(...sportsPoint(office.right-.79,office.near),s.secondFloor,.21,1.8),true)
})


test('Inchon Memorial Hall steps lead into the entrance arch and stop at the glass doors',async context=>{
  const server=await createServer({server:{middlewareMode:true,ws:false,watch:null},appType:'custom'})
  context.after(()=>server.close())
  const {inchonCenter,inchonDoor,inchonFloor,inchonPoint,inchonStairs}=await server.ssrLoadModule('/src/ku-inchon-hall-layout.ts')
  const { Geography }=await server.ssrLoadModule('/src/geo.ts')
  const data=JSON.parse(readFileSync(new URL('../public/world/korea-university.json',import.meta.url),'utf8'))
  const geo=new Geography(data)
  const floor=inchonFloor((x,z)=>geo.meshHeight(x,z))
  let ground=geo.meshHeight(...inchonPoint(inchonCenter,inchonStairs.bottom+.2))
  for(let depth=inchonStairs.bottom-.01;depth> -inchonDoor.depth+.35;depth-=.075) {
    const point=inchonPoint(inchonCenter,depth)
    const next=geo.walkHeight(...point,ground)
    assert.ok(next!==undefined && Math.abs(next-ground)<.24, 'unwalkable tread at depth '+depth)
    assert.equal(geo.hitsBuilding(...point,next,.22,1.8),false)
    ground=next
  }
  assert.equal(ground,floor)
  assert.equal(geo.hitsBuilding(...inchonPoint(inchonCenter,-inchonDoor.depth+.10),floor,.22,1.8),true)
  assert.equal(geo.hitsBuilding(...inchonPoint(inchonCenter+inchonDoor.half+.07,-.8),floor,.22,1.8),true)
})


test('Inchon Memorial Hall courtyard connects across and around both dry fountain basins',async context=>{
  const server=await createServer({server:{middlewareMode:true,ws:false,watch:null},appType:'custom'})
  context.after(()=>server.close())
  const {Geography}=await server.ssrLoadModule('/src/geo.ts')
  const {StreetMotion}=await server.ssrLoadModule('/src/street-motion.ts')
  const data=JSON.parse(readFileSync(new URL('../public/world/korea-university.json',import.meta.url),'utf8'))
  assert.equal(data.roads.filter(road=>isInchonCourtLoop(road[6])).length,1)
  assert.equal(data.roads.filter(road=>isInchonCourtCrossPath(road[6])).length,1)
  const geo=new Geography(data)
  const motion=new StreetMotion(geo,[])
  const mid=inchonCourtSpan*.5
  const walk=(route)=>{
    const point=inchonCourtPoint(...route[0])
    let pose=motion.place(...point,geo.meshHeight(...point),0,'walk')
    assert.ok(pose)
    for(const [u,d] of route.slice(1)) {
      const [x,z]=inchonCourtPoint(u,d)
      const length=Math.hypot(x-pose.x,z-pose.z)
      pose=motion.move({...pose,angle:Math.atan2(x-pose.x,z-pose.z)},length,0,'walk')
      assert.ok(Math.hypot(x-pose.x,z-pose.z)<.06,JSON.stringify({u,d,pose}))
    }
  }
  walk([[mid,8.1],[mid,6.1],[mid,0],[mid,-6.1],[mid,-8.1]])
  walk([[mid,-8.2],[0,-8.2],[-5.8,-5.8],[-8.2,0],[-5.8,5.8],[0,8.2],[mid,8.2],
    [inchonCourtSpan,8.2],[inchonCourtSpan+5.8,5.8],[inchonCourtSpan+8.2,0],
    [inchonCourtSpan+5.8,-5.8],[inchonCourtSpan,-8.2],[mid,-8.2]])
  for(const {center} of inchonFountains) {
    const height=geo.meshHeight(...center)
    assert.equal(geo.isWater(...center),false)
    assert.equal(geo.hitsBuilding(...center,height,.22,1.8),true)
    assert.equal(geo.walkHeight(...center,height),undefined)
  }
  assert.equal(geo.isWater(-375.5,14),false)
  assert.ok(geo.meshHeight(-375.5,14)>48)
})

test('Inchon Memorial Hall rock-side walkway continues uphill with a solid catchment edge',async context=>{
  const server=await createServer({server:{middlewareMode:true,ws:false,watch:null},appType:'custom'})
  context.after(()=>server.close())
  const {Geography}=await server.ssrLoadModule('/src/geo.ts')
  const {StreetMotion}=await server.ssrLoadModule('/src/street-motion.ts')
  const {inchonRockOpenings,inchonRockSection}=await server.ssrLoadModule('/src/ku-inchon-rock-layout.ts')
  const data=JSON.parse(readFileSync(new URL('../public/world/korea-university.json',import.meta.url),'utf8'))
  const geo=new Geography(data)
  const motion=new StreetMotion(geo,[])
  const route=[[-377.8,22],[-378.5,18.5],[-379,14.0],[-379.8,9.5],[-380.4,5],[-380.9,1.1]]
  const [x,z]=route[0]
  let pose=motion.place(x,z,geo.meshHeight(x,z),0,'walk')
  assert.ok(pose)
  const base=pose.y
  for(const [x,z] of route.slice(1)) {
    const length=Math.hypot(x-pose.x,z-pose.z)
    pose=motion.move({...pose,angle:Math.atan2(x-pose.x,z-pose.z)},length,0,'walk')
    assert.ok(Math.hypot(x-pose.x,z-pose.z)<.055,JSON.stringify({x,z,pose}))
  }
  assert.ok(pose.y>base+.55)
  const section=inchonRockSection(14)
  const curb=section.edge
  const basin=[curb+1,14]
  assert.equal(geo.isWater(...basin),false)
  assert.equal(geo.hitsBuilding(...basin,geo.meshHeight(...basin),.22,1.8),true)
  const inside=(x,z)=>inchonRockOpenings().some(({planes})=>planes.every(([nx,nz,c])=>x*nx+z*nz>=c))
  assert.equal(inside(...basin),true)
  assert.equal(inside(curb-.7,14),false)
  assert.equal(geo.hitsBuilding(curb,14,geo.meshHeight(curb,14)+8,.22,1.8),false)
})

test('Sudang Faculty House bridge joins the campus path and garden',async context=>{
  const server=await createServer({server:{middlewareMode:true,ws:false,watch:null},appType:'custom'})
  context.after(()=>server.close())
  const {Geography}=await server.ssrLoadModule('/src/geo.ts')
  const {StreetMotion}=await server.ssrLoadModule('/src/street-motion.ts')
  const {sudangBollards,sudangBridge,sudangDeck,sudangDoor,sudangLowerPath,sudangPoint,sudangTennisOpening}=await server.ssrLoadModule('/src/ku-sudang-layout.ts')
  const data=JSON.parse(readFileSync(new URL('../public/world/korea-university.json',import.meta.url),'utf8'))
  const geo=new Geography(data),motion=new StreetMotion(geo,[])
  const floor=sudangDeck((x,z)=>geo.meshHeight(x,z))
  const u=sudangDoor.center
  const start=sudangPoint(u,sudangBridge.landing+.25)
  let pose=motion.place(...start,geo.meshHeight(...start),0,'walk')
  assert.ok(pose)
  for(const [targetU,targetD] of [[u,39],[u,25],[u,4],[u,.55],[u,5],[16,5],[16,12],[u,12],[u,37],[u,51.99]]) {
    const [x,z]=sudangPoint(targetU,targetD)
    pose=motion.move({...pose,angle:Math.atan2(x-pose.x,z-pose.z)},Math.hypot(x-pose.x,z-pose.z),0,'walk')
    assert.ok(Math.hypot(x-pose.x,z-pose.z)<.06,JSON.stringify({targetU,targetD,pose}))
  }
  assert.equal(geo.hitsBuilding(...sudangPoint(u+.52,-.06),floor,.22,1.8),true)
  assert.equal(geo.hitsBuilding(...sudangPoint(sudangBridge.left,36),floor,.22,1.8),true)
  assert.equal(geo.hitsBuilding(...sudangPoint(36,31.45),floor,.22,1.8),true)
  const [x,z]=sudangPoint(24,15)
  assert.ok(sudangTennisOpening().planes.every(([nx,nz,c])=>nx*x+nz*z>=c))
  assert.equal(geo.hitsBuilding(x,z,floor-4.6,.22,1.8),true)
  const [pathX,pathZ]=sudangPoint(45.1,14)
  assert.equal(geo.walkHeight(pathX,pathZ,geo.meshHeight(pathX,pathZ)),geo.meshHeight(pathX,pathZ)+sudangLowerPath.lift)
  const [postX,postZ]=sudangPoint(...sudangBollards[2])
  assert.equal(geo.hitsBuilding(postX,postZ,geo.meshHeight(postX,postZ)+sudangLowerPath.lift,.22,1.8),true)
})


test('Songrim opens through the single folded door and keeps the windows, walls and tables solid',async context=>{
  const server=await createServer({server:{middlewareMode:true,ws:false,watch:null},appType:'custom'})
  context.after(()=>server.close())
  const {Geography}=await server.ssrLoadModule('/src/geo.ts')
  const {StreetMotion}=await server.ssrLoadModule('/src/street-motion.ts')
  const {songrimFloor,songrimHinge,songrimLeaf,songrimRoom,songrimTables,sudangDoor,sudangPoint}=await server.ssrLoadModule('/src/ku-sudang-layout.ts')
  const data=JSON.parse(readFileSync(new URL('../public/world/korea-university.json',import.meta.url),'utf8'))
  const geo=new Geography(data),motion=new StreetMotion(geo,[])
  const floor=songrimFloor((x,z)=>geo.meshHeight(x,z))
  const u=songrimHinge+songrimLeaf*.53
  const start=sudangPoint(u,3.5)
  let pose=motion.place(...start,floor,0,'walk')
  assert.ok(pose)
  for(const [tu,td] of [[u,.20],[u,-.75],[u,-3.45],[u,-8.11],[19.39,-8.11],[u,-8.11],[u,-.72],[u,3.4]]) {
    const [x,z]=sudangPoint(tu,td)
    pose=motion.move({...pose,angle:Math.atan2(x-pose.x,z-pose.z)},Math.hypot(x-pose.x,z-pose.z),0,'walk')
    assert.ok(Math.hypot(x-pose.x,z-pose.z)<.056,JSON.stringify({tu,td,pose}))
  }
  for(const [u,d] of [[sudangDoor.center+.40,-.07],[songrimHinge+.065,-.48],[17.54,-.09],[20.42,songrimRoom.back+.1],songrimTables[4]]) {
    assert.equal(geo.hitsBuilding(...sudangPoint(u,d),floor,.22,1.8),true)
  }
  assert.equal(geo.hitsBuilding(...sudangPoint(u,-.34),floor,.22,1.8),false)
  assert.equal(geo.hitsBuilding(...sudangPoint(u,-.34),floor-3.5,.22,1.8),true)
})

test('Dongwon Hall stairs and ramp reach the facade while the marker wall stays solid', async context => {
  const server=await createServer({
    configFile:false,optimizeDeps:{noDiscovery:true},
    server:{middlewareMode:true,ws:false,watch:null},appType:'custom',
  })
  context.after(()=>server.close())
  const {Geography}=await server.ssrLoadModule('/src/geo.ts')
  const {StreetMotion}=await server.ssrLoadModule('/src/street-motion.ts')
  const {dongwonCenter,dongwonFloor,dongwonLanding,dongwonMarker,dongwonPoint,dongwonRamp}=
    await import('../src/ku-dongwon-layout.ts')
  const data=JSON.parse(readFileSync(new URL('../public/world/korea-university.json',import.meta.url),'utf8'))
  const geo=new Geography(data)
  const terrain=(x,z)=>geo.meshHeight(x,z)
  const floor=dongwonFloor(terrain)
  const start=dongwonPoint(dongwonCenter,3.95),end=dongwonPoint(dongwonCenter,.37)
  const angle=Math.atan2(end[0]-start[0],end[1]-start[1])
  const motion=new StreetMotion(geo,[])
  let position={...motion.place(...start,terrain(...start),angle,'walk'),angle}
  for(let i=0;i<71;i++) position=motion.move(position,.05,0,'walk')
  assert.ok(Math.hypot(position.x-end[0],position.z-end[1])<.07)
  assert.equal(position.y,floor)
  const marker=dongwonPoint((dongwonMarker.left+dongwonMarker.right)*.5,dongwonMarker.front)
  assert.equal(geo.hitsBuilding(...marker,terrain(...marker),.21,1.8),true)
  const ramp=dongwonRamp, d=(ramp.back+ramp.front)*.5
  let previous=terrain(...dongwonPoint(ramp.start,d))
  for(let u=ramp.start+.01;u<dongwonLanding.left+.17;u+=.1) {
    const point=dongwonPoint(u,d)
    const height=geo.walkHeight(...point,previous)
    assert(height>=previous-.01 && height<=floor)
    assert.equal(geo.hitsBuilding(...point,height,.21,1.8),false)
    previous=height
  }
  assert.equal(previous,floor)
})

test('Main Hall annex ramp reaches the glass doors and leaves the lane clear', async context => {
  const server=await createServer({
    configFile:false,optimizeDeps:{noDiscovery:true},
    server:{middlewareMode:true,ws:false,watch:null},appType:'custom',
  })
  context.after(()=>server.close())
  const {Geography}=await server.ssrLoadModule('/src/geo.ts')
  const {StreetMotion}=await server.ssrLoadModule('/src/street-motion.ts')
  const {annexEntry,annexEntryLevel,annexLawn,annexLawnLevel,mainServicePoint,serviceMirror}=await import('../src/ku-main-service-layout.ts')
  const data=JSON.parse(readFileSync(new URL('../public/world/korea-university.json',import.meta.url),'utf8'))
  const geo=new Geography(data),motion=new StreetMotion(geo,[])
  const ground=(x,z)=>geo.meshHeight(x,z)
  const e=annexEntry,u=e.left+e.rampWidth*.5
  const start=mainServicePoint(u,e.road+.76),end=mainServicePoint(u,e.back+.46)
  const angle=Math.atan2(end[0]-start[0],end[1]-start[1])
  const located=motion.place(...start,ground(...start),angle,'walk')
  assert.ok(located)
  let pose={...located,angle}
  const steps=Math.round(Math.hypot(end[0]-start[0],end[1]-start[1])/.055)
  for(let i=0;i<steps;i++) pose=motion.move(pose,.055,0,'walk')
  assert.ok(Math.hypot(pose.x-end[0],pose.z-end[1])<.061)
  const level=annexEntryLevel(e.landing,ground)
  assert.equal(pose.y,level)
  for(const point of [mainServicePoint(u,e.back),mainServicePoint(e.right,e.landing-.4)]) {
    assert.equal(geo.hitsBuilding(...point,level,.21,1.8),true)
  }
  const lawn=annexLawn,atLawn=mainServicePoint(-1.05,lawn.back+.56)
  const lawnLevel=annexLawnLevel(-1.05,lawn.back+.56,ground)
  assert.equal(geo.walkHeight(...atLawn,lawnLevel),lawnLevel)
  assert.equal(geo.hitsBuilding(...mainServicePoint(-1.05,lawn.back+.07),lawnLevel,.21,1.8),true)
  const mirror=mainServicePoint(serviceMirror.u,serviceMirror.d)
  assert.equal(geo.hitsBuilding(...mirror,ground(...mirror),.21,1.8),true)
  const lane=mainServicePoint(serviceMirror.u,serviceMirror.d+.96)
  assert.equal(geo.hitsBuilding(...lane,ground(...lane),.21,1.8),false)
})

test('Squirrel Lane stairs connect the rear road to the upper path and block the railing', async context => {
  const server=await createServer({
    configFile:false,optimizeDeps:{noDiscovery:true},
    server:{middlewareMode:true,ws:false,watch:null},appType:'custom',
  })
  context.after(()=>server.close())
  const {Geography}=await server.ssrLoadModule('/src/geo.ts')
  const {StreetMotion}=await server.ssrLoadModule('/src/street-motion.ts')
  const {exchangeName,exchangePoint,printWorksName,squirrelStairs,squirrelTreads}=await import('../src/ku-squirrel-lane-layout.ts')
  const data=JSON.parse(readFileSync(new URL('../public/world/korea-university.json',import.meta.url),'utf8'))
  const geo=new Geography(data),motion=new StreetMotion(geo,[])
  assert(geo.data.buildings.some(building=>building[4]===exchangeName && building[1]===2))
  assert(geo.data.buildings.some(building=>building[4]===printWorksName && building[1]===1))

  const ground=(x,z)=>geo.meshHeight(x,z),s=squirrelStairs,u=(s.left+s.right)*.5
  const start=exchangePoint(u,s.foot+.77),finish=exchangePoint(u,s.end-.32)
  const angle=Math.atan2(finish[0]-start[0],finish[1]-start[1])
  const located=motion.place(...start,ground(...start),angle,'walk')
  assert.ok(located)
  let pose={...located,angle},before=pose.y
  const distance=Math.hypot(finish[0]-start[0],finish[1]-start[1])
  const steps=Math.ceil(distance/.06)
  for(let i=0;i<steps;i++) pose=motion.move(pose,distance/steps,0,'walk')
  assert.ok(Math.hypot(pose.x-finish[0],pose.z-finish[1])<.09,JSON.stringify(pose))
  assert.ok(pose.y-before>2.2)
  const rail=exchangePoint(s.left,-4.4)
  const {low,rise,step}=squirrelTreads(ground)
  const height=low+rise*(Math.floor((s.foot+4.4)/step)+1)
  assert.equal(geo.hitsBuilding(...rail,height,.22,1.8),true)
})

test('Main Hall rear stairs and ramp reach the closed door threshold', async context => {
  const server=await createServer({
    configFile:false,optimizeDeps:{noDiscovery:true},
    server:{middlewareMode:true,ws:false,watch:null},appType:'custom',
  })
  context.after(()=>server.close())
  const {Geography}=await server.ssrLoadModule('/src/geo.ts')
  const {StreetMotion}=await server.ssrLoadModule('/src/street-motion.ts')
  const {campusWorld}=await server.ssrLoadModule('/src/ku-campus-layout.ts')
  const {mainHallBack,mainHallTowerU,rearHallEntry,rearHallRamp,rearHallSill}=await server.ssrLoadModule('/src/ku-main-hall-layout.ts')
  const data=JSON.parse(readFileSync(new URL('../public/world/korea-university.json',import.meta.url),'utf8'))
  const geo=new Geography(data),motion=new StreetMotion(geo,[])
  const ground=(x,z)=>geo.meshHeight(x,z),top=rearHallSill(ground)
  const e=rearHallEntry,r=rearHallRamp
  const follow=(points)=>{
    const first=campusWorld(...points[0])
    let pose={x:first[0],z:first[1],y:ground(...first),angle:0}
    for(const point of points.slice(1)) {
      const [x,z]=campusWorld(...point)
      const dx=x-pose.x,dz=z-pose.z,angle=Math.atan2(dx,dz)
      const distance=Math.hypot(dx,dz),count=Math.ceil(distance/.048)
      pose={...pose,angle}
      for(let i=0;i<count;i++) pose=motion.move(pose,distance/count,0,'walk')
      assert.ok(Math.hypot(pose.x-x,pose.z-z)<.08,JSON.stringify({point,pose}))
    }
    assert.equal(pose.y,top)
  }
  follow([[mainHallTowerU,e.foot+.63],[mainHallTowerU,mainHallBack+.36]])
  const rampCenter=(r.back+r.front)*.5
  follow([[r.right+.49,rampCenter],[e.right-.36,rampCenter],[mainHallTowerU,mainHallBack+.36]])
  assert.equal(geo.hitsBuilding(...campusWorld(mainHallTowerU,mainHallBack+.06),top,.22,1.8),true)
  assert.equal(geo.hitsBuilding(...campusWorld(r.left+.35,r.front),top,.22,1.8),true)
})

test('No. 6 on Goryeodae-ro 27-gil keeps the doors, exterior stairs, and parking access walkable', async context => {
  const server=await createServer({
    configFile:false,optimizeDeps:{noDiscovery:true},
    server:{middlewareMode:true,ws:false,watch:null},appType:'custom',
  })
  context.after(()=>server.close())
  const {Geography}=await server.ssrLoadModule('/src/geo.ts')
  const {StreetMotion}=await server.ssrLoadModule('/src/street-motion.ts')
  const {rearSixCoffee,rearSixCoffeeCounter,rearSixDiningFloor,rearSixFloor,rearSixName,rearSixParking,rearSixPoint,rearSixPole,rearSixStair,rearSixStudio}=
    await server.ssrLoadModule('/src/ku-rear-six-layout.ts')
  const data=JSON.parse(readFileSync(new URL('../public/world/korea-university.json',import.meta.url),'utf8'))
  const geo=new Geography(data),motion=new StreetMotion(geo,[])
  assert.equal(geo.data.buildings.filter(building=>building[4]===rearSixName).length,1)
  const ground=(x,z)=>geo.meshHeight(x,z),base=rearSixFloor(ground)
  const walk=(stops)=>{
    const p=rearSixPoint(...stops[0])
    let pose={x:p[0],z:p[1],y:ground(...p),angle:0}
    for(const stop of stops.slice(1)) {
      const [x,z]=rearSixPoint(...stop)
      const dx=x-pose.x,dz=z-pose.z,distance=Math.hypot(dx,dz)
      const count=Math.ceil(distance/.054)
      pose={...pose,angle:Math.atan2(dx,dz)}
      for(let i=0;i<count;i++) pose=motion.move(pose,distance/count,0,'walk')
      assert.ok(Math.hypot(pose.x-x,pose.z-z)<.09,JSON.stringify({stop,pose}))
    }
    return pose.y
  }
  for(const store of [rearSixCoffee,rearSixStudio]) {
    const u=(store.doorLeft+store.doorRight)*.5
    assert.equal(walk([[u,-1.44],[u,2.00]]),base)
    assert.equal(geo.hitsBuilding(...rearSixPoint(store.left+.2,.08),base,.21,1.8),true)
  }
  const s=rearSixStair,u=(s.left+s.right)*.5
  assert.equal(walk([[u,-1.30],[u,5.99],[.91,5.99]]),rearSixDiningFloor(ground))
  const k=rearSixCoffeeCounter
  assert.equal(geo.hitsBuilding(...rearSixPoint(k.left+.45,k.near+.32),base,.21,1.8),true)
  const point=rearSixPoint(rearSixPole.u,rearSixPole.d)
  assert.equal(geo.hitsBuilding(...point,ground(...point),.21,1.8),true)
  const parkingU=rearSixParking.left+2.01
  walk([[parkingU,-4.29],[parkingU,4.52],[parkingU,-4.29]])
  for(const [u,d] of [[rearSixParking.left,3.95],[parkingU,rearSixParking.end]]) {
    const point=rearSixPoint(u,d)
    assert.equal(geo.hitsBuilding(...point,ground(...point),.21,1.8),true)
  }
})
