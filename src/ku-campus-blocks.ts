import {Box3,Group,InstancedMesh,Mesh,MeshBasicMaterial,MeshLambertMaterial,MeshStandardMaterial,
  Sphere,StaticDrawUsage,type Object3D} from 'three'

// Group only immutable, ordinary campus siblings. Their local coordinates,
// parent visibility, material order and transparent sort keys are unchanged.
// In particular the lift is in its own scene, and the escalator has dynamic
// instances. Never put either inside a static occlusion bound.
export function indexCampusBlocks(detail:Group,blocks:Map<Object3D,Box3>){
  type Cell={box:Box3,items:Mesh[]}
  const cells=new Map<string,Cell>()
  const sphere=new Sphere(),box=new Box3()
  detail.traverse(node=>{
    if(!(node instanceof Mesh) || !(node.parent instanceof Group) || node.children.length ||
      node.morphTargetInfluences || 'isSkinnedMesh' in node || !node.frustumCulled ||
      node.intersectsFrustum!==Mesh.prototype.intersectsFrustum)return
    if(node instanceof InstancedMesh && node.instanceMatrix.usage!==StaticDrawUsage)return
    const m=node.material
    if(!(m instanceof MeshBasicMaterial || m instanceof MeshStandardMaterial || m instanceof MeshLambertMaterial) ||
      !m.depthTest || m.polygonOffset || ('displacementMap' in m && m.displacementMap))return
    const shape=node instanceof InstancedMesh?node:node.geometry
    if(!shape.boundingSphere)shape.computeBoundingSphere()
    sphere.copy(shape.boundingSphere!).applyMatrix4(node.matrixWorld)
    if(sphere.radius>22 || sphere.isEmpty())return
    const {x,y,z}=sphere.center
    const key=[node.parent.id,Math.floor(x/24),Math.floor(y/6),Math.floor(z/24)].join('/')
    let cell=cells.get(key)
    if(!cell)cells.set(key,cell={box:new Box3(),items:[]})
    cell.items.push(node)
    cell.box.union(sphere.getBoundingBox(box))
  })
  for(const {items,box} of cells.values()){
    if(items.length<4)continue
    const parent=items[0].parent!
    const block=new Group()
    block.renderOrder=parent.renderOrder
    block.matrixAutoUpdate=false
    parent.add(block)
    block.add(...items)
    blocks.set(block,box.expandByScalar(.01))
  }
}
