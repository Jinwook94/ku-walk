import assert from 'node:assert/strict'
import { chromium } from 'playwright'
import { closeRenderBrowser } from './close-render-browser.mjs'

const url=new URL(process.argv[2] || 'http://127.0.0.1:5173/')
assert.ok(['127.0.0.1','localhost','[::1]'].includes(url.hostname))
url.searchParams.set('view','ku-plaza-west')
const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']})
try{
  for(const touch of [false,true]){
    const page=await browser.newPage({viewport:{width:1024,height:768},hasTouch:touch,isMobile:touch,reducedMotion:'no-preference'})
    const errors=[]
    page.on('pageerror',e=>errors.push(e.message))
    const snapshot=()=>page.evaluate(()=>window.__KU_WALK__.snapshot())
    const select=mode=>touch ? page.locator('[data-mode='+mode+']').tap() : page.keyboard.press(mode==='fly'?'3':'2')
    const inProgress=()=>page.waitForFunction(()=>window.__KU_WALK__.snapshot().flightTransition>.35)
    const settled=()=>page.waitForFunction(()=>window.__KU_WALK__.snapshot().flightTransition===undefined)
    await page.goto(url.href,{waitUntil:'domcontentloaded',timeout:90000})
    await page.locator('#startup').waitFor({state:'hidden',timeout:120000})
    await page.waitForFunction(()=>window.__KU_WALK__?.snapshot().steps>2)
    const start=await snapshot()
    assert.equal(start.mode,'walk')
    const altitude=page.locator('#flight-controls')
    assert.equal(await altitude.isVisible(),false)
    for(const mode of ['fly','walk']){
      await select(mode)
      const heights=await page.evaluate(async()=>{
        const samples=[]
        for(let i=0;i<600;i++){
          await new Promise(requestAnimationFrame)
          const frame=window.__KU_WALK__.snapshot()
          samples.push(frame.cameraHeight)
          if(frame.flightTransition===undefined)break
        }
        return samples
      })
      const end=await snapshot()
      assert.equal(end.mode,mode)
      assert.equal(await altitude.isVisible(),!touch && mode==='fly')
      assert.ok(heights.length>2)
      assert.ok(heights.every((h,i)=>!i || (h-heights[i-1])*(mode==='fly'?1:-1)>=-.01))
      assert.ok(Math.abs(end.view.yaw-start.view.yaw)<.01)
      assert.ok(Math.abs(end.cameraHeight-(mode==='fly'?start.pose.y+35:start.cameraHeight))<.5)
    }
    await select('fly')
    await inProgress()
    await select('walk')
    await settled()
    assert.ok(Math.abs((await snapshot()).cameraHeight-start.cameraHeight)<.3)
    await select('fly')
    await inProgress()
    await page.keyboard.down('w')
    await page.waitForFunction(()=>window.__KU_WALK__.snapshot().pose.speed>1)
    const interrupted=await snapshot()
    assert.equal(interrupted.flightTransition,undefined)
    assert.ok(interrupted.cameraHeight<start.pose.y+34)
    await page.keyboard.up('w')
    await select('walk')
    await settled()
    const takeoff=(await snapshot()).pose
    await select('fly')
    await inProgress()
    await page.keyboard.press('r')
    await settled()
    const ascent=await snapshot()
    assert.equal(ascent.mode,'fly')
    assert.ok(Math.hypot(ascent.pose.x-takeoff.x,ascent.pose.z-takeoff.z)<.01,'R must not move the player during takeoff')
    await page.emulateMedia({reducedMotion:'reduce'})
    await page.goto(url.href,{waitUntil:'domcontentloaded',timeout:90000})
    await page.locator('#startup').waitFor({state:'hidden',timeout:120000})
    await page.waitForFunction(()=>window.__KU_WALK__?.snapshot().steps>2)
    await select('fly')
    const reduced=await snapshot()
    assert.equal(reduced.mode,'fly')
    assert.equal(reduced.flightTransition,undefined)
    assert.ok(Math.abs(reduced.pose.y-start.pose.y-35)<.5)
    if(!touch){
      const up=altitude.locator('[aria-keyshortcuts="E"]')
      const down=altitude.locator('[aria-keyshortcuts="Q"]')
      const changedBy=async delta=>page.waitForFunction(([y,d])=>{
        const value=window.__KU_WALK__.snapshot().pose.y-y
        return d>0 ? value>=d : value<=d
      },[reduced.pose.y,delta],{timeout:4000})
      await up.click()
      await changedBy(.99)
      assert.ok(Math.abs((await snapshot()).pose.y-reduced.pose.y-1)<.001)
      await down.click()
      await page.waitForFunction(y=>Math.abs(window.__KU_WALK__.snapshot().pose.y-y)<.001,reduced.pose.y)
      await page.keyboard.down('Space')
      await changedBy(2)
      await page.keyboard.up('Space')
      await page.keyboard.down('q')
      await changedBy(-2)
      await page.keyboard.up('q')
      await page.keyboard.down('e')
      await changedBy(2)
      await page.keyboard.up('e')
      await down.hover()
      await page.mouse.down()
      await changedBy(-3)
      await page.mouse.move(500,350)
      await page.mouse.up()
      const released=await snapshot()
      await page.waitForFunction(n=>window.__KU_WALK__.snapshot().steps>n+5,released.steps)
      assert.equal((await snapshot()).pose.y,released.pose.y)
    }
    assert.deepEqual(errors,[])
    console.log(touch?'Tablet':'Desktop','flight transitions passed')
    await page.close()
  }
}finally{await closeRenderBrowser(browser)}
