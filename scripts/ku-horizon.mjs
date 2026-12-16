import {MeshoptSimplifier} from 'meshoptimizer/simplifier'
// Merge distant terrain and the architectural silhouette. Keep the original
// triangles and shader inputs, with a range per source tile so the real tile
// can replace it atomically. Never merge glass or moving/instanced objects.
export function horizonBuilder(){
  const spans=[],indices=[],columns=new Map()
  let vertices=0
  function add(mesh,order){
    if(!/^(Building|Elevation|Land|Road) tile /.test(mesh.name))return
    const {attributes}=mesh
    let {index}=mesh
    const p=attributes.find(a=>a.name==='position').array
    if(mesh.name.startsWith('Elevation') && index && index.length>300){
      const [simple]=MeshoptSimplifier.simplify(index,p,3,Math.floor(index.length/30)*3,.35,['LockBorder','Permissive','ErrorAbsolute'])
      if(simple.length)index=simple
    }
    const n=index?.length??p.length/3
    const minimum=mesh.name.startsWith('Building')?3:mesh.name.startsWith('Road')?5:mesh.name.startsWith('Land')?2:0
    const start=indices.length
    const ids=new Int32Array(p.length/3).fill(-1)
    const used=[]
    for(let i=0;i<n;i+=3){
      const a=index?index[i]:i,b=index?index[i+1]:i+1,c=index?index[i+2]:i+2
      if(minimum){
        const x=p[b*3]-p[a*3],y=p[b*3+1]-p[a*3+1],z=p[b*3+2]-p[a*3+2]
        const u=p[c*3]-p[a*3],v=p[c*3+1]-p[a*3+1],w=p[c*3+2]-p[a*3+2]
        if((y*w-z*v)**2+(z*u-x*w)**2+(x*v-y*u)**2<4*minimum**2)continue
      }
      for(const j of [a,b,c]){
        if(ids[j]<0){ids[j]=vertices++;used.push(j)}
        indices.push(ids[j])
      }
    }
    for(const {array,...meta} of attributes){
      const {name,size}=meta
      let dest=columns.get(name)
      if(!dest)columns.set(name,dest={meta,type:name==='normal'?Int16Array:name==='pigment'?Uint16Array:Float32Array,values:[]})
      if(dest.meta.size!==size)
        throw Error('Incompatible horizon attribute '+name)
      const scale=meta.normalized ? (array instanceof Int16Array?32767:65535) : 1
      const units=dest.type===Int16Array?32767:dest.type===Uint16Array?65535:1
      for(const i of used)for(let k=0;k<size;k++){
        const value=array[i*size+k]/scale
        dest.values.push(units===1?value:Math.round(Math.max(units===32767?-1:0,Math.min(1,value))*units))
      }
    }
    spans.push([order,start,indices.length-start,...mesh.box])
  }
  function finish(){
    const attributes=Array.from(columns.values(),({meta,type,values})=>{
      if(values.length!==vertices*meta.size)throw Error('Incomplete horizon attribute '+meta.name)
      return {...meta,normalized:type!==Float32Array,array:new type(values)}
    })
    if(!vertices || !spans.length)throw Error('Missing campus horizon')
    console.log('KU horizon',spans.length,'tiles',vertices,'vertices',indices.length/3,'triangles')
    return {attributes,index:new Uint32Array(indices),spans}
  }
  return {add,finish}
}
