import {renderMemory} from './render-memory'
import {Box3,Frustum,Matrix4,Sphere,Vector3,type Group,type Object3D,type PerspectiveCamera} from 'three'
import {footprint,secondaryView,type SunXZ} from './world-demand'
import type {WorldPack} from './world-archive'
import {disposeWorld} from './mesh-transfer'
import {canPrefetchSurroundings,canPrimeTablet,preloadPlan} from './render-capacity'

type Add=(group:Group,replace:boolean)=>void
type Load=(packs:WorldPack[],signal:AbortSignal)=>Promise<Group|{group:Group,owners:number[]}>
type Rebuild=(signal:AbortSignal)=>Promise<Group>
export type WorldStream=ReturnType<typeof createWorldStream>
export const streams=new WeakMap<Group,WorldStream>()

// Initial entry stays pinned. Streamed packs have independent ownership so
// a single visible tile cannot pin an entire download batch. Only packs
// outside both the main and secondary views may leave the working set.
export function createWorldStream(packs:WorldPack[],initialBytes:number,load:Load,rebuild:Rebuild,readMs?:number,cacheLimit=(canPrefetchSurroundings()?96:40)*1024*1024) {
  const plan=preloadPlan(globalThis.navigator,readMs && readMs>=50?initialBytes/readMs:undefined)
  const warm=plan.tier!=='limited' && canPrefetchSurroundings()
  const tablet=plan.tier!=='limited' && canPrimeTablet()
  const pending=packs.map(pack=>({pack,speculate:true,priority:Infinity,boxes:pack.bounds.map(([x,y,z,r],i)=>({
    rect:footprint(pack,i),sphere:new Sphere(new Vector3(x,y,z),r),
    box:pack.boxes[i]?new Box3().setFromArray(pack.boxes[i]!):undefined,
  }))}))
  const candidates=new Map(pending.map(candidate=>[candidate.pack,candidate]))
  const retained=new Map<WorldPack,{objects:Set<Object3D>,seen:number}>()
  let raw=0,recycled=0,frame=0,inFlight=0
  const lifetime=new AbortController()
  const view=new Frustum(),forecast=new Frustum(),matrix=new Matrix4()
  const previousPosition=new Vector3(),previousForward=new Vector3(),direction=new Vector3()
  const MiB=1024*1024
  let turnFrames=0,warmBytes=0,speculationFailed=false
  // Prime compressed packets while the starting view is being assembled.
  // A later expansion still has to fit the independent geometry budget.
  const prime=tablet && !!readMs && initialBytes>=.25*MiB*readMs/1000 &&
    packs.reduce((n,p)=>n+p.bytes,0)<=32*MiB && packs.reduce((n,p)=>n+p.raw,0)<=cacheLimit
  const fastLink=!!readMs && initialBytes>=16*MiB*readMs/1000
  const staged:{group:Group,replace:boolean}[]=[]
  let started=false
  let busy=false,failed=false,bytes=initialBytes,blocked=false,retryAt=0
  async function fill(batch:WorldPack[],speculative=false) {
    busy=true
    inFlight=batch.reduce((n,p)=>n+(p.raw??0)+p.bytes,0)
    try {
      const result=await load(batch,lifetime.signal)
      const group='group' in result?result.group:result
      if(lifetime.signal.aborted){disposeWorld(group);return}
      if('owners' in result){
        const sets=batch.map(()=>new Set<Object3D>())
        group.children.forEach((child,i)=>sets[result.owners[i]].add(child))
        batch.forEach((pack,i)=>{
          retained.set(pack,{objects:sets[i],seen:frame})
          raw+=pack.raw
        })
      }
      if(speculative)warmBytes+=batch.reduce((n,p)=>n+p.bytes,0)
      staged.push({group,replace:false})
      const done=new Set(batch)
      for(let i=pending.length-1;i>=0;i--)if(done.has(pending[i].pack))pending.splice(i,1)
      for(const pack of batch)bytes+=pack.bytes
    }catch(error){
      if(lifetime.signal.aborted)return
      if(speculative && tablet){
        speculationFailed=true
        return // The visible path retries with full recovery, on demand.
      }
      failed=true
      // A partial archive cannot be mixed with a different revision. Keep
      // the current display until the whole local build is ready to swap.
      console.warn('Restoring the world from the local survey',error)
      try {
        const group=await rebuild(lifetime.signal)
        if(lifetime.signal.aborted){disposeWorld(group);return}
        pending.length=0
        retained.clear()
        raw=0
        staged.push({group,replace:true})
      }catch(reason){
        if(!lifetime.signal.aborted)console.error('World recovery failed',reason)
        retryAt=performance.now()+3000
      }
    }finally{
      busy=false
      inFlight=0
      // While the game is assembling the initial scene there is no camera
      // demand yet. Keep reading small groups, never a single blocking tail.
      if(prime && renderMemory.prefetch && !started && !lifetime.signal.aborted && !speculationFailed && pending.length)
        void fill(pending.slice(0,12).map(c=>c.pack),true)
    }
  }
  // Start the reader before the first draw. The initial camera is already
  // complete. Never wait for these packets to present it, or prime an
  // unbounded region when a larger map is added.
  if(prime && renderMemory.prefetch && packs.length)void fill(packs.slice(0,12),true)
  if(warm && fastLink && renderMemory.prefetch && packs.length && packs.reduce((n,p)=>n+(p.raw??0),0)<=cacheLimit && packs.reduce((n,p)=>n+p.bytes,0)<=48*MiB){
    void fill(packs,true)
  }
  return {
    get pendingBytes(){return inFlight},
    get remaining(){return pending.length},
    get blocked(){return blocked},
    frame(camera:PerspectiveCamera,attach:Add,effects:boolean,x:number,z:number,sun:SunXZ,
      drop?:(objects:Set<Object3D>)=>void,coverage:'blocking'|'fallback'|'compact'='blocking') {
      started=true
      frame++
      for(const item of staged)attach(item.group,item.replace)
      staged.length=0
      blocked=false
      const capacity=cacheLimit*renderMemory.scale
      const trim=drop && raw>capacity && frame%12===0
      if(!pending.length && !trim)return true
      camera.updateWorldMatrix(true,false)
      view.setFromProjectionMatrix(matrix.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse))
      // The startup camera stays responsive while high-throughput devices
      // progressively fill a bounded ring behind it.
      direction.setFromMatrixColumn(camera.matrixWorld,2)
      const turning=previousForward.lengthSq()>0 && direction.dot(previousForward)<.99998
      const moving=previousForward.lengthSq()>0 && previousPosition.distanceToSquared(camera.position)>.00001
      previousPosition.copy(camera.position)
      previousForward.copy(direction)
      const predict=turning||moving
      if(turning)turnFrames=18
      else if(turnFrames)turnFrames--
      const compact=coverage==='compact'
      const preload=renderMemory.prefetch && raw<capacity*.95 && (warm || (prime && !speculationFailed))
      const radius=fastLink && warmBytes<40*MiB?720:160
      if(predict){
        matrix.copy(camera.projectionMatrix)
        matrix.elements[0]*=turning?.35:.86
        matrix.elements[5]*=.94
        forecast.setFromProjectionMatrix(matrix.multiply(camera.matrixWorldInverse))
      }
      const needed:typeof pending=[],ahead:WorldPack[]=[]
      const surround:typeof pending=[]
      const secondary=effects?secondaryView(x,z,sun):undefined
      if(trim){
        const cold:WorldPack[]=[]
        for(const [pack,item] of retained){
          const needed=candidates.get(pack)!.boxes.some(({box,sphere,rect})=>
            (view.intersectsSphere(sphere) && (!box || view.intersectsBox(box))) ||
            secondary?.(pack.pass,rect,8) || (box??sphere).distanceToPoint(camera.position)<48 ||
            (predict && forecast.intersectsSphere(sphere) && (!box||forecast.intersectsBox(box))))
          if(needed)item.seen=frame
          else if(frame-item.seen>=12)cold.push(pack)
        }
        cold.sort((a,b)=>retained.get(a)!.seen-retained.get(b)!.seen)
        for(const pack of cold){
          if(raw<=capacity*.9)break
          drop(retained.get(pack)!.objects)
          retained.delete(pack)
          // A cheap cache miss must not immediately re-admit a pack
          // just evicted to make room. The live camera can always demand it.
          const candidate=candidates.get(pack)!
          candidate.speculate=false
          pending.push(candidate)
          raw-=pack.raw
          recycled++
        }
      }
      for(const candidate of pending) {
        const {pack,boxes}=candidate
        let near=false,visible=false
        let distance=Infinity
        for(const {sphere,box,rect} of boxes){
          if(compact){
            const d=(box??sphere).distanceToPoint(camera.position)
            distance=Math.min(distance,d)
            if(d>165*camera.zoom)continue
            if(d<45 || (d<120*camera.zoom && view.intersectsSphere(sphere) && (!box||view.intersectsBox(box)))){
              visible=true
              break
            }
            if(d<116)near=true
            continue
          }
          const d=(box??sphere).distanceToPoint(camera.position)
          distance=Math.min(distance,d)
          if((coverage==='fallback' && d<45) || (view.intersectsSphere(sphere) && (!box||view.intersectsBox(box))) || secondary?.(pack.pass,rect,0)){
            visible=true
            // A pack can span several streets. Rank it by its closest
            // member, even when the first visible member is very far away.
            if(coverage==='blocking' || distance<32)break
            continue
          }
          if(candidate.speculate && !near)near=d<32 || !!secondary?.(pack.pass,rect,8) ||
            (predict && forecast.intersectsSphere(sphere) && (!box||forecast.intersectsBox(box)))
        }
        if(visible){
          candidate.priority=distance
          needed.push(candidate)
        }
        else if(!candidate.speculate)continue
        else if(near)ahead.push(pack)
        else if(preload && !busy && !compact && (prime || distance<radius || (turnFrames && warmBytes<48*MiB && distance<960))){
          candidate.priority=distance
          surround.push(candidate)
        }
      }
      if(!busy && performance.now()>=retryAt){
        if(needed.length){
          // The worker publishes a batch atomically. Limit how long a
          // superseded view can occupy it and how much lands in one frame.
          if(coverage==='fallback'){
            needed.sort((a,b)=>a.priority-b.priority)
            let size=0,count=0
            while(count<needed.length && count<12 && size<2*MiB)size+=needed[count++].pack.bytes
            needed.length=count
          }
          void fill(needed.map(c=>c.pack))
        }
        else if(preload && (ahead.length || surround.length)){
          // Start with the opposite side of the street, then widen the
          // catchment during a turn. Keep each live batch small so visible
          // surfaces can take priority on the next pass.
          const batch:WorldPack[]=[]
          let bytes=0
          for(const pack of [...ahead,...surround.sort((a,b)=>a.priority-b.priority).map(c=>c.pack)]){
            batch.push(pack)
            bytes+=pack.bytes
            if(batch.length>=Math.min(tablet?16:24,plan.forecast*2) || bytes>=(tablet?2:4)*MiB)break
          }
          void fill(batch,true)
        }
        else if(ahead.length && renderMemory.prefetch && raw<capacity && plan.tier!=='limited')
          void fill(ahead.slice(0,turning?plan.forecast*2:plan.forecast))
      }
      // The baked horizon covers the scene while closer packets arrive.
      // A missing street underfoot still blocks a teleport, never a turn.
      blocked=needed.length>0 && (coverage==='blocking' || needed.some(c=>c.boxes.some(
        ({box,sphere})=>(box??sphere).distanceToPoint(camera.position)<32)))
      return !blocked
    },
    snapshot:()=>({preload:plan.tier,initialBytes,bytes,raw,cacheLimit,recycled,remaining:pending.length,busy,blocked,failed}),
    dispose(){
      lifetime.abort()
      retained.clear()
      for(const item of staged)disposeWorld(item.group)
      staged.length=0
    },
  }
}
