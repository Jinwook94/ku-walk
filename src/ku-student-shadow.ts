import {
  BufferGeometry, DepthTexture, DoubleSide, DynamicDrawUsage, InstancedBufferAttribute, InstancedMesh,
  Matrix4, NearestFilter, OrthographicCamera, Scene, ShaderMaterial, UnsignedIntType, WebGLRenderTarget,
  type Vector3, type WebGLRenderer,
} from 'three'
import { boneMatrices,boneSampling,type PedestrianAsset } from './pedestrian-models'
import { studentSilhouette } from './ku-student-portrait'
import type { StudentOutfit } from './ku-students'

const size=1024
const radius=17

// Only the animated silhouette is needed here. Use the reduced index buffer
// even for close walkers, sharing their vertex data and motion textures.
function caster(asset:PedestrianAsset,capacity:number){
  const geometry=new BufferGeometry()
  for(const name of ['position','joints','jointWeight','atlasTile']){
    geometry.setAttribute(name,asset.attributes[name])
  }
  geometry.setIndex(asset.far)
  const poses=new InstancedBufferAttribute(new Float32Array(capacity*3),3).setUsage(DynamicDrawUsage)
  geometry.setAttribute('poseFrame',poses)
  const rig=asset.attention!
  const material=new ShaderMaterial({
    side:DoubleSide,colorWrite:false,
    uniforms:{
      castAnimation:{value:asset.animation},
      castLayers:{value:asset.apparel},
      castHead:{value:[...rig.head,rig.neck]},
    },
    vertexShader:`
      uniform highp sampler2D castAnimation;
      uniform int castLayers[32];
      uniform vec4 castHead;
      attribute vec4 joints,jointWeight;
      attribute vec3 poseFrame;
      attribute float atlasTile;
      ${boneSampling}
      ${studentSilhouette}
      void main(){
        if(poseFrame.y<.5 && castLayers[int(atlasTile)]>=4){
          gl_Position=vec4(2.,2.,2.,1.);
          return;
        }
        ivec4 indices=ivec4(joints)*3;
        vec4 weights=jointWeight/max(dot(jointWeight,vec4(1.)),.001);
        vec4 source=vec4(position*2.1,1.);
        vec4 relative=joints-vec4(castHead.w);
        vec4 influence=step(vec4(.5),relative)*(1.-step(vec4(5.5),relative));
        influence+=.32*(1.-step(vec4(.5),abs(relative)));
        float angle=dot(weights,influence)*poseFrame.z;
        if(angle!=0.){
          float c=cos(angle),s=sin(angle);
          source.xz=castHead.xz+mat2(c,-s,s,c)*(source.xz-castHead.xz);
        }
        vec3 animated=vec3(dot(boneRows(0,indices,weights),source),
                           dot(boneRows(1,indices,weights),source),
                           dot(boneRows(2,indices,weights),source));
        gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(fittedStudent(animated,castHead.y),1.);
      }
    `,
    fragmentShader:'void main(){gl_FragColor=vec4(1.);}',
  })
  const mesh=new InstancedMesh(geometry,material,capacity)
  mesh.instanceMatrix.setUsage(DynamicDrawUsage)
  mesh.frustumCulled=false
  mesh.count=0
  return {poses,mesh}
}

// Moving silhouettes need a fresh pass. Keep it separate from the much
// larger static building map, which is cached while the player walks.
export class StudentShadow {
  readonly depth=new DepthTexture(size,size,UnsignedIntType)
  readonly transform=new Matrix4()
  private readonly target=new WebGLRenderTarget(size,size,{depthTexture:this.depth,stencilBuffer:false})
  private readonly scene=new Scene()
  private readonly camera=new OrthographicCamera(-radius,radius,radius,-radius,.1,100)
  private readonly casters=new Map<number,ReturnType<typeof caster>>()

  constructor(assets:PedestrianAsset[],private readonly capacity:number){
    this.depth.minFilter=this.depth.magFilter=NearestFilter
    assets.forEach((asset,i)=>this.install(i,asset))
  }

  install(model:number,asset:PedestrianAsset){
    const entry=caster(asset,this.capacity)
    this.casters.set(model,entry)
    this.scene.add(entry.mesh)
  }

  compile(renderer:WebGLRenderer){
    renderer.compile(this.scene,this.camera)
  }

  reset(){
    for(const {mesh} of this.casters.values())mesh.count=0
  }

  add(model:number,matrix:Matrix4,frame:number,outfit:StudentOutfit,head:number){
    const {mesh,poses}=this.casters.get(model)!
    if(mesh.count===poses.count)return
    const slot=mesh.count++
    mesh.setMatrixAt(slot,matrix)
    poses.setXYZ(slot,frame,outfit[3],head)
  }

  render(renderer:WebGLRenderer,sun:Vector3,x:number,y:number,z:number){
    let count=0
    for(const {mesh,poses} of this.casters.values()){
      mesh.visible=mesh.count>0
      if(!mesh.visible)continue
      mesh.instanceMatrix.needsUpdate=poses.needsUpdate=true
      count+=mesh.count
    }
    if(!count)return false
    const camera=this.camera
    camera.position.set(x,y,z).addScaledVector(sun,50)
    camera.lookAt(x,y,z)
    camera.updateMatrixWorld()
    // Quantize the light-space translation so sub-texel camera motion does
    // not make the outline shimmer on the paving stones.
    const step=2*radius/size
    const view=camera.matrixWorldInverse.elements
    for(const i of [12,13])camera.projectionMatrix.elements[i]=(Math.round(view[i]/step)*step-view[i])/radius
    camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert()
    this.transform.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse)
    const previous=renderer.getRenderTarget()
    try{
      renderer.setRenderTarget(this.target)
      renderer.render(this.scene,camera)
    }finally{
      renderer.setRenderTarget(previous)
    }
    return true
  }

  dispose(){
    for(const {mesh} of this.casters.values()){
      mesh.geometry.dispose()
      mesh.material.dispose()
      mesh.dispose()
    }
    this.target.dispose()
    this.scene.clear()
  }
}

// Precompute the centre of the heel and forefoot from the bottom ring of
// each shoe. Evaluate their actual joint weights once, then interpolate the
// four tracks with the same fractional frame used by the vertex shader.
export function soleTracks(asset:PedestrianAsset,matrices=boneMatrices(asset)){
  const {position,joints,jointWeight}=asset.attributes
  const {width,height}=asset.animation.image
  const soles:number[][]=[[],[]]
  for(let i=0;i<position.count;i++){
    if(position.getY(i)*2.1<.016)soles[Number(position.getX(i)>0)].push(i)
  }
  const tracks:Float32Array[]=[]
  for(const sole of soles){
    const ordered=sole.sort((i,j)=>position.getZ(i)-position.getZ(j))
    for(const fraction of [.22,.76]){
      const center=Math.floor(ordered.length*fraction)
      const vertices=ordered.slice(center-8,center+8)
      const track=new Float32Array(height*3)
      for(const vertex of vertices){
        const x=position.getX(vertex)*2.1,y=position.getY(vertex)*2.1,z=position.getZ(vertex)*2.1
        const total=jointWeight.getX(vertex)+jointWeight.getY(vertex)+jointWeight.getZ(vertex)+jointWeight.getW(vertex)
        for(let k=0;k<4;k++){
          const w=jointWeight.getComponent(vertex,k)/total/vertices.length
          if(!w)continue
          const joint=joints.getComponent(vertex,k)
          for(let f=0;f<height;f++)for(let row=0;row<3;row++){
            const i=(f*width+joint*3+row)*4
            track[f*3+row]+=w*(x*matrices[i]+y*matrices[i+1]+z*matrices[i+2]+matrices[i+3])
          }
        }
      }
      tracks.push(track)
    }
  }
  return tracks
}
