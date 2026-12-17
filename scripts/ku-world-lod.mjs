import {MeshoptSimplifier} from 'meshoptimizer/simplifier'

// Only simplify disconnected decorative surfaces. Ground, collision proxies,
// window cutouts, lettering, water and the opaque occlusion quads are exact.
// Never interpolate a different shader kind into a retained triangle.
const detailKinds=new Set([6,20,21,29,81])
export const lodReady=MeshoptSimplifier.ready
export function packetSize(packet){
  const blocks=packet.attributes.map(a=>a.block)
  if(packet.index)blocks.push(packet.index)
  return blocks.reduce((s,b)=>s+b.length*(b.type.endsWith('16')?2:4),0)
}

export function parentMesh(mesh){
  const {attributes,index}=mesh
  const data=Object.fromEntries(attributes.map(a=>[a.name,a.array]))
  const {position:p,detail,pigment}=data
  const count=index?.length??p.length/3
  if(!detail || !pigment || count<3000)return
  const batches=new Map(),exact=[]
  const at=i=>index?index[i]:i
  // Keep the original large faces used to build the occlusion grid. A
  // simplification of another component must not move their vertices.
  function structural(i,j,k){
    const x=p[j]-p[i],y=p[j+1]-p[i+1],z=p[j+2]-p[i+2]
    const a=p[k]-p[i],b=p[k+1]-p[i+1],c=p[k+2]-p[i+2]
    return (y*c-z*b)**2+(z*a-x*c)**2+(x*b-y*a)**2>=16*16
  }
  for(let n=0;n<count;n+=3){
    const a=at(n),b=at(n+1),c=at(n+2),kind=detail[2*a],style=detail[2*a+1]
    if(!detailKinds.has(kind)||detail[2*b]!==kind||detail[2*c]!==kind||
       detail[2*b+1]!==style||detail[2*c+1]!==style||structural(3*a,3*b,3*c)){
      exact.push(a,b,c)
      continue
    }
    const key=kind+'/'+style
    let bucket=batches.get(key)
    if(!bucket)batches.set(key,bucket=[])
    bucket.push(a,b,c)
  }
  if(count-exact.length<count*.24)return
  const tint=Float32Array.from(pigment,n=>n/(pigment instanceof Uint16Array?65535:1))
  // A more accurate parent for dense facades avoids loading several
  // multi-megabyte detail packets at once across the plaza.
  const tolerance=mesh.name.includes('@dense/') ? .17 : count>=150000 && mesh.name.startsWith('Road tile ') ? .25 : .38
  let error=0
  for(const indices of batches.values()){
    let reduced=indices
    if(indices.length>=96){
      const [result,delta]=MeshoptSimplifier.simplifyWithAttributes(
        Uint32Array.from(indices),p,3,tint,3,[.25,.3,.2],null,
        Math.floor(indices.length*.035/3)*3,tolerance,['Sparse','ErrorAbsolute','Permissive','Prune'])
      // A tiny isolated component may be pruned, but do not discard an
      // entire material group or a complete tile.
      if(result.length && result.length<indices.length && Number.isFinite(delta)){
        reduced=result
        error=Math.max(delta,error)
      }
    }
    for(const id of reduced)exact.push(id)
  }
  if(exact.length>count*.78 || !exact.length)return
  const ids=new Uint32Array(exact)
  const [remap,n]=MeshoptSimplifier.compactMesh(ids)
  const packed=attributes.map(({array,size,...other})=>{
    const result=new array.constructor(n*size)
    for(let v=0;v<remap.length;v++){
      const to=remap[v]
      if(to===0xffffffff)continue
      for(let k=0;k<size;k++)result[to*size+k]=array[v*size+k]
    }
    return {...other,size,array:result}
  })
  return {mesh:{...mesh,attributes:packed,index:n<65536?Uint16Array.from(ids):ids},error:Math.max(.08,error)}
}
