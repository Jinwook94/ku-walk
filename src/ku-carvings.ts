import {BufferAttribute,BufferGeometry,Sphere,Vector3} from 'three'
import {digest} from './world-archive'

type Shape={attributes:string[],length:number,center:number[],radius:number}
export async function loadCarvings(signal:AbortSignal){
  const pack=import.meta.env.KU_CARVINGS as {shapes:Shape[],sha:string}|undefined
  if(!pack || !globalThis.crypto?.subtle || !globalThis.DecompressionStream)return
  try{
    const response=await fetch(import.meta.env.BASE_URL+'assets/'+pack.sha+'.bin',{signal,priority:'low'})
    if(!response.ok)throw Error('HTTP '+response.status)
    const archive=await response.arrayBuffer()
    if(await digest(archive)!==pack.sha)throw Error('Corrupt campus carvings')
    const stream=new Blob([archive]).stream().pipeThrough(new DecompressionStream('gzip'))
    const floats=new Float32Array(await new Response(stream).arrayBuffer())
    if(floats.length!==pack.shapes.reduce((n,s)=>n+s.length*s.attributes.length,0))throw Error('Invalid carving lengths')
    let offset=0
    const [tiger,figures,stone]=pack.shapes.map(({attributes,length,center,radius})=>{
      const geometry=new BufferGeometry()
      for(const name of attributes){
        geometry.setAttribute(name,new BufferAttribute(floats.subarray(offset,offset+length),3))
        offset+=length
      }
      geometry.boundingSphere=new Sphere(new Vector3().fromArray(center),radius)
      return geometry
    })
    return {tiger,figures,stone}
  }catch(error){
    if(!signal.aborted)console.warn('Rebuilding campus carvings from source',error)
  }
}
