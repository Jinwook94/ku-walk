/// <reference lib="webworker" />
import {MeshoptDecoder} from 'meshoptimizer/decoder'
import {unpackBlock,type TilePacket} from './world-tile-codec'

const scope=self as DedicatedWorkerGlobalScope
export type TileBuffers=ReturnType<typeof unpackBlock>[]
scope.onmessage=async({data}:MessageEvent<TilePacket>)=>{
  try{
    await MeshoptDecoder.ready
    const arrays=data.attributes.map(({block})=>unpackBlock(block,MeshoptDecoder))
    if(data.index)arrays.push(unpackBlock(data.index,MeshoptDecoder))
    scope.postMessage(arrays,arrays.map(a=>a.buffer))
  }catch{
    // Speculation is optional. Keep the original packet on the render thread.
    scope.postMessage(null)
  }
}
