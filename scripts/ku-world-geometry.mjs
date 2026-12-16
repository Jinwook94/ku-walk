// Partition by triangle, never by cutting/remeshing a surface. A few long
// spans must not inflate the bounding box of an entire block of nearby detail.
import {Sphere,Box3,Vector3} from 'three'
export function partition(mesh) {
  const positions=mesh.attributes.find(a=>a.name==='position').array
  const n=mesh.index?.length??positions.length/3
  const vertex=i=>mesh.index?mesh.index[i]:i
  const groups=new Map()
  const split=n>24000 && /^(Building tile |Road tile |Street fixtures|Elevation tile |Land tile |Korea University surveyed signal)/.test(mesh.name)
  if(split) {
    for(let i=0;i<n;i+=3){
      const a=vertex(i)*3,b=vertex(i+1)*3,c=vertex(i+2)*3
      const x=(positions[a]+positions[b]+positions[c])/3,z=(positions[a+2]+positions[b+2]+positions[c+2])/3
      const span=Math.max(Math.abs(x-positions[a]),Math.abs(x-positions[b]),Math.abs(x-positions[c]),
        Math.abs(z-positions[a+2]),Math.abs(z-positions[b+2]),Math.abs(z-positions[c+2]))
      const key=span>24?'wide/'+Math.floor(x/192)+'/'+Math.floor(z/192):Math.floor(x/48)+'/'+Math.floor(z/48)
      let rows=groups.get(key)
      if(!rows)groups.set(key,rows=[])
      rows.push(i)
    }
    // A dense facade can otherwise promote an entire block at the distance
    // of its closest cornice. Keep exact triangles and give each 16 m cell
    // its own bounds, error and refinement packet. Leave wide spans alone.
    for(const [key,rows] of [...groups]){
      if(rows.length<=120000 || key.startsWith('wide/'))continue
      groups.delete(key)
      for(const i of rows){
        const a=vertex(i)*3,b=vertex(i+1)*3,c=vertex(i+2)*3
        const x=(positions[a]+positions[b]+positions[c])/3
        const z=(positions[a+2]+positions[b+2]+positions[c+2])/3
        const cell='dense/'+Math.floor(x/16)+'/'+Math.floor(z/16)
        let part=groups.get(cell)
        if(!part)groups.set(cell,part=[])
        part.push(i)
      }
    }
    // Amortize draw overhead for sparse scenery.
    const small=new Map()
    for(const [key,rows] of groups)if(rows.length<900){
      const v=vertex(rows[0])*3
      const area=Math.floor(positions[v]/192)+'/'+Math.floor(positions[v+2]/192)
      let block=small.get(area)
      if(!block)small.set(area,block=[])
      for(const row of rows)block.push(row)
      groups.delete(key)
    }
    for(const [area,rows] of small)groups.set('sparse/'+area,rows.sort((a,b)=>a-b))
  }
  if(groups.size<2)return [bounds(mesh)]
  const remap=new Int32Array(positions.length/3).fill(-1)
  return Array.from(groups,([key,rows])=>{
    const vertices=[],indices=new Uint32Array(rows.length*3)
    let cursor=0
    for(const row of rows)for(let i=row;i<row+3;i++) {
      const v=vertex(i)
      if(remap[v]<0){remap[v]=vertices.length;vertices.push(v)}
      indices[cursor++]=remap[v]
    }
    const attributes=mesh.attributes.map(({array,size,...rest})=>{
      const out=new array.constructor(vertices.length*size)
      let j=0
      for(const v of vertices)for(let i=0;i<size;i++)out[j++]=array[v*size+i]
      return {...rest,size,array:out}
    })
    for(const v of vertices)remap[v]=-1
    return bounds({...mesh,name:mesh.name+' @'+key,attributes,index:vertices.length<65535?new Uint16Array(indices):indices})
  })
}
function bounds(mesh) {
  const p=mesh.attributes.find(a=>a.name==='position').array
  const box=new Box3().setFromArray(p)
  const center=box.getCenter(new Vector3()),point=new Vector3()
  let radius=0
  for(let i=0;i<p.length;i+=3)radius=Math.max(radius,center.distanceToSquared(point.fromArray(p,i)))
  const sphere=new Sphere(center,Math.sqrt(radius))
  mesh.bounds=[...sphere.center.toArray(),sphere.radius]
  mesh.box=[...box.min.toArray(),...box.max.toArray()]
  return mesh
}

// GeometryBatch chooses a format for a whole block. After partitioning,
// a single out-of-range normal or fractional style need not force all
// neighbouring cells to store floats. Apply the same SNORM16 convention as
// packedVector, without clamping outliers or changing positions and seams.
export function packCellAttributes(mesh) {
  const attributes=mesh.attributes.map(attr=>{
    const {name,array,normalized}=attr
    if(!(array instanceof Float32Array)||normalized)return attr
    if(name==='normal' && array.every(v=>v>=-1 && v<=1))
      return {...attr,normalized:true,array:Int16Array.from(array,v=>Math.round(v*32767))}
    if((name==='detail'||name==='textureMeters') &&
      array.every(v=>Number.isInteger(v) && v>=-32768 && v<=32767 && !Object.is(v,-0)))
      return {...attr,array:Int16Array.from(array)}
    return attr
  })
  return {...mesh,attributes}
}

// One aligned buffer per pack. The browser creates typed views in place.
export function encode(items) {
  const buffers=[]
  let offset=0
  const json=Buffer.from(JSON.stringify(items,(_,value)=>{
    if(!ArrayBuffer.isView(value))return value
    const descriptor={arrayType:value.constructor.name,offset,length:value.length}
    const block=Buffer.from(value.buffer,value.byteOffset,value.byteLength)
    const padding=(4-block.length%4)%4
    buffers.push(block,Buffer.alloc(padding))
    offset+=block.length+padding
    return descriptor
  }))
  const header=Buffer.alloc(4+Math.ceil(json.length/4)*4,32)
  header.writeUInt32LE(header.length)
  json.copy(header,4)
  return Buffer.concat([header,...buffers])
}

// Reuse only complete pairs of opaque triangles. Testing a hull around a
// building would also close the windows, doors and open floors inside it.
export function opaqueFaces(mesh) {
  const indices=mesh.index
  if(!indices || !/^(Building|Road) tile /.test(mesh.name))return
  const p=mesh.attributes.find(a=>a.name==='position').array
  const kind=mesh.attributes.find(a=>a.name==='detail')?.array
  if(!kind)return
  const result=[]
  const excluded=new Set([3,13,15,22,37,38,40,75,81])
  const u=new Vector3(),v=new Vector3(),w=new Vector3()
  for(let i=0;i+5<indices.length;i+=3){
    const a=indices[i],b=indices[i+1],c=indices[i+2],d=indices[i+5]
    if(a!==indices[i+3]||c!==indices[i+4])continue
    i+=3
    const k=kind[2*a]
    if(!Number.isInteger(k)||k<0||k>84||excluded.has(k)||kind[2*b]!==k||kind[2*c]!==k||kind[2*d]!==k)continue
    u.fromArray(p,3*a)
    v.fromArray(p,3*c).sub(u)
    if(w.fromArray(p,3*b).sub(u).cross(v).lengthSq()<16*16||
       w.fromArray(p,3*d).sub(u).cross(v).lengthSq()<16*16)continue
    for(const n of [a,b,c,d])result.push(p[3*n],p[3*n+1],p[3*n+2])
  }
  if(result.length)return new Float32Array(result)
}

// Index whole vertex records inside one draw. Binary keys distinguish seams,
// signed zero, normals, pigment and material data even at identical positions.
// Visit the original index sequence in order, including degenerate triangles.
export function compactVertices(mesh) {
  const {attributes,index}=mesh
  const columns=attributes.map(({array,size})=>({
    data:new Uint8Array(array.buffer,array.byteOffset,array.byteLength),
    stride:size*array.BYTES_PER_ELEMENT,
  }))
  const stride=columns.reduce((n,c)=>n+c.stride,0)
  const count=columns[0].data.length/columns[0].stride
  const key=Buffer.alloc(stride),ids=new Map()
  const remap=new Uint32Array(count)
  const vertices=[]
  for(let i=0;i<count;i++){
    let offset=0
    for(const {data,stride} of columns){
      for(let j=0;j<stride;j++)key[offset++]=data[i*stride+j]
    }
    const record=key.toString('latin1')
    let id=ids.get(record)
    if(id===undefined){
      id=vertices.length
      vertices.push(i)
      ids.set(record,id)
    }
    remap[i]=id
  }
  const Index=vertices.length<65535?Uint16Array:Uint32Array
  const corners=index?.length??count
  if(vertices.length*stride+corners*Index.BYTES_PER_ELEMENT>=count*stride+(index?.byteLength??0))return mesh
  const indices=new Index(corners)
  for(let i=0;i<corners;i++)indices[i]=remap[index?index[i]:i]
  const compact=attributes.map(({array,size,...meta})=>{
    const values=new array.constructor(vertices.length*size)
    let cursor=0
    for(const vertex of vertices)for(let j=0;j<size;j++)values[cursor++]=array[vertex*size+j]
    return {...meta,size,array:values}
  })
  return {...mesh,attributes:compact,index:indices}
}
