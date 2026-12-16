// Run against a local Vite server with node scripts/verify-touch-hints.mjs <origin>.
import assert from 'node:assert/strict'
import {chromium} from 'playwright'

const origin=new URL(process.argv[2]??'http://127.0.0.1:5173')
assert.ok(['127.0.0.1','localhost','[::1]'].includes(origin.hostname))
const browser=await chromium.launch({channel:'chrome'})
try {
  const page=await browser.newPage({hasTouch:true,isMobile:true,locale:'ko-KR',
    viewport:{width:411,height:780},reducedMotion:'reduce'})
  // Exercise the real startup UI without loading the entire 3D world.
  await page.route('**/src/bootstrap.ts*',route=>route.fulfill({contentType:'application/javascript',body:`
    import '/src/style.css'
    import {bootLocalization} from '/src/i18n/dom.ts'
    import {startup} from '/src/startup.ts'
    await bootLocalization()
    sessionStorage.setItem('ku-walk.landscape-hint-seen','1')
    startup.finish()
  `}))
  await page.addInitScript(()=>{
    Object.defineProperty(document,'visibilityState',{get:()=>window.visibility??'visible'})
  })
  const hint=page.locator('#landscape-hint')
  await page.goto(origin.href)
  await hint.waitFor({state:'visible',timeout:3000})
  assert.deepEqual((await hint.innerText()).split('\n'),[
    'PC에서 더 쾌적하게 즐길 수 있어요.',
    '가로로 돌리면 더 넓게 볼 수 있어요.',
  ])
  // Interrupt the first visit before the user has had time to read.
  await page.reload()
  await hint.waitFor({state:'visible',timeout:3000})
  const visibility=state=>page.evaluate(value=>{
    window.visibility=value
    document.dispatchEvent(new Event('visibilitychange'))
  },state)
  await visibility('hidden')
  await page.waitForTimeout(5200)
  await visibility('visible')
  await page.setViewportSize({width:780,height:411})
  await hint.locator('span:last-child').waitFor({state:'hidden'})
  assert.equal(await hint.innerText(),'PC에서 더 쾌적하게 즐길 수 있어요.')
  await hint.waitFor({state:'hidden',timeout:6500})
  await page.reload()
  await page.locator('#startup').waitFor({state:'hidden'})
  assert.equal(await hint.textContent(),'')
} finally {
  await browser.close()
}
