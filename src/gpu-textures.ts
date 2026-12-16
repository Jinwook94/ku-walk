import {
  CompressedTexture,RGBA_ASTC_4x4_Format,RGBA_BPTC_Format,RGBA_ETC2_EAC_Format,
  SRGBColorSpace,type WebGLRenderer,
} from 'three'
import type {NativePack,TextureJob,TextureResult} from './gpu-texture-worker'
import {renderMemory} from './render-memory'

const variants=[
  ['ASTC','WEBGL_compressed_texture_astc',RGBA_ASTC_4x4_Format],
  ['BC7','EXT_texture_compression_bptc',RGBA_BPTC_Format],
  ['ETC2','WEBGL_compressed_texture_etc',RGBA_ETC2_EAC_Format],
] as const
type Variant=typeof variants[number]
type Asset={width:number,height:number}&Record<Variant[0],NativePack>
const assets:Record<string,Asset>=import.meta.env.KU_GPU_TEXTURES??{}
let active=0,bytes=0,loaded=0,fallbacks=0,live=0
const formats=new Set<number>()
let latestFailure:string|undefined
let reader:Worker|undefined,serial=0
const waiting=new Map<number,(result:TextureResult)=>void>()
function read(pack:NativePack,signal?:AbortSignal){
  return new Promise<ArrayBuffer>((resolve,reject)=>{
    signal?.throwIfAborted()
    if(!reader){
      reader=new Worker(new URL('./gpu-texture-worker.ts',import.meta.url),{type:'module'})
      reader.onmessage=({data}:MessageEvent<TextureResult>)=>waiting.get(data.id)?.(data)
      reader.onmessageerror=reader.onerror=()=>{
        for(const [id,done] of waiting)done({id,error:'Texture worker failed'})
        reader?.terminate()
        reader=undefined
      }
    }
    const id=++serial
    const cancel=()=>{
      reader?.postMessage({cancel:id})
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
    try{reader.postMessage({id,base,pack} satisfies TextureJob)}
    catch(error){waiting.get(id)?.({id,error:String(error)})}
  })
}
export const compressedTextures={
  get bytes(){return bytes},
  snapshot:()=>({active,loaded,live,bytes,fallbacks,latestFailure,formats:[...formats]}),
}

// The baker emits a single 2D KTX1 texture, complete 4x4 mip chain, no
// metadata. Reject mismatched dimensions and partial chains before upload.
// Subarray views share the same buffer and survive WebGL context recovery.
export function nativeTexture(data:ArrayBuffer,format:Variant[2],width:number,height:number){
  const header=new DataView(data)
  const levels=1+Math.floor(Math.log2(Math.max(width,height)))
  const expected=[0x58544bab,0xbb313120,0x0a1a0a0d,0x04030201,0,1,0,format,0x1908,width,height,0,0,1,levels,0]
  if(expected.some((value,i)=>header.getUint32(i*4,true)!==value))throw Error('Invalid KTX header')
  const mipmaps=[]
  let offset=64
  for(let i=0;i<levels;i++){
    const w=Math.max(1,width>>i),h=Math.max(1,height>>i)
    const size=Math.ceil(w/4)*Math.ceil(h/4)*16
    if(header.getUint32(offset,true)!==size)throw Error('Invalid KTX mip '+i)
    mipmaps.push({data:new Uint8Array(data,offset+4,size),width:w,height:h})
    offset+=size+4
  }
  if(offset!==data.byteLength)throw Error('Unexpected KTX length')
  const texture=new CompressedTexture(mipmaps,width,height,format)
  texture.colorSpace=SRGBColorSpace
  texture.needsUpdate=true
  return texture
}

export async function gpuTexture(renderer:WebGLRenderer,name:string,signal?:AbortSignal){
  const asset=assets[name]
  if(!asset || !globalThis.crypto?.subtle || !globalThis.Worker || typeof DecompressionStream==='undefined' ||
    Math.max(asset.width,asset.height)>renderer.capabilities.maxTextureSize)return
  const variant=variants.find(([,ext])=>renderer.extensions.has(ext))
  if(!variant)return
  const [kind,,format]=variant,pack=asset[kind]
  const release=renderMemory.reserve(pack.bytes+pack.raw)
  if(!release)return
  active++
  try{
    const decoded=await read(pack,signal)
    signal?.throwIfAborted()
    const texture=nativeTexture(decoded,format,asset.width,asset.height)
    live++
    loaded++
    bytes+=pack.raw
    formats.add(format)
    const dispose=()=>{
      live--
      bytes-=pack.raw
      texture.removeEventListener('dispose',dispose)
    }
    texture.addEventListener('dispose',dispose)
    return texture
  }catch(error){
    signal?.throwIfAborted()
    latestFailure=name+' '+String(error)
    fallbacks++
    return
  }finally{
    release()
    if(!--active){reader?.terminate();reader=undefined}
  }
}
