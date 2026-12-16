import assert from 'node:assert/strict'
import {chromium} from 'playwright'
import {closeRenderBrowser} from './close-render-browser.mjs'

const base=new URL(process.argv[2]??'http://127.0.0.1:5173')
assert.ok(['127.0.0.1','localhost','[::1]'].includes(base.hostname))
const browser=await chromium.launch({channel:'chrome'})
try{
  const context=await browser.newContext({viewport:{width:411,height:780},hasTouch:true,locale:'ko-KR'})
  const page=await context.newPage()
  page.setDefaultTimeout(90000)
  const errors=[]
  page.on('pageerror',e=>errors.push(e.message))
  page.on('console',m=>{
    if(m.type()==='error'&&!m.text().includes('WebSocket connection'))errors.push(m.text())
  })
  await page.addInitScript(()=>{
    window.losses=0
    addEventListener('webglcontextlost',()=>window.losses++,true)
  })
  const {packs}=await (await context.request.get(new URL('ku-world/index.json',base).href)).json()
  const required=new Set(packs.map(p=>p.file))
  let damage=false,broken=0
  await context.route('**/ku-world/*.bin',async route=>{
    if(!damage || !required.has(route.request().url().split('/').pop()))return route.continue()
    damage=false
    broken++
    await route.fulfill({status:200,body:'truncated'})
  })
  const snap=()=>page.evaluate(()=>window.__KU_WALK__.snapshot())
  async function ready(){
    await page.locator('#startup').waitFor({state:'hidden'})
    await page.waitForFunction(()=>{
      const s=window.__KU_WALK__?.snapshot()
      return s?.graphics.tiles?.resident && !s.graphics.stream?.blocked && s.drawCalls>0 && s.state.activity==='playing'
    })
    assert.equal(await page.evaluate(()=>window.losses),0)
    return snap()
  }
  await page.goto(base.href)
  const entry=await ready()
  assert.ok(entry.graphics.stream?.remaining>0 && entry.graphics.stream.initialBytes>0)
  assert.ok(!entry.graphics.stream.failed)
  console.log('Default archived view',entry.graphics.stream)
  damage=true
  await page.click('#places')
  await page.click('[data-scene="ku-main-hall-front"]')
  await page.waitForFunction(()=>{
    const stream=window.__KU_WALK__.snapshot().graphics.stream
    return stream?.failed&&!stream.busy&&!stream.blocked&&!stream.remaining
  })
  const recovered=await ready()
  assert.equal(broken,1)
  assert.ok(recovered.graphics.tiles.packed>0)
  assert.ok(Math.abs(recovered.pose.x-entry.pose.x)>100)
  console.log('Recovery during a jump',recovered.graphics.stream)
  damage=true
  await page.reload()
  const startup=await ready()
  assert.equal(broken,2)
  assert.equal(startup.graphics.stream,undefined)
  assert.equal(startup.graphics.tiles.total,recovered.graphics.tiles.total)
  assert.ok(startup.graphics.tiles.packed>0)
  console.log('Recovery before first frame',startup.graphics.tiles.total,'tiles')
  assert.deepEqual(errors,[])
  await context.close()
}finally{await closeRenderBrowser(browser)}
