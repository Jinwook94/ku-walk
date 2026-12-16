// Offline cosine-weighted visibility for close contact between hair, skin,
// collars and folds. A short radius limits shadows from limbs that swing away.
import type {createRequire} from 'node:module'

export function bakeStudentOcclusion(require:ReturnType<typeof createRequire>,positions:Float32Array,
    normals:Float32Array,triangles:number[],used:number[],tiles:Uint8Array,materials:{name:string}[]) {
  const {BufferGeometry,BufferAttribute,Vector3,Ray,DoubleSide}=require('three')
  const {MeshBVH}=require('three-mesh-bvh')
  const geometry=new BufferGeometry()
  geometry.setAttribute('position',new BufferAttribute(positions,3))
  // Ignore the transparent eyebrow cards, otherwise the entire quad casts a shadow.
  // A detachable bag cannot cast a permanent shadow on the underlying shirt.
  geometry.setIndex(triangles.filter(i=>!/^(Eyebrows|Backpack)/.test(materials[tiles[i]].name)))
  const tree=new MeshBVH(geometry)
  const bag=materials.some(m=>m.name==='Backpack') ? geometry.clone() : undefined
  bag?.setIndex(triangles.filter(i=>materials[tiles[i]].name!=='Eyebrows'))
  const withBag=bag && new MeshBVH(bag)
  const ray=new Ray(),n=new Vector3(),t=new Vector3(),b=new Vector3()
  const samples=Array.from({length:24},(_,i)=>{
    const r=Math.sqrt((i+.5)/24),a=i*2.3999632297
    return [r*Math.cos(a),r*Math.sin(a),Math.sqrt(1-r*r)]
  })
  const visibility=Uint8Array.from(used,i=>{
    const material=materials[tiles[i]].name
    if(material==='Eyebrows'||material==='Hair')return 255
    const caster=withBag && material.startsWith('Backpack') ? withBag : tree
    n.fromArray(normals,i*3).normalize()
    if(Math.abs(n.y)>.95)t.set(1,0,0)
    else t.set(0,1,0)
    t.cross(n).normalize()
    b.crossVectors(n,t)
    ray.origin.fromArray(positions,i*3).addScaledVector(n,.00065)
    let blocked=0
    const radius=material==='Skin' ? .07 : .046
    for(const [x,y,z] of samples){
      ray.direction.copy(n).multiplyScalar(z).addScaledVector(t,x).addScaledVector(b,y)
      const hit=caster.raycastFirst(ray,DoubleSide,.0005,radius)
      if(hit)blocked+=1-hit.distance/radius
    }
    return Math.round(255*(1-(material==='Eyes'?.35:.77)*blocked/samples.length))
  })
  geometry.dispose()
  bag?.dispose()
  return visibility
}
