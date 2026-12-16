import {fetchPack} from './ku-shop-pack'
import type {WalkLoop} from './pedestrian-paths'

// Versioned by the same executable graph and terrain as the baked shop catalog.
export async function loadWalkCache(file:string):Promise<WalkLoop[]|undefined> {
  if(typeof DecompressionStream==='undefined')return
  try {
    const blob=await fetchPack(file,AbortSignal.timeout(8000))
    const text=await new Response(blob.stream().pipeThrough(new DecompressionStream('gzip'))).text()
    const paths:WalkLoop[]=JSON.parse(text,(key,value)=>
      key==='frames'||key==='room'?Float32Array.from(value):value)
    if(paths.length && paths.every(p=>p.frames.length>=12 && p.frames.length%4===0 &&
      (!p.room||p.room.length===p.frames.length/4) && p.spacing>0 && p.length>0 &&
      Number.isSafeInteger(p.people) && p.frames.every(Number.isFinite)))return paths
  }catch(error){console.warn('Rebuilding campus walks from terrain',error)}
}
