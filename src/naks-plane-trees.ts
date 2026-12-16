import { BufferAttribute, BufferGeometry, Group, Matrix3, Mesh, MeshLambertMaterial, MeshStandardMaterial, Vector3, type Object3D } from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { plazaBranches } from './ku-wisteria-layout'
import type {SceneWork} from './scene-work'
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

type Placement={tree:FieldTree,ground:number}

// Write straight into the final draw buffers. Merging individual trees
// used to allocate a second canopy and a temporary array for every vertex.
async function fittedBatch(parts:SourcePart[],placements:Placement[],work:SceneWork,current:()=>boolean) {
  const vertices=placements.length*parts.reduce((n,p)=>n+p.geometry.attributes.position.count,0)
  const count=placements.length*parts.reduce((n,p)=>n+p.geometry.index!.count,0)
  const batch={
    positions:new Float32Array(vertices*3),normals:new Float32Array(vertices*3),
    colors:new Float32Array(vertices*3),uvs:new Float32Array(vertices*2),
    indices:vertices>=65536?new Uint32Array(count):new Uint16Array(count),
    vertex:0,index:0,
  }
  // Yield between trunk and leaf parts. Do not publish a half-built
  // canopy, even when crossing a region boundary during construction.
  for(const {tree,ground} of placements){
    for(const part of parts){
      if(!current())throw new DOMException('Superseded trees','AbortError')
      const fit=()=>fittedPart(part,tree,ground,batch)
      if(work.available)work.run('trees',fit)
      else await work.schedule('trees',fit)
    }
  }
  const geometry=new BufferGeometry()
  geometry.setAttribute('position',new BufferAttribute(batch.positions,3))
  geometry.setAttribute('normal',new BufferAttribute(batch.normals,3))
  geometry.setAttribute('color',new BufferAttribute(batch.colors,3))
  geometry.setAttribute('uv',new BufferAttribute(batch.uvs,2))
  geometry.setIndex(new BufferAttribute(batch.indices,1))
  await work.schedule('trees',()=>geometry.computeBoundingSphere())
  return geometry
}

function fittedPart(part:SourcePart,tree:FieldTree,ground:number,batch:{
  positions:Float32Array,normals:Float32Array,colors:Float32Array,uvs:Float32Array,
  indices:Uint32Array|Uint16Array,vertex:number,index:number,
}) {
  const input=part.geometry
  const {position,normal,uv,color}=input.attributes
  const {positions,normals,colors,uvs,indices,vertex}=batch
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
    const i=(vertex+index)*3,j=(vertex+index)*2
    positions[i]=tree.x+c*x-s*z+y*leanX
    positions[i+1]=ground+y
    positions[i+2]=tree.z+s*x+c*z+y*leanZ
    n.set(n.x/sx,n.y/height,n.z/sz).normalize()
    const nx=c*n.x-s*n.z,nz=s*n.x+c*n.z
    n.set(nx,n.y-nx*leanX-nz*leanZ,nz).normalize()
    n.toArray(normals,i)
    const tones=part.material.alphaTest>0 ? (tree.leaves??1) : base+(tree.bark-base)*blend
    colors[i]=color.getX(index)*tones
    colors[i+1]=color.getY(index)*tones
    colors[i+2]=color.getZ(index)*tones
    uvs[j]=uv.getX(index)*uvScale
    uvs[j+1]=uv.getY(index)*uvScale
  }
  const source=input.index!
  for(let i=0;i<source.count;i++)indices[batch.index++]=vertex+source.getX(i)
  batch.vertex+=position.count
}

export async function loadPlaneTrees(geo:Geography,fallback:Object3D,streetTrees:readonly FieldTree[],work:SceneWork,current:()=>boolean) {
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
      const broad:Placement[]=[],fits:Placement[]=[]
      for(const tree of trees){
        const ground=geo.meshHeight(tree.x,tree.z)+(tree.lift??.225)
        // Fill broad, overlapping crowns within the same leaf draw call.
        // Keep the original trunk and its lean, with a darker inner layer.
        if(material.alphaTest>0 && tree.innerCrownYaw!==undefined){
          const inner={...tree,yaw:tree.yaw+tree.innerCrownYaw,width:tree.width*.9,
            depth:tree.depth*.91,height:tree.height*.923,leaves:(tree.leaves??1)*.79}
          broad.push({tree,ground},{tree:inner,ground})
        }else fits.push({tree,ground})
      }
      // Grazing reflections on the leaf sheets otherwise wash out the upper canopy.
      if(broad.length){
        broadLeaves=new MeshLambertMaterial({
          map:material.map,side:material.side,vertexColors:true,alphaTest:.42,
          color:0xd1ecad,
        })
        broadLeaves.allowOverride=false
        const leaves=await fittedBatch(treeParts,broad,work,current)
        const canopy=new Mesh(leaves,broadLeaves)
        canopy.name='Canopies Woodang leaves'
        group.add(canopy)
      }
      if(!fits.length)continue
      const geometry=await fittedBatch(treeParts,fits,work,current)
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
