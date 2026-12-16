import type {NativePack,TextureJob,TextureResult} from './gpu-texture-worker'

let reader:Worker|undefined,serial=0
const waiting=new Map<number,(result:TextureResult)=>void>()
export function prepareTextureWorker(){
  if(reader)return reader
  const worker=new Worker(new URL('./gpu-texture-worker.ts',import.meta.url),{type:'module'})
  worker.onmessage=({data}:MessageEvent<TextureResult>)=>waiting.get(data.id)?.(data)
  worker.onmessageerror=worker.onerror=()=>{
    if(worker!==reader)return
    for(const [id,done] of waiting)done({id,error:'Texture worker failed'})
    worker.terminate()
    reader=undefined
  }
  return reader=worker
}

export function readTexture(pack:NativePack,signal?:AbortSignal){
  return new Promise<ArrayBuffer>((resolve,reject)=>{
    signal?.throwIfAborted()
    const worker=prepareTextureWorker()
    const id=++serial
    const cancel=()=>{
      worker.postMessage({cancel:id})
      waiting.get(id)?.({id,error:'Texture request cancelled'})
    }
    const timeout=setTimeout(cancel,30000)
    waiting.set(id,({decoded,error})=>{
      clearTimeout(timeout)
      signal?.removeEventListener('abort',cancel)
      waiting.delete(id)
      if(decoded)resolve(decoded)
      else reject(Error(error))
    })
    signal?.addEventListener('abort',cancel,{once:true})
    const base=new URL(import.meta.env.BASE_URL+'gpu-textures/',document.baseURI).href
    try{worker.postMessage({id,base,pack} satisfies TextureJob)}
    catch(error){waiting.get(id)?.({id,error:String(error)})}
  })
}

// Keep the decoder through adjacent batches without pinning it after entry.
export function releaseTextureWorker(){
  const current=reader
  if(current)setTimeout(()=>{
    if(current!==reader || waiting.size)return
    current.terminate()
    reader=undefined
  },2000)
}
