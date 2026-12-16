import {closeRenderBrowser} from './close-render-browser.mjs'
// Run with local or global Playwright and Chrome. Pass --measure to record a baseline.
import assert from 'node:assert/strict'
import {createRequire} from 'node:module'
import {mkdir,writeFile} from 'node:fs/promises'
import {join} from 'node:path'

const {chromium}=createRequire(import.meta.url)('playwright')
const origin=new URL(process.argv.slice(2).find(arg=>!arg.startsWith('--')) ?? 'http://127.0.0.1:5173')
assert.ok(['127.0.0.1','localhost','[::1]'].includes(origin.hostname))
const measure=process.argv.includes('--measure')
const streaming=process.argv.includes('--stream')
const dir=join('output','render-performance',measure?'baseline':'current')
await mkdir(dir,{recursive:true})
const browser=await chromium.launch({channel:'chrome'})
const errors=[]
const report={routes:[],errors}
try {
  const page=await browser.newPage({viewport:{width:1179,height:955},deviceScaleFactor:2,locale:'ko-KR'})
  page.setDefaultTimeout(90000)
  page.on('pageerror',e=>errors.push(e.message))
  page.on('response',r=>{if(r.status()>=400) errors.push(r.status()+' '+r.url())})
  page.on('console',m=>{
    if(m.type()==='error'&&!m.text().includes('WebSocket connection to'))errors.push(m.text())
  })
  await page.addInitScript(()=>{
    window.losses=0
    window.slowDisplay=false
    addEventListener('webglcontextlost',()=>window.losses++,true)
    // Simulate a slow refresh rate without blocking the CPU. Disabled for timings.
    const raf=window.requestAnimationFrame.bind(window)
    window.requestAnimationFrame=fn=>window.slowDisplay ? raf(()=>raf(()=>raf(fn))) : raf(fn)
  })
  await page.goto(new URL('/?view=chamsari-gil',origin).href)
  await page.locator('#startup').waitFor({state:'hidden'})
  const navigationCount=()=>page.evaluate(()=>performance.timeOrigin)
  const startTime=await navigationCount()
  report.loadMs=await page.evaluate(()=>window.__KU_WALK__.snapshot().loadMs)
  const quality=async mode=>page.evaluate(mode=>{
    const q=document.querySelector('#quality')
    q.value=mode
    q.dispatchEvent(new Event('change',{bubbles:true}))
  },mode)
  await quality('fast')
  for(const id of ['chamsari-gil','anam-exit2','gaeunsa-gil','ku-main-hall-front']){
    await page.locator('#places').click()
    await page.locator('[data-scene="'+id+'"]').click()
    await page.waitForTimeout(1800)
    assert.equal(await navigationCount(),startTime,'Unexpected page reload during rendering benchmark')
    await page.screenshot({path:join(dir,id+'.jpg')})
    await page.keyboard.down('w')
    const stats=await page.evaluate(async()=>{
      const snapshot=()=>window.__KU_WALK__.snapshot()
      const next=()=>new Promise(resolve=>requestAnimationFrame(resolve))
      const a=snapshot().pose,start=await next(),ms=[],calls=[],tris=[],render=[]
      let now=start
      while(now-start<4800){
        const t=await next()
        ms.push(t-now)
        now=t
        const s=snapshot()
        calls.push(s.drawCalls)
        tris.push(s.triangles)
        render.push(s.renderMs)
      }
      const b=snapshot().pose
      const q=(xs,p=.5)=>xs.sort((a,b)=>a-b)[Math.floor(xs.length*p)]
      return {frames:ms.length,fps:Math.round(10000*ms.length/(now-start))/10,
        p95:+q(ms,.95).toFixed(1),maxMs:Math.max(...ms),calls:q(calls),triangles:q(tris),
        renderMs:+q(render).toFixed(1),distance:+Math.hypot(a.x-b.x,a.z-b.z).toFixed(2)}
    })
    await page.keyboard.up('w')
    const {shops,tiles}=await page.evaluate(()=>window.__KU_WALK__.snapshot().graphics)
    if(streaming) {
      assert.ok(shops && tiles,'Missing shop catalog or tile tracker')
      assert.equal(shops.failures,0)
      if(id==='chamsari-gil')assert.ok(shops.ready>0)
    }
    report.routes.push({id,...stats,shops,tiles})
    console.log(id,JSON.stringify(stats))
  }

  // Read only on resize, after the synchronous render loop and before compositing.
  // A resize after rendering used to clear all three pixels for an entire frame.
  await page.evaluate(()=>{
    const canvas=document.querySelector('#scene'),gl=canvas.getContext('webgl2')
    window.resizes=[]
    new MutationObserver(()=>{
      const bytes=new Uint8Array(4)
      let max=0
      for(const [x,y] of [[.25,.72],[.5,.5],[.72,.32]]){
        gl.readPixels(Math.floor(canvas.width*x),Math.floor(canvas.height*y),1,1,gl.RGBA,gl.UNSIGNED_BYTE,bytes)
        max=Math.max(max,...bytes.slice(0,3))
      }
      window.resizes.push([canvas.width,canvas.height,max])
    }).observe(canvas,{attributes:true,attributeFilter:['width','height']})
    window.slowDisplay=true
  })
  assert.equal(await navigationCount(),startTime,'Unexpected page reload before resize checks')
  await quality('auto')
  await page.waitForFunction(()=>window.resizes.length>=2,null,{timeout:20000})
  report.auto=await page.evaluate(()=>{window.slowDisplay=false;return window.resizes.slice()})
  for(let i=0;i<30;i++){
    const mode=i%2?'fast':'sharp'
    await quality(mode)
    await page.waitForFunction(ratio=>document.querySelector('#scene').width===Math.floor(1179*ratio),i%2?.8:1.6)
  }
  for(const [width,height] of [[910,760],[390,844],[1179,955]]){
    await page.setViewportSize({width,height})
    await page.waitForFunction(w=>document.querySelector('#scene').width===Math.floor(w*.8),width)
  }
  report.resizes=await page.evaluate(()=>window.resizes)
  report.losses=await page.evaluate(()=>window.losses)
  const blank=report.resizes.filter(r=>!r[2])
  console.log('resizes',report.resizes.length,'blank',blank.length,'load',report.loadMs)
  assert.deepEqual(errors,[])
  assert.equal(report.losses,0)
  if(!measure){
    assert.equal(blank.length,0)
    assert.ok(report.resizes.length>=35)
    // Draw-call budgets catch regression independently of machine speed.
    for(const r of report.routes) assert.ok(r.calls<3500,JSON.stringify(r))
    assert.ok(report.routes[0].distance>5)
  }
  await page.close()
} finally {
  await writeFile(join(dir,'metrics.json'),JSON.stringify(report,null,2))
  await closeRenderBrowser(browser)
}
