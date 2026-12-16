import {tabletView} from './render-capacity'
import {preloadShops} from './ku-shop-catalog'
import {presets} from './lighting-presets'
import type {ArchiveRequest,ArchiveResult} from './world-archive'
import type {SerializedMesh} from './mesh-transfer'
import type {CampusWalks} from './ku-walk-worker'
import type {WorldBuildStage} from './world'
import {campusGateCamera} from './ku-campus-layout'
import {anamStart} from './ku-anam-exit2-layout'
import {defaultRegion,findRegion} from './regions'

type Lighting=keyof typeof presets
type WorldProgress=(stage:WorldBuildStage)=>void

// The initial archive can be downloaded while the main Three.js bundle is
// parsed. Only speculate on the known default camera. A region request takes
// ownership once, forwarding its abort signal and live progress.
type Early={start:readonly number[],lighting:Lighting,controller:AbortController,progress?:WorldProgress,result:ReturnType<typeof requestWorld>}
let early:Early|undefined
let survey:Promise<Response|undefined>|undefined
export async function fetchSurvey(id:string,signal:AbortSignal) {
  const pending=survey
  survey=undefined
  if(pending && id==='korea-university'){
    const response=await pending
    signal.throwIfAborted()
    if(response?.ok)return response
  }
  return fetch(import.meta.env.BASE_URL+'world/'+id+'.json',{signal})
}
export function preloadDefaultWorld(params:URLSearchParams,lighting:Lighting) {
  const view=params.get('view')
  if(view ? view!=='anam-exit2' && view!=='ku-main-gate' : (findRegion(params.get('region'))??defaultRegion)!=='korea-university')return
  survey=fetch(import.meta.env.BASE_URL+'world/korea-university.json').catch(()=>undefined)
  const start=view==='anam-exit2'?anamStart:campusGateCamera
  const controller=new AbortController()
  const entry:Early={start,lighting,controller,result:requestWorld(start,controller.signal,lighting,stage=>entry.progress?.(stage))}
  early=entry
  preloadShops(start)
  return true
}

export async function prefetchWorld(start:readonly number[],signal:AbortSignal,lighting:Lighting,progress?:WorldProgress) {
  const entry=early
  if(!entry)return requestWorld(start,signal,lighting,progress)
  early=undefined
  entry.progress=progress
  if(start!==entry.start || lighting!==entry.lighting || signal.aborted){
    entry.controller.abort()
    signal.throwIfAborted()
    return requestWorld(start,signal,lighting,progress)
  }
  const abort=()=>entry.controller.abort()
  signal.addEventListener('abort',abort,{once:true})
  try{return await entry.result}
  finally{signal.removeEventListener('abort',abort)}
}

async function requestWorld(start:readonly number[],signal:AbortSignal,lighting:Lighting,progress?:WorldProgress) {
  if(!globalThis.Worker||!globalThis.crypto?.subtle||typeof DecompressionStream==='undefined')return
  try {
    const base=new URL(import.meta.env.BASE_URL+'ku-world/',document.baseURI).href
    const [x,,z]=presets[lighting].direction
    return await fetchWorld({base,start,aspect:innerWidth/innerHeight,tablet:tabletView(),
      sun:lighting==='night'?undefined:[x,z]},signal,progress)
  } catch(error){
    if(!signal.aborted)console.warn('Rebuilding world from survey',error)
  }
}

function fetchWorld(input:ArchiveRequest,signal:AbortSignal,progress?:WorldProgress) {
  const worker=new Worker(new URL('./world-archive-worker.ts',import.meta.url),{type:'module'})
  return runWorker<ArchiveResult>(worker,input,signal,progress)
}

// createWorldStream issues at most one batch at a time. Keep its archive
// worker alive across camera turns, so each new cell needs no module load.
// The one-shot survey generator and initial download still terminate on exit.
export function packReader(base:string) {
  let worker:Worker|undefined
  function stop(){worker?.terminate();worker=undefined}
  return async (packs:import('./world-archive').WorldPack[],signal:AbortSignal)=>{
    signal.throwIfAborted()
    if(!worker){
      worker=new Worker(new URL('./world-archive-worker.ts',import.meta.url),{type:'module'})
      signal.addEventListener('abort',stop,{once:true})
    }
    try{
      return await runWorker<ArchiveResult>(worker,{base,packs},signal,undefined,true)
    }catch(error){
      signal.removeEventListener('abort',stop)
      stop()
      throw error
    }
  }
}

export function runWorker<T extends ArchiveResult|{meshes:SerializedMesh[]}|CampusWalks>(worker:Worker,input:unknown,signal:AbortSignal,progress?:WorldProgress,keepAlive=false) {
  return new Promise<T|undefined>((resolve,reject) => {
    const abort = () => {
      cleanup()
      reject(signal.reason)
    }
    const cleanup = () => {
      signal.removeEventListener('abort',abort)
      worker.onmessage=worker.onerror=worker.onmessageerror=null
      if(!keepAlive)worker.terminate()
    }
    if(signal.aborted)return abort()
    signal.addEventListener('abort',abort,{ once:true })
    worker.onerror = event => {
      cleanup()
      reject(new Error(event.message || 'World worker failed'))
    }
    worker.onmessage = ({data}:MessageEvent<T|{stage:WorldBuildStage}|{error:string}|{fallback:true}>) => {
      if('stage' in data) {
        progress?.(data.stage)
        return
      }
      cleanup()
      if ('fallback' in data) resolve(undefined)
      else if ('error' in data) reject(new Error(data.error))
      else resolve(data)
    }
    worker.onmessageerror = () => {
      cleanup()
      reject(new Error('Could not read the world worker response'))
    }
    try {
      worker.postMessage(input)
    } catch (error) {
      cleanup()
      reject(error)
    }
  })
}
