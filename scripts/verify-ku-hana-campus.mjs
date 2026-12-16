import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {createServer} from 'vite'
import {hanaPlazaPoint as point} from '../src/ku-hana-plaza-layout.ts'

test('Hana Plaza campus vestibule opens above the separate GS25 floor', async context=>{
  const server=await createServer({configFile:false,optimizeDeps:{noDiscovery:true},
    server:{middlewareMode:true,ws:false,watch:null},appType:'custom'})
  context.after(()=>server.close())
  const {Geography}=await server.ssrLoadModule('/src/geo.ts')
  const {StreetMotion}=await server.ssrLoadModule('/src/street-motion.ts')
  const {streetLamps}=await server.ssrLoadModule('/src/street-lamps.ts')
  const {hanaRearFloor,hanaGsBase,hanaRearTread,hanaCampusBoard,hanaGsWall,hanaRearPortal,hanaGsBankStairs:stairs}=
    await server.ssrLoadModule('/src/ku-hana-gs-layout.ts')
  const geo=new Geography(JSON.parse(readFileSync(new URL('../public/world/korea-university.json',import.meta.url),'utf8')))
  const motion=new StreetMotion(geo,streetLamps(geo))
  const terrain=(x,z)=>geo.meshHeight(x,z)
  const floor=hanaRearFloor(terrain),lower=hanaGsBase(terrain)
  const u=7.96
  const start=point(u,-17.35)
  let pose=motion.place(...start,terrain(...start),0,'walk')
  assert.ok(pose)
  const go=d=>{
    const [x,z]=point(u,d)
    const angle=Math.atan2(x-pose.x,z-pose.z),length=Math.hypot(x-pose.x,z-pose.z)
    const count=Math.ceil(length/.09)
    for(let i=0;i<count;i++) pose=motion.move({...pose,angle},length/count,0,'walk')
    assert.ok(Math.hypot(x-pose.x,z-pose.z)<.03,`missed d=${d} at ${pose.x},${pose.z}, y=${pose.y}`)
  }
  for(let i=0;i<stairs.treads;i++) {
    go(stairs.bottom+(i+.5)*(stairs.top-stairs.bottom)/stairs.treads)
    assert.ok(Math.abs(pose.y-hanaRearTread(i,terrain))<.02)
  }
  go(hanaGsWall+1.82)
  assert.ok(Math.abs(pose.y-floor)<.02)
  const hit=(x,d,y)=>geo.hitsBuilding(...point(x,d),y,.21,1.76)
  assert.ok(hit(hanaRearPortal.left+.35,hanaGsWall,floor))
  assert.ok(hit(u,hanaGsWall+hanaRearPortal.depth-.03,floor))
  // Same horizontal position, clear corridor above the basement shelving.
  assert.ok(hit(8.47,-7.80,lower))
  assert.equal(hit(8.47,-7.80,floor),false)
  assert.ok(hit(hanaCampusBoard.u,hanaCampusBoard.d,terrain(...point(hanaCampusBoard.u,hanaCampusBoard.d))))
  assert.equal(hit(u,hanaGsWall,lower),true)
  go(-17.35)
})
