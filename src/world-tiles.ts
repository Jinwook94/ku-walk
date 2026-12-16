import {createHorizon} from './world-horizon'
import {Frustum,Mesh,Vector3,type Box3,type Group,type PerspectiveCamera} from 'three'
import {createRefinements} from './world-details'
import {renderMemory} from './render-memory'
import {expandTile,horizonSpans,packedTiles,tileDetails} from './mesh-transfer'
import {tileName,type TilePacket} from './world-tile-codec'
import {tilePreview} from './tile-preview'
import type {TileBuffers} from './tile-preview-worker'
import {canWarmSurroundings,tabletView} from './render-capacity'

// Soft cap on the decoded working set. Never evict anything used in the last
// two frames, even if the camera sees more than the budget in a single pass.
export function trackWorldTiles(world:Group,budget=(canWarmSurroundings()?448:112)*1024*1024,inShadowPass=()=>false,
  hidesSurface?:(frustum:Frustum,box:Box3)=>boolean) {
  const horizon=createHorizon(world)
  const warm=canWarmSurroundings()
  const details=createRefinements(warm)
  let target=budget
  const preview=tabletView() && globalThis.Worker ? tilePreview() : undefined
  let prepared=0
  let cursor=0
  let now=0,frameId=0,evictions=0,expansions=0,decoded=0,packed=0,peak=0,totalBytes=0
  const collect=(group:Group)=>group.children.flatMap(mesh=>{
    if(!(mesh instanceof Mesh) || horizonSpans.has(mesh) || (!packedTiles.has(mesh) && !tileName.test(mesh.name)))return []
    const geometry=mesh.geometry,packet=packedTiles.get(mesh)
    const blocks=packet && [...packet.attributes.map(a=>a.block),...(packet.index?[packet.index]:[])]
    const size=blocks ? blocks.reduce((n,b)=>n+b.length*(b.type.endsWith('16')?2:4),0) :
      Object.keys(geometry.attributes).reduce((n,k)=>n+geometry.attributes[k].array.byteLength,geometry.index?.array.byteLength??0)
    const compressed=blocks?.reduce((n,b)=>n+b.data.byteLength,0)??0
    packed+=compressed
    totalBytes+=size
    if(!geometry.boundingSphere)geometry.computeBoundingSphere()
    const sphere=geometry.boundingSphere!.clone().applyMatrix4(mesh.matrix)
    const depthBytes=(packet:TilePacket|undefined,size:number)=>packet ? size-packet.attributes.reduce((bytes,{name,block})=>
      bytes+((name==='detail'||name==='position')?0:block.length*(block.type.endsWith('16')?2:4)),0) : size
    const tile={mesh,geometry,packet,size,sphere,compressed,baseSize:size,depthSize:depthBytes(packet,size),dropped:false,seen:-Infinity,frame:-Infinity,resident:0}
    // Three r187 runs this test before uploading attributes, including shadow,
    // mirror and cube cameras. The original bounding sphere stays resident.
    function expand(depthOnly:boolean,buffers?:TileBuffers){
      const required=depthOnly?tile.depthSize:tile.size
      if(tile.resident<required){
        if(tile.packet){expandTile(geometry,tile.packet,depthOnly,buffers);expansions++}
        decoded+=required-tile.resident
        tile.resident=required
        peak=Math.max(peak,decoded)
      }
    }
    function use(){
      expand(!!packet && inShadowPass())
      tile.seen=now
      tile.frame=frameId
    }
    if(packet){
      const intersects=mesh.intersectsFrustum
      mesh.intersectsFrustum=function(frustum){
        if(!intersects.call(this,frustum))return false
        const box=geometry.boundingBox
        if(box && frustum instanceof Frustum && (!frustum.intersectsBox(box) || hidesSurface?.(frustum,box)))return false
        use()
        return true
      }
    }else mesh.onAfterRender=use
    const detail=tileDetails.get(mesh)
    const detach=detail && packet && details.add(detail,geometry.boundingBox??sphere,next=>{
      if(tile.resident)release(tile)
      tile.packet=next??packet
      tile.size=next?detail.size:size
      tile.depthSize=depthBytes(tile.packet,tile.size)
    })
    return [Object.assign(tile,{expand,detach})]
  })
  const tiles=collect(world)
  const previous=new Vector3()
  // Use idle space in the existing decoded budget for the next pan.
  // Work in distance order and discard results raced by a jump or live draw.
  let candidates:typeof tiles=[]
  const center=new Vector3(Infinity,0,0)
  let plannedZoom=0
  function plan(position:Vector3,zoom:number){
    center.copy(position)
    plannedZoom=zoom
    // The horizon already draws far cells. Only prime the originals that
    // can appear during a pan, including those behind the current camera.
    const distance=(t:typeof tiles[number])=>(t.geometry.boundingBox??t.sphere).distanceToPoint(position)
    candidates=tiles.filter(t=>t.mesh.visible && t.packet && t.size<=2*1024*1024 && t.resident<t.size &&
      distance(t)<215)
    candidates.sort((a,b)=>distance(b)-distance(a))
  }
  function prime(){
    if(!preview?.available || !renderMemory.prefetch || decoded>=target*.88)return
    while(candidates.length){
      const tile=candidates.pop()!
      if(!tile.mesh.visible || !tile.packet || tile.resident===tile.size || decoded+tile.size-tile.resident>target*.88)continue
      const packet=tile.packet
      preview.submit(packet,arrays=>{
        if(tile.dropped || !tile.mesh.visible || tile.packet!==packet)return
        if(tile.resident===tile.size || decoded+tile.size-tile.resident>target*.88 ||
          tile.sphere.distanceToPoint(previous)>230)return
        tile.expand(false,arrays)
        tile.seen=now
        tile.frame=frameId
        prepared++
      })
      return
    }
  }
  function release(tile:Pick<typeof tiles[number],"geometry"|"packet"|"resident">){
    const {geometry,packet}=tile
    geometry.dispose()
    if(packet) {
      for(const attr of packet.attributes)geometry.deleteAttribute(attr.name)
      geometry.setIndex(null)
    }
    decoded-=tile.resident
    tile.resident=0
    evictions++
  }
  return {
    hasHorizon:!!horizon,
    extend(group:Group){
      horizon?.extend(group)
      tiles.push(...collect(group))
      center.x=Infinity
    },
    get sourceBytes(){return packed+details.bytes+(horizon?.sourceBytes??0)},
    drop(objects:Set<unknown>){
      horizon?.drop(objects)
      for(let i=tiles.length-1;i>=0;i--){
        const tile=tiles[i]
        if(!objects.has(tile.mesh))continue
        tile.dropped=true
        tile.detach?.()
        if(tile.resident)release(tile)
        packed-=tile.compressed
        totalBytes-=tile.baseSize
        tiles.splice(i,1)
      }
      candidates=[]
      cursor=0
      center.x=Infinity
    },
    dispose(){preview?.stop();details.reset()},
    reset(){
      horizon?.reset()
      details.reset()
      preview?.stop()
      center.x=Infinity
      candidates=[]
      cursor=0
      for(const tile of tiles)if(tile.resident)release(tile)
    },
    // Spread the first meshopt expansions over spare time. A visible tile
    // always wins, even if the prefetch queue has not reached it yet.
    prepare(ms=2){
      if(preview){prime();return}
      if(!renderMemory.prefetch || !warm || cursor>=tiles.length)return
      const start=performance.now()
      while(cursor<tiles.length && performance.now()-start<ms){
        const t=tiles[cursor++]
        if(!t.packet || t.resident===t.size || decoded+t.size-t.resident>target)continue
        t.expand(false)
        t.frame=frameId
        t.seen=now
      }
    },
    frame(time:number,position?:Vector3,focalPixels=0,camera?:PerspectiveCamera,compact=true) {
      horizon?.frame(camera,compact)
      now=time
      frameId++
      target=budget*renderMemory.scale
      if(position && focalPixels>0)details.frame(position,focalPixels,time)
      if(position){
        // Keep the compressed copy. Before a long jump, relinquish old GPU
        // buffers outside the destination instead of overlapping two peaks.
        if(frameId>1 && previous.distanceToSquared(position)>120*120 && (!warm||totalBytes>budget)){
          for(const tile of tiles)if(tile.packet && tile.resident &&
            (!tile.mesh.visible || tile.sphere.distanceToPoint(position)>145))release(tile)
        }
        const zoom=compact && horizon && camera ? camera.zoom : 0
        if(preview && (center.distanceToSquared(position)>(zoom?24:48)**2 || Math.abs(zoom-plannedZoom)>.1))
          plan(position,zoom)
        previous.copy(position)
      }
      if(packed && decoded<=target && frameId%30!==0)return
      const cold=tiles.filter(t=>t.resident && (t.packet ? frameId-t.frame>2 :
        now-t.seen>=10000 && (!position||t.sphere.distanceToPoint(position)>=260))).sort((a,b)=>a.frame-b.frame)
      let released=0
      for(const tile of cold) {
        if(decoded<=target && now-tile.seen<(warm&&tile.packet?60000:10000))break
        release(tile)
        if(++released===(warm?4:24))break
      }
    },
    snapshot:()=>({total:tiles.length,resident:tiles.filter(t=>t.resident).length,evictions,expansions,
      horizon:horizon?.snapshot(),packed,decoded,totalBytes,peak,budget,target,prepared,lod:details.snapshot()}),
  }
}
