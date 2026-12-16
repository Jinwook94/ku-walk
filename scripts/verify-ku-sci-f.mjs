import {test,after} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {createServer} from 'vite'

const server=await createServer({configFile:false,optimizeDeps:{noDiscovery:true},
  server:{middlewareMode:true,ws:false,watch:null},appType:'custom'})
after(()=>server.close())
const {boards,nearBoard,boardBlocks,hanaBoard}=await server.ssrLoadModule('/src/features/guestbook/locations.ts')
const {Geography}=await server.ssrLoadModule('/src/geo.ts')
const {StreetMotion}=await server.ssrLoadModule('/src/street-motion.ts')
const {streetLamps}=await server.ssrLoadModule('/src/street-lamps.ts')
const {link,linkFloor,linkEnd,spanLane,gateFront,boothStart,rear,union,gate,flight,perimeter,segment,banners}=await server.ssrLoadModule('/src/ku-sci-f-layout.ts')
const data=JSON.parse(readFileSync(new URL('../public/world/korea-university.json',import.meta.url),'utf8'))
const geo=new Geography(data),motion=new StreetMotion(geo,streetLamps(geo))
const at=([x,z],mode='walk',angle=0)=>motion.place(x,z,geo.rawHeight(x,z),angle,mode)

for(const board of boards){
  const {x,z,yaw,view}=board
  test('고려대 게시판 접근 및 충돌 '+[x,z],()=>{
    for(const mode of ['walk','drive']){
      const start=at(view,mode,yaw)
      assert.ok(start,mode+' approach')
      assert.ok(nearBoard(start.x,start.z,start.y))
      assert.equal(at([x,z],mode,yaw),undefined)
      const hit=motion.move({...start,angle:yaw},Math.hypot(start.x-x,start.z-z),0,mode)
      assert.ok(hit.blocked,mode+' crossed the board')
    }
  })
}

test('하나스퀘어 지하에서는 지상 게시판과 상호작용하거나 충돌하지 않는다',()=>{
  const {x,z,floor}=hanaBoard
  assert.equal(nearBoard(x,z,floor-6.2),false)
  assert.equal(boardBlocks(geo,x,z,floor-6.2,.2,1.8),false)
})

function roundTrip(name,route,mode='walk'){
  test(name,()=>{
    let pose=at(route[0],mode,Math.atan2(route[1][0]-route[0][0],route[1][1]-route[0][1]))
    assert.ok(pose,'start '+route[0])
    for(const [x,z] of [...route.slice(1),...route.slice(0,-1).reverse()]){
      let remaining=Math.hypot(x-pose.x,z-pose.z)
      const angle=Math.atan2(x-pose.x,z-pose.z)
      while(remaining>.0001){
        const step=Math.min(remaining,.25)
        const next=motion.move({...pose,angle},step,0,mode)
        const msg=()=>JSON.stringify({pose,next,x,z})
        if(next.blocked||Math.abs(next.y-pose.y)>.32)assert.fail(msg())
        remaining-=step
        pose=next
      }
      assert.ok(Math.hypot(pose.x-x,pose.z-z)<.01,'slid near '+[x,z])
    }
  })
}

const branch=[[-725.5,546.8],[-720,555],[-706,547],[-702.4,560.5]]
roundTrip('CF ↔ DF 생활관 북측',branch)
roundTrip('과학도서관 동측 ↔ 애기능 목계단',[[-703,539],[-706,547],[-720,555],[-749,574],[-766,584.3],
  [-763.4,592.8],[-760.5,603.7],[-759.2,619.8],[-754.4,629.3],[-751,635.9],[-746,644.4],[-738.9,656.3],[-732.2,667.6],[-727.1,677.3]])
test('동문 게시대의 지주와 하단 천 관통 방지',()=>{
  for(const edge of banners)for(const k of [0,.5,1])assert.equal(at(edge.at(k*edge.length,0)),undefined)
})
roundTrip('동문 현수막 앞 차로 89 → 245',[[-637.6,660],[-635.6,664.5],[-634.9,666.8],[-623,666.41]],'drive')
roundTrip('동문 ↔ 노벨광장',[[-616,667],[-627,670],[-636.1,672.3],[-640.57,674.56],[-653,683],[-665.3,690.64]])
const south=[[-644.25,799.74],[-650,795],[-667,781],[-677.3,774.9],[-687.4,774.2],[-701.87,786.56],[-753.3,813.88]]
roundTrip('남문 ↔ 송현스퀘어 ↔ E09/F10',south)
roundTrip('임시 보행로 양방향',rear)
roundTrip('현관 램프 ↔ 문턱 ↔ 외부 계단',[
  union.at(-2,-2),union.at(0,-2),union.at(6.85,-2),union.at(6.85,-.7),
  union.at(9,-.7),union.at(9,1.1),union.at(9,-4)])
roundTrip('서측 점포 입구',[union.at(44,-3),union.at(44,-.3)])
test('남문 개방과 우회로 차량 제한',()=>{
  assert.ok(at(gate.at(0,0),'drive',-2.35))
  assert.equal(at(flight.at(26,0),'drive'),undefined)
  assert.equal(at([-701.5,827.5],'drive'),undefined)
})
test('가림막 각 변 접근 차단',()=>{
  for(const [i,a] of perimeter.entries()){
    const edge=segment(a,perimeter[(i+1)%perimeter.length])
    const start=edge.at(edge.length/2,1.5),target=edge.at(edge.length/2,-1)
    const pose=at(start)
    assert.ok(pose,'outside '+start)
    assert.equal(at(target),undefined,'inside '+target)
    const angle=Math.atan2(target[0]-start[0],target[1]-start[1])
    assert.ok(motion.move({...pose,angle},3,0,'walk').blocked)
  }
})

for(const [i,road] of data.roads.entries()){
  if(road[5]!=='애기능 산책로'&&![738,739,740,976,977,271,275,276,692,454,245].includes(i))continue
  const path=road[6]
  roundTrip('능선 지선 '+data.roadSources[i][0],Array.from({length:path.length/2},(_,j)=>path.slice(2*j,2*j+2)))
}

test('현관, 램프, 점포, 우회 계단의 발 높이와 메시 일치',async()=>{
  const {drawUnion}=await server.ssrLoadModule('/src/ku-sci-f-union.ts')
  const {drawWorksBoundary}=await server.ssrLoadModule('/src/ku-sci-f-perimeter.ts')
  const triangles=[]
  const batch={quad(a,b,c,d,_color,n){
    if(n[1]===1)triangles.push([a,b,c],[a,c,d])
  }}
  const ctx={geo,tile:()=>batch,pave:()=>{}}
  drawUnion(ctx)
  drawWorksBoundary(ctx)
  function check(point){
    const [x,z]=point,y=at(point)?.y
    assert.ok(Number.isFinite(y),'unavailable '+point)
    const hits=[]
    for(const [[a,b,c],[d,e,f],[g,h,k]] of triangles){
      const det=(d-a)*(k-c)-(g-a)*(f-c)
      if(Math.abs(det)<1e-7)continue
      const u=((x-a)*(k-c)-(z-c)*(g-a))/det
      const v=((d-a)*(z-c)-(f-c)*(x-a))/det
      if(u>=0&&v>=0&&u+v<=1)hits.push(b+u*(e-b)+v*(h-b))
    }
    const near=hits.filter(hit=>Math.abs(hit-y)<.14)
    assert.equal(near.length,1,JSON.stringify({point,y,hits}))
    assert.ok(Math.abs(y-near[0])<.04,JSON.stringify({point,y,hits}))
  }
  for(let i=0;i<14;i++)check(union.at(.22+.5*i,-2))
  for(let i=0;i<5;i++)check(union.at(9,-1.398-i*.296))
  for(let i=0;i<3;i++)check(union.at(44,-.82-i*.333))
  for(let i=0;i<6;i++)check(flight.at(27.81-i*.38,.12))
  for(let i=0;i<25;i++)check(flight.at(i+.35,.14))
})

test('건물 전환과 경계 일치',()=>{
  for(const name of ['자연계 생활관','송현스퀘어']){
    assert.ok(data.buildings.some(b=>b[4]===name))
    assert.ok(!geo.data.buildings.some(b=>b[4]===name))
  }
  for(const p of [[-717,586.9],union.at(14,5),gate.at(5.55,0),gate.at(-5.55,0),[-650.3,689.3]]){
    assert.equal(at(p),undefined,'solid '+p)
  }
})

roundTrip('D09·D10 대체 지점에서 동문까지',[[-661.4,609.2],[-652.6,628.7],[-640.29,652.06],[-636.1,672.3]])
roundTrip('동측 보도 674',Array.from({length:data.roads[674][6].length/2},(_,i)=>data.roads[674][6].slice(2*i,2*i+2)))
test('옛 이학관별관 부지 외부와 내부에서 출입 불가',async()=>{
  const {annexEdges}=await server.ssrLoadModule('/src/ku-sci-f-layout.ts')
  for(const side of annexEdges){
    for(const offset of [1,-1]){
      const p=side.at(side.length/2,offset),q=side.at(side.length/2,0)
      const pose=at(p)
      assert.ok(pose,'approach '+p)
      const angle=Math.atan2(q[0]-p[0],q[1]-p[1])
      const hit=motion.move({...pose,angle},2,0,'walk')
      assert.ok(hit.blocked&&side.local(hit.x,hit.z)[1]*offset>0,'crossed '+p)
    }
  }
})

roundTrip('남문 차량 진입과 진출',[gate.at(-1.1,-2),gate.at(-1.1,15)],'drive')
test('우회로에 접근하는 차량이 계단으로 진행할 수 없다',()=>{
  const edge=segment(rear[2],rear[3])
  const angle=Math.atan2(rear[3][0]-rear[2][0],rear[3][1]-rear[2][1])
  const pose=at(edge.at(3,0),'drive',angle)
  assert.ok(pose)
  const stop=motion.move({...pose,angle},edge.length,0,'drive')
  assert.ok(stop.blocked&&stop.travelled>1&&stop.z<790,JSON.stringify(stop))
})

roundTrip('남문 앞길 직진', [[-645.2,802.2],[-638.3,809.9],[-630,819.1]])
roundTrip('남문 앞길 북측', [[-645.2,802.2],[-643.6,798.2],[-637,782.1]])
roundTrip('남문 앞길 남측', [[-645.2,802.2],[-647.7,804.6],[-663,819.9]])
roundTrip('남문 건너편 골목', [[-638.3,809.9],[-619.1,794.3]])

test('공사 3문 앞 초소와 남문 우측 석주 차단',()=>{
  assert.equal(at(gateFront.at(boothStart+1,-.9)),undefined)
  assert.equal(at(gate.at(5.58,0)),undefined)
  assert.ok(at(gateFront.at(boothStart+1,-2.5)))
})

test('308 upper gallery stays on its own floor and stops at the glazing',()=>{
  for(const d of [-.88,0,.88]){
    let p=motion.place(...link.at(.65,d),linkFloor,0,'walk')
    assert.ok(p)
    for(const u of [linkEnd-.65,.65]){
      const [x,z]=link.at(u,d)
      const angle=Math.atan2(x-p.x,z-p.z)
      for(let i=0;i<40;i++){
        p=motion.move({...p,angle},(linkEnd-1.3)/40,0,'walk')
        assert.ok(!p.blocked&&Math.abs(p.y-linkFloor)<.001,JSON.stringify(p))
      }
      assert.ok(Math.hypot(x-p.x,z-p.z)<.001)
      assert.ok(motion.move({...p,angle},1,0,'walk').blocked)
    }
  }
  for(const d of [-1.26,1.26])assert.equal(motion.place(...link.at(3,d),linkFloor,0,'walk'),undefined)
  const low=at(link.at(3.6,0))
  assert.ok(low&&low.y<linkFloor-3)
})
roundTrip('308 lower brick path remains open beneath the gallery',[spanLane.at(15,0),spanLane.at(42,0)])

roundTrip('송현스퀘어 저층 화단 앞 왕복',[union.at(13.9,-1.25),union.at(18,-1.25),union.at(39,-1.25)])
test('송현스퀘어 계단 옆 화단 경계',()=>{
  const [x,z]=union.at(15,-.32)
  assert.ok(geo.hitsBuilding(x,z,geo.rawHeight(x,z),.2,1.8))
})

const fork03=[-623.6,749.2],south03=[-645.2,802.2],east03=[-582.1,765.7]
roundTrip('03 삼거리 본선 양방향',[[-593.3,700.9],fork03,[-643.6,798.2],south03])
roundTrip('03 동쪽 지선과 뒷길 양방향',[fork03,east03,[-619.1,794.3],[-638.3,809.9],south03])
roundTrip('03 안암로 양방향',[[-607.4,844.2],[-638.3,809.9],south03])
roundTrip('03 삼거리 차량',[fork03,[-643.6,798.2],south03],'drive')
roundTrip('03 서측 서비스 진입로',[[-647.9,739.2],fork03])
const {scienceRoad}=await server.ssrLoadModule('/src/ku-sci-f-access.ts')
const branch03=scienceRoad(data.roads[41])[6]
assert.deepEqual(branch03.slice(0,2),fork03)
assert.deepEqual(branch03.slice(-2),east03)
roundTrip('03 주차장 앞 차량',Array.from({length:branch03.length/2},(_,i)=>branch03.slice(i*2,i*2+2)),'drive')
test('03 건물과 전주는 막고 주차면은 개방',()=>{
  const street=segment(fork03,[-643.6,798.2])
  for(const [t,q] of [[-6,-6],[-10,9],[9,-6],[7,13],[18,12],[-1.83,3.35],[40,5],[-3.38,7.27],[4.34,5.93]]){
    assert.equal(at(street.at(t,q)),undefined,'solid '+[t,q])
  }
  for(const [t,q] of [[-3,10],[9,5.2],[21,5.3],[30,4.5]]){
    assert.ok(at(street.at(t,q)),'clear '+[t,q])
  }
})

test('애기능 목계단 디딤판 높이와 난간 사이 분기점',async()=>{
  const {climbs,treadWidth,hillRails,surface,blocks}=await server.ssrLoadModule('/src/ku-sci-f-layout.ts')
  const terrain=(x,z)=>geo.meshHeight(x,z)
  for(const edge of climbs){
    const w=treadWidth(edge)
    for(let i=0;i<Math.round(edge.length/w);i++){
      const y=terrain(...edge.at((i+.5)*w,0))+.18
      for(const t of [.1,.9]){
        const p=edge.at((i+t)*w,0)
        assert.ok(Math.abs(surface(...p,y,'walk',terrain)-y)<.001,'tread '+p)
      }
    }
    for(const d of [-1,1])assert.ok(at(edge.at(0,d)),'branch '+edge.at(0,d))
  }
  for(const edge of hillRails){
    const p=edge.at(edge.length/2,0)
    assert.ok(blocks(...p,terrain(...p),.25,1.7))
  }
})

test('생활관 아래 275 보행로에 종방향 고가 상판을 생성하지 않는다',()=>{
  assert.ok(!geo.segments.some(s=>s.road[6]===data.roads[308][6]))
  const r=data.roads[275]
  const segments=geo.segments.filter(s=>s.road[6]===r[6])
  assert.equal(r[3],1)
  const expected=Math.hypot(17.4,10.8)+Math.hypot(28.3,18.7)
  assert.ok(Math.abs(segments.reduce((sum,s)=>sum+s.length,0)-expected)<.001)
  assert.ok(segments.every(s=>s.road[3]===0))
})

test('연결교 아래 수목은 난간 밖에 있고 양방향 보행 폭을 남긴다',async()=>{
  const {laneTrees,blocks}=await server.ssrLoadModule('/src/ku-sci-f-layout.ts')
  for(const [u,d] of laneTrees){
    assert.ok(Math.abs(d)>2.22+.16)
    const p=spanLane.at(u,d)
    assert.ok(blocks(...p,geo.meshHeight(...p),.22,1.7))
    for(const offset of [-1.55,0,1.55])assert.ok(at(spanLane.at(u,offset)))
  }
})

roundTrip('272 생활관 야외 보행교 하부 양방향',[[-753.8,583.2],[-760.6,571.7]])
test('275 상부에서 308 옥외 지선으로 왕복',async()=>{
  const {outdoorFloor,outdoorSpur}=await server.ssrLoadModule('/src/ku-sci-f-layout.ts')
  let pose=motion.place(...outdoorSpur.at(0,0),outdoorFloor,0,'walk')
  assert.ok(pose)
  for(const direction of [1,-1]){
    const angle=Math.atan2(8.7*direction,3.2*direction)
    for(let i=0;i<40;i++){
      pose=motion.move({...pose,angle},(outdoorSpur.length-.85)/40,0,'walk')
      assert.ok(!pose.blocked&&Math.abs(pose.y-outdoorFloor)<.01,JSON.stringify(pose))
    }
  }
})

test('야외 보행교의 상하 분리와 지지대 및 자전거 거치대 충돌',async()=>{
  const {underpass,outdoorFloor,blocks,laneFlights,laneLevel}=await server.ssrLoadModule('/src/ku-sci-f-layout.ts')
  const p=spanLane.at(43.43,0)
  assert.ok(at(p).y<outdoorFloor-2.5)
  assert.equal(motion.place(...p,outdoorFloor,0,'walk').y,outdoorFloor)
  assert.ok(blocks(...underpass.at(1.5,2.4),30,.2,1.8))
  assert.ok(blocks(...spanLane.at(40.3,1.94),30,.2,1.8))
  for(const [a,b,n] of laneFlights)for(let i=0;i<n;i++){
    const u=a+(b-a)*(i+.5)/n
    const y=laneLevel(u,(x,z)=>geo.meshHeight(x,z))
    assert.equal(motion.place(...spanLane.at(u,0),y,0,'walk').y,y)
  }
})

const {avenue}=await server.ssrLoadModule('/src/ku-sci-d-verge.ts')
for(const offset of [-1.26,0,1.26]){
  const line=avenue.slice(6,12).map(([x,z,n,m])=>[x+offset*n,z+offset*m])
  roundTrip('생활관 앞 굽이 차량 양방향 '+offset,line,'drive')
}
