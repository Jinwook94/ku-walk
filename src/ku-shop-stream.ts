import {renderMemory} from './render-memory'
import {Frustum,Matrix4,Mesh,Vector3,type DataTexture,type MeshBasicMaterial,type Group,type PerspectiveCamera,type Texture,type WebGLRenderer} from 'three'
import {decodeSurface,fetchPack} from './ku-shop-pack'
import type {PreparedShops} from './ku-shop-catalog'
import type {Cluster} from './ku-shop-panels'
import {panelPlane,sameView} from './ku-shop-facing'
import {mipLevel,paintMip,panelFootprint,type Footprint} from './ku-shop-mips'
import {sources} from './ku-shop-sources'
import {canPrefetchSurroundings,canWarmSurroundings,canPrimeTablet} from './render-capacity'

type Cell={name:string,loading?:AbortController,blob?:Blob,failed:boolean,size:number,seen:number}
type Surface={map:Texture,preview?:DataTexture,key?:number,targets:{map:Texture|null}[],sheet?:number,bytes:number,native:number,level:number,footprint?:Footprint,drawn:number,seen:number,busy:boolean,draw:()=>HTMLCanvasElement}
type Job={surface:Surface,cell:Cell,start:number,size:number,priority:number}
type Upload={surface:Surface,image?:ImageBitmap,level:number}
const MiB=1024*1024

export function streamShops(world:Group,clusters:Cluster[],assets?:PreparedShops) {
  const cells=new Map<string,Cell>()
  const surfaces=new Map<Texture,Surface>()
  const resident=new Set<Surface>()
  const preparedPanes=new Set<Surface>()
  const queue:Upload[]=[]
  const previous=new Vector3(Infinity,0,0)
  const view=new Frustum(),ahead=new Frustum(),matrix=new Matrix4()
  const distant=assets?.distant
  const quick=distant?.quick
  let generation=0,frame=0,active=0,decoding=0,disposed=false,failures=0,evictions=0,bytes=0
  let cpuPixels=0,backfaces=0
  let compact=false,skipped=false
  let mainCamera:PerspectiveCamera|undefined,screenHeight=0,jumped=false
  const mobile=navigator.maxTouchPoints>0 || ((navigator as Navigator & {deviceMemory?:number}).deviceMemory??8)<=4
  const warm=canWarmSurroundings()
  const tablet=canPrimeTablet()
  const queueBudget=(warm?12:6)*MiB,packBudget=(warm?24:12)*MiB
  const wide=warm && (!assets || canPrefetchSurroundings())
  // Reserve headroom for active textures. A tight cap on the visible set
  // causes re-decodes while walking through the busiest shop fronts.
  const normalBudget=(warm?448:tablet?72:96)*MiB
  const normalForecast=mobile?(tablet?46:50)*MiB:warm?344*MiB:normalBudget
  let pixelBudget=normalBudget,forecastBudget=normalForecast
  // A forecast job reserves its own queue bytes. If we reject it at the
  // limit on the next frame, flush() discards the decoded image, frees the
  // reservation and immediately starts the same job again. Apply the cap
  // to admission only. Still cancel work that leaves the forecast frustum.
  // One oversized surface can consume the entire budget. Keep it while
  // still forecast, otherwise eviction immediately admits the same job.
  const canForecast=(s:Surface)=>s.busy || pixels+queuedBytes<forecastBudget ||
    (resident.has(s) && s.bytes>=pixelBudget)
  const desired=(s:Surface)=>s.footprint && mainCamera ?
    Math.max(0,mipLevel(s.footprint,mainCamera,screenHeight,warm||tablet)-(warm?1:0)) : 0
  function check(s:Surface,level:number){
    if(!resident.has(s))return false
    // Promote before detail becomes resolvable. Demote less aggressively,
    // so small changes in distance do not cause repeated allocations.
    return s.level<=level && (!!s.preview || s.level+1>=level || (!jumped && pixels<pixelBudget))
  }
  let pixels=0,queuedBytes=0,peak=0,compressed=0,reserved=0,localDraws=0
  let previewUntil=0,pendingPreview=0

  function install(s:Surface,image:ImageBitmap|HTMLCanvasElement,level=0){
    s.level=level
    s.bytes=image.width*image.height*4
    s.map.image=image
    s.map.needsUpdate=true
    resident.add(s)
    cpuPixels+=s.bytes
    pixels+=s.bytes
    peak=Math.max(peak,pixels)
  }
  function release(s:Surface){
    if(!resident.delete(s))return
    preparedPanes.delete(s)
    pixels-=s.bytes
    if(s.preview){
      for(const target of s.targets)target.map=s.map
      s.preview.dispose()
      s.preview=undefined
    }else{
      s.map.dispose()
      dropSource(s)
    }
    evictions++
  }
  // Only substitute a small level on the main view. If it is too coarse
  // during a turn, the regular queue still requests the correct resolution.
  function preview(s:Surface,level:number){
    if(!quick?.bytes || s.key===undefined || !mainCamera)return false
    if(!wide && !compact && level<3 && (!s.footprint || s.footprint.bounds.distanceToPoint(mainCamera.position)<55))return false
    const map=quick.texture(s.key,s.map)
    if(!map)return false
    s.preview=map
    s.level=3
    s.bytes=map.image.width*map.image.height*4
    for(const target of s.targets)target.map=map
    resident.add(s)
    pixels+=s.bytes
    peak=Math.max(peak,pixels)
    return true
  }
  function dropSource(s:Surface){
    const image=s.map.image
    if(!image)return
    cpuPixels-=s.bytes
    if(typeof ImageBitmap!=='undefined' && image instanceof ImageBitmap)image.close()
    else if(typeof HTMLCanvasElement!=='undefined' && image instanceof HTMLCanvasElement)image.width=0
    s.map.image=null
  }
  // Clones, transparent panels and mirrors may use the same source. Bind once
  // per texture, and make any camera a valid last-minute consumer.
  function register(mesh:Mesh,map:Texture,size:number,draw:Surface['draw']){
    let surface=surfaces.get(map)
    if(!surface){
      const source=sources.get(map)
      surface={map,targets:[],bytes:size,native:size,level:0,draw,drawn:-Infinity,seen:-Infinity,busy:false,
        footprint:(mobile||warm)&&source?panelFootprint(mesh,source.transition):undefined}
      surfaces.set(map,surface)
      // The GPU owns the pixels after upload. A context reset invalidates
      // residency and recreates each texture from its pack or painter.
      const entry=surface
      map.onUpdate=()=>dropSource(entry)
      if(map.image)install(surface,map.image as HTMLCanvasElement)
    }else surface.footprint=undefined // shared maps must satisfy every consumer
    const s=surface
    if(quick)s.targets.push(mesh.material as MeshBasicMaterial)
    const plane=panelPlane(mesh)
    if(plane){
      const original=mesh.intersectsFrustum
      mesh.intersectsFrustum=function(frustum){
        if(!original.call(this,frustum))return false
        if(plane.distanceToPoint(previous)>=-.02)return true
        if(frustum===view||frustum===ahead)return false
        if(frustum instanceof Frustum && sameView(view,frustum)){
          backfaces++
          return false
        }
        return true
      }
    }
    const before=mesh.onBeforeRender
    mesh.onBeforeRender=function(...args){
      before.apply(this,args)
      if(disposed)return
      s.seen=frame
      s.drawn=frame
      const level=args[2]===mainCamera?desired(s):0
      // Keep the previous complete mip visible until an upgrade is ready.
      const failed=s.sheet!==undefined && distant?.failed(s.sheet)
      const promote=level<s.level && (!assets || s.sheet!==undefined && (!s.preview || failed))
      if(!resident.has(s) || (s.preview && args[2]!==mainCamera) || promote){
        release(s)
        if(!failed && args[2]===mainCamera && preview(s,level))return
        install(s,paintMip(s.draw,level),level)
        localDraws++
      }
    }
    return s
  }
  const sheetIndex=new Map<number,number>()
  const panesById=new Map<number,{cell:Cell,size:number,start:number}>()
  // One archive cell can straddle two sections. Validate its complete
  // length even if just one building has been attached.
  for(const [i,sheet] of (assets?.catalog.sheets??[]).entries()){
    sheetIndex.set(sheet.ids[0],i)
    let cell=cells.get(sheet.file)
    if(!cell)cells.set(sheet.file,cell={name:sheet.file,failed:false,size:0,seen:-Infinity})
    cell.size+=sheet.sizes.reduce((a,b)=>a+b,0)
  }
  for(const {file,sizes,ids} of assets?.catalog.singles??[]){
    const cell:Cell={name:file,failed:false,size:0,seen:-Infinity}
    for(let i=0;i<ids.length;i++){
      panesById.set(ids[i],{cell,size:sizes[i],start:cell.size})
      cell.size+=sizes[i]
    }
    cells.set(file,cell)
  }
  const singles:{id:number,mesh:Mesh,job:Job}[]=[]
  function bind(world:Group,clusters:Cluster[]){
    const standalone=new Map<number,{mesh:Mesh,surface:Surface}>()
    world.traverse(node=>{
      if(!(node instanceof Mesh))return
      const map=node.material.map,source=sources.get(map)
      if(source){
        const surface=register(node,map,source.transition[0]*source.transition[1]*4,source.draw)
        standalone.set(source.id,{mesh:node,surface})
      }
    })
    const added=clusters.map(cluster=>{
      const id=sources.get(cluster.panels[0].material.map!)?.id
      const i=id===undefined?-1:sheetIndex.get(id)??-1
      const entry=assets?.catalog.sheets[i]
      const sheet=entry && entry.ids.length===cluster.panels.length && entry.ids.every(
        (value,j)=>sources.get(cluster.panels[j].material.map!)?.id===value) ? entry : undefined
      const file=sheet?.file??'local'
      let cell=cells.get(file)
      if(!cell)cells.set(file,cell={name:file,failed:!sheet,size:0,seen:-Infinity})
      const far=register(cluster.far,cluster.far.material.map!,cluster.bytes,cluster.draw)
      // The merged sheet has its own UVs. Check every triangle including
      // warped signs before allowing a smaller backing store on tablets.
      if((tablet || quick) && sheet){
        far.sheet=i
        far.key=-i-1
        if(tablet)far.footprint=panelFootprint(cluster.far,[sheet.width,sheet.height,0,0],true)
      }
      let offset=sheet?.start??0
      const jobs=cluster.panels.map((panel,j)=>{
        const size=sheet?.sizes[j]??0,start=offset
        offset+=size
        const surface=surfaces.get(panel.material.map!)!
        return {surface,cell,start,size,priority:Infinity}
      })
      cluster.near.visible=false
      cluster.far.visible=true
      return {i,cluster,cell,far,jobs,near:true,pending:false}
    })
    for(const [id,{surface,mesh}] of standalone){
      const source=panesById.get(id)
      if(!source)continue
      surface.key=id
      singles.push({id,mesh,job:{surface,...source,priority:Infinity}})
    }
    return added
  }
  const tiles=bind(world,clusters)
  // On a development cache miss there is no worker-decodable distant
  // artwork. Painting a whole atlas inside onBeforeRender can take hundreds
  // of milliseconds. Keep a bounded set ready under the loading cover.
  const localPages=new Set<Surface>()
  if(warm && !assets){
    let remaining=176*MiB
    for(const {far} of tiles){
      if(far.native>remaining || resident.has(far))continue
      remaining-=far.native
      install(far,far.draw(),0)
      localPages.add(far)
    }
  }
  async function load(cell:Cell){
    const token=cell.loading=new AbortController()
    active++
    reserved+=cell.size
    try {
      const blob=await fetchPack(cell.name,AbortSignal.any([token.signal,AbortSignal.timeout(12000)]))
      if(token.signal.aborted)return
      if(cell.size!==blob.size)throw Error('Wrong shop cell length')
      cell.blob=blob
      compressed+=blob.size
      bytes+=blob.size
    }catch(error){
      if(!token.signal.aborted){
        failures++
        cell.failed=true
        console.warn('Drawing shop cell from source',cell.name,error)
      }
    }finally{
      reserved-=cell.size
      active--
      if(cell.loading===token)cell.loading=undefined
    }
  }
  async function decode({surface,cell,start,size}:Job){
    const epoch=generation
    surface.busy=true
    const level=desired(surface)
    queuedBytes+=surface.native
    decoding++
    let image:ImageBitmap|undefined
    try {
      if(cell.blob){
        const [w,h]=sources.get(surface.map)!.transition
        const blob=cell.blob.slice(start,start+size,'image/webp')
        image=level?await createImageBitmap(blob,{imageOrientation:'flipY',premultiplyAlpha:'none',colorSpaceConversion:'none',
          resizeWidth:w>>level,resizeHeight:h>>level,resizeQuality:'high'}):await decodeSurface(blob)
        if(image.width!==(w>>level)||image.height!==(h>>level)){image.close();image=undefined;failures++}
      }
    }catch {failures++}
    finally {decoding--}
    if(disposed||generation!==epoch||frame-surface.seen>1||check(surface,desired(surface))){
      image?.close()
      surface.busy=false
      queuedBytes-=surface.native
    }else queue.push({surface,image,level})
  }
  function flush(renderer:WebGLRenderer){
    const start=performance.now()
    for(let n=0;queue.length && n<(wide?24:12) && performance.now()-start<2.5;n++){
      const {surface:s,image,level}=queue.shift()!
      queuedBytes-=s.native
      s.busy=false
      if(s.seen!==frame||check(s,desired(s))){image?.close();continue}
      release(s)
      install(s,image??paintMip(s.draw,level),level)
      renderer.initTexture(s.map)
    }
  }
  function update(camera:PerspectiveCamera,renderer:WebGLRenderer,adaptive=false){
    compact=adaptive
    pixelBudget=normalBudget*renderMemory.scale
    forecastBudget=renderMemory.prefetch?normalForecast:0
    if(disposed)return true
    backfaces=0
    camera.updateWorldMatrix(true,false)
    view.setFromProjectionMatrix(matrix.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse))
    // A wider cone prepares panels just before a turn without changing the lens.
    matrix.copy(camera.projectionMatrix)
    matrix.elements[0]*=wide?.32:tablet?.52:.78
    matrix.elements[5]*=.78
    ahead.setFromProjectionMatrix(matrix.multiply(camera.matrixWorldInverse))
    mainCamera=camera
    screenHeight=renderer.domElement.height
    const travel=previous.distanceToSquared(camera.position)
    // Drawing and backface tests use the live lens every frame. Forecast
    // and texture promotion can run at half rate while previews are ready.
    if(compact && quick?.bytes && travel<1 && !previewUntil && !skipped && !queue.length){
      skipped=true
      previous.copy(camera.position)
      return true
    }
    skipped=false
    frame++
    const relocated=frame>1 && travel>120*120
    jumped=travel>24*24
    previous.copy(camera.position)
    // Give a teleport a bounded window to fetch whole sheets and the
    // transparent panes. Keep the previous frame intact while work is in
    // progress. Never add this wait to ordinary movement.
    if(jumped)previewUntil=assets && !(compact && quick?.bytes) && mobile && frame>1 ? performance.now()+850 : 0
    const priming=performance.now()<previewUntil
    pendingPreview=0
    // On narrow mobile drawing buffers the existing 24 texels/m atlas
    // already oversamples the image well before the desktop handoff.
    const lens=camera.projectionMatrix.elements
    const edge=Math.hypot(1,1/lens[0],1/lens[5])
    const nearRange=mobile ? Math.min(52*camera.zoom,screenHeight*lens[5]*edge/24) : 52*camera.zoom
    const exitRange=nearRange*(64/52)
    const wanted:Job[]=[]
    let uploads=0
    distant?.begin(relocated)
    for(const tile of tiles){
      const i=tile.i
      const {near,far,worldBounds,panels}=tile.cluster
      const distance=worldBounds.distanceToPoint(camera.position)
      if(compact && distance>130*camera.zoom){
        near.visible=far.visible=tile.near=tile.pending=false
        continue
      }
      tile.near=distance<((jumped||tile.near)?exitRange:nearRange)
      const inView=view.intersectsSphere(worldBounds)
      const forecast=inView||ahead.intersectsSphere(worldBounds)
      let waiting=false
      if(forecast && distance<exitRange+14){
        for(const [j,job] of tile.jobs.entries()){
          const needed=tile.near && inView && panels[j].intersectsFrustum(view)
          const s=job.surface
          if(!needed && (!canForecast(s) || !panels[j].intersectsFrustum(ahead)))continue
          s.seen=frame
          if(check(s,desired(s)))continue
          if(needed && !resident.has(s))waiting=true
          job.cell.seen=frame
          if(s.busy)continue
          job.priority=distance+(needed?0:10000)
          wanted.push(job)
        }
      }
      tile.pending=waiting
      near.visible=tile.near && !waiting
      far.visible=!near.visible
      // Leave hidden billboards on disk on constrained devices. A bounded
      // desktop panorama also keeps the opposite street ready to draw.
      const standby=distant?.panorama || (wide && distance<155)
      if(distant?.previews && !forecast && !resident.has(tile.far) && tile.far.footprint &&
        tile.far.footprint.width>=32 && tile.far.footprint.height>=32){
        distant.request(i,distance+10000,2)
      }
      if(standby || (forecast && far.visible && (!mobile || distance<68 || (inView ? far.intersectsFrustum(view) :
        pixels+queuedBytes<forecastBudget && far.intersectsFrustum(ahead))))){
        const s=tile.far
        s.seen=frame
        const level=Math.min(quick?.bytes?3:2,desired(s))
        if(quick?.bytes && level>=3 && !resident.has(s))continue
        if(check(s,level)){
          // A panorama can finish decoding in a single batch. Drain the
          // remaining bitmaps over subsequent frames, ahead of the turn.
          if(wide && s.map.image && uploads<2 && renderMemory.canWarmTextures){
            renderer.initTexture(s.map)
            uploads++
          }
          continue
        }
        const bitmap=distant?.take(i,level)
        if(bitmap){
          release(s)
          install(s,bitmap.image,bitmap.level)
          if(wide && uploads++<2)renderer.initTexture(s.map)
        }
        if(!bitmap){
          distant?.request(i,distance+(forecast?0:10000),Math.min(2,level))
          if(priming && inView && far.intersectsFrustum(view))pendingPreview++
        }
      }
    }
    // These images are also used on transparent panes, so they cannot be
    // replaced with an opaque sheet while decoding. Prefetch just outside
    // the frustum and asynchronously upgrade the existing texture in place.
    // On a cold desktop turn keep the prepared alpha pane until the full
    // WebP arrives, instead of synchronously repainting the whole street.
    // Close-ups still get their original pixels immediately. check() keeps
    // requesting upgrades whenever the prepared mip is too coarse.
    const panes=distant?.takePanes?.()
    const paneLevel=distant?.paneLevel??2
    for(const {id,mesh,job} of singles){
      const s=job.surface
      const pane=panes?.get(id)
      if(panes && pane && (!resident.has(s)||s.preview) && pixels+pane.width*pane.height*4<=pixelBudget &&
        (desired(s)>=paneLevel || (wide && s.footprint && s.footprint.bounds.distanceToPoint(camera.position)>24))){
        if(s.preview)release(s)
        install(s,pane,paneLevel)
        s.seen=frame
        preparedPanes.add(s)
        panes.delete(id)
      }
      if(compact && s.footprint && s.footprint.bounds.distanceToPoint(camera.position)>130*camera.zoom)continue
      if(quick?.bytes && !resident.has(s) && desired(s)>=3)continue
      const visible=priming ? mesh.intersectsFrustum(view) : !jumped&&s.drawn===frame-1
      // Unlike panels, standalone glass has no lower-resolution fallback.
      // Reserve room for it before requesting optional close-up panels.
      if(tablet && !visible && !s.busy && s.footprint && s.footprint.bounds.distanceToPoint(camera.position)>125)continue
      const allowed=wide ? s.busy || pixels+queuedBytes<pixelBudget : canForecast(s)
      if(!visible && (jumped||!allowed||!mesh.intersectsFrustum(ahead)))continue
      s.seen=frame
      if(check(s,desired(s)))continue
      if(priming && visible && !resident.has(s))pendingPreview++
      job.cell.seen=frame
      if(s.busy)continue
      job.priority=visible?(priming?-1:100):wide?1000:20000
      wanted.push(job)
    }
    if(panes)for(const image of panes.values())image.close()
    distant?.finish()
    flush(renderer)
    for(const cell of cells.values()){
      if(cell.seen===frame)continue
      if(jumped||frame-cell.seen>2)cell.loading?.abort()
      if(cell.blob && (jumped||compressed+reserved>packBudget||frame-cell.seen>75)){
        compressed-=cell.blob.size
        cell.blob=undefined
      }
      if(jumped && assets)cell.failed=false
    }
    for(const s of resident){
      if(s.seen===frame || localPages.has(s) || (pixels<=pixelBudget && preparedPanes.has(s)))continue
      // A cross-campus jump can otherwise retain an entire street of
      // signs for 150 frames while the new area allocates its GPU buffers.
      if(relocated || frame-s.seen>(warm?600:150) || pixels>pixelBudget && (jumped||frame-s.seen>(warm?3:1)))release(s)
    }
    for(const job of wanted.sort((a,b)=>a.priority-b.priority)){
      const {cell,surface:s}=job
      if(s.busy||check(s,desired(s)))continue
      if(!cell.blob&&!cell.failed){
        if(active<(wide?6:3) && !cell.loading && (reserved===0||reserved+cell.size<=packBudget))void load(cell)
        continue
      }
      // Leave capacity for the current view during movement.
      if(decoding>=(wide?12:job.priority>=10000?2:6)||queue.length>=(wide?24:16))continue
      // Permit a single oversized image to ensure forward progress.
      if(queuedBytes && queuedBytes+s.native>queueBudget)continue
      void decode(job)
    }
    if(pendingPreview<3)previewUntil=0
    return previewUntil===0 || !priming
  }
  return {
    update,
    extend(root:Group,items:Cluster[]){tiles.push(...bind(root,items))},
    suspend(){
      generation++
      previous.set(Infinity,0,0)
      distant?.suspend()
      for(const s of resident)release(s)
      for(const cell of cells.values()){
        cell.loading?.abort()
        cell.blob=undefined
      }
      compressed=0
      for(const {surface,image} of queue){
        image?.close()
        surface.busy=false
        queuedBytes-=surface.native
      }
      queue.length=0
    },
    reset(){for(const s of resident)release(s)},
    get sourceBytes(){return compressed+queuedBytes+reserved+cpuPixels+(distant?.bytes??0)},
    snapshot:()=>({source:assets?'archive':'local',cells:cells.size,resident:[...cells.values()].filter(c=>c.blob).length,
      active,decoding,bytes,compressed,reserved,queued:queue.length,queuedBytes,pixels,peak,pixelBudget,queueBudget,packBudget,
      cpuPixels,backfaces,localDraws,failures,evictions,preparedPanes:preparedPanes.size,distant:distant?.stats(),
      pending:tiles.filter(t=>t.pending).length+pendingPreview,ready:tiles.filter(t=>t.cluster.near.visible).length}),
    dispose(){
      disposed=true
      for(const cell of cells.values()){cell.loading?.abort();cell.blob=undefined}
      for(const task of queue)task.image?.close()
      queue.length=0
      for(const s of resident)release(s)
      assets?.dispose()
    },
  }
}
