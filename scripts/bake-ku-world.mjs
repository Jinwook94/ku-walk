import {horizonBuilder} from './ku-horizon.mjs'
import {createHash} from 'node:crypto'
import {gzipSync} from 'node:zlib'
import {mkdir,readdir,readFile,writeFile,rename,rm,mkdtemp} from 'node:fs/promises'
import {fileURLToPath} from 'node:url'
import {join} from 'node:path'
import {createServer} from 'vite'
import {MeshBasicMaterial} from 'three'
import {MeshoptEncoder} from 'meshoptimizer/encoder'
import {parentMesh,packetSize,lodReady} from './ku-world-lod.mjs'
import {worldVersion} from './ku-world-version.mjs'
import {partition,encode,opaqueFaces,compactVertices,packCellAttributes} from './ku-world-geometry.mjs'

const root=fileURLToPath(new URL('../',import.meta.url))
const version=worldVersion(root)
const output=join(root,'public/ku-world')
const digest=b=>createHash('sha256').update(b).digest('hex')
async function cached() {
  try {
    const data=JSON.parse(await readFile(join(output,'index.json'),'utf8'))
    if(data.version!==version || !data.packs.length)return false
    for(const {file} of [...data.packs,...data.details,data.horizon]) {
      if(!/^[a-f0-9]{64}\.bin$/.test(file)||digest(await readFile(join(output,file)))+'.bin'!==file)return false
    }
    return true
  }catch{return false}
}
async function bake(vite,staging) {
  const {Geography}=await vite.ssrLoadModule('/src/geo.ts')
  const {buildMeshes}=await vite.ssrLoadModule('/src/meshes.ts')
  const {entryCameras}=await vite.ssrLoadModule('/src/ku-entry-cameras.ts')
  const {initialView,streetRadius,streetDistanceSquared,footprint}=await vite.ssrLoadModule('/src/world-demand.ts')
  const {anamStart}=await vite.ssrLoadModule('/src/ku-anam-exit2-layout.ts')
  const {campusGateCamera}=await vite.ssrLoadModule('/src/ku-campus-layout.ts')
  const {presets}=await vite.ssrLoadModule('/src/lighting-presets.ts')
  // Group by actual entry visibility before spatial locality. Keep one copy
  // of every mesh, with separate masks for phone and tablet orientations.
  const entries=[[anamStart,.52],[campusGateCamera,.52],[campusGateCamera,.75],[campusGateCamera,1.75]]
    .flatMap(([camera,aspect])=>Object.entries(presets).map(([name,{direction:[x,,z]}])=>
      initialView(camera,aspect,name==='night'?undefined:[x,z])))
  const {packTile}=await vite.ssrLoadModule('/src/world-tile-codec.ts')
  const {serializeMeshes}=await vite.ssrLoadModule('/src/mesh-transfer.ts')
  const source=await readFile(join(root,'public/world/korea-university.json'))
  const geo=new Geography(JSON.parse(source))
  await Promise.all([MeshoptEncoder.ready,lodReady])
  const scene=await buildMeshes(geo,new MeshBasicMaterial(),new AbortController().signal,async()=>{})
  const {meshes}=serializeMeshes(scene)
  const distant=horizonBuilder()
  const cells=new Map(),packs=[],details=[]
  let count=0
  for(const mesh of meshes) {
    for(const part of mesh.instances?[mesh]:partition(mesh)) {
      const [x,,z,r]=part.instanceBounds??part.bounds
      // A road strip must not pull in a distant skyline, and a shadow
      // caster need not pull in the surrounding roads. Localize even the
      // widest spans instead of using a single city-wide overflow pack.
      const shadow=/^(Building tile |Canopies |Street fixtures)/.test(part.name)
      const cube=/^(Building tile |Elevation tile )/.test(part.name)
      const pass=Number(shadow)+2*Number(cube)
      const selection={pass,bounds:[part.instanceBounds??part.bounds],boxes:[part.box??null]}
      const views=entries.reduce((mask,visible)=>mask*2+Number(visible(selection)),0)
      const cellSize=r>85?192:96
      // Preserve order and one copy per part. Separate the two pinned
      // rings from the rest of the map, even for identical view masks.
      const rect=footprint(selection,0)
      const ring=Object.values(entryCameras).map(start=>{
        const d=streetDistanceSquared(start,rect)
        return d<streetRadius.tablet**2?2:d<streetRadius.desktop**2?1:0
      }).join('')
      const location=views ? 'entry:'+views : [cellSize,Math.floor(x/cellSize),Math.floor(z/cellSize)].join(':')
      const key=[pass,location,ring].join(':')
      let items=cells.get(key)
      if(!items)cells.set(key,items=[])
      if(!part.instances){
        part.opaqueFaces=opaqueFaces(part)
        const full=compactVertices(part)
        distant.add(full,count)
        part.packet=packTile(packCellAttributes(full),MeshoptEncoder)
        const parent=parentMesh(full)
        if(parent){
          const base=packTile(packCellAttributes(parent.mesh),MeshoptEncoder)
          const size=packetSize(part.packet)
          if(packetSize(base)<size*.8){
            const raw=encode([{order:count,mesh:{name:part.name,material:part.material,bounds:part.bounds,attributes:[],packet:part.packet}}])
            const bytes=gzipSync(raw,{level:6})
            const file=digest(bytes)+'.bin'
            await writeFile(join(staging,file),bytes)
            details.push({file,bytes:bytes.length,raw:raw.length})
            part.refinement={file,bytes:bytes.length,raw:raw.length,size,error:parent.error}
            part.packet=base
          }
        }
        part.attributes=[]
        delete part.index
      }
      items.push({order:count++,mesh:part})
    }
  }
  for(const [cell,items] of cells){
    const pass=Number(cell.split(':')[0])
    let batch=[],size=0
    async function flush(){
      const bounds=batch.map(({mesh})=>mesh.instanceBounds??mesh.bounds)
      const raw=encode(batch),bytes=gzipSync(raw,{level:6})
      const file=digest(bytes)+'.bin'
      await writeFile(join(staging,file),bytes)
      const boxes=batch.map(({mesh})=>mesh.instances?null:mesh.box)
      packs.push({file,pass,bounds,boxes,bytes:bytes.length,raw:raw.length})
      batch=[]
      size=0
    }
    for(const item of items){
      const packet=item.mesh.packet
      const length=packet?packet.attributes.reduce((n,a)=>n+a.block.data.length,packet.index?.data.length??0):item.mesh.instances.byteLength
      if(size && size+length>1450000)await flush()
      batch.push(item)
      size+=length
    }
    if(batch.length)await flush()
  }
  const merged=distant.finish()
  const raw=encode([{order:count,mesh:{name:'KU horizon',attributes:[],material:'surface',
    spans:merged.spans,packet:packTile(merged,MeshoptEncoder),bounds:[0,0,0,1]}}])
  const bytes=gzipSync(raw,{level:6}),file=digest(bytes)+'.bin'
  const horizon={file,bytes:bytes.length,raw:raw.length}
  console.log('KU horizon packed',horizon)
  await writeFile(join(staging,file),bytes)
  if(!count||worldVersion(root)!==version)throw Error('World inputs changed during bake. Rebuild before publishing.')
  await writeFile(join(staging,'index.json'),JSON.stringify({version,source:digest(source),count,packs,details,horizon}))
  await mkdir(output,{recursive:true})
  const keep=new Set([...packs,...details,horizon].map(p=>p.file))
  for(const file of keep)await rename(join(staging,file),join(output,file))
  await rename(join(staging,'index.json'),join(output,'index.json'))
  for(const file of await readdir(output))if(/^[a-f0-9]{64}\.bin$/.test(file)&&!keep.has(file))await rm(join(output,file))
  console.log('KU world',version,count,'meshes,',packs.length,'packs,',packs.reduce((n,p)=>n+p.bytes,0),'bytes,',details.length,'refinements,',details.reduce((n,p)=>n+p.bytes,0),'bytes')
}
if(!process.argv.includes('--force') && await cached())console.log('Verified KU world',version)
else {
  await mkdir(join(root,'.cache'),{recursive:true})
  const staging=await mkdtemp(join(root,'.cache/ku-world-'))
  const vite=await createServer({root,configFile:false,appType:'custom',optimizeDeps:{noDiscovery:true},
    server:{middlewareMode:true,ws:false,watch:null}})
  try {await bake(vite,staging)}
  finally {await vite.close();await rm(staging,{recursive:true,force:true})}
}
