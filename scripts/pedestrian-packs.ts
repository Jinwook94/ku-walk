import {createHash} from 'node:crypto'
import {readdir,readFile} from 'node:fs/promises'
import {join} from 'node:path'
import {gzipSync,gunzipSync} from 'node:zlib'
import {MeshoptEncoder} from 'meshoptimizer/encoder'
import {MeshoptDecoder} from 'meshoptimizer/decoder'
import {type Plugin} from 'vite'
import {unpackModel,type PedestrianPack,type Section} from '../src/pedestrian-codec'

// A triangle codec is smaller than the generic index sequence. Preserve the
// exact corner order with two bits per triangle, including degenerate faces.
function triangles(data:Uint8Array){
  const count=data.length/2
  const encoded=MeshoptEncoder.encodeIndexBuffer(data,count,2)
  const decoded=new Uint16Array(count)
  MeshoptDecoder.decodeIndexBuffer(new Uint8Array(decoded.buffer),count,2,encoded)
  const original=new Uint16Array(data.buffer,data.byteOffset,count)
  const turns=new Uint8Array(Math.ceil(count/12))
  for(let i=0;i<count;i+=3){
    const turn=[0,1,2].find(k=>original[i]===decoded[i+k] &&
      original[i+1]===decoded[i+(k+1)%3] && original[i+2]===decoded[i+(k+2)%3])
    if(turn===undefined)throw Error('Unexpected pedestrian triangle')
    turns[Math.floor(i/12)]|=turn<<((i/3%4)*2)
  }
  return Buffer.concat([encoded,turns])
}

// Adjacent samples of each joint follow one another. Predict on the bit
// patterns, never convert the half floats or quantize motion/expressions.
function planes(data:Uint8Array,stride:number,delta:boolean){
  const words=new Uint16Array(data.buffer,data.byteOffset,data.length/2)
  const rows=words.length/stride
  const out=new Uint8Array(data.length)
  for(let i=0;i<words.length;i++){
    const k=(i%stride)*rows+Math.floor(i/stride)
    const bits=words[i]-(delta && i>=stride ? words[i-stride] : 0)
    out[k]=bits
    out[k+words.length]=bits>>8
  }
  return out
}

export function compressModel(bytes:Buffer){
  const length=bytes.readUInt32LE()
  const {version,verts,near,far,joints,frames,attention,blinkCount,visibility,traitCount}=JSON.parse(bytes.toString('utf8',4,length+4))
  if(version!==1)throw Error('Update the pedestrian packer for model version '+version)
  const sections:Section[]=[],blocks:Uint8Array[]=[]
  let start=0
  function take(size:number,codec:Section[0]='raw',stride=0) {
    if(!size)return
    if(!Number.isSafeInteger(size)||size<0||start+size>bytes.length)throw Error('Invalid pedestrian section')
    const data=bytes.subarray(start,start+size)
    const block=codec==='triangles'?triangles(data):
      codec==='vertices'?MeshoptEncoder.encodeVertexBufferLevel(data,size/stride,stride,2):
      codec==='delta16'||codec==='planes16'?planes(data,stride,codec==='delta16'):data
    sections.push([codec,size,block.length,stride])
    blocks.push(block)
    start+=size
  }
  const align=(n:number)=>Math.ceil(n/4)*4
  take(4+align(length))
  take(verts*6,'delta16',3)
  take(align(verts*6)-verts*6)
  const normals=align(verts*3)
  take(normals-normals%12,'vertices',12)
  take(normals%12)
  take(verts*8,'vertices',8)
  // Material slots, bone ids and weights already compress well with gzip.
  take(align(verts)+verts*8)
  for(const count of [near,far]){
    take(count*2,'triangles')
    take(align(count*2)-count*2)
  }
  const rows=frames+(attention?attention.restFrames+2:0)
  take(joints*rows*24,'delta16',joints*12)
  if(blinkCount && visibility && traitCount){
    take(blinkCount*8+align(verts))
    take(traitCount*14,'planes16',7)
  }
  take(bytes.length-start)
  return {sections,source:gzipSync(Buffer.concat(blocks),{level:9})}
}

export async function pedestrianPacks(root:string):Promise<Plugin>{
  await Promise.all([MeshoptEncoder.ready,MeshoptDecoder.ready])
  const catalog:Record<string,PedestrianPack>={}
  const files=new Map<string,Buffer>()
  const directory=join(root,'public/pedestrians')
  for(const path of (await readdir(directory)).sort()){
    if(!/^ku-[a-z-]+\.bin$/.test(path))continue
    const bytes=await readFile(join(directory,path))
    const {sections,source}=compressModel(bytes)
    const file=createHash('sha256').update(source).digest('hex')+'.bin'
    const pack={file,sections,bytes:bytes.length}
    const restored=unpackModel(gunzipSync(source),pack,MeshoptDecoder)
    if(!bytes.equals(new Uint8Array(restored)))throw Error('Model round trip failed for '+path)
    files.set(file,source)
    catalog[path.slice(0,-4)]=pack
  }
  return {
    name:'pedestrian-packs',
    config:()=>({define:{'import.meta.env.PEDESTRIAN_PACKS':JSON.stringify(catalog)}}),
    buildStart(){
      for(const [file,source] of files)this.emitFile({type:'asset',fileName:'assets/'+file,source})
    },
  }
}
