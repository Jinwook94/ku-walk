// Isolate the analytics endpoint, share sheet and chat from real user data.
import assert from 'node:assert/strict'
import {chromium} from 'playwright'
import {createServer} from 'vite'

const vite=await createServer({
  configFile:false,envFile:false,publicDir:false,appType:'custom',
  server:{host:'127.0.0.1',port:0,hmr:false},
  optimizeDeps:{noDiscovery:true},
  define:{'import.meta.env.VITE_ANALYTICS_URL':JSON.stringify('/test-events')},
})
const browser=await chromium.launch({channel:'chrome'})
try{
  await vite.listen()
  const page=await browser.newPage({reducedMotion:'reduce'})
  const errors=[]
  page.on('pageerror',e=>errors.push(e.message))
  await page.route('**/test.html',route=>route.fulfill({contentType:'text/html',body:'<!doctype html><body>'}))
  await page.goto(new URL('/test.html',vite.resolvedUrls.local[0]).href)
  await page.clock.install({time:new Date('2026-01-01T00:00:00Z')})
  await page.clock.pauseAt(new Date('2026-01-01T00:00:10Z'))
  const [first,second]=await page.evaluate(async()=>{
    const {bindHearts}=await import('/src/features/daejabo/hearts.ts')
    const {bindDaejabo}=await import('/src/features/daejabo/index.ts')
    const {posts}=await import('/src/features/daejabo/posts.ts')
    const {trackPage}=await import('/src/features/analytics/page.ts')
    window.requests=[]
    window.beacons=[]
    window.fetch=async(url,{body})=>{
      if(url!=='/test-events')throw Error('Unexpected endpoint')
      requests.push(JSON.parse(body))
      return {status:requests.length===1?503:202}
    }
    Object.defineProperty(navigator,'sendBeacon',{value:(_,body)=>{beacons.push(...JSON.parse(body));return true}})
    Object.defineProperty(navigator,'share',{value:async()=>{throw new DOMException('cancel','AbortError')}})
    trackPage('game')
    let east=false
    const hearts=bindHearts({
      heartCounts(requestId){
        queueMicrotask(()=>hearts.receive({type:'heartCounts',requestId,counts:{}}))
        return true
      },
      heartAdd(requestId){
        queueMicrotask(()=>hearts.receive({type:'heartSaved',requestId}))
        return true
      },
      reopenAfterFlood(){},
    },()=>crypto.randomUUID())
    hearts.status('ready')
    const board=bindDaejabo(hearts,()=>{},()=>east)
    board.button.hidden=false
    board.button.click()
    window.openLink=id=>{
      east=true
      history.replaceState(null,'','?view=ku-sci-east-board&daejabo='+id)
      board.openShared()
    }
    return posts.map(p=>String(p.id))
  })
  const tap=(selector,n=1)=>page.locator('.daejabo '+selector).first().evaluate((b,n)=>{for(let i=0;i<n;i++)b.click()},n)
  await tap('li .heart',235)
  await tap('li .share')
  await tap('li .read')
  await tap('article .heart',5)
  await page.clock.runFor(77)
  await tap('article .heart')
  await tap('article .share')
  await tap('.back')
  await page.clock.runFor(1423)
  const firstSend=await page.evaluate(()=>requests[0])
  assert.equal(firstSend.length,10)
  // A tap while retrying must never be merged into an already-sent insert ID.
  await tap('li .heart')
  await page.clock.runFor(3000)
  const retry=await page.evaluate(()=>requests[1])
  assert.deepEqual(retry.slice(0,firstSend.length),firstSend)
  assert.deepEqual(retry.at(-1).properties.click_offsets_ms,[0])
  assert.notEqual(retry.at(-1).$insert_id,firstSend[2].$insert_id)
  await tap('.close')
  await page.clock.runFor(50)
  await page.evaluate(id=>openLink(id),second)
  await tap('article .heart')
  await page.evaluate(()=>window.dispatchEvent(new Event('pagehide')))
  const events=[...retry,...await page.evaluate(()=>beacons)]
  assert.deepEqual(events.filter(e=>e.event==='page_viewed').map(e=>e.properties.entry_point),
    [undefined,'board','list','back','shared_link'])
  const clicks=events.filter(e=>e.event==='button_clicked').map(e=>e.properties)
  assert.deepEqual(clicks.filter(p=>p.button_name==='share_daejabo').map(p=>p.page_name),['daejabo_list','daejabo_detail'])
  const hearts=clicks.filter(p=>p.button_name==='heart_daejabo')
  assert.deepEqual(hearts.map(p=>p.click_offsets_ms.length),[100,100,35,6,1,1])
  assert.deepEqual(hearts[3].click_offsets_ms,[0,0,0,0,0,77])
  assert.ok(clicks.slice(0,-1).every(p=>p.target_resource_id===first&&p.location_id==='ku-political-gate-board-upper'))
  assert.equal(hearts.at(-1).target_resource_id,second)
  assert.equal(hearts.at(-1).location_id,'ku-sci-east-board')
  assert.ok(events.every(e=>!e.properties.url.includes('?')))
  assert.deepEqual(errors,[])
  console.log('Daejabo analytics passed: views, share cancellation, click timing, retries, shared links, pagehide')
}finally{
  await browser.close()
  await vite.close()
}
