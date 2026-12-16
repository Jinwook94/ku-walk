import {
  BufferGeometry, Group, FrontSide, LessEqualDepth, Matrix4, Mesh, MeshBasicMaterial, NormalBlending,
  PlaneGeometry, ShaderMaterial, UniformsLib, UniformsUtils, type Camera, type Scene,
  type Texture, type WebGLRenderer,
} from 'three'
import type {RenderItem} from 'three/src/renderers/webgl/WebGLRenderLists.js'
import {sources} from './ku-shop-sources'
import {tabletView} from './render-capacity'
import {worldDepth} from './world-depth'

// Batch only consecutive quads *after* Three has culled and sorted the scene.
// A glass pane can never move past a person, another pane or a solid. Each
// sampler keeps its original image, mip chain, alpha and anisotropy.
const capacity=8
const order=[0,2,1,2,3,1]
const vertexShader=`
  #include <fog_pars_vertex>
  uniform mat4 transforms[COUNT];
  uniform vec3 corners[COUNT*4];
  uniform vec2 coords[COUNT*4];
  uniform vec4 tints[COUNT];
  varying vec2 panelUV;
  flat out int slot;
  flat out vec4 tint;
  void main(){
    const int indices[6]=int[6](0,2,1,2,3,1);
    int i=gl_VertexID/6;
    int v=i*4+indices[gl_VertexID%6];
    slot=i;
    tint=tints[i];
    panelUV=coords[v];
    vec4 mvPosition=transforms[i]*vec4(corners[v],1.);
    gl_Position=projectionMatrix*mvPosition;
    #include <fog_vertex>
  }
`
// WebGL2 requires literal sampler indices. Get gradients before branching
// so the driver sees valid texture derivatives even on a one-pixel sign.
const samples=Array.from({length:capacity},(_,i)=>
  `case ${i}: pixel=textureGrad(panels[${i}],panelUV,dx,dy); break;`).join('\n')
const fragmentShader=`
  #include <fog_pars_fragment>
  uniform sampler2D panels[COUNT];
  varying vec2 panelUV;
  flat in int slot;
  flat in vec4 tint;
  void main(){
    vec2 dx=dFdx(panelUV),dy=dFdy(panelUV);
    vec4 pixel=vec4(0.);
    switch(slot){${samples}}
    gl_FragColor=tint*pixel;
    #ifdef OPAQUE
      gl_FragColor.a=1.;
    #endif
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    #include <fog_fragment>
  }
`

type Panel=Mesh<PlaneGeometry,MeshBasicMaterial>
function compatible(mesh:Mesh):mesh is Panel {
  const g=mesh.geometry,m=mesh.material
  if(!(m instanceof MeshBasicMaterial) || !(g instanceof PlaneGeometry) || !m.map || !sources.has(m.map))return false
  if(m.side!==FrontSide || !m.depthTest || m.depthFunc!==LessEqualDepth || m.transparent===m.depthWrite ||
      m.blending!==NormalBlending || m.premultipliedAlpha || m.alphaTest || m.alphaMap || m.alphaHash ||
      !m.toneMapped || !m.fog || m.polygonOffset || m.wireframe || m.vertexColors || m.envMap || m.lightMap ||
      m.aoMap || m.specularMap || m.clippingPlanes || m.dithering || !m.colorWrite || m.stencilWrite)return false
  const t=m.map
  return t.matrixAutoUpdate && t.channel===0 && !t.rotation && !t.offset.x && !t.offset.y &&
    t.repeat.x===1 && t.repeat.y===1 && g.attributes.position.count===4 && g.attributes.uv?.count===4 &&
    g.attributes.position.array.length===12 && g.attributes.uv.array.length===8 &&
    g.index?.count===6 && order.every((id,i)=>g.index!.getX(i)===id) && g.drawRange.start===0 &&
    g.drawRange.count>=6 && mesh.matrixWorld.determinantAffine()>0
}

function pipeline(transparent:boolean) {
  const transforms=new Float32Array(16*capacity),corners=new Float32Array(12*capacity)
  const coords=new Float32Array(8*capacity),tints=new Float32Array(4*capacity)
  const panels:Texture[]=[]
  const matrix=new Matrix4()
  const material=new ShaderMaterial({
    transparent,depthWrite:!transparent,fog:true,vertexShader,fragmentShader,
    defines:{COUNT:capacity},
    uniforms:{...UniformsUtils.clone(UniformsLib.fog),panels:{value:panels},transforms:{value:transforms},
      corners:{value:corners},coords:{value:coords},tints:{value:tints}},
  })
  // gl_VertexID supplies all six corners. No per-frame GPU buffer creation.
  const geometry=new BufferGeometry()
  function make(){
    const mesh=new Mesh(geometry,material)
    mesh.name='KU consecutive shop panels'
    const items:Panel[]=[]
    mesh.onBeforeRender=(renderer,scene,camera,_geometry,_material,group)=>{
      const n=items.length
      for(let j=0;j<n;j++){
        const panel=items[j],g=panel.geometry,m=panel.material
        panel.onBeforeRender(renderer,scene,camera,g,m,group)
        panels[j]=m.map!
        matrix.multiplyMatrices(camera.matrixWorldInverse,panel.matrixWorld).toArray(transforms,16*j)
        corners.set(g.attributes.position.array,12*j)
        coords.set(g.attributes.uv.array,8*j)
        m.color.toArray(tints,4*j)
        tints[4*j+3]=m.opacity
      }
      for(let j=n;j<capacity;j++)panels[j]=panels[0]
      geometry.setDrawRange(0,6*n)
      material.uniformsNeedUpdate=true
    }
    return {mesh,items}
  }
  const runs:ReturnType<typeof make>[]=[]
  return {
    program:()=>new Mesh(geometry,material),
    compact(list:RenderItem[],eligible:WeakSet<Panel>){
      let cursor=0,used=0
      const length=list.length
      for(let i=0;i<length;){
        const first=list[i]
        let end=i
        while(end<length && end-i<capacity && eligible.has(list[end].object as Panel) && !list[end].group)end++
        if(end-i<2){list[cursor++]=first;i++;continue}
        const {mesh,items}=runs[used]??=make()
        used++
        items.length=end-i
        for(let j=i;j<end;j++)items[j-i]=list[j].object as Panel
        first.object=mesh
        first.material=material
        first.geometry=geometry
        list[cursor++]=first
        i=end
      }
      list.length=cursor
      return length-cursor
    },
    dispose(){material.dispose();geometry.dispose();runs.length=0},
  }
}

export function createPanelBatches() {
  const eligible=new WeakSet<Panel>()
  const opaque=pipeline(false),transparent=pipeline(true)
  // On tablet GPUs the additional vertex pass can resubmit hundreds of
  // thousands of triangles. Keep the original color pass and its depth test.
  const depth=tabletView()?undefined:worldDepth()
  let saved=0,depthDraws=0
  return {
    // These materials replace sorted quads during render, so an ordinary
    // compile on the street graph never sees them. Warm both alpha modes.
    async compile(renderer:WebGLRenderer,camera:Camera,scene:Scene){
      if(!renderer.sortObjects || renderer.capabilities.maxTextures<2*capacity)return
      const panels=new Group().add(opaque.program(),transparent.program())
      await renderer.compileAsync(panels,camera,scene)
    },
    register(mesh:Mesh){if(compatible(mesh))eligible.add(mesh)},
    render(renderer:WebGLRenderer,scene:Scene,camera:Camera,surface:ShaderMaterial) {
      saved=depthDraws=0
      // Isolate the Three r187 RenderList adapter to the top-level street
      // pass. Other cameras, unsorted scenes and override materials bypass it.
      const list=renderer.renderLists?.get(scene,0)
      if(!list?.sort || !renderer.sortObjects || scene.overrideMaterial || renderer.capabilities.maxTextures<2*capacity){
        renderer.render(scene,camera)
        return
      }
      const sort=list.sort
      try{
        list.sort=function(...args){
          sort.apply(this,args)
          saved=opaque.compact(this.opaque,eligible)+transparent.compact(this.transparent,eligible)
          depthDraws=depth?.prepend(this.opaque,surface,camera.position)??0
        }
        renderer.render(scene,camera)
      }finally{list.sort=sort}
    },
    saved:()=>saved,depthDraws:()=>depthDraws,
    dispose(){opaque.dispose();transparent.dispose();depth?.dispose()},
  }
}
