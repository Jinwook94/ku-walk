import {tileName,packTile,unpackBlock,type TilePacket} from './world-tile-codec'
import type {MeshoptEncoder} from 'meshoptimizer/encoder'
import {MeshoptDecoder} from 'meshoptimizer/decoder'
import {
  Box3, BufferAttribute, BufferGeometry, DoubleSide, Group, InstancedBufferAttribute, InstancedMesh,
  Mesh, MeshLambertMaterial, Sphere, Vector3, type Material, type Texture,
} from 'three'

export const flightCanopyFade={value:0}
export const leafMaterial = new MeshLambertMaterial({color:'#bfc9b5',side:DoubleSide,alphaTest:.27})
leafMaterial.allowOverride = false
leafMaterial.visible = false
leafMaterial.onBeforeCompile = shader => {
  shader.uniforms.flightCanopyFade=flightCanopyFade
  shader.vertexShader = 'uniform float flightCanopyFade; attribute float horizontalCard; varying float treeSurfaceVisibility;\n'+shader.vertexShader
    .replace('#include <begin_vertex>',`#include <begin_vertex>
      vec3 trunk = (modelMatrix*instanceMatrix*vec4(0.0,0.0,0.0,1.0)).xyz;
      float incline = normalize(cameraPosition-trunk).y;
      treeSurfaceVisibility = horizontalCard > .5 ? smoothstep(.42,.70,incline) : (1.0-smoothstep(.81,.98,incline));
      // Keep nearby tree cards from filling the camera during vertical travel.
      treeSurfaceVisibility *= mix(1.0,smoothstep(2.0,5.0,length(cameraPosition.xz-trunk.xz)),flightCanopyFade);
    `)
  shader.fragmentShader = 'varying float treeSurfaceVisibility;\n'+shader.fragmentShader
    .replace('#include <map_fragment>',`#include <map_fragment>
      diffuseColor.a *= treeSurfaceVisibility;
    `)
}

export function setTreeTexture(texture: Texture) {
  leafMaterial.map = texture
  leafMaterial.visible = true
  leafMaterial.needsUpdate = true
}

export function disposeWorld(group: Group) {
  group.traverse(object => {
    if (object instanceof Mesh) object.geometry.dispose()
    if (object instanceof InstancedMesh) object.dispose()
  })
  group.removeFromParent()
}

type IndexArray = Uint16Array<ArrayBuffer> | Uint32Array<ArrayBuffer>
type GeometryArray = Float32Array<ArrayBuffer> | Int16Array<ArrayBuffer> | IndexArray
type MeshBounds = [x:number,y:number,z:number,radius:number]

function packBounds(sphere:Sphere):MeshBounds {
  return [sphere.center.x,sphere.center.y,sphere.center.z,sphere.radius]
}

function unpackBounds([x,y,z,radius]:MeshBounds) {
  return new Sphere(new Vector3(x,y,z),radius)
}
export const tileDetails=new WeakMap<Mesh,import('./world-lod').WorldDetail>()
export type HorizonSpan=[order:number,start:number,count:number,x0:number,y0:number,z0:number,x1:number,y1:number,z1:number]
export const tileOrders=new WeakMap<Mesh,number>()
export const horizonSpans=new WeakMap<Mesh,HorizonSpan[]>()
export interface SerializedMesh {
  order?:number
  spans?:HorizonSpan[]
  refinement?:import('./world-lod').WorldDetail
  name: string
  attributes: { name: string; size: number; normalized: boolean; array: GeometryArray }[]
  material: 'surface' | 'leaf'
  packet?: TilePacket
  opaqueFaces?: Float32Array
  box?: [number,number,number,number,number,number]
  bounds: MeshBounds
  index?: IndexArray
  instances?: Float32Array<ArrayBuffer>
  instanceBounds?: MeshBounds
  colors?: Float32Array<ArrayBuffer>
}

export function serializeMeshes(group: Group,encoder?:typeof MeshoptEncoder) {
  const meshes: SerializedMesh[] = []
  const transfer: ArrayBuffer[] = []
  for (const object of group.children) {
    if (!(object instanceof Mesh)) continue
    const geometry: BufferGeometry = object.geometry
    if (!geometry.boundingSphere) geometry.computeBoundingSphere()
    const attrs = Object.entries(geometry.attributes).map(([name, attribute]) => ({
      name, size: attribute.itemSize, normalized: attribute.normalized, array: attribute.array as GeometryArray,
    }))

    const entry: SerializedMesh = {
      name: object.name, attributes: attrs,
      material: object.material === leafMaterial ? 'leaf' : 'surface',
      bounds: packBounds(geometry.boundingSphere!),
    }
    if (geometry.index) {
      entry.index = geometry.index.array as IndexArray
    }
    if (object instanceof InstancedMesh) {
      if (!object.boundingSphere) object.computeBoundingSphere()
      entry.instanceBounds = packBounds(object.boundingSphere!)
      entry.instances = object.instanceMatrix.array as Float32Array<ArrayBuffer>
      transfer.push(entry.instances.buffer)
      if (object.instanceColor) {
        entry.colors = object.instanceColor.array as Float32Array<ArrayBuffer>
        transfer.push(entry.colors.buffer)
      }
    }
    if(encoder && !entry.instances && tileName.test(entry.name)) {
      const packet=entry.packet=packTile(entry,encoder)
      entry.attributes=[]
      entry.index=undefined
      for(const {block} of packet.attributes)transfer.push(block.data.buffer as ArrayBuffer)
      if(packet.index)transfer.push(packet.index.data.buffer as ArrayBuffer)
      // Worker-owned geometry is never rendered. Drop large source arrays as we go.
      for(const attr of attrs)geometry.deleteAttribute(attr.name)
      geometry.setIndex(null)
    }else{
      for(const attr of attrs)transfer.push(attr.array.buffer)
      if(entry.index)transfer.push(entry.index.buffer)
    }
    meshes.push(entry)
  }
  return { meshes, transfer }
}

export const opaqueTileFaces=new WeakMap<Mesh,Float32Array>()
export const packedTiles=new WeakMap<Mesh,TilePacket>()
// Static tiles never use CPU raycasting or mutate attributes. Three retains
// count and buffer type after upload. Restore from the packet on context reset.
function staticAttribute(array:GeometryArray,size:number,normalized=false){
  const attribute=new BufferAttribute(array,size,normalized)
  return attribute.onUpload(()=>{attribute.array=attribute.array.slice(0,0)})
}

// Depth-only draws can be the only consumer of distant buildings. Keep
// position, glazing classification and indices for them. A later color pass
// adds only the missing attributes, without uploading the depth data twice.
export function expandTile(geometry:BufferGeometry,packet:TilePacket,depthOnly=false,prepared?:GeometryArray[]) {
  for(let i=0;i<packet.attributes.length;i++){
    const {name,size,normalized,block}=packet.attributes[i]
    if(geometry.hasAttribute(name) || (depthOnly && name!=='position' && name!=='detail'))continue
    geometry.setAttribute(name,staticAttribute(prepared?.[i]??unpackBlock(block,MeshoptDecoder),size,normalized))
  }
  if(packet.index && !geometry.index)geometry.setIndex(staticAttribute(prepared?.[packet.attributes.length]??unpackBlock(packet.index,MeshoptDecoder),1))
}
export async function tileCodecReady() {
  if(!MeshoptDecoder.supported)return false
  try {await MeshoptDecoder.ready;return true} catch {return false}
}

export function hydrateMeshes(meshes: SerializedMesh[], material: Material) {
  const group = new Group()
  for (const entry of meshes) {
    const geometry = new BufferGeometry()
    for (const attr of entry.attributes) {
      geometry.setAttribute(attr.name,new BufferAttribute(attr.array,attr.size,attr.normalized))
    }
    if (entry.index) geometry.setIndex(new BufferAttribute(entry.index,1))
    geometry.boundingSphere = unpackBounds(entry.bounds)
    if(entry.box)geometry.boundingBox=new Box3().setFromArray(entry.box)
    const appearance = entry.material === 'leaf' ? leafMaterial : material
    let object: Mesh
    if (entry.instances) {
      const instances = new InstancedMesh(geometry,appearance,entry.instances.length/16)
      instances.instanceMatrix = new InstancedBufferAttribute(entry.instances,16)
      if (entry.colors) instances.instanceColor = new InstancedBufferAttribute(entry.colors,3)
      instances.boundingSphere = entry.instanceBounds ? unpackBounds(entry.instanceBounds) : null
      object = instances
    } else object = new Mesh(geometry,appearance)
    if(entry.order!==undefined)tileOrders.set(object,entry.order)
    if(entry.spans){
      horizonSpans.set(object,entry.spans)
      object.visible=false
      object.frustumCulled=false
    }
    if(entry.refinement)tileDetails.set(object,entry.refinement)
    if(entry.packet)packedTiles.set(object,entry.packet)
    if(entry.opaqueFaces)opaqueTileFaces.set(object,entry.opaqueFaces)
    object.name = entry.name
    group.add(object)
  }
  return group
}
