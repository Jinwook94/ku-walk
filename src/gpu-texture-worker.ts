/// <reference lib="webworker" />
import {digest} from './world-archive'

export type NativePack={file:string,bytes:number,raw:number}
export type TextureJob={id:number,base:string,pack:NativePack}
export type TextureResult={id:number,decoded?:ArrayBuffer,error?:string}
const scope=self as DedicatedWorkerGlobalScope
const jobs=new Map<number,AbortController>()

// Measure the network deadline on the worker. A long synchronous compilation
// on the renderer thread must not invalidate a completed, verified download.
scope.onmessage=async({data}:MessageEvent<TextureJob|{cancel:number}>)=>{
  if('cancel' in data){jobs.get(data.cancel)?.abort();return}
  const {id,base,pack}=data
  const controller=new AbortController()
  jobs.set(id,controller)
  try{
    if(!/^[a-f0-9]{64}\.bin$/.test(pack.file))throw Error('Invalid native texture URL')
    const response=await fetch(base+pack.file,{signal:AbortSignal.any([controller.signal,AbortSignal.timeout(18000)])})
    if(!response.ok)throw Error('Texture HTTP '+response.status)
    const blob=await response.blob()
    if(blob.size!==pack.bytes || await digest(await blob.arrayBuffer())+'.bin'!==pack.file)throw Error('Texture checksum')
    controller.signal.throwIfAborted()
    const decoded=await new Response(blob.stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()
    if(decoded.byteLength!==pack.raw)throw Error('Texture length')
    if(!controller.signal.aborted)scope.postMessage({id,decoded} satisfies TextureResult,[decoded])
  }catch(error){
    if(!controller.signal.aborted)scope.postMessage({id,error:String(error)} satisfies TextureResult)
  }finally{jobs.delete(id)}
}
