import assert from 'node:assert/strict'
import {createHash} from 'node:crypto'
import {readFile} from 'node:fs/promises'
import {gunzipSync} from 'node:zlib'
import {MeshoptDecoder} from 'meshoptimizer/decoder'
import {MeshBasicMaterial} from 'three'
import {createServer} from 'vite'
import {partition} from './ku-world-geometry.mjs'
import {worldVersion} from './ku-world-version.mjs'

const vite=await createServer({configFile:false,appType:'custom',optimizeDeps:{noDiscovery:true},
  server:{middlewareMode:true,watch:null,ws:false}})
const digest=bytes=>createHash('sha256').update(bytes).digest('hex')
const bytes=a=>Buffer.from(a.buffer,a.byteOffset,a.byteLength)
const glass=/^(Station canopy glazing |낙성대 점포 유리 )/
const checkGlass=({name,attributes})=>{
  if(!glass.test(name))return
  const {array,size}=attributes.find(a=>a.name==='detail')
  for(let i=0;i<array.length;i+=size)assert.ok([13,22,38].includes(array[i]),name+' '+array[i])
}
try{
  const {Geography}=await vite.ssrLoadModule('/src/geo.ts')
  const {buildMeshes}=await vite.ssrLoadModule('/src/meshes.ts')
  const {serializeMeshes,hydrateMeshes}=await vite.ssrLoadModule('/src/mesh-transfer.ts')
  const {unpackArchive,decodePack}=await vite.ssrLoadModule('/src/world-archive.ts')
  const {trackWorldTiles}=await vite.ssrLoadModule('/src/world-tiles.ts')
  const {unpackBlock}=await vite.ssrLoadModule('/src/world-tile-codec.ts')
  const mat=new MeshBasicMaterial()
  async function original(name) {
    const file=await readFile('public/world/'+name+'.json')
    const geo=new Geography(JSON.parse(file))
    const group=await buildMeshes(geo,mat,new AbortController().signal,async()=>{})
    const {meshes}=serializeMeshes(group)
    for(const mesh of meshes)checkGlass(mesh)
    return {source:digest(file),meshes}
  }
  const index=JSON.parse(await readFile('public/ku-world/index.json'))
  assert.equal(index.version,worldVersion(process.cwd()))
  const {source,meshes}=await original('korea-university')
  assert.equal(source,index.source)
  await MeshoptDecoder.ready
  const {initialView,secondaryView,footprint}=await vite.ssrLoadModule('/src/world-demand.ts')
  const {anamStart}=await vite.ssrLoadModule('/src/ku-anam-exit2-layout.ts')
  const {presets}=await vite.ssrLoadModule('/src/lighting-presets.ts')
  const [sx,,sz]=presets.sunset.direction
  const initial=index.packs.filter(initialView(anamStart,411/780,[sx,sz]))
  const size=initial.reduce((sum,p)=>sum+p.bytes,0)
  assert.ok(size>0 && size<10_000_000,'Unexpected mobile entry size '+size)
  console.log('Portrait sunset entry',initial.length,'files,',size,'bytes')
  const [x,z]=anamStart
  const secondary=secondaryView(x,z,[sx,sz])
  for(const pack of index.packs){
    for(let i=0;i<pack.bounds.length;i++){
      if(secondary(pack.pass,footprint(pack,i),0))assert.ok(initial.includes(pack),'Missing shadow or reflection')
    }
  }
  const buffers=[]
  for(const pack of index.packs){
    const blob=await readFile('public/ku-world/'+pack.file)
    assert.equal(blob.length,pack.bytes)
    assert.equal(digest(blob)+'.bin',pack.file)
    const raw=gunzipSync(blob)
    assert.equal(raw.length,pack.raw)
    const data=raw.buffer.slice(raw.byteOffset,raw.byteOffset+raw.byteLength)
    const pieces=decodePack(data).map(({mesh})=>mesh)
    assert.deepEqual(pieces.map(mesh=>mesh.instanceBounds??mesh.bounds),pack.bounds)
    assert.deepEqual(pieces.map(mesh=>mesh.box??null),pack.boxes)
    for(const {name} of pieces){
      assert.equal(!!(pack.pass&1),/^(Building tile |Canopies |Street fixtures)/.test(name))
      assert.equal(!!(pack.pass&2),/^(Building tile |Elevation tile )/.test(name))
    }
    buffers.push(data)
  }
  const count=index.count
  assert.throws(()=>decodePack(new ArrayBuffer(8)))
  assert.throws(()=>unpackArchive({count,buffers:buffers.slice(1)}))
  const decoded=unpackArchive({count,buffers:buffers.reverse()})
  const children=new Set(index.details.map(p=>p.file))
  let reduced=0
  let current=0,triangles=0,originalBytes=0,packedBytes=0,cellSavings=0
  for(const mesh of meshes){
    const originalTriangles=(mesh.index?.length??mesh.attributes.find(a=>a.name==='position').array.length/3)/3
    let total=0
    for(const part of mesh.instances?[mesh]:partition(mesh)){
      const actual=decoded[current++]
      assert.equal(actual.name,part.name)
      assert.equal(actual.material,part.material)
      assert.equal(actual.order,current-1)
      if(part.instances)assert.deepEqual(actual,{...part,order:current-1})
      else {
        let packet=actual.packet
        if(actual.refinement){
          const {file,raw,bytes,error}=actual.refinement
          assert.ok(children.delete(file))
          assert.ok(error>0 && Number.isFinite(error))
          const blob=await readFile('public/ku-world/'+file)
          assert.equal(blob.length,bytes)
          assert.equal(digest(blob)+'.bin',file)
          const data=gunzipSync(blob)
          assert.equal(data.length,raw)
          const [child]=decodePack(data.buffer.slice(data.byteOffset,data.byteOffset+raw))
          assert.equal(child.order,current-1)
          assert.equal(child.mesh.name,part.name)
          const base=packet
          packet=child.mesh.packet
          const verts=base.attributes.find(a=>a.name==='position').block.length/3
          const ids=unpackBlock(base.index,MeshoptDecoder)
          assert.ok(ids.length>0 && ids.length%3===0 && ids.every(i=>i<verts))
          for(const {block,size} of base.attributes){
            assert.equal(block.length,verts*size)
            assert.ok(unpackBlock(block,MeshoptDecoder).every(Number.isFinite))
          }
          const full=packet.index?.length??packet.attributes.find(a=>a.name==='position').block.length/3
          assert.ok(ids.length<full)
          reduced+=(full-ids.length)/3
        }
        const {attributes,index}=packet
        assert.equal(attributes.length,part.attributes.length)
        // Independently compare every corner. Only bounded normals can
        // incur an error (at most half a SNORM16 step per component).
        const indices=index && unpackBlock(index,MeshoptDecoder)
        const corners=part.index?.length??part.attributes.find(a=>a.name==='position').array.length/3
        if(indices)assert.equal(indices.length,corners)
        originalBytes+=part.index?.byteLength??0
        packedBytes+=indices?.byteLength??0
        for(const [i,{block,...meta}] of attributes.entries()){
          const {array,...expected}=part.attributes[i]
          const result=unpackBlock(block,MeshoptDecoder)
          originalBytes+=array.byteLength
          packedBytes+=result.byteLength
          if(!indices)assert.equal(result.length,corners*meta.size)
          if(result.constructor!==array.constructor){
            const normal=meta.name==='normal'
            assert(normal || meta.name==='detail' || meta.name==='textureMeters')
            assert(array instanceof Float32Array && result instanceof Int16Array && !expected.normalized)
            assert.deepEqual(meta,{...expected,normalized:normal})
            for(let j=0;j<corners;j++){
              const a=(part.index?part.index[j]:j)*meta.size,b=(indices?indices[j]:j)*meta.size
              for(let k=0;k<meta.size;k++){
                const v=array[a+k],stored=result[b+k]
                if(normal ? !(Math.abs(v)<=1 && Math.abs(v*32767-stored)<=.5) : !Object.is(v,stored))
                  assert.fail(part.name+' '+meta.name+' at corner '+j)
              }
            }
            cellSavings+=result.byteLength
            continue
          }
          assert.deepEqual(meta,expected)
          const before=bytes(array),after=bytes(result),stride=meta.size*array.BYTES_PER_ELEMENT
          for(let j=0;j<corners;j++){
            const a=(part.index?part.index[j]:j)*stride,b=(indices?indices[j]:j)*stride
            for(let k=0;k<stride;k++){
              if(before[a+k]!==after[b+k])assert.fail(part.name+' '+meta.name+' at corner '+j)
            }
          }
        }
      }
      total+=(part.index?.length??part.attributes.find(a=>a.name==='position').array.length/3)/3
    }
    assert.equal(total,originalTriangles,mesh.name)
    triangles+=total
  }
  assert.equal(children.size,0)
  assert.ok(reduced>0)
  console.log('Verified full detail and parents, triangles saved at range',reduced)
  assert.equal(current,count)
  assert.ok(packedBytes<originalBytes)
  assert.ok(cellSavings>0)
  console.log('Bytes saved by per-cell attribute formats',cellSavings)
  console.log('Static geometry bytes before and after indexing',originalBytes,packedBytes)
  const group=hydrateMeshes([decoded.find(m=>m.name.startsWith('Building tile '))],mat)
  let shadow=true
  const tracker=trackWorldTiles(group,1,()=>shadow)
  const mesh=group.children[0],view={intersectsObject:()=>true}
  assert.ok(mesh.intersectsFrustum(view))
  assert.deepEqual(Object.keys(mesh.geometry.attributes).sort(),['detail','position'])
  const depth=tracker.snapshot().decoded
  shadow=false
  assert.ok(mesh.intersectsFrustum(view))
  assert.ok(tracker.snapshot().decoded>depth)
  tracker.reset()
  assert.equal(tracker.snapshot().decoded,0)
  assert.ok(mesh.intersectsFrustum(view))
  assert.ok(mesh.geometry.attributes.normal)
  console.log('Verified archive, geometry bytes, depth promotion and reset',index.packs.length,count,triangles)
  await original('nakseongdae')
  console.log('Verified both glazing passes')
}finally{await vite.close()}
