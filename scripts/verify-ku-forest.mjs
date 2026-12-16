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
const {westHallPoint,westRearSteps:s,westHallShop}=await server.ssrLoadModule('/src/ku-liberal-arts-layout.ts')
const {forestPoint,forestLength,forestGrade,poemCenter,forestTrees}=await server.ssrLoadModule('/src/ku-forest-layout.ts')
test('다람쥐길 양방향 보행과 노면 높이',()=>{
  const path=Array.from({length:104},(_,i)=>forestPoint(i*forestLength/103,0))
  for(let i=1;i<103;i++)assert.ok(Math.abs(geo.surfaceHeight(...path[i],forestGrade(i*forestLength/103))-forestGrade(i*forestLength/103))<.3,'height '+i)
  for(const points of [path,[...path].reverse()]){
    const start=points[0]
    let pose=motion.place(...start,geo.meshHeight(...start),0,'walk')
    assert.ok(pose)
    for(let j=1;j<points.length;j++){
      const [x,z]=points[j-1],dx=points[j][0]-x,dz=points[j][1]-z
      const angle=Math.atan2(dx,dz),length=Math.hypot(dx,dz),n=Math.ceil(length/.06)
      for(let k=1;k<=n;k++){
        const next=motion.move({...pose,angle},length/n,0,'walk')
        assert.ok(Math.hypot(next.x-x-dx*k/n,next.z-z-dz*k/n)<.09,String(j))
        assert.ok(Math.abs(next.y-pose.y)<.38,String(j))
        pose=next
      }
    }
  }
})

test('서관 후문 네 단과 상부 참, 시비 받침 충돌, 중정 상점 제외',()=>{
  const at=d=>westHallPoint(s.center,s.face-d)
  const h=geo.meshHeight(...at(1+s.run*s.count))
  for(let i=0;i<s.count;i++){
    const a=at(1+(i+.5)*s.run)
    assert.ok(Math.abs(geo.surfaceHeight(...a,h)-(h+(s.count-i)*s.rise))<.001)
  }
  assert.ok(Math.abs(geo.surfaceHeight(...at(.65),h)-(h+s.count*s.rise))<.001)
  assert.ok(geo.hitsBuilding(...poemCenter,geo.meshHeight(...poemCenter),.2,1.8))
  assert.deepEqual(data.storefronts.filter(shop=>westHallShop(...shop)).map(shop=>shop[7]).sort(),
    ['씨유안암학사점','아이스휠','프로방스'].sort())
  assert.ok(forestTrees(geo).length>60)
})
