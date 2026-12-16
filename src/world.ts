import { type Group, type Material } from 'three'
import {unpackArchive} from './world-archive'
import {runWorker} from './worker-client'
import {packReader,type prefetchWorld} from './world-client'
import {createWorldStream,streams} from './world-stream'
import { Geography } from './geo'
import { tileCodecReady, hydrateMeshes, type SerializedMesh } from './mesh-transfer'

export type WorldBuildStage = 'roads'|'buildings'|'details'
type WorldProgress = (stage:WorldBuildStage)=>void
export type WorldBuildMessage = {stage:WorldBuildStage} | {meshes:SerializedMesh[]} | {error:string}

async function prepareOnMainThread(geo:Geography,material:Material,signal:AbortSignal,progress?:WorldProgress) {
  const {buildMeshes} = await import('./meshes')
  signal.throwIfAborted()
  return buildMeshes(geo,material,signal,undefined,progress)
}

export async function prepareMeshes(geo:Geography,material:Material,signal:AbortSignal,progress?:WorldProgress,
  archive?:{source:Promise<string>,cache:ReturnType<typeof prefetchWorld>}):Promise<Group> {
  signal.throwIfAborted()
  if (!globalThis.Worker) return prepareOnMainThread(geo,material,signal,progress)
  const compress=geo.data.id==='korea-university' && await tileCodecReady()
  signal.throwIfAborted()
  if(compress && archive && globalThis.crypto?.subtle && typeof DecompressionStream!=='undefined'){
    try {
      const [source,first]=await Promise.all([archive.source,archive.cache])
      signal.throwIfAborted()
      const base=new URL(import.meta.env.BASE_URL+'ku-world/',document.baseURI).href
      if(first && first.source===source){
        const group=hydrateMeshes(unpackArchive(first),material)
        if(first.remaining.length){
          const load=packReader(base)
          streams.set(group,createWorldStream(first.remaining,first.bytes,async (packs,token)=>{
            const result=await load(packs,token)
            if(!result)throw Error('Unavailable world archive')
            const owners:number[]=[]
            const group=hydrateMeshes(unpackArchive(result,owners),material)
            return {group,owners}
          },token=>prepareMeshes(geo,material,token),first.readMs))
        }
        return group
      }
    }catch(error){
      signal.throwIfAborted()
      console.warn('Rebuilding world from survey',error)
    }
  }
  let worker:Worker
  try {
    worker=new Worker(new URL('./mesh-worker.ts',import.meta.url),{type:'module'})
  }catch{
    return prepareOnMainThread(geo,material,signal,progress)
  }
  const meshes=await runWorker<{meshes:SerializedMesh[]}>(worker,{data:geo.data,compress},signal,progress)
  signal.throwIfAborted()
  if(!meshes)throw Error('Missing procedural meshes')
  return hydrateMeshes(meshes.meshes,material)
}
