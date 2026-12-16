import type {TilePacket} from './world-tile-codec'
import type {TileBuffers} from './tile-preview-worker'

// One job at a time. Never transfer a view into an archive pack, since
// detaching the common buffer would invalidate its other tiles.
export function tilePreview(){
  let worker:Worker|undefined,failed=false
  let accept:((arrays:TileBuffers)=>void)|undefined
  function stop(){
    accept=undefined
    worker?.terminate()
    worker=undefined
  }
  function fail(){failed=true;stop()}
  return {
    get available(){return !failed && !accept},
    submit(packet:TilePacket,commit:(arrays:TileBuffers)=>void){
      if(failed || accept)return
      try{
        if(!worker){
          const current=worker=new Worker(new URL('./tile-preview-worker.ts',import.meta.url),{type:'module'})
          current.onmessage=({data}:MessageEvent<TileBuffers|null>)=>{
            if(worker!==current)return
            const done=accept
            accept=undefined
            if(data)done?.(data)
            else fail()
          }
          current.onerror=current.onmessageerror=()=>{if(worker===current)fail()}
        }
        const transfers:ArrayBuffer[]=[]
        function copy(block:NonNullable<TilePacket['index']>){
          const data=block.data.slice()
          transfers.push(data.buffer)
          return {...block,data}
        }
        accept=commit
        worker.postMessage({
          attributes:packet.attributes.map(a=>({...a,block:copy(a.block)})),
          index:packet.index && copy(packet.index),
        } satisfies TilePacket,transfers)
      }catch{fail()}
    },
    stop,
  }
}
