// Run against a local production preview. Records application-owned WebGL
// resources and tile residency across two laps, including the transitions.
import assert from 'node:assert/strict'
import {mkdir,writeFile} from 'node:fs/promises'
import {join} from 'node:path'
import {chromium} from 'playwright'
import {createServer} from 'vite'
import {closeRenderBrowser} from './close-render-browser.mjs'

const args=process.argv.slice(2)
const [base,output]=args.filter(arg=>!arg.startsWith('--'))
const url=new URL(base??'http://127.0.0.1:5173/')
assert(['localhost','127.0.0.1','[::1]'].includes(url.hostname))
const out=output??'output/ku-memory/science-'+Date.now()
const quality=args.includes('--fast')?'fast':'auto'
const viewport=args.includes('--portrait')?{width:820,height:1180}:{width:1180,height:820}
await mkdir(out,{recursive:true})
const vite=await createServer({configFile:false,appType:'custom',optimizeDeps:{noDiscovery:true},
  server:{middlewareMode:true,ws:false,watch:null}})
let targets
try{
  const {scienceObservations,sciencePlaces}=await vite.ssrLoadModule('/src/anam-places.ts')
  targets={...scienceObservations(),...sciencePlaces}
}finally{await vite.close()}

const browser=await chromium.launch({channel:'chrome'})
const errors=[],samples=[]
let version
try{
  const page=await browser.newPage({viewport,screen:viewport,hasTouch:true,deviceScaleFactor:2,locale:'ko-KR',timezoneId:'Asia/Seoul'})
  page.setDefaultTimeout(90000)
  page.on('pageerror',e=>errors.push(e.message))
  page.on('response',r=>{if(r.status()>=400)errors.push([r.status(),r.url()])})
  page.on('console',m=>{
    if(m.type()==='error'||/Rebuilding world|Unable to restore|Restoring the world/.test(m.text()))errors.push(m.text().slice(0,300))
  })
  await page.addInitScript(()=>{
    Object.defineProperty(navigator,'hardwareConcurrency',{get:()=>8})
    Object.defineProperty(navigator,'connection',{get:()=>({saveData:false,effectiveType:'4g'})})
    window.lost=0
    document.addEventListener('webglcontextlost',()=>window.lost++,true)
  })
  const world=await (await page.request.get(new URL('ku-world/index.json',url).href)).json()
  version=world.version
  const assets=await (await page.request.get(new URL('gpu-textures/index.json',url).href)).json()
  const {signs}=await (await page.request.get(new URL('ku-shops/index.json',url).href)).json()
  const variants=new Set(['ASTC','BC7','ETC2'].map(kind=>assets[signs.file][kind].file))
  let signRequests=0
  page.on('response',r=>{
    if(r.ok() && variants.has(new URL(r.url()).pathname.split('/').pop()))signRequests++
  })
  await page.goto(new URL('?view=ku-sci-a03',url).href,{waitUntil:'domcontentloaded'})
  await page.locator('#startup').waitFor({state:'hidden'})
  if(quality==='fast')await page.selectOption('#quality',quality,{force:true})
  const places=await page.locator('[data-campus="science"] [data-scene]').evaluateAll(nodes=>nodes.map(n=>n.dataset.scene))
  assert(places.length>0 && new Set(places).size===places.length)
  for(let lap=1;lap<=2;lap++)for(const site of places){
    const {camera:[x,z,yaw],zoom=1,pitch=0}=targets[site]
    const frames=await page.evaluate(site=>{
      const n=window.__KU_WALK__.snapshot().presentedFrames
      document.querySelector('#places').click()
      document.querySelector('[data-scene="'+site+'"]').click()
      return n
    },site)
    // Dwell at the heaviest menu view so idle prefetch cannot escape
    // measurement just because the next teleport happened quickly.
    const dwell=site==='ku-sci-hana-square'?150:20
    await page.waitForFunction(({frames,x,z,zoom,dwell})=>{
      const s=window.__KU_WALK__.snapshot()
      const {stream,tiles,shops}=s.graphics
      return Math.hypot(s.pose.x-x,s.pose.z-z)<.05 && Math.abs(s.view.zoom-zoom)<.001 &&
        s.state.activity==='playing' && s.presentedFrames>=frames+dwell && tiles.resident &&
        stream && !stream.blocked && !stream.busy && !tiles.lod.active && !shops.pending
    },{frames,x,z,zoom,dwell})
    const s=await page.evaluate(()=>{
      const {pose,view,graphics,presentedFrames,triangles,drawCalls,renderRatio,state}=window.__KU_WALK__.snapshot()
      const {gpu,memory,tiles,stream,compression,shops}=graphics
      return {pose,view,presentedFrames,triangles,drawCalls,renderRatio,quality:state.quality.mode,gpu,memory,tiles,stream,compression,
        shopPixels:shops.pixels,shopSource:shops.source,lost:window.lost}
    })
    samples.push({lap,site,...s})
    console.log(lap,site,...[s.tiles.decoded,s.tiles.peak,s.gpu.bytes,s.gpu.peak,s.memory.sources].map(b=>(b/2**20).toFixed(1)))
    assert(Math.abs(s.view.pitch-pitch)<.001 && Math.abs(s.view.yaw-yaw)<.001,site+' camera')
    assert.equal(s.quality,quality)
    if(quality==='fast')assert.equal(s.renderRatio,.8)
    assert(s.tiles.horizon?.active && s.tiles.horizon.triangles>0 && s.drawCalls>0 && s.triangles>0,site)
    assert(s.gpu.enabled && s.gpu.bytes>0 && !s.gpu.resets && !s.lost,site)
    assert(!s.stream.failed && !s.tiles.lod.errors && s.shopSource==='archive',site)
    assert(s.tiles.lod.bytes+s.tiles.lod.reserved<=s.tiles.lod.limit)
    if(lap===1 && ['ku-sci-a03','ku-sci-hana-square','ku-sci-nobel','ku-sci-jung','ku-sci-new-engineering'].includes(site))
      await page.screenshot({path:join(out,site+'.png')})
  }
  const {tiles,gpu,memory,compression}=samples.at(-1)
  console.log({version,visits:samples.length,signRequests,decodedPeak:tiles.peak,gpuPeak:gpu.peak,memoryPeak:memory.peak})
  assert(signRequests>0,'GPU sign atlas was skipped')
  assert.equal(compression.live,Object.keys(assets).length)
  assert.equal(compression.fallbacks,0)
  assert(compression.bytes<48*2**20)
  assert(tiles.peak<=tiles.budget && gpu.peak<=memory.gpuLimit,'Memory budget exceeded on the science menu route')
  assert.deepEqual(errors,[])
}finally{
  await writeFile(join(out,'route.json'),JSON.stringify({version,quality,viewport,samples,errors},null,2)+'\n')
  await closeRenderBrowser(browser)
}
