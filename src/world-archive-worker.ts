/// <reference lib="webworker" />
import {initialView} from './world-demand'
import {digest,type WorldIndex,type WorldPack,type ArchiveRequest,type ArchiveResult} from './world-archive'

const scope=self as DedicatedWorkerGlobalScope

// Each request gets its own deadline. A slow but healthy connection must
// not discard the completed packs and trigger a full procedural rebuild.
// The parent terminates this worker on cancellation, including during retry.
async function download(url:string,initial:boolean,retry=true):Promise<ArrayBuffer>{
  try{
    const response=await fetch(url,{signal:AbortSignal.timeout(15000),priority:initial?'high':'auto'})
    if(response.ok)return await response.arrayBuffer()
    if(response.status<500 && response.status!==408)retry=false
    throw Error('Geometry HTTP '+response.status)
  }catch(error){
    if(!retry)throw error
    return download(url,initial,false)
  }
}

// Keep one coherent survey. A stale index must never patch a newer map.
async function read(input:ArchiveRequest) {
  let packs:WorldPack[],remaining:WorldPack[]=[],source:string|undefined
  if('packs' in input)packs=input.packs
  else {
    const response=await fetch(input.base+'index.json',{cache:'no-cache',signal:AbortSignal.timeout(15000)})
    if(!response.ok)return
    const index:WorldIndex=await response.json()
    if(index.version!==import.meta.env.KU_WORLD_VERSION||!index.packs?.length)return
    source=index.source
    // Start with the street in every direction. The same baked horizon
    // covers a cold turn while the full view and secondary passes stream in.
    const horizon=index.horizon
    const radius=input.tablet?42:64
    const [cx,cz]=input.start
    const hot=initialView(input.start,input.aspect,input.sun)
    let count=0
    packs=[]
    for(const pack of index.packs){
      count+=pack.bounds.length
      if(pack.boxes.length!==pack.bounds.length)throw Error('Missing world bounds')
      const close=horizon && pack.bounds.some(([x,,z,r],i)=>{
        const b=pack.boxes[i]
        const dx=b?Math.max(0,b[0]-cx,cx-b[3]):Math.max(0,Math.abs(x-cx)-r)
        const dz=b?Math.max(0,b[2]-cz,cz-b[5]):Math.max(0,Math.abs(z-cz)-r)
        return dx*dx+dz*dz<radius**2
      })
      ;((horizon?close:hot(pack))?packs:remaining).push(pack)
    }
    if(!packs.length||count!==index.count)throw Error('Invalid world index')
    if(horizon)packs.unshift({...horizon,pass:0,bounds:[[0,0,0,1]],boxes:[null]})
    scope.postMessage({stage:'roads'})
  }
  const buffers:ArrayBuffer[]=[]
  // Start the longest transfers first without changing the survey order
  // in the returned buffers. Leave camera-ranked stream batches alone.
  const initial=!('packs' in input)
  const slots=packs.map((_,i)=>i)
  if(initial)slots.sort((a,b)=>packs[b].bytes-packs[a].bytes)
  const started=performance.now()
  let cursor=0,completed=0
  async function fetchNext(){
    while(cursor<packs.length){
      const slot=slots[cursor++]
      const {file,raw,bytes}=packs[slot]
      if(!/^[a-f0-9]{64}\.bin$/.test(file))throw Error('Invalid geometry pack name')
      const data=await download(input.base+file,initial)
      if(data.byteLength!==bytes||await digest(data)+'.bin'!==file)throw Error('Geometry checksum mismatch')
      const stream=new Blob([data]).stream().pipeThrough(new DecompressionStream('gzip'))
      const buffer=await new Response(stream).arrayBuffer()
      if(buffer.byteLength!==raw)throw Error('Truncated geometry')
      buffers[slot]=buffer
      if(++completed===Math.ceil(packs.length/2))scope.postMessage({stage:'buildings'})
    }
  }
  await Promise.all(Array.from({length:6},fetchNext))
  scope.postMessage({stage:'details'})
  // Transfer buffers, not thousands of typed-array views. Browsers spend
  // substantial time cloning the graph even with a transfer list.
  scope.postMessage({source,buffers,remaining,readMs:performance.now()-started,bytes:packs.reduce((n,p)=>n+p.bytes,0),
    count:packs.reduce((n,p)=>n+p.bounds.length,0)} satisfies ArchiveResult,buffers)
  return true
}
scope.onmessage=async ({data}:MessageEvent<ArchiveRequest>)=>{
  try {if(!await read(data))scope.postMessage({fallback:true})}
  catch(error){scope.postMessage({error:String(error)})}
}
