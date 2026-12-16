import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {createServer} from 'vite'
import {MeshBasicMaterial} from 'three'
import {MeshoptEncoder} from 'meshoptimizer/encoder'

const vite=await createServer({configFile:false,appType:'custom',optimizeDeps:{noDiscovery:true},
  server:{middlewareMode:true,ws:false,watch:null}})
try{
  const {Geography}=await vite.ssrLoadModule('/src/geo.ts')
  const {buildMeshes}=await vite.ssrLoadModule('/src/meshes.ts')
  const {tileName}=await vite.ssrLoadModule('/src/world-tile-codec.ts')
  const {hydrateMeshes,serializeMeshes,tileCodecReady}=await vite.ssrLoadModule('/src/mesh-transfer.ts')
  const {trackWorldTiles}=await vite.ssrLoadModule('/src/world-tiles.ts')
  const geo=new Geography(JSON.parse(await readFile('public/world/korea-university.json','utf8')))
  await MeshoptEncoder.ready
  assert.ok(await tileCodecReady())
  const mat=new MeshBasicMaterial()
  const world=await buildMeshes(geo,mat,new AbortController().signal,async()=>{})
  const original=serializeMeshes(world).meshes
  const {meshes,transfer}=serializeMeshes(world,MeshoptEncoder)
  const decoded=hydrateMeshes(structuredClone(meshes,{transfer}),mat)
  const tracker=trackWorldTiles(decoded,1)
  const visible={intersectsObject:()=>true}
  const hidden={intersectsObject:()=>false}
  let n=0
  for(const [i,mesh] of decoded.children.entries()){
    if(!tileName.test(mesh.name))continue
    const expected=original[i],g=mesh.geometry
    assert.equal(mesh.intersectsFrustum(hidden),false)
    assert.equal(g.attributes.position,undefined)
    for(let pass=0;pass<2;pass++){
      assert.equal(mesh.intersectsFrustum(visible),true)
      for(const {name,array,size,normalized} of expected.attributes){
        const a=g.attributes[name]
        assert.equal(a.itemSize,size)
        assert.equal(a.normalized,normalized)
        assert.equal(a.array.constructor,array.constructor)
        assert.ok(Buffer.from(array.buffer,array.byteOffset,array.byteLength).equals(
          Buffer.from(a.array.buffer,a.array.byteOffset,a.array.byteLength)),mesh.name+' '+name)
      }
      assert.deepEqual(g.index?.array,expected.index)
      for(let f=0;f<3;f++)tracker.frame(n++*16)
      assert.equal(g.attributes.position,undefined)
      assert.equal(g.index,null)
    }
  }
  const stats=tracker.snapshot()
  assert.ok(stats.total>0 && stats.packed<stats.totalBytes)
  assert.equal(stats.expansions,stats.total*2)
  assert.equal(stats.evictions,stats.expansions)
  console.log('Round trip and eviction verified',stats)
}finally{await vite.close()}
