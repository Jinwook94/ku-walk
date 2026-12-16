import {closeRenderBrowser} from './close-render-browser.mjs'
import assert from 'node:assert/strict'
import {chromium} from 'playwright'
import {mkdir} from 'node:fs/promises'

const base=new URL(process.argv[2]??'http://127.0.0.1:5173')
assert.ok(['127.0.0.1','localhost','[::1]'].includes(base.hostname))
const dir='output/shop-stream'
await mkdir(dir,{recursive:true})
const browser=await chromium.launch({channel:'chrome'})
try {
  const page=await browser.newPage({viewport:{width:1179,height:955},deviceScaleFactor:2,locale:'ko-KR'})
  // Exercise demand loading, cold jumps and eviction even on a desktop
  // capable of prefetching the whole panorama. verify:turns covers that case.
  await page.addInitScript(()=>Object.defineProperty(navigator,'connection',{value:{saveData:true}}))
  const errors=[]
  page.setDefaultTimeout(60000)
  page.on('pageerror',e=>errors.push(e.message))
  page.on('console',m=>{
    if(m.type()==='error'&&!m.text().includes('WebSocket connection'))errors.push(m.text())
  })
  const stats=()=>page.evaluate(()=>window.__KU_WALK__.snapshot().graphics.shops)
  const ready=async()=>{
    await page.waitForFunction(()=>{
      const s=window.__KU_WALK__?.snapshot().graphics.shops
      return s && s.ready>0 && !s.pending && !s.active && !s.decoding && !s.queued
    })
    return stats()
  }
  const go=async id=>{
    await page.click('#places')
    await page.click('[data-scene="'+id+'"]')
    // A cache eviction can temporarily leave zero downloaded files even
    // while the old street is still on screen. Wait for destination frames.
    const before=await page.evaluate(()=>window.__KU_WALK__.snapshot().presentedFrames)
    await page.waitForFunction(before=>{
      const s=window.__KU_WALK__.snapshot()
      return !s.graphics.stream?.blocked && s.presentedFrames>=before+2
    },before)
  }
  const catalog=await (await page.request.get(new URL('/ku-shops/index.json',base).href)).json()
  assert.ok(catalog.sheets?.length,'Bake the shop catalog first')
  const distantPacks=new Set(catalog.sheets.map(s=>s.far))
  const nearPacks=new Set(catalog.sheets.map(s=>s.file))
  assert.ok(distantPacks.size>1)
  let damage=false,damageAtlas=true
  const requested=new Set()
  await page.route('**/ku-shops/*.bin',async route=>{
    const file=route.request().url().split('/').at(-1)
    if(file===catalog.panes?.file || file===catalog.previews?.file)errors.push('Pane preload ignored saveData')
    if(distantPacks.has(file)){
      requested.add(file)
      if(damageAtlas){
        damageAtlas=false
        return route.fulfill({status:200,body:'truncated'})
      }
    }
    if(damage && nearPacks.has(file)){
      damage=false
      return route.fulfill({status:200,body:'truncated'})
    }
    return route.continue()
  })
  await page.goto(new URL('/?view=chamsari-gil',base).href)
  await page.locator('#startup').waitFor({state:'hidden'})
  const first=await ready()
  console.log('entry',first)
  assert.ok(first.resident>0 && first.resident<first.cells)
  assert.equal(first.failures,0)
  assert.equal(first.distant.failures,1)
  assert.ok(requested.size<distantPacks.size)
  assert.equal(first.queuedBytes,0)
  assert.ok(first.compressed<=first.packBudget)
  const initialTiles=await page.evaluate(()=>window.__KU_WALK__.snapshot().graphics.tiles)
  assert.ok(initialTiles.packed>0 && initialTiles.packed<initialTiles.totalBytes)
  await page.screenshot({path:dir+'/entry.jpg'})
  await go('ku-main-hall-front')
  await page.waitForFunction(()=>window.__KU_WALK__.snapshot().graphics.shops.resident===0)
  const distant=await stats()
  console.log('distant',distant)
  assert.ok(distant.evictions>=first.ready)
  assert.ok(distant.pixels<first.pixels*.5,'Previous street still resident after campus jump')
  damage=true
  await go('gaeunsa-gil')
  const recovered=await ready()
  console.log('fallback',recovered)
  assert.ok(recovered.failures>0)
  await go('ku-main-hall-front')
  await go('chamsari-gil')
  await go('ku-main-hall-front')
  await go('chamsari-gil')
  const last=await ready()
  console.log('return',last)
  assert.equal(last.ready,first.ready)
  assert.equal(last.failures,recovered.failures)
  await page.screenshot({path:dir+'/return.jpg'})
  // CPU source buffers are released on upload. Verify that a new context can
  // still draw the same destination without a page reload.
  await page.evaluate(async()=>{
    const canvas=document.querySelector('#scene')
    const ext=canvas.getContext('webgl2').getExtension('WEBGL_lose_context')
    if(!ext)throw Error('Missing WebGL context recovery extension')
    const once=name=>new Promise(resolve=>canvas.addEventListener(name,resolve,{once:true}))
    const lost=once('webglcontextlost')
    ext.loseContext()
    await lost
    const retry=document.querySelector('#retry')
    if(!retry.hidden)throw Error('Retry shown before automatic recovery')
    await new Promise(resolve=>setTimeout(resolve,8250))
    if(retry.hidden)throw Error('A stalled GPU reset should offer a retry')
    const restored=once('webglcontextrestored')
    ext.restoreContext()
    await restored
  })
  await page.waitForFunction(()=>window.__KU_WALK__.snapshot().graphics.tiles.resident>0)
  await ready()
  await page.screenshot({path:dir+'/restored.jpg'})
  const after=await page.evaluate(()=>window.__KU_WALK__.snapshot())
  assert.ok(after.drawCalls>0 && after.triangles>0)
  assert.equal(after.state.activity,'playing')
  assert.ok(await page.locator('#retry').isHidden())
  assert.deepEqual(errors,[])
  await page.close()
}finally{
  await closeRenderBrowser(browser)
}
