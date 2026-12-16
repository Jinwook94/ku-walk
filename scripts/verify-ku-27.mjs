import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {createServer} from 'vite'

test('Political gate north lane and both west turns are walkable in both directions',async t=>{
  const server=await createServer({configFile:false,optimizeDeps:{noDiscovery:true},
    server:{middlewareMode:true,ws:false,watch:null},appType:'custom'})
  t.after(()=>server.close())
  const {Geography}=await server.ssrLoadModule('/src/geo.ts')
  const {StreetMotion}=await server.ssrLoadModule('/src/street-motion.ts')
  const geo=new Geography(JSON.parse(readFileSync(new URL('../public/world/korea-university.json',import.meta.url))))
  const motion=new StreetMotion(geo,[])
  function walk(points){
    const [x,z]=points[0]
    let pose={x,z,y:geo.meshHeight(x,z),angle:0}
    for(const [px,pz] of [...points.slice(1),...points.slice(0,-1).reverse()]){
      const length=Math.hypot(px-pose.x,pz-pose.z),n=Math.ceil(length/.23)
      const angle=Math.atan2(px-pose.x,pz-pose.z)
      for(let i=0;i<n;i++){
        pose=motion.move({...pose,angle},length/n,0,'walk')
        assert.ok(!pose.blocked,JSON.stringify({pose,px,pz}))
      }
      assert.ok(Math.hypot(px-pose.x,pz-pose.z)<.04,JSON.stringify({pose,px,pz}))
    }
  }
  walk([[-504.54,314.36],[-506.03,301.05],[-508.95,269.74],[-508.95,255],[-508.95,172],[-511.6,161],[-538,160.37]])
  walk([[-508.95,255],[-537,258.79],[-545.9,260.11],[-553.1,261.9]])
  walk([[-508.95,255],[-497.24,255.95],[-490,248.5]])
  const {anamObservations}=await server.ssrLoadModule('/src/anam-places.ts')
  for(const key of ['gate-road', 'lane-text', 'lane-iron', 'lane-speed', 'lane-arrow', 'lane-cut', 'lane-cover', 'lane-arc', 'lane-fan','twentyfive', 'pork', 'flue', 'mom-up', 'pork-down', 'dongne', 'dongne-down','cutlet','down','shabu', 'hotpot', 'copier', 'katsu', 'quan', 'court', 'ascent', 'rose','print','tow','shutter','ivory','jeong','arch','boseong','curved','striped','laundry','machines','tiger','hanlim','hill','flower','blooms','tea','passage','nabi-stair','yong-stair','biya','waffle-join','classic','tower','casa','waffle','banh','hug','rice','market','milk','cheolnam','east','hyoidang','rugo']){
    const [x,z]=anamObservations['ku-27-'+key].camera
    assert.ok(!geo.hitsBuilding(x,z,geo.meshHeight(x,z),.25,1.8),key)
  }
  const {rooms27,units27,replaces27Frontage}=await server.ssrLoadModule('/src/ku-27-layout.ts')
  assert.deepEqual(geo.data.storefronts.filter(s=>replaces27Frontage(s[0],s[1],s[7])).map(s=>s[7]).sort(),
    ['동동냉면돈까스','백호카츠','비야','세븐성북고대원룸점'])
  assert.equal(new Set(units27.map(u=>u.front.name)).size,units27.length)
  assert.equal([...rooms27.values()].filter(r=>r.plan.diagonalDoor).length,2)
  const block=await server.ssrLoadModule('/src/ku-27-mom-layout.ts')
  for(const {x,z,ax,az,plan,name,base} of rooms27.values()){
    if(name.endsWith('천라쿵푸 마라탕')||name.endsWith('짜오차이족발덮밥'))continue
    if(plan.recesses){
      for(const bay of plan.recesses){
        const u=(bay.left+bay.right)/2
        const point=d=>[x+ax*u+az*d,z+az*u-ax*d]
        walk([point(-1.38),point(.4),point(bay.depth-.48)])
        assert.ok(geo.hitsBuilding(...point(bay.depth+.09),base+bay.floor,.22,1.8))
      }
      continue
    }
    if(plan.diagonalDoor){
      const {width,cut}=plan.diagonalDoor
      const corner=(s,t=0)=>{
        const u=width-cut/2+(t-s)*Math.SQRT1_2,d=cut/2+(t+s)*Math.SQRT1_2
        return [x+ax*u+az*d,z+az*u-ax*d]
      }
      const local=(u,d)=>[x+ax*u+az*d,z+az*u-ax*d]
      const aisle=name.endsWith('7-ELEVEN')
        ? [local(6.29,3.48),local(1.85,3.48),local(6.29,3.48),local(6.29,5.77),local(2.75,5.77)]
        : [local(2.2,2.89),local(2.2,1.19)]
      walk([corner(-4.45),corner(0),corner(2.5),...aisle])
      for(const {left,right,near,far} of plan.obstacles){
        const [a,b]=local((left+right)/2,(near+far)/2)
        assert.ok(geo.hitsBuilding(a,b,base,.22,1.8),name+' fixture '+[a,b])
      }
      for(const offset of [-1.05,1.05]){
        const [a,b]=corner(.02,offset)
        assert.ok(geo.hitsBuilding(a,b,geo.meshHeight(a,b),.22,1.8))
      }
      continue
    }
    const u=(plan.doorLeft+plan.doorRight)/2
    const point=d=>[x+ax*u+az*d,z+az*u-ax*d]
    if(name.endsWith('동네')){
      for(let j=0;j<block.dongSteps;j++){
        const pos=point(block.dongStart+(j+.5)*block.dongRun)
        const prev=block.dongBase-j*block.rise25
        assert.ok(Math.abs(geo.walkHeight(...pos,prev)-prev+block.rise25)<.001)
      }
      walk([point(-1.57),point(5.407),[x+ax*2.421+az*5.407,z+az*2.421-ax*5.407],[x+ax*2.421+az*8.88,z+az*2.421-ax*8.88]])
      continue
    }
    if(name.endsWith('QUAN BUI')){
      walk([point(-1.53),point(5.39),[x+5.39,z+2.57],[x+11.237,z+2.57]])
      continue
    }
    try{walk([point(-1.38),point(.42),point(Math.max(1.2,plan.depth-2.6))])}
    catch(e){throw new Error(name+' '+e.message)}
  }
  walk([[-543.29,161.57],[-543.29,168.13],[-549.23,168.13]])
  assert.ok(geo.hitsBuilding(-545.53,165.9,30.02,.21,1.8))
  // Leave the alley through the same waffle shop's Gaeunsa-gil door.
  walk([[-540.13,160.84],[-540.13,154.66],[-543.66,154.66],[-543.66,144.9],[-548.81,144.9]])
  // Reach the small waffle counter directly from the westbound alley. The
  // neighboring shutter, stair jamb and rear counter aren't walking lanes.
  walk([[-532.18,258.18],[-536.12,258.76],[-536.12,255.18]])
  for(const [x,z] of [[-536.12,254.58],[-534.22,256.4],[-528.22,262.91]]){
    assert.ok(geo.hitsBuilding(x,z,geo.meshHeight(x,z),.22,1.8),[x,z].join(','))
  }
  // Walk tests don't build the utility geometry. Check every span too.
  const {anamUtilities}=await server.ssrLoadModule('/src/anam-utilities.ts')
  let wireQuads=0
  anamUtilities({quad(a,b,c,d,_color,normal,kind){
    if(kind===6)wireQuads++
    for(const v of [a,b,c,d,normal])assert.ok(v.every(Number.isFinite))
  }},geo,()=>{})
  assert.ok(wireQuads>0)
  const {shops27,forecourt27,bollards27,quanEnd,quanSteps,quanTread,quanStart,quanRise,quanFloor}=await server.ssrLoadModule('/src/ku-27-dining-layout.ts')
  for(const [name,{fixtures}] of Object.entries(shops27)){
    const {front:f}=units27.find(u=>u.label===name)
    const local=(u,d)=>[f.x+f.az*d,f.z+f.az*u]
    if(name==='QUAN BUI'){
      for(let j=0;j<quanSteps;j++){
        const v=f.base-j*quanRise
        const p=local(3.865,quanStart+(j+.5)*quanTread)
        assert.ok(Math.abs(geo.walkHeight(...p,v)-(v-quanRise))<.002)
      }
      assert.ok(Math.abs(geo.walkHeight(...local(3.865,quanEnd+.4),quanFloor)-quanFloor)<.002)
    }
    for(const [l,r,a,b] of fixtures){
      assert.ok(geo.hitsBuilding(...local((l+r)/2,(a+b)/2),f.base+(f.plan.basement?.floorAt((l+r)/2,(a+b)/2)??0),.21,1.8),name)
    }
    for(const [label,l,r,a,b] of forecourt27)if(label===name){
      assert.ok(geo.hitsBuilding(...local((l+r)/2,(a+b)/2),f.base+(f.plan.basement?.floorAt((l+r)/2,(a+b)/2)??0),.21,1.8),name)
    }
    const u=(f.plan.doorLeft+f.plan.doorRight)/2
    walk([local(u,-Math.abs(f.x+509)),local(u,1.16),local(u,5.81)])
  }
  for(const z of bollards27)assert.ok(geo.hitsBuilding(-512.36,z,30.28,.21,1.8))
  walk([[-509,226.35],[-514,226.35],[-520.68,226.35]])
  walk([[-509,221.97],[-504.5,221.97],[-496.8,221.97]])
  const {beds27}=await server.ssrLoadModule('/src/ku-27-layout.ts')
  assert.equal(beds27.length,5)
  for(const {front:f,left,right,depth} of beds27){
    const z=f.z-(left+right)/2
    assert.ok(geo.hitsBuilding(f.x+depth-.15,z,f.base,.21,1.8))
    assert.ok(!geo.hitsBuilding(f.x+depth+.37,z,f.base,.21,1.8))
  }
  walk([[-509,197.36],[-512,197.36],[-516.41,197.36]])
  walk([[-509,210.66],[-515.49,210.66]])
  assert.ok(geo.hitsBuilding(-511.68,195.87,30.23,.21,1.8))
  const hill=await server.ssrLoadModule('/src/ku-27-hill-layout.ts')
  const steak=(u,d)=>[hill.tigerX+d,hill.tigerZ+u]
  walk([steak(7.01,-1.69),steak(7.01,9.29),steak(2.32,9.29)])
  walk([steak(4.36,-1.55),steak(4.36,1.27)])
  walk([[-509,178.62],[-498.22,178.62]])
  for(let j=0;j<hill.tigerSteps;j++){
    const p=steak(7.01,hill.tigerStart+(j+.5)*hill.tigerTread)
    const floor=hill.tigerY-(j+1)*hill.tigerRise
    assert.ok(Math.abs(geo.walkHeight(...p,floor+hill.tigerRise)-floor)<.001)
    assert.ok(!geo.hitsBuilding(...p,floor,.22,1.8))
  }
  for(const [l,r,a,b] of hill.tigerFixtures)assert.ok(geo.hitsBuilding(...steak((l+r)/2,(a+b)/2),hill.tigerFloor,.22,1.8))
  const laundry=(u,d)=>[hill.washX+d,hill.washZ+u]
  walk([laundry(4.84,-2.22),laundry(4.84,4.99),laundry(1.82,4.99),laundry(1.82,1.32)])
  for(const {left,right,near,far} of hill.washEquipment)assert.ok(geo.hitsBuilding(...laundry((left+right)/2,(near+far)/2),hill.washY,.19,1.8))
  for(const [x,z] of [[-511.96,180.34],[-506.04,179.94],[-505.93,175.92],[-504.22,177.21],[-512.64,179.56]]){
    assert.ok(geo.hitsBuilding(x,z,geo.meshHeight(x,z),.22,1.8))
  }
  const {flowerX,flowerZ,flowerY,flowerLanding,flowerCrates}=await server.ssrLoadModule('/src/ku-27-layout.ts')
  const florist=(u,d)=>[flowerX-d,flowerZ-u]
  walk([florist(.91,-2.63),florist(.91,4.18)])
  for(let i=0;i<=flowerLanding.steps;i++){
    const [x,z]=florist(.91,-.2-i*flowerLanding.tread)
    assert.ok(Math.abs(geo.walkHeight(x,z,flowerY)-(flowerY-i*flowerLanding.riser))<.001)
  }
  for(const [a,b,l,r] of flowerCrates)assert.ok(geo.hitsBuilding(...florist((a+b)/2,(l+r)/2),flowerY,.18,1.8))
  assert.ok(geo.hitsBuilding(...florist(-1.15,.18),30.34,.22,1.8))
  const tea=await server.ssrLoadModule('/src/ku-27-tea-layout.ts')
  const local20=(u,d)=>[tea.teaX+d,tea.teaZ+u]
  for(const [u,d] of [[-.42,2.1],[4.64,-.69],[7.68,-.48],[.07,-.36]]){
    const p=local20(u,d)
    assert.ok(geo.hitsBuilding(...p,geo.meshHeight(...p),.21,1.8))
  }
  for(const key of ['nabi','dragon','mom','pork-room','dongne-room']){
    const {camera:[x,z],floor}=anamObservations['ku-27-'+key]
    assert.ok(!geo.hitsBuilding(x,z,floor(),.24,1.8),key)
    assert.equal(geo.walkHeight(x,z,floor()),floor())
  }
  walk([local20(-1.46,-1.58),local20(-1.46,9.23)])
  walk([local20(1.06,-1.58),local20(1.06,5.8),local20(6.25,5.8),local20(6.25,.77)])
  walk([local20(3.33,-2.5),local20(3.33,-.52),local20(2.95,.12),local20(2.95,5.77),local20(3.09,5.77),local20(3.09,9.22),local20(8.16,9.22)])
  for(const [u,dir] of [[1.06,1],[2.95,-1]]){
    for(let j=0;j<tea.teaSteps;j++){
      const p=local20(u,tea.teaFirst+(j+.5)*tea.teaTread),step=dir*tea.teaRiser
      const y=tea.teaBase+(j+1)*step
      assert.ok(Math.abs(geo.walkHeight(...p,y-step)-y)<.001)
      assert.ok(!geo.hitsBuilding(...p,y,.22,1.8))
    }
  }
  assert.equal(tea.nabiRooms.length,10)
  for(const {l,r,near,far,dir} of tea.nabiRooms){
    const u=(l+r)/2,door=dir>0?far:near
    walk([local20(3.07,-2.16),local20(3.07,9.22),local20(u,9.22),local20(u,door-dir*.41)])
    assert.ok(!geo.hitsBuilding(...local20(u,door-dir*.41),tea.nabiFloor,.22,1.8))
    assert.ok(geo.hitsBuilding(...local20(u,door-dir*1.38),tea.nabiFloor,.22,1.8))
  }
  for(const [y,tables] of [[tea.teaBase,tea.cafeTables],[tea.dragonFloor,tea.dragonTables]]){
    for(const spot of tables)assert.ok(geo.hitsBuilding(...local20(...spot),y,.22,1.8))
    assert.ok(!geo.hitsBuilding(...local20(6.25,4.9),y,.22,1.8))
  }
  const ph=await server.ssrLoadModule('/src/ku-27-phoya-layout.ts')
  const bridge=(u,d)=>[ph.bridgeX-d,ph.bridgeZ-u]
  walk([bridge(7.38,-1.47),bridge(7.38,6.29),bridge(4.94,6.29),bridge(4.94,4.91),bridge(2.94,4.91),bridge(2.94,.75)])
  for(let i=0;i<ph.steps;i++){
    const p=bridge(7.38,ph.first+(i+.5)*ph.tread)
    const y=ph.bridgeBase+ph.riser*(i+1)
    assert.ok(Math.abs(geo.walkHeight(...p,y-ph.riser)-y)<.001)
    assert.ok(!geo.hitsBuilding(...p,y,.22,1.8))
  }
  for(const y of [ph.bridgeBase,ph.phoyaFloor]){
    assert.equal(geo.walkHeight(...bridge(2.94,2),y),y)
    for(const p of [...ph.tables,[2,6.08],[9.24,.2]])assert.ok(geo.hitsBuilding(...bridge(...p),y,.22,1.8))
  }
  assert.ok(geo.hitsBuilding(...bridge(2.94,.12),ph.phoyaFloor,.22,1.8))
  const {malaX,malaZ,malaFloor,malaSteps,malaTread,malaFirst,malaRiser,malaBase,malaFixtures}=await server.ssrLoadModule('/src/ku-27-mala-layout.ts')
  const at=(u,d)=>[malaX+u,malaZ-d]
  walk([at(1.43,-2.15),at(1.43,6.55),at(-6.76,6.55),at(-6.76,5.58)])
  for(let j=0;j<malaSteps;j++){
    const [x,z]=at(1.43,malaFirst+(j+.5)*malaTread)
    const expected=malaBase+(j+1)*malaRiser
    assert.ok(Math.abs(geo.walkHeight(x,z,expected-malaRiser)-expected)<.001,'step '+j)
    assert.ok(!geo.hitsBuilding(x,z,expected,.22,1.8),'step '+j)
  }
  for(const [l,r,a,b] of malaFixtures)assert.ok(geo.hitsBuilding(...at((l+r)/2,(a+b)/2),malaFloor,.22,1.8))
  assert.ok(geo.hitsBuilding(...at(.05,4.5),malaFloor,.22,1.8))
  assert.ok(geo.hitsBuilding(...at(-4,6.5),malaBase,.22,1.8))
  const loc25=(u,d)=>[block.x25-d,block.z25-u]
  for(const lane of [block.up25,block.down25]){
    const u=(lane.l+lane.r)/2,upper=lane.dir>0
    const floor=upper?block.momFloor:block.pigFloor
    for(let j=0;j<lane.n;j++){
      const pos=loc25(u,block.start25+(j+.5)*block.run25)
      const prev=block.y25+lane.dir*j*block.rise25
      assert.ok(Math.abs(geo.walkHeight(...pos,prev)-prev-lane.dir*block.rise25)<.001,JSON.stringify({u,j,prev,actual:geo.walkHeight(...pos,prev)}))
    }
    for(const [l,b,n,f] of block.seats25(upper))
      assert.ok(geo.hitsBuilding(...loc25((l+b)/2,(n+f)/2),floor,.22,1.8))
    if(upper)walk([loc25(u,-2.94),loc25(u,5.346),loc25(-1.596,5.346),loc25(-1.596,2.621)])
    else walk([loc25(u,-2.94),loc25(u,6.847),loc25(-1.543,6.847),loc25(-1.543,.831)])
  }
  for(const [l,b,n,f] of block.outside25)assert.ok(geo.hitsBuilding(...loc25((l+b)/2,(n+f)/2),block.y25,.19,1.8))
  // The restaurant now opens south. The east return is a window.
  walk([[-514.91,254.9],[-514.91,250.44],[-514.91,249.36]])
  assert.ok(geo.hitsBuilding(-512.56,250,geo.meshHeight(-512.56,250),.22,1.8))
  for(const [x,z] of [[-511.46,280.74],[-506.35,258.9],[-529.83,261.47],[-530.49,163.73]])
    assert.ok(geo.hitsBuilding(x,z,geo.meshHeight(x,z),.24,1.8))
})

test('27-gil paving follows the three lane bearings and covers stay above the trench',async t=>{
  const server=await createServer({configFile:false,optimizeDeps:{noDiscovery:true},
    server:{middlewareMode:true,ws:false,watch:null},appType:'custom'})
  t.after(()=>server.close())
  const {roadwork27,trench27,covers27}=await server.ssrLoadModule('/src/ku-27-roadwork.ts')
  const {paintUpperLane}=await server.ssrLoadModule('/src/ku-27-paving.ts')
  const {kuNorthLaneBond,kuWestLaneBond,kuLaneCover,kuRoadAsphalt,kuRoadPaint}=
    await server.ssrLoadModule('/src/ku-street-materials.ts')
  const surfaces=[]
  const pave=(points,height,color,kind)=>surfaces.push({points,height,kind})
  paintUpperLane(pave)
  assert.ok(surfaces.some(s=>s.kind===kuNorthLaneBond&&s.points[0][1]===269.74))
  for(const end of [255.41,161.1])assert.ok(surfaces.some(s=>s.kind===kuWestLaneBond&&Math.abs(s.points[0][1]-end)<4))
  const lids=new Set()
  const meshHeight=(x,z)=>30+.04*x-.09*z
  roadwork27({tri:(a,b,c,ink,n,kind,style,uv)=>{
    assert.equal(kind,kuLaneCover)
    lids.add(a[0]+','+a[2])
    for(const [x,y,z] of [a,b,c])assert.ok(Math.abs(y-meshHeight(x,z)-.242)<1e-6)
    assert.equal(uv[0][0],0)
    for(const edge of uv.slice(1))assert.ok(Math.abs(Math.hypot(...edge)-1)<1e-5)
    assert.ok((b[2]-a[2])*(c[0]-a[0])>(b[0]-a[0])*(c[2]-a[2]))
  }},{meshHeight},pave)
  for(const [x,z] of covers27)assert.ok(lids.has(x+','+z))
  const cuts=surfaces.filter(s=>s.kind===kuRoadAsphalt&&s.height===.221)
  assert.equal(cuts.length,trench27.length-1)
  cuts.forEach(({points:[a,b,c,d]},i)=>{
    assert.ok(a[1]>b[1]&&a[0]<d[0]&&b[0]<c[0])
    if(i)assert.deepEqual([a,d],cuts[i-1].points.slice(1,3))
  })
  assert.ok(surfaces.some(s=>s.kind===kuRoadPaint&&s.height===.232))
})
