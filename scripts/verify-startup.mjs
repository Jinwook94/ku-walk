// Real first input plus the *entire* crowd installation. Run on a local
// production preview so the baked model and texture paths are exercised.
import assert from 'node:assert/strict'
import {chromium} from 'playwright'
import {closeRenderBrowser} from './close-render-browser.mjs'

const args=process.argv.slice(2)
const base=new URL(args.find(a=>!a.startsWith('--'))??'http://127.0.0.1:4173/')
assert.ok(['127.0.0.1','localhost','[::1]'].includes(base.hostname))
const network=args.includes('--network'),strict=args.includes('--strict')
const browser=await chromium.launch({channel:'chrome'})
const errors=[]
try{
  for(const id of ['desktop','tablet',...(args.includes('--faults')?['delayed','muted']:[])]){
    const tablet=id==='tablet'
    const page=await browser.newPage({viewport:tablet?{width:1180,height:820}:{width:1440,height:900},
      deviceScaleFactor:2,hasTouch:tablet,locale:'ko-KR'})
    page.setDefaultTimeout(60000)
    page.on('pageerror',e=>errors.push(e.message))
    page.on('response',r=>{if(r.status()>=400)errors.push(r.status()+' '+r.url())})
    page.on('console',m=>{if(m.type()==='error'&&!m.text().includes('WebSocket connection'))errors.push(m.text())})
    if(network && ['desktop','tablet'].includes(id)){
      const cdp=await page.context().newCDPSession(page)
      await cdp.send('Network.emulateNetworkConditions',{
        offline:false,latency:55,downloadThroughput:5_000_000,uploadThroughput:2_000_000,
      })
    }
    await page.addInitScript(id=>{
      if(id==='muted')localStorage.setItem('ku-walk-audio-v1',JSON.stringify({muted:true}))
      if(id==='delayed'){
        // Hold only the route worker. A valid street must be interactive
        // before it replies, and the original people must still attach later.
        const Original=Worker
        window.Worker=class extends Original{
          constructor(url,opts){
            super(url,opts)
            if(!String(url).includes('ku-walk-worker'))return
            this.postMessage=(...args)=>{window.releaseWalks=()=>super.postMessage(...args)}
          }
        }
        let gesture=false
        addEventListener('keydown',e=>{if(e.isTrusted)gesture=true},true)
        window.AudioContext=class extends AudioContext{
          constructor(opts){
            if(!gesture)throw Error('Requires user gesture')
            super(opts)
          }
        }
      }
      const stats=window.entryStats={links:0,losses:0,frames:[],installs:[]}
      addEventListener('webglcontextlost',()=>stats.losses++,true)
      const gl=WebGL2RenderingContext.prototype,link=gl.linkProgram
      gl.linkProgram=function(program){
        stats.links++
        return link.call(this,program)
      }
      const tick=t=>{
        requestAnimationFrame(tick)
        if(!window.__KU_WALK__ || !document.querySelector('#startup')?.hidden)return
        const s=window.__KU_WALK__.snapshot()
        if(!stats.open){
          stats.open={ms:Math.round(performance.now()),links:stats.links,models:s.pedestrians?.models??0,
            audio:s.audio,gate:s.state.startup,yaw:s.view.yaw,draws:s.drawCalls}
        }
        const models=s.pedestrians?.models??0
        if(models && stats.installs.at(-1)?.models!==models)stats.installs.push({models,ms:Math.round(t)})
        if(s.audio.playing && !stats.sound)stats.sound=performance.now()
        stats.frames.push({t,n:s.presentedFrames,blocked:s.graphics.stream?.blocked})
      }
      requestAnimationFrame(tick)
    },id)
    await page.goto(new URL('/?view=ku-main-gate',base).href,{waitUntil:'domcontentloaded'})
    await page.waitForFunction(()=>window.entryStats.open)
    const open=await page.evaluate(()=>window.entryStats.open)
    assert.ok(open.draws>0 && open.gate.finished>=open.gate.first)
    assert.ok(!open.audio.playing && open.audio.engine==='locked')
    if(id==='delayed'){
      assert.equal(open.models,0)
      assert.ok(open.gate.pendingAtReveal.includes('people'))
      assert.equal(open.gate.jobs.audio,'fallback')
    }else if(id==='muted')assert.ok(open.audio.muted && !open.audio.prepared)
    else assert.ok(open.audio.prepared)
    await page.keyboard.down('ArrowRight')
    if(id==='delayed')await page.evaluate(()=>window.releaseWalks())
    await page.waitForTimeout(3900)
    await page.keyboard.up('ArrowRight')
    const turn=await page.evaluate(()=>{
      const s=window.__KU_WALK__.snapshot(),e=window.entryStats
      return {yaw:s.view.yaw-e.open.yaw,links:e.links-e.open.links,playing:s.audio.playing}
    })
    assert.ok(Math.abs(turn.yaw)>Math.PI*2,'First input did not complete a full turn')
    assert.equal(turn.playing,id!=='muted')
    await page.waitForFunction(()=>window.__KU_WALK__.snapshot().pedestrians?.complete)
    await page.waitForTimeout(350)
    const result=await page.evaluate(()=>{
      const s=window.__KU_WALK__.snapshot(),e=window.entryStats
      const draws=e.frames.filter((f,i,a)=>!i||f.n!==a[i-1].n)
      const gaps=draws.slice(1).map((f,i)=>f.t-draws[i].t)
      gaps.push(e.frames.at(-1).t-draws.at(-1).t)
      gaps.sort((a,b)=>a-b)
      return {models:s.pedestrians.models,total:s.pedestrians.expected,failed:s.pedestrians.failures,
        people:s.pedestrians.students.total,losses:e.losses,waits:e.frames.filter(f=>f.blocked).length,
        p95:Math.round(gaps[Math.floor(gaps.length*.95)]),max:Math.round(gaps.at(-1)),
        completeMs:e.installs.at(-1).ms,ready:s.state.startup.jobs.people}
    })
    console.log(JSON.stringify({id,openMs:open.ms,modelsAtOpen:open.models,turnLinks:turn.links,...result}))
    assert.ok(result.people>0 && result.total===8 && result.models===result.total && !result.failed)
    assert.equal(result.ready,'ready')
    assert.equal(result.losses+result.waits,0)
    if(strict && id!=='delayed' && id!=='muted'){
      assert.ok(open.models>0,'No students at reveal')
      assert.ok(result.p95<=34 && result.max<100,'Startup frame budget exceeded')
    }
    await page.close()
  }
  assert.deepEqual(errors,[])
}finally{await closeRenderBrowser(browser)}
