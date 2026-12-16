import {createHash} from 'node:crypto'
import {readdir,readFile} from 'node:fs/promises'
import {join} from 'node:path'
import {gzipSync,gunzipSync} from 'node:zlib'
import {MeshoptEncoder} from 'meshoptimizer/encoder'
import {MeshoptDecoder} from 'meshoptimizer/decoder'
import {type Plugin} from 'vite'
import {unpackModel,type PedestrianPack,type Section} from '../src/pedestrian-codec'

// Use the exact layout read by decodeModel. Leave animation, facial traits,
// header, padding and any future trailing fields byte-identical.
function compress(bytes:Buffer){
  const length=bytes.readUInt32LE()
  const {version,verts,near,far}=JSON.parse(bytes.toString('utf8',4,length+4))
  if(version!==1)throw Error('Update the pedestrian packer for model version '+version)
  const sections:Section[]=[],blocks:Uint8Array[]=[]
  let start=0
  function take(size:number,stride=0) {
    if(!size)return
    const data=bytes.subarray(start,start+size)
    const block=stride===2 ? MeshoptEncoder.encodeIndexSequence(data,size/2,2) :
      stride ? MeshoptEncoder.encodeVertexBufferLevel(data,size/stride,stride,2) : data
    sections.push([stride,size,block.length])
    blocks.push(block)
    start+=size
  }
  const align=(n:number)=>Math.ceil(n/4)*4
  take(4+align(length))
  for(const width of [6,3,8,1,4,4]){
    const stride=width%4 ? (width===1?4:12) : width
    const size=align(verts*width)
    take(size-size%stride,stride)
    take(size%stride)
  }
  for(const count of [near,far]){
    take(count*2,2)
    take(align(count*2)-count*2)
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
    const {sections,source}=compress(bytes)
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
