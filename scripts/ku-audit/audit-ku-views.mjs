// From ku-walk, run node /path/to/audit-ku-views.mjs [output-directory].
// Reads current archives and application code, never starts a server or rebuilds the game.
// The metric is candidate full-detail vertex + index bytes, BEFORE occlusion,
// cache history and additional views. Not a measurement of runtime RAM, VRAM or fps.
import {readFileSync,writeFileSync,mkdirSync} from 'node:fs'
import {join,resolve} from 'node:path'
import {createRequire} from 'node:module'
import {pathToFileURL} from 'node:url'
import assert from 'node:assert/strict'
import {scienceSamples} from './science-samples.mjs'
import {aimCamera} from './projection.mjs'
import {gunzipSync} from 'node:zlib'
import {createHash} from 'node:crypto'
const root=process.cwd()
const out=resolve(process.argv[2] || 'output/ku-memory')
mkdirSync(out,{recursive:true})
const save=(file,obj)=>writeFileSync(join(out,file),JSON.stringify(obj,null,file==='summary.json'?2:0)+'\n')
const load=file=>import(pathToFileURL(join(root,file)))
const local=createRequire(join(root,'package.json'))
const {createServer}=local('vite')
const {worldVersion}=await load('scripts/ku-world-version.mjs')
const {shopVersion}=await load('scripts/ku-shop-version.mjs')
const read=name=>readFileSync(join(root,'public',name))
const sha=b=>createHash('sha256').update(b).digest('hex')
const world=JSON.parse(read('ku-world/index.json'))
const shops=JSON.parse(read('ku-shops/index.json'))
const data=read('world/korea-university.json'), map=JSON.parse(data)
assert.equal(sha(data),world.source)
assert.equal(worldVersion(root),world.version,'Stale world archive')
assert.equal(shopVersion(root),shops.version,'Stale shop archive')
const files=new Set([...shops.sheets.flatMap(x=>[x.file,x.far]),...shops.singles.map(x=>x.file),shops.signs.file,shops.paths,shops.panes?.file,shops.previews?.file].filter(Boolean))
let shopBytes=0
for (const file of files) {
  assert.match(file,/^[a-f0-9]{24}\.bin$/)
  const b=read('ku-shops/'+file)
  assert.equal(sha(b).slice(0,24)+'.bin',file)
  shopBytes+=b.length
}
const seeds=new Map(shops.seeds)
assert.equal(seeds.size,shops.seeds.length)
assert.deepEqual(new Set([...shops.sheets,...shops.singles].flatMap(x=>x.ids)),new Set(seeds.keys()))
const sum=(a,f)=>a.reduce((n,e)=>n+f(e),0)
const shop={files:files.size,bytes:shopBytes,seeds:seeds.size,
  baseRGBA:sum([...seeds.values()],([w,h])=>w*h*4),farCount:shops.sheets.length,
  farRGBA:sum(shops.sheets,s=>s.width*s.height*4),maxRGBA:Math.max(...[...seeds.values()].map(([w,h])=>w*h*4))}
const vite=await createServer({root,configFile:false,appType:'custom',cacheDir:join(out,'.vite'),
  optimizeDeps:{noDiscovery:true},server:{middlewareMode:true,ws:false,watch:null}})
try{
  const mod=name=>vite.ssrLoadModule('/src/'+name+'.ts')
  const {decodePack}=await mod('world-archive')
  const {Geography}=await mod('geo')
  const {worldFar,worldFov}=await mod('world-demand')
  const {hydrateMeshes,tileCodecReady}=await mod('mesh-transfer')
  const {trackWorldTiles}=await mod('world-tiles')
  const {Box3,Sphere,Vector3,PerspectiveCamera,Matrix4,Frustum,MeshBasicMaterial}=await load('node_modules/three/build/three.module.js')
  const geo=new Geography(map)
  const tiles=[],orders=new Set(),groups={},attr={},meshes=[]
  const MiB=2**20
  const bytes=b=>b.length*(b.type.endsWith('16')?2:4)
  let archiveRaw=0,archiveBytes=0
  const details=new Set(world.details.map(p=>p.file))
  for(const p of world.packs){
    assert.match(p.file,/^[a-f0-9]{64}\.bin$/)
    const b=read('ku-world/'+p.file)
    assert.equal(sha(b)+'.bin',p.file)
    assert.equal(b.byteLength,p.bytes)
    const packed=gunzipSync(b)
    assert.equal(packed.byteLength,p.raw)
    archiveRaw+=p.raw
    archiveBytes+=p.bytes
    const pieces=decodePack(packed.buffer.slice(packed.byteOffset,packed.byteOffset+packed.length))
    assert.equal(pieces.length,p.bounds.length)
    for(const [j,{mesh,order}] of pieces.entries()){
      assert(!orders.has(order) && order>=0 && order<world.count)
      orders.add(order)
      const {bounds,name,box,refinement}=mesh
      let {packet}=mesh
      if(!packet){assert(mesh.instances);continue}
      assert.deepEqual(bounds,p.bounds[j])
      assert.deepEqual(box,p.boxes[j])
      const [x,y,z,r]=bounds
      const parent=packet.attributes.reduce((n,a)=>n+bytes(a.block),packet.index?bytes(packet.index):0)
      const baseTriangles=(packet.index?.length??packet.attributes.find(a=>a.name==='position').block.length/3)/3
      if(refinement){
        assert.match(refinement.file,/^[a-f0-9]{64}\.bin$/)
        assert(details.delete(refinement.file))
        const b=read('ku-world/'+refinement.file)
        assert.equal(sha(b)+'.bin',refinement.file)
        assert.equal(b.byteLength,refinement.bytes)
        const raw=gunzipSync(b)
        assert.equal(raw.byteLength,refinement.raw)
        const [child]=decodePack(raw.buffer.slice(raw.byteOffset,raw.byteOffset+raw.length))
        assert.equal(child.order,order)
        assert.equal(child.mesh.name,name)
        packet=child.mesh.packet
      }
      let size=0
      for(const {name,block} of [...packet.attributes,{name:'index',block:packet.index}]){
        if(!block)continue
        const n=bytes(block)
        size+=n
        attr[name]=(attr[name]||0)+n
      }
      const group=name.match(/^(Building tile|Road tile|Land tile|Elevation tile|Street fixtures)/)?.[0]??'Other'
      groups[group]=(groups[group]||0)+size
      const pos=packet.attributes.find(a=>a.name==='position')
      const triangles=(packet.index?.length??pos.block.length/pos.size)/3
      if(refinement)assert.equal(size,refinement.size)
      assert(parent<=size)
      tiles.push({name,size,parent,baseTriangles,triangles,group,box:new Box3().setFromArray(box),sphere:new Sphere(new Vector3(x,y,z),r),order})
      meshes.push(mesh)
    }
  }
  assert.equal(orders.size,world.count)
  assert.equal(details.size,0)
  const archive={details:world.details.length,detailBytes:sum(world.details,d=>d.bytes),
    parentDecoded:sum(tiles,t=>t.parent),parentTriangles:sum(tiles,t=>t.baseTriangles),packs:world.packs.length,archiveBytes,archiveRaw,pieces:world.count,staticMeshes:tiles.length,
    decoded:sum(tiles,t=>t.size),triangles:sum(tiles,t=>t.triangles),groups,attr}
  console.log('Archive',archive,'Shops',shop)
  // Use the real tracker's mobile default, with prewarming disabled in Node.
  assert(await tileCodecReady())
  const surface=hydrateMeshes(meshes,new MeshBasicMaterial())
  surface.updateMatrixWorld(true)
  const tracker=trackWorldTiles(surface)
  const budget=tracker.snapshot().budget
  assert.equal(tracker.snapshot().totalBytes,archive.parentDecoded)
  assert.equal(tracker.snapshot().total,tiles.length)
  archive.trackedPackedBytes=tracker.snapshot().packed
  const spacing=12, headings=16,far=250
  const candidates=new Map()
  function add(x,z,id){
    const key=x.toFixed(3)+','+z.toFixed(3)
    if(!candidates.has(key))candidates.set(key,{x,z,roads:new Set()})
    candidates.get(key).roads.add(id)
  }
  function samplePath(id,p){
    add(p[0],p[1],id)
    for(let k=2;k<p.length;k+=2){
      const x=p[k-2],z=p[k-1],a=p[k]-x,b=p[k+1]-z
      const n=Math.ceil(Math.hypot(a,b)/spacing)
      for(let i=1;i<=n;i++)add(x+a*i/n,z+b*i/n,id)
    }
  }
  for(const [id,road] of map.roads.entries())samplePath(id,road[6])
  // Keep the original road sample. New paths and camera locations have no
  // imported road index and must not change the OSM road count.
  const science=await scienceSamples({mod,geo,map,add,samplePath})
  const points=[],roads=new Set()
  let skipped=0
  for (const {x,z,roads:ids} of candidates.values()) {
    const y=geo.walkHeight(x,z,geo.rawHeight(x,z))
    const inScience=ids.has(-1)||science.inside(x,z)
    if(!Number.isFinite(y)){
      if(inScience)skipped++
      continue
    }
    for (const id of ids)if(id!==-1)roads.add(id)
    points.push({x,z,y,science:inScience||undefined,road:[...ids].find(id=>id!==-1&&map.roads[id][5])??[...ids][0]})
  }
  points.push(...science.extra)
  const sample={totalRoads:map.roads.length,eligibleRoads:roads.size,unique:candidates.size+science.extra.length,
    lower:science.lower,valid:points.length,science:{points:points.filter(p=>p.science).length,skipped,
      gridM:science.gridM,gridCandidates:science.gridPoints,cameraOnly:science.extra.filter(p=>p.cameraOnly).length,
      cameras:science.extra.filter(p=>p.site).length,menu:science.menu,bridge:science.extra.filter(p=>p.layer==='bridge').length},
    maxIntervalM:spacing,headings,farM:far,verticalFov:worldFov,farPlane:worldFar,eyeHeightM:1.72,budget}
  console.log('Sample',sample)
  const f=new Frustum(),m=new Matrix4()
  const stats={}
  function distribution(values){
    const a=values.slice().sort((a,b)=>a-b)
    const pct=q=>a[Math.ceil(q*a.length)-1]
    return {n:a.length,p50:pct(.5),p95:pct(.95),p99:pct(.99),max:pct(1)}
  }
  for(const [label,aspect] of [['landscape',1180/820],['portrait',820/1180]]){
    const camera=new PerspectiveCamera(worldFov,aspect,.2,worldFar)
    const results=[],perView=[],perPos=[],over=[],tileHits=new Uint32Array(tiles.length)
    const isFar=new Uint8Array(tiles.length),hit=new Uint16Array(tiles.length)
    function aim(point,i){
      aimCamera(camera,point,i,sample)
      f.setFromProjectionMatrix(m.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse))
    }
    for (const point of points){
      let peak=-1,dir=-1,peakFar=0,peakTri=0,mask=0
      aim(point,0)
      for(let j=0;j<tiles.length;j++)isFar[j]=Number(tiles[j].box.distanceToPoint(camera.position)>far)
      for(let i=0;i<headings;i++){
        if(i)aim(point,i)
        let size=0,n=0,tri=0,distant=0
        for(let j=0;j<tiles.length;j++){
          const tile=tiles[j]
          if(!f.intersectsSphere(tile.sphere)||!f.intersectsBox(tile.box))continue
          hit[n++]=j
          size+=tile.size
          tri+=tile.triangles
          if(isFar[j])distant+=tile.size
        }
        perView.push(size)
        if(size>budget){
          mask|=1<<i
          over.push({size,distant})
          for(let a=0;a<n;a++)tileHits[hit[a]]++
        }
        if(size>peak){peak=size;dir=i;peakFar=distant;peakTri=tri}
      }
      results.push({...point,peak,dir,peakFar,peakTri,mask})
      perPos.push(peak)
    }
    const sorted=results.slice().sort((a,b)=>b.peak-a.peak)
    const worst=sorted[0]
    const hotspots=[]
    for(const p of sorted){
      if(hotspots.every(q=>Math.hypot(p.x-q.x,p.z-q.z)>=100))hotspots.push({...p,name:p.road===-1?'자연계 보행 검수':map.roads[p.road][5]})
      if(hotspots.length>=10)break
    }
    // Compare calculated candidates against actual tracker expansion, same frustum, no occluders.
    for (const pick of [worst,sorted[Math.floor(.5*sorted.length)]]){
      tracker.reset()
      aim(pick,pick.dir)
      tracker.frame(0,camera.position)
      let selected=0,full=0
      for(const [i,mesh] of surface.children.entries()){
        const tile=tiles[i]
        const expected=f.intersectsSphere(tile.sphere) && f.intersectsBox(tile.box)
        assert.equal(mesh.intersectsFrustum(f),expected,tile.name)
        if(expected){selected+=tile.parent;full+=tile.size}
      }
      assert.equal(tracker.snapshot().decoded,selected)
      assert.equal(full,pick.peak)
      tracker.reset()
    }
    const overB=sum(over,r=>r.size)
    const prominent=tiles.map((t,i)=>({name:t.name,size:t.size,views:tileHits[i],order:t.order}))
      .sort((a,b)=>b.views*b.size-a.views*a.size).slice(0,15)
    const measured=stats[label]={aspect,views:distribution(perView),worstDirectionPerPoint:distribution(perPos),
      aboveBudget:over.length,pointsAboveBudget:perPos.filter(n=>n>budget).length,
      fractionOfBytesBeyondFarInOverBudgetViews:overB?sum(over,r=>r.distant)/overB:null,
      hotspots,prominent,trackerChecks:2}
    save(label+'.json',results)
    console.log(label,measured.views,measured.worstDirectionPerPoint,over.length,measured.pointsAboveBudget,measured.fractionOfBytesBeyondFarInOverBudgetViews,hotspots[0],prominent.slice(0,2))
  }
  tracker.dispose()
  assert.equal(worldVersion(root),world.version,'World changed during sweep')
  assert.equal(shopVersion(root),shops.version,'Shops changed during sweep')
  save('summary.json',{versions:{world:world.version,shops:shops.version,source:world.source},
    metric:'Main-view packed static geometry attribute and index bytes at full detail, before occlusion, no cache history or extra passes. Not device memory.',
    sample,archive,shop,stats})
}finally{await vite.close()}
