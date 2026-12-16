import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { createServer } from 'vite'
import { forecourtPoint as point,beds,benches,landing,bannerU,bannerFrames,bannerBase } from '../src/ku-international-layout.ts'
test('International Hall stairs and side ramp reach the glass entry from the road',async context=>{
  const server=await createServer({
    configFile:false,optimizeDeps:{noDiscovery:true},
    server:{middlewareMode:true,ws:false,watch:null},appType:'custom',
  })
  context.after(()=>server.close())
  const {Geography}=await server.ssrLoadModule('/src/geo.ts')
  const {StreetMotion}=await server.ssrLoadModule('/src/street-motion.ts')
  const {streetLamps}=await server.ssrLoadModule('/src/street-lamps.ts')
  const geo=new Geography(JSON.parse(readFileSync(new URL('../public/world/korea-university.json',import.meta.url),'utf8')))
  const motion=new StreetMotion(geo,streetLamps(geo))
  const {anamObservations}=await server.ssrLoadModule('/src/anam-places.ts')
  const blocked=([x,z])=>geo.hitsBuilding(x,z,geo.meshHeight(x,z),.25,1.8)
  for(const suffix of ['','-steps','-garden','-glass']){
    assert.ok(!blocked(anamObservations['ku-international'+suffix].camera),suffix)
  }
  for(const view of ['ku-tiger-walk','ku-international-cloth','ku-international-pines']){
    assert.ok(!blocked(anamObservations[view].camera),view)
  }
  for(const depth of bannerFrames)assert.ok(blocked(point(bannerU,depth)))
  assert.ok(blocked(point(-29,5.6)))
  assert.ok(blocked(point(-17,14.8)))
  for(const d of [7.5,10,13]){
    const [x,z]=point(bannerU,d)
    assert.ok(!geo.hitsBuilding(x,z,geo.meshHeight(x,z),.26,1.8))
    assert.ok(geo.hitsBuilding(x,z,bannerBase-.5,.26,1.8))
  }
  for(const [l,r] of beds)assert.ok(blocked(point((l+r)/2,3.7)))
  for(const u of benches)assert.ok(blocked(point(u,3.61)))
  for(const d of [3.02,4.29])assert.ok(blocked(point(4,d)))
  function follow(route){
    const [x,z]=point(...route[0])
    let pose={x,z,angle:0,y:geo.meshHeight(x,z)}
    for(const [u,d] of [...route.slice(1),...route.slice(0,-1).reverse()]){
      const [tx,tz]=point(u,d)
      const angle=Math.atan2(tx-pose.x,tz-pose.z),distance=Math.hypot(tx-pose.x,tz-pose.z)
      const arrival=motion.move({...pose,angle},distance,0,'walk')
      assert.ok(!arrival.blocked && Math.hypot(arrival.x-tx,arrival.z-tz)<.03,JSON.stringify({u,d,arrival}))
      if(d<2)assert.ok(Math.abs(arrival.y-landing)<.03)
      pose=arrival
    }
  }
  follow([[-1,8],[-1,1]])
  follow([[7.3,7],[7.3,3.6],[0,3.6],[0,1]])
  follow([[-17,5.55],[17,5.55]])
  follow([[-39,10],[-12,10],[5,9]])
  for(const d of [6.55,13.37])follow([[-32,d],[-13,d]])
})

test('International Hall glass and door panes face the street beyond the stone backing',async context=>{
  const server=await createServer({
    configFile:false,optimizeDeps:{noDiscovery:true},
    server:{middlewareMode:true,ws:false,watch:null},appType:'custom',
  })
  context.after(()=>server.close())
  const {Wall}=await server.ssrLoadModule('/src/gwanak-facades.ts')
  const {internationalFront}=await server.ssrLoadModule('/src/ku-international-front.ts')
  const [x,z]=point(0,0),[tx,tz]=point(0,1)
  const normal=[tx-x,0,tz-z]
  let doors=0,windows=0
  const batch={
    tri(){},
    quad(a,b,c,d,color,n,kind){
      if(kind!==22)return
      const depth=(a[0]-x)*normal[0]+(a[2]-z)*normal[2]
      assert.ok(depth>0,'glass was hidden behind the stone')
      if(a[1]<landing+.05 && depth>.24)doors++
      if(a[1]>landing+3 && depth>.18)windows++
    },
  }
  const front=new Wall(batch,[-423.7,36,202.6],[-396.6,36,170.5],normal,20)
  internationalFront(batch,front,56.25,{meshHeight:()=>36.11,data:{}})
  assert.equal(doors,6)
  assert.ok(windows>=3*28*3)
})
