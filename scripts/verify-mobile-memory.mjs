import assert from 'node:assert/strict'
import {chromium} from 'playwright'
import {closeRenderBrowser} from './close-render-browser.mjs'

// Test the small-device policy with real WebGL. These are application-owned
// resources, not estimates of the OS's WebContent or GPU process footprint.
const base=new URL(process.argv[2]??'http://127.0.0.1:5173/')
assert.ok(['127.0.0.1','localhost','[::1]'].includes(base.hostname))
const browser=await chromium.launch({channel:'chrome'})
try{
  const page=await browser.newPage({viewport:{width:820,height:1180},hasTouch:true,deviceScaleFactor:2,locale:'ko-KR'})
  page.setDefaultTimeout(60000)
  const errors=[]
  const catalog=await (await page.request.get(new URL('ku-shops/index.json',base).href)).json()
  await page.addInitScript(()=>{
    Object.defineProperty(navigator,'hardwareConcurrency',{get:()=>8})
    Object.defineProperty(navigator,'connection',{get:()=>({saveData:false,effectiveType:'4g'})})
  })
  page.on('pageerror',e=>errors.push(e.message))
  page.on('console',m=>{
    if(m.type()==='warning' && /Rebuilding world|Unable to restore|Restoring the world/.test(m.text()))errors.push(m.text())
  })
  // One unavailable pack must not switch the entire page to procedural geometry.
  let failed,requests=0
  await page.route('**/ku-world/*.bin',route=>{
    failed??=route.request().url()
    if(route.request().url()===failed && ++requests===1)return route.fulfill({status:503})
    return route.continue()
  })
  const snap=()=>page.evaluate(()=>window.__KU_WALK__.snapshot())
  const ready=async frames=>{
    await page.waitForFunction(n=>{
      const s=window.__KU_WALK__?.snapshot()
      return s?.state.activity==='playing' && s.presentedFrames>=n+5 && s.graphics.tiles.resident &&
        s.graphics.stream && !s.graphics.stream.blocked && !s.graphics.shops.pending
    },frames)
    const s=await snap()
    assert.equal(s.graphics.stream.failed,false)
    assert.equal(s.graphics.shops.source,'archive')
    assert.ok(s.drawCalls>0 && s.triangles>0)
    return s
  }
  await page.goto(base.href,{waitUntil:'domcontentloaded'})
  await page.locator('#startup').waitFor({state:'hidden'})
  const initial=await ready(0)
  assert.ok(requests>=2)
  assert.ok(initial.graphics.gpu.enabled)
  assert.ok(initial.graphics.gpu.bytes>0)
  assert.equal(initial.graphics.gpu.resets,0)
  await page.waitForFunction(()=>window.__KU_WALK__.snapshot().graphics.compression.live===15)
  const textures=(await snap()).graphics.compression
  assert.equal(textures.live,15)
  assert.equal(textures.fallbacks,0)
  assert.ok(textures.bytes<48*1024*1024)
  // The gate uses the shared atlas. Registered B1 artwork must not be
  // uploaded through the closed plaza. Check fixed canvases inside below.
  assert.ok(initial.graphics.artwork.count>0)
  assert.equal(initial.graphics.artwork.resident,0)
  assert.equal(initial.graphics.rooms.active.includes('central-plaza-b1'),false)
  assert.ok(initial.graphics.tiles.horizon.active && initial.graphics.tiles.horizon.triangles>0)
  for(const name of ['ku-main-gate','chamsari-gil','ku-main-gate']){
    const before=await snap()
    await page.evaluate(name=>{
      document.querySelector('#places').click()
      document.querySelector('[data-scene="'+name+'"]').click()
    },name)
    const active=await ready(before.presentedFrames)
    if(name==='chamsari-gil'){
      assert.ok(active.graphics.shops.pixels>0)
      if(catalog.previews){
        await page.keyboard.down('ArrowRight')
        try{
          await page.waitForFunction(()=>window.__KU_WALK__.snapshot().graphics.shops.distant.previewUses>0)
        }finally{await page.keyboard.up('ArrowRight')}
        const {shops}=(await snap()).graphics
        assert.equal(shops.distant.previewFailed,false)
        assert.equal(shops.distant.previewBytes,catalog.previews.raw)
      }
    }
    // Send the same event as a suspended mobile tab, including a second
    // notification before resuming. No loss or page reload is required.
    const suspended=await page.evaluate(()=>{
      Object.defineProperty(document,'hidden',{value:true,configurable:true})
      document.dispatchEvent(new Event('visibilitychange'))
      document.dispatchEvent(new Event('visibilitychange'))
      return window.__KU_WALK__.snapshot()
    })
    assert.equal(suspended.graphics.tiles.decoded,0)
    assert.equal(suspended.graphics.tiles.lod.bytes,0)
    assert.equal(suspended.graphics.tiles.lod.full,0)
    assert.equal(suspended.graphics.artwork.bytes,0)
    assert.equal(suspended.graphics.shops.pixels,0)
    assert.equal(suspended.graphics.shops.compressed,0)
    if(catalog.previews)assert.equal(suspended.graphics.shops.distant.previewBytes,0)
    assert.ok(suspended.graphics.tiles.packed>0)
    await page.evaluate(()=>{
      delete document.hidden
      document.dispatchEvent(new Event('visibilitychange'))
    })
    const resumed=await ready(suspended.presentedFrames)
    assert.equal(resumed.pose.x,suspended.pose.x)
    assert.equal(resumed.pose.z,suspended.pose.z)
    const {tiles,artwork,shops}=resumed.graphics
    console.log(name,{geometry:tiles.decoded,artwork:artwork.bytes,shops:shops.pixels})
  }
  // A direct link bypasses the normal street approach. Check the required
  // floor and its teardown after a jump away from the building.
  for(const [name,room] of [['ku-cdl-stacks','centennial-b1'],['ku-posco-sixth','posco-6'],
    ['ku-posco-class','posco-2'],['ku-plaza-through','sk-future-b1']]){
    await page.goto(new URL('?view='+name,base).href,{waitUntil:'domcontentloaded'})
    await page.locator('#startup').waitFor({state:'hidden'})
    const interior=await ready(0)
    assert.ok(interior.campusSection)
    assert.ok(interior.graphics.artwork.resident>0)
    if(room==='centennial-b1')assert.ok(interior.graphics.artwork.fixedBytes>0)
    const {active,total}=interior.graphics.rooms
    assert.ok(active.includes(room) && active.length<total,name)
    if(room==='posco-6')assert(!active.includes('posco-2'))
    if(room==='posco-2')assert(!active.includes('posco-6'))
    await page.evaluate(()=>document.querySelector('[data-scene="anam-exit2"]').click())
    const exterior=await ready(interior.presentedFrames)
    assert.equal(exterior.graphics.rooms.active.length,0)
    assert.equal(exterior.graphics.rooms.opened,exterior.graphics.rooms.closed)
    assert.ok(exterior.graphics.artwork.count<interior.graphics.artwork.count)
    console.log(name,active,'released',exterior.graphics.rooms.closed)
  }
  // A damaged near mesh must keep its parent, a damaged native atlas must
  // fall back to the original WebP without rebuilding the world.
  // Stop pending requests from the last jump before arming one-shot faults.
  await page.goto('about:blank')
  const index=await (await page.request.get(new URL('ku-world/index.json',base).href)).json()
  const optional=new Set(index.details.map(p=>p.file))
  let failedDetail=false
  await page.route('**/ku-world/*.bin',route=>{
    if(failedDetail || !optional.has(route.request().url().split('/').pop()))return route.fallback()
    failedDetail=true
    return route.fulfill({status:200,body:'broken'})
  })
  if(catalog.previews)await page.route('**/ku-shops/'+catalog.previews.file,route=>route.fulfill({status:200,body:'bad'}))
  await page.route('**/gpu-textures/*.bin',route=>route.fulfill({status:200,body:'truncated'}))
  await page.goto(new URL('?view=ku-main-gate',base).href,{waitUntil:'domcontentloaded'})
  await page.locator('#startup').waitFor({state:'hidden'})
  await page.waitForFunction(()=>{
    const {tiles,compression}=window.__KU_WALK__.snapshot().graphics
    return tiles.lod.errors && tiles.lod.full>0 && !compression.active && compression.fallbacks===15
  })
  assert.ok(failedDetail)
  const fallback=await ready(0)
  assert.equal(fallback.graphics.compression.fallbacks,15)
  assert.equal(fallback.graphics.compression.live,0)
  assert.equal(fallback.graphics.tiles.lod.errors,1)
  assert.ok(fallback.graphics.tiles.lod.peak<=fallback.graphics.tiles.lod.limit)
  assert.equal(fallback.graphics.gpu.resets,0)
  if(catalog.previews){
    assert(fallback.graphics.shops.distant.previewFailed)
    assert.equal(fallback.graphics.shops.distant.previewBytes,0)
  }
  console.log('Verified corrupt child and texture fallback')
  assert.deepEqual(errors,[])
  await page.close()
}finally{await closeRenderBrowser(browser)}
