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
const {lawnFlights,lawnBase,lawnCrest,lawnToe,lawnSteps,lawnRise,lawnLift}=await vite.ssrLoadModule('/src/ku-main-hall-lawn-layout.ts')
const motion=new StreetMotion(campus,streetLamps(campus))
function pose(u,v) {
  const [x,z]=campusWorld(u,v)
  return {x,z,y:campus.meshHeight(x,z)+lawnLift,angle:campusHeading}
}

test('Main Hall bank has distinct lower lawn, grass slope and upper road',()=>{
  const y=v=>campus.meshHeight(...campusWorld(12,v))
  assert.ok(y(121)-y(96)<.3)
  assert.ok(Math.abs(y(lawnCrest)-y(lawnToe)-lawnRise)<.001)
  assert.ok(Math.abs(y(133)-y(lawnCrest))<.01)
  assert.ok(y(169)>y(133)+2)
})

for(const {u,half} of lawnFlights){
  test('Main Hall lawn stairs climb and descend every tread at '+u,()=>{
    const run=(lawnCrest-lawnToe)/lawnSteps
    let p=pose(u,lawnToe-run/2)
    for(const sign of [1,-1]){
      for(let i=0;i<=lawnSteps;i++){
        p=motion.move(p,sign*run,0,'walk')
        assert.equal(p.blocked,false)
        const step=sign===1 ? Math.min(i+1,lawnSteps) : lawnSteps-i
        const y=lawnBase+lawnLift+step*lawnRise/lawnSteps
        assert.ok(Math.abs(p.y-y)<.005,'expected '+y+' got '+p.y)
      }
    }
    assert.ok(motion.move(pose(u+half+.2,lawnToe-1),2,0,'walk').blocked)
  })
}

test('Main Hall central approach stays open from the plaza to the entrance steps',()=>{
  const p=motion.move(pose(-.45,96),107,0,'walk')
  assert.ok(p.travelled>106.9,JSON.stringify(p))
})

test('Main Hall bank blocks cars without closing the upper road',()=>{
  assert.ok(motion.move(pose(-.45,lawnToe-3),8,0,'drive').blocked)
  const road={...pose(-10,132.65),angle:campusHeading-Math.PI/2}
  assert.ok(motion.move(road,18,0,'drive').travelled>17.9)
})

test('Main Hall plaza students use stone flights in both directions',async()=>{
  const {createWalkLoops}=await vite.ssrLoadModule('/src/pedestrian-paths.ts')
  const {campusLocal}=await vite.ssrLoadModule('/src/ku-campus-layout.ts')
  const paths=await createWalkLoops(campus)
  for(const name of ['중앙광장 동측','중앙광장 서측']){
    const {frames}=paths.find(path=>path.name===name)
    const directions=new Set()
    for(let i=4;i<frames.length;i+=4){
      const [u,v]=campusLocal(frames[i],frames[i+2])
      if(v<lawnToe || v>lawnCrest)continue
      assert.ok(lawnFlights.some(f=>Math.abs(u-f.u)<f.half-.3),name+' '+u)
      directions.add(Math.sign(v-campusLocal(frames[i-4],frames[i-2])[1]))
    }
    assert.deepEqual(directions,new Set([-1,1]))
  }
})

test('본관 앞 산책로 벤치와 나무 사이에 통과 가능한 공간이 있다',async()=>{
  const {hallSeats,hallShade,hallWalkV}=await vite.ssrLoadModule('/src/ku-main-hall-lawn-layout.ts')
  assert.equal(hallSeats.filter(u=>u<0).length,2)
  assert.equal(hallSeats.filter(u=>u>0).length,2)
  for(const u of [...hallSeats,...hallShade]){
    const blocked=v=>{
      const p=pose(u,v)
      return campus.hitsBuilding(p.x,p.z,p.y,.23,1.8)
    }
    assert.ok(blocked(hallWalkV))
    assert.ok(!blocked(hallWalkV+1.3))
    assert.ok(!blocked(hallWalkV-1.3))
  }
})

test('호상과 백주년기념관 사이 차도는 급격한 단차나 횡경사가 없다',()=>{
  const y=(u,v)=>campus.meshHeight(...campusWorld(u,v))
  for(let u=45;u<=154;u++){
    assert.ok(Math.abs(y(u,132)-y(u-1,132))<.1)
    assert.ok(Math.abs(y(u,135)-y(u,129))<.12)
  }
})

test('본관 전면의 넓은 세 단, 판석 참과 아치 안쪽 세 단을 양방향으로 통과한다',async()=>{
  const {hallApron,hallThreshold,mainHallTowerU:u,mainHallFront,mainHallStepHeight,mainHallStairHeight}=await vite.ssrLoadModule('/src/ku-main-hall-layout.ts')
  const ground=(x,z)=>campus.meshHeight(x,z)
  const at=v=>mainHallStairHeight(...campusWorld(u,v),ground)
  const landing=mainHallStepHeight(0,ground)
  for(let i=0;i<3;i++){
    assert.ok(Math.abs(at(hallApron.foot+(i+.5)*hallApron.run)-landing-.135*(i-2))<.001)
    assert.ok(Math.abs(at(hallThreshold+.39*i+.17)-landing-.164*(i+1))<.001)
  }
  assert.equal(at(hallThreshold-.05),landing)
  const from=hallApron.foot-.42,run=mainHallFront-.48-from
  const top=motion.move(pose(u,from),run,0,'walk')
  assert.ok(!top.blocked && Math.abs(top.y-landing-.492)<.005)
  const down=motion.move(top,-run,0,'walk')
  assert.ok(!down.blocked && Math.abs(down.travelled-run)<.01)
})

test('The upper lawn is level across the seating walk, with clearance behind the plinth',async()=>{
  const {hallShade,hallFigure,hallShrubs,hallWalkV}=await vite.ssrLoadModule('/src/ku-main-hall-lawn-layout.ts')
  const {u,v}=hallFigure
  assert.equal(hallShade.length,2)
  const heights=Array.from({length:45},(_,i)=>pose(i-22,hallWalkV).y)
  assert.ok(Math.max(...heights)-Math.min(...heights)<.12)
  for(const [x,y] of [[u,v],...hallShrubs.map(x=>[x,169.72])]){
    const p=pose(x,y)
    assert.ok(campus.hitsBuilding(p.x,p.z,p.y,.23,1.8))
  }
  for(let x=-24;x<=26;x+=.25){
    const p=pose(x,171.71)
    assert.equal(campus.hitsBuilding(p.x,p.z,p.y,.23,1.8),false,'walk blocked at '+x)
  }
  for(let x=-30;x<31;x+=3){
    for(let z=144;z<201;z+=.25)
      assert.ok(Math.abs(pose(x,z+.25).y-pose(x,z).y)<.16,'discontinuous grade '+[x,z])
  }
})

test('Upper lawn paving covers the underlying paths and preserves edging and tree pits',async()=>{
  const {GeometryBatch}=await vite.ssrLoadModule('/src/meshes.ts')
  const {drawHallGarden}=await vite.ssrLoadModule('/src/ku-hall-garden.ts')
  const {kuRoadAsphalt,kuRoadPaint}=await vite.ssrLoadModule('/src/ku-street-materials.ts')
  const batch=new GeometryBatch(),layers=[]
  drawHallGarden(batch,campus,(ring,lift,color,kind)=>{
    assert.ok(ring.flat().every(Number.isFinite))
    layers.push({lift,kind,ring})
  })
  const asphalt=layers.find(p=>p.kind===kuRoadAsphalt)
  assert.ok(asphalt.lift>.11+.065)
  const paint=layers.filter(p=>p.kind===kuRoadPaint)
  assert.ok(paint.length && paint.every(p=>p.lift>asphalt.lift))
  const {hallShade,hallWalkV}=await vite.ssrLoadModule('/src/ku-main-hall-lawn-layout.ts')
  const pits=layers.filter(p=>p.kind===0 && hallShade.some(u=>{
    const [x,z]=campusWorld(u,hallWalkV)
    return p.ring.every(([a,b])=>Math.hypot(a-x,b-z)<1.8)
  }))
  assert.ok(pits.length===2 && pits.every(p=>p.lift>asphalt.lift))
  for(const values of [batch.positions,batch.normals,batch.pigments])
    assert.ok(values.length>0 && values.every(Number.isFinite))
})

test('Main Hall garden edges are solid, both side steps meet the actual landing',async()=>{
  const {sideDoors,mainHallStairHeight,hallSideLanding}=await vite.ssrLoadModule('/src/ku-main-hall-layout.ts')
  const {hallBeds}=await vite.ssrLoadModule('/src/ku-main-hall-lawn-layout.ts')
  const ground=(x,z)=>campus.meshHeight(x,z)
  for(const [l,r,a,b] of hallBeds){
    const p=pose((l+r)/2,(a+b)/2)
    assert.ok(campus.hitsBuilding(p.x,p.z,p.y,.24,1.75))
  }
  for(const d of sideDoors){
    const landing=hallSideLanding(d,ground)
    for(let i=0;i<d.count;i++){
      const p=pose(d.u+d.sign*(i+.5)*.32,d.v)
      assert.ok(Math.abs(mainHallStairHeight(p.x,p.z,ground)-landing+.135*i)<.001)
      assert.ok(Math.abs(campus.surfaceHeight(p.x,p.z,landing-.135*i)-landing+.135*i)<.001)
    }
    const entry=pose(d.u+d.sign*(d.count*.32+.5),d.v)
    assert.ok(!campus.hitsBuilding(entry.x,entry.z,entry.y,.23,1.8))
  }
  for(let u=-39;u<=34;u+=.5){
    const p=pose(u,199.7)
    assert.ok(!campus.hitsBuilding(p.x,p.z,p.y,.25,1.8),'garden blocks walk at '+u)
  }
})

test('경영대 삼거리 도로 경사와 횡단보도 양방향 보행을 확인한다',async()=>{
  const {forkAxis,forkPines,forkMirrors,forkLamp,forkTurn,forkBan,forkDirection}=await vite.ssrLoadModule('/src/ku-hall-junction-layout.ts')
  const h=(u,v)=>campus.meshHeight(...campusWorld(u,v))
  for(let v=119;v<152;v+=.25){
    const u=forkAxis(v)
    assert.ok(Math.abs(h(u,v+.25)-h(u,v))<.044,'slope at '+v)
    assert.ok(Math.abs(h(u-2.9,v)-h(u+2.9,v))<.18,'crossfall at '+v)
  }
  for(const [u,v] of [...forkPines,...forkMirrors,forkLamp,forkTurn,forkBan,forkDirection]){
    const p=pose(u,v)
    assert.ok(campus.hitsBuilding(p.x,p.z,p.y,.25,1.74),'post at '+u)
  }
  for(const [a,b] of [[[162.3,127.68],[162.3,136.26]],[[164.45,122.45],[173.76,122.45]],[[149,132.1],[171,132.1]]]){
    for(const [l,r] of [[a,b],[b,a]]){
      const p=pose(...l),q=pose(...r)
      p.angle=Math.atan2(q.x-p.x,q.z-p.z)
      const dest=motion.move(p,Math.hypot(q.x-p.x,q.z-p.z),0,'walk')
      assert.ok(Math.hypot(dest.x-q.x,dest.z-q.z)<.1,'approach from '+l)
    }
  }
})

test('도서관 진입 방지턱의 고무판과 도보·차량의 접촉면이 일치한다',async()=>{
  const {forkAxis,humpStart,humpSpan}=await vite.ssrLoadModule('/src/ku-hall-junction-layout.ts')
  for(const mode of ['walk','drive']){
    for(let i=0;i<=10;i++){
      const v=humpStart+humpSpan*i/10
      const [x,z]=campusWorld(forkAxis(v),v)
      const grade=campus.meshHeight(x,z)
      const surface=campus.surfaceHeight(x,z,grade+.187,mode)
      assert.ok(Math.abs(surface-grade-.187-.083*4*(i/10)*(1-i/10))<.001,mode+' '+i)
    }
  }
})

test('중앙도서관 진입부는 곡선 보도를 따라 데크와 법학관 보도로 연결된다',async()=>{
  const {bendPoint,libraryTimber,librarySeatCenters,libraryGlobe,librarySign}=await vite.ssrLoadModule('/src/ku-hall-junction-layout.ts')
  const points=Array.from({length:31},(_,i)=>bendPoint(i*Math.PI/60,1.31))
  points.push([187.8,157.95],[188.9,156.88],[189.26,155.3])
  for(const route of [points,[...points].reverse(),[[177.27,158.1],[177.27,181]]]){
    for(let i=1;i<route.length;i++){
      const p=pose(...route[i-1]),q=pose(...route[i])
      p.angle=Math.atan2(q.x-p.x,q.z-p.z)
      const end=motion.move(p,Math.hypot(q.x-p.x,q.z-p.z),0,'walk')
      assert.ok(Math.hypot(end.x-q.x,end.z-q.z)<.07,route[i].join(','))
    }
  }
  const floor=campus.meshHeight(...campusWorld(libraryTimber.left,libraryTimber.far))+.365
  for(const u of librarySeatCenters){
    const p=pose(u,155)
    assert.ok(Math.abs(campus.surfaceHeight(p.x,p.z,floor)-floor)<.001)
  }
  for(const [u,v] of [libraryGlobe,librarySign,...librarySeatCenters.map(u=>[u,153.42])]){
    const p=pose(u,v)
    assert.ok(campus.hitsBuilding(p.x,p.z,p.y,.22,1.7))
  }
})
