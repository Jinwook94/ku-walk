import {createHash} from 'node:crypto'
import {gzipSync} from 'node:zlib'
import {MeshStandardMaterial} from 'three'
import type {Plugin} from 'vite'
import {carveTiger} from '../src/ku-tiger-sculpture'
import {inclineTigerGeometry} from '../src/ku-incline-landmarks'

// Sample the original signed distance fields once. Positions, normals and
// the relief's ambient occlusion are kept as the original Float32 values.
export function campusCarvings():Plugin{
  const material=new MeshStandardMaterial()
  const {tiger,figures}=carveTiger(material)
  const blocks:Buffer[]=[]
  const shapes=[tiger,figures,inclineTigerGeometry(material)].map(geometry=>{
    geometry.computeBoundingSphere()
    const {center,radius}=geometry.boundingSphere!
    const attributes=Object.keys(geometry.attributes)
    for(const name of attributes){
      const {array,itemSize}=geometry.getAttribute(name)
      if(itemSize!==3 || !(array instanceof Float32Array) || geometry.index)throw Error('Unexpected carving attribute '+name)
      blocks.push(Buffer.from(array.buffer,array.byteOffset,array.byteLength))
    }
    return {attributes,length:geometry.getAttribute('position').count*3,center:center.toArray(),radius}
  })
  const source=gzipSync(Buffer.concat(blocks),{level:9})
  const sha=createHash('sha256').update(source).digest('hex')
  return {
    name:'campus-carvings',
    config:()=>({define:{'import.meta.env.KU_CARVINGS':JSON.stringify({shapes,sha})}}),
    buildStart(){this.emitFile({type:'asset',fileName:'assets/'+sha+'.bin',source})},
  }
}
