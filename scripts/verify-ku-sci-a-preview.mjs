// With a production preview on 5611, run node scripts/verify-ku-sci-a-preview.mjs /tmp/ku-preview
import {chromium} from 'playwright'
import assert from 'node:assert/strict'
import {mkdir,readFile} from 'node:fs/promises'
import {join} from 'node:path'

const output=process.argv[2]
const address=process.env.KU_PREVIEW_URL??'http://127.0.0.1:5611/'
const views=JSON.parse(await readFile(new URL('../docs/ku-science/views.json',import.meta.url),'utf8'))
const [x,z,yaw]=views.find(v=>v.key==='A03').camera
const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']})
try{
  if(output)await mkdir(output,{recursive:true})
  const page=await browser.newPage({viewport:{width:1040,height:685}})
  await page.clock.setFixedTime(new Date('2026-12-15T12:00:00+09:00'))
  const errors=[]
  page.on('pageerror',e=>errors.push(e.message))
  page.on('console',e=>{if(e.type()==='error')errors.push(e.text())})
  page.on('response',r=>{if(r.status()>=400)errors.push([r.status(),r.url()])})
  page.on('requestfailed',r=>errors.push([r.url(),r.failure()]))
  await page.goto(new URL('?view=ku-main-gate',address).href,{waitUntil:'domcontentloaded'})
  await page.waitForFunction(()=>window.__KU_WALK__?.snapshot().drawCalls>0,null,{timeout:120000})
  const scenes=['ku-main-gate','anam-exit2','chamsari-gil','ku-sci-a03','ku-sci-nobel','ku-sci-east-board','ku-main-gate','ku-sci-a03']
  let last
  for(const [i,id] of scenes.entries()){
    if(i){
      await page.locator('#places').click()
      if(i===1){
        const visible=page.locator('#places-panel [data-scene]:visible')
        const shared=await page.locator('[data-campus="shared"] [data-scene]:visible').allTextContents()
        assert.equal(shared.length,6)
        assert.deepEqual((await visible.allTextContents()).slice(6,12),shared)
        await page.locator('[data-campus-tab="nakseongdae"]').click()
        assert.equal(await visible.count(),15)
        await page.locator('[data-campus-tab="science"]').click()
        const groups=await page.locator('[data-campus="science"]:visible').evaluateAll(nodes=>
          nodes.map(group=>Array.from(group.querySelectorAll('[data-scene]'),b=>b.dataset.geoText)))
        assert.deepEqual(groups,[
          ['자연계 정문','생명과학관 동관','생명과학관 서관','하나스퀘어','과학도서관','아산이학관'],
          ['송현스퀘어','애기능동산','노벨 광장','대자보','정운오IT교양관','미래융합기술관','우정정보관'],
          ['하나과학관','기초과학관','산학관','공학관','창의관','신공학관'],
        ])
        assert.equal(await visible.count(),groups.flat().length+shared.length)
        assert.deepEqual((await visible.allTextContents()).slice(-shared.length),shared)
        const {region,pose}=await page.evaluate(()=>window.__KU_WALK__.snapshot())
        assert.equal(region,'korea-university')
        assert.deepEqual([pose.x,pose.z],[last.x,last.z])
      }
      const tab=id.startsWith('ku-sci-')?'science':'humanities'
      await page.locator('[data-campus-tab="'+tab+'"]').click()
      await page.locator('[data-scene="'+id+'"]').click()
    }
    await page.waitForTimeout(4200)
    const {pose,view,fps,triangles,drawCalls,region}=await page.evaluate(()=>window.__KU_WALK__.snapshot())
    assert.equal(region,'korea-university')
    assert.ok(triangles>0&&drawCalls>0)
    assert.equal(await page.locator('[data-scene][aria-current="location"]').getAttribute('data-scene'),id)
    if(id==='ku-main-gate')assert.equal(view.zoom,1)
    if(last)assert.ok(Math.hypot(last.x-pose.x,last.z-pose.z)>5,id)
    if(id==='ku-sci-a03'){
      assert.ok(Math.hypot(pose.x-x,pose.z-z)<.02)
      assert.ok(Math.abs(view.yaw-yaw)<.002)
    }
    console.log(JSON.stringify({id,pose,fps,triangles,drawCalls}))
    if(output)await page.screenshot({path:join(output,i+'-'+id+'.jpg'),quality:94})
    last=pose
  }
  assert.deepEqual(errors,[])
  await page.close()
}finally{
  await browser.close()
}
