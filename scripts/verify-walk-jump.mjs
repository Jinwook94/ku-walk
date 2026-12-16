import assert from 'node:assert/strict'
import { chromium } from 'playwright'
import { closeRenderBrowser } from './close-render-browser.mjs'

const url=new URL(process.argv[2] || 'http://127.0.0.1:5173/')
assert.ok(['127.0.0.1','localhost','[::1]'].includes(url.hostname))
url.searchParams.set('view','ku-plaza-west')
const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']})
try{
  const page=await browser.newPage({viewport:{width:1041,height:854}})
  const errors=[]
  page.on('pageerror',e=>errors.push(e.message))
  const snapshot=()=>page.evaluate(()=>window.__KU_WALK__.snapshot())
  const landed=()=>page.waitForFunction(()=>window.__KU_WALK__.snapshot().jumpHeight===0)
  const airborne=()=>page.waitForFunction(()=>window.__KU_WALK__.snapshot().jumpHeight>.1)
  await page.goto(url.href,{waitUntil:'domcontentloaded',timeout:90000})
  await page.locator('#startup').waitFor({state:'hidden',timeout:120000})
  await page.waitForFunction(()=>window.__KU_WALK__?.snapshot().steps>5)
  const jump=page.locator('#jump')
  assert.ok(await jump.isVisible())
  await page.locator('.keyboard-hints').screenshot({path:'output/playwright/walk-jump-hud.png'})
  const start=await snapshot()
  await page.keyboard.down('Space')
  await airborne()
  await page.keyboard.down('Space')
  const apex=await page.evaluate(async()=>{
    let max=0
    for(let i=0;i<180;i++){
      const frame=window.__KU_WALK__.snapshot()
      max=Math.max(max,frame.cameraHeight)
      if(frame.jumpHeight===0)break
      await new Promise(requestAnimationFrame)
    }
    return max
  })
  assert.ok(Math.abs(apex-start.cameraHeight-.5)<.04)
  await page.waitForTimeout(180)
  assert.equal((await snapshot()).jumpHeight,0)
  await page.keyboard.up('Space')
  await page.keyboard.down('w')
  await page.keyboard.down('Shift')
  await page.keyboard.press('Space')
  await airborne()
  await landed()
  await page.keyboard.up('w')
  await page.keyboard.up('Shift')
  const end=await snapshot()
  assert.ok(Math.hypot(end.pose.x-start.pose.x,end.pose.z-start.pose.z)>1)
  await jump.click()
  await airborne()
  await page.keyboard.press('3')
  assert.ok(await jump.isHidden())
  assert.equal((await snapshot()).jumpHeight,0)
  await page.keyboard.press('2')
  await page.waitForFunction(()=>window.__KU_WALK__.snapshot().flightTransition===undefined)
  const takeoff=(await snapshot()).pose
  await page.keyboard.press('Space')
  await airborne()
  await page.keyboard.press('r')
  await landed()
  const landing=(await snapshot()).pose
  assert.ok(Math.hypot(landing.x-takeoff.x,landing.z-takeoff.z)<.01,'R must not move the player during a jump')
  assert.deepEqual(errors,[])
  console.log('Walking, sprint, hold, pointer, mode change and jump position passed')
}finally{await closeRenderBrowser(browser)}
