import {after,test} from 'node:test'
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {gunzipSync} from 'node:zlib'
import {createHash} from 'node:crypto'
import {Box3,Group,Mesh,PerspectiveCamera,Vector3} from 'three'
import {createServer} from 'vite'
import {packCellAttributes} from './ku-world-geometry.mjs'

const vite=await createServer({configFile:false,appType:'custom',optimizeDeps:{noDiscovery:true},
  server:{middlewareMode:true,watch:null,ws:false}})
after(()=>vite.close())
const load=name=>vite.ssrLoadModule('/src/'+name+'.ts')
const {createRenderMemory,renderMemory,MiB}=await load('render-memory')
const {storageBytes,gpuMemory}=await load('gpu-memory')
const {createRefinements}=await load('world-details')
const {detailRange}=await load('world-lod')
const {createWorldStream}=await load('world-stream')
const {nativeTexture}=await load('gpu-textures')

test('cell packing keeps fractional styles, over-range normals and exact geometry',()=>{
  const make=(name,values,normalized=false)=>({name,array:new Float32Array(values),normalized})
  const normal=make('normal',[1,-1,.7071])
  const detail=make('detail',[-32768,32767])
  const meters=make('textureMeters',[0,-123])
  const unchanged=[make('normal',[1,1.01,0]),make('detail',[3,.2]),make('detail',[3,32768]),
    make('textureMeters',[-0,0]),make('position',[0,1,2]),make('pigment',[1,1,1]),
    make('normal',[0,1,0],true),make('normal',[0,NaN,1])]
  const input={attributes:[normal,detail,meters,...unchanged]}
  const {attributes:[n,d,m,...rest]}=packCellAttributes(input)
  assert(n.normalized && n.array instanceof Int16Array)
  assert(n.array.every((v,i)=>Math.abs(v-32767*normal.array[i])<=.5))
  for(const [a,b] of [[d,detail],[m,meters]]){
    assert(!a.normalized && a.array instanceof Int16Array)
    assert.deepEqual([...a.array],[...b.array])
  }
  unchanged.forEach((attr,i)=>assert.equal(rest[i],attr))
  assert(input.attributes.every(a=>a.array instanceof Float32Array))
})

test('memory pressure, hysteresis, reservations and duplicate completion',()=>{
  const m=createRenderMemory(100,200)
  m.sample(44,180)
  assert(!m.prefetch && m.canWarmTextures)
  m.sample(91,150)
  assert(!m.canWarmTextures)
  m.sample(44,150)
  const done=m.reserve(50)
  assert(!m.reserve(1))
  m.sample(44,150)
  assert.equal(m.level,2)
  assert(!m.prefetch)
  assert(!m.canWarmTextures)
  done()
  done()
  assert.equal(m.snapshot().reserved,0)
  for(let i=0;i<40;i++)m.sample(60,23)
  m.sample(93,0)
  for(let i=0;i<89;i++)m.sample(60,23)
  assert.equal(m.level,2)
  for(let i=0;i<91;i++)m.sample(60,23)
  assert.equal(m.level,0)
  assert(m.prefetch)
})

test('GPU accounting handles replacement, mips, deletes and context loss',()=>{
  assert.equal(storageBytes(0x93d0,7,6,3),96)
  assert.equal(storageBytes(0x8058,4,4,3),84)
  const gl={canvas:new EventTarget(),TEXTURE0:33984,TEXTURE_CUBE_MAP:34067,ELEMENT_ARRAY_BUFFER:34963,
    bindBuffer(){},deleteBuffer(){},bufferData(){},activeTexture(){},bindTexture(){},texStorage2D(){},deleteTexture(){}}
  const g=gpuMemory(gl),b={},t={}
  gl.bindBuffer(34962,b)
  gl.bufferData(34962,new Float32Array(20),0,1,6)
  assert.equal(g.total(),24)
  gl.bufferData(34962,90)
  gl.activeTexture(33985)
  gl.bindTexture(34067,t)
  gl.texStorage2D(34067,3,0x8058,4,4)
  assert.equal(g.total(),90+6*84)
  gl.deleteBuffer(b)
  gl.deleteBuffer(b)
  assert.equal(g.total(),6*84)
  gl.canvas.dispatchEvent(new Event('webglcontextlost'))
  gl.deleteTexture(t)
  assert.equal(g.total(),0)
  assert.equal(g.snapshot().allocated,g.snapshot().released)
})

test('survey signs use the baked row pitch, including atlases taller than 64 rows',async()=>{
  const {validSurveySheet,storefrontLayout}=await load('storefront-layout')
  const {prepareStorefrontAtlas}=await load('storefront-atlas')
  const layout=rows=>storefrontLayout(rows,4096,'korea-university')
  assert.equal(layout(60).cellWidth,256)
  assert.equal(layout(64).cellHeight,64)
  const signs={rows:66,width:3840,height:4092}
  assert(validSurveySheet(signs,4096))
  assert(validSurveySheet(signs,8192))
  assert(!validSurveySheet(signs,2048))
  assert(!validSurveySheet({...signs,rows:0},4096))
  assert(!validSurveySheet({...signs,height:4096},4096))
  assert(!validSurveySheet({...signs,width:4096},4096))
  for(let rows=1;rows<=128;rows++){
    const {width,height,cellWidth}=layout(rows)
    assert(width*height<=15*MiB && height<=4096 && cellWidth%8===0)
    assert(validSurveySheet({rows,width,height},4096))
  }
  // With no native compression, consume the verified sheet once and
  // release its bitmap after upload rather than drawing a second canvas.
  let released=0
  const image={width:signs.width,height:signs.height,close:()=>released++}
  const atlas=await prepareStorefrontAtlas({id:'korea-university'},8192,new AbortController().signal,
    {catalog:{signs},takeSigns:async()=>({image,blob:new Blob()})})
  assert.equal(atlas.rows,66)
  assert.equal(atlas.texture.image,image)
  atlas.texture.onUpdate()
  assert.equal(atlas.texture.image,null)
  atlas.texture.dispose()
  assert.equal(released,1)
})

test('native texture variants match their source dimensions, digests and block sizes',async()=>{
  const root='public/gpu-textures/'
  const assets=JSON.parse(await readFile(root+'index.json'))
  const {signs}=JSON.parse(await readFile('public/ku-shops/index.json'))
  const {validSurveySheet}=await load('storefront-layout')
  assert(validSurveySheet(signs,4096))
  assert.equal(assets[signs.file].width,signs.width)
  assert.equal(assets[signs.file].height,signs.height)
  const {studentModels}=await load('ku-students')
  for(const name of studentModels)assert.equal(assets[name].flip,false)
  assert.equal(assets['traffic-plates'].flip,true)
  assert.equal(assets[signs.file].flip,true)
  assert.equal(Object.keys(assets).length,7+studentModels.length)
  for(const kind of ['ASTC','BC7','ETC2']){
    const bytes=Object.values(assets).reduce((sum,a)=>sum+a[kind].raw,0)
    assert(bytes<48*MiB,kind+' mip chains exceed 48 MiB: '+bytes)
  }
  for(const asset of Object.values(assets)){
    const {width,height}=asset
    for(const [key,format] of [['ASTC',0x93b0],['BC7',0x8e8c],['ETC2',0x9278]]){
      const pack=asset[key],data=await readFile(root+pack.file)
      assert.equal(data.length,pack.bytes)
      assert.equal(createHash('sha256').update(data).digest('hex')+'.bin',pack.file)
      const raw=gunzipSync(data)
      assert.equal(raw.length,pack.raw)
      const buffer=raw.buffer.slice(raw.byteOffset,raw.byteOffset+raw.length)
      const texture=nativeTexture(buffer,format,width,height)
      const mips=texture.mipmaps
      assert.equal(mips.at(-1).width,1)
      assert.equal(mips.at(-1).height,1)
      assert.equal(mips.reduce((n,m)=>n+m.data.byteLength,0),storageBytes(format,width,height,mips.length))
      assert.throws(()=>nativeTexture(buffer,format,width+1,height))
      assert.throws(()=>nativeTexture(buffer.slice(0,65),format,width,height))
      texture.dispose()
    }
  }
})

test('detail hysteresis, bounded working set and stale callback after reset',async()=>{
  const detail={file:'test',raw:20*MiB,bytes:MiB,size:50*MiB,error:.2}
  const position=new Vector3()
  const box=x=>new Box3(new Vector3(x,0,0),new Vector3(x+1,1,1))
  const events=[]
  const cache=createRefinements(false,async()=>({attributes:[]}))
  const frame=t=>cache.frame(position,450,t)
  cache.add(detail,box(0),packet=>events.push(['a',!!packet]))
  cache.add(detail,box(64),packet=>events.push(['b',!!packet]))
  frame(1)
  await Promise.resolve()
  assert.deepEqual(events,[])
  frame(2)
  position.x=64
  frame(3)
  await Promise.resolve()
  frame(4)
  assert.deepEqual(events,[['a',true],['a',false],['b',true]])
  assert.ok(cache.snapshot().peak<=cache.snapshot().limit)
  position.x=152
  frame(5)
  assert.equal(cache.snapshot().full,1)
  position.x=162
  frame(6)
  assert.equal(cache.snapshot().full,0)
  assert.ok(detailRange(.3,2200,false)>detailRange(.3,800,false))
  cache.reset()
  position.x=0
  frame(7)
  cache.reset()
  await Promise.resolve()
  assert.equal(cache.snapshot().bytes,0)
  assert.equal(renderMemory.snapshot().reserved,0)
})

test('failed detail requests retain parent and back off before retry',async()=>{
  const cache=createRefinements(false,async()=>{throw Error('corrupt detail')})
  const p=new Vector3()
  cache.add({raw:4096,bytes:512,error:.2},new Box3(p,p),()=>assert.fail('Swapped unusable detail'))
  cache.frame(p,500,performance.now())
  await Promise.resolve()
  cache.frame(p,500,performance.now())
  assert.equal(cache.snapshot().errors,1)
  assert.equal(cache.snapshot().active,0)
  assert.equal(renderMemory.snapshot().reserved,0)
})

test('offscreen pack eviction preserves visible siblings and supports return travel',async()=>{
  const camera=new PerspectiveCamera(58,1,.2,4000)
  const packs=[-350,-900].map((z,i)=>({file:String(i),pass:0,bounds:[[0,0,z,1]],boxes:[null],bytes:500,raw:1024}))
  let dropped=0,loads=0
  const objects=new Set()
  const stream=createWorldStream(packs,1000,async batch=>{
    loads++
    const group=new Group()
    const owners=batch.map((pack,i)=>{
      const mesh=new Mesh()
      mesh.name=pack.file
      group.add(mesh)
      return i
    })
    return {group,owners}
  },()=>assert.fail('rebuild'),undefined,1024)
  const frame=()=>stream.frame(camera,group=>group.children.forEach(o=>objects.add(o)),false,0,0,undefined,items=>{
    for(const o of items){assert(objects.delete(o));dropped++}
  })
  assert(!frame())
  await Promise.resolve()
  assert(frame())
  camera.position.z=-600
  for(let i=0;i<30;i++)assert(frame())
  assert.equal(dropped,1)
  assert.equal([...objects][0].name,'1')
  camera.position.z=0
  assert(!frame())
  await Promise.resolve()
  assert(frame())
  assert.equal(loads,2)
  assert.equal(objects.size,2)
  stream.dispose()
})

test('a slow skyline download never holds a turn, but a missing destination still holds a jump',async()=>{
  const camera=new PerspectiveCamera(58,1,.2,4000)
  const packs=Array.from({length:20},(_,i)=>({
    file:String(i),bounds:[[0,0,-800+20*i,2]],boxes:[null],pass:0,bytes:100,raw:200,
  }))
  // A pack's first member can be much farther away than a later member.
  packs[3].bounds.push([0,0,-60,2])
  packs[3].boxes.push(null)
  const reads=[]
  const stream=createWorldStream(packs,1000,batch=>new Promise(resolve=>{
    reads.push({batch,finish:()=>resolve(new Group())})
  }),()=>assert.fail('Unexpected rebuild'))
  let attached=0
  const step=()=>stream.frame(camera,()=>attached++,false,0,0,undefined,undefined,'fallback')
  assert(step())
  assert.equal(reads[0].batch[0],packs[3])
  assert.ok(reads[0].batch.length<=12)
  for(let i=0;i<120;i++){
    camera.rotation.y=i*Math.PI/60
    assert(step())
    assert.equal(stream.blocked,false)
  }
  assert.equal(reads.length,1)
  camera.position.z=-60
  camera.rotation.y=Math.PI
  assert(!step())
  reads[0].finish()
  await Promise.resolve()
  assert(step())
  assert.equal(attached,1)
  stream.dispose()
})

test('10x distant archive leaves startup and live demand unchanged',async()=>{
  const {initialView,worldFar,worldFov}=await load('world-demand')
  const {packs}=JSON.parse(await readFile('public/ku-world/index.json'))
  const expanded=packs.slice()
  for(let k=1;k<10;k++){
    const shift=worldFar*3*k
    for(const pack of packs)expanded.push({...pack,file:k+'-'+pack.file,
      bounds:pack.bounds.map(([x,y,z,r])=>[x,y,z-shift,r]),
      boxes:pack.boxes.map(b=>b && [b[0],b[1],b[2]-shift,b[3],b[4],b[5]-shift])})
  }
  const files=items=>items.map(p=>p.file)
  for(const aspect of [.7,1.75]){
    const sun=[.5,.55]
    for(let i=0;i<16;i++){
      const filter=initialView([0,0,Math.PI*i/8],aspect,sun)
      const local=packs.filter(filter)
      assert(local.length)
      assert.deepEqual(files(expanded.filter(filter)),files(local))
    }
    const camera=new PerspectiveCamera(worldFov,aspect,.2,worldFar)
    async function demand(items){
      const requested=[]
      const stream=createWorldStream(items,0,async batch=>{
        requested.push(...files(batch))
        return new Group()
      },()=>assert.fail('rebuild'))
      assert(!stream.frame(camera,()=>{},true,0,0,sun))
      await Promise.resolve()
      stream.dispose()
      assert(requested.length)
      return requested
    }
    assert.deepEqual(await demand(expanded),await demand(packs))
  }
})

test('tablet preview pack has bounded size, ordered RGBA data and flipped rows',async()=>{
  const {default:sharp}=await import('sharp')
  const root='public/ku-shops/'
  const catalog=JSON.parse(await readFile(root+'index.json'))
  const pack=catalog.previews
  const dims=new Map(catalog.seeds)
  const entries=[]
  for(const cell of catalog.singles){
    let offset=0
    cell.ids.forEach((id,i)=>{
      const [width,height]=dims.get(id)
      entries.push({file:cell.file,start:offset,size:cell.sizes[i],width,height})
      offset+=cell.sizes[i]
    })
  }
  for(const s of catalog.sheets)entries.push({...s,file:s.far,start:s.farStart,size:s.farBytes})
  let offset=0
  for(const entry of entries){
    entry.w=Math.max(1,entry.width>>3)
    entry.h=Math.max(1,entry.height>>3)
    entry.offset=offset
    offset+=entry.w*entry.h*4
  }
  if(offset>16*MiB){assert(!pack);return}
  assert.equal(pack.level,3)
  assert.equal(offset,pack.raw)
  const bytes=await readFile(root+pack.file)
  assert.equal(pack.bytes,bytes.length)
  assert.equal(createHash('sha256').update(bytes).digest('hex').slice(0,24)+'.bin',pack.file)
  const raw=gunzipSync(bytes)
  assert.equal(raw.length,offset)
  const firstSheet=entries.length-catalog.sheets.length
  for(const i of [0,firstSheet-1,firstSheet,entries.length-1]){
    const {file,start,size,w,h,offset}=entries[i]
    const src=(await readFile(root+file)).subarray(start,start+size)
    const expected=await sharp(src).ensureAlpha().toColourspace('srgb').flip()
      .resize(w,h,{fit:'fill'}).raw().toBuffer()
    assert(raw.subarray(offset,offset+w*h*4).equals(expected))
  }
})

test('tablet skyline matches source ordinals and survives detail mode and reset',async()=>{
  const {unpackArchive}=await load('world-archive')
  const {hydrateMeshes,tileCodecReady}=await load('mesh-transfer')
  const {createHorizon}=await load('world-horizon')
  const index=JSON.parse(await readFile('public/ku-world/index.json'))
  const {horizon}=index
  const blob=await readFile('public/ku-world/'+horizon.file)
  assert.equal(createHash('sha256').update(blob).digest('hex')+'.bin',horizon.file)
  assert.equal(blob.byteLength,horizon.bytes)
  const raw=Uint8Array.from(gunzipSync(blob))
  assert.equal(raw.byteLength,horizon.raw)
  const [entry]=unpackArchive({buffers:[raw.buffer],count:1})
  const ids=new Set()
  let offset=0
  for(const [id,start,length,...box] of entry.spans){
    assert.ok(id>=0 && id<index.count && !ids.has(id))
    ids.add(id)
    assert.equal(start,offset)
    assert.equal(length%3,0)
    assert.ok(box.every(Number.isFinite))
    offset+=length
  }
  assert.equal(offset,entry.packet.index.length)
  assert(await tileCodecReady())
  const root=hydrateMeshes([entry])
  const renderer=createHorizon(root)
  const camera=new PerspectiveCamera(58,1.7,.2,4800)
  camera.position.set(-109,24,177)
  renderer.frame(camera)
  const visible=renderer.snapshot().triangles
  assert.ok(visible>0 && visible<=offset/3)
  renderer.frame()
  assert.equal(root.children[0].visible,false)
  renderer.frame(camera)
  assert.equal(renderer.snapshot().triangles,visible)
  renderer.reset()
  assert.equal(root.children[0].geometry.index,null)
  assert.equal(renderer.snapshot().active,false)

  // The desktop uses the same fallback only for missing source IDs.
  // Exercise streaming, eviction and a live change of quality at rest.
  const {tileOrders}=await load('mesh-transfer')
  const far=hydrateMeshes([{...entry,spans:[[7,0,3,-1,-1,-501,1,1,-499]]}])
  const cover=createHorizon(far),original=new Mesh()
  tileOrders.set(original,7)
  const loaded=new Group()
  loaded.add(original)
  camera.position.set(0,0,0)
  cover.frame(camera,false)
  assert.equal(cover.snapshot().triangles,1)
  cover.extend(loaded)
  cover.frame(camera,false)
  assert.equal(cover.snapshot().triangles,0)
  assert.equal(far.children[0].visible,false)
  assert.equal(original.visible,true)
  cover.frame(camera,true)
  assert.equal(original.visible,false)
  assert.equal(cover.snapshot().triangles,1)
  cover.frame(camera,false)
  assert.equal(original.visible,true)
  assert.equal(cover.snapshot().triangles,0)
  cover.drop(new Set([original]))
  cover.frame(camera,false)
  assert.equal(cover.snapshot().triangles,1)
  cover.reset()
})

test('street sections preserve contiguous painter IDs and valid extents',async()=>{
  const {blocks,seeds}=JSON.parse(await readFile('public/ku-shops/index.json'))
  assert.ok(blocks.length>1)
  let cursor=0
  for(const [first,end,x,z,u,v] of blocks){
    assert.equal(first,cursor)
    assert.ok(end>=first && [x,z,u,v].every(Number.isFinite) && x<=u && z<=v)
    cursor=end
  }
  assert.ok(seeds.every(([id])=>id>=0 && id<cursor))
})

test('opening waits for a drawn frame, settles failed optional jobs and caps a slow connection',async()=>{
  const {startupReadiness}=await load('startup-readiness')
  const entry=startupReadiness()
  let complete
  entry.track('programs',new Promise(resolve=>{complete=resolve}))
  entry.track('people',Promise.reject(Error('missing model')))
  entry.track('audio',Promise.resolve(false))
  await Promise.resolve()
  assert.equal(entry.presented(1000),false)
  assert.equal(entry.presented(1100),false)
  complete()
  await Promise.resolve()
  assert.equal(entry.presented(1116),true)
  assert.deepEqual(entry.snapshot().jobs,{programs:'ready',people:'fallback',audio:'fallback'})
  assert.deepEqual(entry.snapshot().pendingAtReveal,[])

  const cold=startupReadiness()
  let downloaded
  cold.track('people',new Promise(resolve=>{downloaded=resolve}))
  assert.equal(cold.presented(2000),false)
  assert.equal(cold.presented(2219),false)
  assert.equal(cold.presented(2220),true)
  downloaded()
  await Promise.resolve()
  assert.deepEqual(cold.snapshot().pendingAtReveal,['people'])
  assert.equal(cold.snapshot().jobs.people,'ready')
  assert.equal(cold.snapshot().finished,2220)
  const late=startupReadiness()
  late.track('signs',new Promise(()=>{}))
  assert.equal(late.presented(4700),true)
})
