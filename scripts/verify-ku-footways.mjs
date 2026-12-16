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
const byId=id=>geo.footFlights.get(data.roads[Object.keys(data.roadSources).find(k=>data.roadSources[k][0]===id)])

test('서관 목재 계단의 방향과 난간, 구 교환실 전용 계단 보존',()=>{
  assert.equal(byId('792411487'),undefined)
  for(const id of ['875533627','875533628']){
    const rail=id==='875533627'
    const flights=byId(id)
    for(const f of flights){
      assert.equal(f.tags.surface,'wood')
      assert.equal(f.y(0)>f.y(1),rail)
      assert.equal(f.rails.length,rail?2:0)
      for(const u of f.rails)assert.ok(geo.hitsBuilding(...f.at(.5,u),f.height(.5),.22,1.8))
    }
  }
  assert.ok(byId('909550016'))
  assert.ok(byId('392740612'))
})

test('지형 절개면과 계단 모서리, 보행 높이가 일치한다',()=>{
  let steps=0
  for(const [road,flights] of geo.footFlights){
    const id=data.roadSources[data.roads.indexOf(road)][0]
    let last
    for(const f of flights){
      for(let i=0;i<f.edges.length-1;i++){
        const t=(f.edges[i]+f.edges[i+1])/2
        const y=f.y(i)
        if(last!==undefined)assert.ok(Math.abs(y-last)<.225,id)
        last=y
        steps++
        for(const u of [-.45,0,.45]){
          const [x,z]=f.at(t,u)
          assert.ok(f.planes.every(([a,b,c])=>a*x+b*z>=c),id)
          assert.ok(Math.abs(geo.surfaceHeight(x,z,y)-y)<1e-5,id)
        }
      }
    }
  }
  console.log(geo.footFlights.size,'ways',steps,'tread surfaces')
})

test('모든 자동 계단을 실제 가로등과 충돌체를 포함해 양방향 이동',()=>{
  for(const [road,flights] of geo.footFlights){
    const id=data.roadSources[data.roads.indexOf(road)][0]
    const path=[flights[0].at(0,0),...flights.map(f=>f.at(1,0))]
    for(const points of [path,[...path].reverse()]){
      const start=points[0]
      let pose=motion.place(...start,geo.meshHeight(...start),0,'walk')
      assert.ok(pose,id)
      for(let j=1;j<points.length;j++){
        const [x,z]=points[j-1],dx=points[j][0]-x,dz=points[j][1]-z
        const angle=Math.atan2(dx,dz),length=Math.hypot(dx,dz),n=Math.ceil(length/.06)
        for(let k=1;k<=n;k++){
          const next=motion.move({...pose,angle},length/n,0,'walk')
          assert.ok(Math.hypot(next.x-x-dx*k/n,next.z-z-dz*k/n)<.09,id)
          assert.ok(Math.abs(next.y-pose.y)<.38,id)
          pose=next
        }
      }
    }
  }
})

test('백주년기념관 맞은편 계단은 두 난간이 있는 목재 데크로 연결된다',()=>{
  const flights=byId('787353488')
  assert.ok(flights?.length)
  for(const f of flights){
    assert.equal(f.tags.surface,'wood')
    assert.equal(f.rails.length,2)
    assert.ok(f.height(1)>=f.height(0))
  }
})

test('목재 계단참은 연석과 나란하고 벤치 옆으로 진입할 수 있다',async()=>{
  const {campusLocal,campusWorld}=await server.ssrLoadModule('/src/ku-campus-layout.ts')
  const {lawnCheekBlocks,timberSeat}=await server.ssrLoadModule('/src/ku-main-hall-lawn-layout.ts')
  const f=byId('787353488')[0]
  assert.ok(f.edges[1]*f.length>2.5)
  for(const u of [-f.half,0,f.half]){
    const p=f.at(0,u)
    assert.ok(Math.abs(campusLocal(...p)[1]-135.85)<1e-6)
    assert.ok(Math.abs(f.local(...p).u-u)<1e-6)
  }
  assert.ok(lawnCheekBlocks(...campusWorld(timberSeat.u,timberSeat.v),.27))
  for(let i=0;i<=20;i++)assert.ok(!lawnCheekBlocks(...f.at(f.edges[1]*i/20,0),.27))
})
