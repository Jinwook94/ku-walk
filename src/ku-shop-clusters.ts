import {Box3,Matrix4,type Frustum,type InstancedMesh} from 'three'

// Static shop interiors can contain thousands of tiny boxes in a single
// draw. Cull spatial clusters while keeping a single draw and preserving the
// original instance order, transforms and colors. Re-upload only on changes.
export function clusterInstances(mesh:InstancedMesh,cellSize=1) {
  const count=mesh.count
  const geometry=mesh.geometry
  const triangles=(geometry.index?.count??geometry.attributes.position.count)/3
  if(count<32||count*triangles<1800||Array.isArray(mesh.material)||mesh.material.transparent||
    mesh.morphTexture||Object.values(geometry.attributes).some(a=>'isInstancedBufferAttribute' in a))return
  if(!geometry.boundingBox)geometry.computeBoundingBox()
  const groups=new Map<number,number>()
  const boxes:Box3[]=[]
  const local=new Matrix4(),box=new Box3()
  const index=new Uint32Array(count)
  for(let i=0;i<count;i++){
    mesh.getMatrixAt(i,local)
    local.premultiply(mesh.matrixWorld)
    const e=local.elements
    box.copy(geometry.boundingBox!).applyMatrix4(local)
    const wide=box.max.x-box.min.x>3||box.max.y-box.min.y>3||box.max.z-box.min.z>3
    const key=wide?Infinity:Math.floor(e[12]/cellSize) + Math.floor(e[14]/cellSize)*4096 + Math.floor(e[13]/cellSize)*16777216
    let id=groups.get(key)
    if(id===undefined){id=boxes.length;groups.set(key,id);boxes.push(new Box3())}
    boxes[id].union(box)
    index[i]=id
  }
  if(boxes.length<2)return
  for(const bounds of boxes)bounds.expandByScalar(.005)
  const shown=new Uint8Array(boxes.length).fill(1)
  const matrices=mesh.instanceMatrix.array.slice()
  const colors=mesh.instanceColor?.array.slice()
  // A previously rejected cluster must be tested every frame. A recently
  // visible one may simply keep drawing (including the exact same depth
  // test). Stagger only those optional rejections to avoid full re-uploads.
  let phase=-1
  return (view:Frustum|undefined,hidden:(bounds:Box3)=>boolean)=>{
    let changed=false
    const full=phase<0
    phase=view?(phase+1)&3:-1
    for(let j=0;j<boxes.length;j++){
      if(view && shown[j] && !full && (j&3)!==phase)continue
      const b=boxes[j]
      const visible=Number(!view || (view.intersectsBox(b)&&!hidden(b)))
      if(shown[j]!==visible){shown[j]=visible;changed=true}
    }
    if(!changed)return count-mesh.count
    let n=0
    const dest=mesh.instanceMatrix.array,tint=mesh.instanceColor?.array
    // Copy contiguous runs in native code instead of copying 19 scalar
    // values per instance when a camera crosses a cell boundary.
    for(let i=0;i<count;){
      if(!shown[index[i]]){i++;continue}
      const start=i++
      while(i<count && shown[index[i]])i++
      dest.set(matrices.subarray(start*16,i*16),n*16)
      if(tint&&colors)tint.set(colors.subarray(start*3,i*3),n*3)
      n+=i-start
    }
    mesh.count=n
    if(n) {
      mesh.instanceMatrix.clearUpdateRanges()
      mesh.instanceMatrix.addUpdateRange(0,n*16)
      mesh.instanceMatrix.needsUpdate=true
      if(mesh.instanceColor){
        mesh.instanceColor.clearUpdateRanges()
        mesh.instanceColor.addUpdateRange(0,n*3)
        mesh.instanceColor.needsUpdate=true
      }
    }
    return count-n
  }
}
