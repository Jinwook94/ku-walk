// Walk the gate, the A09 junction (--north) the A08 frontage (--square) or the A06 fork (--east).
// The optional screenshots are kept outside the project by the caller.
import assert from 'node:assert/strict'
import {mkdir} from 'node:fs/promises'
import {join} from 'node:path'
import {chromium} from 'playwright'

const output=process.argv[2]
// Retain the positions in the panorama metadata as the default. --centre
// follows the painted line through the same opening with unchanged headings.
const centre=process.argv.includes('--centre')
if(output)await mkdir(output,{recursive:true})
const north=process.argv.includes('--north'),square=process.argv.includes('--square')
const east=process.argv.includes('--east')
const startScene=east?'a06':north?'a09':square?'a08':'a03'
const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']})
try{
  const page=await browser.newPage({viewport:{width:1040,height:685}})
  const errors=[]
  page.on('pageerror',e=>errors.push(e.message))
  page.on('console',e=>{if(e.type()==='error')errors.push(e.text())})
  page.on('response',r=>{if(r.status()>=400)errors.push([r.status(),r.url()])})
  page.on('requestfailed',r=>errors.push([r.url(),r.failure()]))
  await page.clock.setFixedTime(new Date('2026-12-15T12:00:00+09:00'))
  await page.goto(new URL('?view=ku-sci-'+startScene,process.env.KU_PREVIEW_URL??'http://127.0.0.1:5611/').href)
  await page.waitForFunction(()=>window.__KU_WALK__?.snapshot().drawCalls>0,null,{timeout:120000})
  await page.waitForTimeout(3800)
  await page.addStyleTag({content:'body *:not(#scene){visibility:hidden!important} #scene{visibility:visible!important}'})
  const snapshot=()=>page.evaluate(()=>window.__KU_WALK__.snapshot())
  const wrap=a=>Math.atan2(Math.sin(a),Math.cos(a))
  async function turn(yaw,pitch=0){
    const {view}=await snapshot()
    const dx=Math.round(wrap(yaw-view.yaw)/.006),dy=Math.round((pitch-view.pitch)/.005)
    if(!dx&&!dy)return
    const start=dx>0?164:864
    await page.mouse.move(start,340)
    await page.mouse.down()
    await page.mouse.move(start+dx,340+dy,{steps:12})
    await page.mouse.up()
    await page.waitForTimeout(260)
    const {view:next}=await snapshot()
    assert.ok(Math.abs(wrap(next.yaw-yaw))<.008&&Math.abs(next.pitch-pitch)<.008,'camera rotation')
  }
  async function walk(x,z){
    const {pose}=await snapshot()
    const distance=Math.hypot(x-pose.x,z-pose.z)
    await turn(Math.atan2(x-pose.x,z-pose.z))
    await page.keyboard.down('w')
    try{
      // Let the actual walk controller coast to rest after releasing W.
      await page.waitForFunction(({x,z,distance})=>{
        const {pose}=window.__KU_WALK__.snapshot()
        const remaining=Math.hypot(x-pose.x,z-pose.z)
        return remaining<.48||remaining>distance+1
      },{x,z,distance},{timeout:25000})
    }finally{await page.keyboard.up('w')}
    await page.waitForFunction(()=>Math.abs(window.__KU_WALK__.snapshot().pose.speed)<.035)
    const {pose:next}=await snapshot()
    assert.ok(Math.hypot(next.x-x,next.z-z)<.36,'missed gate waypoint '+JSON.stringify({x,z,next}))
  }
  async function look(id,pan,tilt){
    await turn((180-pan)*Math.PI/180,-Math.tan(tilt*Math.PI/180)/.9)
    await page.waitForTimeout(1200)
    const {pose,view,fps,triangles}=await snapshot()
    console.log(JSON.stringify({id,pose,view,fps,triangles}))
    if(output)await page.screenshot({path:join(output,id+'.jpg'),quality:95})
  }
  if(east){
    await look('A06',91,11)
    // G4 is the next September panorama, 0.68 m east and 4.9 m south.
    await walk(-714.58,448.16)
    await look('G4',80,0)
    await walk(-715.26,443.25)
    await walk(-707.2,443.25)
    await look('opening',91,2)
    await walk(-705,443.51)
    await walk(-700,442.02)
    await look('pines',77,12)
    await walk(-693,440.82)
    await walk(-689,439.7)
    await look('reverse',257,4)
    await walk(-693,440.82)
    await walk(-700,442.02)
    await walk(-705,443.51)
    await walk(-704,448.9)
    await look('south',351,6)
    await walk(-705,444.1)
    await walk(-707.2,443.25)
    await walk(-715.26,443.25)
    await look('return',91,11)
  }else if(north){
    await look('A09',119,12)
    await walk(-873.77,420.48)
    await look('R1',125,8)
    await walk(-875.7,416.1)
    await look('R2',127,8)
    await walk(-873.77,420.48)
    await walk(-871.92,424.98)
    await walk(-872.4,429.51)
    await look('W1',101,10)
    await walk(-875.9,432.38)
    await look('R6',120,10)
    await walk(-872.4,429.51)
    await walk(-871.92,424.98)
    await look('return',119,12)
  }else if(square){
    await look('A08',-54,12)
    await walk(-828.75,493.61)
    await walk(-832.99,496.15)
    await look('W3',34,13)
    await walk(-841.48,501.19)
    await look('R4',-8,17)
    await walk(-832.99,496.15)
    await walk(-828.75,493.61)
    await walk(-785.81,469.33)
    await look('return',-54,12)
  }else{
    await look('A03',169,1)
    if(process.argv.includes('--cj')){
      await walk(-724.5,403.5)
      await walk(-727.2,403.7)
      await look('upper-entry',182,-7)
      await walk(-727.6,413.9)
      await look('cj-fork',272,-4)
      await walk(-728.5,433.8)
      await look('upper-return',2,-6)
      await walk(-727.6,413.9)
      await walk(-727.2,403.7)
      await walk(-724.5,403.5)
    }else{
      if(centre)await walk(-716.25,409.05)
      else await walk(-718.9,408.9)
      await look('east',85,5)
      await look('west',251,0)
      if(centre)await walk(-715.92,413.95)
      else await walk(-718.57,413.8)
      await look('inner-west',262,0)
      await look('east-return',65,6)
      await walk(-717.04,428.47)
      await look('A04',3,0)
      await look('west-bank',280,5)
      await walk(-718.1,418.6)
      await look('west-return',339,0)
      await walk(-719.07,403.87)
      await look('apron',174,-23)
    }
    await walk(-719.11,398.83)
    await look('return',169,1)
  }
  assert.deepEqual(errors,[])
  await page.close()
}finally{await browser.close()}
