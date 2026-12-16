// From ku-walk run: npm run audit:ku-memory -- [new-directory]
import {fileURLToPath} from 'node:url'
import {resolve,join} from 'node:path'
import {readFileSync,mkdirSync,writeFileSync} from 'node:fs'
import {createHash} from 'node:crypto'
import {execFileSync} from 'node:child_process'
import assert from 'node:assert/strict'
const base=fileURLToPath(new URL('.',import.meta.url))
const target=resolve(process.argv[2] || join('output','ku-memory','run-'+Date.now()))
const read=file=>readFileSync(file,'utf8')
const sha=s=>createHash('sha256').update(s).digest('hex')
function sources(){
  const main=read('src/main.ts')
  assert.match(main,/new PerspectiveCamera\(baseFov, innerWidth \/ innerHeight, \.20, worldFar\)/)
  assert.match(main,/nextCamera\.set\(pose\.x,y\+1\.72,pose\.z\)/)
  assert.match(main,/nextLook\.set\(pose\.x\+dx\*10,y\+1\.7-pitchOffset\*9,pose\.z\+dz\*10\)/)
  const files=['world-lod','world-horizon','world-details','render-memory','world-tiles','world-demand','mesh-transfer','ku-shop-visibility','render-capacity','geo','ku-shop-clusters','ku-shop-facing']
  const paths=[...files.map(f=>'src/'+f+'.ts'),'index.html','src/anam-places.ts','src/features/guestbook/locations.ts',
    'scripts/ku-audit/science-samples.mjs','scripts/ku-audit/projection.mjs',
    ...['views','alternatives','seams'].map(file=>'docs/ku-science/'+file+'.json')]
  return Object.fromEntries(paths.map(path=>[path,sha(read(path))]))
}
// The default fixed projection is a stress test above Auto's ceiling.
// Other projections may opt into an explicit budget for regression tests.
const limit=Number(process.env.KU_AUDIT_MAX_OVER??(process.env.KU_AUDIT_RATIO?Infinity:0))
assert(limit>=0,'KU_AUDIT_MAX_OVER must be non-negative')
const start=sources()
mkdirSync(target,{recursive:true})
for(const file of ['audit-ku-views','audit-ku-occlusion']){
  execFileSync(process.execPath,[join(base,'ku-audit',file+'.mjs'),target],{stdio:'inherit'})
}
assert.deepEqual(sources(),start,'Selection code changed during the audit. Run again for a consistent snapshot.')
const v=JSON.parse(read(join(target,'visibility.json')))
assert.deepEqual(v.errors,[])
assert.deepEqual(v.requests,[])
writeFileSync(join(target,'checks.json'),JSON.stringify({node:process.version,at:new Date().toISOString(),sourceHashes:start,versions:v.versions,browserBundle:v.bundle},null,2)+'\n')
for(const orientation of ['landscape','portrait']){
  const {views,aboveAfter,aboveLod,aboveExit,science}=v[orientation]
  assert(science.views>0 && v.sample.science.menu>0 && v.sample.science.bridge>0 && v.sample.lower>0)
  assert(science.lod.over<=aboveLod && science.exit.over<=aboveExit)
  console.log(orientation,{views,aboveAfter,aboveLod,aboveExit})
  assert(aboveLod<=aboveExit && aboveExit<=aboveAfter)
  assert(aboveExit<=limit,orientation+' exceeds the memory budget in '+aboveExit+' views (limit '+limit+')')
}
console.log('Verified',target)
