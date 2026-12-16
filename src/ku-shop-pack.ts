export const shopRoot=import.meta.env.BASE_URL+'ku-shops/'
export function decodeSurface(data:Blob) {
  // ImageBitmap ignores Three's unpack flags. Match a CanvasTexture upload.
  return createImageBitmap(data,{imageOrientation:'flipY',premultiplyAlpha:'none',colorSpaceConversion:'none'})
}

export async function fetchPack(name:string,signal:AbortSignal,priority:RequestPriority='auto') {
  if(!/^[a-f0-9]{24}\.bin$/.test(name))throw Error('Invalid shop pack name')
  const response=await fetch(shopRoot+name,{signal,priority})
  if(!response.ok)throw Error('Shop pack HTTP '+response.status)
  const buffer=await response.arrayBuffer()
  if(crypto.subtle) {
    const hash=new Uint8Array(await crypto.subtle.digest('SHA-256',buffer))
    const id=Array.from(hash.subarray(0,12),v=>v.toString(16).padStart(2,'0')).join('')
    if(id+'.bin'!==name)throw Error('Shop pack checksum mismatch')
  }
  return new Blob([buffer])
}
