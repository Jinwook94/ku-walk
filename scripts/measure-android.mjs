// Attach only to a deliberately opened, idle test tab over a local adb
// forward. Do not close Chrome, clear application data or modify settings.
import assert from 'node:assert/strict'
import {chromium} from 'playwright'

const all=process.argv.includes('--all')
const defaultStart=process.argv.includes('--default-start')
assert.ok(!(all && defaultStart),'Choose a full walk or a default startup measurement')
const [base='http://127.0.0.1:15744/',endpoint='http://127.0.0.1:19362']=process.argv.slice(2).filter(a=>a!=='--all' && a!=='--default-start')
for(const address of [base,endpoint])assert.equal(new URL(address).hostname,'127.0.0.1')
const idle=new URL('mark.svg?test=sr',base).href
const browser=await chromium.connectOverCDP(endpoint)
try{
  const tabs=browser.contexts().flatMap(c=>c.pages()).filter(p=>p.url()===idle)
  assert.equal(tabs.length,1,'Open one dedicated Chrome tab at '+idle)
  const page=tabs[0]
  assert.equal(await page.evaluate(()=>document.visibilityState),'visible')
  const client=await page.context().newCDPSession(page)
  page.setDefaultTimeout(90000)
  const errors=[]
  page.on('pageerror',e=>errors.push(e.message))
  page.on('console',m=>{
    if(m.type()==='error'&&!m.text().includes('WebSocket'))errors.push(m.text())
  })
  page.on('response',r=>{if(r.status()>=400)errors.push(r.status()+' '+r.url())})
  await client.send('Network.enable')
  await client.send('Network.setCacheDisabled',{cacheDisabled:true})
  try{
    // Pin the sun preset across trials spanning a sunrise/sunset. This keeps
    // performance.now, requestAnimationFrame and all timings on the real clock.
    if(process.env.KU_WALK_DATE){
      const date=Date.parse(process.env.KU_WALK_DATE)
      assert.ok(Number.isFinite(date))
      await page.addInitScript(time=>{
        const offset=time-Date.now()
        window.Date=new Proxy(Date,{construct(target,args){
          return Reflect.construct(target,args.length?args:[target.now()+offset])
        }})
      },date)
    }
    await page.addInitScript(defaultStart=>{
      const t=window.timings={losses:0}
      addEventListener('webglcontextlost',()=>t.losses++,true)
      const watcher=new MutationObserver(()=>{
        const screen=document.getElementById('startup')
        if(screen?.hasAttribute('data-leaving'))t.interactive??=Math.round(performance.now())
        if(screen?.hidden){t.hidden=Math.round(performance.now());watcher.disconnect()}
      })
      watcher.observe(document,{subtree:true,attributes:true,attributeFilter:['hidden','data-leaving']})
      function loaded(){
        const s=window.__KU_WALK__?.snapshot()
        if(s?.state.assets.pedestrians==='ready')t.people??=Math.round(performance.now())
        // The default camera can face an area without nearby storefronts.
        if(!defaultStart && s?.graphics.shops?.ready && !s.graphics.shops.pending)t.shops??=Math.round(performance.now())
        if(!t.people || (!defaultStart && !t.shops))requestAnimationFrame(loaded)
      }
      requestAnimationFrame(loaded)
    },defaultStart)
    await page.goto(new URL(defaultStart?'':'?view=anam-exit2',base).href,{waitUntil:'domcontentloaded'})
    await page.waitForFunction(defaultStart=>window.__KU_WALK__?.snapshot().state.graphics==='unavailable' ||
      timings.losses || timings.hidden&&timings.people&&(defaultStart||timings.shops),defaultStart)
    assert.equal(await page.evaluate(()=>window.__KU_WALK__.snapshot().state.graphics),'ready')
    const startup=await page.evaluate(()=>{
      const s=window.__KU_WALK__.snapshot()
      return {...timings,place:document.querySelector('#place')?.textContent,width:innerWidth,height:innerHeight,lighting:s.lighting,mode:s.state.quality.mode,
        initialBytes:s.graphics.stream?.initialBytes,source:s.graphics.shops.source}
    })
    assert.ok(!startup.losses && startup.initialBytes>0 && startup.source==='archive' && startup.mode==='auto')
    console.log(JSON.stringify(startup))
    await page.waitForTimeout(1500)
    const route=['anam-exit2','chamsari-gil','gaeunsa-gil','ku-main-hall-front','chamsari-gil']
    const spots=await page.locator('#places-panel [data-scene]:not([hidden])').evaluateAll(buttons=>buttons.map(b=>b.dataset.scene))
    const scenes=defaultStart?[]:all?['anam-exit2',...spots.filter(s=>s!=='anam-exit2')]:route
    if(all)assert.ok(spots.length>=route.length && spots.includes('anam-exit2') && !spots.includes('naks-exit1'))
    const duration=all?4000:6000
    for(const id of scenes){
      let jumpMs=0
      if(id!==scenes[0]){
        await page.locator('#places').click()
        const start=await page.evaluate(()=>performance.now())
        await page.locator('[data-scene="'+id+'"]').click()
        await page.waitForTimeout(300)
        await page.waitForFunction(()=>{
          const g=window.__KU_WALK__.snapshot().graphics
          return !g.stream?.blocked && !g.shops.pending
        })
        jumpMs=await page.evaluate(t=>Math.round(performance.now()-t),start)
        await page.waitForTimeout(900)
      }
      // The first step from KU station exit 1 is blocked straight ahead.
      const key=id==='ku-station-exit1'?'s':'w'
      await page.keyboard.down(key)
      const result=await page.evaluate(async duration=>{
        const snap=()=>window.__KU_WALK__.snapshot()
        const frame=()=>new Promise(resolve=>requestAnimationFrame(resolve))
        const start=await frame(),initial=snap(),times=[],calls=[],tris=[],saved=[],depths=[]
        let previous=initial.presentedFrames,last=start
        while(last-start<duration){
          const t=await frame(),s=snap()
          if(document.hidden || t-start>20000)throw Error('Interrupted walk')
          if(s.presentedFrames===previous)continue
          previous=s.presentedFrames
          times.push(t-last)
          last=t
          calls.push(s.drawCalls)
          tris.push(s.triangles)
          saved.push(s.graphics.visibility?.batched??0)
          depths.push(s.graphics.visibility?.depthDraws??0)
        }
        const end=snap()
        const q=(a,p)=>a.sort((a,b)=>a-b)[Math.floor(a.length*p)]
        return {fps:+(times.length*1000/(last-start)).toFixed(1),p95:+q(times,.95).toFixed(1),
          max:+Math.max(...times).toFixed(1),over50:times.filter(t=>t>50).length,draws:q(calls,.5),triangles:q(tris,.5),
          batched:q(saved,.5),depthDraws:q(depths,.5),over34:times.filter(t=>t>34).length,frames:times.length,
          meters:+Math.hypot(end.pose.x-initial.pose.x,end.pose.z-initial.pose.z).toFixed(2),
          ratio:end.renderRatio,peak:end.graphics.shops.peak,losses:timings.losses,failures:end.graphics.shops.failures,
          recovery:end.graphics.stream?.failed}
      },duration)
      await page.keyboard.up(key)
      console.log(JSON.stringify({id,key,jumpMs,...result}))
      // The extended route includes stairs, notice boards and walls facing
      // the spawn. Keep the observed distance and identify stationary cases.
      if(all && result.meters<1)console.warn('Short displacement at '+id)
      assert.ok((all||result.meters>5) && result.frames>0 && !result.losses && !result.failures && !result.recovery)
    }
    assert.deepEqual(errors,[])
  }finally{
    for(const key of ['w','s'])await page.keyboard.up(key).catch(()=>{})
    await client.send('Network.setCacheDisabled',{cacheDisabled:false}).catch(()=>{})
    await client.detach().catch(()=>{})
    if(new URL(page.url()).origin===new URL(base).origin)await page.goto(idle)
  }
}finally{
  // With connectOverCDP this disconnects Playwright from the remote browser.
  await browser.close()
}
