import type {Box3,Sphere,Vector3} from 'three'
import {decodePack,digest} from './world-archive'
import {detailRange,type WorldDetail} from './world-lod'
import type {TilePacket} from './world-tile-codec'
import {MiB,renderMemory} from './render-memory'

type Entry={
  detail:WorldDetail,bounds:Box3|Sphere,apply:(next?:TilePacket)=>void,
  packet?:TilePacket,loading?:AbortController,full:boolean,seen:number,nextTry:number,
  distance:number,priority:number,range:number,faults:number,
}

async function readDetail(detail:WorldDetail,signal:AbortSignal){
  if(!/^[a-f0-9]{64}\.bin$/.test(detail.file))throw Error('Invalid detail path')
  const response=await fetch(import.meta.env.BASE_URL+'ku-world/'+detail.file,{
    signal:AbortSignal.any([signal,AbortSignal.timeout(15000)]),priority:'low',
  })
  if(!response.ok)throw Error('Detail HTTP '+response.status)
  const bytes=await response.arrayBuffer()
  if(bytes.byteLength!==detail.bytes || await digest(bytes)+'.bin'!==detail.file)throw Error('Bad detail checksum')
  signal.throwIfAborted()
  const stream=new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'))
  const raw=await new Response(stream).arrayBuffer()
  if(raw.byteLength!==detail.raw)throw Error('Bad detail length')
  const parts=decodePack(raw)
  if(parts.length!==1 || !parts[0].mesh.packet)throw Error('Bad detail packet')
  return parts[0].mesh.packet
}

export function createRefinements(desktop:boolean,load=readDetail){
  const entries=new Set<Entry>()
  const limit=(desktop?96:32)*MiB
  let bytes=0,reserved=0,active=0,peak=0,upgrades=0,downgrades=0,evicted=0,errors=0,received=0
  function switchLevel(e:Entry,fine:boolean){
    if(e.full===fine)return
    e.apply(fine?e.packet:undefined)
    e.full=fine
    if(fine)upgrades++
    else downgrades++
  }
  function discard(e:Entry){
    e.loading?.abort()
    if(e.packet){
      switchLevel(e,false)
      bytes-=e.detail.raw
      e.packet=undefined
      evicted++
    }
  }
  async function request(e:Entry,release:()=>void){
    const job=e.loading=new AbortController()
    active++
    reserved+=e.detail.raw
    try{
      const packet=await load(e.detail,job.signal)
      if(job.signal.aborted)return
      e.packet=packet
      e.faults=0
      bytes+=e.detail.raw
      received+=e.detail.bytes
      peak=Math.max(peak,bytes)
    }catch{
      if(!job.signal.aborted){
        errors++
        e.nextTry=performance.now()+Math.min(60000,2000*2**Math.min(5,e.faults++))
      }
    }finally{
      release()
      reserved-=e.detail.raw
      active--
      e.loading=undefined
    }
  }
  return {
    add(detail:WorldDetail,bounds:Box3|Sphere,apply:Entry['apply']){
      const entry:Entry={detail,bounds,apply,seen:-Infinity,distance:Infinity,priority:Infinity,range:0,full:false,nextTry:0,faults:0}
      entries.add(entry)
      return ()=>{discard(entry);entries.delete(entry)}
    },
    // Swap only between frames. Every pass (including shadows and mirrors)
    // sees one coherent representation, even during a network failure.
    frame(position:Vector3,focalPixels:number,now:number){
      const budget=limit*renderMemory.scale
      const candidates:Entry[]=[],cold:Entry[]=[],missing:Entry[]=[]
      const prefetch=renderMemory.prefetch
      for(const e of entries){
        const distance=e.distance=Math.max(0,e.bounds.distanceToPoint(position))
        const range=e.range=detailRange(e.detail.error,focalPixels,desktop,renderMemory.level)
        const wanted=distance<range*(e.full?1.18:1)
        if(now>=e.nextTry && (wanted || prefetch && distance<range*1.13)){
          // A cached crossing wins a close tie, but a new foreground tile
          // can displace a farther full tile even if both fit the range.
          e.priority=distance+(wanted?0:1000)-(e.packet||e.loading?6:0)
          candidates.push(e)
        }else if(e.packet){
          switchLevel(e,false)
          cold.push(e)
        }else if(e.loading)e.loading.abort()
      }
      candidates.sort((a,b)=>a.priority-b.priority)
      let planned=0
      for(const e of candidates){
        if(planned+e.detail.raw>budget){
          if(e.packet){switchLevel(e,false);cold.push(e)}
          else e.loading?.abort()
          continue
        }
        planned+=e.detail.raw
        if(e.packet){
          switchLevel(e,e.distance<e.range*(e.full?1.18:1))
          e.seen=now
        }else if(!e.loading)missing.push(e)
      }
      cold.sort((a,b)=>a.seen-b.seen || b.distance-a.distance)
      let first=0
      while(first<cold.length && bytes+reserved>budget)discard(cold[first++])
      for(const e of missing){
        if(active>=(desktop?6:4))break
        while(bytes+reserved+e.detail.raw>budget && first<cold.length)discard(cold[first++])
        if(bytes+reserved+e.detail.raw>budget)continue
        const release=renderMemory.reserve(e.detail.bytes+e.detail.raw)
        if(release)void request(e,release)
      }
    },
    get bytes(){return bytes},
    reset(){for(const e of entries)discard(e)},
    snapshot:()=>({tiles:entries.size,full:[...entries].filter(e=>e.full).length,
      bytes,reserved,limit,peak,active,upgrades,downgrades,evicted,errors,received}),
  }
}
