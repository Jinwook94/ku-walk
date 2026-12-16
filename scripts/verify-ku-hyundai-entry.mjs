// node scripts/verify-ku-hyundai-entry.mjs http://127.0.0.1:5173
import assert from 'node:assert/strict'
import {createRequire} from 'node:module'

const {chromium}=createRequire(import.meta.url)('playwright')
const origin=new URL(process.argv[2] ?? 'http://127.0.0.1:5173')
assert.ok(['127.0.0.1','localhost','[::1]'].includes(origin.hostname))
const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']})
try {
  const page=await browser.newPage({viewport:{width:900,height:588}})
  const errors=[]
  page.on('pageerror',e=>errors.push(e.message))
  page.on('console',m=>{if(m.type()==='error')errors.push(m.text())})
  await page.goto(new URL('/?view=ku-hyundai',origin).href)
  await page.locator('#startup').waitFor({state:'hidden',timeout:120000})
  await page.waitForFunction(()=>window.__KU_WALK__?.snapshot().state.activity==='playing',null,{timeout:120000})
  const snapshot=()=>page.evaluate(()=>window.__KU_WALK__.snapshot())
  const start=(await snapshot()).pose
  // Test the game dispatcher as well as the individual building's floor function.
  for(const key of ['w','s']){
    await page.keyboard.down(key)
    try {
      await page.waitForFunction(({start,key})=>{
        const {pose,campusSection}=window.__KU_WALK__.snapshot()
        const distance=Math.hypot(pose.x-start.x,pose.z-start.z)
        return key==='w' ? distance>30 && campusSection==='현대자동차경영관 1층' :
          distance<4 && !campusSection && Math.abs(pose.y-start.y)<1
      },{start,key},{timeout:90000})
    } finally {
      await page.keyboard.up(key)
    }
    const state=await snapshot()
    console.log(key,state.campusSection||'courtyard',state.pose)
  }
  assert.deepEqual(errors,[])
} finally {
  await browser.close()
}
