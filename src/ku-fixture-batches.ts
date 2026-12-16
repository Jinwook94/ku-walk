import {BoxGeometry, CylinderGeometry, Group, InstancedBufferAttribute, InstancedMesh, Matrix4, MeshBasicMaterial, MeshLambertMaterial} from 'three'
import {shopSolids} from './ku-shop-fixtures'

// ShopFixtures already batches by store. Consolidate the remaining small
// opaque batches across adjoining shop fronts; retain large interiors for
// independent visibility tests. No resampling, rounding or mesh simplification.
export function combineFixtures(street:Group) {
  const cells=new Map<string,InstancedMesh[]>()
  const added:InstancedMesh[]=[]
  street.updateWorldMatrix(true,true)
  street.traverse(node=>{
    if(!(node instanceof InstancedMesh)||!shopSolids.has(node)||!node.count||
      node.renderOrder!==0||!node.visible||node.layers.mask!==1)return
    const g=node.geometry,m=node.material
    if(!(g instanceof BoxGeometry||g instanceof CylinderGeometry)||!g.index||g.index.count*node.count>=5400)return
    if(!(m instanceof MeshBasicMaterial||m instanceof MeshLambertMaterial))return
    const e=node.matrixWorld.elements
    const cell=[g.type,m.type,m.color.r,m.color.g,m.color.b,!!node.instanceColor,Math.floor(e[12]/48),Math.floor(e[14]/48)].join('/')
    let list=cells.get(cell)
    if(!list)cells.set(cell,list=[])
    list.push(node)
  })
  const local=new Matrix4(),basis=new Matrix4(),inverse=new Matrix4()
  for(const items of cells.values()){
    if(items.length<2)continue
    const first=items[0]
    const batch=new InstancedMesh(first.geometry,first.material,items.reduce((n,m)=>n+m.count,0))
    batch.name='KU shop fixtures'
    // Keep a nearby local origin. The per-instance buffer stores float32.
    batch.position.copy(first.parent!.position)
    batch.updateMatrix()
    inverse.copy(batch.matrix).invert()
    let cursor=0
    for(const mesh of items){
      basis.multiplyMatrices(inverse,mesh.matrixWorld)
      for(let i=0;i<mesh.count;i++){
        mesh.getMatrixAt(i,local)
        batch.setMatrixAt(cursor++,local.premultiply(basis))
      }
      if(mesh.instanceColor){
        batch.instanceColor??=new InstancedBufferAttribute(new Float32Array(batch.count*3),3)
        batch.instanceColor.array.set(mesh.instanceColor.array,3*(cursor-mesh.count))
      }
      mesh.removeFromParent()
    }
    batch.computeBoundingSphere()
    added.push(batch)
  }
  for(const batch of added)street.add(batch)
  return ()=>{for(const batch of added)batch.dispose()}
}
