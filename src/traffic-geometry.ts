import {BufferAttribute,BufferGeometry,Sphere,Vector3,type TypedArray} from 'three'
import type {VehicleSurface} from './vehicle-geometry'
import type {VehicleModel} from './vehicle-catalog'

export type TrafficLevel='near'|'medium'|'far'
type Part={
  surface:VehicleSurface
  attributes:[string,TypedArray,number,boolean][]
  index?:TypedArray
  sphere:number[]
}
export type TrafficModel={key:string,body:Part[],wheels:Part[]}

export function vehicleKey(model:VehicleModel,taxi:boolean,level:TrafficLevel){
  return model+'/'+Number(taxi)+'/'+level
}

// Transfer the original buffers without re-indexing or quantizing the
// paint, lamp, UV or normal data. Keep the precomputed sphere for sorting.
export function packParts(parts:Map<VehicleSurface,BufferGeometry>,transfer:Set<ArrayBuffer>):Part[]{
  return Array.from(parts,([surface,g])=>{
    const attributes:Part['attributes']=[]
    for(const [name,a] of Object.entries(g.attributes)){
      if('isInterleavedBufferAttribute' in a)throw Error('Unexpected interleaved vehicle attribute')
      attributes.push([name,a.array,a.itemSize,a.normalized])
      transfer.add(a.array.buffer as ArrayBuffer)
    }
    if(g.index)transfer.add(g.index.array.buffer as ArrayBuffer)
    const sphere=g.boundingSphere!
    return {surface,attributes,index:g.index?.array,sphere:[...sphere.center.toArray(),sphere.radius]}
  })
}

export function unpackParts(parts:Part[]){
  const result=new Map<VehicleSurface,BufferGeometry>()
  for(const {surface,attributes,index,sphere} of parts){
    const g=new BufferGeometry()
    for(const [name,array,size,normalized] of attributes)g.setAttribute(name,new BufferAttribute(array,size,normalized))
    if(index)g.setIndex(new BufferAttribute(index,1))
    g.boundingSphere=new Sphere(new Vector3().fromArray(sphere),sphere[3])
    result.set(surface,g)
  }
  return result
}
