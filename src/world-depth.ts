import {DoubleSide,ShaderMaterial,type Vector3} from 'three'
import type {RenderItem} from 'three/src/renderers/webgl/WebGLRenderLists.js'
import vertexShader from './surface.vert.glsl?raw'

// In dense outdoor views, shade a pixel only after nearer opaque surfaces
// have seeded the depth buffer. The color pass still draws every original
// triangle with the original shader. Exclude all possible cutouts: glass,
// decals, traffic signs, wire mesh and vegetation (see surface.frag.glsl).
// A one-unit offset keeps equal-depth and coplanar color draws eligible.
const fragmentShader=`
  varying vec2 vDetail;
  void main(){
    float k=vDetail.x;
    if ((k>12.45 && k<13.55) || (k>14.45 && k<15.55) ||
        (k>21.45 && k<22.55) || (k>36.45 && k<38.55) ||
        (k>39.45 && k<40.55) || (k>74.45 && k<75.55) ||
        (k>80.45 && k<81.55) || k>84.45) discard;
    gl_FragColor=vec4(0.);
  }
`

export function worldDepth() {
  const depth=new ShaderMaterial({vertexShader,fragmentShader,side:DoubleSide,colorWrite:false,
    polygonOffset:true,polygonOffsetUnits:1})
  const pool:RenderItem[]=[]
  return {
    prepend(list:RenderItem[],surface:ShaderMaterial,eye?:Vector3){
      // With many small props the CPU cost of a second vertex pass outweighs
      // the fragment savings. Use workload, not location or device names.
      // Limit the extra pass to potential foreground blockers. A missed
      // blocker only costs shading work in the unchanged color pass.
      let vertices=0,count=0
      function useful(item:RenderItem){
        if(item.material!==surface||!item.geometry)return false
        const b=item.geometry.boundingBox
        return !eye||!b||b.distanceToPoint(eye)<115
      }
      for(const item of list){
        if(!item.geometry||!useful(item))continue
        vertices+=item.geometry.index?.count??item.geometry.attributes.position.count
        count++
      }
      if(vertices<55000 || (vertices<170000 && list.length>300))return 0
      const length=list.length
      list.length+=count
      list.copyWithin(count,0,length)
      let cursor=0
      for(let i=count;i<list.length;i++){
        const item=list[i]
        if(!item.geometry||!useful(item))continue
        const before=pool[cursor]??={...item,material:depth}
        before.object=item.object
        before.geometry=item.geometry
        before.group=item.group
        list[cursor++]=before
      }
      return count
    },
    dispose(){depth.dispose();pool.length=0},
  }
}
