// Repeatable local comparison with one allocation counter for both builds.
// Start two production previews and pass --reference=http://127.0.0.1:5174/
// to include a build that predates the built-in GPU counters.
import assert from 'node:assert/strict'
import {mkdir,writeFile} from 'node:fs/promises'
import {buildSync} from 'esbuild'
import {webkit} from 'playwright'

const args=process.argv.slice(2)
const current=args.find(a=>!a.startsWith('--'))??'http://127.0.0.1:5173/'
const reference=args.find(a=>a.startsWith('--reference='))?.slice(12)
const runs=reference?{reference,current}:{current}
const directory='output/ku-memory/route-'+Date.now()
const ledger=buildSync({bundle:true,write:false,format:'iife',platform:'browser',
  stdin:{resolveDir:process.cwd(),contents:`
    import {gpuMemory} from './src/gpu-memory.ts'
    Object.defineProperty(navigator,'maxTouchPoints',{get:()=>5})
    const get=HTMLCanvasElement.prototype.getContext
    HTMLCanvasElement.prototype.getContext=function(...args){
      const context=get.apply(this,args)
      if(args[0]==='webgl2' && context && this.id==='scene' && !window.ledger)window.ledger=gpuMemory(context)
      return context
    }
  `}}).outputFiles[0].text
await mkdir(directory,{recursive:true})

async function measure(url,width,height){
  const browser=await webkit.launch()
  const records=[],errors=[]
  try{
    const page=await browser.newPage({viewport:{width,height},hasTouch:true,deviceScaleFactor:2,isMobile:true,locale:'ko-KR'})
    await page.addInitScript({content:ledger})
    page.on('pageerror',err=>errors.push(err.message))
    page.on('response',res=>{if(res.status()>=400)errors.push([res.status(),res.url()])})
    async function record(place){
      const value=await page.evaluate(()=>{
        const {graphics,loadMs,renderRatio,triangles,drawCalls,presentedFrames,lighting}=window.__KU_WALK__.snapshot()
        const {tiles,compression,rooms,memory,shops,stream}=graphics
        return {gpu:window.ledger.snapshot(),loadMs,renderRatio,lighting,triangles,drawCalls,presentedFrames,
          tiles,compression,rooms,memory,shops:shops?.pixels,stream}
      })
      assert(value.gpu.enabled && value.gpu.bytes>0)
      assert(!value.stream?.failed)
      records.push({place,...value})
    }
    await page.goto(new URL('?view=',url).href,{waitUntil:'domcontentloaded'})
    await page.locator('#startup').waitFor({state:'hidden',timeout:90000})
    await record('entry')
    await page.waitForTimeout(3800)
    await record('rest')
    for(const id of ['anam-exit2','chamsari-gil','ku-main-hall-front','ku-law-gate','ku-main-gate']){
      await page.evaluate(name=>{
        document.querySelector('#places').click()
        document.querySelector('[data-scene="'+name+'"]').click()
      },id)
      await page.waitForTimeout(2400)
      await record(id)
      if(id==='chamsari-gil'){
        await page.keyboard.down('ArrowRight')
        await page.waitForTimeout(3200)
        await page.keyboard.up('ArrowRight')
        await record('turn')
      }
    }
    await page.waitForTimeout(1500)
    await record('finish')
    return {engine:browser.version(),width,height,errors,records}
  }finally{await browser.close()}
}
let failed=false
for(const [w,h] of [[1180,820],[820,1180]])for(const [tag,url] of Object.entries(runs)){
  assert.ok(['localhost','127.0.0.1','[::1]'].includes(new URL(url).hostname))
  const result=await measure(url,w,h)
  const file=directory+'/'+tag+'-'+w+'x'+h+'.json'
  await writeFile(file,JSON.stringify(result,null,2)+'\n')
  const {gpu,tiles,compression}=result.records.at(-1)
  failed ||= !!(result.errors.length||gpu.resets||tiles.lod?.errors||compression?.fallbacks)
  console.log(file,{gpuPeakMiB:Math.round(gpu.peak/1048576),tilePeakMiB:Math.round(tiles.peak/1048576),
    resets:gpu.resets,compression,errors:result.errors})
}
if(failed)process.exitCode=1
