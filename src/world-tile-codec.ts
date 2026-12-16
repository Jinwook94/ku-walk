import type { MeshoptEncoder } from 'meshoptimizer/encoder'
import type { MeshoptDecoder } from 'meshoptimizer/decoder'
import type { SerializedMesh } from './mesh-transfer'

export const tileName=/^(Elevation|Land|Road|Building) tile /
type ArrayData=SerializedMesh['attributes'][number]['array']
type Block={type:'i16'|'u16'|'u32'|'f32',length:number,stride:number,data:Uint8Array}
export type TilePacket={attributes:{name:string,size:number,normalized:boolean,block:Block}[],index?:Block}

// Keep the original bytes, including float bits, normalized integers and triangle
// order. An index *sequence* avoids the triangle rotations of triangle codecs.
export function packTile(mesh:SerializedMesh,encoder:typeof MeshoptEncoder):TilePacket {
  function pack(array:ArrayData,size:number):Block {
    const type=array instanceof Float32Array?'f32':array instanceof Uint32Array?'u32':array instanceof Int16Array?'i16':'u16'
    const length=array.length
    const bytes=new Uint8Array(array.buffer,array.byteOffset,array.byteLength)
    if(!size)return {type,length,stride:0,data:encoder.encodeIndexSequence(bytes,length,array.BYTES_PER_ELEMENT)}
    // Meshopt expects 4-byte strides. Group two RGB16 triplets, padding only the last.
    const width=size*array.BYTES_PER_ELEMENT
    const stride=width%4===0?width:width*2
    const count=Math.ceil(bytes.length/stride)
    const input=bytes.length===count*stride?bytes:new Uint8Array(count*stride)
    if(input!==bytes)input.set(bytes)
    return {type,length,stride,data:encoder.encodeVertexBufferLevel(input,count,stride,0)}
  }
  return {attributes:mesh.attributes.map(({array,...attr})=>({...attr,block:pack(array,attr.size)})),
    index:mesh.index && pack(mesh.index,0)}
}

export function unpackBlock({type,length,stride,data}:Block,decoder:typeof MeshoptDecoder):ArrayData {
  const ArrayType={i16:Int16Array,u16:Uint16Array,u32:Uint32Array,f32:Float32Array}[type]
  const width=ArrayType.BYTES_PER_ELEMENT
  const count=stride?Math.ceil(length*width/stride):length
  const bytes=new Uint8Array(count*(stride||width))
  if(stride)decoder.decodeVertexBuffer(bytes,count,stride,data)
  else decoder.decodeIndexSequence(bytes,count,width,data)
  return new ArrayType(bytes.buffer,0,length)
}
