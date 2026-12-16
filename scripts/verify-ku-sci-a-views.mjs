// Run with a production preview and an output directory outside the checkout.
// Pass e.g. A06 A08 A10_21_pad after the directory to inspect a subset.
import assert from 'node:assert/strict'
import {mkdir,readFile,writeFile} from 'node:fs/promises'
import {join} from 'node:path'
import {chromium} from 'playwright'

const [output,...subset]=process.argv.slice(2)
assert.ok(output,'Provide a screenshot directory')
const views=JSON.parse(await readFile(new URL('../docs/ku-science/views.json',import.meta.url),'utf8'))
const address=process.env.KU_PREVIEW_URL??'http://127.0.0.1:5611/'
const specs=subset.length?subset:[
  'A06','A08','A03','A01','A02','A04','A07','A10','A05','A09',
  'A08_21_pad','A06_17_pc','A07_12_pad','A03_17_pad','A01_21_pc','A04_12_pad','A10_21_pad',
]
const headings={A01:[155,206],A02:[148,201],A03:[92,130],A04:[42,339],
  A06:[90,55,111,131,169],A07:[49,10],A08:[312],A09:[75,96,130]}
const offsets={A01:[0,-15,-67],A08:[-3,2,0]}
const wrap=a=>Math.atan2(Math.sin(a),Math.cos(a))
await mkdir(output,{recursive:true})
const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']})

async function capture(spec){
  assert.match(spec,/^A(0[1-9]|10)(_(12|17|21)_(pc|pad))?$/)
  const [key,time='12',device='pc']=spec.split('_')
  const pad=device==='pad',viewport=pad?{width:1024,height:768}:{width:1040,height:685}
  const page=await browser.newPage({viewport,hasTouch:pad,isMobile:pad})
  const errors=[],angles={}
  page.on('pageerror',e=>errors.push(e.message))
  page.on('console',e=>{if(e.type()==='error')errors.push(e.text())})
  page.on('response',r=>{if(r.status()>=400)errors.push([r.status(),r.url()])})
  page.on('requestfailed',r=>errors.push([r.url(),r.failure()]))
  const {view:id,camera:[x,z,yaw]}=views.find(v=>v.key===key)
  const snapshot=()=>page.evaluate(()=>window.__KU_WALK__.snapshot())
  const shot=name=>page.screenshot({path:join(output,spec+name+'.jpg'),quality:96})
  await page.clock.setFixedTime(new Date('2026-12-15T'+time+':00:00+09:00'))
  const url=new URL(address)
  url.searchParams.set('view',id)
  await page.goto(url.href,{waitUntil:'domcontentloaded'})
  await page.waitForFunction(()=>window.__KU_WALK__?.snapshot().drawCalls>0,null,{timeout:120000})
  await page.waitForTimeout(4200)
  const {pose,view,lighting,fps,p95,loadMs,triangles,drawCalls}=await snapshot()
  assert.ok(Math.hypot(pose.x-x,pose.z-z)<.02&&Math.abs(wrap(view.yaw-yaw))<.002,spec)
  assert.ok(triangles>0&&drawCalls>0,spec)
  await shot('-hud')
  await page.addStyleTag({content:'body *:not(#scene){visibility:hidden!important} #scene{visibility:visible!important}'})
  await shot('')

  async function drag(dx,dy,wheel=0){
    // Stay within the canvas even for a 180-degree turn.
    const start=dx>0?170:860
    await page.mouse.move(start,320)
    await page.mouse.down()
    await page.mouse.move(start+dx,320+dy,{steps:10})
    await page.mouse.up()
    if(wheel)await page.mouse.wheel(0,wheel)
    await page.waitForTimeout(wheel||Math.abs(dx)>400?1800:1000)
    const result=await snapshot()
    assert.ok(Math.hypot(result.pose.x-x,result.pose.z-z)<.02,spec+' moved while rotating')
    return result.view
  }
  let current=view
  async function look(yaw,pitch,suffix){
    current=await drag(Math.round(wrap(yaw-current.yaw)/.006),Math.round((pitch-current.pitch)/.005))
    assert.ok(Math.abs(wrap(current.yaw-yaw))<.006&&Math.abs(current.pitch-pitch)<.006,spec+suffix)
    angles[suffix]=current
    await shot(suffix)
  }
  for(const angle of headings[spec]??[]){
    await look((180-angle)*Math.PI/180,spec==='A09'?(angle===75?-.18:angle===96?0:.34):spec==='A01'?.1:spec<'A06'?-.14:.34,'-'+String(angle).padStart(3,'0'))
  }
  if(['A07','A10','A03','A08','A09'].includes(spec))await look(view.yaw+Math.PI,.154,'-rev')
  if(current!==view)await look(view.yaw,view.pitch,'-return')
  if(offsets[spec]){
    angles.adjusted=await drag(...offsets[spec])
    await shot('-adj')
  }
  const result={spec,viewport,pose,view,lighting,fps,p95,loadMs,triangles,drawCalls,angles,errors}
  await writeFile(join(output,spec+'.json'),JSON.stringify(result,null,2)+'\n')
  console.log(JSON.stringify(result))
  await page.close()
  return errors
}

try{
  const failures=[]
  for(const spec of specs)failures.push(...await capture(spec))
  assert.deepEqual(failures,[])
}finally{
  await browser.close()
}
