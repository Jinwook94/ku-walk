// After audit-ku-views.mjs: from ku-walk run node /path/to/audit-ku-occlusion.mjs [output-directory].
// Measure every science view. Elsewhere, only views above budget before
// occlusion need a second pass, since occlusion can only remove meshes.
// Test the game's tablet occluders with all survey surfaces present. No GPU drawing or timing.
// The input records are ground-level observations, not a connected walk or a physical device test.
import {readFileSync,writeFileSync} from 'node:fs'
import {pathToFileURL} from 'node:url'
import {resolve,join} from 'node:path'
import {gunzipSync} from 'node:zlib'
import {createHash} from 'node:crypto'
import assert from 'node:assert/strict'
import {createRequire} from 'node:module'
const root=process.cwd(), local=createRequire(join(root,'package.json'))
const out=resolve(process.argv[2] || 'output/ku-memory')
const parse=p=>JSON.parse(readFileSync(p))
const save=(p,data,pretty=false)=>writeFileSync(join(out,p+'.json'),JSON.stringify(data,null,pretty?2:0)+'\n')
const sum=parse(join(out,'summary.json'))
const {worldVersion}=await import(pathToFileURL(join(root,'scripts/ku-world-version.mjs')))
const {shopVersion}=await import(pathToFileURL(join(root,'scripts/ku-shop-version.mjs')))
const world=parse('public/ku-world/index.json'),shops=parse('public/ku-shops/index.json'),data=parse('public/world/korea-university.json')
const sha=b=>createHash('sha256').update(b).digest('hex')
function versions(){
  assert.equal(sum.versions.world,world.version)
  assert.equal(sum.versions.shops,shops.version)
  assert.equal(worldVersion(root),world.version)
  assert.equal(shopVersion(root),shops.version)
}
versions()
const records=[]
for(const p of world.packs){
  const b=readFileSync('public/ku-world/'+p.file)
  assert.equal(sha(b)+'.bin',p.file)
  const pack=gunzipSync(b),base=pack.readUInt32LE(0)
  for(const {mesh,order} of JSON.parse(pack.toString('utf8',4,base))){
    const {name,bounds,box,packet,opaqueFaces:f}=mesh
    if(!packet)continue
    const blocks=[...packet.attributes.map(a=>a.block),packet.index].filter(Boolean)
    const parent=blocks.reduce((s,b)=>s+b.length*(b.type.endsWith('16')?2:4),0)
    const faces=f?pack.toString('base64',base+f.offset,base+f.offset+f.length*4):null
    records.push({name,order,bounds,box,parent,size:mesh.refinement?.size??parent,error:mesh.refinement?.error,faces})
  }
}
records.sort((a,b)=>a.order-b.order)
assert.equal(records.length,sum.archive.staticMeshes)
assert.equal(records.reduce((s,r)=>s+r.size,0),sum.archive.decoded)
const {chromium}=local('playwright')
const {buildSync}=local('esbuild')
const bundle=buildSync({bundle:true,write:false,treeShaking:true,format:'iife',platform:'browser',
  define:{'import.meta.env.BASE_URL':'"/"','import.meta.env.DEV':'false','import.meta.url':'"https://local.invalid/"'},
  loader:{'.png':'dataurl','.webp':'dataurl','.glsl':'text'},stdin:{resolveDir:root,contents:`
  import {Group,MeshBasicMaterial,PerspectiveCamera,Matrix4,Frustum} from 'three'
  import {Geography} from './src/geo.ts'
  import {addGateRow} from './src/ku-gate-row.ts'
  import {beginShopRun} from './src/ku-shop-sources.ts'
  import {collectShopPanels} from './src/ku-shop-panels.ts'
  import {combineFixtures} from './src/ku-fixture-batches.ts'
  import {streetVisibility} from './src/ku-shop-visibility.ts'
  import {hydrateMeshes} from './src/mesh-transfer.ts'
  import {aimCamera} from './scripts/ku-audit/projection.mjs'
  import {detailRange} from './src/world-lod.ts'
  import {tabletView} from './src/render-capacity.ts'
  window.setup=({data,shops,records,params})=>{
    if(!tabletView())throw Error('Missing tablet layout')
    const geo=new Geography(data),street=new Group()
    beginShopRun(street,new Map(shops.seeds))
    addGateRow(street,geo)
    const clusters=collectShopPanels(street,{catalog:shops},true)
    if(clusters.length!==shops.sheets.length)throw Error('Unexpected shop source')
    combineFixtures(street)
    const v=streetVisibility(street)
    const surface=hydrateMeshes(records.map(({name,bounds,box,faces})=>({
      name,bounds,box,attributes:[],material:'surface',
      opaqueFaces:faces?new Float32Array(Uint8Array.from(atob(faces),c=>c.charCodeAt(0)).buffer):undefined
    })),new MeshBasicMaterial())
    surface.updateMatrixWorld(true)
    const f=new Frustum(),m=new Matrix4(),camera=new PerspectiveCamera(params.verticalFov,1,.2,params.farPlane)
    window.check=({batch,aspect})=>{
      camera.aspect=aspect
      camera.updateProjectionMatrix()
      const rangeByZoom=new Map()
      const rows=[],hits=new Uint32Array(records.length)
      let tested=0
      for(const point of batch){
        const {mask,peak,dir,science}=point
        let keep=0,max=0,winner=-1,remote=0
        // Give every sampled position a fresh spatial lookup independent of traversal order.
        camera.position.set(10000,500,10000)
        v.update(camera)
        const row=[],samples=[]
        for(let i=0;i<params.headings;i++){
          const over=!!(mask & (1<<i))
          if(!over && !science)continue
          if(over)tested++
          aimCamera(camera,point,i,params)
          if(!rangeByZoom.has(camera.zoom)){
            const focalPixels=(aspect>1?820:1180)*params.renderRatio*.5*camera.projectionMatrix.elements[5]
            rangeByZoom.set(camera.zoom,records.map(r=>r.error?detailRange(r.error,focalPixels,false):0))
          }
          const ranges=rangeByZoom.get(camera.zoom)
          v.update(camera,surface)
          f.setFromProjectionMatrix(m.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse))
          let before=0,total=0,far=0,lod=0,exit=0
          const visible=[]
          for(const [k,mesh] of surface.children.entries()){
            const box=mesh.geometry.boundingBox
            if(!mesh.intersectsFrustum(f)||!f.intersectsBox(box))continue
            const bytes=records[k].size
            before+=bytes
            if(v.hidesSurface(f,box))continue
            visible.push(k)
            total+=bytes
            const distance=box.distanceToPoint(camera.position)
            if(distance>params.farM)far+=bytes
            lod+=distance<ranges[k]?bytes:records[k].parent
            exit+=distance<ranges[k]*1.18?bytes:records[k].parent
          }
          if((before>params.budget)!==over || (i===dir && before!==peak))throw Error('Mismatch in camera projection')
          if(science)samples.push([lod,exit])
          if(total<=params.budget)continue
          keep|=1<<i
          for(const k of visible)hits[k]++
          row.push([i,total,far,lod,exit])
          if(total>max){max=total;winner=i;remote=far}
        }
        rows.push({mask:keep,max,winner,remote,row,samples})
      }
      return {tested,rows,hits:[...hits]}
    }
    return v.snapshot()
  }`}}).outputFiles[0].text
const browser=await chromium.launch({headless:true})
try{
  const page=await browser.newPage({hasTouch:true,screen:{width:1180,height:820},viewport:{width:1180,height:820},deviceScaleFactor:2,locale:'ko-KR'})
  const errors=[],requests=[]
  page.on('pageerror',e=>errors.push(e.message))
  page.on('console',m=>{if(m.type()==='error')errors.push(m.text().slice(0,100))})
  await page.route('**/*',r=>{requests.push(r.request().url().slice(0,80));return r.abort()})
  await page.addScriptTag({content:bundle})
  sum.sample.renderRatio=Number(process.env.KU_AUDIT_RATIO??1.36)
  assert(Number.isFinite(sum.sample.renderRatio) && sum.sample.renderRatio>0)
  const scene=await page.evaluate(args=>window.setup(args),{data,shops,records,params:sum.sample})
  if(!scene.solids)throw Error('Empty occlusion set')
  console.log('Tablet visibility',scene,'requests',requests,'errors',errors)
  const output={versions:sum.versions,scene,bundle:sha(bundle),sample:sum.sample,
    metric:'Main-view static geometry after tablet occlusion. aboveAfter uses the full archive, aboveLod uses the normal refinement range and aboveExit uses the outer hysteresis limit. Excludes active caches, secondary passes and dynamics. No frame timings.'}
  for(const [label,{aspect,aboveBudget,views}] of Object.entries(sum.stats)){
    const rows=parse(join(out,label+'.json'))
    const pending=rows.filter(x=>x.mask||x.science)
    const science=[]
    const all=[],hits=Array(records.length).fill(0)
    let tested=0,over=0,total=0,far=0,aboveLod=0,aboveExit=0,peakLod=0
    const remaining=[],exitOver=[]
    const start=Date.now()
    for(let i=0;i<pending.length;i+=200){
      const batch=pending.slice(i,i+200)
      const result=await page.evaluate(args=>window.check(args),{batch,aspect})
      tested+=result.tested
      for(const [j,{samples,...metric}] of result.rows.entries()){
        if(batch[j].science){
          assert.equal(samples.length,sum.sample.headings)
          const {x,y,z,road,layer,site,menu,zoom,pitch,yaw,cameraOnly}=batch[j]
          for(const [heading,[lod,exit]] of samples.entries()){
            assert(lod<=exit)
            science.push({x,y,z,road,layer,site,menu,zoom,pitch,yaw,cameraOnly,heading,lod,exit})
          }
        }
        assert.equal(metric.mask & ~batch[j].mask,0)
        if(!metric.mask)continue
        const {x,y,z,road,site,zoom,pitch,yaw,layer}=batch[j]
        const view={x,y,z,road,site,zoom,pitch,yaw,layer}
        all.push({...view,...metric})
        for(const [heading,cost,distant,lod,exit] of metric.row){
          over++;total+=cost;far+=distant
          assert(lod<=exit && exit<=cost)
          peakLod=Math.max(peakLod,lod)
          if(exit>sum.sample.budget){
            aboveExit++
            exitOver.push({...view,heading,cost,lod,exit})
          }
          if(lod>sum.sample.budget){
            aboveLod++
            remaining.push({...view,heading,cost,lod,exit})
          }
        }
      }
      result.hits.forEach((n,k)=>hits[k]+=n)
      if(i%2000===0)console.log(label,'tested',tested,'over',over,'elapsed s',(Date.now()-start)/1000)
    }
    assert.equal(tested,aboveBudget)
    assert.equal(science.length,sum.sample.science.points*sum.sample.headings)
    assert.equal(science.filter(s=>s.menu && !s.heading).length,sum.sample.science.menu)
    const report={views:science.length,spots:[]}
    for(const key of ['lod','exit']){
      science.sort((a,b)=>b[key]-a[key])
      report[key]={over:science.filter(s=>s[key]>sum.sample.budget).length,
        peak:science[0][key],p95:science[Math.floor(science.length*.05)][key]}
    }
    for(const s of science){
      if(report.spots.every(q=>Math.hypot(s.x-q.x,s.z-q.z)>=60))report.spots.push(s)
      if(report.spots.length>=10)break
    }
    save(label+'-science',science)
    console.log('Science',label,report.views,report.lod,report.exit)
    all.sort((a,b)=>b.max-a.max)
    const spots=[]
    for(const {x,y,z,road,max,winner,remote} of all){
      if(spots.every(q=>Math.hypot(q.x-x,q.z-z)>=100))spots.push({x,y,z,road,name:road===-1?'자연계 보행 검수':data.roads[road][5],max,winner,remote})
      if(spots.length>=10)break
    }
    const prominent=hits.map((n,i)=>({name:records[i].name,size:records[i].size,views:n,order:records[i].order}))
      .sort((a,b)=>b.size*b.views-a.size*a.views).slice(0,15)
    remaining.sort((a,b)=>b.lod-a.lod)
    save(label+'-lod-over',remaining)
    save(label+'-exit-over',exitOver.sort((a,b)=>b.exit-a.exit))
    output[label]={science:report,views:views.n,aboveLod,aboveExit,peakLodAmongOriginalOver:peakLod,aboveBefore:tested,aboveAfter:over,pointsAboveAfter:all.length,
      farFraction:total?far/total:null,spots,prominent}
    console.log(label,views.n,tested,over,{aboveLod,aboveExit},all.length,far/total,spots.slice(0,2),prominent.slice(0,2))
    save(label+'-over',all)
    save('visibility',output,true)
  }
  versions()
  output.errors=errors
  output.requests=requests
  save('visibility',output,true)
  console.log('Done',errors,requests)
}finally{await browser.close()}
