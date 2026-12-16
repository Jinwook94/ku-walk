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
const {streetLamps}=await vite.ssrLoadModule('/src/street-lamps.ts')
const {kkachiSouthService}=await vite.ssrLoadModule('/src/kkachigogae-layout.ts')
const {naksExitOneTreeBed,naksExitSixBollards,naksExitSixRubberPosts,naksFuelDirection,naks244Median}=await vite.ssrLoadModule('/src/naks-station-layout.ts')
const geo=new Geography(JSON.parse(readFileSync(new URL('../public/world/nakseongdae.json',import.meta.url),'utf8')))
const street=new StreetMotion(geo,streetLamps(geo))

function fixture(hitsBuilding,surfaceHeight=()=>0) {
  return new StreetMotion({data:{id:'fixture',points:[],bounds:[-100,-100,100,100]},surfaceHeight,hitsBuilding},[])
}

function streetPose(x,z,angle) {
  const y=geo.surfaceHeight(x,z,geo.meshHeight(x,z),'drive')
  assert.notEqual(y,undefined)
  assert.ok(street.place(x,z,y,angle,'drive'))
  return {x,y,z,angle}
}

test('a grazing hit keeps the car moving along walls at different orientations',()=>{
  const incoming=.18
  for (const wallAngle of [0,.21,.52,.78,1.21,2.12,-.23]) {
    const nx=Math.cos(wallAngle),nz=Math.sin(wallAngle)
    const motion=fixture((x,z,y,radius)=>x*nx+z*nz+radius>=4)
    const from={x:nx*2.78,y:0,z:nz*2.78,angle:Math.atan2(-nz,nx)+incoming}
    assert.ok(motion.place(from.x,from.z,from.y,from.angle,'drive'))
    const result=motion.move(from,5,0,'drive')
    assert.equal(result.blocked,true)
    assert.ok(result.travelled>4.7)
    assert.ok(motion.place(result.x,result.z,result.y,result.angle,'drive'))
  }
})

test('the car fits a narrow lane and still reverses after a head-on hit',()=>{
  const lane=fixture((x,z,y,radius)=>Math.abs(x)+radius>=1.04)
  const through=lane.move({x:0,y:0,z:0,angle:0},20,0,'drive')
  assert.ok(through.travelled>19.9)
  assert.equal(through.blocked,false)

  const wall=fixture((x,z,y,radius)=>x+radius>=3)
  const stopped=wall.move({x:-1,y:0,z:0,angle:Math.PI/2},50*.10,0,'drive')
  assert.equal(stopped.blocked,true)
  assert.ok(stopped.x>.65 && stopped.x<.69)
  assert.ok(Math.abs(stopped.z)<.001)
  const reverse=wall.move(stopped,-4,0,'drive')
  assert.equal(reverse.blocked,false)
  assert.ok(reverse.travelled>3.99)
})

test('the car crosses a low curb and stops at an unsupported drop at 180 km/h',()=>{
  const motion=fixture(()=>false, (x,z)=>z<4 ? 0 : z<14 ? .15 : -2)
  let pose={x:0,y:0,z:0,angle:0}
  for (let i=0;i<6;i++) pose=motion.move(pose,50/30,0,'drive')
  assert.ok(pose.z>9.9)
  assert.equal(pose.y,.15)
  for (let i=0;i<6;i++) pose=motion.move(pose,50/30,0,'drive')
  assert.equal(pose.blocked,true)
  assert.ok(pose.z>11.6 && pose.z<12.8)
})

const [east,south]=naksFuelDirection
const local=(u,v,origin=[0,0])=>[origin[0]+east*u-south*v,origin[1]+south*u+east*v]
const across=Math.atan2(-south,east)

test('low planters at Exits 1 and 6 carry the wheels and slow the car',()=>{
  for(const [u,v,origin] of [[-.35,-4,naksExitOneTreeBed.center],[-34.45,-19,undefined]]) {
    const from=streetPose(...local(u,v,origin),across)
    const result=street.move(from,8,0,'drive')
    assert.equal(result.blocked,false)
    assert.ok(result.travelled>7.99)
    assert.ok(result.softDistance>1)
  }
})

test('the open end of the planted median is traversable and its rails are solid',()=>{
  const {start,offset}=naks244Median
  const openEnd=streetPose(...local(start-1.57,offset-4),across)
  const crossed=street.move(openEnd,8,0,'drive')
  assert.ok(crossed.travelled>7.99 && crossed.softDistance>0)
  const railing=streetPose(...local(start+3.18,offset-4),across)
  const stopped=street.move(railing,8,0,'drive')
  assert.equal(stopped.blocked,true)
  assert.ok(stopped.travelled<1)
})

test('Exit 6 rubber posts give way to a car while the surveyed bollard stays solid',()=>{
  const [u,v]=naksExitSixRubberPosts[0]
  const soft=streetPose(...local(u-1.35,v-1),Math.atan2(east,south))
  const contact=street.move(soft,.10,0,'drive')
  assert.equal(contact.blocked,false)
  assert.ok(contact.softDistance>.09)
  const [x,z]=local(...naksExitSixBollards[0])
  assert.equal(street.place(x,z,geo.meshHeight(x,z),across,'drive'),undefined)
})

test('Kkachi pass frontage is open along the lane and its guardrail blocks crossing',()=>{
  const x=550
  const segment=geo.segments.find(s=>kkachiSouthService(s.road) && s.ax<=x && x<=s.bx)
  assert.ok(segment)
  const z=segment.az+segment.dz*(x-segment.ax)/segment.dx
  const along=Math.atan2(segment.dx,segment.dz)
  const pass=street.move(streetPose(x,z,along),6,0,'drive')
  assert.ok(pass.travelled>5.99 && !pass.blocked)
  const intoRail=street.move(streetPose(x,z,along+Math.PI/2),6,0,'drive')
  assert.equal(intoRail.blocked,true)
  assert.ok(intoRail.travelled<.5)
})

test('Centennial Hall to LG-POSCO lane and both sidewalks remain open above the B1 link',()=>{
  const campus=new Geography(JSON.parse(readFileSync(new URL('../public/world/korea-university.json',import.meta.url),'utf8')))
  const motion=new StreetMotion(campus,streetLamps(campus))
  for(const [mode,ax,az,bx,bz] of [
    ['drive',-46.9,9.5,-74,-16.1],
    ['walk',-49.5,13.1,-77.2,-12.5],
    ['walk',-38.9,10,-70,-20.1],
  ]) {
    for(const [x,z,tx,tz] of [[ax,az,bx,bz],[bx,bz,ax,az]]) {
      const angle=Math.atan2(tx-x,tz-z)
      const y=campus.surfaceHeight(x,z,campus.meshHeight(x,z),mode)
      assert.ok(motion.place(x,z,y,angle,mode))
      const end=motion.move({x,z,y,angle},Math.hypot(tx-x,tz-z),0,mode)
      assert.ok(Math.hypot(end.x-tx,end.z-tz)<.02,`${mode} from ${x},${z} stopped at ${end.x},${end.z}`)
    }
  }
  for(const [x,z] of [[-73,20],[-47,-9]])
    assert.ok(campus.hitsBuilding(x,z,campus.meshHeight(x,z),.22,1.8))
})

test('east plaza directory verge keeps the gate path open to the B1 stairs and separates cars from walkers',async()=>{
  const {campusWorld,campusStairs}=await vite.ssrLoadModule('/src/ku-campus-layout.ts')
  const {eastVerge,eastDirectory}=await vite.ssrLoadModule('/src/ku-plaza-east-layout.ts')
  const campus=new Geography(JSON.parse(readFileSync(new URL('../public/world/korea-university.json',import.meta.url),'utf8')))
  const motion=new StreetMotion(campus,streetLamps(campus))
  function follow(from,to,mode='walk') {
    const [x,z]=campusWorld(...from),[tx,tz]=campusWorld(...to)
    const y=campus.surfaceHeight(x,z,campus.meshHeight(x,z),mode)
    const angle=Math.atan2(tx-x,tz-z)
    assert.ok(motion.place(x,z,y,angle,mode),String(from))
    const end=motion.move({x,z,y,angle},Math.hypot(tx-x,tz-z),0,mode)
    return Math.hypot(end.x-tx,end.z-tz)
  }
  const east=campusStairs[1]
  // The straight diagonal now intersects the row of urns at the road edge.
  assert.ok(follow([23,17],[30,25])>.1)
  const route=[[0,-12],[0,7],[23,17],[23,20],[28,25],[30,25],[30,29.8],[51,29.8],[53.2,31.22],[east.center,31.22],[east.center,east.start-.25]]
  for(let i=1;i<route.length;i++) {
    const a=route[i-1],b=route[i]
    assert.ok(follow(a,b)<.02,`blocked ${a} to ${b}`)
    assert.ok(follow(b,a)<.02,`blocked ${b} to ${a}`)
  }
  // The former centreline now carries the median planter boxes.
  assert.ok(follow([33,21.8],[48,21.8],'drive')<.02)
  assert.ok(follow([33,26],[48,26],'drive')<.02)
  const [mx,mz]=campusWorld(38.75,23.92)
  assert.equal(motion.place(mx,mz,campus.meshHeight(mx,mz),0,'drive'),undefined)
  assert.ok(follow([36.6,24],[36.6,30],'drive')>1.8)
  assert.ok(follow([38,26],[38,30])>1.8)
  assert.ok(follow([eastDirectory.u,29.6],[eastDirectory.u,33])>1.5)
  for(const [v,lift] of [[24,eastVerge.road],[30,eastVerge.walk]]) {
    const [x,z]=campusWorld(38,v),h=campus.meshHeight(x,z)
    assert.equal(campus.walkHeight(x,z,h),h+lift)
  }
})

test('both lanes from the plaza directory clear the raised arms and reach the Centennial booth',async()=>{
  const {campusWorld:at, campusLocal}=await vite.ssrLoadModule('/src/ku-campus-layout.ts')
  const {driveSection,drivePots,driveIslands,museumBowls,driveView,museumDriveView}=await vite.ssrLoadModule('/src/ku-centennial-drive-layout.ts')
  const {gatePoint}=await vite.ssrLoadModule('/src/ku-centennial-gate-layout.ts')
  const campus=new Geography(JSON.parse(readFileSync(new URL('../public/world/korea-university.json',import.meta.url),'utf8')))
  const motion=new StreetMotion(campus,streetLamps(campus))
  function follow(points,mode) {
    const [[x,z],[nx,nz]]=points
    let pose=motion.place(x,z,campus.meshHeight(x,z),Math.atan2(nx-x,nz-z),mode)
    assert.ok(pose,'start '+campusLocal(x,z))
    for(const [a,b] of points.slice(1)){
      const angle=Math.atan2(a-pose.x,b-pose.z)
      pose=motion.move({...pose,angle},Math.hypot(a-pose.x,b-pose.z),0,mode)
      assert.ok(Math.hypot(pose.x-a,pose.z-b)<.04,mode+' blocked at '+campusLocal(pose.x,pose.z)+' to '+campusLocal(a,b))
    }
  }
  for(const side of [-1,1]){
    const height=u=>campus.meshHeight(...at(u,24+side*2.2))
    assert.equal(height(60),25)
    assert.ok(Math.abs(height(83.25)-29.518)<.001)
    for(let u=58;u<87;u+=.25){
      const grade=(height(u+.25)-height(u))/.25
      assert.ok(grade>=-.001 && grade<.21,`lane ${side} grade ${grade} at ${u}`)
    }
    const points=[33,43,49.35,54,60,73,78,88,94,100].map(u=>{
      const [r,c,l]=driveSection(u)
      return at(u,(c+(side>0?l:r))/2)
    })
    follow([...points,gatePoint(-23,-side*1.65),gatePoint(-9,-side*1.65)],'drive')
  }
  follow([at(37,29.81),at(51,29.81),at(53.1,31.2),at(60,31.2),at(66,31.2)],'walk')
  follow([at(63,17.82),at(96,17.82)],'walk')
  for(const [x,z,yaw] of [driveView,museumDriveView])assert.ok(motion.place(x,z,campus.meshHeight(x,z),yaw,'walk'))
  for(const [u,v] of [...drivePots.map(u=>[u,driveSection(u)[1]]),...museumBowls.map(u=>[u,driveSection(u)[2]+.73]),
    ...driveIslands.map(([a,b,c])=>[(a+b)/2,c]),[56,29.68],[69,29.21],[90,28.96]]){
    const [x,z]=at(u,v)
    assert.equal(motion.place(x,z,campus.meshHeight(x,z),0,'walk'),undefined,'fixture '+u+', '+v)
  }
})

test('Centennial B1 escalator carries a stationary walker to LG-POSCO and releases onto the landing',async()=>{
  const {campusWorld,campusWalk,campusB1,centennialB1,poscoBeltStart,poscoBeltEnd,
    poscoTread,poscoTreadPitch,poscoEscalator,poscoBeltTravel}=await vite.ssrLoadModule('/src/ku-campus-layout.ts')
  const {start,end,rise,stairs,escalator}=poscoEscalator
  const v=escalator.center
  assert.equal(poscoBeltTravel(start,stairs.center,centennialB1,.1),0)
  assert.equal(poscoBeltTravel(start,v,'',.1),0)
  assert.equal(poscoBeltTravel(end+1,v,centennialB1,.1),0)
  for(const fps of [15,60]) {
    let u=poscoBeltStart,y=campusB1,section=centennialB1
    for(let tick=0;tick<fps*18;tick++) {
      u+=poscoBeltTravel(u,v,section,1/fps)
      const next=campusWalk(...campusWorld(u,v),y,()=>31,section)
      assert.ok(next && next.y>=y && next.y-y<.02)
      y=next.y
      section=next.section
    }
    assert.equal(u,poscoBeltEnd)
    assert.equal(y,campusB1+rise)
  }
  for(const phase of [0,.04,poscoTreadPitch*.96]) {
    let previous=poscoBeltStart
    for(let i=-3;i<escalator.treads+2;i++) {
      const {u,width}=poscoTread(i,phase)
      if(width===0) continue
      assert.ok(Math.abs(u-width/2-previous)<1e-6)
      previous=u+width/2
    }
    assert.ok(Math.abs(previous-poscoBeltEnd)<1e-6)
  }
})

test('business school bridge has one deck, a clear doorway and solid parapets',async()=>{
  const {campusWorld}=await vite.ssrLoadModule('/src/ku-campus-layout.ts')
  const {businessBridgeFootway,businessBridgeDoor:door,businessExit:exit,businessY,businessFloors,walkBusinessRoute}=
    await vite.ssrLoadModule('/src/ku-business-route.ts')
  const data=JSON.parse(readFileSync(new URL('../public/world/korea-university.json',import.meta.url),'utf8'))
  const campus=new Geography(data)
  const mapped=data.roads.filter(road=>businessBridgeFootway(road[0],road[3],road[6]))
  assert.equal(mapped.length,1)
  assert.ok(!campus.segments.some(s=>s.road===mapped[0]))
  const {center,front}=door
  const y=businessY.lower
  const ground=(u,v)=>campus.meshHeight(...campusWorld(u,v))
  const step=(u,v,section,previous)=>walkBusinessRoute(u,v,y,section,ground(u,v),previous)
  assert.equal(step(center,exit.end-.28,'',exit.end-.18)?.section,businessFloors.bridge)
  assert.equal(step(center,exit.end-.28,businessFloors.bridge,exit.end-.41),undefined)
  for(const u of [exit.left,exit.right]) {
    assert.equal(campus.hitsBuilding(...campusWorld(u,147),y,.22,1.8),true)
    assert.equal(campus.hitsBuilding(...campusWorld(u,143),y-3,.22,1.8),false)
  }
  for(const side of [-1,1]) {
    const u=center+side*.88
    assert.equal(step(u,front,businessFloors.bridge,front+.1),false)
    assert.equal(step(u,front,businessFloors.bridge,front-.1),false)
  }
  for(const direction of [-1,1]) {
    let section=direction<0 ? businessFloors.bridge : businessFloors.lobby
    for(let i=-30;i<=30;i++) {
      const v=front+i*.1*direction
      const next=step(center,v,section,v-.1*direction)
      assert.ok(next)
      section=next.section
    }
    assert.equal(section,direction<0 ? businessFloors.lobby : businessFloors.bridge)
  }
})

test('Hyundai Motor Hall courtyard, B3–5F stairs and Business Main transfer work in both directions',async()=>{
  const {campusWorld}=await vite.ssrLoadModule('/src/ku-campus-layout.ts')
  const {walkHyundai,hyundaiSections:sections,hyundaiLevels:levels}=await vite.ssrLoadModule('/src/ku-hyundai-layout.ts')
  const campus=new Geography(JSON.parse(readFileSync(new URL('../public/world/korea-university.json',import.meta.url),'utf8')))
  const ground=campus.meshHeight(...campusWorld(280,68.68))
  assert.ok(campus.walkHeight(...campusWorld(280,68.68),ground))
  const trip=(u,from,to,state)=>{
    let previous=from
    const steps=Math.ceil(Math.abs(to-from)/.12)
    for(let i=1;i<=steps;i++){
      const v=from+(to-from)*i/steps
      const next=walkHyundai(u,v,state.y,state.section,previous)
      assert.ok(next && Math.abs(next.y-state.y)<.2,JSON.stringify({u,v,state,next}))
      previous=v
      state=next
    }
    return state
  }
  const floor=i=>({section:sections[i],y:levels[i]})
  for(const [u,v] of [[284.85,82.56],[287.92,82.56],[293.33,79.68],[291,82]]) {
    assert.equal(walkHyundai(u,v,levels[3],sections[3],v),false)
  }
  assert.deepEqual(trip(268.5,115.84,119.9,floor(2)),floor(2))
  assert.deepEqual(trip(268.5,119.9,115.84,floor(2)),floor(2))
  for(const [u,v] of [[266.66,118],[268.5,122],[268.5,126]]){
    assert.equal(walkHyundai(u,v,levels[2],sections[2],v),false)
  }
  const lobby=trip(280,68.68,90,{section:'',y:ground})
  assert.deepEqual(lobby,floor(3))
  assert.equal(walkHyundai(284,85.4,lobby.y,lobby.section,85.3),false)
  assert.equal(walkHyundai(280,68.63,ground,lobby.section,68.75),undefined)
  for(const [u,start,end,bottom] of [[269,88.5,117.4,0],[292,92,119.5,2],[288.8,92,105,2],[295.2,92,105,2]]) {
    const down=trip(u,start,end,lobby)
    assert.deepEqual(down,floor(bottom))
    assert.deepEqual(trip(u,end,start,down),lobby)
  }
  for(let i=3;i<7;i++) {
    const [u,start,end]=i%2?[282,116,102]:[278,102,116]
    const up=trip(u,start,end,floor(i))
    assert.deepEqual(up,floor(i+1))
    assert.deepEqual(trip(u,end,start,up),floor(i))
  }
  for(const [u,v] of [[286.55,109],[289.29,116],[289.29,114.74],[298.39,110],[290.44,93.1]]) {
    assert.equal(walkHyundai(u,v,v<94?levels[3]:levels[2],sections[v<94?3:2],v-.1),false)
  }
  for(let u=285.5;u<298;u+=.1)assert.deepEqual(walkHyundai(u,112,levels[2],sections[2],112),floor(2))
})

test('all three Hyundai links connect to the Business Main stairs in both directions',async()=>{
  const {walkHyundai,hyundaiSections,hyundaiLevels}=await vite.ssrLoadModule('/src/ku-hyundai-layout.ts')
  const {businessFloors:f,businessY,walkBusinessRoute}=await vite.ssrLoadModule('/src/ku-business-route.ts')
  const routes=[
    [[248.5,132],[248.5,112],[253,112],[253,97.5],[268,97.5]],
    [[248.5,112],[248.5,97.5],[268,97.5]],
    [[248.5,112],[248.5,98],[243.75,98],[243.75,112],[248.5,112],[248.5,97.5],[268,97.5]],
  ]
  for(const [i,path] of routes.entries()){
    const start={section:f.lobby,y:businessY.lower}
    let state=start
    const seen=new Set()
    for(const route of [path,path.toReversed()]){
      for(let j=1;j<route.length;j++){
        const [x,z]=route[j-1],[a,b]=route[j]
        const n=Math.ceil(Math.hypot(a-x,b-z)/.09)
        for(let k=1;k<=n;k++){
          const u=x+(a-x)*k/n,v=z+(b-z)*k/n,prev=z+(b-z)*(k-1)/n
          const next=walkHyundai(u,v,state.y,state.section,prev) ??
            walkBusinessRoute(u,v,state.y,state.section,0,prev)
          assert.ok(next && Math.abs(next.y-state.y)<.06,JSON.stringify({i,u,v,state,next}))
          seen.add(next.section)
          state=next
        }
      }
      assert.deepEqual(state,route===path ? {section:hyundaiSections[i+4],y:hyundaiLevels[i+4]} : start)
    }
    assert.ok(seen.has([f.lobby,f.main,f.fifth][i]))
    for(const v of [95.95,99.05])assert.equal(walkHyundai(259,v,hyundaiLevels[i+4],hyundaiSections[i+4],97.5),false)
  }
})

test('central plaza terraces keep clear routes through the doors and around the seating',async()=>{
  const {campusWalk,campusWorld,campusB1,campusStairSection,courtRecycling,courtTables,courtGlass}=await vite.ssrLoadModule('/src/ku-campus-layout.ts')
  const step=(u,v,y=22.9)=>campusWalk(...campusWorld(u,v),y,()=>25,campusStairSection)
  for(const {u,v} of [...courtTables,courtRecycling])assert.equal(step(u,v),false)
  for(const sign of [-1,1]){
    for(const x of [45,49,52,...courtGlass.piers])assert.equal(step(sign*x,courtGlass.v,campusB1),false)
    for(const door of courtGlass.doors)
      assert.equal(step(sign*(door+courtGlass.half),courtGlass.v+.73,campusB1),false)
    for(const door of courtGlass.doors)for(let i=-10;i<=10;i++)
      assert.equal(step(sign*door,courtGlass.v+i*.1,campusB1)?.y,campusB1)
    for(let v=38;v<50;v+=.15)assert.equal(step(sign*58,v)?.y,22.9)
  }
})

test('central plaza student routes stay on the ground around the sunken courts',async()=>{
  const {createWalkLoops}=await vite.ssrLoadModule('/src/pedestrian-paths.ts')
  const {campusTerrainOpenings}=await vite.ssrLoadModule('/src/ku-campus-layout.ts')
  const geo=new Geography(JSON.parse(readFileSync(new URL('../public/world/korea-university.json',import.meta.url),'utf8')))
  const paths=await createWalkLoops(geo)
  for(const route of ['중앙광장 동측','중앙광장 서측','본관 앞','자유마루 → 민주광장 → 서관 → 우당교양관'])
    assert.ok(paths.some(({name})=>name===route),route)
  const openings=campusTerrainOpenings()
  for(const {name,frames} of paths)for(let i=0;i<frames.length;i+=4){
    const x=frames[i],z=frames[i+2]
    assert.ok(!openings.some(({planes})=>planes.every(([a,b,c])=>a*x+b*z>=c)),name+' '+x+', '+z)
  }
})

test('LG-POSCO 2F stairs reach both Sudang labs and all six lounge PCs in both directions',async()=>{
  const {clc,clcBottom,clcRise}=await vite.ssrLoadModule('/src/ku-posco-clc-layout.ts')
  const {walkPoscoSecond:move,poscoSecond}=await vite.ssrLoadModule('/src/ku-posco-second-route.ts')
  const {center,stairU,y,hall,lab,lounge}=clc
  const route=[[stairU,64.52],[stairU,52.6]]
  for(const u of clc.labCenters){
    route.push([u,52.6],[u,41.65],[u,45.52],[u-4.82,45.52],[u+4.82,45.52],[u,45.52],[u,52.6])
    for(const z of clc.pods)for(const s of [-1,1]){
      assert.equal(move(u+s*2.4,z,y,lab,z),false)
      assert.equal(move(u+s*4.52,z,y,lab,z),false)
    }
    assert.equal(move(u+1.5,50.91,y,hall,51.03),false)
  }
  route.push([center,52.6],[center,54.94])
  for(const side of [-1,1]){
    const x=center+side*1.69,w=center+side*2.62
    route.push([x,54.94],[x,59.18],[w,59.18])
    for(const z of clc.pc){
      route.push([w,z])
      assert.equal(move(center+side*4.03,z,y,lounge,z),false)
    }
    route.push([w,59.18],[x,59.18],[x,54.94],[center,54.94])
  }
  for(const z of [56,58.1,60.5,62.14])assert.equal(move(center,z,y,lounge,z),false)
  assert.equal(move(stairU+1.26,61,clcBottom,clc.stairs,61),false)
  assert.equal(move(stairU,60,y,'',60),undefined)
  let [u,v]=route[0],state={section:poscoSecond,y:clcBottom}
  const visited=new Set(),steps=new Set()
  for(const [a,b] of [...route.slice(1),...route.slice(0,-1).reverse()]){
    const n=Math.ceil(Math.hypot(a-u,b-v)/.07)
    for(let i=0;i<n;i++){
      const last=v
      u+=(a-u)/(n-i)
      v+=(b-v)/(n-i)
      const next=move(u,v,state.y,state.section,last)
      assert.ok(next && Math.abs(next.y-state.y)<clcRise+.001,JSON.stringify({u,v,next,state}))
      visited.add(next.section)
      if(next.section===clc.stairs)steps.add(Math.round((next.y-clcBottom)/clcRise))
      state=next
    }
  }
  assert.equal(steps.size,clc.count*2+1)
  for(const section of [lounge,hall,lab,clc.stairs])assert.ok(visited.has(section))
  assert.deepEqual(state,{section:poscoSecond,y:clcBottom})
})

test('LG-POSCO 2F lecture room connects both doors, the lectern, centre and side aisles',async()=>{
  const {walkPoscoSecond,poscoSecond,poscoGalleryY}=await vite.ssrLoadModule('/src/ku-posco-second-route.ts')
  const {lecture,poscoClass,rowDepth,rowWidth}=await vite.ssrLoadModule('/src/ku-posco-class-layout.ts')
  const {front,center,base,rows,rise,doors}=lecture
  for(const side of [-1,1]){
    const path=[[side*6,-1.65],[side*6,.62],[.27,.62],[.27,11],[-side*7.25,11],[-side*7.25,1.21],[-side*6,1.21],[-side*6,-1.65]]
    for(const points of [path,path.toReversed()]){
      let [x,d]=points[0],state={section:poscoSecond,y:poscoGalleryY(center+x)}
      const levels=new Set()
      for(const [a,b] of points.slice(1)){
        const n=Math.ceil(Math.hypot(a-x,b-d)/.047)
        for(let i=0;i<n;i++){
          const last=front-d
          x+=(a-x)/(n-i)
          d+=(b-d)/(n-i)
          const next=walkPoscoSecond(center+x,front-d,state.y,state.section,last)
          assert.ok(next,JSON.stringify({x,d,state}))
          assert.ok(Math.abs(next.y-state.y)<.18)
          if(next.section===poscoClass && d>=lecture.threshold)levels.add(Math.round((next.y-base)/rise))
          state=next
        }
      }
      assert.deepEqual([...levels].sort(),[0,1,2,3,4])
      assert.equal(state.section,poscoSecond)
    }
    for(const [i,row] of rows.entries()){
      for(const x of [side*1.06,side*(rowWidth(i)-.28)])
        for(const offset of [0,.62])assert.equal(walkPoscoSecond(center+x,front-rowDepth(x,row)-offset,base,poscoClass,front-5),false)
    }
  }
  for(const x of [-7.2,-4,0,2.1,7.2]){
    assert.equal(walkPoscoSecond(center+x,front-.06,base,poscoSecond,front+.04),false)
    assert.equal(walkPoscoSecond(center+x,front+.06,base,poscoClass,front-.04),false)
  }
  assert.equal(walkPoscoSecond(center-1.15,front-1.43,base,poscoClass,front-1.4),false)
  for(const x of doors){
    assert.equal(walkPoscoSecond(center+x,front-.1,base,'',front+.1),undefined)
    const y=poscoGalleryY(center+x)
    const crossed=walkPoscoSecond(center+x,front-.001,y,poscoSecond,front+.001)
    assert.equal(crossed.section,poscoClass)
    assert.ok(Math.abs(crossed.y-y)<.001)
  }
})

test('the Lyceum landing, Central Plaza and Hyundai B1 share a continuous LG-POSCO 2F walk',async()=>{
  const {campusWorld,campusWalk,campusLocal}=await vite.ssrLoadModule('/src/ku-campus-layout.ts')
  const {walkPoscoSecond,poscoSecond,poscoStairs,poscoHyundai}=await vite.ssrLoadModule('/src/ku-posco-second-route.ts')
  const {businessFloors,businessY}=await vite.ssrLoadModule('/src/ku-business-route.ts')
  const {walkHyundai,hyundaiLevels,hyundaiSections}=await vite.ssrLoadModule('/src/ku-hyundai-layout.ts')
  const {lyceumPorchPoint,lyceumUpperContains,lyceumThird}=await vite.ssrLoadModule('/src/ku-station-court-layout.ts')
  const lyceum=campusLocal(...lyceumPorchPoint(-18.86,15.7))
  const plaza=[183.6,65.5],hall=[273.27,87.4]
  const bend=[195.35,44.3]
  const starts=new Map([[lyceum,{section:'',y:lyceumThird}],[plaza,{section:businessFloors.lower,y:businessY.transfer}],
    [hall,{section:hyundaiSections[2],y:hyundaiLevels[2]}]])
  const walk=points=>{
    let state=starts.get(points[0]),[x,z]=points[0]
    const visited=new Set()
    for(const [endU,endV] of points.slice(1)){
      const distance=Math.hypot(endU-x,endV-z)
      const steps=Math.ceil(distance/.13)
      for(let step=1;step<=steps;step++){
        const u=x+(endU-x)*step/steps,v=z+(endV-z)*step/steps,lastV=v-(endV-z)/steps
        const p=campusWorld(u,v)
        const next=walkPoscoSecond(u,v,state.y,state.section,lastV)
          ??walkHyundai(u,v,state.y,state.section,lastV)
          ??(state.section==='' && lyceumUpperContains(...p,.23) ? {section:'',y:lyceumThird} :
            campusWalk(...p,state.y,()=>32,state.section))
        assert.ok(next && Math.abs(next.y-state.y)<.14,JSON.stringify({u,v,state,next}))
        visited.add(next.section)
        state=next
      }
      x=endU
      z=endV
    }
    assert.deepEqual(state,starts.get(points.at(-1)))
    assert.ok(visited.has(poscoSecond))
    if(points.includes(hall))assert.ok(visited.has(poscoHyundai))
    if(points.includes(plaza))assert.ok(visited.has(poscoStairs))
  }
  const toHall=[[195.35,64.54],[273.27,64.54],hall]
  for(const path of [[lyceum,bend,...toHall],[plaza,[183.6,44.3],bend,...toHall],[lyceum,bend,[183.6,44.3],plaza]]) {
    walk(path)
    walk(path.toReversed())
  }
  assert.equal(walkPoscoSecond(259.7,63.34,32.55,poscoSecond,63.34),false)
  assert.equal(walkPoscoSecond(183.6,60.3,31,'',60.4),undefined)
  assert.equal(walkPoscoSecond(273.27,85.68,36.55,hyundaiSections[3],85.8),undefined)
  assert.equal(walkPoscoSecond(195.35,28.38,23,'',28.28),undefined)
})

test('LG-POSCO 5F stairs, banquet doors and 6F link reach Hyundai 4F without floor jumps',async()=>{
  const {walkPoscoSixth,banquetTables,banquetDoors,poscoUpperStair,poscoHall,poscoSixth,poscoSixthY}=await vite.ssrLoadModule('/src/ku-posco-sixth-route.ts')
  const {businessFloors,businessY,walkBusinessRoute}=await vite.ssrLoadModule('/src/ku-business-route.ts')
  const {walkHyundai,hyundaiSections}=await vite.ssrLoadModule('/src/ku-hyundai-layout.ts')
  const fifth={section:businessFloors.upper,y:businessY.upper}
  const sixth={section:poscoSixth,y:poscoSixthY}
  function follow(path,state) {
    const seen=new Set()
    for(let j=1;j<path.length;j++){
      const [x,z]=path[j-1],[a,b]=path[j]
      const n=Math.ceil(Math.hypot(a-x,b-z)/.105)
      for(let k=1;k<=n;k++){
        const u=x+(a-x)*k/n,v=z+(b-z)*k/n,prev=z+(b-z)*(k-1)/n
        const next=walkPoscoSixth(u,v,state.y,state.section,prev) ??
          walkHyundai(u,v,state.y,state.section,prev) ??
          walkBusinessRoute(u,v,state.y,state.section,0,prev)
        assert.ok(next && Math.abs(state.y-next.y)<.07,JSON.stringify({u,v,state,next}))
        seen.add(next.section)
        state=next
      }
    }
    return {state,seen}
  }
  const walk=[[186.4,68.94],[183.35,68.94],[183.35,65],[190.52,65],[190.52,68.77],
    [200.15,68.77],[200.15,64.54],[273.27,64.54],[273.27,92]]
  const out=follow(walk,fifth)
  assert.deepEqual(out.state,{section:hyundaiSections[6],y:poscoSixthY})
  assert.ok(out.seen.has(poscoUpperStair) && out.seen.has(poscoSixth))
  assert.deepEqual(follow(walk.toReversed(),out.state).state,fifth)
  const [a,b]=banquetDoors
  const event=[[a,64.54],[a,46.6],[b,46.6],[b,64.54]]
  for(const path of [event,event.toReversed()]){
    const result=follow(path,sixth)
    assert.deepEqual(result.state,sixth)
    assert.ok(result.seen.has(poscoHall))
  }
  for(const {u,v} of banquetTables)assert.equal(walkPoscoSixth(u,v,poscoSixthY,poscoHall,v),false)
  for(const [u,v] of [[216,62.84],[259.7,65.8],[262.32,63.4],[274.38,85.33]])
    assert.equal(walkPoscoSixth(u,v,poscoSixthY,poscoSixth,v),false)
})

test('SK Future B1 through the central concourse, Centennial and POSCO to the Business Main vestibule and back',async()=>{
  const {campusWorld,campusB1,campusWalk,centralConcourse}=await vite.ssrLoadModule('/src/ku-campus-layout.ts')
  const {walkBusinessBasement,businessBasement,businessReception}=await vite.ssrLoadModule('/src/ku-business-basement.ts')
  const {walkPoscoSecond}=await vite.ssrLoadModule('/src/ku-posco-second-route.ts')
  const {businessFloors,lowerBusinessLiftBlocks}=await vite.ssrLoadModule('/src/ku-business-route.ts')
  const campus=new Geography(JSON.parse(readFileSync(new URL('../public/world/korea-university.json',import.meta.url),'utf8')))
  const ground=(x,z)=>campus.meshHeight(x,z)
  const middle=(centralConcourse[1]+centralConcourse[3])/2
  const path=[[-97,88.7],[-54.4,88.7],[-54.4,middle],[55,middle],[55,88.7],[97,88.7],
    [97,66.9],[181,66.9],[181,64.6],[243,64.6],[243,108.94],[233.1,108.94]]
  let state={section:'SK미래관 지하 1층',y:campusB1}
  for(const route of [path,path.toReversed()]){
    const seen=new Set()
    for(let j=1;j<route.length;j++){
      const [x,z]=route[j-1],[a,b]=route[j]
      const n=Math.ceil(Math.hypot(a-x,b-z)/.1)
      for(let k=1;k<=n;k++){
        const u=x+(a-x)*k/n,v=z+(b-z)*k/n,prev=z+(b-z)*(k-1)/n
        if(!state.section && u<233.4){
          assert.equal(campus.hitsBuilding(...campusWorld(u,v),state.y,.19,1.8),false)
          continue
        }
        const next=walkBusinessBasement(u,v,state.y,state.section) ??
          walkPoscoSecond(u,v,state.y,state.section,prev) ??
          (state.section===businessFloors.lower && lowerBusinessLiftBlocks(u,v) ? false :
            campusWalk(...campusWorld(u,v),state.y,ground,state.section))
        assert.ok(next && Math.abs(next.y-state.y)<.07,JSON.stringify({u,v,state,next}))
        state=next
        seen.add(state.section)
      }
    }
    for(const name of ['중앙광장 지하 1층','백주년기념삼성관 지하 1층',businessFloors.lower,businessBasement,businessReception])
      assert.ok(seen.has(name),name)
    assert.equal(state.section,route===path?'':'SK미래관 지하 1층')
  }
  for(const [u,v,y] of [[190,63.25,23.55],[244.32,78.8,26.85],[239.34,93.15,30.18],
    [237.5,112.98,33.64],[249.7,105.98,33.64],[234.78,107.81,33.64]]){
    assert.equal(walkBusinessBasement(u,v,y,y===33.64?businessReception:businessBasement),false)
  }
  assert.equal(walkBusinessBasement(243,75,32,''),undefined)
})

test('Centennial B1 fork serves B109, CDL reading seats and stacks without closing the through passage',async()=>{
  const {campusB1,campusWalk,campusWorld,cdlSection,cdlSeats,cdlTables,cdlTerminals,cdlStacks,
    cdlEquipment,cdlDesk,cdlMobile,cdlPeriodicals,centennialB1}=await vite.ssrLoadModule('/src/ku-campus-layout.ts')
  const step=(u,v)=>campusWalk(...campusWorld(u,v),campusB1,()=>28,centennialB1)
  const route=[[88,88.7],[98.5,88.7],[98.5,107.8],[125.11,107.8],[125.11,100.1],[125.11,107.8],
    [139.83,107.8],[139.83,116.65],[139.83,107.8],[113.45,107.8],[113.45,115],[98.5,115],
    [98.5,83.35],[104.8,83.35],[98.5,83.35],[98.5,66.9],[145,66.9]]
  for(const points of [route,route.toReversed()]){
    const rooms=new Set()
    for(let j=1;j<points.length;j++){
      const [u,v]=points[j-1],[a,b]=points[j],n=Math.ceil(Math.hypot(u-a,v-b)*12)
      for(let k=1;k<=n;k++){
        const x=u+(a-u)*k/n,z=v+(b-v)*k/n
        const result=step(x,z)
        assert.ok(result && result.y===campusB1,JSON.stringify({x,z,result}))
        rooms.add(result.section)
      }
    }
    for(const name of [cdlSection,centennialB1,'백주년기념삼성관 국제원격회의실 B109','중앙광장 지하 1층'])assert.ok(rooms.has(name),name)
  }
  assert.equal(cdlSeats.length,45)
  assert.equal(cdlTerminals.length,4)
  assert.equal(cdlEquipment.filter(q=>q.name==='복사기').length,2)
  for(const {u,v} of [cdlDesk,...cdlSeats,...cdlTables,...cdlTerminals,...cdlStacks,...cdlEquipment,...cdlMobile,...cdlPeriodicals])
    assert.equal(step(u,v),false,JSON.stringify({u,v}))
  for(const {u,v,side} of cdlSeats)assert.equal(step(u,v+side*.81)?.section,cdlSection,JSON.stringify({u,v}))
  for(const u of [96,97.26,99.74,101])assert.equal(step(u,98),false)
})

test('Hyundai 2F student lounge has clear aisles, solid furnishings and a route to Business Main',async()=>{
  const {walkHyundai,hyundaiSections,hyundaiLevels}=await vite.ssrLoadModule('/src/ku-hyundai-layout.ts')
  const walk=(u,v,i=4)=>walkHyundai(u,v,hyundaiLevels[i],hyundaiSections[i],v)
  for(const [u,v] of [[286.64,91],[287.9,94],[288.42,89.85],[289.48,91],[290.55,87.36],
    [293.04,90.68],[294.69,89.44],[296.34,88.19],[297.99,88.75],[298.37,93]]){
    assert.equal(walk(u,v),false,JSON.stringify({u,v}))
    assert.equal(walk(u,v,5).section,hyundaiSections[5])
  }
  for(let v=86.05;v<=97.5;v+=.06)assert.equal(walk(291.8,v).section,hyundaiSections[4])
  for(let u=287.2;u<=297.8;u+=.06)assert.equal(walk(u,86.05).section,hyundaiSections[4])
  for(let u=260;u<=291.8;u+=.06)assert.equal(walk(u,97.5).section,hyundaiSections[4])
})

test('Hyundai B1 lounges connect POSCO to Trading Zone, KCC seating and the turning stair to 1F',async()=>{
  const {walkHyundai,hyundaiLevels:levels,hyundaiSections:sections}=await vite.ssrLoadModule('/src/ku-hyundai-layout.ts')
  const {walkPoscoSecond,poscoHyundai}=await vite.ssrLoadModule('/src/ku-posco-second-route.ts')
  const {kccTables,mentorTables,loungeDirections}=await vite.ssrLoadModule('/src/ku-hyundai-b1-layout.ts')
  const route=[[273.27,76],[273.27,87.39],[280.51,87.39],[280.51,101.78],[287,101.78],
    [287,104.8],[288.48,104.8],[288.48,112.6],[291.55,112.6],[291.55,113.52],[287.12,113.52],[287.12,116.98],[280,116.98],
    [280,133.4],[280,118.58],[286.2,118.58],[286.2,136.5],[279.4,136.5]]
  let state={section:poscoHyundai,y:levels[2]}
  for(const path of [route,route.toReversed()]){
    for(let i=1;i<path.length;i++){
      const [x,z]=path[i-1],[endU,endV]=path[i]
      const n=Math.ceil(Math.hypot(endU-x,endV-z)/.087)
      for(let j=1;j<=n;j++){
        const u=x+(endU-x)*j/n,v=z+(endV-z)*j/n,prev=v-(endV-z)/n
        const next=walkPoscoSecond(u,v,state.y,state.section,prev) ?? walkHyundai(u,v,state.y,state.section,prev)
        assert.ok(next && Math.abs(next.y-state.y)<.055,JSON.stringify({u,v,state,next}))
        state=next
      }
    }
    assert.deepEqual(state,path===route?{section:sections[3],y:levels[3]}:{section:poscoHyundai,y:levels[2]})
  }
  const blocked=(u,v,i=2)=>assert.equal(walkHyundai(u,v,levels[i],sections[i],v),false,JSON.stringify({u,v,i}))
  for(const {u,v} of [...kccTables,...mentorTables]){
    blocked(u,v)
    for(const [a,b] of loungeDirections)blocked(u+a*1.2,v+b*1.2)
  }
  for(const [u,v] of [[285.8,92],[275,94],[287.64,125],[282,136.5],[286.2,134.6]])blocked(u,v)
  for(const [u,v] of [[286.2,131.22],[287.4,136],[282.85,135.3],[283.9,137.72]])blocked(u,v,3)
})

test('Hyundai B2 and B3 open to separate lounges and both sides of the locker aisles',async()=>{
  const {walkHyundai,hyundaiLevels,hyundaiSections}=await vite.ssrLoadModule('/src/ku-hyundai-layout.ts')
  const {leeTables,namchonBays,lockerBanks,lockerPitch}=await vite.ssrLoadModule('/src/ku-hyundai-lower-layout.ts')
  const floor=i=>({section:hyundaiSections[i],y:hyundaiLevels[i]})
  const probe=(i,u,v)=>walkHyundai(u,v,hyundaiLevels[i],hyundaiSections[i],v)
  assert.equal(leeTables.length,9)
  for(const {u,v,angle} of leeTables){
    assert.equal(probe(0,u,v),false)
    for(const a of [angle,angle+Math.PI/2,angle+Math.PI,angle-Math.PI/2]){
      assert.equal(probe(0,u+Math.cos(a)*1.05,v+Math.sin(a)*1.05),false)
    }
  }
  for(const {u,v} of namchonBays){
    for(const [du,dv] of [[0,0],[0,1.36],[0,-1.36],[1.56,0],[-1.56,0]])assert.equal(probe(1,u+du,v+dv),false)
  }
  assert.equal(probe(1,281.52,130.16),false)
  assert.equal(probe(1,277.86,109),false)
  assert.equal(lockerBanks.reduce((n,b)=>n+4*b.columns,0),1032)
  for(const {floor:i,u,v,columns} of lockerBanks){
    for(let col=0;col<columns;col++){
      const x=u+(col+.5-columns/2)*lockerPitch
      assert.equal(probe(i,x,v),false)
      assert.deepEqual(probe(i,x,136.87),floor(i))
    }
  }
  const path=[[269,88.46],[269,108],[273.54,108],[273.54,116.65],[280,116.65],
    [280,136.87],[285,136.87],[280,136.87],[280,116.65],[273.54,116.65],
    [273.54,108],[269,108],[269,117.44],[277.86,117.44],[277.86,101.9]]
  let state=floor(3)
  for(const route of [path,path.toReversed()]){
    for(let j=1;j<route.length;j++){
      const [x,z]=route[j-1],[a,b]=route[j],steps=Math.ceil(Math.hypot(a-x,b-z)/.105)
      for(let k=1;k<=steps;k++){
        const u=x+(a-x)*k/steps,v=z+(b-z)*k/steps
        const next=walkHyundai(u,v,state.y,state.section,v-(b-z)/steps)
        assert.ok(next && Math.abs(next.y-state.y)<.09,JSON.stringify({u,v,state,next}))
        state=next
      }
    }
    assert.deepEqual(state,route===path?floor(0):floor(3))
  }
})

test('B308 has a stepped central aisle connecting the rear entrance, podium and front side door on B3',async()=>{
  const {walkHyundai,hyundaiLevels,hyundaiSections}=await vite.ssrLoadModule('/src/ku-hyundai-layout.ts')
  const {lecture,lectureRows}=await vite.ssrLoadModule('/src/ku-hyundai-lecture-layout.ts')
  const base=hyundaiLevels[0]
  const step=(u,v)=>walkHyundai(u,v,base,hyundaiSections[0],v)
  const path=[[277.86,101.9],[286,101.9],[286,87.96],[274.6,87.96],[274.6,101.9]]
  for(const points of [path,path.toReversed()]){
    let last=base
    const tiers=new Set()
    for(let i=1;i<points.length;i++){
      const [x,z]=points[i-1],[a,b]=points[i],n=Math.ceil(Math.hypot(a-x,b-z)/.09)
      for(let j=1;j<=n;j++){
        const u=x+(a-x)*j/n,v=z+(b-z)*j/n
        const next=step(u,v)
        assert.ok(next && next.section===hyundaiSections[0] && Math.abs(next.y-last)<.06,JSON.stringify({u,v,last,next}))
        tiers.add(Math.round(100*(next.y-base)))
        last=next.y
      }
    }
    for(const y of [0,18,36,54])assert.ok(tiers.has(y))
    assert.equal(last,base)
  }
  for(const row of lectureRows)for(const side of [-1,1])for(let j=0;j<row.seats;j++){
    const t=side*(row.start+(row.end-row.start)*(j+.5)/row.seats)
    for(const r of [row.r,row.r+.62])assert.equal(step(lecture.u+r*Math.sin(t),lecture.v+r*Math.cos(t)),false)
  }
  for(const [u,v] of [[287.44,88.53],[275.47,91],[296.53,90],[280,100.86],[286,86.24]]){
    assert.equal(step(u,v),false)
    assert.ok(walkHyundai(u,v,hyundaiLevels[1],hyundaiSections[1],v))
  }
})

test('KU main gate shops admit pedestrians through each doorway and block windows and equipment',async()=>{
  const {gateUnits,gateRowPoint,gateFloor,gatePosts}=await vite.ssrLoadModule('/src/ku-gate-row-layout.ts')
  const campus=new Geography(JSON.parse(readFileSync(new URL('../public/world/korea-university.json',import.meta.url),'utf8')))
  const motion=new StreetMotion(campus,streetLamps(campus))
  const walk=(u,d)=>motion.place(...gateRowPoint(u,d),gateFloor,0,'walk')
  for(const {door,name,obstacles} of gateUnits.slice(1)){
    for(let j=-40;j<21;j++)assert.ok(walk(door,j/10),name+' '+j)
    assert.equal(walk(door+1.15,.06),undefined,name+' window')
    for(const {left,right,near,far} of obstacles)assert.equal(walk((left+right)/2,(near+far)/2),undefined,name+' fixture')
  }
  for(const {u,d} of gatePosts)assert.equal(walk(u,d),undefined)
})

test('Anam-ro print shop, restaurants and coffee counter open off the same footway',async()=>{
  const {printLaneUnits,printLanePoint,gateFloor,printPosts}=await vite.ssrLoadModule('/src/ku-gate-row-layout.ts')
  const campus=new Geography(JSON.parse(readFileSync(new URL('../public/world/korea-university.json',import.meta.url),'utf8')))
  const motion=new StreetMotion(campus,streetLamps(campus))
  const walk=(u,d)=>motion.place(...printLanePoint(u,d),gateFloor,0,'walk')
  for(const {door,name,obstacles} of printLaneUnits){
    for(let j=-35;j<=35;j++)assert.ok(walk(door,j/10),name+' '+j)
    assert.equal(walk(door-.86,.06),undefined,name+' window')
    for(const {left,right,near,far} of obstacles)assert.equal(walk((left+right)/2,(near+far)/2),undefined,name+' fixture')
  }
  for(const {u,d} of printPosts)assert.equal(walk(u,d),undefined)
  for(let u=28;u<53.3;u+=.1)assert.ok(walk(u,-2),String(u))
  // The salon and print shop axes diverge. Track the middle of the tapering alley.
  for(let d=-2;d<=11.9;d+=.1)assert.ok(walk(28.91+.046*d,d),String(d))
})

test('KEBY Tower replaces the four-storey footprint with three shops and a walkable lobby',async()=>{
  const {kebyPoint,kebyUnits,kebyPosts,kebyFloor,oldKebyRoof}=await vite.ssrLoadModule('/src/ku-keby-layout.ts')
  const data=JSON.parse(readFileSync(new URL('../public/world/korea-university.json',import.meta.url),'utf8'))
  assert.equal(data.buildings.filter(oldKebyRoof).length,1)
  const campus=new Geography(data)
  assert.ok(!campus.data.buildings.some(oldKebyRoof))
  const motion=new StreetMotion(campus,streetLamps(campus))
  const walk=(u,d)=>motion.place(...kebyPoint(u,d),kebyFloor,0,'walk')
  for(const {name,door,fixtures} of kebyUnits){
    assert.equal(campus.data.buildings.find(b=>b[4]===name)?.[1],6)
    for(let i=-40;i<=44;i++){
      const point=walk(door,i*.1)
      assert.ok(point,name+' '+i)
      if(i>=0)assert.ok(Math.abs(point.y-kebyFloor)<.01)
    }
    assert.equal(walk(door-.89,.05),undefined)
    for(const {left,right,near,far} of fixtures)assert.equal(walk((left+right)/2,(near+far)/2),undefined)
  }
  for(const {u,d} of kebyPosts)assert.equal(walk(u,d),undefined)
  for(let u=0;u<16.6;u+=.12)assert.ok(walk(u,-6),String(u))
})

test('Anam-ro 134 and 132 open five shops onto the south return of the Jegiro crossing',async()=>{
  const {anamSouth,oldSouthRoof,southPosts}=await vite.ssrLoadModule('/src/ku-anam134-layout.ts')
  const {row138Point}=await vite.ssrLoadModule('/src/ku-anam138-layout.ts')
  const data=JSON.parse(readFileSync(new URL('../public/world/korea-university.json',import.meta.url),'utf8'))
  assert.equal(data.buildings.filter(oldSouthRoof).length,2)
  const campus=new Geography(data)
  const motion=new StreetMotion(campus,streetLamps(campus))
  const walk=(u,d)=>motion.place(...row138Point(u,d),23,0,'walk')
  assert.ok(!campus.data.buildings.some(oldSouthRoof))
  let last
  for(let i=0;i<=377;i++){
    const u=60+.1*i,p=walk(u,-2.07)
    assert.ok(p,'Jegiro crossing '+u)
    if(last)assert.ok(Math.abs(last.y-p.y)<.18,'curb '+u)
    last=p
  }
  for(const {name,door,base,obstacles} of anamSouth){
    let prev
    for(let j=-33;j<=56;j++){
      const p=walk(door,j*.1)
      assert.ok(p,name+' '+j)
      if(prev)assert.ok(Math.abs(p.y-prev.y)<.14,name+' threshold')
      if(j>0)assert.ok(Math.abs(p.y-base)<.02)
      prev=p
    }
    assert.equal(walk(door+.82,.02),undefined,name+' glass')
    for(const {left,right,near,far} of obstacles)assert.equal(walk((left+right)/2,(near+far)/2),undefined,name)
  }
  for(const [u,d] of [[73.03,-4.86],[94.96,-4.85]]){
    assert.equal(walk(u,d),undefined,'tree pit '+u)
    assert.ok(walk(u,-2.47),'clear sidewalk '+u)
  }
  for(const {u,d} of southPosts)assert.equal(walk(u,d),undefined,'fixture '+u)
})

test('Anam-ro 138 through 136 keep the KEBY approach, eight shop thresholds and the descending lane open',async()=>{
  const {row138Units,offices136,corner136,row138Posts,row138Point,old138Roof}=await vite.ssrLoadModule('/src/ku-anam138-layout.ts')
  const {kebyPoint,kebyWidth}=await vite.ssrLoadModule('/src/ku-keby-layout.ts')
  const data=JSON.parse(readFileSync(new URL('../public/world/korea-university.json',import.meta.url),'utf8'))
  assert.equal(data.buildings.filter(old138Roof).length,2)
  const campus=new Geography(data)
  const motion=new StreetMotion(campus,streetLamps(campus))
  const walk=(u,d)=>motion.place(...row138Point(u,d),22,0,'walk')
  assert.ok(!campus.data.buildings.some(old138Roof))
  for(const {name,door,obstacles,base} of [...row138Units,...offices136,...corner136]){
    let last
    for(let i=-37;i<=48;i++){
      const p=walk(door,i*.1)
      assert.ok(p,name+' '+i)
      if(last)assert.ok(Math.abs(p.y-last.y)<.17,name+' threshold')
      if(i>0)assert.ok(Math.abs(p.y-base)<.02,name+' floor')
      last=p
    }
    assert.equal(walk(door+.92,.03),undefined,name+' glass')
    for(const {left,right,near,far} of obstacles)assert.equal(walk((left+right)/2,(near+far)/2),undefined)
  }
  for(let i=0;i<=275;i++)assert.ok(walk(34+i*.1,-2.02),'136-1 pavement '+i)
  for(let i=-40;i<=80;i++){
    const d=i*.1
    assert.ok(walk(64.44-d*.202,d),'Jegiro alley '+d)
    if(i>2 && i<55)assert.equal(walk(60.35,d),undefined,'side wall '+d)
  }
  assert.ok(walk(58.87,-5.07),'old trunk removed from corner')
  for(const {u,d} of row138Posts)assert.equal(walk(u,d),undefined)
  const [x,z]=kebyPoint(kebyWidth-.3,-5.7),[a,b]=row138Point(2.1,-2.08)
  let last
  for(let i=0;i<=25;i++){
    const point=motion.place(x+(a-x)*i/25,z+(b-z)*i/25,21,0,'walk')
    assert.ok(point,'KEBY connection '+i)
    if(last)assert.ok(Math.abs(point.y-last.y)<.22,'KEBY rise '+i+' '+Math.abs(point.y-last.y))
    last=point
  }
  for(let u=2.1;u<35.7;u+=.1)assert.ok(walk(u,-2.08),'tactile strip '+u)
  for(let d=-2;d<13;d+=.1)assert.ok(walk(4.48,d),'lane '+d)
})

test('POSCO garden paving connects the globe lamp to the Business Main arch on foot',async()=>{
  const {campusWorld}=await vite.ssrLoadModule('/src/ku-campus-layout.ts')
  const {courtLamp,courtMarker,courtCones,courtEdge,courtBeds,courtCycles,replacesCourtRoad}=await vite.ssrLoadModule('/src/ku-posco-court-layout.ts')
  const campus=new Geography(JSON.parse(readFileSync(new URL('../public/world/korea-university.json',import.meta.url),'utf8')))
  const street=new StreetMotion(campus,streetLamps(campus))
  const replaced=campus.segments.filter(s=>replacesCourtRoad(s.road[6],(s.ax+s.bx)/2))
  assert.ok(replaced.length>3)
  assert.equal(replaced[0].ax,-70)
  assert.ok(Math.abs(replaced.at(-1).bx+8)<.001)
  const start=campusWorld(170,79.02),target=campusWorld(270,79.02-100*Math.tan(.038))
  const direct=street.move({x:start[0],z:start[1],y:campus.surfaceHeight(...start,campus.meshHeight(...start)),
    angle:Math.atan2(target[0]-start[0],target[1]-start[1])},100/Math.cos(.038),0,'walk')
  assert.ok(Math.hypot(direct.x-target[0],direct.z-target[1])<.02,JSON.stringify(direct))
  const path=[[173,80.55],[179,80.15],[197,78.26],[206,78.1],[218,76.4],[232,76.4]]
  let [x,z]=campusWorld(...path[0])
  let y=campus.surfaceHeight(x,z,campus.meshHeight(x,z),'walk')
  for(const [u,v] of [...path.slice(1),...path.slice(0,-1).reverse()]){
    const [a,b]=campusWorld(u,v)
    const distance=Math.hypot(a-x,b-z),angle=Math.atan2(a-x,b-z)
    const count=Math.ceil(distance/.1)
    for(let i=0;i<count;i++){
      const step=street.move({x,z,y,angle},distance/count,0,'walk')
      assert.ok(Math.abs(y-step.y)<.39 && !step.blocked,JSON.stringify({x,z,y,u,v,step}))
      x=step.x
      z=step.z
      y=step.y
    }
    assert.ok(Math.hypot(x-a,z-b)<.01)
  }
  for(const [u,v] of [courtLamp,courtMarker,...courtCones,...courtCycles.map(b=>[b.u,b.d]),...courtBeds.map(([a])=>[a+.5,courtEdge(a+.5,0)-.4])]){
    const p=campusWorld(u,v)
    assert.ok(campus.hitsBuilding(...p,campus.meshHeight(...p),.22,1.8))
  }
})

test('Business Main right arch leads above the B1 link to Hyundai 1F and back',async()=>{
  const {campusWorld}=await vite.ssrLoadModule('/src/ku-campus-layout.ts')
  const {walkHyundai,hyundaiSections}=await vite.ssrLoadModule('/src/ku-hyundai-layout.ts')
  const {passageY}=await vite.ssrLoadModule('/src/ku-business-passage-layout.ts')
  const campus=new Geography(JSON.parse(readFileSync(new URL('../public/world/korea-university.json',import.meta.url),'utf8')))
  const street=new StreetMotion(campus,streetLamps(campus))
  // Cross onto the paving from the garden as well as straight down the lane.
  for(const u of [221,225,227,229.8]){
    const [x,z]=campusWorld(u,79.65),[tx,tz]=campusWorld(u,76.35)
    const y=campus.surfaceHeight(x,z,campus.meshHeight(x,z),'walk')
    const end=street.move({x,z,y,angle:Math.atan2(tx-x,tz-z)},3.3,0,'walk')
    assert.ok(Math.hypot(end.x-tx,end.z-tz)<.001,JSON.stringify({u,end}))
  }
  const path=[[217,76.35],[270,76.35],[270,82],[280,82],[280,88]]
  let [u,v]=path[0],y=campus.meshHeight(...campusWorld(u,v)),section=''
  for(const [a,b] of [...path.slice(1),...path.slice(0,-1).reverse()]){
    const steps=Math.ceil(Math.hypot(a-u,b-v)/.11)
    for(let n=steps;n>0;n--){
      const nextU=u+(a-u)/n,nextV=v+(b-v)/n
      const level=walkHyundai(nextU,nextV,y,section,v)
      const message=JSON.stringify({u,v,y,section,nextU,nextV})
      assert.notEqual(level,false,message)
      if(level){
        assert.ok(Math.abs(level.y-y)<.18,message)
        section=level.section
        y=level.y
      }else{
        section=''
        const [x,z]=campusWorld(u,v),[tx,tz]=campusWorld(nextU,nextV)
        const end=street.move({x,z,y,angle:Math.atan2(tx-x,tz-z)},Math.hypot(tx-x,tz-z),0,'walk')
        assert.ok(Math.hypot(end.x-tx,end.z-tz)<.001,message)
        assert.ok(Math.abs(y-end.y)<.4,message)
        y=end.y
      }
      u=nextU
      v=nextV
    }
    assert.equal(section,a>=276?hyundaiSections[3]:'')
  }
  for(const [x,z,h] of [[260,78.61,passageY(260)],[243,74.22,passageY(243)],[264,73.8,passageY(264)],[264,79,passageY(264)],[264,76,32.55],[264,76,40.55],[273,76,32.55]])
    assert.equal(campus.hitsBuilding(...campusWorld(x,z),h,.22,1.8),true)
})

test('안암로26길과 주유소 세차장, 6번 출구 자전거 거치대 옆 보도가 이어진다',async()=>{
  const {gateRowPoint}=await vite.ssrLoadModule('/src/ku-gate-row-layout.ts')
  const {forecourtFixtures,sixPosts,sixRack}=await vite.ssrLoadModule('/src/ku-exit-six-layout.ts')
  const campus=new Geography(JSON.parse(readFileSync(new URL('../public/world/korea-university.json',import.meta.url),'utf8')))
  const motion=new StreetMotion(campus,streetLamps(campus))
  const at=(u,d)=>motion.place(...gateRowPoint(u,d),20,0,'walk')
  const path=[[-169.71,12.21],[-169.71,-4.88],[-179.13,-4.88],[-179.13,17.82],
    [-179.13,-4.88],[-177.88,-10.54],[-193.74,-10.54]]
  let pose=at(...path[0])
  for(const [u,d] of [...path.slice(1),...path.slice(0,-1).reverse()]){
    const [x,z]=gateRowPoint(u,d),dx=x-pose.x,dz=z-pose.z
    pose=motion.move({...pose,angle:Math.atan2(dx,dz)},Math.hypot(dx,dz),0,'walk')
    assert.ok(Math.hypot(x-pose.x,z-pose.z)<.04,JSON.stringify({u,d,pose}))
  }
  for(const {u,d} of [...forecourtFixtures,...sixPosts,sixRack])assert.equal(at(u,d),undefined,u+' '+d)
  assert.equal(at(-169.71,1.5).y,20.21)
})

test('Korea University exit 6 has a stair return and clear lanes between the pump islands',async()=>{
  const {gateRowPoint}=await vite.ssrLoadModule('/src/ku-gate-row-layout.ts')
  const {entranceFrame,entranceStairs}=await vite.ssrLoadModule('/src/stations.ts')
  const campus=new Geography(JSON.parse(readFileSync(new URL('../public/world/korea-university.json',import.meta.url),'utf8')))
  const motion=new StreetMotion(campus,streetLamps(campus))
  const exit=campus.data.points.find(p=>p[3]==='고려대|6')
  const {local,fx,fz}=entranceFrame(campus,exit)
  const [x,y,z]=local(0,0,2.5)
  const start=motion.place(x,z,y,Math.atan2(-fx,-fz),'walk')
  assert.ok(entranceStairs(campus).get(exit))
  const down=motion.move({...start,angle:Math.atan2(-fx,-fz)},9,0,'walk')
  assert.ok(down.y<y-3,JSON.stringify(down))
  const up=motion.move({...down,angle:Math.atan2(fx,fz)},9,0,'walk')
  assert.ok(Math.hypot(up.x-x,up.z-z)<.05)
  const route=[gateRowPoint(0,-2.17),gateRowPoint(-168,-2.17),gateRowPoint(-177,-9.65),[x,z]]
  let pose=motion.place(...route[0],20,0,'walk')
  for(const [tx,tz] of [...route.slice(1),[down.x,down.z],...route.slice().reverse()]){
    const angle=Math.atan2(tx-pose.x,tz-pose.z)
    pose=motion.move({...pose,angle},Math.hypot(tx-pose.x,tz-pose.z),0,'walk')
    assert.ok(Math.hypot(pose.x-tx,pose.z-tz)<.025,JSON.stringify({tx,tz,pose}))
  }
  const at=(u,d)=>motion.place(...gateRowPoint(u,d),20,0,'walk')
  for(const u of [-195.2,-184.62,-173.61])assert.equal(at(u,2.13),undefined)
  for(const u of [-190,-179])for(let j=-50;j<=120;j++)assert.ok(at(u,j*.1),u+' '+j)
})

test('KU north sidewalk passes the shelter and stops at the stone wall',async()=>{
  const {northWalk,northWidths,stopPoint,gateWalkLift}=await vite.ssrLoadModule('/src/ku-anam-ro-boundary.ts')
  const campus=new Geography(JSON.parse(readFileSync(new URL('../public/world/korea-university.json',import.meta.url),'utf8')))
  const motion=new StreetMotion(campus,streetLamps(campus))
  const at=(x,z)=>motion.place(x,z,campus.meshHeight(x,z)+.23,0,'walk')
  for(const [i,{ax,az,dx,dz,length}] of northWalk.entries()){
    for(let t=.22;t<length-.22;t+=.25){
      const x=ax+dx*t,z=az+dz*t
      assert.equal(at(x,z),undefined,'bank '+i+' '+t)
      if(i>=3){
        const width=northWidths[i]+(northWidths[i+1]-northWidths[i])*t/length
        const onOffset=d=>at(x-dz*d,z+dx*d)
        assert.equal(onOffset(width-.72),undefined,'planting bed '+i+' '+t)
        if(i===6 && t>length*.35)assert.equal(onOffset(width-.21),undefined,'station guardrail '+t)
      }
      const lane=[1.1,1.65,2.2,2.75].map(d=>[x-dz*d,z+dx*d])
      assert.ok(lane.some(([u,v])=>gateWalkLift(u,v) && at(u,v)),'path '+i+' '+t)
    }
  }
  for(const s of [13.24,19.51,21.2,23.44])assert.equal(at(...stopPoint(s,.72)),undefined)
  for(let t=18;t<25;t+=.2)assert.ok(at(...stopPoint(t,2.35)),'stop '+t)
})

test('Anam-ro 22-gil to 26-gil leaves three lanes clear and links shops to their sidewalks',async()=>{
  const {gateRowPoint}=await vite.ssrLoadModule('/src/ku-gate-row-layout.ts')
  const {roadUnits,roadPoles}=await vite.ssrLoadModule('/src/ku-anam-station-road-layout.ts')
  const campus=new Geography(JSON.parse(readFileSync(new URL('../public/world/korea-university.json',import.meta.url),'utf8')))
  const motion=new StreetMotion(campus,streetLamps(campus))
  const at=(u,d)=>motion.place(...gateRowPoint(u,d),21,0,'walk')
  for(let j=-1680;j< -399;j++)assert.ok(at(j/10,-2.17),'paving '+j)
  for(const {a,b,door,open,name,obstacles,setback} of roadUnits){
    if(!open){
      if(setback)assert.ok(at((a+b)/2,.1),name+' forecourt')
      assert.equal(at((a+b)/2,setback+.1),undefined,name)
      continue
    }
    for(let j=-32;j<=48;j++)assert.ok(at(door,setback+j/10),name+' '+j)
    assert.equal(at(door+.83,setback+.04),undefined,name+' glass')
    for(const {left,right,near,far} of obstacles)assert.equal(at((left+right)/2,setback+(near+far)/2),undefined,name+' furniture')
  }
  for(const {u,d} of roadPoles)assert.equal(at(u,d),undefined)
  for(const u of [-43.9,-86.3,-169.7])for(let j=-30;j<60;j++)assert.ok(at(u,j/10),'lane '+u+' '+j)
})

test('Anam-ro 24-gil links CU, the recessed Suyuri entrance and Bina on the side street',async()=>{
  const {gateRowPoint}=await vite.ssrLoadModule('/src/ku-gate-row-layout.ts')
  const {corner24:c,binaDoor,binaFixtures,yardStacks}=await vite.ssrLoadModule('/src/ku-anam24-layout.ts')
  const campus=new Geography(JSON.parse(readFileSync(new URL('../public/world/korea-university.json',import.meta.url),'utf8')))
  const motion=new StreetMotion(campus,streetLamps(campus))
  const at=(u,d)=>motion.place(...gateRowPoint(u,d),20.21,0,'walk')
  const path=[[-72.33,8],[-72.33,-1.72],[-79.15,-1.72],[-79.15,8],[-79.15,2.2],[-84.2,2.2],[-84.2,binaDoor],[c.left+3.34,binaDoor]]
  for(const route of [path,[...path].reverse()]){
    let pose=at(...route[0])
    for(const [u,d] of route.slice(1)){
      const [x,z]=gateRowPoint(u,d)
      const dx=x-pose.x,dz=z-pose.z
      pose=motion.move({...pose,angle:Math.atan2(dx,dz)},Math.hypot(dx,dz),0,'walk')
      assert.ok(Math.hypot(x-pose.x,z-pose.z)<.05,JSON.stringify({u,d,pose}))
    }
  }
  for(const o of binaFixtures)assert.equal(at(c.left+(o.near+o.far)/2,-(o.left+o.right)/2),undefined)
  for(const {u,d} of yardStacks)assert.equal(at(u,d),undefined)
  assert.equal(at(c.left+.05,binaDoor-1),undefined)
})

test('안암로 162-1과 164 앞 보도에서 세 매장을 드나들고 26길로 이어진다',async()=>{
  const {gateRowPoint}=await vite.ssrLoadModule('/src/ku-gate-row-layout.ts')
  const {shops164:s,hardware164}=await vite.ssrLoadModule('/src/ku-anam164-layout.ts')
  const campus=new Geography(JSON.parse(readFileSync(new URL('../public/world/korea-university.json',import.meta.url),'utf8')))
  const motion=new StreetMotion(campus,streetLamps(campus))
  const at=(u,d)=>motion.place(...gateRowPoint(u,d),20.21,0,'walk')
  let pose=at(-144.76,-2.17)
  const go=(u,d)=>{
    const [x,z]=gateRowPoint(u,d),dx=x-pose.x,dz=z-pose.z
    pose=motion.move({...pose,angle:Math.atan2(dx,dz)},Math.hypot(dx,dz),0,'walk')
    assert.ok(Math.hypot(x-pose.x,z-pose.z)<.05,JSON.stringify({u,d,pose}))
  }
  for(const door of [s.fruitDoor,s.printDoor,s.beerDoor]){
    go(door,-2.17)
    go(door,6.12)
    go(door,-2.17)
  }
  go(-169.7,-2.17)
  go(-169.7,5.34)
  for(const {u,d} of hardware164)assert.equal(at(u,d),undefined)
  for(const u of [(s.shutter+s.right)/2,(s.left+s.phone)/2])assert.equal(at(u,.21),undefined)
})

test('안암로 162의 서울식당과 인테리어점, 지하 살롱과 촬영 공간을 왕복한다',async()=>{
  const {gateRowPoint}=await vite.ssrLoadModule('/src/ku-gate-row-layout.ts')
  const {row162:r,posts162,salonBasement}=await vite.ssrLoadModule('/src/ku-anam162-layout.ts')
  const campus=new Geography(JSON.parse(readFileSync(new URL('../public/world/korea-university.json',import.meta.url),'utf8')))
  const motion=new StreetMotion(campus,streetLamps(campus))
  const at=(u,d)=>motion.place(...gateRowPoint(u,d),20.21,0,'walk')
  const path=[[r.dinerDoor,-1.5],[r.dinerDoor,r.front+6.96],[r.dinerDoor,-1.5],
    [r.decorDoor,-1.5],[r.decorDoor,r.front+8.37],[r.decorDoor,-1.5],
    [r.salonDoor,-1.5],[r.salonDoor,r.front+6.19],[-135.94,r.front+6.19],[-135.94,r.front+9.82]]
  let pose=at(...path[0])
  for(const [u,d] of [...path.slice(1),...path.slice(0,-1).reverse()]){
    const [x,z]=gateRowPoint(u,d),dx=x-pose.x,dz=z-pose.z
    pose=motion.move({...pose,angle:Math.atan2(dx,dz)},Math.hypot(dx,dz),0,'walk')
    assert.ok(Math.hypot(x-pose.x,z-pose.z)<.05,JSON.stringify({u,d,pose}))
    if(d>r.front&&u>r.salonLeft&&u<r.salonRight)assert.ok(Math.abs(pose.y-20.21-salonBasement.bottom)<.03)
  }
  for(const {u,d} of posts162)assert.equal(at(u,d),undefined)
  assert.equal(at(r.dinerDoor,r.front+r.dinerDepth-.05),undefined)
})

test('서우갤러리 지하 전시실에서 계단을 다시 올라와 밤새출력으로 이동한다',async()=>{
  const {gateRowPoint}=await vite.ssrLoadModule('/src/ku-gate-row-layout.ts')
  const {suhwoo:g,galleryLevel,print160}=await vite.ssrLoadModule('/src/ku-anam160-layout.ts')
  const campus=new Geography(JSON.parse(readFileSync(new URL('../public/world/korea-university.json',import.meta.url),'utf8')))
  const motion=new StreetMotion(campus,streetLamps(campus))
  let pose=motion.place(...gateRowPoint(g.door,-1.89),20.21,0,'walk')
  const walk=(u,d)=>{
    const [x,z]=gateRowPoint(u,d),dx=x-pose.x,dz=z-pose.z
    pose=motion.move({...pose,angle:Math.atan2(dx,dz)},Math.hypot(dx,dz),0,'walk')
    assert.ok(Math.hypot(x-pose.x,z-pose.z)<.05,JSON.stringify({u,d,pose}))
  }
  walk(g.door,g.front+7.52)
  assert.ok(Math.abs(pose.y-20.21-galleryLevel)<.03)
  walk(-122.63,g.front+7.52)
  walk(-122.63,g.front+1.66)
  walk(-122.63,g.front+7.52)
  walk(g.door,g.front+7.52)
  walk(g.door,-1.89)
  walk(print160.door,-1.89)
  walk(print160.door,5.56)
  assert.ok(Math.abs(pose.y-20.21)<.03)
})

test('Anam-ro 158 crosses the pharmacy corner and the separate coffee and curry forecourt',async()=>{
  const {gateRowPoint}=await vite.ssrLoadModule('/src/ku-gate-row-layout.ts')
  const {office158,sol158,coffeeDoor,curryDoor,forecourt158}=await vite.ssrLoadModule('/src/ku-anam158-layout.ts')
  const campus=new Geography(JSON.parse(readFileSync(new URL('../public/world/korea-university.json',import.meta.url),'utf8')))
  const motion=new StreetMotion(campus,streetLamps(campus))
  const at=(u,d)=>motion.place(...gateRowPoint(u,d),20.21,0,'walk')
  const path=[[-88.22,sol158.sideDoor],[-90.93,sol158.sideDoor],[-90.93,-2.29],
    [coffeeDoor,-2.29],[coffeeDoor,office158.front+5.3],[coffeeDoor,-2.29],
    [curryDoor,-2.29],[curryDoor,office158.front+6.44]]
  for(const route of [path,[...path].reverse()]){
    let pose=at(...route[0])
    for(const [u,d] of route.slice(1)){
      const [x,z]=gateRowPoint(u,d),dx=x-pose.x,dz=z-pose.z
      pose=motion.move({...pose,angle:Math.atan2(dx,dz)},Math.hypot(dx,dz),0,'walk')
      assert.ok(Math.hypot(x-pose.x,z-pose.z)<.05,JSON.stringify({u,d,pose}))
    }
  }
  for(const {u,d} of forecourt158)assert.equal(at(u,d),undefined)
  for(const d of [2,7.85,9.51,11])assert.equal(at(sol158.edge-.04,d),undefined)
})

test('Anam-ro 154 restaurant entries follow the glass line and Gorae aisle returns past the tree',async()=>{
  const {gateRowPoint}=await vite.ssrLoadModule('/src/ku-gate-row-layout.ts')
  const {goraeDoor}=await vite.ssrLoadModule('/src/ku-gorae-layout.ts')
  const campus=new Geography(JSON.parse(readFileSync(new URL('../public/world/korea-university.json',import.meta.url),'utf8')))
  const motion=new StreetMotion(campus,streetLamps(campus))
  for(const u of [-62.83,-52.94])assert.equal(motion.place(...gateRowPoint(u,.03),21,0,'walk'),undefined)
  for(const [u,end] of [[goraeDoor,10.12],[-49.93,4.55],[-55.222,4.55]]){
    let pose=motion.place(...gateRowPoint(u,-3.16),21,0,'walk')
    for(const d of [.98,end,.98,-3.16]){
      const [x,z]=gateRowPoint(u,d)
      const dx=x-pose.x,dz=z-pose.z
      pose=motion.move({...pose,angle:Math.atan2(dx,dz)},Math.hypot(dx,dz),0,'walk')
      assert.ok(Math.hypot(x-pose.x,z-pose.z)<.05,JSON.stringify({u,d,pose}))
    }
  }
})

test('Anam-ro 148–152 connects seven shops and keeps the stationery shutters closed',async()=>{
  const {gateRowPoint,stationUnits,stationPosts,gateFloor}=await vite.ssrLoadModule('/src/ku-gate-row-layout.ts')
  const campus=new Geography(JSON.parse(readFileSync(new URL('../public/world/korea-university.json',import.meta.url),'utf8')))
  const motion=new StreetMotion(campus,streetLamps(campus))
  const at=(u,d)=>motion.place(...gateRowPoint(u,d),21,0,'walk')
  for(let j=-403;j<10;j++)assert.ok(at(j/10,-2.1),'paving '+j)
  for(const {door,a,b,name,obstacles} of stationUnits){
    if(!door){assert.equal(at((a+b)/2,.08),undefined);continue}
    for(let j=-32;j<=48;j++){
      const p=at(door,j/10)
      assert.ok(p,name+' '+j)
      assert.ok(Math.abs(p.y-gateFloor)<.12,name+' floor '+p.y)
    }
    assert.equal(at(door+.82,.05),undefined,name+' glass')
    for(const {left,right,near,far} of obstacles)assert.equal(at((left+right)/2,(near+far)/2),undefined,name)
  }
  for(const {u,d} of stationPosts)assert.equal(at(u,d),undefined)
})

test('Anam-ro 130 leaves the clinic alley, curved pavement and three open thresholds accessible',async()=>{
  const {bendPoint,printUnits,clinicDepth,cornerPosts,pavementEdge}=await vite.ssrLoadModule('/src/ku-anam130-layout.ts')
  const {row138Point}=await vite.ssrLoadModule('/src/ku-anam138-layout.ts')
  const campus=new Geography(JSON.parse(readFileSync(new URL('../public/world/korea-university.json',import.meta.url),'utf8')))
  const motion=new StreetMotion(campus,streetLamps(campus))
  const place=([x,z])=>motion.place(x,z,23,0,'walk')
  for(const {turn,door,depth,base,obstacles,name} of printUnits){
    const at=(u,d)=>place(turn?bendPoint(u,d):row138Point(u,d+clinicDepth))
    let last
    for(let j=-32;j<=Math.min(52,(depth-1.76)*10);j++){
      const p=at(door,j*.1)
      assert.ok(p,name+' '+j)
      if(last)assert.ok(Math.abs(p.y-last.y)<.18,name+' threshold '+j)
      if(j>0)assert.ok(Math.abs(p.y-base)<.02,name+' floor')
      last=p
    }
    assert.equal(at(door+.803,.041),undefined,name+' glass')
    for(const {left,right,near,far} of obstacles)assert.equal(at((left+right)/2,(near+far)/2),undefined)
  }
  for(const {point} of cornerPosts)assert.equal(place(point),undefined,'fixture '+point)
  for(const u of [.9,3])assert.equal(place(bendPoint(u,.02)),undefined)
  for(let j=0;j<56;j++)assert.ok(place(row138Point(108.87,2+j*.1)),'alley '+j)
  let previous
  for(let j=0;j<=221;j++){
    const u=97.94+j*.1,d=Math.max(pavementEdge(u)+1.53,-1.79)
    const p=place(row138Point(u,d))
    assert.ok(p,'sidewalk '+u+', '+d)
    if(previous)assert.ok(Math.abs(p.y-previous.y)<.18,'rise '+u)
    previous=p
  }
})

test('Goryeodae-ro 115 and 117 replace both roofs and the cafe admits a round trip',async()=>{
  const {sealPoint,cafeFront,oldSealRoof,sealPosts}=await vite.ssrLoadModule('/src/ku-goryeodae-117-layout.ts')
  const data=JSON.parse(readFileSync(new URL('../public/world/korea-university.json',import.meta.url),'utf8'))
  assert.equal(data.buildings.filter(oldSealRoof).length,2)
  const campus=new Geography(data)
  assert.equal(campus.data.buildings.filter(oldSealRoof).length,0)
  const motion=new StreetMotion(campus,streetLamps(campus))
  const walk=(u,d)=>motion.place(...sealPoint(u,d),25.31,Math.PI,'walk')
  for(let i=0;i<=186;i++)assert.ok(walk(i/10,-2.52),'sidewalk '+i)
  let pose={...walk(14.5,-2.52),angle:Math.PI}
  for(const dir of [-1,1]){
    const next=motion.move(pose,-dir*4.9,0,'walk')
    assert.ok(next.travelled>4.85,JSON.stringify({pose,next}))
    pose=next
  }
  for(const {left,right,near,far} of cafeFront.plan.obstacles)assert.equal(walk((left+right)/2,(near+far)/2),undefined)
  for(const u of [4,8,10,13,16])assert.equal(walk(u,.05),undefined)
  for(const {point} of sealPosts)assert.equal(motion.place(...point,25.2,0,'walk'),undefined)
})

test('KU Anam-ro campus sidewalk follows the retaining wall from the main gate around the bend',async()=>{
  const {southWalk,southWalkLift}=await vite.ssrLoadModule('/src/ku-anam-south-walk.ts')
  const campus=new Geography(JSON.parse(readFileSync(new URL('../public/world/korea-university.json',import.meta.url),'utf8')))
  const motion=new StreetMotion(campus,streetLamps(campus))
  for(const [i,{at,length}] of southWalk.entries()){
    const steps=Math.ceil(length/.21)
    for(let j=0;j<=steps;j++){
      const [x,z]=at(j/steps,.397)
      const lift=southWalkLift(x,z)
      assert.ok(lift,JSON.stringify({x,z,i,j}))
      const pose=motion.place(x,z,campus.meshHeight(x,z)+lift,0,'walk')
      assert.ok(pose,JSON.stringify({x,z,i,j}))
      assert.ok(Math.abs(pose.y-campus.meshHeight(x,z)-lift)<.01)
      const [a,b]=at(j/steps,0)
      assert.equal(motion.place(a,b,campus.meshHeight(a,b),0,'walk'),undefined)
      if(i>=1 && i<=8){
        const [u,v]=at(j/steps,i>=6?.917:.929)
        assert.equal(motion.place(u,v,campus.meshHeight(u,v)+lift,0,'walk'),undefined,'curb barrier '+i+' '+j)
      }
      if(southWalk[i].planted){
        const [u,v]=at(j/steps,.755)
        assert.equal(motion.place(u,v,campus.meshHeight(u,v)+lift,0,'walk'),undefined,'planting bed '+i+' '+j)
      }
    }
  }
})

test('KU seal shop side gate steps join the sidewalk to the campus path in both directions',async()=>{
  const {sideGate}=await vite.ssrLoadModule('/src/ku-anam-south-walk.ts')
  const campus=new Geography(JSON.parse(readFileSync(new URL('../public/world/korea-university.json',import.meta.url),'utf8')))
  const motion=new StreetMotion(campus,streetLamps(campus))
  const {x,z,base}=sideGate
  let pose={...motion.place(x,z+2,base,Math.PI,'walk'),angle:Math.PI}
  for(const distance of [5,7,-7,-5]){
    const next=motion.move(pose,distance,0,'walk')
    assert.ok(next.travelled>Math.abs(distance)-.02,JSON.stringify(next))
    if(distance===5)assert.ok(next.y>base+1)
    pose=next
  }
  assert.equal(motion.place(x+1.4,z-2.84,base+1,0,'walk'),undefined)
  assert.equal(motion.place(x-1.4,z-2.84,base+1,0,'walk'),undefined)
})

test('Goryeodae-ro 108 and 110 share a walkable frontage and a recessed MK entrance',async()=>{
  const {mkPoint,mkGrade,mkPosts,mkName}=await vite.ssrLoadModule('/src/ku-mk-layout.ts')
  const campus=new Geography(JSON.parse(readFileSync(new URL('../public/world/korea-university.json',import.meta.url),'utf8')))
  const motion=new StreetMotion(campus,streetLamps(campus))
  const walk=(u,d)=>motion.place(...mkPoint(u,d),mkGrade(u,d),0,'walk')
  for(const name of [mkName,'고려대로 110'])assert.equal(campus.data.buildings.filter(b=>b[4]===name).length,1)
  for(let i=-90;i<208;i++)assert.ok(walk(i/10,-2.13),'pavement '+i)
  for(let i=-32;i<31;i++)assert.ok(walk(14,i/10),'entry '+i)
  for(const [u,d] of [[14,4.1],[4,.15],[-5,.19]])assert.equal(walk(u,d),undefined)
  for(const {point} of mkPosts)assert.equal(motion.place(...point,29.8,0,'walk'),undefined)
})

test('Anam Station shops on the south side allow three round trips and protect glass and furniture',async()=>{
  const {tacoPoint,tacoUnits,tacoFrame,tacoPosts,oldTacoRoof}=await vite.ssrLoadModule('/src/ku-goryeodae-100-layout.ts')
  const data=JSON.parse(readFileSync(new URL('../public/world/korea-university.json',import.meta.url),'utf8'))
  assert.equal(data.buildings.filter(oldTacoRoof).length,1)
  const campus=new Geography(data)
  assert.equal(campus.data.buildings.filter(oldTacoRoof).length,0)
  const motion=new StreetMotion(campus,streetLamps(campus))
  const angle=Math.atan2(tacoFrame.az,-tacoFrame.ax)
  const walk=(u,d)=>motion.place(...tacoPoint(u,d),28.4,angle,'walk')
  for(let i=0;i<=373;i++)assert.ok(walk(i/10,-2.63),'sidewalk '+i)
  for(const {name,door,obstacles} of tacoUnits){
    let pose={...walk(door,-2.63),angle}
    for(const distance of [7.32,-7.32]){
      const next=motion.move(pose,distance,0,'walk')
      assert.ok(next.travelled>7.29,name+JSON.stringify(next))
      pose=next
    }
    assert.equal(walk(door+1,.05),undefined)
    for(const {left,right,near,far} of obstacles)assert.equal(walk((left+right)/2,(near+far)/2),undefined)
  }
  for(const {point} of tacoPosts)assert.equal(motion.place(...point,28.5,angle,'walk'),undefined)
})

test('The south pavement connects MK Hall with the ice shop, coffee house, mobile shop and TacoBooth',async()=>{
  const {icePoint,iceFrame,iceUnits,icePosts}=await vite.ssrLoadModule('/src/ku-goryeodae-104-layout.ts')
  const {tacoPoint}=await vite.ssrLoadModule('/src/ku-goryeodae-100-layout.ts')
  const {mkPoint}=await vite.ssrLoadModule('/src/ku-mk-layout.ts')
  const campus=new Geography(JSON.parse(readFileSync(new URL('../public/world/korea-university.json',import.meta.url),'utf8')))
  const motion=new StreetMotion(campus,streetLamps(campus))
  const angle=Math.atan2(iceFrame.az,-iceFrame.ax)
  const walk=(u,d)=>motion.place(...icePoint(u,d),29.3,angle,'walk')
  for(const {name,door,obstacles} of iceUnits){
    let pose={...walk(door,-2.64),angle}
    for(const distance of [7.34,-7.34]){
      const next=motion.move(pose,distance,0,'walk')
      assert.ok(next.travelled>7.31,name+JSON.stringify(next))
      pose=next
    }
    assert.equal(walk(door-1,.05),undefined)
    for(const {left,right,near,far} of obstacles)assert.equal(walk((left+right)/2,(near+far)/2),undefined)
  }
  for(const {point} of icePosts)assert.equal(motion.place(...point,29.6,angle,'walk'),undefined)
  const path=[mkPoint(-9,-2.18),mkPoint(20.4,-2.18),icePoint(0,-2.64),icePoint(31.82,-2.64),tacoPoint(0,-2.63),tacoPoint(37.34,-2.63)]
  for(const route of [path,[...path].reverse()]){
    let pose=motion.place(...route[0],29,0,'walk')
    for(const [x,z] of route.slice(1)){
      const dx=x-pose.x,dz=z-pose.z
      pose=motion.move({...pose,angle:Math.atan2(dx,dz)},Math.hypot(dx,dz),0,'walk')
      assert.ok(Math.hypot(x-pose.x,z-pose.z)<.05,JSON.stringify({x,z,pose}))
    }
  }
})

test('The bank rail and garden leave a continuous walk to 110 and the diner has an open door',async()=>{
  const {bankPoint,bankFrame,bankPosts,diner}=await vite.ssrLoadModule('/src/ku-goryeodae-114-layout.ts')
  const {mkPoint}=await vite.ssrLoadModule('/src/ku-mk-layout.ts')
  const campus=new Geography(JSON.parse(readFileSync(new URL('../public/world/korea-university.json',import.meta.url),'utf8')))
  const motion=new StreetMotion(campus,streetLamps(campus))
  const angle=Math.atan2(bankFrame.az,-bankFrame.ax)
  const walk=(u,d)=>motion.place(...bankPoint(u,d),diner.base,angle,'walk')
  let entry={...walk(21.195,-2.63),angle}
  for(const distance of [6.03,-6.03]){
    entry=motion.move(entry,distance,0,'walk')
    assert.ok(entry.travelled>6,JSON.stringify(entry))
  }
  for(const {left,right,near,far} of diner.plan.obstacles)assert.equal(walk((left+right)/2,(near+far)/2),undefined)
  assert.equal(walk(24.21,.02),undefined)
  for(const {point} of bankPosts)assert.equal(motion.place(...point,26,angle,'walk'),undefined)
  const path=[bankPoint(2,-2.63),bankPoint(73,-2.63),mkPoint(-9,-2.18)]
  for(const route of [path,[...path].reverse()]){
    let pose=motion.place(...route[0],27,0,'walk')
    for(const [x,z] of route.slice(1)){
      const dx=x-pose.x,dz=z-pose.z
      pose=motion.move({...pose,angle:Math.atan2(dx,dz)},Math.hypot(dx,dz),0,'walk')
      assert.ok(Math.hypot(x-pose.x,z-pose.z)<.05,JSON.stringify({x,z,pose}))
    }
  }
})

test('Three surveyed crossings meet at the Jegi-ro shade island without clipping the posts',async()=>{
  const {jegiPosts}=await vite.ssrLoadModule('/src/ku-jegi-island-layout.ts')
  const campus=new Geography(JSON.parse(readFileSync(new URL('../public/world/korea-university.json',import.meta.url),'utf8')))
  const motion=new StreetMotion(campus,streetLamps(campus))
  for(const {point} of jegiPosts)assert.equal(motion.place(...point,23,0,'walk'),undefined)
  const fork=[-217.84,353.53]
  assert.ok(Math.abs(motion.place(...fork,23,0,'walk').y-campus.meshHeight(...fork)-.244)<.001)
  for(const path of [[[-232,353.26],fork,[-217.67,374.4]],[fork,[-210.71,343.84],[-200.64,342.41]]]){
    for(const route of [path,[...path].reverse()]){
      let pose=motion.place(...route[0],23,0,'walk')
      for(const [x,z] of route.slice(1)){
        const dx=x-pose.x,dz=z-pose.z
        pose=motion.move({...pose,angle:Math.atan2(dx,dz)},Math.hypot(dx,dz),0,'walk')
        assert.ok(Math.hypot(x-pose.x,z-pose.z)<.05,JSON.stringify({x,z,pose}))
      }
    }
  }
})

test('Anam-ro 122 connects the florist and both dining rooms, with the leased corner shut',async()=>{
  const {chickenPoint,chickenFrame,chickenUnits,chickenPosts}=await vite.ssrLoadModule('/src/ku-anam122-layout.ts')
  const campus=new Geography(JSON.parse(readFileSync(new URL('../public/world/korea-university.json',import.meta.url),'utf8')))
  const motion=new StreetMotion(campus,streetLamps(campus))
  const angle=Math.atan2(chickenFrame.az,-chickenFrame.ax)
  const walk=(u,d)=>motion.place(...chickenPoint(u,d),24,angle,'walk')
  for(const {door,fixtures,name} of chickenUnits){
    let pose={...walk(door,-2.49),angle}
    for(const distance of [6.74,-6.74]){
      pose=motion.move(pose,distance,0,'walk')
      assert.ok(pose.travelled>6.72,name+JSON.stringify(pose))
    }
    assert.equal(walk(door+1,.05),undefined)
    for(const [a,b,l,r] of fixtures)assert.equal(walk((a+b)/2,(l+r)/2),undefined)
  }
  assert.equal(walk(2.29,.04),undefined)
  for(const {point} of chickenPosts)assert.equal(motion.place(...point,24,angle,'walk'),undefined)
  let pose={...walk(.4,-2.49),angle:angle-Math.PI/2}
  for(const distance of [28.21,-28.21]){
    pose=motion.move(pose,distance,0,'walk')
    assert.ok(pose.travelled>28.18,JSON.stringify(pose))
  }
})

test('The Goryeodae-ro divider leaves the political gate crossing and both directions of travel clear',async()=>{
  const campus=new Geography(JSON.parse(readFileSync(new URL('../public/world/korea-university.json',import.meta.url),'utf8')))
  const motion=new StreetMotion(campus,streetLamps(campus))
  const walk=(x,z)=>motion.place(x,z,campus.meshHeight(x,z),0,'walk')
  for(const [x,z] of [[-421.6,373.66],[-405,372.93],[-358,370.68],[-346,370.14],[-295,367.37]]){
    assert.equal(walk(x,z),undefined)
    for(const d of [-2.1,2.1])assert.ok(walk(x,z+d))
  }
  const {stationSignPosts}=await vite.ssrLoadModule('/src/ku-anam-median.ts')
  for(const {point:[x,z]} of stationSignPosts)assert.equal(walk(x,z),undefined)
  assert.equal(walk(-519.8,377.58),undefined)
  assert.ok(walk(-520.9,377.62))
  assert.ok(walk(-526,377.83))
  let pose={...walk(-435,366.94),angle:0}
  for(const distance of [16.35,-16.35]){
    pose=motion.move(pose,distance,0,'walk')
    assert.ok(pose.travelled>16.33,JSON.stringify(pose))
  }
  for(const d of [-2.35,2.35]){
    const path=[[-426,373.84],[-346,370.14],[-272,366.12]]
    let pose=walk(path[0][0],path[0][1]+d)
    for(const [x,z] of path.slice(1)){
      const dx=x-pose.x,dz=z+d-pose.z
      pose=motion.move({...pose,angle:Math.atan2(dx,dz)},Math.hypot(dx,dz),0,'walk')
      assert.ok(Math.hypot(x-pose.x,z+d-pose.z)<.05,JSON.stringify(pose))
    }
  }
})

test('Anam Exit 3 opens east of the stone parapets and supports a stair descent and return',async()=>{
  const {exitThree,exitThreePoint}=await vite.ssrLoadModule('/src/ku-anam-exit3-layout.ts')
  const {entranceStairs}=await vite.ssrLoadModule('/src/stations.ts')
  const campus=new Geography(JSON.parse(readFileSync(new URL('../public/world/korea-university.json',import.meta.url),'utf8')))
  const motion=new StreetMotion(campus,streetLamps(campus))
  const marker=campus.data.points.find(p=>p[3]===exitThree.label)
  assert.deepEqual(marker.slice(1,3),exitThree.mouth)
  assert.ok(entranceStairs(campus).get(marker))
  const [fx,fz]=exitThree.direction
  const angle=Math.atan2(-fx,-fz)
  const walk=(u,v)=>motion.place(...exitThreePoint(u,v),27.4,angle,'walk')
  const start=walk(0,2.81)
  const down=motion.move({...start,angle},11.27,0,'walk')
  assert.ok(down.y<start.y-4.24,JSON.stringify({start,down}))
  const up=motion.move({...down,angle},-11.27,0,'walk')
  assert.ok(Math.hypot(up.x-start.x,up.z-start.z)<.05,JSON.stringify(up))
  for(const side of [-1,1])assert.equal(walk(side*1.145,-6.41),undefined)
  assert.equal(walk(exitThree.postAcross,exitThree.postAlong),undefined)
})

test('Anam Exit 3 has a continuous path behind its rails to the telecom and lens stores',async()=>{
  const {lensPoint,lensFrame,lensUnits,lensPosts,cornerChicken}=await vite.ssrLoadModule('/src/ku-goryeodae-92-layout.ts')
  const {exitThreePoint}=await vite.ssrLoadModule('/src/ku-anam-exit3-layout.ts')
  const campus=new Geography(JSON.parse(readFileSync(new URL('../public/world/korea-university.json',import.meta.url),'utf8')))
  const motion=new StreetMotion(campus,streetLamps(campus))
  const angle=Math.atan2(lensFrame.az,-lensFrame.ax)
  const walk=(u,d)=>motion.place(...lensPoint(u,d),27.4,angle,'walk')
  for(const {door,fixtures,name} of lensUnits){
    let pose={...walk(door,-1.55),angle}
    for(const distance of [7.52,-7.52]){
      pose=motion.move(pose,distance,0,'walk')
      assert.ok(pose.travelled>7.5,name+JSON.stringify(pose))
    }
    assert.equal(walk(door+1,.05),undefined)
    for(const [a,b,l,r] of fixtures)assert.equal(walk((a+b)/2,(l+r)/2),undefined)
  }
  let dining={...walk(24.53,1.8),angle}
  for(const distance of [6.68,-6.68]){
    dining=motion.move(dining,distance,0,'walk')
    assert.ok(dining.travelled>6.66,JSON.stringify(dining))
  }
  for(const {left,right,near,far} of cornerChicken.plan.obstacles)
    assert.equal(walk((left+right)/2,3.9+(near+far)/2),undefined)
  for(const {point} of lensPosts)assert.equal(motion.place(...point,27,angle,'walk'),undefined)
  const path=[exitThreePoint(0,2.32),lensPoint(.68,-1.55),lensPoint(17.55,-1.55),lensPoint(19.73,-1.55),lensPoint(19.72,-7.23)]
  for(const route of [path,[...path].reverse()]){
    let pose=motion.place(...route[0],27,0,'walk')
    for(const [x,z] of route.slice(1)){
      const dx=x-pose.x,dz=z-pose.z
      pose=motion.move({...pose,angle:Math.atan2(dx,dz)},Math.hypot(dx,dz),0,'walk')
      assert.ok(Math.hypot(x-pose.x,z-pose.z)<.05,JSON.stringify({x,z,pose}))
    }
  }
})

test('Walk from the shops opposite the KU main gate down Anam Exit 3 and back without respawning',async()=>{
  const {gateRowPoint,printLanePoint}=await vite.ssrLoadModule('/src/ku-gate-row-layout.ts')
  const {kebyPoint}=await vite.ssrLoadModule('/src/ku-keby-layout.ts')
  const {row138Point}=await vite.ssrLoadModule('/src/ku-anam138-layout.ts')
  const {bankPoint}=await vite.ssrLoadModule('/src/ku-goryeodae-114-layout.ts')
  const {icePoint}=await vite.ssrLoadModule('/src/ku-goryeodae-104-layout.ts')
  const {tacoPoint}=await vite.ssrLoadModule('/src/ku-goryeodae-100-layout.ts')
  const {mkPoint}=await vite.ssrLoadModule('/src/ku-mk-layout.ts')
  const {exitThreePoint}=await vite.ssrLoadModule('/src/ku-anam-exit3-layout.ts')
  const campus=new Geography(JSON.parse(readFileSync(new URL('../public/world/korea-university.json',import.meta.url),'utf8')))
  const motion=new StreetMotion(campus,streetLamps(campus))
  const path=[
    gateRowPoint(0,-2.17),gateRowPoint(27.61,-2.17),printLanePoint(53.29,-2.17),
    kebyPoint(.1,-2.31),kebyPoint(16,-2.31),row138Point(1,-2.12),row138Point(59,-2.12),
    row138Point(96,-2.12),row138Point(105,-1.49),row138Point(108,-.21),
    // Take the narrow crossing to the shade island, then follow the marked crossings around the junction.
    [-198.86,342.15],[-210.71,343.84],[-217.84,353.53],[-217.67,377],
    [-227.5,378.2],[-236.94,378.91],[-244.03,384.41],[-260.23,380.53],
    [-266.89,381.59],[-271.95,384.19],[-274.53,378.64],
    bankPoint(2,-2.63),bankPoint(73,-2.63),mkPoint(-9,-2.18),mkPoint(20.4,-2.18),
    icePoint(0,-2.64),icePoint(31.82,-2.64),tacoPoint(0,-2.63),tacoPoint(37.34,-2.63),
    [-468,387.93],[-481.5,388.64],[-493.61,388.92],[-503,389.13],
    exitThreePoint(0,2.32),exitThreePoint(0,-8.46),
  ]
  let pose=motion.place(...path[0],20.21,0,'walk')
  const startY=pose.y
  for(const route of [path,[...path].reverse()]){
    let total=0
    for(const [x,z] of route.slice(1)){
      const dx=x-pose.x,dz=z-pose.z
      pose=motion.move({...pose,angle:Math.atan2(dx,dz)},Math.hypot(dx,dz),0,'walk')
      assert.ok(Math.hypot(x-pose.x,z-pose.z)<.025,JSON.stringify({x,z,pose}))
      total+=pose.travelled
    }
    assert.ok(total>558 && total<559)
    if(route===path)assert.ok(pose.y<campus.meshHeight(pose.x,pose.z)-4)
  }
  assert.ok(Math.abs(pose.y-startY)<.02)
})

test('Jegi-ro 2 shop doors and street displays leave a path across the corner',async()=>{
  const {jegiFrame,jegiPoint,jegiUnits,jegiPosts}=await vite.ssrLoadModule('/src/ku-jegi2-layout.ts')
  const campus=new Geography(JSON.parse(readFileSync(new URL('../public/world/korea-university.json',import.meta.url),'utf8')))
  const motion=new StreetMotion(campus,streetLamps(campus))
  const angle=Math.atan2(jegiFrame.az,-jegiFrame.ax)
  const walk=(u,d)=>motion.place(...jegiPoint(u,d),22.5,angle,'walk')
  for(const {door,fixtures,name} of jegiUnits){
    let pose={...walk(door,-1.76),angle}
    for(const distance of [4.58,-4.58]){
      pose=motion.move(pose,distance,0,'walk')
      assert.ok(pose.travelled>4.56,name+JSON.stringify(pose))
    }
    assert.equal(walk(door+1,.05),undefined)
    for(const [a,b,l,r] of fixtures)assert.equal(walk((a+b)/2,(l+r)/2),undefined)
  }
  for(const {point} of jegiPosts)assert.equal(motion.place(...point,22.5,angle,'walk'),undefined)
  const path=motion.move({...walk(.15,-1.76),angle:angle-Math.PI/2},10.23,0,'walk')
  assert.ok(path.travelled>10.21,JSON.stringify(path))
})

test('Goryeodae-ro 117 climbs from the seal shop door into the workshop above the cafe and returns',async()=>{
  const {sealPoint,sealStair,sealTop,sealCounters,cafeFloor}=await vite.ssrLoadModule('/src/ku-goryeodae-117-layout.ts')
  const campus=new Geography(JSON.parse(readFileSync(new URL('../public/world/korea-university.json',import.meta.url),'utf8')))
  const motion=new StreetMotion(campus,streetLamps(campus))
  const place=(u,d,y)=>motion.place(...sealPoint(u,d),y,Math.PI,'walk')
  const path=[[11.15,-1.61],[11.15,3.48],[17.21,3.48],[17.21,1.18],[14.54,1.18]]
  let pose=place(...path[0],sealStair.bottom)
  for(const [u,d] of [...path.slice(1),...path.slice(0,-1).reverse()]){
    const [x,z]=sealPoint(u,d),dx=x-pose.x,dz=z-pose.z
    pose=motion.move({...pose,angle:Math.atan2(dx,dz)},Math.hypot(dx,dz),0,'walk')
    assert.ok(Math.hypot(x-pose.x,z-pose.z)<.03,JSON.stringify({u,d,pose}))
    assert.ok(Math.abs(pose.y-(d<0?sealStair.bottom:sealTop))<.015)
  }
  assert.equal(place(10.37,.01,sealStair.bottom),undefined)
  assert.equal(place(11.84,1,sealTop),undefined)
  assert.equal(place(14.54,1.18,cafeFloor).y,cafeFloor)
  for(const {left,right,near,far} of sealCounters)assert.equal(place((left+right)/2,(near+far)/2,sealTop),undefined)
})

test('102-2 has a level tiled lobby up to the recessed glass door beside Starbucks',async()=>{
  const {tacoPoint,tacoFrame,coffeeLobby}=await vite.ssrLoadModule('/src/ku-goryeodae-100-layout.ts')
  const campus=new Geography(JSON.parse(readFileSync(new URL('../public/world/korea-university.json',import.meta.url),'utf8')))
  const motion=new StreetMotion(campus,streetLamps(campus))
  const angle=Math.atan2(tacoFrame.az,-tacoFrame.ax)
  const walk=(u,d)=>motion.place(...tacoPoint(u,d),coffeeLobby.base,angle,'walk')
  let pose={...walk(8.76,-2.34),angle}
  for(const distance of [4.77,-4.77]){
    pose=motion.move(pose,distance,0,'walk')
    assert.ok(pose.travelled>4.75,JSON.stringify(pose))
    if(distance>0)assert.equal(pose.y,coffeeLobby.base)
  }
  for(const [x,z] of [[9.67,1.03],[7.81,.03],[10.07,.03],[8.76,2.9]])assert.equal(walk(x,z),undefined)
})

test('Gukbap stairs connect to dining room without crossing Hansot ceiling',async()=>{
  const {tacoPoint,tacoFrame}=await vite.ssrLoadModule('/src/ku-goryeodae-100-layout.ts')
  const {gukbapStair,diningFixtures,gukbapFloor}=await vite.ssrLoadModule('/src/ku-gukbap-layout.ts')
  const campus=new Geography(JSON.parse(readFileSync(new URL('../public/world/korea-university.json',import.meta.url),'utf8')))
  const motion=new StreetMotion(campus,streetLamps(campus))
  const at=(u,d,y)=>motion.place(...tacoPoint(u,d),y,Math.atan2(tacoFrame.az,-tacoFrame.ax),'walk')
  const path=[[14.09,-2.43],[14.09,7.57],[18.39,7.57],[18.39,.63]]
  let pose=at(...path[0],gukbapStair.base)
  for(const [u,d] of [...path.slice(1),...path.slice(0,-1).reverse()]){
    const [x,z]=tacoPoint(u,d),dx=x-pose.x,dz=z-pose.z
    pose=motion.move({...pose,angle:Math.atan2(dx,dz)},Math.hypot(dx,dz),0,'walk')
    assert.ok(Math.hypot(x-pose.x,z-pose.z)<.029,JSON.stringify({u,d,pose}))
    if(d>0)assert.ok(Math.abs(pose.y-gukbapFloor)<.001)
  }
  assert.equal(at(12.99,.031,gukbapStair.base),undefined)
  assert.equal(at(15.431,4.9,gukbapFloor),undefined)
  for(const {left,right,near,far} of diningFixtures)assert.equal(at((left+right)/2,(near+far)/2,gukbapFloor),undefined)
  for(const level of [gukbapFloor,gukbapStair.base])assert.equal(at(18.39,2.732,level).y,level)
})

test('102 shared stairs return from both training rooms without cutting across the stairwell',async()=>{
  const {tacoPoint}=await vite.ssrLoadModule('/src/ku-goryeodae-100-layout.ts')
  const {gukbapFloor,studioFloor,weightsFloor,studioFixtures,weightsFixtures}=await vite.ssrLoadModule('/src/ku-gukbap-layout.ts')
  const campus=new Geography(JSON.parse(readFileSync(new URL('../public/world/korea-university.json',import.meta.url),'utf8')))
  const motion=new StreetMotion(campus,streetLamps(campus))
  const at=(u,d,y)=>motion.place(...tacoPoint(u,d),y,0,'walk')
  const path=[[14.62,-1.66],[14.62,7.39,gukbapFloor],[13.34,7.39,gukbapFloor],
    [13.34,.88,studioFloor],[18.33,.88,studioFloor],[18.33,6.51,studioFloor],
    [18.33,.88,studioFloor],[14.62,.88,studioFloor],[14.62,7.81,weightsFloor],
    [17.48,7.81,weightsFloor],[17.48,2.91,weightsFloor]]
  let pose=at(...path[0],28.35)
  for(const [u,d,floor] of [...path.slice(1),...path.slice(0,-1).reverse()]){
    const [x,z]=tacoPoint(u,d),dx=x-pose.x,dz=z-pose.z
    pose=motion.move({...pose,angle:Math.atan2(dx,dz)},Math.hypot(dx,dz),0,'walk')
    assert.ok(Math.hypot(x-pose.x,z-pose.z)<.029,JSON.stringify({u,d,pose}))
    if(floor)assert.ok(Math.abs(pose.y-floor)<.001,JSON.stringify({u,d,floor,pose}))
  }
  for(const [level,items] of [[studioFloor,studioFixtures],[weightsFloor,weightsFixtures]]){
    for(const {left,right,near,far} of items)assert.equal(at((left+right)/2,(near+far)/2,level),undefined)
    assert.equal(at(15.41,4,level),undefined)
    assert.equal(at(18.33,3.05,level).y,level)
  }
  assert.equal(at(13.8,4,studioFloor),undefined)
})

test('VIVAs entrance climbs beside the white door and keeps the salon separate from TacoBooth',async()=>{
  const {tacoPoint,tacoFrame}=await vite.ssrLoadModule('/src/ku-goryeodae-100-layout.ts')
  const {salonStair,salonCabinets,salonFloor}=await vite.ssrLoadModule('/src/ku-vivas-layout.ts')
  const campus=new Geography(JSON.parse(readFileSync(new URL('../public/world/korea-university.json',import.meta.url),'utf8')))
  const motion=new StreetMotion(campus,streetLamps(campus))
  const at=(u,d,y)=>motion.place(...tacoPoint(u,d),y,Math.atan2(tacoFrame.az,-tacoFrame.ax),'walk')
  const path=[[25.43,-2.46],[25.43,6.132],[28.655,6.132],[28.655,2.732],[36.62,2.732],[36.62,5.859]]
  let pose=at(...path[0],salonStair.base)
  for(const [u,d] of [...path.slice(1),...path.slice(0,-1).reverse()]){
    const [x,z]=tacoPoint(u,d),dx=x-pose.x,dz=z-pose.z
    pose=motion.move({...pose,angle:Math.atan2(dx,dz)},Math.hypot(dx,dz),0,'walk')
    assert.ok(Math.hypot(x-pose.x,z-pose.z)<.029,JSON.stringify({u,d,pose}))
    if(d>0)assert.ok(Math.abs(pose.y-salonFloor)<.001)
  }
  assert.equal(at(24.34,.031,salonStair.base),undefined)
  assert.equal(at(26.259,4.9,salonFloor),undefined)
  for(const {left,right,near,far} of salonCabinets)assert.equal(at((left+right)/2,(near+far)/2,salonFloor),undefined)
  for(const level of [salonFloor,salonStair.base])assert.equal(at(31.65,2.732,level).y,level)
})

test('LG-POSCO courtyard arch, glass doors and entrance lobby are walkable both ways',async()=>{
  const {frontPoint,frontBearing,poscoGate:g}=await vite.ssrLoadModule('/src/ku-posco-front-layout.ts')
  const campus=new Geography(JSON.parse(readFileSync(new URL('../public/world/korea-university.json',import.meta.url),'utf8')))
  const street=new StreetMotion(campus,streetLamps(campus))
  for(const offset of [-.76,0,.76]){
    const at=d=>frontPoint(g.center+offset,d)
    const start=at(13),finish=at(-5.25)
    const y=campus.surfaceHeight(...start,campus.meshHeight(...start),'walk')
    const inside=street.move({x:start[0],z:start[1],y,angle:frontBearing},18.25,0,'walk')
    assert.ok(Math.hypot(inside.x-finish[0],inside.z-finish[1])<.02,JSON.stringify(inside))
    assert.equal(inside.y,g.y)
    const out=street.move({...inside,angle:frontBearing+Math.PI},18.25,0,'walk')
    assert.ok(Math.hypot(out.x-start[0],out.z-start[1])<.02,JSON.stringify(out))
  }
  for(const [a,d] of [[1.6,g.glass],[-1.6,g.glass],[0,g.back],[3.4,-1],[-3.4,-1]])
    assert.ok(campus.hitsBuilding(...frontPoint(g.center+a,d),g.y,.22,1.8))
})
