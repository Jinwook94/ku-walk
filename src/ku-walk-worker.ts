/// <reference lib="webworker" />
import {loadWalkCache} from './ku-walk-cache'
import {studentZones} from './ku-student-flow'
import type {WalkLoop} from './pedestrian-paths'

export type CampusWalks={loops:WalkLoop[],zones:Map<WalkLoop,Uint8Array>}
const scope=self as DedicatedWorkerGlobalScope

// The route samples and their intersection masks are static. Send them
// together so the map keys still refer to the corresponding cloned loops.
scope.onmessage=async ({data}:MessageEvent<string>)=>{
  try {
    const loops=await loadWalkCache(data)
    if(loops){
      const zones=studentZones(loops)
      const buffers=loops.flatMap(p=>p.room?[p.frames.buffer,p.room.buffer]:[p.frames.buffer])
      scope.postMessage({loops,zones} satisfies CampusWalks,buffers)
      return
    }
    scope.postMessage({fallback:true})
  }catch(error){scope.postMessage({error:String(error)})}
}
