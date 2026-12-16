import {after,test} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {createServer} from 'vite'
import {neighbours} from './verify-ku-sci-a-neighbours.mjs'

const plugins=process.env.KU_SCI_NEIGHBOURS==='1'?[neighbours()]:[]
const server=await createServer({plugins,configFile:false,optimizeDeps:{noDiscovery:true},
  server:{middlewareMode:true,ws:false,watch:null},appType:'custom'})
after(()=>server.close())
const {Geography}=await server.ssrLoadModule('/src/geo.ts')
const {StreetMotion}=await server.ssrLoadModule('/src/street-motion.ts')
const {streetLamps}=await server.ssrLoadModule('/src/street-lamps.ts')
const layout=await server.ssrLoadModule('/src/ku-sci-a-layout.ts')
const adjoining=plugins.length?await server.ssrLoadModule('/src/ku-sci-c-layout.ts'):null
const read=file=>JSON.parse(readFileSync(new URL('../'+file,import.meta.url),'utf8'))
const data=read('public/world/korea-university.json')
const geo=new Geography(data),motion=new StreetMotion(geo,streetLamps(geo))

function traverse(points){
  const [x,z]=points[0]
  let pose=motion.place(x,z,geo.meshHeight(x,z),0,'walk')
  assert.ok(pose,'start '+[x,z])
  let peak=0
  for(const [toX,toZ] of points.slice(1)){
    const dx=toX-pose.x,dz=toZ-pose.z,length=Math.hypot(dx,dz)
    const angle=Math.atan2(dx,dz),steps=Math.ceil(length/.16)
    for(let i=0;i<steps;i++){
      const next=motion.move({...pose,angle},length/steps,0,'walk')
      const at=[next.x,next.y,next.z]
      assert.ok(!next.blocked,'blocked '+at)
      peak=Math.max(peak,Math.abs(next.y-pose.y))
      assert.ok(peak<.26,'step '+peak+' at '+at)
      pose=next
    }
    assert.ok(Math.hypot(pose.x-toX,pose.z-toZ)<.001,'drift '+[pose.x,pose.z])
  }
  return peak
}
// Stay east of the median beds on B's axis from AB to the square.
const slopeLength=Math.hypot(38.3,61.9)
const sidewalk=u=>[-871.9+(38.3*u+61.9*2.35)/slopeLength,429.6+(61.9*u-38.3*2.35)/slopeLength]
const routes={
south:[[-614,394.7],[-621,395],[-636,394.3],[-660,394.6],[-696,399],[-710,400],[-710.5,417],[-708.1,441],[-705.9,463],[-705.35,468],[-704.6,475],[-704.4,477],[-709.6,480.7],[-715.8,483.7]],
drive:[[-719.9,374],[-719,398.8],[-717,428.5],[-715,443],[-712.3,466],[-711.1,478],[-710,481],[-715.8,483.7]],
west:[[-715.8,483.7],[-737.9,496.2],[-742.5,496.5],[-746.6,494.1],[-765.2,462.6],[-769.4,460.5],[-785.81,469.33],[-828.75,493.61],sidewalk(62),sidewalk(38),sidewalk(16),[-869,431],[-871.9,429.6]],
rear:[sidewalk(38),sidewalk(16),[-858,427.9],[-859,417],[-842.1,410.2],[-826.7,408.3],[-807.8,442.3],[-749.9,413],[-727.6,413.9]],
east:[[-705.9,463],[-704.1,449.4],[-656.9,429.1]]
}
for(const [name,points] of Object.entries(routes))test(name+' round trip',()=>{
  traverse([...points,...points.slice(0,-1).reverse()])
})
test('observations remain accessible',()=>{
  for(const {key,camera:[x,z,yaw]} of read('docs/ku-science/views.json').filter(v=>v.zone==='A')){
    const pose=motion.place(x,z,geo.rawHeight(x,z),yaw,'walk')
    assert.ok(pose&&Math.hypot(x-pose.x,z-pose.z)<.01,key)
  }
})
const {bridgePoint,deck,halls,replaces}=layout
test('upper walk and independent lane',()=>{
  for(const v of [-3,0,3]){
    const p=[-25,-24,-7,0,7,25,26].map(u=>bridgePoint(u,v))
    traverse([...p,...p.slice(0,-1).reverse()])
  }
  const center=bridgePoint(0,0)
  assert.equal(geo.surfaceHeight(...center,deck),deck)
  assert.ok(geo.surfaceHeight(...center,34)<deck-4)
  traverse([-16,16,-16].map(v=>bridgePoint(0,v)))
})
test('single shell per campus building and station',()=>{
  assert.equal(data.buildings.filter(replaces).length,halls.length)
  assert.equal(geo.data.buildings.filter(replaces).length,0)
  assert.equal(geo.data.points.filter(p=>p[3]==='안암|4').length,1)
})
const {blocks,entrances,gate,boothX,boothZ}=layout
test('A09 north junction follows the open ground even when approaching from above',()=>{
  const points=[[-871.9,429.6],[-862,424],[-858,422],[-850,417],[-842.1,410.2]]
  traverse([...points,...points.slice(0,-1).reverse()])
  for(const [x,z] of points)assert.ok(Math.abs(geo.surfaceHeight(x,z,41.343)-geo.meshHeight(x,z))<.22)
})
test('east courtyard and west entries return to grade',()=>{
  for(const entry of entrances){
    const points=[6,4.68,3.33,1,.49,1,3.33,4.68,6].map(v=>entry.point(0,v))
    traverse(points)
    for(const side of [-1,1])assert.ok(blocks(...entry.point((entry.half-.55)*side,2.95),entry.height(2.95),.22,1.8))
    for(const v of entry===layout.eastDoor?[0,.52,.9,1.28]:[1,3.5,3.84,4.18,4.52]){
      const point=entry.point(0,v)
      assert.equal(geo.surfaceHeight(...point,entry.height(v)),Math.max(entry.height(v),geo.meshHeight(...point)))
    }
  }
})
test('gate, booth, bridge rails, abutments and stair cheek walls are solid',()=>{
  for(const [p,y] of [[gate,41],[[boothX,boothZ],39],[bridgePoint(2,5.9),deck],
    [bridgePoint(6.3,0),34],[[-610,393.3],34.8]]){
    assert.ok(blocks(...p,y,.22,1.8),p.join(','))
  }
})

test('station mouth to gate, plaza turn, lower lane and north seam without resetting pose',()=>{
  const route=[[-611.7,394.49],...routes.south,...routes.west.slice(1)]
  assert.ok(traverse([...route,...route.slice(0,-1).reverse()])<.12)
})

test('approaches do not enter the abutments or fall from the deck edge',()=>{
  for(const [u,v,angle] of [[0,0,-1.037],[0,0,2.104]]){
    const [x,z]=bridgePoint(u,v)
    const p=motion.place(x,z,geo.meshHeight(x,z),angle,'walk')
    const hit=motion.move({...p,angle},8,0,'walk')
    assert.ok(hit.blocked&&Math.hypot(hit.x-x,hit.z-z)<6)
  }
  for(const sign of [-1,1]){
    const [x,z]=bridgePoint(0,0),angle=.534+(sign===1?0:Math.PI)
    const p=motion.place(x,z,deck,angle,'walk')
    assert.equal(p.y,deck)
    const hit=motion.move({...p,angle},8,0,'walk')
    assert.ok(hit.blocked&&hit.y===deck)
  }
})

test('the visible shopfront and trimmed masonry occupy their surveyed side of the lane',()=>{
  for(const x of [-601,-605,-610,-615,-617]){
    assert.ok(blocks(x,400,35,.22,1.8))
    assert.equal(blocks(x,398,35,.22,1.8),false)
  }
  for(const [x,z] of [[-790,448],[-686,463],[-800,406],[-696,413]]){
    assert.ok(blocks(x,z,geo.meshHeight(x,z),.22,1.8),[x,z].join(','))
  }
})

test('approach cut keeps the existing zebra and stops before the first junction',async()=>{
  const {pavingCuts,center}=layout
  const cut=(x,z)=>pavingCuts.some(({planes})=>planes.every(([a,b,c])=>a*x+b*z>=c))
  for(const z of [408,420,455,479]){
    assert.ok(cut(center(z)-7,z)&&cut(center(z)+7,z))
    assert.equal(cut(center(z)+8,z),false)
  }
  assert.ok(!cut(center(404),404)&&!cut(-709.6,480.7))
})

test('CJ fence has a clear entrance and the west hedge leaves a path to the door',async()=>{
  const {westHedge}=layout
  for(const [x,z] of westHedge)assert.ok(blocks(x,z,34,.22,1.8))
  for(const x of [-810,-790,-765])assert.ok(blocks(x,398.68-(x+812)*.017,41,.22,1.8))
  assert.ok(blocks(-801.85,398.51,42,.22,1.8))
  // The mapped ginkgo at (-772.7,394.1) stands on the kerb side of
  // the walk. Approach all three door lanes from the clear pavement.
  assert.ok(data.points.some(([kind,x,z])=>kind===4&&x===-772.7&&z===394.1))
  for(const x of [-774.4,-773.6,-772.8]){
    traverse([[-773.6,394],[-773.6,395],[x,395],[x,398.72],[x,395],[-773.6,395],[-773.6,394]])
    assert.ok(blocks(x,399.4,42,.22,1.8))
  }
})

test('both lower walks pass beneath the deck without snapping to a ramp',()=>{
  for(const u of [-4.9,4.9]){
    const path=[-13,-6.3,-3,0,3,6.3,13].map(v=>bridgePoint(u,v))
    traverse([...path,...path.slice(0,-1).reverse()])
  }
})
test('approach ramps stop lateral movement at the handrails',()=>{
  for(const u of [-20,-10,10,20])for(const sign of [-1,1]){
    const [x,z]=bridgePoint(u,0)
    const angle=.534+(sign===1?0:Math.PI)
    const y=geo.surfaceHeight(x,z,deck)
    const p=motion.place(x,z,y,angle,'walk')
    assert.ok(p&&Math.abs(p.y-y)<.01)
    const hit=motion.move({...p,angle},7,0,'walk')
    assert.ok(hit.blocked&&Math.hypot(hit.x-x,hit.z-z)<6)
  }
})

test('new centre stripe begins where the measured gate stripe ends',async()=>{
  const {stripeStart}=layout
  const line=data.markings.lines.find(([ink,pattern,[x,z]])=>ink===1&&pattern===0&&x===-716.28&&z===404.6)
  assert.deepEqual(line[2].slice(-2),stripeStart)
})

test('A07 zebra crosses all three rails through a gap and the red lane is divided',()=>{
  const {center}=layout
  const x=center(465)
  traverse([[x-5.2,465.52],[x,465],[x+5.2,464.48],[x,465],[x-5.2,465.52]])
  for(const side of [-1,1]){
    const p=motion.place(center(471)+side*2,471,geo.meshHeight(center(471)+side*2,471),0,'walk')
    for(const direction of [-1,1]){
      const hit=motion.move({...p,angle:direction*Math.PI/2},3,0,'walk')
      assert.ok(hit.blocked&&Math.abs(hit.x-p.x)<2.5)
    }
  }
})

test('A10 turn joins C01 without closing the pedestrian bypass',()=>{
  const {divider}=layout
  for(const [u,v] of divider)assert.ok(blocks(...bridgePoint(u,v),34,.22,1.8))
  for(const u of [-27,6.4]){
    const v=u<0?21.15:13.5
    const path=[-1.4,0,1.4,0,-1.4].map(d=>bridgePoint(u,v+d))
    traverse(path)
  }
  for(const side of [-1,1]){
    const [x,z]=bridgePoint(-4.42,21.25+side*1.5)
    const p=motion.place(x,z,geo.meshHeight(x,z),0,'walk')
    const hit=motion.move({...p,angle:.534+(side===1?Math.PI:0)},3,0,'walk')
    // Contact may slide along a curved rail. Check which side of the
    // actual segment the walker ends on, rather than displacement alone.
    const [u,v]=layout.bridgeLocal(hit.x,hit.z)
    const i=divider.findIndex(([a])=>a>=u)
    assert.ok(hit.blocked&&i>0,JSON.stringify(hit))
    const [a,b]=divider[i-1],[A,B]=divider[i]
    assert.ok(side*(v-b-(B-b)*(u-a)/(A-a))>.08,JSON.stringify([u,v,side]))
  }
  const middle=bridgePoint(-12,21.27)
  assert.equal(blocks(...middle,35,.22,1.8),false)
  if(plugins.length){
    const c=adjoining
    const start=bridgePoint(...divider[0])
    const [x,z]=c.point(91,-5.9)
    assert.ok(Math.hypot(start[0]-x,start[1]-z)<.001)
    assert.ok(c.layout.blocks(...middle,35,.22,1.8))
  }
})

// Check the three advertised lines with neighbour collision enabled too.
// The plaza and Ujeong approach run past the ends of the A07 and A10 rails.
for(const {id,x,z,width,yaw} of read('docs/ku-science/seams.json').filter(s=>['AB','AC','AD'].includes(s.id))){
  test(id+' all shared walking lines stay clear in both directions',()=>{
    const dx=Math.sin(yaw),dz=Math.cos(yaw)
    for(const d of [0,width/2-.25,.25-width/2]){
      traverse([-3,0,3,0,-3].map(t=>[x+t*dx+d*dz,z+t*dz-d*dx]))
    }
  })
}

if(adjoining){
  const {point}=adjoining
  const both=(name,path)=>test(name,()=>traverse([...path,...path.slice(0,-1).reverse()]))
  both('A01 past the first junction to D via AD',[
    [-611.7,394.49],...routes.south.slice(0,-1),[-706,490],[-704,528],
  ])
  both('A10 lower lane into the parking ramp at C02',[
    ...routes.west.slice(0,5),point(81,-49),point(79,-49),point(47,-49),
  ])
  both('A01 to the square through C01',[
    [-611.7,394.49],...routes.south,point(115,-9),point(91,-9),point(77,-1),point(9,0),
  ])
  both('A08 to northern B approach',[
    ...routes.west.slice(6),[-872,425],[-877.65,411.78],[-879,405],
  ])
}

test('the curved bed stops at the A10 walk and leaves both approaches clear',()=>{
  for(const [u,v] of [[-7,8],[-9,11.5],[-6.48,10]])assert.ok(blocks(...bridgePoint(u,v),34,.22,1.8))
  const path=[[-5.1,4],[-5.1,11],[-6,13.4],[-9,13.5]].map(([u,v])=>bridgePoint(u,v))
  traverse([...path,...path.slice(0,-1).reverse()])
})

test('A06 has an east opening before the lowered barrier and a continuous path to the rear',()=>{
  const path=[[-715.26,443.25],[-707.2,443.25],[-705,444.1],[-704,448.97],[-656.9,429.1]]
  traverse([...path,...path.slice(0,-1).reverse()])
  for(const side of [-1,1]){
    const z=443.25,x=layout.center(z)+side*4.45
    assert.equal(blocks(x,z,geo.meshHeight(x,z),.2,1.72),side===-1)
  }
})

test('A06 barrier stops the east lane while both adjacent walks stay passable',()=>{
  for(const offset of [2.2,3.6]){
    const z=444,x=layout.center(z)+offset
    const pose=motion.place(x,z,geo.meshHeight(x,z),.10066,'walk')
    const hit=motion.move({...pose,angle:.10066},5,0,'walk')
    assert.ok(hit.blocked&&hit.z>445&&hit.z<448)
  }
  for(const offset of [-6.6,5.17]){
    const path=[442,446,450,454,458].map(z=>[layout.center(z)+offset,z])
    traverse([...path,...path.slice(0,-1).reverse()])
  }
})

test('the west brick walk runs clear of trees and reaches the entrance from either end',()=>{
  const west=entrances[0]
  const path=[[-827.99,488.27],west.point(0,8.5),west.point(0,3.12),
    west.point(0,8.5),[-774,456.67]]
  traverse([...path,...path.slice(0,-1).reverse()])
})

test('east beds leave the shaded walk open and the uphill side of the island clear',()=>{
  for(const [x,z] of [[-703,439],[-693,443.1],[-685,435]])assert.ok(blocks(x,z,geo.meshHeight(x,z),.22,1.72))
  const branch=[[-715.26,443.25],[-707.2,443.25],[-705,443.51],[-700,442.02],[-693,440.82],[-689,439.7]]
  traverse([...branch,...branch.slice(0,-1).reverse()])
  traverse([[-717,428],[-708.5,472],[-717,428]])
})

test('A07 uphill divider is solid, with both approaches clear up to the zebra',()=>{
  for(const d of [-1,1]){
    const x=layout.center(458)+layout.islandOffset+d
    const angle=-d*Math.PI/2
    const p=motion.place(x,458,geo.meshHeight(x,458),angle,'walk')
    assert.ok(p)
    const hit=motion.move({...p,angle},2,0,'walk')
    assert.ok(hit.blocked&&Math.abs(hit.x-x)<1)
  }
  const path=[[-712.6,455],[-711.9,462],[-711,465],[-708,465],[-708.4,461],[-709,455]]
  traverse([...path,...path.slice(0,-1).reverse()])
})

// Opt in after integrating the shared station and road filters. The test uses
// the live Geography and never installs or emulates either change itself.
if(process.env.KU_SCI_A_COMMON==='1'){
  test('Anam 4 has a walkable stair opening below pavement with solid cheeks',async()=>{
    const {entranceStairs}=await server.ssrLoadModule('/src/stations.ts')
    const entrance=data.points.find(point=>point[0]===1&&point[3]==='안암|4')
    const stairs=entranceStairs(geo).get(entrance)
    assert.ok(stairs,'missing shared opening for 안암|4')
    const {x,z,fx,fz}=stairs
    const axis=t=>[x+t*fx,z+t*fz]
    const route=[1.7,.4,0,-1,-3,-6,-3,-1,0,.4,1.7].map(axis)
    assert.ok(traverse(route)<.18)
    // Keep the same pose from the bottom of the stairs through both
    // gate and plaza, all the way to the north seam and down again.
    const full=[...[-6,-3,-1,0,.4,1.7].map(axis),...routes.south,...routes.west.slice(1)]
    assert.ok(traverse([...full,...full.slice(0,-1).reverse()])<.18)
    const [a,b]=axis(-3)
    const start=motion.place(a,b,geo.meshHeight(a,b),0,'walk')
    assert.ok(start&&start.y<geo.meshHeight(a,b)-.8,'stair opening covered by pavement')
    for(const direction of [-1,1]){
      const angle=Math.atan2(fz*direction,-fx*direction)
      const hit=motion.move({...start,angle},2,0,'walk')
      assert.ok(hit.blocked&&Math.hypot(hit.x-a,hit.z-b)<1.2,'open stair cheek')
    }
  })
  test('both mapped A10 deck lines remain in the source but produce no automatic spans',()=>{
    for(const ring of [[-739.7,483,-752.3,490.4],[-743.6,472.2,-758.1,480.7]]){
      const source=data.roads.find(road=>road[0]===6&&road[6].join(',')===ring.join(','))
      assert.ok(source,'missing original deck line '+ring)
      assert.equal(geo.segments.filter(segment=>segment.road===source).length,0,'duplicate bridge '+ring)
    }
  })
}

test('A09 red walk passes the sign and turns around the end of the hedge',()=>{
  const {northWalk:p,priorityPost,blocks}=layout
  for(const [x,z] of [priorityPost,p(-5,-8),p(2,-8),p(7,-8)])
    assert.ok(blocks(x,z,geo.meshHeight(x,z),.22,1.8))
  const path=[p(-4,-5.5),p(2,-5.42),p(7,-5.74),p(10,-6.29),p(12,-7.1),[-858,427.9]]
  traverse([...path,...path.slice(0,-1).reverse()])
})

test('A09 lower roof meets the five-storey west hall without doubling its footprint',async()=>{
  const {drawHalls}=await server.ssrLoadModule('/src/ku-sci-a-halls.ts')
  const {ring,levels}=layout.halls[1]
  const roofs=new Map()
  const batch={quad(){},tri(a,b,c){
    if([a,b,c].every(([x,,z])=>ring.some((v,i)=>i%2===0&&x===v&&z===ring[i+1]))){
      const area=Math.abs((b[0]-a[0])*(c[2]-a[2])-(b[2]-a[2])*(c[0]-a[0]))/2
      roofs.set(a[1],(roofs.get(a[1])??0)+area)
    }
  }}
  drawHalls({tile:()=>batch})
  let twiceArea=0
  for(let i=0;i<ring.length;i+=2){
    const j=(i+2)%ring.length
    twiceArea+=ring[i]*ring[j+1]-ring[i+1]*ring[j]
  }
  const [low,high]=[...roofs.keys()].sort((a,b)=>a-b)
  assert.equal(levels,5)
  assert.equal(roofs.size,2)
  assert.ok(low>47.5&&low<49&&high>52&&high<53)
  assert.ok(Math.abs(roofs.get(low)+roofs.get(high)-Math.abs(twiceArea)/2)<1e-6)
})

test('A09 camera can walk to B and return past the post without crossing the hedge',()=>{
  const {northWalk:p}=layout
  const {camera}=read('docs/ku-science/views.json').find(v=>v.key==='A09')
  const path=[camera.slice(0,2),p(-1.6,-5),p(2,-4.95),p(8,-4.68),sidewalk(16),sidewalk(38)]
  traverse([...path,...path.slice(0,-1).reverse()])
})

test('both gate grilles face the lane and the two footways remain open',()=>{
  const {gatePiers,busPost}=layout
  assert.equal(gatePiers.length,2)
  for(const {at:[x,z],sign} of gatePiers){
    assert.ok((layout.center(z)-x)*sign>0)
    for(const direction of [-1,1]){
      const a=x+.995*direction*2.2,b=z-.1*direction*2.2
      const angle=Math.atan2(-direction*.995,direction*.1)
      const start=motion.place(a,b,geo.meshHeight(a,b),angle,'walk')
      assert.ok(start)
      const stop=motion.move({...start,angle},3,0,'walk')
      assert.ok(stop.blocked&&Math.abs(stop.x-x)>.9,'passed through pier '+[x,z,direction])
    }
  }
  assert.ok(blocks(...busPost,geo.meshHeight(...busPost),.22,1.8))
  for(const path of [
    [[-724.5,403.5],[-722.19,409.18],[-721.94,409.59],[-721.69,410.13],[-721.56,411.94],[-722.01,414.6],[-721.13,428.5]],
    [[-710.7,402.1],[-710.73,406.9],[-709.2,409.3],[-709.1,413.1],[-708.03,427.5]],
    [[-704.86,404.6],[-704.75,409.2],[-705.8,411.9],[-709.1,413.1]]
  ])traverse([...path,...path.slice(0,-1).reverse()])
})

test('A03 to the three close gate observations and back uses the road surface',()=>{
  const route=[[-719.11,398.83],[-719.07,403.87],[-718.9,408.9],[-718.57,413.8],[-718.1,418.6],[-717.6,423.6],[-717.04,428.47]]
  traverse([...route,...route.slice(0,-1).reverse()])
})

test('walk behind the west gate pier to the CJ path and back',()=>{
  const road=data.roads[644][6]
  const waypoints=Array.from({length:3},(_,j)=>road.slice(j*2,j*2+2))
  assert.deepEqual(waypoints,[[-727.2,403.7],[-727.6,413.9],[-728.5,433.8]])
  const path=[[-724.5,403.5],...waypoints]
  const turn=data.roads[478][6].slice(-4)
  assert.deepEqual(turn.slice(2),waypoints[1])
  traverse([waypoints[0],waypoints[1],turn.slice(0,2),waypoints[1],waypoints[0]])
  traverse([...path,...path.slice(0,-1).reverse()])
})

test('gate bank blocks the planting but leaves the lower and upper walks separate',()=>{
  const {center,gateBank,gateLights,gatePiers}=layout
  for(const z of gateBank.slice(1,-1)){
    const x=center(z)-8.38
    assert.ok(blocks(x,z,geo.meshHeight(x,z),.22,1.8))
    const start=motion.place(x+1.42,z,geo.meshHeight(x+1.42,z),-Math.PI/2,'walk')
    assert.ok(start)
    const hit=motion.move({...start,angle:-Math.PI/2},2,0,'walk')
    assert.ok(hit.blocked&&hit.x>x+.6,'crossed bank '+z)
  }
  for(const [x,z] of gateLights)assert.ok(blocks(x,z,geo.meshHeight(x,z),.22,1.8))
  for(const {at:[x,z],depthScale} of gatePiers){
    const y=geo.meshHeight(x,z)
    for(const side of [-1,1]){
      const at=d=>blocks(x+.1*d*side,z+.995*d*side,y,.22,1.8)
      assert.equal(at(1.14*depthScale+.18),true)
      assert.equal(at(1.14*depthScale+.29),false)
    }
  }
})

test('trunk segments close around one shared ring at the taper',async()=>{
  const {garden}=await server.ssrLoadModule('/src/ku-sci-a-garden.ts')
  const joints=new Map()
  garden({geo,pave(){},tile(x,z){
    return {tri(){},quad(a,b,c,d,color,normals,kind){
      // Only the cylindrical bark has per-vertex normals on a solid panel.
      if(kind!==6||normals.length!==4)return
      const key=[x,z].join(',')
      const edges=joints.get(key)??{top:[],bottom:[]}
      const edge=(p,q,u,v)=>JSON.stringify([p,q,u,v])
      edges.bottom.push(edge(a,d,normals[0],normals[3]))
      edges.top.push(edge(b,c,normals[1],normals[2]))
      joints.set(key,edges)
    }}
  }})
  for(const tree of layout.trees){
    const key=tree.join(','),ring=joints.get(key)
    assert.ok(ring,key)
    const shared=ring.bottom.filter(e=>ring.top.includes(e))
    assert.ok(shared.length>=3,key)
    assert.equal(shared.length*2,ring.bottom.length,key)
    assert.equal(new Set(shared).size,shared.length,key)
  }
})

test('walk the A09 camera track across both sides of the north junction',()=>{
  const path=[[-875.7,416.1],[-873.77,420.48],[-871.92,424.98],[-872.4,429.51],[-875.9,432.38]]
  traverse([...path,...path.slice(0,-1).reverse()])
})

test('the square end of the west hall stays accessible from the A08 frontage',()=>{
  const path=[[-785.81,469.33],[-828.75,493.61],[-832.99,496.15],[-841.48,501.19]]
  traverse([...path,...path.slice(0,-1).reverse()])
})

test('west hall returns meet the shifted walls without moving the A08 threshold',()=>{
  const [cx,cz]=entrances[0].point(0,0)
  assert.ok(Math.hypot(cx-(-834.03+68.1*7.5/18),cz-(481.88-40*7.5/18))<.01)
  assert.equal(blocks(-843.2,466.3,40,.18,1.8),false)
  const {ring}=halls[1]
  for(const i of [0,2,4,18]){
    assert.ok(blocks(ring[i],ring[i+1],40,.18,1.8))
  }
})

// Survey path 478 starts inside B's middle planter. Join it on the
// parallel east footway. Route 499 is followed only to the square turn.
for(const [id,count] of [[478,13],[706,5],[499,9]]){
  test('surveyed west path '+id+' in both directions',()=>{
    const coords=data.roads[id][6]
    const path=Array.from({length:count},(_,i)=>coords.slice(2*i,2*i+2))
    if(id===478){
      assert.deepEqual(path[0],[-848,467.2])
      if(adjoining){
        const [x,z]=path[0]
        assert.equal(motion.place(x,z,geo.meshHeight(x,z),0,'walk')==null,true)
      }
      path[0]=sidewalk(44.5)
    }
    traverse([...path,...path.slice(0,-1).reverse()])
  })
}

test('the planted edge of the west return leaves both sides passable',()=>{
  const {northWalk:p,westBank,endTrees,trees}=layout
  const run=westBank.flatMap((u,i)=>i===0?[u]:[(westBank[i-1]+u)/2,u])
  for(const u of run){
    const [x,z]=p(u,-6.38)
    const y=geo.meshHeight(x,z)
    assert.ok(blocks(x,z,y,.22,1.8),'inside hedge '+u)
    const [a,b]=p(u,-4.15)
    const angle=Math.atan2(x-a,z-b)
    const pose=motion.place(a,b,geo.meshHeight(a,b),angle,'walk')
    assert.ok(pose)
    const hit=motion.move({...pose,angle},2.23,0,'walk')
    // Walking can slide past either end. At intermediate stations it
    // must stay on the approach side of the long face.
    assert.ok(hit.blocked&&!blocks(hit.x,hit.z,hit.y,0,1.8),'crossing hedge '+u)
    if(u>run[0]&&u<run.at(-1))assert.ok(Math.hypot(hit.x-x,hit.z-z)>.91)
  }
  for(const v of [-4.15,-11.3]){
    const path=run.map(u=>p(u,v))
    traverse([...path,...path.slice(0,-1).reverse()])
  }
  for(const [x,z] of trees.slice(endTrees))assert.ok(blocks(x,z,geo.meshHeight(x,z),.22,1.8))
})

test('the west gate lawn stops walkers before the curb and leaves the rear landing open',()=>{
  const point=(u,v)=>[gate[0]+.995*u+.1*v,gate[1]-.1*u+.995*v]
  for(const [u,v] of [[-2.28,-3.46],[-1.63,-2.28],[-1.1,-1.43],[-2.43,-.61]]){
    const [x,z]=point(u,v)
    assert.ok(blocks(x,z,geo.meshHeight(x,z),0,1.8))
  }
  for(const v of [-3.3,-2.1,-.71]){
    const [x,z]=point(-3.64,v)
    const angle=Math.atan2(.995,-.1)
    const start=motion.place(x,z,geo.meshHeight(x,z),angle,'walk')
    assert.ok(start)
    const hit=motion.move({...start,angle},1.45,0,'walk')
    assert.ok(hit.blocked&&Math.hypot(hit.x-x,hit.z-z)<.98,'crossed lawn at '+v)
  }
  const path=[point(-3.64,-4.1),point(-3.64,.1),point(-1.45,.1),point(-1.45,1.52)]
  traverse([...path,...path.slice(0,-1).reverse()])
})

test('facades use building batches without changing their geometry on earlier loaders',async()=>{
  const {drawHalls}=await server.ssrLoadModule('/src/ku-sci-a-halls.ts')
  function collect(separate){
    const counts=new Map()
    const tile=(x,z)=>{
      const key=[x,z].join(',')
      const add=n=>counts.set(key,(counts.get(key)??0)+n)
      return {tri(){add(1)},quad(){add(2)}}
    }
    drawHalls(separate?{buildingTile:tile,tile(){assert.fail('facade in road batch')}}:{tile})
    return counts
  }
  const buildings=collect(true)
  assert.ok(buildings.size>0)
  assert.deepEqual(buildings,collect(false))
})

test('A06 paving connects the rail opening through the pine beds to path 485',async()=>{
  const {eastWalk}=await server.ssrLoadModule('/src/ku-sci-a-garden.ts')
  const {checkpoint}=await server.ssrLoadModule('/src/ku-sci-a-checkpoint.ts')
  const strips=[],edges=[]
  const ctx={geo,tile(){return {quad(){},tri(){}}},pave(_,ring,lift,tint,kind){
    if(kind===4||kind===8)strips.push(ring)
    if(kind===6)edges.push(ring)
  }}
  eastWalk(ctx)
  checkpoint(ctx)
  const layers=(rings,x,z)=>rings.filter(ring=>{
    let hit=false
    for(let i=0,j=ring.length-1;i<ring.length;j=i++){
      const [a,b]=ring[j],[c,d]=ring[i]
      if((b>z)!==(d>z)&&x<a+(c-a)*(z-b)/(d-b))hit=!hit
    }
    return hit
  }).length
  const mouth=[layout.center(443.25)+4.4,443.25]
  const road=data.roads[485][6],end=road.slice(-4)
  const join=x=>[x,end[1]+(x-end[0])*(end[3]-end[1])/(end[2]-end[0])]
  for(const path of [
    [mouth,[-705,443.51],[-700,442.02],[-693,440.82],[-689,439.7],join(-681.4)],
    [mouth,[-705,444.1],[-704,448.9]]
  ]){
    for(let i=1;i<path.length;i++){
      const [x,z]=path[i-1],[a,b]=path[i]
      for(let j=0;j<=100;j++){
        const X=x+(a-x)*j/100,Z=z+(b-z)*j/100
        assert.equal(layers(strips,X,Z),1,'missing or duplicate paving at '+[X,Z])
        assert.equal(layers(edges,X,Z),0,'curb crosses walk at '+[X,Z])
      }
    }
    traverse([...path,...path.slice(0,-1).reverse()])
  }
})

test('the fork pines have raised crowns and do not close either path',async()=>{
  const {garden}=await server.ssrLoadModule('/src/ku-sci-a-garden.ts')
  const {trees,eastPines,forkPines}=layout
  const pines=[...trees.slice(eastPines,eastPines+10),...trees.slice(forkPines)]
  assert.equal(pines.length,14)
  const heights=new Map(pines.map(p=>[p.join(','),[]]))
  garden({geo,pave(){},tile(x,z){
    const ys=heights.get([x,z].join(','))
    return {tri(){},quad(a,b,c,d,color,normals,kind,style){
      if(!ys||kind!==81||style!==1.41)return
      const floor=geo.meshHeight(x,z)
      for(const point of [a,b,c,d])ys.push(point[1]-floor)
    }}
  }})
  for(const [x,z] of pines){
    const ys=heights.get([x,z].join(','))
    assert.ok(ys.length&&Math.min(...ys)>4&&Math.max(...ys)>10,'pine canopy '+[x,z])
    assert.ok(blocks(x,z,geo.meshHeight(x,z),.22,1.8))
  }
  for(const dz of [-.3,.3]){
    const path=[[-705,443.5],[-699,442],[-694,440.96],[-689,439.7]].map(([x,z])=>[x,z+dz])
    traverse([...path,...path.slice(0,-1).reverse()])
  }
})

test('942.0 crosses the east threshold, stops at the recessed glass and returns',()=>{
  const {point,height}=layout.eastDoor
  const route=[[-663,463.7],[-662.5,462.3],point(0,-.8)]
  traverse([...route,...route.slice(0,-1).reverse()])
  for(const v of [-.8,0,.52,.9,1.28]){
    const [x,z]=point(0,v)
    assert.ok(Math.abs(geo.walkHeight(x,z,37.4)-Math.max(height(v),geo.meshHeight(x,z)))<.01)
  }
  for(const [u,v] of [[0,-1.17],[-2.3,-.6],[2.3,-.6],[0,-2]]){
    assert.equal(motion.place(...point(u,v),37.79,0,'walk'),undefined)
  }
})

test('A07 stone beds stop walkers at the rim while the brick walk stays open',()=>{
  const {trees,eastMaples,forkPines,center}=layout
  for(const [x,z] of trees.slice(eastMaples,forkPines)){
    assert.ok(blocks(x+.66*.856,z-.66*.517,geo.meshHeight(x,z),.12,1.8))
  }
  const link=layout.mapleLink
  assert.ok(blocks(link.x,link.z,geo.meshHeight(link.x,link.z),.22,1.8))
  traverse([[-702.93,463.62],[-702.93,469.7],[-702.93,463.62]])
  const {start,step,count,offset}=layout.eastPots
  for(let i=0;i<count;i++){
    const z=start+step*i,x=center(z)+offset
    assert.ok(blocks(x,z,geo.meshHeight(x,z),.04,1.8))
  }
  const edge=z=>[center(z)+5.19,z]
  traverse([edge(468),edge(474.22),edge(468)])
  for(let z=463;z<474.25;z+=.25){
    const x=center(z)+5.19
    assert.ok(!blocks(x,z,geo.meshHeight(x,z),.22,1.8))
  }
})

test('rear groves clear the surveyed paths and the east laboratory return stays open',()=>{
  for(const [x,z] of layout.rearGrove){
    const y=geo.meshHeight(x,z)
    assert.ok(layout.blocks(x,z,y,.22,1.8),'tree collision '+[x,z])
  }
  for(const id of [478,485,742,756]){
    const line=data.roads[id][6],path=[]
    for(let i=0;i<line.length;i+=2)path.push([line[i],line[i+1]])
    for(let j=1;j<path.length;j++){
      const [x,z]=path[j-1],dx=path[j][0]-x,dz=path[j][1]-z
      for(const [u,v] of layout.rearGrove){
        const t=Math.max(0,Math.min(1,((u-x)*dx+(v-z)*dz)/(dx*dx+dz*dz)))
        assert.ok(Math.hypot(u-x-t*dx,v-z-t*dz)>1.85,'understorey clearance '+[id,u,v])
      }
    }
    // 478 already has a round trip above from the east pavement at the median.
    if(id===478)continue
    traverse([...path,...path.slice(0,-1).reverse()])
  }
})

test('G3 parked scooters clear the west gate footway in both directions',()=>{
  const {center,gateScooters,gateDirectory}=layout
  const {x,z}=gateDirectory
  assert.ok(blocks(x,z,geo.meshHeight(x,z),.22,1.8))
  traverse([[x+1.15,z-2],[x+1.15,z+2],[x+1.15,z-2]])
  for(const z of gateScooters){
    const x=center(z)-4.76
    assert.ok(blocks(x,z,geo.meshHeight(x,z),.22,1.8))
  }
  const at=z=>[center(z)-5.99,z]
  traverse([at(415.8),at(420.3),at(415.8)])
})
