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
const {world,stairXY,flights,posts,replaces}=await server.ssrLoadModule('/src/ku-sci-d-layout.ts')
const at=([x,z])=>motion.place(x,z,geo.rawHeight(x,z),0,'walk')
function walk(points){
  let pos=at(points[0])
  assert.ok(pos,'start '+points[0])
  for(const [x,z] of points.slice(1)){
    const {x:a,z:b}=pos,angle=Math.atan2(x-a,z-b)
    const n=Math.ceil(Math.hypot(x-a,z-b)/.21)
    for(let i=1;i<=n;i++){
      const next=motion.move({...pos,angle},Math.hypot(x-a,z-b)/n,0,'walk')
      assert.ok(!next.blocked&&Math.hypot(next.x-a-(x-a)*i/n,next.z-b-(z-b)*i/n)<1e-4,
        'stopped at '+[next.x,next.z,next.y]+' toward '+[x,z])
      assert.ok(Math.abs(next.y-pos.y)<.45,'height '+[pos.y,next.y,next.x,next.z])
      pos=next
    }
  }
}
const uv=points=>points.map(p=>world(...p))
const both=(name,path)=>test(name,()=>{walk([...path,...path.slice(0,-1).reverse()])})
test('retire only surveyed footprints',()=>{
  assert.deepEqual(data.buildings.flatMap((b,i)=>replaces(b)?[i]:[]),[24,27,45,47,49])
  for(const name of ['안암변전소','환경실험관','제2실험관'])assert.ok(geo.data.buildings.some(b=>b[4]===name))
  for(const p of [...posts,[12,40],[24,8],[83,-6]])assert.ok(!at(world(...p)),'solid '+p)
})
both('AD → D03 → D04 → D05 → D09 → east',[[-706,490],[-704,528],[-695,560],[-675,581],[-668,596],[-640,652],[-636,672]])
both('D03 stair to Woojung',uv([[-1,-35],[1,-27],[5,-25.6],[9.5,-26.7],[9.5,-37],[19,-37],[23,-24.5],[42,-10],[70,-6]]))
both('D04 to Future and Woojung',uv([[-11.68,-3.45],[-7,-5.8],[-4,-5.8],[21,-5],[21,-.6],[21,-4],[36,-6],[70,-6]]))
both('Jung portico',uv([[-6.62,29.95],[-7.6,41],[-4,41],[7.8,41]]))
both('Jung south ramp',uv([[-8,48],[2.2,48],[2.2,43],[7,43]]))
both('outer road',[[-588.91,482.21],[-586.72,557.24],[-586,593]])
for(const f of flights)both('treads '+[f.u,f.left],uv([f.u-.2,f.end+.2].map(t=>stairXY(f,t,(f.left+f.right)/2))))

test('street geometry stays finite including metal lettering',async()=>{
  const {GeometryBatch}=await server.ssrLoadModule('/src/meshes.ts')
  const {zone}=await server.ssrLoadModule('/src/ku-sci-d.ts')
  const batch=new GeometryBatch()
  let paving=0
  zone.draw({geo,tile:(x,z)=>{assert.ok(Number.isFinite(x+z));return batch},pave:(_,points)=>{
    assert.ok(points.flat().every(Number.isFinite))
    paving++
  }})
  assert.ok(batch.positions.length>10000&&paving>50)
  for(const key of ['positions','pigments','meters','normals','details'])assert.ok(batch[key].every(Number.isFinite),key)
})
test('rails and walls reject placement and entrance glazing stops movement',async()=>{
  const {rails,edges}=await server.ssrLoadModule('/src/ku-sci-d-verge.ts')
  for(const [a,b] of [...rails,...edges]){
    assert.equal(at([(a[0]+b[0])/2,(a[1]+b[1])/2]),undefined)
  }
  for(const [start,target] of [[[7,41],[9,41]],[[21,-1.1],[21,1]],[[69,-6],[72,-6]]]){
    const p=at(world(...start)),[x,z]=world(...target)
    assert.ok(p)
    assert.ok(motion.move({...p,angle:Math.atan2(x-p.x,z-p.z)},Math.hypot(x-p.x,z-p.z),0,'walk').blocked)
  }
})

both('D01 garden spine → upper Woojung entrance',[[-706.25,486.26],[-703,488.6],[-694,490.58],[-689,490.16],[-683,493],[-663,504],[-641,509],world(70,-6)])
both('one continuous visit including stair detours',[
  [-715.18,481.85],[-706,490],[-704,528],...uv([[1,-27],[5,-25.6],[9.5,-26.7],[9.5,-37],[19,-37],[23,-24.5],[42,-10],[70,-6],[35,-5],[21,-5],[21,-.6],[21,-5],[-4,-5.8],[-7,-5.8]]),
  [-695,560],[-675,581],...uv([[-7.6,41],[-4,41],[7.8,41],[3,43],[2.2,43],[2.2,48],[-8,48]]),
  [-661.4,609.2],[-652.6,628.7],[-640,652],[-636,672],
])
both('laboratory entrance apron',[[-674,585],[-675.5,590],[-675.9,595],[-678.2,597.9]])
test('return after leaving zone retains the same floors and walls',()=>{
  const lines=JSON.parse(readFileSync('docs/ku-science/views.json')).filter(v=>v.zone==='D')
  const poses=()=>lines.map(({camera})=>at(camera))
  const first=poses()
  assert.ok(first.every(Boolean))
  assert.ok(at([-719,399]))
  assert.deepEqual(poses(),first)
})

test('each flight has one deck at the height used by motion',async()=>{
  const {GeometryBatch}=await server.ssrLoadModule('/src/meshes.ts')
  const {drawCourt}=await server.ssrLoadModule('/src/ku-sci-d-ground.ts')
  const batch=new GeometryBatch()
  drawCourt({geo,tile:()=>batch})
  assert.equal(flights.reduce((total,f)=>total+f.n,0),67)
  const p=batch.positions,idx=batch.indices
  for(const f of flights)for(let k=0;k<f.n;k++){
    const [x,z]=world(...stairXY(f,f.u+(k+.37)*(f.end-f.u)/f.n,f.left+.46*(f.right-f.left)))
    const hits=[]
    for(let i=0;i<idx.length;i+=3){
      const a=idx[i]*3,b=idx[i+1]*3,c=idx[i+2]*3
      const dx=p[b]-p[a],dz=p[b+2]-p[a+2],ex=p[c]-p[a],ez=p[c+2]-p[a+2]
      const det=dx*ez-dz*ex
      if(Math.abs(det)<1e-8)continue
      const s=((x-p[a])*ez-(z-p[a+2])*ex)/det,t=(dx*(z-p[a+2])-dz*(x-p[a]))/det
      if(s>=0&&t>=0&&s+t<=1)hits.push(p[a+1]*(1-s-t)+p[b+1]*s+p[c+1]*t)
    }
    assert.equal(hits.length,1,'floor count '+[x,z])
    assert.ok(Math.abs(hits[0]-at([x,z]).y)<.002,'floor mismatch '+[x,z])
  }
})

const eastWalk=data.roads[674][6]
both('laboratory-side pavement to DF-east',Array.from({length:eastWalk.length/2},(_,i)=>eastWalk.slice(2*i,2*i+2)))

test('courtyard furniture, bollards, utility poles and lab screen are solid',async()=>{
  const {exitStops,exitSign,linePoles,stairStops,labScreen}=await server.ssrLoadModule('/src/ku-sci-d-verge.ts')
  const [[x,z],[a,b]]=labScreen
  for(const p of [...exitStops,exitSign,...linePoles,...uv(stairStops),world(6,-31),[(x+a)/2,(z+b)/2]]){
    assert.equal(at(p),undefined,'walk through fixture '+p)
  }
})

test('court openings leave the road and both longitudinal markings intact',async()=>{
  const {avenue}=await server.ssrLoadModule('/src/ku-sci-d-verge.ts')
  const {local,inCourt}=await server.ssrLoadModule('/src/ku-sci-d-layout.ts')
  for(const [i,a] of avenue.slice(1).entries()){
    const b=avenue[i]
    for(const offset of [-2.97,0,2.97,3.25])for(let j=0;j<=32;j++){
      const sample=k=>(a[k]+offset*a[k+2])*j/32+(b[k]+offset*b[k+2])*(1-j/32)
      assert.ok(!inCourt(...local(sample(0),sample(1))),'clipped segment '+[i,offset,j])
    }
  }
})

both('22-gil centerline between the four links',[[-594,380.1],[-593.8,391.4],[-593.8,402.7],[-589.67,495.95598],[-588.4,598.6],[-587.7,657.3],[-587.5,673.7]])
both('22-gil west detour',[[-594,380.1],[-593.8,391.4],[-593.8,403],[-589.67,496],[-588.6,545],[-590,558],[-590,586],[-588.4,598.6],[-587.5,673.7]])
both('24-gil north branch',[[-545.6,407.2],[-550.6,403.7],[-553.6,403.2],[-593.8,402.7]])
both('middle hill',[[-589.67,495.95598],[-547.1,495.36],[-542.9,492.8]])
both('26-gil turn',[[-539.4,597.2],[-542.7,597.3],[-588.4,598.6]])
both('garage spur',[[-587.7,657.3],[-567.1,657.8]])
test('22-gil recessed parking keeps its rear wall and entrance pier',async()=>{
  const {infillLots}=await server.ssrLoadModule('/src/chamsari-infill-layout.ts')
  const bays=infillLots.filter(l=>l.parking)
  assert.equal(bays.length,3)
  for(const {point,frame,lobby,base} of bays){
    const u=frame.width*.6
    walk([point(u,-1.65),point(u,lobby-.65),point(u,-1.65)])
    assert.equal(at(point(u,2)).y,base)
    assert.equal(at(point(u,lobby)),undefined)
    assert.equal(at(point(1,.1)),undefined)
  }
})
test('22-gil south parking row leaves the uphill route open',async()=>{
  const {hillCars}=await server.ssrLoadModule('/src/chamsari-hill.ts')
  const row=hillCars.filter(c=>c.z>620)
  assert.equal(row.length,5)
  for(const c of row)assert.equal(at([c.x,c.z]),undefined)
  walk([[-585.82,644.26],[-585.83,624.58],[-585.81,619.39],[-585.82,644.26]])
})
