// Run against local Vite. Capture the share payload and clipboard in the page.
import assert from 'node:assert/strict'
import {chromium} from 'playwright'

const origin=new URL(process.argv[2]??'http://127.0.0.1:5173')
assert.ok(['localhost','127.0.0.1','[::1]'].includes(origin.hostname))
const browser=await chromium.launch({channel:'chrome'})
try {
  for(const [east,view] of [[false,'ku-political-gate-board-upper'],[true,'ku-sci-east-board']]){
    const page=await browser.newPage({viewport:{width:east?360:1100,height:800}})
    const errors=[]
    page.on('pageerror',error=>errors.push(error.message))
    await page.route('**/api/analytics/events',route=>route.fulfill({status:202}))
    await page.route('**/share-test.html*',route=>route.fulfill({contentType:'text/html',body:'<!doctype html><body>'}))
    await page.goto(new URL('/share-test.html?unrelated=1#test',origin).href)
    const posts=await page.evaluate(async east=>{
      const {posts}=await import('/src/features/daejabo/posts.ts')
      const {bindDaejabo}=await import('/src/features/daejabo/index.ts')
      const {bindHearts}=await import('/src/features/daejabo/hearts.ts')
      const hearts=bindHearts({reopenAfterFlood(){}},()=>crypto.randomUUID())
      hearts.status('disabled')
      const board=bindDaejabo(hearts,()=>{},()=>east)
      const shares=[],copies=[]
      Object.defineProperty(navigator,'share',{configurable:true,value:async data=>shares.push(data)})
      Object.defineProperty(navigator,'clipboard',{value:{writeText:async url=>copies.push(url)}})
      window.test={board,shares,copies}
      board.button.hidden=false
      board.button.click()
      return posts.map(({id,title,url})=>({id,title,url}))
    },east)
    const expected=posts.map(({id,title})=>({title,url:new URL('/?view='+view+'&daejabo='+id,origin).href}))
    const dialog=page.locator('dialog.daejabo')
    await dialog.locator('li .share').evaluateAll(buttons=>buttons.forEach(b=>b.click()))
    assert.deepEqual(await page.evaluate(()=>window.test.shares),expected)
    assert.equal(await dialog.locator('article').isVisible(),false)
    await dialog.locator('.filters button').nth(1).click()
    const row=dialog.locator('li').first()
    await row.locator('.share').click()
    const shared=await page.evaluate(()=>window.test.shares.at(-1))
    assert.equal(shared.title,await row.locator('strong').textContent())
    await row.locator('.read').click()
    assert.equal(page.url(),shared.url)
    const share=dialog.locator('article .share')
    await share.click()
    assert.deepEqual(await page.evaluate(()=>window.test.shares.at(-1)),shared)
    await page.evaluate(()=>Object.defineProperty(navigator,'share',{value:async()=>{throw new DOMException('cancel','AbortError')}}))
    await share.click()
    assert.deepEqual(await page.evaluate(()=>window.test.copies),[])
    await page.evaluate(()=>Object.defineProperty(navigator,'share',{value:undefined}))
    await share.click()
    assert.deepEqual(await page.evaluate(()=>window.test.copies),[shared.url])
    await dialog.locator('.back').click()
    assert.ok(page.url().endsWith('/share-test.html?unrelated=1#test'))
    await dialog.locator('.close').click()

    // A shared URL must identify the original text even if its list position changes.
    const opened=await page.evaluate(async links=>{
      const {board}=window.test
      const result=[]
      for(const {url} of links){
        history.replaceState(null,'',url)
        board.openShared()
        const article=board.dialog.querySelector('article:not([hidden])')
        result.push([article.querySelector('h3').textContent,article.querySelector('a').href])
        await new Promise(resolve=>{
          board.dialog.addEventListener('close',()=>resolve(),{once:true})
          board.dialog.close()
        })
      }
      return result
    },expected)
    assert.deepEqual(opened,posts.map(({title,url})=>[title,url]))
    await page.evaluate(()=>{
      history.replaceState(null,'','?daejabo=missing')
      window.test.board.openShared()
    })
    assert.equal(await dialog.locator('ol').isVisible(),true)
    assert.equal(await dialog.locator('li .share').count(),posts.length)
    assert.equal(await dialog.locator('article').isVisible(),false)
    assert.deepEqual(errors,[])
    console.log(view,posts.length,'share links and details passed')
    await page.close()
  }
}finally{
  await browser.close()
}
