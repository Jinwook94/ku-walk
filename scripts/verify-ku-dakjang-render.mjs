// node --experimental-strip-types scripts/verify-ku-dakjang-render.mjs http://127.0.0.1:5173
import assert from 'node:assert/strict'
import {mkdir} from 'node:fs/promises'
import {createRequire} from 'node:module'
import {dakjangCornerView} from '../src/ku-dakjang-layout.ts'

const {chromium}=createRequire(import.meta.url)('playwright')
const origin=new URL(process.argv[2]??'http://127.0.0.1:5173')
assert.ok(['127.0.0.1','localhost','[::1]'].includes(origin.hostname))
const output='output/playwright/dakjang-trees'
await mkdir(output,{recursive:true})
const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']})
try {
  for(const [view,fail] of [['ku-dakjang-gate',false],['ku-dakjang-gate',true],['naks-exit6-poles',false]]) {
    const page=await browser.newPage({viewport:{width:1200,height:760}})
    const errors=[]
    const treeFile='/vegetation/nakseongdae-plane-tree.glb'
    let requested=0
    page.on('pageerror',e=>errors.push(e.message))
    page.on('response',r=>{if(r.status()>=400) errors.push(r.url()+' '+r.status())})
    page.on('console',m=>{
      if(m.type()==='error' && !(fail && m.location().url.endsWith(treeFile))) errors.push(m.text())
    })
    await page.route('**'+treeFile,route=>{
      requested++
      return fail?route.abort():route.continue()
    })
    await page.goto(new URL('/?view='+view,origin).href,{waitUntil:'domcontentloaded'})
    await page.waitForFunction(failed=>{
      const s=window.__KU_WALK__?.snapshot()
      return s?.graphics.trees && (failed?s.state.stationTrees==='failed':s.graphics.stationTrees)
    },fail,{timeout:120000})
    await page.locator('#startup').waitFor({state:'hidden'})
    const {region,graphics,pose}=await page.evaluate(()=>window.__KU_WALK__.snapshot())
    assert.equal(requested,1)
    assert.equal(graphics.stationTrees,!fail)
    if(view==='ku-dakjang-gate') {
      assert.equal(region,'korea-university')
      assert.ok(Math.hypot(pose.x-dakjangCornerView[0],pose.z-dakjangCornerView[1])<.1)
    } else assert.equal(region,'nakseongdae')
    const path=output+'/'+view+(fail?'-fallback':'')+'.jpg'
    await page.screenshot({path,quality:92})
    assert.deepEqual(errors,[])
    console.log(path,pose.x,pose.z,graphics.stationTrees)
    await page.close()
  }
} finally {
  await browser.close()
}
