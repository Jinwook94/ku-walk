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
const at=([x,z],mode='walk',angle=0)=>motion.place(x,z,geo.rawHeight(x,z),angle,mode)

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

const entry=[[-536.7,677.6],[-539.3,677.6],[-541.7,677.7],[-557.1,677.5],[-565.4,677],[-580.3,675.4],[-587.5,673.7],[-613.7,666.1]]
roundTrip('CU ↔ 동문 ↔ 노벨광장 보도',[...entry,[-624.6,672.1],[-651.5,686.9],[-661,692.1],[-664.4,692.8]])
roundTrip('CU ↔ 동문 ↔ 노벨광장 차도',[...entry,[-634.9,666.8],[-635.3,669.7],[-636.1,672.3],[-638.3,674.6],[-651.6,683.9],[-661.9,690.9],[-664.4,692.8]])
roundTrip('22길 교차로 남북',[[-587.7,657.3],[-587.5,673.7],[-587.7,679.3],[-593.3,700.9]])
test('동문 코너와 변전소 철문은 막고 점자블록 보행선은 연다',()=>{
  const hit=(x,z)=>geo.hitsBuilding(x,z,geo.rawHeight(x,z),.2,1.8)
  assert.ok(hit(-601,676))
  assert.ok(hit(-593,663))
  assert.equal(hit(-600,670),false)
})

const {nearEastNotices,eastFence,eastNotices}=await server.ssrLoadModule('/src/ku-sci-f-layout.ts')
test('동문 게시판 앞에서만 열람하고 계단과 주차 차량은 통과하지 않는다',()=>{
  const hit=(x,z)=>geo.hitsBuilding(x,z,geo.rawHeight(x,z),.2,1.8)
  for(const start of eastNotices){
    const point=d=>eastFence[0].at(start+3.5,d)
    assert.ok(hit(...point(-.4)))
    assert.ok(!hit(...point(-2)))
    assert.ok(nearEastNotices(...point(-2)))
    assert.ok(!nearEastNotices(...point(1)))
    assert.ok(!nearEastNotices(...point(-7)))
  }
  for(const p of [[-557.4,683],[-562.2,684],[-592.5,679]])assert.ok(hit(...p))
  for(const p of [[-568.8,682.3],[-560,683],[-590,678]])assert.ok(!hit(...p))
})
roundTrip('야구장 앞 ↔ 동문 게시판',[[-560,680],[-581,677],[-590,673],[-600,668.4],[-606,666.5]])
