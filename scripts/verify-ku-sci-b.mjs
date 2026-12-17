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
const {lab,garage,halls,roofTop,asanEnd,balconies,balcony,edge,mediPorch,labBank,labGuide,labStands,entrancePots,smokingShelter,loadingBike,loadingPot,loadingLobby,loadingPorch,picnicTables,terrace,gardenLamp,pathPosts,apronLevel,stairGarden,mediHedge,lane,stairs,blocks,replaces,north,slope,lawn,east,parapet,deckEdge,serviceBay,compressors,markers,markerV,entryHall,portico,signalV}=await server.ssrLoadModule('/src/ku-sci-b-layout.ts')
const {scienceFallbacks}=await server.ssrLoadModule('/src/ku-sci.ts')
const {zone}=await server.ssrLoadModule('/src/ku-sci-b.ts')
const {zone:engineering}=await server.ssrLoadModule('/src/ku-sci-e.ts')
const at=([x,z],y=geo.rawHeight(x,z))=>motion.place(x,z,y,0,'walk')
function roundtrip(points,y,maxStep=.48,stride=.22){
  let pos=at(points[0],y)
  assert.ok(pos,'start '+points[0])
  const start=pos.y
  let worst=0,total=0
  for(const [x,z] of [...points.slice(1),...points.slice(0,-1).reverse()]){
    const dx=x-pos.x,dz=z-pos.z,angle=Math.atan2(dx,dz)
    const len=Math.hypot(dx,dz),n=Math.ceil(len/stride)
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
test('cyclic industry ring is replaced once, including collision',()=>{
  const pair=[data.buildings[4],data.buildings[132]]
  assert.ok(pair.every(replaces))
  assert.equal(scienceFallbacks(pair,[]).length,1)
  assert.equal(scienceFallbacks(pair).length,0)
  assert.equal(geo.data.buildings.filter(replaces).length,0)
  assert.equal(halls.filter(h=>h.id==='industry').length,1)
  assert.ok(geo.hitsBuilding(-980,613,36,.25,1.8))
  assert.ok(!geo.hitsBuilding(-980,613,75,.25,1.8))
  assert.equal(data.buildings.filter(replaces).length,8)
  assert.equal(replaces([...pair[0].slice(0,5),[[1,2,3,4,5,6,7,8]]]),false)
})
test('each camera remains accessible',()=>{
  const views=JSON.parse(readFileSync(new URL('../docs/ku-science/views.json',import.meta.url))).filter(v=>v.zone==='B')
  assert.equal(views.length,10)
  for(const v of views)assert.ok(at(v.camera),v.key)
})
const routes={
  north:[[-884.1,385.42],[-880,397],[-879,405],[-877.65,411.78],[-872,425],[-872,430],[-876,432],[-922.9,459.3],[-939.85,469.1],[-960,481],[-967,489],[-968,495],[-960,511],[-950,529],[-948,535],[-951,543],[-971.4,565.73]],
  plaza:[[-872,430],[-869,431],slope.at(38,-2.35),slope.at(62,-2.35),[-828.75,493.61],[-845,503],[-862.57,514.14],[-897,534],[-943,560],[-961,570],[-971.4,565.73]],
  south:[[-971.4,565.73],[-969,575],[-966,585],[-956.61,602.2],[-946.91,619.33],[-943,628],[-941,633]],
  west:[[-968,495],[-980,504],[-1006,518]],
  med:[slope.at(38,-2.35),slope.at(38,3),[-852.5,473.4],[-886.7,492.4],[-903,463]]
}
const {north:entry,plaza,south,west,med}=routes
test('north entry, Hana, Mediheal, Asan, Basic, Industry and E01 without resetting pose',()=>
  roundtrip([...entry.slice(0,9),...entry.slice(5,8).reverse(),...plaza.slice(1),...south.slice(1)]))
test('western bypass and parking',()=>roundtrip([...entry,...south.slice(1)]))
test('western retaining wall approach',()=>roundtrip(west))
test('lower approach',()=>roundtrip(med))
test('B wing podium closes the shortcut, northern approach stays open',()=>{
  assert.ok(blocks(...lane.at(79,4.2),38,.2,1.8))
  roundtrip([lane.at(75,0),lane.at(75,5.25)])
  assert.ok(blocks(...lane.at(75,5.91),38,.2,1.8))
  roundtrip([[-954,395.7],[-945,408],[-936.6,424.8],[-943,430],[-945,444],[-946,459]])
})
for(const {a,u,n,run,landing} of stairs)test('entrance '+a.x,()=>roundtrip([a.at(u-(a===stairs[1].a?2:0),landing+1+n*run),a.at(u-(a===stairs[1].a?2:0),landing-.11)]))
test('B wing six recessed bays end at the glazing and cannot cross their piers',()=>{
  for(let i=0;i<6;i++){
    const u=68.08-3*i
    roundtrip([lane.at(u,2.8),lane.at(u,4.86)],undefined,.05)
    assert.ok(blocks(...lane.at(u,5.22),38,.23,1.8))
    assert.ok(blocks(...lane.at(u+1.52,4.29),38,.23,1.8))
  }
  for(const u of [71,73.88,76.8])roundtrip([lane.at(u,2.8),lane.at(u,5.28)],undefined,.11)
  assert.ok(blocks(...lane.at(77.8,4.22),38,.23,1.8))
  assert.ok(blocks(...lane.at(74,4.22),38,.23,2.8))
})
test('upper road and lower parking recess share XZ without losing their floor',()=>{
  const p=lane.at(17,0)
  const upper=at(p,37.84),lower=at(p,33.05)
  assert.ok(upper&&lower&&upper.y-lower.y>4.4)
  roundtrip([lane.at(17,-10.7),lane.at(17,-4.35),lane.at(17,2.6)])
  assert.ok(blocks(...lane.at(17,parapet-.15),upper.y,.23,1.8))
  assert.ok(!blocks(...lane.at(17,parapet-.15),lower.y,.23,1.8))
  assert.ok(blocks(...lane.at(17,3.68),lower.y,.23,1.8))
})

test('tiled facade geometry has finite vertices and independent roofs',()=>{
  const tiles=new Set()
  const roofs=new Map(halls.map(h=>[h.id,0]))
  let quads=0,triangles=0
  function finite(...points){
    for(const p of points)assert.ok(p.every(Number.isFinite))
  }
  const batch={
    quad(a,b,c,d){finite(a,b,c,d);quads++},
    tri(a,b,c){
      finite(a,b,c)
      triangles++
      if(a[1]!==b[1]||a[1]!==c[1])return
      for(const h of halls){
        if(Math.abs(a[1]-(roofTop(h)-.12))>.001)continue
        const isCorner=([x,,z])=>h.ring.some((v,i)=>i%2===0&&v===x&&h.ring[i+1]===z)
        if([a,b,c].every(isCorner))roofs.set(h.id,roofs.get(h.id)+1)
      }
    }
  }
  zone.draw({geo,tile(x,z){
    tiles.add([Math.floor(x/220),Math.floor(z/220)].join())
    return batch
  },pave(_,ring){finite(...ring)}})
  assert.ok(tiles.size>=4)
  for(const h of halls)assert.equal(roofs.get(h.id),h.ring.length/2-2,h.name)
  console.log({quads,triangles,roofs:Object.fromEntries(roofs),tiles:tiles.size})
})
test('Hana northern piloti and Asan threshold lead back out',()=>{
  roundtrip([north.at(20,3),north.at(20,-5),north.at(20,-10)])
  const a=stairs[1].a
  roundtrip([a.at(55,4),a.at(55,-.76)])
  assert.ok(blocks(...a.at(55,-1.3),33.68,.2,1.8))
})

test('Mediheal planter crossings and Hana footway rail',()=>{
  assert.ok(blocks(...slope.at(...gardenLamp),32,.22,1.8))
  assert.ok(!blocks(...slope.at(gardenLamp[0],8.5),32,.22,1.8))
  for(const [u,v] of pathPosts)assert.ok(blocks(...slope.at(u,v),32,.22,1.8))
  for(const v of [-2.14,.33,1.75,3.05,4.28,5.58])roundtrip([slope.at(73,v),slope.at(76,v)],undefined,.13)
  roundtrip([slope.at(70,-3.18),slope.at(77,-3.18)])
  for(const u of [45,...lawn.tables,67.7])assert.ok(blocks(...slope.at(u,.88),33.6,.2,1.8))
  for(const u of [19,31,43,70])roundtrip([slope.at(u,-2.35),slope.at(u,3.25)],undefined,.13)
  for(const v of [-1.75,2.03])roundtrip([slope.at(42,v),slope.at(70,v)],undefined,.13)
  assert.ok(blocks(...east.at(22,3),40,.2,1.8))
  roundtrip([slope.at(14,2),slope.at(62,2)])
})

test('Industry door frame stops the visitor on the landing',()=>{
  const {a,u,top}=stairs[2]
  assert.ok(blocks(...a.at(u,entryHall.front),top,.23,1.8))
  assert.ok(Math.abs(at(a.at(u,entryHall.front+.5),top).y-top)<.01)
})

test('Asan service court behind the curved wing',()=>{
  roundtrip([[-903,463],lane.at(38,-10),lane.at(50,-8),lane.at(74,-8),lane.at(75,-41)])
})

test('B04 reverse court keeps the side bays level and the planter out of the aisle',()=>{
  const spot=(u,v)=>serviceBay.at(u,v)
  for(let j=0;j<=11;j++){
    const v=2.05+j*2.55
    for(const u of [8.67,11,13.55]){
      assert.ok(Math.abs(geo.meshHeight(...spot(u,v))-32.98)<.06,'grade at '+[u,v])
    }
  }
  assert.ok(blocks(...spot(.96,27.82),33.16,.22,1.8))
  roundtrip([spot(5.7,36),spot(5.7,2.24),spot(12.8,2.24),spot(12.8,29),spot(2,29)],33.2,.15)
  roundtrip([spot(2,33),spot(2,26),spot(2,2.24),spot(5.7,2.24)],33.2,.15)
})

test('North parapet closes the upper level but leaves the entire lower ramp open',()=>{
  for(const u of [11,17,38,55.5,75,86]){
    const stand=at(lane.at(u,parapet+1.14),38)
    assert.ok(stand,'parapet approach '+u)
    const [x,z]=lane.at(u,deckEdge)
    const angle=Math.atan2(x-stand.x,z-stand.z)
    let pos={...stand,angle}
    for(let i=0;i<8;i++){
      const next=motion.move(pos,.15,0,'walk')
      assert.ok(Math.abs(next.y-pos.y)<.105,'excess crossfall '+u)
      pos=next
    }
    assert.ok(lane.local(pos.x,pos.z)[1]>=parapet+.18)
    // The end ramps have a crossfall. Compare the final height to that
    // section of the ramp, not the adjacent starting point.
    const [s,t]=lane.local(pos.x,pos.z)
    const fraction=s<12?(12-s)/5:s>83.5?(s-83.5)/3.5:0
    const flat=at(lane.at(Math.max(12,Math.min(83.5,s)),0),38)
    const verge=s<12?apronLevel(7,t,(x,z)=>geo.meshHeight(x,z)):geo.meshHeight(...lane.at(87,t))+.08
    assert.ok(Math.abs(pos.y-flat.y*(1-fraction)-verge*fraction)<.005,'unexpected floor '+u)
  }
  roundtrip([lane.at(17,-10.7),lane.at(17,parapet),lane.at(17,3.05)])
})

test('North court compressor gaps, deck markers and lower headroom',()=>{
  for(const u of compressors)assert.ok(blocks(...serviceBay.at(u,1),33.1,.22,1.8))
  assert.ok(!blocks(...serviceBay.at(5.6,1.95),33.1,.22,1.8))
  for(const u of markers){
    const p=lane.at(u,markerV)
    assert.ok(blocks(...p,geo.surfaceHeight(...p,38,'walk'),.22,1.8))
    if(u>13&&u<21)assert.ok(!blocks(...p,33.05,.22,1.8))
  }
})

test('B02 Goryeodaero north sidewalk to B01 and west side of the booth',()=>{
  roundtrip([[-908.96,384.91],[-884.1,385.42],[-887,397],[-885,408],[-876,425],[-872,430]])
})
test('Both deck verges return to AB and the west turning area',()=>{
  for(const d of [-.54,1.82])roundtrip([[-872,430],lane.at(7,d),lane.at(87,d),[-960,481]],undefined,.16)
})
test('Opposite sidewalks of Industry, from the lab court to BE',()=>{
  const a=stairs[2].a
  for(const v of [8.6,12.3])roundtrip([a.at(72,v),a.at(10,v),[-942.4,627.7]])
})
test('Lower parking court links directly to the Asan courtyard and B06',()=>{
  roundtrip([lane.at(17,1),lane.at(17,-10.94),lane.at(23,-10.94),lane.at(39,-8),lane.at(50,-8),lane.at(74,-8),lane.at(75,-41),
    lane.at(74,-8),lane.at(50,-8),lane.at(39,-8),...med.slice().reverse(),slope.at(62,-2.35),[-828.75,493.61]],33.05)
})

test('Parallel walks across both ends of the deck and under the parking span',()=>{
  for(const v of [-.58,-.45,-.3,.3,.87,1.48,2.19]){
    roundtrip([lane.at(6.5,v),lane.at(87.5,v)],38,.16)
  }
  for(const u of [12.7,14,16.5,19,21.3]){
    roundtrip([lane.at(u,-11),lane.at(u,3)],33.05,.16)
  }
})

test('Entrance stairs are accessible on both sides of the stone and canopy posts',()=>{
  const [lab,asan,industry]=stairs
  for(const [entry,lanes] of [[lab,[33,35,37,38.18]],[asan,[50,53,56,60,63,65.5]],[industry,[34,37,40,42,44.5]]]){
    const {a,n,run,landing}=entry
    for(const u of lanes)roundtrip([a.at(u,landing+1+n*run),a.at(u,landing-.11)],undefined,.21)
  }
  for(const side of [-1,1]){
    const x=lab.u+side*(lab.w+.16)
    for(const d of [.53,2.1,3.4])assert.ok(!at(lab.a.at(x,d)))
    roundtrip([lab.a.at(x+side*.66,4.1),lab.a.at(x+side*.66,.64)])
  }
  for(const x of portico.centres){
    assert.ok(!at(asan.a.at(x,.49)))
    assert.ok(!at(asan.a.at(x,-.48),33.68))
  }
  roundtrip([asan.a.at(49,1.4),asan.a.at(63,1.4)],33.49,.21)
  assert.ok(at(asan.a.at(51.745,1.4)))
  assert.ok(!at(industry.a.at(35.54,entryHall.postV)))
})

test('Basic Science service court stays level at all three marked bays',()=>{
  const {a}=stairs[0]
  for(const x of [29.74,40.72,44.15]){
    for(const v of [.6,2.5,5.15])for(const u of [x-1.35,x,x+1.35]){
      assert.ok(Math.abs(geo.meshHeight(...a.at(u,v))-36.25)<.025,'parking slope at '+[u,v])
    }
    roundtrip([a.at(x,6),a.at(x,.69)],undefined,.03)
  }
  for(const x of [33.74,36.62])assert.ok(!at(a.at(x,.55),37.48))
  assert.ok(!at(a.at(12,.4)))
})
test('E01 approach skirts the raised planter and keeps the crossing clear',()=>{
  const a=stairs[2].a
  assert.ok(!at(a.at(7.5,6.45)))
  roundtrip([a.at(11,6),a.at(11,8.25),a.at(5,8.25),[-941.42,632.66]])
})

test('Industry porch has a clear route on both sides of its columns and two pairs of closed glass doors',()=>{
  const {a,u,top}=stairs[2]
  for(const side of [-1,1]){
    const x=u+side*entryHall.half*3/7
    roundtrip([a.at(x,8.72),a.at(x,entryHall.front+.44)],undefined,.21)
    assert.ok(!at(a.at(x,entryHall.front-.12),top))
    assert.ok(!at(a.at(u+side*entryHall.half,1.5),top))
  }
  assert.ok(!at(a.at(28.6,4.2)))
  roundtrip([a.at(27,6.2),a.at(30,6.2),a.at(30,8.8)])
})

test('B09 has seven recessed lights with pulls on the second and fifth joints',()=>{
  const {a,u,top}=stairs[2]
  const panes=[],pulls=[]
  const batch={
    quad(p,q,r,s,color){
      const hex=color.getHex()
      if(hex!==0x182b33&&hex!==0xd4d3c2)return
      const [x,v]=a.local(p[0],p[2])
      if(Math.abs(x-u)>3.4||Math.abs(v-entryHall.front)>.21)return
      if(hex===0x182b33)panes.push([x,a.local(q[0],q[2])[0],p[1],r[1]])
      else pulls.push(x)
    },
    tri(){}
  }
  zone.draw({geo,tile:()=>batch,pave(){}})
  assert.equal(panes.length,7)
  panes.sort((a,b)=>a[0]-b[0])
  for(const [i,[left,right,bottom,head]] of panes.entries()){
    assert.ok(Math.abs(bottom-top)<.01&&head-bottom>=2)
    assert.ok(Math.abs(right-left-2*entryHall.half/7)<.01)
    if(i)assert.ok(Math.abs(left-panes[i-1][1])<.01)
  }
  for(const i of [2,5]){
    const joint=panes[i][0]
    for(const side of [-1,1])assert.ok(pulls.some(x=>(x-joint)*side>.05&&(x-joint)*side<.18))
  }
})

// Geometry-only regression. The image comparison also checks occlusion, lighting
// and the HUD. Coordinates here are the measured 1280 x 720 street-view pixels.
test('B02, B07, B08 and B09 landmarks stay aligned with the survey cameras',async()=>{
  const {worldFov}=await server.ssrLoadModule('/src/world-demand.ts')
  const views=JSON.parse(readFileSync(new URL('../docs/ku-science/views.json',import.meta.url)))
  const {scienceLabels,scienceSlot}=await server.ssrLoadModule('/src/ku-sci-signs.ts')
  const faces=[]
  const batch={
    scienceSignBase:0,
    quad(a,b,c,d,color,normal,kind,style){
      const label=kind===15?scienceLabels.find((_,i)=>scienceSlot(0,i).style===style):undefined
      if(kind===15)assert.ok(label,'missing sign slot '+style)
      faces.push({points:[a,b,c,d],color:label?parseInt(label.ink.slice(1),16):color.getHex(),text:label?.text})
    },
    tri(){}
  }
  zone.draw({geo,tile:()=>batch,pave(){}})
  function facade(axis){
    const nearby=faces.flatMap(({points,color,text})=>{
      const local=points.map(([x,y,z])=>[...axis.local(x,z),y])
      const [u,v]=local[0]
      return u>=0&&u<=axis.length&&Math.abs(v)<8?[{local,color,text}]:[]
    })
    // Select a feature in building coordinates, independently of the image.
    return (color,left,right,low,high,depth,fx=.5,fy=.5,tolerance=.025,text)=>{
      const points=nearby.filter(f=>f.color===color&&(!text||f.text===text)).flatMap(f=>f.local)
        .filter(([u,v,h])=>u>=left&&u<=right&&Math.abs(v-depth)<tolerance&&h>=low&&h<=high)
      assert.ok(points.length,'missing geometry '+[color.toString(16),left,right,low,high,depth])
      const extent=(index,t)=>{
        const values=points.map(p=>p[index])
        return Math.min(...values)*(1-t)+Math.max(...values)*t
      }
      return [...axis.at(extent(0,fx),extent(1,.5)),extent(2,fy)]
    }
  }
  function check(key,pairs){
    const {camera:[x,z,yaw],pitch}=views.find(v=>v.key===key)
    const eye=at([x,z]).y+1.72,tilt=Math.atan((-.02-9*pitch)/10)
    const f=360/Math.tan(worldFov*Math.PI/360)
    const errors=pairs.map(([X,Y,[a,b,h]])=>{
      const depth=(a-x)*Math.sin(yaw)+(b-z)*Math.cos(yaw)
      const scale=f/(depth*Math.cos(tilt)+(h-eye)*Math.sin(tilt))
      assert.ok(scale>0)
      const u=640+scale*((b-z)*Math.sin(yaw)-(a-x)*Math.cos(yaw))
      const v=360+scale*(depth*Math.sin(tilt)-(h-eye)*Math.cos(tilt))
      return Math.hypot(X-u,Y-v)*100/Math.hypot(1280,720)
    })
    const sorted=errors.slice().sort((a,b)=>a-b)
    const median=(sorted[Math.floor((sorted.length-1)/2)]+sorted[Math.floor(sorted.length/2)])/2
    console.log(key,'projected errors %',errors.map(v=>+v.toFixed(3)),'median',+median.toFixed(3))
    assert.ok(median<=2,key+' median '+median)
  }
  const hana=facade(north),asan=facade(stairs[1].a),industry=facade(stairs[2].a)
  check('B02',[
    [628,229,hana(0xdeded9,16,18,51,52,.58,0)],
    [685,235,hana(0xdeded9,16,18,51,52,.58,1)],
    [550,456,hana(0x302e27,13,17,47.15,47.8,-3.26,.5,.5,.025,'하나과학관')],
    [1136,348,hana(0x6b8192,27,36,49,52,.21,0,0)],
    [621,605,[...hana(0xdeded9,16,18,51,52,.58,0).slice(0,2),hana(0xb1b1ae,11,18,44,45,.68,0,1)[2]]],
    [708,296,hana(0x165496,14,18,48,50,signalV+.05)]
  ])
  // The visible top of each pier is the underside of the projecting lintel.
  const lintel=asan(0xf2f1ec,43,66,38.6,39.97,.94,.5,0)
  function pier(left,right){
    const [x,z]=asan(0xdeded9,left,right,38,39,portico.front)
    return [x,z,lintel[2]]
  }
  check('B07',[
    [514,360,pier(57,60)],
    [683,306,pier(63,66)],
    [564,268,asan(0x49718b,56,61,40,44,.08,1,0)],
    [528,158,asan(0xbac3c4,57,59,44,45,.4)],
    [793,171,asan(0x49718b,62,67,40,44,.08,1,0)],
    [758,426,asan(0x364c46,66,67.5,36,36.1,1.47)]
  ])
  const lab=facade(stairs[0].a)
  check('B08',[
    [527,537,lab(0x43494b,16,18.2,36,39,.026,0,1)],
    [826,530,lab(0x43494b,25.5,28,36,39,.026,0,1)],
    [653,411,lab(0x363c42,19,22,41,43,.015,1,1)],
    [652,130,lab(0x363c42,19,22,51,53,.015,1,1)],
    [1012,362,lab(0x363c42,28,31,41,43,.015,1,1)],
    [1016,559,lab(0x466a97,29,31,37,39,.11)]
  ])
  const plaque=(x,text)=>industry(0xe8c16d,x-.7,x+.7,39,40,entryHall.canopy+.032,.5,.5,.025,text)
  const frame=fx=>industry(0x365458,35,43,38.2,38.8,entryHall.front,fx,1)
  check('B09',[
    [473,377,plaque(37.4,'産')],[647,379,plaque(39.15,'學')],[811,381,plaque(40.9,'館')],
    [842,507,frame(1)],[414,505,frame(0)],
    [926,442,industry(0x426165,42,43,39,39.3,entryHall.postV,.5,.5,.21)],
    [853,718,industry(0x365458,35,43,36,36.5,entryHall.front-.05,1,0)]
  ])
})

// The standalone B checkout ends at E01. Exercise the real pier and the
// passages on both sides as soon as the adjoining zone is registered.
if(engineering.blocks)test('B10 to Engineering passes on either side of the lower bridge pier',()=>{
  const approach=[[-946.91,619.33],[-942.4,627.7],[-941.42,632.66]]
  assert.ok(!at([-940.884,637.582],34.8))
  for(const x of [-942.4,-940.1]){
    roundtrip([...approach,[x,636],[x,639],[-941,643]],undefined,.12)
  }
})

test('Mediheal glazed entrance clears the sloping walk behind both freestanding piers',()=>{
  const a=edge(halls[2].ring,1)
  roundtrip([a.at(.5,.77),a.at(a.length-.5,.77)],undefined,.12)
  for(const u of mediPorch.piers){
    assert.ok(blocks(...a.at(u,1.55),34,.23,1.8))
    assert.ok(!blocks(...a.at(u,2.24),34,.23,1.8))
  }
  assert.ok(blocks(...a.at(a.length/2,.35),34,.23,1.8))
  assert.ok(blocks(...a.at(16,2.2),36,.23,1.8))
})

test('Mediheal corners agree with the sight lines from the Hana deck and the plaza',()=>{
  const views=JSON.parse(readFileSync(new URL('../docs/ku-science/views.json',import.meta.url)))
  const {ring,base,floors,step}=halls[2]
  const top=base+floors*step+.47
  const se=ring.slice(2,4),ne=ring.slice(4,6)
  // 1280 x 720, vertical FOV 58. Opposite viewpoints constrain both ends.
  function sight(key,pan,tilt,[x,z],h,u,v){
    const {camera:[a,b]}=views.find(view=>view.key===key)
    const yaw=pan*Math.PI/180,pitch=tilt*Math.PI/180
    const forward=(x-a)*Math.sin(yaw)-(z-b)*Math.cos(yaw)
    const right=(x-a)*Math.cos(yaw)+(z-b)*Math.sin(yaw)
    const dy=h-at([a,b]).y-1.72
    const scale=360/Math.tan(29*Math.PI/180)/(forward*Math.cos(pitch)+dy*Math.sin(pitch))
    const X=640+scale*right,Y=360+scale*(forward*Math.sin(pitch)-dy*Math.cos(pitch))
    assert.ok(scale>0&&Math.hypot(X-u,Y-v)<.02*Math.hypot(1280,720),key+' corner '+[X,Y])
  }
  sight('B06',-59,15,se,top,768,50)
  sight('B06',-59,15,se,33.7,792,554)
  sight('A09',176,10,se,top,470,160)
  sight('A09',176,10,ne,43.66,624,342)
  sight('B05',75,8,ne,top,636,184)
})

test('Mediheal returns remain walkable around the old survey corners',()=>{
  const {ring}=halls[2]
  const sides=[0,1,2,3].map(i=>edge(ring,i))
  assert.ok(blocks(...sides[2].at(3,.52),35.22,.22,1.8))
  assert.ok(!blocks(...sides[2].at(25,.52),32.84,.22,1.8))
  assert.ok(blocks(...sides[3].at(3.4,1.7),33.5,.22,1.8))
  const loop=sides.flatMap((side,i)=>{
    const v=i===1?2.85:1.1
    return [side.at(-1.1,v),side.at(side.length+1.1,v)]
  })
  roundtrip([...loop,loop[0]],undefined,.14)
  for(const side of sides){
    const u=side.length/2
    assert.ok(geo.hitsBuilding(...side.at(u,-.35),35,.22,1.8))
    assert.ok(!geo.hitsBuilding(...side.at(u,.77),35,.22,1.8))
  }
})

test('Asan east setback connects the plaza to the path around the balconies',()=>{
  const a=stairs[1].a
  const {stone,end,recess}=asanEnd
  roundtrip([a.at(76,2),a.at(stone+1,2),a.at(stone+1,-.72),a.at(end+2,-.72),
    balconies.at(2,2.1),balconies.at(balconies.length+1,2.1),slope.at(43,5),slope.at(43,-2.35)],undefined,.13)
  // Shorter steps sample the narrowest gap beside the last pine.
  roundtrip([a.at(end+2,-.72),balconies.at(2,2.1)],undefined,.13,.13)
  assert.ok(blocks(...slope.at(45,0),33,.22,1.8))
  // The old survey stopped short of the end wall and covered part of the walk.
  assert.ok(geo.hitsBuilding(...a.at(95,-4),33,.22,1.8))
  assert.ok(!geo.hitsBuilding(...a.at(88,-.72),33,.22,1.8))
  assert.ok(blocks(...a.at(88,-recess+.28),33,.22,1.8))
  assert.ok(blocks(...a.at(77,.94),33,.22,1.8))
  assert.ok(blocks(...balconies.at(7,.9),33,.22,1.8))
  assert.ok(!blocks(...balconies.at(7,balcony.depth+.32),33,.22,1.8))
  roundtrip([balconies.at(5.9,1.4),balconies.at(8.7,1.4)],33,.13,.13)
})

test('Asan east end has two window columns and the observed roof bearings',()=>{
  const a=stairs[1].a
  const {end,recess}=asanEnd
  const [x,z]=balconies.at(0)
  const views=JSON.parse(readFileSync(new URL('../docs/ku-science/views.json',import.meta.url)))
  for(const [key,pan,tilt,width,U,V] of [
    ['B06',-82,42,600,295,110],['B07',33,46,600,305,188],
    ['C04',-41,8,460,266,76],['C07',-10,10,800,435,null] // foliage obscures the roof, only the side bearing is visible
  ]){
    const {camera:[cx,cz]}=views.find(v=>v.key===key)
    const yaw=pan*Math.PI/180,t=tilt*Math.PI/180
    const d=(x-cx)*Math.sin(yaw)-(z-cz)*Math.cos(yaw)
    const h=roofTop(halls[3])-at([cx,cz]).y-1.72
    const f=width*9/32/Math.tan(29*Math.PI/180)/(d*Math.cos(t)+h*Math.sin(t))
    const u=width/2+f*((x-cx)*Math.cos(yaw)+(z-cz)*Math.sin(yaw))
    const v=width*9/32+f*(d*Math.sin(t)-h*Math.cos(t))
    console.log(key,'Asan roof',u,v)
    assert.ok(f>0&&Math.abs(u-U)<width*.025&&(V===null||Math.abs(v-V)<width*.04),key)
  }
  const panes=[]
  const batch={tri(){},quad(p,q,r,s,color){
    if(color.getHex()!==0x354f61)return
    const [u,v]=a.local(p[0],p[2])
    if(Math.abs(v+recess-.08)<.01)panes.push([u,p[1]])
  }}
  zone.draw({geo,tile:()=>batch,pave(){}})
  for(const centre of [end-6.12,end-2.55]){
    assert.equal(panes.filter(([u])=>Math.abs(u+.89-centre)<.01).length,6)
  }
})

test('B08 side aisle to west service door stays open beside the restricted garage',()=>{
  roundtrip([[-971.4,565.73],lab.at(28,10),lab.at(13,9),lab.at(5,7)])
  roundtrip([lab.at(13,9),lab.at(13,22)])
  roundtrip([[-980.2,561.3],[-971.9,577]])
  const start=at(lab.at(27,15))
  const stop=motion.move({...start,angle:Math.atan2(-lab.dx,-lab.dz)},7,0,'walk')
  assert.ok(stop.blocked && lab.local(stop.x,stop.z)[0]>=garage.mouth)
  assert.equal(at(lab.at(21,15)),undefined)
})

test('B06 planted banks stop at the kerb and leave both outer paths open',()=>{
  for(const [start,end,edge,side] of [[50,56,9.5,1],[61,66,9.5,1],[57,70,-4.5,-1],[73,74,-4.5,-1]]){
    for(let u=start+.5;u<end;u++){
      assert.ok(blocks(...slope.at(u,edge+.27*side),32.5,.22,1.8))
    }
    roundtrip([slope.at(start,edge-.6*side),slope.at(end,edge-.6*side)],undefined,.13,.13)
  }
})

test('B06 hedge opening preserves the west hall approach on 499',()=>{
  const road=data.roads[499][6]
  roundtrip([road.slice(10,12),road.slice(12,14),road.slice(14,16),road.slice(16,18)],undefined,.26,.13)
})

test('B06 lowered crossing links the bollard gap with the square in both directions',()=>{
  roundtrip([slope.at(70,-2.35),slope.at(75,-2.35),slope.at(80,-2.35)])
  roundtrip([slope.at(77.5,-4),slope.at(77.5,10)])
})

test('B04 left treads and sliding pair have separate approach heights',()=>{
  roundtrip([lane.at(77.19,4.28),lane.at(77.19,5.62)],38.1,.18)
  const top=at(lane.at(77.19,5.62),38.63)
  assert.ok(top&&Math.abs(top.y-38.644)<.01)
  roundtrip([lane.at(73.9,3.6),lane.at(73.9,5.3)],38.1,.11)
  assert.ok(!blocks(...lane.at(73.9,5.6),38.14,.2,1.8))
})

test('B04 open outer sliders lead only as far as the inner pair',()=>{
  const {left,right,front,rear}=loadingLobby
  const atDoor=(u,t)=>lane.at(loadingPorch.origin-u,t)
  for(const u of [left+.35,(left+right)/2,right-.35]){
    roundtrip([atDoor(u,3.85),atDoor(u,rear-.35)],38.1,.11,.13)
    assert.ok(blocks(...atDoor(u,rear-.15),38.14,.22,1.8))
    assert.ok(blocks(...atDoor(u,front+.12),38.14,.22,2))
  }
  for(const u of [left-.34,left+.08,right-.08,right+.34])
    assert.ok(blocks(...atDoor(u,front+.06),38.14,.22,1.8))
  for(const t of [front+.24,6.5,rear-.3]){
    roundtrip([atDoor(left+.34,t),atDoor(right-.34,t)],38.14,.02,.13)
    assert.ok(blocks(...atDoor(right-.12,t),38.14,.22,1.8))
  }
})

test('B08 condenser leaves a clear approach to both service doors',()=>{
  assert.ok(blocks(...lab.at(18.85,.48),36.25,.22,1.8))
  roundtrip([lab.at(17.29,.45),lab.at(17.29,1.15),lab.at(20.43,1.15),lab.at(20.43,.45)],36.25)
})

test('B10 raised beds keep both gaps behind the tables open',()=>{
  const a=stairs[2].a
  for(const u of [20,33,49,58])assert.ok(blocks(...a.at(u,16.64),36,.22,1.8))
  assert.ok(!blocks(...a.at(54,16.64),36,.22,1.8))
  roundtrip([[-963.2,588.7],[-936,573.2]],36)
  for(const u of [28,44])roundtrip([a.at(u,13),a.at(u,19.6)],36)
})

test('A and B rooftop plant stays inside its own surveyed shell',async()=>{
  const {roofPlant}=await server.ssrLoadModule('/src/ku-natural-08-roofs.ts')
  const {halls:life}=await server.ssrLoadModule('/src/ku-sci-a-layout.ts')
  for(const {id,ring} of [...halls,...life.slice(0,3).map(({ring},i)=>({id:['east','west','cj'][i],ring}))]){
    let faces=0
    function check([x,y,z]){
      const shell=id!=='west'?ring:y<69?[...ring.slice(14),...ring.slice(0,2)]:ring.slice(0,16)
      let inside=false
      for(let j=0,k=shell.length-2;j<shell.length;k=j,j+=2){
        const dx=shell[k]-shell[j],dz=shell[k+1]-shell[j+1]
        if((shell[j+1]>z)!==(shell[k+1]>z)&&x<shell[j]+dx*(z-shell[j+1])/dz)inside=!inside
      }
      assert.ok(inside&&y>=(id==='west'?65.5:69.9)&&y<75,id+' equipment '+[x,y,z])
    }
    const batch={quad(a,b,c,d){faces++;[a,b,c,d].forEach(check)}}
    roofPlant({tile:()=>batch},id,ring,70,65.57)
    assert.ok(faces>0,id)
  }
})


test('B04 bicycle and pot stay off the landing line and both ends of the door mat',()=>{
  const atWall=(x,t)=>lane.at(loadingPorch.origin-x,t)
  for(const [x,t] of [[loadingBike.x,loadingBike.back],[loadingBike.x,loadingBike.front],[loadingPot.x,loadingPot.t]])
    assert.ok(blocks(...atWall(x,t),38.14,.22,1.8))
  assert.ok(blocks(...atWall(smokingShelter.left+.16,3.4),38.1,.22,1.8))
  roundtrip([atWall(12,2.4),atWall(15,2.4)],38.1,.12)
  for(const x of [6.31,6.7,8.69,9.6,10.56,12.5])
    roundtrip([atWall(x,3.91),atWall(x,5.31)],38.1,.19,.13)
})

test('B10 timber deck meets the bench feet and leaves access to the unshaded tables',()=>{
  const a=stairs[2].a
  for(const [u] of picnicTables)assert.ok(blocks(...a.at(u,terrace.mid),36.3,.22,1.8))
  for(const u of [19,22.3,33,37,45.6]){
    const spot=a.at(u,terrace.mid)
    assert.ok(Math.abs(at(spot).y-geo.meshHeight(...spot)-terrace.lift)<.01)
    roundtrip([a.at(u,11.9),spot],undefined,.16,.13)
  }
})


test('B08 court keeps the east garden stairs, guide and road 91 separate',()=>{
  const {mouth,width,front,rise}=labBank
  const mid=mouth+width/2
  for(const u of [mid-.25,mid,mid+.25]){
    roundtrip([lab.at(u,6.8),lab.at(u,front-1.14)],36.25,.2,.13)
    const top=at(lab.at(u,front-1.14),36.8)
    assert.ok(Math.abs(top.y-geo.meshHeight(...lab.at(mid,front))-4*rise)<.01)
  }
  for(const u of [mouth-.41,mouth+width+.38])assert.ok(blocks(...lab.at(u,front-.15),36.25,.22,1.8))
  assert.ok(blocks(...lab.at(labGuide.u,labGuide.v),36.25,.22,1.8))
  for(const u of labStands)assert.ok(blocks(...lab.at(u,6.22),36.25,.22,1.8))
  roundtrip([lab.at(24.5,8.8),lab.at(54.4,9)],36.25,.14)
  for(const u of [25.3,27.1])roundtrip([lab.at(u,13),lab.at(u,10.5)],36.25,.14)
})

test('B09 landing stays open beside the information case and four pots',()=>{
  const a=stairs[2].a
  for(const u of [33.56,...entrancePots])assert.ok(blocks(...a.at(u,.89),36.29,.22,1.8))
  for(const u of [33.56,45.35])roundtrip([a.at(u,8.5),a.at(u,1.62)],undefined,.21)
})

test('B08 stair noses follow the walkable treads and clear the yard paving',()=>{
  const {u,w,top,n,rise,run,landing}=stairs[0]
  const noses=[],yard=[],garden=[]
  const batch={tri(){},quad(...args){
    const color=args[4].getHex()
    if(color!==0xcabdac&&color!==0x999490)return
    const points=args.slice(0,4).map(([x,y,z])=>[...lab.local(x,z),y])
    if(color===0xcabdac&&Math.abs(points[0][0]-u+w)<.001)noses.push(points)
    if(color===0x999490)for(const [x,v,y] of points){
      if(Math.abs(v-labBank.front)<.001&&Math.abs(x-labBank.mouth-labBank.width/2)<labBank.width/2+.001)garden.push(y-geo.meshHeight(...lab.at(x,v)))
      if(Math.abs(x-u)<=w+.001&&Math.abs(v-landing-n*run)<.001)yard.push(y)
    }
  }}
  zone.draw({geo,tile:()=>batch,pave(){}})
  assert.equal(noses.length,n)
  for(const [i,points] of noses.entries()){
    const [,front,height]=points[2]
    assert.ok(Math.abs(front-landing-(i+1)*run)<.001)
    assert.ok(Math.abs(height-top+i*rise)<.001)
    assert.ok(Math.abs(at(lab.at(u,front-.02),height).y-height)<.001)
  }
  assert.ok(garden.length>=2&&Math.max(...garden)<labBank.rise-.12)
  assert.ok(yard.length>=2&&Math.max(...yard)<top-(n-1)*rise-.12)
})

test('A09 upper junction landing and through paths',()=>{
  for(const v of [-2.65,-.49]){
    for(const u of [3.28,3.65])assert.ok(blocks(...slope.at(u,v),36,.1,1.8))
  }
  // The west hall students pass either side of the uphill bollard and its wheeled base.
  for(const v of [-3.19,-2.09]){
    for(const u of [3.08,3.28,3.65])assert.ok(!blocks(...slope.at(u,v),36,.28,1.8))
  }
  for(const v of [-4,-3.19,-2,-1,1,3.88])roundtrip([slope.at(1.5,v),slope.at(7.5,v)])
  // Road 723 intersects the solid side of the existing lower parking cut.
  roundtrip([[-871.7,437.3],[-881.388,442.872]])
  assert.ok(blocks(...lane.at(12.06,-6.6),34.2,.22,1.8))
  roundtrip([slope.at(3.6,4.7),slope.at(3.6,10.5)],undefined,.25,.13)
  assert.ok(blocks(...slope.at(3.6,11.59),36.66,.22,1.8))
})

test('A09 Mediheal corner shrubs, stair garden and the two sides of the porch',()=>{
  const {front,back,start,end}=mediHedge
  for(const u of [start+.1,end-.1]){
    assert.ok(blocks(...slope.at(u,(front+back)/2),35,.1,1.8))
  }
  const {lampU,lampV}=stairGarden
  assert.ok(blocks(...slope.at(lampU,lampV),35.9,.22,1.8))
  for(const v of [3.54,5.65])roundtrip([slope.at(13.9,v),slope.at(42,v)],undefined,.14,.13)
  const n=edge(halls[2].ring,2)
  roundtrip([slope.at(13,2),n.at(-1,1.15),n.at(8,1.15)],undefined,.14,.13)
  // The mapped diagonal reaches the building farther down. Keep its
  // original alignment up to the turn just before the uphill column.
  roundtrip([[-871.7,437.3],[-865.94,448.13],slope.at(20,3.54)],undefined,.14,.13)
})

test('Hana A side landing connects the glass doors with the upper path',async()=>{
  const {hanaEntry,hanaLevel,hanaCycles,hanaTread}=await server.ssrLoadModule('/src/ku-sci-b-layout.ts')
  const floor=(x,z)=>geo.meshHeight(x,z)
  const {level,rise,count}=hanaEntry
  for(let i=0;i<count;i++)assert.ok(Math.abs(hanaLevel(hanaTread(i)+.04,1,floor)-level-rise*(i+1))<.001)
  // Turn inwards above the last step to pass the tree at (14.6,1.76).
  for(const v of [.5,1.9])roundtrip([east.at(-1.5,v),east.at(13.94,v),east.at(14.03,.9),east.at(18,.9)],undefined,.235,.125)
  for(const u of [3.4,5.87,8.1]){
    roundtrip([east.at(u,1.9),east.at(u,-2.81)],undefined,.05,.125)
    assert.ok(blocks(...east.at(u,-3.12),level,.22,1.8))
  }
  assert.ok(blocks(...east.at(11.8,-.09),39.5,.22,1.8))
  for(const bike of hanaCycles){
    const h=d=>{const [s,t]=lane.local(...bike.at(d));return apronLevel(s,t,floor)}
    assert.ok(blocks(...bike.at(0),38,.22,1.8))
    assert.ok(Math.abs(h(.45)-h(-.43))<.06,'wheel height difference')
  }
})

test('Hana approach keeps the crossing level and joins both deck verges',()=>{
  const terrain=(x,z)=>geo.meshHeight(x,z)
  assert.ok(Math.abs(apronLevel(7,parapet,terrain)-terrain(...lane.at(7,parapet))-.08)<.001)
  for(const u of [4.4,5.3,6.17,7,8,10]){
    const left=at(lane.at(u,-.45),38),right=at(lane.at(u,2.08),38)
    assert.ok(left&&right&&Math.abs(left.y-right.y)<.1,'crossfall '+u)
  }
  for(const v of [-.45,.54,1.72])roundtrip([lane.at(-.3,v),lane.at(12.1,v)],38,.16,.13)
})

test('B08 and B09 keep the ramp approach and both parking aisles clear around the beds',()=>{
  const a=stairs[2].a
  for(const [u,v] of [[52,1.77],[12.1,1.99],[30.83,5.9],[47.89,5.9],[58,16],[61.8,16.5],[62,18]])
    assert.ok(blocks(...a.at(u,v),36,.1,1.8),[u,v].join(','))
  roundtrip([a.at(72,7.36),a.at(48,7.36)])
  roundtrip([a.at(70,10.8),a.at(12,10.8)])
  roundtrip([a.at(48,2.52),a.at(72,2.52)])
  roundtrip([lab.at(29,15),lab.at(22.93,15)])
  roundtrip([lab.at(15,21.32),lab.at(23.75,21.32)])
})

test('B08 landscaped fork leaves road 90 and both links to the square open',()=>{
  for(const [u,v] of [[35.85,20.08],[41.3,16.55],[51,20.5],[54,14.8],[49,33.1]])
    assert.ok(blocks(...lab.at(u,v),36,.14,1.8),[u,v].join(','))
  for(const shift of [-.55,.55])roundtrip([lab.at(36.93,21.63+shift),lab.at(56,22.01+shift)])
  roundtrip([lab.at(23.7,26.6),lab.at(56.7,26.9),lab.at(62.3,26.9)])
  roundtrip([lab.at(60.9,19.3),lab.at(56.7,26.9),lab.at(56.5,41.6)])
  roundtrip([lab.at(35.86,22.87),lab.at(44,23.6),lab.at(54.8,23.9)])
  roundtrip([lab.at(33,17),lab.at(40,15),lab.at(54,11.2)])
})
