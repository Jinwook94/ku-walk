// node scripts/verify-drive-mode.mjs http://127.0.0.1:5173/
import assert from 'node:assert/strict'
import {chromium} from 'playwright'
import {closeRenderBrowser} from './close-render-browser.mjs'

const base=new URL(process.argv[2]??'http://127.0.0.1:5173/')
assert.ok(['127.0.0.1','localhost','[::1]'].includes(base.hostname))
const browser=await chromium.launch({channel:'chrome'})
try {
  const page=await browser.newPage({locale:'ko-KR'})
  const errors=[]
  page.on('pageerror',error=>errors.push(error.message))
  await page.goto(base.href,{waitUntil:'domcontentloaded'})
  await page.locator('#startup').waitFor({state:'hidden',timeout:90000})
  const snapshot=()=>page.evaluate(()=>{
    const {mode,pose,campusSection}=window.__KU_WALK__.snapshot()
    return {mode,pose,campusSection}
  })
  const drive=page.locator('button[data-mode="drive"]')
  for(const [id,input] of [
    ['ku-sci-asan','click'],['ku-sci-asan','key'],['ku-sci-asan','flight'],
    ['ku-sci-hana-square','key'],['ku-sci-life-west','click'],
    ['ku-plaza-east-stairs','click'],['ku-main-gate','key'],
  ]) {
    const tab=id.startsWith('ku-sci-')?'science':'humanities'
    await page.locator('#places').click()
    await page.locator(`[data-campus-tab="${tab}"]`).click()
    await page.locator(`[data-scene="${id}"]`).click()
    const start=await snapshot()
    assert.equal(start.mode,'walk',id)
    if(input==='flight'){
      await page.keyboard.press('3')
      assert.equal((await snapshot()).mode,'fly',id)
    }
    if(input==='click')await drive.click()
    else await page.keyboard.press('1')
    const {mode,pose,campusSection}=await snapshot()
    assert.equal(mode,'drive',id+' '+input)
    assert.equal(await drive.getAttribute('aria-pressed'),'true',id)
    assert.equal(campusSection,undefined,id)
    const distance=Math.hypot(pose.x-start.pose.x,pose.z-start.pose.z)
    if(id==='ku-main-gate')assert.equal(distance,0)
    else assert.ok(distance>3 && distance<35,id)
    await page.keyboard.down('w')
    try {
      await page.waitForFunction(({x,z})=>{
        const car=window.__KU_WALK__.snapshot().pose
        return Math.hypot(car.x-x,car.z-z)>1
      },pose,{timeout:10000})
    } finally {
      await page.keyboard.up('w')
    }
    console.log(id,input,'drive',distance.toFixed(1)+' m')
  }
  assert.deepEqual(errors,[])
} finally {await closeRenderBrowser(browser)}
