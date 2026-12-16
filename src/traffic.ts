import type {TrafficLevel as Level} from './traffic-geometry'
import type {primeTraffic} from './traffic-preload'
import {
  Color, DataTexture, DynamicDrawUsage, Float32BufferAttribute, Frustum, InstancedBufferAttribute, InstancedMesh,
  Matrix4, MeshBasicMaterial, MeshStandardMaterial, Object3D, Sphere, Vector3,
  Group, type BufferGeometry, type Camera, type Material, type Scene, type WebGLRenderer,
} from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import type { Geography } from './geo'
import type { TrafficSound } from './ride-audio'
import { cityFleetEntry, vehicleSpecs, wheelPositions, type VehicleModel } from './vehicle-catalog'
import { createTrafficFlow } from './traffic-flow'
import type { VehicleFootprint } from './traffic-rules'
import { buildWheel, vehicleDecals } from './vehicle-details'
import type { VehicleSurface } from './vehicle-geometry'
import { buildVehicle, createVehicleMaterials, createVehicleShadow } from './vehicle-model'

type BatchSurface=VehicleSurface|'equipment'|'lamps'
type Instance = {surface:BatchSurface;mesh:InstancedMesh;lamps?:InstancedBufferAttribute}
type Batch = {parts:Instance[];wheels:InstancedMesh[];count:number}
type Style = {
  spec:typeof vehicleSpecs[VehicleModel]
  axles:ReturnType<typeof wheelPositions>
  batch:(level:Level)=>Batch
  levels:Partial<Record<Level,Batch>>
}

const capacity=114
const lampSurfaces=new Set<BatchSurface>(['rear','stop','indicator'])

const instanceRanges=new WeakMap<InstancedBufferAttribute,{start:number;count:number}>()

function updateInstances(attribute:InstancedBufferAttribute,count:number) {
  let range=instanceRanges.get(attribute)
  if (!range) {
    range={start:0,count:0}
    instanceRanges.set(attribute,range)
  }
  // Only the densely written prefix is used at the current instance count.
  range.count=count*attribute.itemSize
  attribute.updateRanges[0]=range
  attribute.updateRanges.length=1
  attribute.needsUpdate=true
}

function configureTrafficLamp(material:MeshStandardMaterial,surface:'rear'|'stop'|'indicator') {
  material.onBeforeCompile=shader=>{
    shader.vertexShader='attribute vec2 trafficLamp; varying vec2 lampState; varying float lampSide;\n'+shader.vertexShader
      .replace('#include <begin_vertex>','#include <begin_vertex>\n lampState=trafficLamp; lampSide=position.x;')
    const intensity=surface==='rear' ? '1.0+2.6*lampState.x' : surface==='stop' ?
      '0.018+2.4*lampState.x' : 'abs(lampState.y) > .5 && lampState.y*lampSide < -.05 ? 2.9 : .05'
    shader.fragmentShader='varying vec2 lampState; varying float lampSide;\n'+shader.fragmentShader
      .replace('#include <emissivemap_fragment>',
        '#include <emissivemap_fragment>\n totalEmissiveRadiance *= ('+intensity+');')
  }
  material.customProgramCacheKey=()=>surface
}

function compactSurfaces(parts:Map<VehicleSurface,BufferGeometry>,materials:Record<VehicleSurface,MeshStandardMaterial>) {
  const combined=new Map<BatchSurface,BufferGeometry>()
  const equipment:BufferGeometry[]=[],lamps:BufferGeometry[]=[]
  for (const [surface,geometry] of parts) {
    if (surface==='paint') {
      combined.set(surface,geometry)
      continue
    }
    if (surface==='decals') {
      geometry.dispose()
      continue
    }
    const illuminated=surface==='front'||surface==='rear'
    const color=illuminated ? materials[surface].emissive.clone().lerp(materials[surface].color,.3) : materials[surface].color
    const positions=geometry.getAttribute('position').count
    const colors=new Float32Array(positions*3)
    for (let i=0;i<positions;i++) color.toArray(colors,i*3)
    geometry.setAttribute('color',new Float32BufferAttribute(colors,3))
    ;(illuminated ? lamps : equipment).push(geometry)
  }
  for (const [surface,list] of [['equipment',equipment],['lamps',lamps]] as const) {
    if (list.length) {
      combined.set(surface,mergeGeometries(list)!)
      for (const geometry of list) geometry.dispose()
    }
  }
  return combined
}

export function createTraffic(geo: Geography, scene: Group, fleet?:ReturnType<typeof primeTraffic>) {
  const atlas=vehicleDecals()
  const materials=createVehicleMaterials(atlas)
  for (const surface of ['rear','stop','indicator'] as const) configureTrafficLamp(materials[surface],surface)
  const compactMaterial=new MeshStandardMaterial({vertexColors:true,roughness:.48,metalness:.21})
  const compactLight=new MeshBasicMaterial({vertexColors:true})
  const compactPaint=new MeshStandardMaterial({color:0xffffff,roughness:.39,metalness:.45})
  const contact=createVehicleShadow()
  const shadows=new InstancedMesh(contact.geometry,contact.material,80)
  shadows.name='Traffic contact shadows'
  shadows.frustumCulled=false
  shadows.count=0
  shadows.instanceMatrix.setUsage(DynamicDrawUsage)
  scene.add(shadows)
  contact.geometry.addEventListener('dispose',()=>{
    fleet?.dispose()
    atlas.dispose()
    for (const material of Object.values(materials)) material.dispose()
    compactMaterial.dispose()
    compactLight.dispose()
    compactPaint.dispose()
  })

  const styles=new Map<string,Style>()
  const batches:Batch[]=[]
  function createStyle(model:VehicleModel,taxi:boolean) {
    const key=taxi ? model+' taxi' : model
    const existing=styles.get(key)
    if (existing) return existing
    // The simulation spawns every style, including cars outside the view.
    // Construct each render batch only on the first *visible* use of that LOD.
    const levels:Style['levels']={}
    const style:Style={spec:vehicleSpecs[model],axles:wheelPositions(model),levels,
      batch:level=>levels[level]??=build(level)}
    styles.set(key,style)
    return style

    function build(level:Level):Batch {
      const detailed=level==='near',compact=level==='far'
      function instance(geometry:BufferGeometry,material:Material,max:number,label:string) {
        const mesh=new InstancedMesh(geometry,material,max)
        mesh.name=key+' '+level+' '+label
        mesh.frustumCulled=false
        mesh.count=0
        mesh.instanceMatrix.setUsage(DynamicDrawUsage)
        scene.add(mesh)
        return mesh
      }
      const cached=fleet?.take(model,taxi,level)
      const body=cached?.body??buildVehicle(model,detailed,taxi,!detailed,compact)
      const geometries=compact ? compactSurfaces(body,materials) : body
      const parts=[...geometries].map(([surface,geometry]):Instance=>{
        const material=surface==='equipment' ? compactMaterial : surface==='lamps' ? compactLight :
          compact&&surface==='paint' ? compactPaint : materials[surface]
        const mesh=instance(geometry,material,capacity,surface)
        if (surface==='paint') {
          mesh.setColorAt(0,new Color())
          mesh.instanceColor!.setUsage(DynamicDrawUsage)
        }
        const lamps=lampSurfaces.has(surface) ? new InstancedBufferAttribute(new Float32Array(capacity*2),2)
          .setUsage(DynamicDrawUsage) : undefined
        if (lamps) geometry.setAttribute('trafficLamp',lamps)
        return {surface,mesh,lamps}
      })
      const wheels=detailed ? [...(cached?.wheels??buildWheel(model,true).take())].map(([surface,geometry])=>
        instance(geometry,materials[surface],capacity*4,surface+' wheels')) : []
      const batch={parts,wheels,count:0}
      batches.push(batch)
      return batch
    }
  }

  const flow=createTrafficFlow(geo,index=>{
    const {model,paint,taxi}=cityFleetEntry(index)
    const style=createStyle(model,taxi)
    return {style:{style,paint:new Color(paint)},size:style.spec}
  })
  const signalBytes=new Uint8Array(flow.signalPlan.lampRows*4)
  const signalTexture=new DataTexture(signalBytes,flow.signalPlan.lampRows,1)
  contact.geometry.addEventListener('dispose',()=>signalTexture.dispose())
  let signalFrame=-1
  function updateSignalTexture() {
    const frame=Math.floor(flow.time*2+1e-7)
    if(frame===signalFrame) return
    signalFrame=frame
    flow.signalPlan.writeLamps(frame*.5,signalBytes)
    signalTexture.needsUpdate=true
  }
  updateSignalTexture()

  const dummy=new Object3D(),wheel=new Object3D(),wheelMatrix=new Matrix4()
  const frustum=new Frustum(), view=new Matrix4(),bounds=new Sphere(new Vector3(),3.5)
  function advance(dt:number,camera:Camera,eyeX:number,eyeZ:number,detailRange:number,night:boolean,
    contactShadows:boolean,audible?:TrafficSound,busFootprints?:readonly VehicleFootprint[]) {
    camera.updateMatrixWorld()
    view.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse)
    frustum.setFromProjectionMatrix(view)
    function visible(x:number,z:number,y=geo.meshHeight(x,z)) {
      bounds.center.set(x,y+.7,z)
      return frustum.intersectsSphere(bounds)
    }
    flow.advance(dt,eyeX,eyeZ,visible,busFootprints)
    updateSignalTexture()
    if (audible) audible.distance=Infinity
    for (const batch of batches) batch.count=0
    let shadowCount=0,nearestCount=0
    materials.front.emissiveIntensity=night ? 1.88 : .48
    materials.rear.emissiveIntensity=night ? 1.02 : .58
    materials.stop.emissiveIntensity=1
    materials.indicator.emissiveIntensity=1
    compactLight.color.setScalar(night ? 1 : .66)
    const blink=Math.floor(flow.time*3.3)%2===0
    for (const car of flow.cars) {
      const {style,paint}=car.style
      const {x,z,y,heading,pitch}=car.pose
      const radius=Math.hypot(x-eyeX,z-eyeZ)
      if (audible && radius>2.6 && radius<63 && radius<audible.distance && car.speed>1.2) {
        audible.x=x
        audible.z=z
        audible.distance=radius
        audible.speed=car.speed
        audible.heading=heading
      }
      if (radius>650||!visible(x,z,y)) continue
      const close=radius<detailRange && nearestCount<16
      const batch=style.batch(close ? 'near' : radius<(detailRange ? 87 : 39) ? 'medium' : 'far')
      if (batch.count>=capacity) continue
      if (close) nearestCount++
      const index=batch.count++
      const onDeck=Boolean(car.route[0].edge.segment.road[3])
      const span=style.spec.wheelbase
      const dx=Math.sin(heading)*span*.5,dz=Math.cos(heading)*span*.5
      const front=onDeck ? y : geo.meshHeight(x+dx,z+dz),rear=onDeck ? y : geo.meshHeight(x-dx,z-dz)
      dummy.position.set(x,(front+rear)*.5+(onDeck ? .084 : .181),z)
      dummy.rotation.set(onDeck ? pitch : Math.atan2(rear-front,span),heading,0,'YXZ')
      dummy.scale.set(1,1,1)
      dummy.updateMatrix()
      const indicator=blink && car.turning ? car.turning==='right' ? 1 : -1 : 0
      for (const part of batch.parts) {
        part.mesh.setMatrixAt(index,dummy.matrix)
        if (part.surface==='paint') part.mesh.setColorAt(index,paint)
        part.lamps?.setXY(index,Number(car.braking),indicator)
      }
      if (batch.wheels.length) for (const [i,{side,x,y,z,front}] of style.axles.entries()) {
        const leg=car.route[0]
        const steering=front && leg.curve && leg.entry+car.distance>=leg.end && car.turning ?
          (car.turning==='right' ? -.22 : .24) : 0
        wheel.position.set(x,y,z)
        wheel.rotation.set(side*(car.travelled/style.spec.tireRadius)%(2*Math.PI),(side<0 ? Math.PI : 0)+steering,0,'YXZ')
        wheel.updateMatrix()
        wheelMatrix.multiplyMatrices(dummy.matrix,wheel.matrix)
        for (const part of batch.wheels) part.setMatrixAt(index*4+i,wheelMatrix)
      }
      if (contactShadows && radius<94 && shadowCount<shadows.instanceMatrix.count) {
        dummy.scale.set(style.spec.width*1.55,1,style.spec.length*1.18)
        dummy.updateMatrix()
        shadows.setMatrixAt(shadowCount++,dummy.matrix)
      }
    }
    shadows.visible=shadowCount>0
    shadows.count=shadowCount
    if (shadowCount) updateInstances(shadows.instanceMatrix,shadowCount)
    for (const batch of batches) {
      for (const {mesh,lamps} of batch.parts) {
        // A zero count alone still queues material setup, shader compilation
        // and attribute uploads in WebGLRenderer.
        mesh.visible=batch.count>0
        mesh.count=batch.count
        if (!batch.count) continue
        updateInstances(mesh.instanceMatrix,batch.count)
        if (mesh.instanceColor) updateInstances(mesh.instanceColor,batch.count)
        if (lamps) updateInstances(lamps,batch.count)
      }
      for (const part of batch.wheels) {
        part.visible=batch.count>0
        part.count=batch.count*4
        if (part.count) updateInstances(part.instanceMatrix,part.count)
      }
    }
  }

  return {
    advance,
    // Traffic batches are created lazily. Link their instanced variants
    // without building vehicle geometry or advancing the simulation.
    compile(renderer:WebGLRenderer,camera:Camera,target:Scene){
      const group=new Group()
      for(const material of [...Object.values(materials),compactMaterial,compactLight,compactPaint]){
        // Position and normal attributes participate in the shader key.
        const mesh=new InstancedMesh(contact.geometry,material,1)
        if(material===materials.paint || material===compactPaint)mesh.setColorAt(0,new Color())
        group.add(mesh)
      }
      return renderer.compileAsync(group,camera,target)
    },
    constraints:flow.constraints,
    signalTexture,
    signalPlan:flow.signalPlan,
    signalTime:()=>flow.time,
    snapshot:()=>Object.fromEntries([...styles].map(([name,{levels:{near,medium,far}}])=>
      [name,{near:near?.count??0,far:(medium?.count??0)+(far?.count??0)}])),
    state:flow.snapshot,
    prepared:()=>fleet?.snapshot(),
  }
}
