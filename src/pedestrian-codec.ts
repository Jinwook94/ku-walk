import type {MeshoptDecoder} from 'meshoptimizer/decoder'

// Each block contains whole vertex records, a sequence of indices or a
// verbatim span. The envelope is independent of model-specific features.
export type Section=[stride:number,original:number,encoded:number]
export type PedestrianPack={file:string,bytes:number,sections:Section[]}

export function unpackModel(data:Uint8Array,pack:PedestrianPack,decoder:typeof MeshoptDecoder) {
  const out=new Uint8Array(pack.bytes)
  let start=0,dest=0
  for(const [stride,size,n] of pack.sections) {
    const block=data.subarray(start,start+n)
    const target=out.subarray(dest,dest+size)
    if(block.length!==n||target.length!==size)throw Error('Truncated model')
    if(stride===0)target.set(block)
    else if(stride===2)decoder.decodeIndexSequence(target,size/2,2,block)
    else decoder.decodeVertexBuffer(target,size/stride,stride,block)
    start+=n
    dest+=size
  }
  if(dest!==out.length||start!==data.length)throw Error('Invalid model length')
  return out.buffer
}
