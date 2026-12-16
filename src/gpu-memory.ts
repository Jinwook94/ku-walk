// Account for actual WebGL allocation requests across all render passes. No
// getParameter/readPixels calls in the frame loop. Driver/tile memory, swap
// chains and the browser's other contexts are intentionally outside this sum.
export function storageBytes(format:number,width:number,height:number,levels=1,depth=1,volume=false){
  const block8=format===0x83f0 || format===0x83f1 || format===0x8c4c || format===0x8c4d ||
    format===0x9274 || format===0x9275 || format===0x8d64
  const block16=format===0x83f2 || format===0x83f3 || format===0x8c4e || format===0x8c4f ||
    format===0x9278 || format===0x9279 || format===0x93b0 || format===0x93d0 ||
    format===0x8e8c || format===0x8e8d
  const stride=format===0x8229?1:format===0x822b || format===0x822d || format===0x81a5?2:
    format===0x881a || format===0x8230 || format===0x8cad?8:format===0x8814?16:4
  let bytes=0
  for(let i=0;i<levels;i++){
    bytes+=depth*(block8||block16 ? Math.ceil(width/4)*Math.ceil(height/4)*(block8?8:16) : width*height*stride)
    width=Math.max(1,width>>1)
    height=Math.max(1,height>>1)
    if(volume)depth=Math.max(1,depth>>1)
  }
  return bytes
}

export function gpuMemory(gl:WebGL2RenderingContext){
  type Kind='buffers'|'textures'|'renderbuffers'
  let sizes=new WeakMap<object,number>()
  let elements=new WeakMap<WebGLVertexArrayObject,WebGLBuffer|null>()
  const totals={buffers:0,textures:0,renderbuffers:0}
  const bindings=new Map<number,WebGLBuffer|null>()
  const textures=new Map<number,WebGLTexture|null>()
  let unit=0,peak=0,allocated=0,released=0,resets=0
  let vao:WebGLVertexArrayObject|null=null,rb:WebGLRenderbuffer|null=null
  const total=()=>totals.buffers+totals.textures+totals.renderbuffers
  function assign(kind:Kind,object:object|null|undefined,size:number){
    if(!object || !Number.isSafeInteger(size) || size<0)return
    const old=sizes.get(object)??0
    totals[kind]+=size-old
    allocated+=size
    released+=old
    if(size)sizes.set(object,size)
    else sizes.delete(object)
    peak=Math.max(peak,total())
  }
  // Intercept only this renderer's context. Install once, before creating
  // Three's state cache. Keep native receivers and overloads unchanged.
  const undo:(()=>void)[]=[]
  function observe<K extends keyof WebGL2RenderingContext>(key:K,track:(...args:any[])=>void){
    const method=gl[key]
    if(typeof method!=='function')return
    const wrapped=function(this:WebGL2RenderingContext,...args:unknown[]){
      const result=Reflect.apply(method,this,args)
      track(...args)
      return result
    }
    gl[key]=wrapped as WebGL2RenderingContext[K]
    undo.push(()=>{gl[key]=method})
  }
  function reset(){
    sizes=new WeakMap()
    elements=new WeakMap()
    bindings.clear()
    textures.clear()
    rb=vao=null
    unit=0
    released+=total()
    totals.buffers=totals.textures=totals.renderbuffers=0
    resets++
  }
  try{
    observe('bindVertexArray',obj=>{vao=obj})
    observe('bindBuffer',(target,obj)=>{
      if(vao&&target===gl.ELEMENT_ARRAY_BUFFER)elements.set(vao,obj)
      else bindings.set(target,obj)
    })
    observe('bufferData',(target,data,_,offset=0,length=0)=>{
      const object=vao&&target===gl.ELEMENT_ARRAY_BUFFER?elements.get(vao):bindings.get(target)
      const stride=data?.BYTES_PER_ELEMENT??1
      assign('buffers',object,typeof data==='number'?data:length?length*stride:(data?.byteLength??0)-offset*stride)
    })
    observe('deleteBuffer',obj=>assign('buffers',obj,0))
    observe('activeTexture',slot=>{unit=(slot-gl.TEXTURE0)*65536})
    observe('bindTexture',(target,obj)=>textures.set(target+unit,obj))
    observe('texStorage2D',(target,levels,format,w,h)=>
      assign('textures',textures.get(target+unit),storageBytes(format,w,h,levels,target===gl.TEXTURE_CUBE_MAP?6:1)))
    observe('texStorage3D',(target,levels,format,w,h,d)=>
      assign('textures',textures.get(target+unit),storageBytes(format,w,h,levels,d,target===gl.TEXTURE_3D)))
    observe('texImage2D',(target,level,format,w,h,...args)=>{
      if(level!==0)return
      if(args.length===1){w=args[0]?.width;h=args[0]?.height}
      const cube=target>=gl.TEXTURE_CUBE_MAP_POSITIVE_X && target<=gl.TEXTURE_CUBE_MAP_NEGATIVE_Z
      assign('textures',textures.get((cube?gl.TEXTURE_CUBE_MAP:target)+unit),storageBytes(format,w,h,1,cube?6:1))
    })
    observe('deleteTexture',obj=>assign('textures',obj,0))
    observe('bindRenderbuffer',(_,obj)=>{rb=obj})
    observe('renderbufferStorage',(_,format,w,h)=>assign('renderbuffers',rb,storageBytes(format,w,h)))
    observe('renderbufferStorageMultisample',(_,n,format,w,h)=>assign('renderbuffers',rb,storageBytes(format,w,h)*Math.max(1,n)))
    observe('deleteRenderbuffer',obj=>assign('renderbuffers',obj,0))
  }catch{
    for(const restore of undo.reverse())restore()
    undo.length=0
  }
  gl.canvas.addEventListener('webglcontextlost',reset)
  return {
    total,
    snapshot:()=>({...totals,bytes:total(),peak,allocated,released,resets,enabled:undo.length>0,
      drawingBufferEstimate:gl.drawingBufferWidth*gl.drawingBufferHeight*8}),
  }
}
