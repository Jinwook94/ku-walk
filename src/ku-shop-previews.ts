import {DataTexture,type Texture} from 'three'
import {MiB,renderMemory} from './render-memory'
import {fetchPack} from './ku-shop-pack'
import type {ShopCatalog} from './ku-shop-catalog'

// One immutable pixel buffer, one view per visible surface. A cold turn
// must never need synchronous Canvas2D painting for hundreds of windows.
export function shopPreviews(catalog:ShopCatalog,lifetime:AbortSignal){
  const pack=catalog.previews
  if(!pack || pack.level!==3 || !(pack.bytes>0 && pack.bytes<=8*MiB) ||
    !(pack.raw>0 && pack.raw<=16*MiB) || !globalThis.crypto?.subtle ||
    typeof DecompressionStream==='undefined')return
  const dims=new Map(catalog.seeds)
  const images=new Map<number,{offset:number,width:number,height:number}>()
  let length=0
  function add(key:number,w:number,h:number){
    const width=Math.max(1,w>>3),height=Math.max(1,h>>3)
    images.set(key,{offset:length,width,height})
    length+=width*height*4
  }
  for(const cell of catalog.singles)for(const id of cell.ids){
    const size=dims.get(id)
    if(!size || id<0 || images.has(id))return
    add(id,size[0],size[1])
  }
  catalog.sheets.forEach((sheet,i)=>add(-i-1,sheet.width,sheet.height))
  if(length!==pack.raw)return
  let buffer:ArrayBuffer|undefined,job:AbortController|undefined,failed=false,uses=0
  function suspend(){
    job?.abort()
    job=undefined
    buffer=undefined
  }
  async function start(){
    if(!pack || buffer || job || failed || lifetime.aborted)return
    const release=renderMemory.reserve(pack.raw+pack.bytes)
    if(!release)return
    const controller=job=new AbortController()
    try{
      const signal=AbortSignal.any([controller.signal,lifetime,AbortSignal.timeout(30000)])
      const data=await fetchPack(pack.file,signal,'high')
      if(data.size!==pack.bytes)throw Error('Bad preview pack')
      const bytes=await new Response(data.stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()
      if(bytes.byteLength!==length)throw Error('Invalid preview data')
      signal.throwIfAborted()
      buffer=bytes
    }catch{
      // Panels retain their independent WebP and local drawing paths.
      if(!controller.signal.aborted && !lifetime.aborted)failed=true
    }finally{
      if(job===controller)job=undefined
      release()
    }
  }
  lifetime.addEventListener('abort',suspend,{once:true})
  const ready=start()
  return {
    ready,
    get bytes(){return buffer?.byteLength??0},
    get uses(){return uses},
    get failed(){return failed},
    start,suspend,
    texture(key:number,original:Texture){
      const image=images.get(key)
      if(!buffer || !image)return
      const {offset,width,height}=image
      const texture=new DataTexture(new Uint8Array(buffer,offset,width*height*4),width,height)
      texture.colorSpace=original.colorSpace
      texture.wrapS=original.wrapS
      texture.wrapT=original.wrapT
      texture.offset.copy(original.offset)
      texture.repeat.copy(original.repeat)
      texture.center.copy(original.center)
      texture.rotation=original.rotation
      texture.matrixAutoUpdate=original.matrixAutoUpdate
      texture.matrix.copy(original.matrix)
      texture.magFilter=original.magFilter
      texture.minFilter=original.minFilter
      texture.anisotropy=original.anisotropy
      texture.generateMipmaps=true
      texture.needsUpdate=true
      uses++
      return texture
    },
  }
}
