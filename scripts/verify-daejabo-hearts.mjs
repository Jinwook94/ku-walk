// Run against local Vite. Never connect the test to the real chat service.
import assert from 'node:assert/strict'
import {chromium} from 'playwright'

const origin=new URL(process.argv[2]??'http://127.0.0.1:5173')
assert.ok(['127.0.0.1','localhost','[::1]'].includes(origin.hostname))
const browser=await chromium.launch({channel:'chrome'})
try {
  const page=await browser.newPage({reducedMotion:'reduce',viewport:{width:360,height:720}})
  const errors=[]
  page.on('pageerror',e=>errors.push(e.message))
  await page.route('**/api/analytics/events',route=>route.fulfill({status:202}))
  await page.route('**/hearts-test.html',route=>route.fulfill({contentType:'text/html',body:'<!doctype html><body>'}))
  await page.goto(new URL('/hearts-test.html',origin).href)
  await page.clock.install({time:new Date('2026-01-01T00:00:00Z')})
  await page.clock.pauseAt(new Date('2026-01-01T00:00:10Z'))
  const ids=await page.evaluate(async()=>{
    const {bindHearts}=await import('/src/features/daejabo/hearts.ts')
    const {bindDaejabo}=await import('/src/features/daejabo/index.ts')
    const {posts}=await import('/src/features/daejabo/posts.ts')
    const writes=[],reads=[]
    const hearts=bindHearts({
      reopenAfterFlood(){},
      heartCounts(id){reads.push(id);return true},
      heartAdd(id,adds){writes.push({id,adds});return true},
    },()=>crypto.randomUUID())
    const board=bindDaejabo(hearts,()=>{},()=>false)
    const snapshot=counts=>hearts.receive({type:'heartCounts',requestId:reads.at(-1),counts})
    const ack=()=>hearts.receive({type:'heartSaved',requestId:writes.at(-1).id})
    window.test={hearts,writes,reads,snapshot,ack}
    hearts.status('ready')
    board.button.hidden=false
    board.button.click()
    snapshot({})
    return posts.map(post=>post.id)
  })
  const [first,second]=ids
  const buttons=page.locator('.daejabo li .heart')
  const tap=(index,n)=>buttons.nth(index).evaluate((el,times)=>{for(let i=0;i<times;i++)el.click()},n)
  const writes=()=>page.evaluate(()=>window.test.writes)
  const ack=()=>page.evaluate(()=>window.test.ack())
  assert.equal(await buttons.count(),ids.length)
  await tap(0,35)
  await tap(1,6)
  assert.equal(await buttons.first().innerText(),'35')
  assert.equal(await page.locator('.spark').count(),0)
  await page.clock.runFor(699)
  assert.equal((await writes()).length,0)
  await page.clock.runFor(1)
  assert.deepEqual((await writes()).map(w=>w.adds),[{[first]:35,[second]:6}])

  // Drop the first acknowledgement, then reconnect with the original UUID.
  await page.evaluate(()=>{
    const {hearts}=window.test
    hearts.status('reconnecting')
    hearts.status('ready')
  })
  const retry=await writes()
  assert.equal(retry.length,2)
  assert.deepEqual(retry[1],retry[0])
  await ack()
  await page.evaluate(counts=>window.test.snapshot(counts),{[first]:35,[second]:6})
  assert.equal(await buttons.first().innerText(),'35')

  await tap(0,235)
  assert.equal(await buttons.first().innerText(),'270')
  await page.clock.runFor(700)
  assert.equal((await writes()).length,3) // Only one outstanding write.
  await ack()
  await ack()
  await ack()
  assert.deepEqual((await writes()).slice(2).map(w=>w.adds[first]),[100,100,35])
  assert.equal(await page.evaluate(()=>Object.keys(localStorage).filter(k=>k.startsWith('ku-walk-hearts:')).length),0)

  // Continuous tapping still flushes at 2.5 seconds.
  for(let i=0;i<5;i++){
    await tap(1,1)
    await page.clock.runFor(500)
  }
  assert.deepEqual((await writes()).at(-1).adds,{[second]:5})
  await ack()
  await page.locator('.daejabo .read').first().evaluate(el=>el.click())
  await page.locator('.daejabo article .heart').evaluate(el=>el.click())
  await page.locator('.daejabo .back').evaluate(el=>el.click())
  assert.equal(await buttons.first().innerText(),'271')
  await page.locator('.daejabo .close').evaluate(el=>new Promise(resolve=>{
    el.closest('dialog').addEventListener('close',()=>resolve(),{once:true})
    el.click()
  }))
  assert.deepEqual((await writes()).at(-1).adds,{[first]:1})
  await ack()
  await page.clock.runFor(30_000)
  assert.equal(await page.evaluate(()=>window.test.reads.length),2)
  assert.deepEqual(errors,[])
  console.log('Daejabo hearts passed: batching, reconnect, repeated taps, reduced motion, detail, close')
}finally{
  await browser.close()
}
