import { BufferGeometry, Float32BufferAttribute, Group, Matrix3, Mesh, MeshLambertMaterial, MeshStandardMaterial, Vector3, type Object3D } from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { plazaBranches } from './ku-wisteria-layout'
import type { Geography } from './geo'

type SourcePart = Mesh<BufferGeometry,MeshStandardMaterial>
type FieldTree = {
  x:number,z:number,height:number,diameter:number,width:number,depth:number,yaw:number,bark:number
  lift?:number,baseBark?:number,leaves?:number,innerCrownYaw?:number,leanX?:number,leanZ?:number
}

const sourceBase = -.20
const sourceHeight = 22.7935
const sourceDiameter = .9479
const sourceCrown = [16.725,16.264] as const

function fittedPart(part:SourcePart,tree:FieldTree,ground:number) {
  const input=part.geometry
  const {position,normal,uv,color}=input.attributes
  const out=new BufferGeometry()
  const positions=new Float32Array(position.count*3),normals=new Float32Array(position.count*3)
  const colors=new Float32Array(position.count*3),uvs=new Float32Array(position.count*2)
  const p=new Vector3(),n=new Vector3()
  const uvScale=part.material.alphaTest>0 ? 1 : .86
  const leanX=tree.leanX??0,leanZ=tree.leanZ??0
  const base=tree.baseBark??tree.bark
  const normalMatrix=new Matrix3().getNormalMatrix(part.matrixWorld)
  const height=tree.height/sourceHeight
  const stem=tree.diameter/sourceDiameter
  const c=Math.cos(tree.yaw),s=Math.sin(tree.yaw)
  for (let index=0;index<position.count;index++) {
    p.fromBufferAttribute(position,index).applyMatrix4(part.matrixWorld)
    n.fromBufferAttribute(normal,index).applyMatrix3(normalMatrix)
    const y=(p.y-sourceBase)*height
    const t=Math.max(0,Math.min(1,(y-2.25)/4.6))
    const blend=t*t*(3-2*t)
    const sx=stem+(tree.width/sourceCrown[0]-stem)*blend
    const sz=stem+(tree.depth/sourceCrown[1]-stem)*blend
    const x=p.x*sx,z=p.z*sz
    positions.set([tree.x+c*x-s*z+y*leanX,ground+y,tree.z+s*x+c*z+y*leanZ],index*3)
    n.set(n.x/sx,n.y/height,n.z/sz).normalize()
    const nx=c*n.x-s*n.z,nz=s*n.x+c*n.z
    n.set(nx,n.y-nx*leanX-nz*leanZ,nz).normalize()
    normals.set([n.x,n.y,n.z],index*3)
    const tones=part.material.alphaTest>0 ? (tree.leaves??1) : base+(tree.bark-base)*blend
    colors.set([color.getX(index)*tones,color.getY(index)*tones,color.getZ(index)*tones],index*3)
    uvs.set([uv.getX(index)*uvScale,uv.getY(index)*uvScale],index*2)
  }
  out.setAttribute('position',new Float32BufferAttribute(positions,3))
  out.setAttribute('normal',new Float32BufferAttribute(normals,3))
  out.setAttribute('color',new Float32BufferAttribute(colors,3))
  out.setAttribute('uv',new Float32BufferAttribute(uvs,2))
  out.setIndex(input.index!.clone())
  return out
}

export async function loadPlaneTrees(geo:Geography,fallback:Object3D,streetTrees:readonly FieldTree[]) {
  const trees:readonly FieldTree[]=geo.data.id==='korea-university' ? [...streetTrees,...plazaBranches] : streetTrees
  const {scene}=await new GLTFLoader().loadAsync(import.meta.env.BASE_URL+'vegetation/nakseongdae-plane-tree.glb')
  scene.updateMatrixWorld(true)
  const parts=scene.children.filter((part):part is SourcePart=>
    part instanceof Mesh && part.material instanceof MeshStandardMaterial)
  const materials=[...new Set(parts.map(part=>part.material))]
  let broadLeaves:MeshLambertMaterial|undefined
  const group=new Group()
  group.name=fallback.name+' detail'
  const dispose=()=>{
    group.removeFromParent()
    broadLeaves?.dispose()
    for (const part of group.children) if (part instanceof Mesh) part.geometry.dispose()
    for (const material of materials) {
      material.map?.dispose()
      material.normalMap?.dispose()
      material.dispose()
    }
  }
  try {
    if(parts.length!==3 || materials.length!==2) throw new Error('Plane tree asset is incomplete')
    for(const material of materials) {
      const treeParts=parts.filter(part=>part.material===material)
      const broad:BufferGeometry[]=[]
      const fits=trees.flatMap(tree=>{
        const y=geo.meshHeight(tree.x,tree.z)+(tree.lift??.225)
        const parts=treeParts.map(part=>fittedPart(part,tree,y))
        // Fill broad, overlapping crowns within the same leaf draw call.
        // Keep the original trunk and its lean, with a darker inner layer.
        if(material.alphaTest>0 && tree.innerCrownYaw!==undefined){
          const inner={...tree,yaw:tree.yaw+tree.innerCrownYaw,width:tree.width*.9,
            depth:tree.depth*.91,height:tree.height*.923,leaves:(tree.leaves??1)*.79}
          broad.push(...parts)
          for(const part of treeParts)broad.push(fittedPart(part,inner,y))
          return []
        }
        return parts
      })
      // Grazing reflections on the leaf sheets otherwise wash out the upper canopy.
      if(broad.length){
        broadLeaves=new MeshLambertMaterial({
          map:material.map,side:material.side,vertexColors:true,alphaTest:.42,
          color:0xd1ecad,
        })
        broadLeaves.allowOverride=false
        const leaves=mergeGeometries(broad)
        for(const fit of broad)fit.dispose()
        if(!leaves)throw new Error('Could not merge the Woodang crowns')
        const canopy=new Mesh(leaves,broadLeaves)
        canopy.name='Canopies Woodang leaves'
        group.add(canopy)
      }
      if(!fits.length)continue
      const geometry=mergeGeometries(fits)
      for (const fit of fits) fit.dispose()
      if(!geometry) throw new Error('Plane tree meshes could not be batched')
      geometry.computeBoundingSphere()
      material.envMapIntensity=.25
      if(material.alphaTest>0) {
        material.allowOverride=false
        material.alphaTest=.42
      }
      const mesh=new Mesh(geometry,material)
      mesh.name=material.alphaTest>0 ? 'Canopies Plane leaves' : 'Canopies Plane trunks'
      group.add(mesh)
    }
    group.visible=false
    return {group,fallback,dispose}
  } catch(error) {
    dispose()
    throw error
  } finally {
    for (const part of parts) part.geometry.dispose()
  }
}
