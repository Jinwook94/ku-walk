import {
  BufferGeometry,CatmullRomCurve3,Color,DataUtils,DoubleSide,DynamicDrawUsage,Float32BufferAttribute,
  InstancedMesh,Matrix4,MeshStandardMaterial,ShaderMaterial,SphereGeometry,TubeGeometry,Vector3,
  type Group,
} from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import type {PedestrianAsset} from './pedestrian-models'
import type {GlassesStyle,StudentTraits} from './ku-students'

// Dimensions in millimetres, relative to the midpoint of the two eye joints.
// Wrap the frame around the temples and tip the lower rims towards the cheeks.
function makeFrames(wire:boolean){
  const parts:BufferGeometry[]=[],vertices:number[]=[],indices:number[]=[]
  const base=wire?'#94816c':'#282327'
  function finish(part:BufferGeometry,color:string){
    const count=part.getAttribute('position').count
    const rgb=new Color(color),values=new Float32Array(count*3)
    for(let i=0;i<count;i++)rgb.toArray(values,i*3)
    part.setAttribute('color',new Float32BufferAttribute(values,3))
    parts.push(part)
  }
  function tube(points:Vector3[],radius:number,segments:number,loop=false){
    finish(new TubeGeometry(new CatmullRomCurve3(points,loop),segments,radius,7,loop),base)
  }
  const point=(x:number,y:number,z:number)=>new Vector3(x,y,z)
  function bead(x:number,y:number,z:number,w:number,h:number,d:number,color=base){
    finish(new SphereGeometry(1,10,6).scale(w,h,d).translate(x,y,z),color)
  }
  const count=48
  for(const side of [-1,1]){
    const rim:Vector3[]=[]
    const center=vertices.length/3
    vertices.push(side*31,-2,30)
    const edge=(v:number)=>Math.sign(v)*Math.abs(v)**(wire?.92:.53)
    for(let i=0;i<count;i++){
      const t=i/count*Math.PI*2
      const x=31+edge(Math.cos(t))*23
      const y=-2+edge(Math.sin(t))*(wire?20.5:17.5)
      const z=27.8+.095*y-.00165*x*x
      rim.push(point(side*x,y,z))
      vertices.push(side*x,y,z)
      indices.push(center,center+i+1,center+(i+1)%count+1)
    }
    tube(rim,wire?.92:2.12,count,true)
    const hinge=wire?6:9
    tube([point(53*side,hinge,24),point(59*side,hinge,22),point(63*side,hinge,18),
      point(69*side,7,-25),point(73*side,8,-63),point(74*side,7,-79)],wire?1:2.1,20)
    tube([point(73*side,8,-63),point(74*side,7,-79),point(74*side,2,-90),
      point(73*side,-12,-104)],wire?1.7:2.2,12)
    bead(60*side,hinge,21,2.2,wire?2.4:3.3,2.1)
    tube([point(9*side,2,27),point(8*side,0,23),point(8*side,-3,20)],1,6)
    bead(8*side,-4,18.5,1.7,3.6,2,wire?'#cfae92':base)
    // A pair of nickel rivets on the front of the acetate hinge.
    if(!wire)for(const offset of [-1,1])bead((57.8+offset)*side,hinge,24.5,.64,.51,.43,'#c1b6a0')
    bead(60*side,hinge+(wire?2.2:3),21,.85,.36,.85,'#b4a789')
  }
  tube([point(-9,4,28),point(-5,7,29),point(0,8,29.5),point(5,7,29),point(9,4,28)],wire?1.1:2.05,16)
  const frame=mergeGeometries(parts)
  const lens=new BufferGeometry()
  lens.setAttribute('position',new Float32BufferAttribute(vertices,3))
  lens.setIndex(indices)
  lens.computeVertexNormals()
  return {frame,lens}
}

function pair(world:Group,capacity:number,wire:boolean){
  const {frame,lens}=makeFrames(wire)
  const rim=new InstancedMesh(frame,new MeshStandardMaterial({
    vertexColors:true,metalness:wire?.52:.05,roughness:wire?.245:.275,
  }),capacity)
  const glass=new InstancedMesh(lens,new ShaderMaterial({
    transparent:true,depthWrite:false,side:DoubleSide,forceSinglePass:true,
    vertexShader:`
      #include <common>
      varying vec3 vReflection;
      varying float vFresnel;
      void main(){
        mat4 transform=modelViewMatrix*instanceMatrix;
        vec4 p=transform*vec4(position,1.);
        vec3 n=normalize(mat3(transform)*normal);
        vec3 eye=normalize(-p.xyz);
        vReflection=inverseTransformDirection(reflect(-eye,n),viewMatrix);
        vFresnel=pow(1.-abs(dot(n,eye)),4.);
        gl_Position=projectionMatrix*p;
      }
    `,
    fragmentShader:`
      varying vec3 vReflection;
      varying float vFresnel;
      void main(){
        float sky=smoothstep(.045,.42,vReflection.y);
        gl_FragColor=vec4(mix(vec3(.026,.038,.045),vec3(.46,.68,.85),sky),
          .05+.105*sky+.22*vFresnel);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `,
  }),capacity)
  const meshes=[rim,glass]
  for(const mesh of meshes){
    mesh.count=0
    mesh.frustumCulled=false
    mesh.instanceMatrix.setUsage(DynamicDrawUsage)
    mesh.name='Students · '+(wire?'wire':'acetate')+(mesh===rim?' rims':' lenses')
    world.add(mesh)
  }
  return meshes
}

// Compose the same head turn, interpolated head skin matrix and instance
// transform used in the body shader. Eye rotation must not move the bridge.
export function createGlasses(world:Group,capacity:number){
  const styles=[pair(world,capacity,true),pair(world,capacity,false)]
  const bone=new Matrix4(),local=new Matrix4(),rotation=new Matrix4()
  return {
    reset(){for(const style of styles)for(const mesh of style){mesh.visible=false;mesh.count=0}},
    add(style:Exclude<GlassesStyle,0>,asset:PedestrianAsset,instance:Matrix4,frame:number,yaw:number,traits:StudentTraits){
      const {head,eye,neck}=asset.attention!
      const {data,width}=asset.animation.image
      if(!data)return
      const start=(Math.floor(frame)*width+(neck+1)*3)*4,t=frame%1
      for(let k=0;k<12;k++){
        const a=DataUtils.fromHalfFloat(data[start+k])
        bone.elements[(k%4)*4+(k>>2)]=t?a+(DataUtils.fromHalfFloat(data[start+width*4+k])-a)*t:a
      }
      const scale=eye[0]/29
      local.makeScale(scale*(1+.036*traits[0]+.023*traits[1]),scale,eye[2]/115)
      local.setPosition(-head[0],eye[1]-head[1],eye[2]-head[2]+.002*traits[1])
      local.premultiply(rotation.makeRotationY(yaw))
      local.elements[12]+=head[0]
      local.elements[13]+=head[1]
      local.elements[14]+=head[2]
      local.premultiply(bone).premultiply(instance)
      for(const mesh of styles[style-1]){
        mesh.visible=true
        mesh.setMatrixAt(mesh.count++,local)
        mesh.instanceMatrix.needsUpdate=true
      }
    },
    dispose(){
      for(const style of styles)for(const mesh of style){
        mesh.removeFromParent()
        mesh.dispose()
        mesh.geometry.dispose()
        mesh.material.dispose()
      }
    },
  }
}
