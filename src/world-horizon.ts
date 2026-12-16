import {Box3,BufferAttribute,DynamicDrawUsage,Frustum,Matrix4,Mesh,Vector3,type Group,type PerspectiveCamera} from 'three'
import {expandTile,horizonSpans,packedTiles,tileOrders} from './mesh-transfer'

// Keep the same depth test and shader as the foreground. An original and
// its distant triangles never overlap, including on the packet arrival frame.
export function createHorizon(world:Group){
  const found=world.children.find(m=>m instanceof Mesh && horizonSpans.has(m))
  if(!(found instanceof Mesh))return
  const mesh=found
  const packet=packedTiles.get(mesh)!
  const ranges=horizonSpans.get(mesh)!.map(span=>({
    id:span[0],start:span[1],length:span[2],box:new Box3().setFromArray(span.slice(3)),
  }))
  const objects=new Map<number,Mesh>()
  const view=new Frustum(),lens=new Matrix4(),matrix=new Matrix4()
  const last=new Vector3(Infinity,0,0),forward=new Vector3(),axis=new Vector3()
  let indices:Uint32Array|undefined,target:BufferAttribute|undefined
  let drawn=0,dirty=true,wasCompact=false
  function extend(group:Group){
    for(const item of group.children){
      if(!(item instanceof Mesh) || item===mesh)continue
      const id=tileOrders.get(item)
      if(id!==undefined)objects.set(id,item)
    }
    dirty=true
  }
  extend(world)
  function reset(){
    mesh.visible=false
    if(wasCompact)for(const item of objects.values())item.visible=true
    wasCompact=false
    const geometry=mesh.geometry
    geometry.dispose()
    for(const attr of packet.attributes)geometry.deleteAttribute(attr.name)
    geometry.setIndex(null)
    indices=target=undefined
    last.x=Infinity
    drawn=0
    dirty=true
  }
  function frame(camera?:PerspectiveCamera,compact=true){
    if(!camera){
      if(indices)reset()
      return
    }
    // Only compact mode substitutes for loaded originals. In full detail
    // keep the normal geometry (including trees, shadows and reflections)
    // and fill just the missing source IDs, never both versions at once.
    if(compact!==wasCompact){
      if(wasCompact)for(const item of objects.values())item.visible=true
      wasCompact=compact
      dirty=true
    }
    const geometry=mesh.geometry
    if(!indices || !target){
      expandTile(geometry,packet,false)
      indices=geometry.index!.array as Uint32Array
      target=new BufferAttribute(new Uint32Array(indices.length),1).setUsage(DynamicDrawUsage)
      geometry.setIndex(target)
    }
    camera.updateWorldMatrix(true,false)
    axis.setFromMatrixColumn(camera.matrixWorld,2)
    const position=camera.position
    if(!dirty && position.distanceToSquared(last)<8**2 && forward.dot(axis)>.995 && lens.equals(camera.projectionMatrix))return
    dirty=false
    last.copy(position)
    forward.copy(axis)
    lens.copy(camera.projectionMatrix)
    matrix.copy(lens)
    matrix.elements[0]*=.65
    matrix.elements[5]*=.65
    view.setFromProjectionMatrix(matrix.multiply(camera.matrixWorldInverse))
    // Horizon spans get the longer range below. Other survey meshes are
    // local fittings (glass, signs, trees). Preserve unbounded instances.
    if(compact)for(const item of objects.values()){
      const box=item.geometry.boundingBox
      item.visible=!box || box.distanceToPoint(position)<90*camera.zoom
    }
    let n=0
    for(const {id,start,length,box} of ranges){
      const item=objects.get(id)
      if(item){
        if(!compact)continue
        item.visible=box.distanceToPoint(position)<112*camera.zoom
        if(item.visible)continue
      }
      if(!length || !view.intersectsBox(box))continue
      target.array.set(indices.subarray(start,start+length),n)
      n+=length
    }
    target.clearUpdateRanges()
    if(n){
      target.addUpdateRange(0,n)
      target.needsUpdate=true
    }
    geometry.setDrawRange(0,n)
    mesh.visible=n>0
    drawn=n/3
  }
  return {
    frame,extend,reset,
    get sourceBytes(){
      return packet.attributes[0].block.data.buffer.byteLength+(indices?.byteLength??0)+(target?.array.byteLength??0)
    },
    drop(group:Set<unknown>){
      for(const item of group)if(item instanceof Mesh)objects.delete(tileOrders.get(item)!)
      dirty=true
    },
    snapshot:()=>({tiles:ranges.length,triangles:drawn,active:!!indices}),
  }
}
