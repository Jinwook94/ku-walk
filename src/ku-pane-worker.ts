/// <reference lib="webworker" />
import {decodeSurface,fetchPack} from './ku-shop-pack'

const scope=self as DedicatedWorkerGlobalScope
export type PaneRequest={file:string,sizes:number[],dimensions:number[][],reduce:boolean}

// Run independently of scene construction. Transfer a complete set or
// nothing. A failed preview never displaces the original cell or painter.
scope.onmessage=async ({data:{file,sizes,dimensions,reduce}}:MessageEvent<PaneRequest>)=>{
  const images:ImageBitmap[]=[]
  try {
    const blob=await fetchPack(file,AbortSignal.timeout(10000))
    if(blob.size!==sizes.reduce((n,size)=>n+size,0))throw Error('Invalid pane pack length')
    let offset=0
    for(let i=0;i<sizes.length;i+=12){
      const batch=sizes.slice(i,i+12).map((size,j)=>{
        const start=offset
        offset+=size
        const source=blob.slice(start,offset,'image/webp')
        const [width,height]=dimensions[i+j]
        return reduce ? createImageBitmap(source,{imageOrientation:'flipY',premultiplyAlpha:'none',
          colorSpaceConversion:'none',resizeWidth:width,resizeHeight:height,resizeQuality:'high'}) : decodeSurface(source)
      })
      images.push(...await Promise.all(batch))
    }
    if(images.some((im,i)=>im.width!==dimensions[i][0] || im.height!==dimensions[i][1]))
      throw Error('Invalid pane dimensions')
    scope.postMessage(images,images)
  } catch {
    for(const image of images)image.close()
    scope.postMessage(null)
  }
}
