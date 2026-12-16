import type {VehicleModel} from './vehicle-catalog'
import {unpackParts,vehicleKey,type TrafficModel,type TrafficLevel} from './traffic-geometry'

// The simulated fleet and its visibility are independent of this cache.
// Visible cars always take precedence, including when workers are unavailable.
export function primeTraffic(){
  const available=new Map<string,TrafficModel>(),used=new Set<string>()
  let worker:Worker|undefined,bytes=0,hits=0
  function stop(){worker?.terminate();worker=undefined}
  function dispose(){stop();available.clear()}
  try{
    const current=worker=new Worker(new URL('./traffic-geometry-worker.ts',import.meta.url),{type:'module'})
    current.onerror=current.onmessageerror=stop
    current.onmessage=({data}:MessageEvent<TrafficModel|null>)=>{
      if(current!==worker)return
      if(!data){stop();return}
      if(used.has(data.key))return
      for(const part of [...data.body,...data.wheels]){
        bytes+=part.index?.byteLength??0
        for(const [,a] of part.attributes)bytes+=a.byteLength
      }
      if(bytes>22*1024*1024){stop();return}
      available.set(data.key,data)
    }
  }catch{stop()}
  return {
    dispose,
    // The parked body has exactly the medium traffic mesh with static
    // wheels. Keep independent geometry lifetimes over immutable arrays.
    parked(model:VehicleModel){
      const packed=available.get(vehicleKey(model,false,'medium'))
      return packed && unpackParts(packed.body)
    },
    take(model:VehicleModel,taxi:boolean,level:TrafficLevel){
      const key=vehicleKey(model,taxi,level)
      used.add(key)
      const pack=available.get(key)
      if(!pack)return
      hits++
      available.delete(key)
      return {body:unpackParts(pack.body),wheels:unpackParts(pack.wheels)}
    },
    snapshot:()=>({hits,requested:used.size,waiting:available.size}),
  }
}
