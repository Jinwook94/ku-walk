import {gpuTexture} from './gpu-textures'
import {SRGBColorSpace,Texture,type WebGLRenderer} from 'three'
import {decodeSurface} from './ku-shop-pack'
import {validSurveySheet} from './storefront-layout'
import type {WorldData} from './geo'
import type {PreparedShops} from './ku-shop-catalog'

// A full decoded survey sheet costs up to 64 MiB in addition to its GPU mip chain.
// Keep the verified WebP for offline recovery, including an atlas preuploaded
// during a region transition. Disposal invalidates any in-flight decode.
const atlases=new Set<()=>Promise<void>>()
export function restoreStorefrontAtlases(){
  return Promise.all(Array.from(atlases,restore=>restore()))
}

function surveyTexture(image:ImageBitmap,blob:Blob){
  const texture=new Texture<ImageBitmap|null>(image)
  texture.colorSpace=SRGBColorSpace
  texture.anisotropy=4
  texture.needsUpdate=true
  function drop(){
    texture.image?.close()
    texture.image=null
  }
  let pending:Promise<void>|undefined
  function restore(){
    if(texture.image)return Promise.resolve()
    return pending??=decodeSurface(blob).then(bitmap=>{
      if(!atlases.has(restore)){bitmap.close();return}
      texture.image=bitmap
      texture.needsUpdate=true
    }).finally(()=>{pending=undefined})
  }
  atlases.add(restore)
  texture.onUpdate=drop
  texture.addEventListener('dispose',()=>{
    atlases.delete(restore)
    drop()
  })
  return texture
}

export async function prepareStorefrontAtlas(data:WorldData,maxSize:number,signal:AbortSignal,shops?:PreparedShops,renderer?:WebGLRenderer) {
  const signs=shops?.catalog.signs
  if(signs && validSurveySheet(signs,maxSize)){
    try {
      const compressed=renderer && await gpuTexture(renderer,signs.file,signal)
      if(compressed){
        if(signal.aborted){compressed.dispose();signal.throwIfAborted()}
        compressed.anisotropy=4
        return {texture:compressed,rows:signs.rows}
      }
      const sheet=await shops.takeSigns()
      if(!sheet)throw Error('Missing storefront atlas')
      const {image,blob}=sheet
      if(signal.aborted || image.width!==signs.width || image.height!==signs.height){
        image.close()
        throw Error('Invalid storefront atlas')
      }
      return {texture:surveyTexture(image,blob),rows:signs.rows}
    }catch(error){
      signal.throwIfAborted()
      console.warn('Drawing storefront atlas from source',error)
    }
  }
  const {storefrontSigns}=await import('./storefront-signs')
  signal.throwIfAborted()
  return storefrontSigns(data.storefronts??[],maxSize,data.id)
}
