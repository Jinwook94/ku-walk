import type {SunXZ} from './world-demand'
import type {SerializedMesh} from './mesh-transfer'

export type Piece={order:number,mesh:SerializedMesh}
export type WorldPack={pass:number,boxes:([number,number,number,number,number,number]|null)[],file:string,bytes:number,raw:number,bounds:[number,number,number,number][]}
export type WorldIndex={version:string,source:string,count:number,packs:WorldPack[],horizon?:Pick<WorldPack,'file'|'bytes'|'raw'>}

const arrays={Float32Array,Uint8Array,Uint16Array,Uint32Array,Int16Array}
export function decodePack(data:ArrayBuffer):Piece[] {
  const base=new DataView(data).getUint32(0,true)
  if(base<4||base%4||base>data.byteLength)throw Error('Invalid geometry header')
  const json=new TextDecoder().decode(new Uint8Array(data,4,base-4))
  return JSON.parse(json,(_,v)=>{
    if(!v?.arrayType)return v
    const {arrayType,offset,length}=v
    if(!Object.hasOwn(arrays,arrayType)||!Number.isSafeInteger(offset)||offset<0||
       !Number.isSafeInteger(length)||length<0)throw Error('Invalid mesh view')
    return new arrays[arrayType as keyof typeof arrays](data,base+offset,length)
  })
}

export async function digest(data:ArrayBuffer) {
  const hash=await crypto.subtle.digest('SHA-256',data)
  return [...new Uint8Array(hash)].map(x=>x.toString(16).padStart(2,'0')).join('')
}

export type ArchiveRequest={base:string} & ({start:readonly number[],aspect:number,sun:SunXZ,tablet?:boolean}|{packs:WorldPack[]})
export type ArchiveResult={source?:string,buffers:ArrayBuffer[],remaining:WorldPack[],count:number,bytes:number,readMs?:number}

export function unpackArchive({buffers,count}:ArchiveResult,owners?:number[]) {
  const pieces=buffers.flatMap((data,slot)=>decodePack(data).map(piece=>({...piece,slot}))).sort((a,b)=>a.order-b.order)
  if(pieces.length!==count||pieces.some(({order},i)=>!Number.isSafeInteger(order)||order<0||
      (i>0&&order===pieces[i-1].order)))throw Error('Invalid geometry order')
  if(owners)for(const p of pieces)owners.push(p.slot)
  return pieces.map(({mesh,order})=>{mesh.order=order;return mesh})
}
