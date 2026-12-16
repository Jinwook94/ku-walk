// Cold first inputs on a real WebGL desktop browser. Use a fresh context for
// each direction. A warm return lap can completely hide first-use stalls.
import assert from 'node:assert/strict'
import {chromium} from 'playwright'
import {closeRenderBrowser} from './close-render-browser.mjs'

const args=process.argv.slice(2)
const base=new URL(args.find(a=>!a.startsWith('--'))??'http://127.0.0.1:5173/')
assert.ok(['127.0.0.1','localhost','[::1]'].includes(base.hostname))
const network=args.includes('--network')
const start=network?'ku-main-gate':'anam-exit2'
const cases=[[start,'right'],[start,'left'],[start,'drag']]
if(args.includes('--full')) {
  cases.push(['anam-exit2','flick'])
  for(const id of ['ku-main-gate','ku-law-gate','ku-main-hall-front','chamsari-gil','gaeunsa-gil']){
    cases.push([id,'right'])
  }
}
const browser=await chromium.launch({channel:'chrome'})
const errors=[]
try {
  for(const [id,action] of cases){
    const page=await browser.newPage({viewport:{width:1179,height:955},deviceScaleFactor:2,locale:'ko-KR'})
    page.setDefaultTimeout(80000)
    if(network){
      // A localhost cache hit can finish all background loading before
      // the first input. Reproduce a cold connection at 40 Mbps / 55 ms.
      const cdp=await page.context().newCDPSession(page)
      await cdp.send('Network.emulateNetworkConditions',{
        offline:false,latency:55,downloadThroughput:5_000_000,uploadThroughput:2_000_000,
      })
    }
    page.on('pageerror',e=>errors.push(e.message))
    page.on('response',r=>{if(r.status()>=400)errors.push(r.status()+' '+r.url())})
    page.on('console',m=>{
      if(m.type()==='error'&&!m.text().includes('WebSocket connection'))errors.push(m.text())
    })
    await page.addInitScript(day=>{
      // Select reproducible lighting without replacing the browser's real
      // requestAnimationFrame, high resolution clock or input timers.
      const start=Date.parse(day?'2026-12-13T12:00:00+09:00':'2026-12-13T19:30:00+09:00')
      const offset=start-Date.now()
      window.Date=new Proxy(Date,{construct(target,args){
        return Reflect.construct(target,args.length?args:[target.now()+offset])
      }})
      window.losses=0
      addEventListener('webglcontextlost',()=>window.losses++,true)
    },args.includes('--day'))
    await page.goto(new URL('/?view='+id,base).href,{waitUntil:'domcontentloaded'})
    await page.locator('#startup').waitFor({state:'hidden'})
    const readyMs=await page.evaluate(()=>Math.round(performance.now()))
    if(!network)await page.waitForTimeout(action==='flick'?100:700)
    await page.evaluate(()=>new Promise(resolve=>{
      const snapshot=()=>window.__KU_WALK__.snapshot()
      const first=snapshot(),times=[]
      let frames=first.presentedFrames,blocked=0,timer,lastTick=0
      // Include gaps while the browser still schedules rAF but the game is
      // waiting for a packet. Never count an unchanged frame as a redraw.
      function tick(t){
        lastTick=t
        const state=snapshot()
        if(state.graphics.stream?.blocked)blocked++
        if(state.presentedFrames!==frames){
          times.push(t)
          frames=state.presentedFrames
          if(times.length===1)resolve()
        }
        timer=requestAnimationFrame(tick)
      }
      timer=requestAnimationFrame(tick)
      window.endTurn=()=>{
        cancelAnimationFrame(timer)
        const last=snapshot()
        const gaps=times.slice(1).map((t,i)=>t-times[i])
        // A turn that ends on a frozen frame has no subsequent redraw.
        // Keep that trailing wait in the frame budget as well.
        if(lastTick>times.at(-1))gaps.push(lastTick-times.at(-1))
        gaps.sort((a,b)=>a-b)
        return {
          fps:Math.round((times.length-1)*1000/(lastTick-times[0])),
          p95:Math.round(gaps[Math.floor(gaps.length*.95)]),max:Math.round(gaps.at(-1)),
          stalls:gaps.filter(ms=>Math.round(ms)>=100).length,blocked,
          remaining:first.graphics.stream?.remaining,horizon:first.graphics.tiles?.horizon?.active,
          yaw:+(last.view.yaw-first.view.yaw).toFixed(2),losses:window.losses,
          repaints:last.graphics.shops.localDraws-first.graphics.shops.localDraws,
          panes:last.graphics.shops.preparedPanes,
          archive:last.graphics.shops.source,lighting:last.lighting,ratio:[first.renderRatio,last.renderRatio],
        }
      }
    }))
    if(action==='drag'||action==='flick'){
      await page.mouse.move(1080,432)
      await page.mouse.down()
      await page.mouse.move(90,432,{steps:action==='drag'?96:38})
      await page.mouse.up()
    }else{
      const key=action==='left'?'ArrowLeft':'ArrowRight'
      await page.keyboard.down(key)
      await page.waitForTimeout(3800)
      await page.keyboard.up(key)
    }
    await page.waitForTimeout(300)
    const result=await page.evaluate(()=>window.endTurn())
    console.log(JSON.stringify({id,action,readyMs,...result}))
    if(result.losses || !Number.isFinite(result.fps) || Math.abs(result.yaw)<1)
      errors.push(id+' '+action+' did not complete a turn with the context intact')
    if(network && (!result.remaining || !result.horizon || result.blocked))
      errors.push(id+' '+action+' expected an uninterrupted turn with terrain still streaming')
    // Frame budgets are opt-in, as software renderers and refresh rates vary.
    if(args.includes('--strict') && (Math.abs(result.yaw)<5 || result.p95>34 || result.stalls || result.blocked))
      errors.push(id+' '+action+' missed the desktop turn budget')
    await page.close()
  }
  assert.deepEqual(errors,[])
}finally{await closeRenderBrowser(browser)}
