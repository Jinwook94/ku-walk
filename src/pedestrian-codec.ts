import type {MeshoptDecoder} from 'meshoptimizer/decoder'

// Stride is measured in bytes, except for the 16-bit component planes.
export type Section=[codec:'raw'|'vertices'|'triangles'|'delta16'|'planes16',size:number,encoded:number,stride:number]
export type PedestrianPack={file:string,bytes:number,sections:Section[]}

export function unpackModel(data:Uint8Array,pack:PedestrianPack,decoder:typeof MeshoptDecoder) {
  const out=new Uint8Array(pack.bytes)
  let start=0,dest=0
  for(const [codec,size,n,stride] of pack.sections) {
    const block=data.subarray(start,start+n)
    const target=out.subarray(dest,dest+size)
    if(block.length!==n||target.length!==size)throw Error('Truncated model')
    if(codec==='vertices'){
      decoder.decodeVertexBuffer(target,size/stride,stride,block)
    }else if(codec==='triangles'){
      // Meshopt can rotate a face. Restore its original first vertex too.
      const faces=size/6,split=n-Math.ceil(faces/4)
      if(!Number.isInteger(faces)||split<1)throw Error('Invalid pedestrian faces')
      decoder.decodeIndexBuffer(target,faces*3,2,block.subarray(0,split))
      const indices=new Uint16Array(out.buffer,dest,faces*3)
      for(let f=0;f<faces;f++){
        const turn=(block[split+(f>>2)]>>((f&3)*2))&3
        if(!turn)continue
        if(turn===3)throw Error('Invalid face rotation')
        const i=f*3,a=indices[i],b=indices[i+1],c=indices[i+2]
        indices[i]=turn===1?b:c
        indices[i+1]=turn===1?c:a
        indices[i+2]=turn===1?a:b
      }
    }else if(codec==='delta16'||codec==='planes16'){
      const words=new Uint16Array(out.buffer,dest,size/2)
      const rows=words.length/stride
      if(size!==n || !Number.isInteger(rows) || stride<1)throw Error('Invalid model planes')
      for(let col=0;col<stride;col++){
        let value=0
        for(let r=0;r<rows;r++){
          const k=col*rows+r
          const bits=block[k]|(block[k+words.length]<<8)
          value=codec==='delta16'?(value+bits)&65535:bits
          words[r*stride+col]=value
        }
      }
    }else if(codec==='raw' && size===n)target.set(block)
    else throw Error('Invalid model section')
    start+=n
    dest+=size
  }
  if(dest!==out.length||start!==data.length)throw Error('Invalid model length')
  return out.buffer
}
