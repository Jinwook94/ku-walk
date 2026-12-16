import {renderMemory} from './render-memory'
import {CanvasTexture,InstancedMesh,Mesh,PerspectiveCamera,type Object3D,type WebGLRenderer} from 'three'
import {mipLevel,paintMip,panelFootprint,type Footprint} from './ku-shop-mips'
import {canWarmSurroundings,tabletView} from './render-capacity'

type Paint=(ctx:CanvasRenderingContext2D,canvas:HTMLCanvasElement)=>void

// Only for reproducible art. Live displays, asynchronous image draws and
// painters sharing a random stream with geometry must keep their own canvas.
export class PaintedTexture extends CanvasTexture {
  level=0
  constructor(readonly widthPx:number,readonly heightPx:number,private paint:Paint){
    super()
    this.onUpdate=()=>this.dropCanvas()
  }
  // Three asks for the image during upload, including after context restore.
  // Cache it across the size/format checks, then release the backing store.
  override get image():HTMLCanvasElement {
    return this.source.data ??= paintMip(()=>{
      const canvas=document.createElement('canvas')
      canvas.width=this.widthPx
      canvas.height=this.heightPx
      this.paint(canvas.getContext('2d')!,canvas)
      return canvas
    },this.level)
  }
  private dropCanvas(){
    if(this.source.data)this.source.data.width=0
    this.source.data=null!
  }
  override dispose(){
    this.dropCanvas()
    super.dispose()
  }
}

type Entry={mesh:Mesh,map:PaintedTexture,seen:number,bytes:number,single:boolean,footprint?:Footprint}
export function campusArtwork(){
  const warm=canWarmSurroundings()
  // Tablets stream whole street sections. A registered panel may still
  // be hidden by that policy, so leave its upload to the visibility pass.
  const forecastPanels=!tabletView()
  const normalBudget=(warm?160:32)*1024*1024
  let budget=normalBudget
  const entries=new Map<PaintedTexture,Entry>()
  const resident=new Set<Entry>()
  // A canvas shared by several panels is one GPU allocation. Only track
  // fixed campus art here. Moving displays and shop sheets have other owners.
  const fixed=new Map<CanvasTexture,{size:number,seen:number}>()
  let fixedBytes=0,fixedPeak=0
  function releaseFixed(map:CanvasTexture){
    const info=fixed.get(map)
    if(!info)return
    fixedBytes-=info.size
    fixed.delete(map)
    map.dispose()
    evictions++
  }
  const forecast:Entry[]=[]
  let cursor=0,frame=0,bytes=0,evictions=0,peak=0
  function release(entry:Entry){
    if(!resident.delete(entry))return
    entry.map.dispose()
    bytes-=entry.bytes
    evictions++
  }
  function desired(entry:Entry,camera:PerspectiveCamera,height:number){
    if(!entry.single)return 0
    const {map,mesh}=entry
    if(!entry.bytes)entry.footprint=panelFootprint(mesh,[map.widthPx,map.heightPx,0,0])
    if(!entry.footprint)return 0
    const level=mipLevel(entry.footprint,camera,height,true)
    return warm?Math.max(0,level-1):level
  }
  function install(entry:Entry,level:number){
    const {map}=entry
    map.level=level
    entry.bytes=(map.widthPx>>level)*(map.heightPx>>level)*4
    bytes+=entry.bytes
    peak=Math.max(peak,bytes)
    resident.add(entry)
  }
  function bind(root:Object3D,stationary=true,campus=false){
    const owned=new Set<Entry>(),canvases=new Set<CanvasTexture>()
    root.traverse(mesh=>{
      if(!(mesh instanceof Mesh))return
      const map=mesh.material.map
      if(!(map instanceof PaintedTexture)){
        if(!campus || warm || !stationary || !(map instanceof CanvasTexture) || map.onUpdate ||
           !(map.image instanceof HTMLCanvasElement) || map.image.width*map.image.height<65536)return
        const size=4*map.image.width*map.image.height
        canvases.add(map)
        const before=mesh.onBeforeRender
        mesh.onBeforeRender=function(...args){
          before.apply(this,args)
          const data=fixed.get(map)
          if(data)data.seen=frame
          else{
            fixed.set(map,{size,seen:frame})
            fixedBytes+=size
            fixedPeak=Math.max(fixedPeak,fixedBytes)
          }
        }
        return
      }
      let entry=entries.get(map)
      if(!entry){
        entry={mesh,map,seen:-Infinity,bytes:0,single:stationary && !(mesh instanceof InstancedMesh)}
        entries.set(map,entry)
        owned.add(entry)
        if(forecastPanels && stationary)forecast.push(entry)
      }else entry.single=false
      const art=entry
      const before=mesh.onBeforeRender
      mesh.onBeforeRender=function(...args){
        before.apply(this,args)
        const [renderer,,camera]=args
        const level=camera instanceof PerspectiveCamera?desired(art,camera,renderer.domElement.height):0
        if(resident.has(art) && (level<map.level ||
          (level>map.level+1 && bytes>budget && art.seen<frame)))release(art)
        if(!resident.has(art))install(art,level)
        art.seen=frame
      }
    })
    return ()=>{
      for(const map of canvases)releaseFixed(map)
      for(const entry of owned){
        release(entry)
        entries.delete(entry.map)
      }
      for(let i=forecast.length-1;i>=0;i--)if(owned.has(forecast[i])){
        forecast.splice(i,1)
        if(i<cursor)cursor--
      }
      owned.clear()
    }
  }
  return {
    bind,
    // After the first render, world matrices are current. Prepare fixed
    // artwork in small slices so a pan cannot expose an entire cold campus.
    prepare(renderer:WebGLRenderer,camera:PerspectiveCamera,ms:number){
      if(!renderMemory.canWarmTextures || cursor>=forecast.length || bytes>=budget)return
      if(!warm)ms=Math.min(ms,1)
      const start=performance.now()
      while(cursor<forecast.length && performance.now()-start<ms){
        const entry=forecast[cursor++]
        if(resident.has(entry))continue
        const level=desired(entry,camera,renderer.domElement.height)
        // On smaller devices only prepare nearby panels with known bounds
        // and leave space for visible artwork with no predictable footprint.
        if(!warm && (!entry.footprint || entry.footprint.bounds.distanceToPoint(camera.position)>120))continue
        const {map}=entry
        if(bytes+(map.widthPx>>level)*(map.heightPx>>level)*4>budget*(warm?1:.75))continue
        install(entry,level)
        entry.seen=frame
        renderer.initTexture(map)
      }
    },
    frame(){
      frame++
      budget=normalBudget*renderMemory.scale
      if(fixedBytes>budget || renderMemory.level || frame%60===0){
        for(const [map,info] of fixed){
          if(frame-info.seen>(fixedBytes>budget?5:renderMemory.level?20:180))releaseFixed(map)
        }
      }
      if(bytes<=budget && (warm || frame%60))return
      for(const entry of resident){
        if(frame-entry.seen>(bytes>budget?2:180))release(entry)
      }
    },
    reset(){
      cursor=0
      for(const entry of resident)release(entry)
      for(const map of fixed.keys())releaseFixed(map)
    },
    snapshot:()=>({count:entries.size,resident:resident.size,bytes,peak,evictions,budget,fixedBytes,fixedPeak}),
  }
}
