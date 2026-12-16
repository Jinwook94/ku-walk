import type {SceneWork} from './scene-work'
import type {preloadPlan} from './render-capacity'
import {loadWalkCache} from './ku-walk-cache'
import type {CampusWalks} from './ku-walk-worker'
import { createBasketball } from './ku-basketball'
import { createJayuStudents } from './ku-jayu-students'
import { createGlasses } from './ku-student-glasses'
import { groundRig } from './ku-student-ground'
import { createStudentFlow,pathDistance,studentRoster,walkerOffset } from './ku-student-flow'
import { measureStride,strideFrame,footfallIndex } from './ku-student-stride'
import { soleTracks,StudentShadow } from './ku-student-shadow'
import { studentModels,assignStudents,studentProportions,curbPose,studentGaze,eyelidClosure,studentClearance,type StudentOutfit,type StudentTraits,type GlassesStyle } from './ku-students'
import {
  CircleGeometry, DoubleSide, DynamicDrawUsage, InstancedBufferAttribute, InstancedMesh, MeshBasicMaterial, Object3D, Vector3,
  Frustum,Matrix4,Sphere,Quaternion,type Camera,Group,type Texture,
} from 'three'
import type { Geography } from './geo'
import { createWalkLoops,onMainRoad,type WalkLoop } from './pedestrian-paths'
import { boneMatrices,castBatches,otherStudentProgram,loadPedestrianModel,loadPedestrianModels,type PedestrianAsset,type AtlasLoader,type PedestrianLighting } from './pedestrian-models'
import { pedestrianTrip } from './traffic-rules'
import type { SignalPlan } from './traffic-signals'

export interface PasserStep { x:number; z:number; strength:number }
const stepLength = .69
const capacity = 40
const random=(seed:number)=>{const x=Math.sin(seed*14.921+5.9)*48315.13287;return x-Math.floor(x)}

interface Walker {
  model:number
  offset:number
  height:number
  side:number
  interval:number
  x:number
  y:number
  z:number
  angle:number
  frame:number
  outfit?:StudentOutfit
  traits?:StudentTraits
  bodyDepth?:number
  shoulderWidth?:number
  blinkSeed?:number
  bend?:number
  look?:number
  restFrame?:number
  shadowOnly?:boolean
  glasses?:GlassesStyle
  gradeX?:number
  gradeZ?:number
  slotDistance:number
}

function walkers(loop:WalkLoop,seed:number,kinds:number):Walker[] {
  // Opposite streams have equal mean speed. Small speed cycles avoid lockstep without overtaking.
  const opposite=Math.ceil(loop.people/2)
  return Array.from({length:loop.people},(_,i)=>{
    const turn = i>=opposite && opposite%kinds===0 ? 1 : 0
    const id=seed*131+i*11+2
    return {
      model:(i+seed+turn)%kinds,
      offset:walkerOffset(loop,seed,i),
      height:.95+random(id+2)*.11, side:random(id+3)>.5?1:-1,
      interval:Math.round(((i+.17)*loop.length/loop.people)/stepLength),
      x:0,y:0,z:0,angle:0,frame:0,slotDistance:Infinity,
    }
  })
}

async function prepareWalks(geo:Geography,file?:string,entry?:Entry){
  const ready=await entry?.walks
  entry?.signal.throwIfAborted()
  if(ready)return ready
  const cached=ready!==null && file && await loadWalkCache(file)
  return {loops:cached||await createWalkLoops(geo),zones:undefined}
}

interface Entry {
  work:SceneWork
  plan:ReturnType<typeof preloadPlan>
  mapReady:Promise<void>
  walks?:Promise<CampusWalks|null|undefined>
  start:readonly number[]
  signal:AbortSignal
  warm:(group:Group,shadow?:StudentShadow)=>void
}

export async function createPedestrians(geo: Geography,world: Group,lighting: PedestrianLighting,
                                        signals:SignalPlan,signalTime:()=>number,
                                        warmTextures?:(textures:Texture[])=>Promise<void>,walkCache?:string,compressed?:AtlasLoader,
                                        entry?:Entry) {
  const campus=geo.data.id==='korea-university'
  const staged=campus?entry:undefined
  const full=staged?undefined:loadPedestrianModels(campus?'students':'walkers',compressed)
  const [{loops,zones},loaded]=await Promise.all([prepareWalks(geo,campus?walkCache:undefined,staged),full])
  staged?.signal.throwIfAborted()
  const count=loaded?.length??studentModels.length
  const assets:PedestrianAsset[]=[]
  const feet=campus ? new Array<Float32Array[]>(count) : undefined
  const rigs=campus ? new Array<ReturnType<typeof groundRig>>(count) : undefined
  const strides=campus ? new Array<ReturnType<typeof measureStride>>(count) : undefined
  const posed:PedestrianAsset[]=[]
  const batches=new Array<ReturnType<typeof castBatches>>(count)
  // Compute the same complete roster before choosing download order.
  // A late outfit must never renumber people, change their routes or reset time.
  const paths=loops.map((loop,i)=>({loop,walkers:walkers(loop,i,count)}))
  const flow=campus ? createStudentFlow(paths,zones) : undefined
  const crosswalks=signals.crossings.flatMap(crossing=>{
    const half=crossing.length*.5+.55
    const heading=Math.atan2(crossing.fx,crossing.fz)
    const people:number[]=[-1,1].filter(side=>geo.walkable(crossing.x+side*half*crossing.fx,crossing.z+side*half*crossing.fz))
    if(people.length<2) return []
    const crossingWalkers=people.map((side,i):Walker=>({
      model:(crossing.row+i*3)%batches.length,offset:.6+i*1.6,height:.98+i*.05,side,
      interval:0,x:0,y:0,z:0,angle:0,frame:0,slotDistance:Infinity,
    }))
    return [{crossing,half,heading,walkers:crossingWalkers}]
  })
  const roster=campus ? studentRoster(paths).concat(crosswalks.flatMap(p=>p.walkers)) : undefined
  const students=roster && assignStudents(roster)
  roster?.forEach((person,i)=>{
    // Normalize the generated body sizes before varying individual stature.
    const {height,width,depth}=studentProportions(person.model,random(i+1905),random(i+283))
    person.blinkSeed=random(i+331)
    person.bodyDepth=depth
    person.shoulderWidth=width
    person.height=height
  })
  const glasses=campus ? createGlasses(world,capacity) : undefined
  const studentShadow=campus ? new StudentShadow([],capacity) : undefined
  let terrace:ReturnType<typeof createJayuStudents>|undefined
  let basketball:ReturnType<typeof createBasketball>|undefined
  const contactMaterial=new MeshBasicMaterial({color:'#362a22',transparent:true,depthWrite:false,side:DoubleSide,opacity:.28})
  contactMaterial.onBeforeCompile=shader=>{
    shader.vertexShader='attribute float contactStrength; varying float vStrength; varying vec2 vContact;\n'+shader.vertexShader.replace('#include <begin_vertex>',
      '#include <begin_vertex>\nvContact=uv*2.0-1.0; vStrength=contactStrength;')
    shader.fragmentShader='varying float vStrength; varying vec2 vContact;\n'+shader.fragmentShader.replace('#include <alphatest_fragment>',
      '#include <alphatest_fragment>\ndiffuseColor.a*=vStrength*pow(1.0-smoothstep(.13,1.0,length(vContact)),1.6);')
  }
  const contacts=campus ? capacity*4 : capacity
  const contact=new InstancedMesh(new CircleGeometry(1,14).rotateX(-Math.PI/2),contactMaterial,contacts)
  const strength=new InstancedBufferAttribute(new Float32Array(contacts).fill(1),1).setUsage(DynamicDrawUsage)
  contact.geometry.setAttribute('contactStrength',strength)
  contact.instanceMatrix.setUsage(DynamicDrawUsage)
  contact.name='Pedestrians · contact shadows'
  contact.count=0
  contact.frustumCulled=false
  world.add(contact)
  const transform=new Object3D(),direction=new Vector3()
  const up=new Vector3(0,1,0),normal=new Vector3(),tilt=new Quaternion()
  const visible:Walker[]=[]
  const frustum=new Frustum(),projection=new Matrix4(),personBounds=new Sphere(new Vector3(),1.7)
  let clock=0,near=0,far=0,crossingPeople=0,waitingPeople=0

  let alternate:ReturnType<typeof otherStudentProgram>|undefined
  let disposed=false,installed=0,failures=0,complete=false
  const cancelled=()=>disposed || staged?.signal.aborted
  const build=(task:()=>void)=>staged?.work.schedule('people',()=>{
    if(!cancelled())task()
  },staged.signal)
  function install(i:number,asset:PedestrianAsset){
    assets[i]=asset
    if(feet && rigs && strides){
      const values=boneMatrices(asset)
      const tracks=feet[i]=soleTracks(asset,values)
      rigs[i]=groundRig(asset,tracks,capacity,values)
      strides[i]=measureStride(tracks,asset.frames)
    }
    for(const person of roster??[])if(person.model===i)person.height/=asset.height
    const model=posed[i]={...asset,animation:rigs?.[i]?.animation??asset.animation}
    const batch=batches[i]=castBatches(model,capacity,lighting)
    studentShadow?.install(i,model)
    for(const entry of batch.meshes){
      entry.mesh.instanceMatrix.setUsage(DynamicDrawUsage)
      entry.poses.setUsage(DynamicDrawUsage)
      entry.traits?.setUsage(DynamicDrawUsage)
      entry.outfit?.setUsage(DynamicDrawUsage)
      world.add(entry.mesh)
    }
    if(staged && installed===0){
      alternate=otherStudentProgram(model,lighting,batch.meshes[0].mesh.geometry)
      world.add(alternate.mesh)
    }
    installed++
  }

  function dispose(){
    if(disposed)return
    disposed=true
    alternate?.dispose()
    terrace?.dispose()
    basketball?.dispose()
    studentShadow?.dispose()
    glasses?.dispose()
    rigs?.forEach(rig=>rig?.animation.dispose())
    for(const batch of batches)batch?.dispose()
    contact.removeFromParent()
    contact.geometry.dispose()
    contact.dispose()
    contactMaterial.dispose()
  }

  async function extras(){
    if(!strides || installed!==count || cancelled())return
    const seat=()=>{terrace=createJayuStudents(geo,world,assets,lighting)}
    const play=()=>{basketball=createBasketball(geo,world,assets,lighting,strides)}
    if(staged){
      await build(seat)
      if(!cancelled())await build(play)
    }else{seat();play()}
  }

  try{
    if(staged){
      const {start:[x,z],warm}=staged
      const distance=studentModels.map(()=>Infinity)
      // Include people behind the camera as well as the forward view.
      for(const {loop,walkers} of paths)for(const person of walkers){
        const i=4*(Math.floor(person.offset/loop.spacing)%(loop.frames.length/4))
        distance[person.model]=Math.min(distance[person.model],Math.hypot(loop.frames[i]-x,loop.frames[i+2]-z))
      }
      for(const {crossing,half,walkers} of crosswalks)for(const person of walkers){
        const d=Math.hypot(crossing.x-x,crossing.z-z)-half
        distance[person.model]=Math.min(distance[person.model],d)
      }
      const order=studentModels.map((_,i)=>i).sort((a,b)=>distance[a]-distance[b])
      // Release the remaining downloads as soon as the initial map is
      // available. Shader preparation and the overlay need no network slot.
      const {plan,mapReady}=staged
      let started=0
      let tail=Promise.resolve()
      let announce!:()=>void
      const first=new Promise<void>(resolve=>{announce=resolve})
      async function load(){
        while(order.length && !cancelled()){
          if(started-failures>=plan.people)await mapReady
          if(cancelled() || !order.length)return
          started++
          const i=order.shift()!
          try{
            const asset=await loadPedestrianModel(studentModels[i],compressed)
            const job=tail.then(async()=>{
              if(cancelled())return
              await warmTextures?.([asset.atlas])
              if(cancelled())return
              await build(()=>{
                install(i,asset)
                try{warm(world,studentShadow)}
                catch(error){console.warn('Student shader warmup unavailable',error)}
                announce()
              })
            })
            tail=job.catch(()=>{})
            await job
          }catch(error){
            failures++
            if(!cancelled())console.warn('Student model unavailable',studentModels[i],error)
          }
        }
      }
      const done=Promise.all(Array.from({length:plan.lanes},load)).then(extras).catch(error=>{
        if(!cancelled())console.warn('Student activities unavailable',error)
      }).finally(()=>{complete=true})
      await Promise.race([first,done])
      staged.signal.throwIfAborted()
      if(!installed)throw Error('No student models available')
    }else if(loaded){
      await warmTextures?.(loaded.map(asset=>asset.atlas))
      loaded.forEach((asset,i)=>install(i,asset))
      await extras()
      complete=true
    }
  }catch(error){dispose();throw error}

  function attachCounts() {
    for(const batch of batches)if(batch)for(const {mesh,poses,outfit,traits} of batch.meshes) {
      mesh.visible=mesh.count>0
      if(!mesh.count)continue
      mesh.instanceMatrix.clearUpdateRanges()
      mesh.instanceMatrix.addUpdateRange(0,mesh.count*16)
      mesh.instanceMatrix.needsUpdate=true
      poses.clearUpdateRanges()
      poses.addUpdateRange(0,mesh.count*poses.itemSize)
      poses.needsUpdate=true
      if(outfit)outfit.needsUpdate=true
      if(traits)traits.needsUpdate=true
    }
    contact.visible=contact.count>0
    if(contact.count)contact.instanceMatrix.needsUpdate=strength.needsUpdate=true
  }

  return {
    studentShadow,
    advance(dt:number,camera:Camera,x:number,z:number,airborne:boolean,compact:boolean,hear:boolean):PasserStep|undefined {
      clock+=dt
      terrace?.advance(clock,x,z)
      basketball?.advance(dt,clock,x,z)
      studentShadow?.reset()
      glasses?.reset()
      rigs?.forEach(rig=>rig?.reset())
      near=far=contact.count=crossingPeople=waitingPeople=0
      for(const batch of batches)if(batch)for(const {mesh} of batch.meshes) mesh.count=0
      flow?.update(clock,dt)
      if(airborne){attachCounts();return undefined}
      const cx=camera.position.x,cz=camera.position.z
      const reach=compact?54:110
      const close=compact?11:23
      camera.getWorldDirection(direction)
      frustum.setFromProjectionMatrix(projection.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse))
      visible.length=0
      let footstep: PasserStep|undefined
      let loudest=0
      for (const {loop,walkers:list} of paths) {
        if(Math.hypot(loop.centerX-cx,loop.centerZ-cz)>reach+loop.radius)continue
        const data=loop.frames,numFrames=data.length/4
        for (const person of list) {
          if(!batches[person.model])continue
          const motion=flow?.state(person)
          const travelled=motion?.distance??pathDistance(clock,person.offset)
          const frame=travelled%loop.length/loop.spacing
          const index=Math.floor(frame)
          const a=index*4,b=(index+1)%numFrames*4,t=frame-index
          const heading=data[b+3]-data[a+3]
          const yaw=data[a+3]+Math.atan2(Math.sin(heading),Math.cos(heading))*t
          let sx=data[a]+(data[b]-data[a])*t,sy=data[a+1]+(data[b+1]-data[a+1])*t,sz=data[a+2]+(data[b+2]-data[a+2])*t
          // Reject distant walkers before sampling the terrain twice. The
          // full lateral allowance covers a walker crossing into view.
          if(compact && (sx-cx)**2+(sz-cz)**2>(reach+Math.abs(motion?.side??0))**2)continue
          if(motion?.side){
            const ground=geo.meshHeight(sx,sz)
            sx+=Math.cos(yaw)*motion.side
            sz-=Math.sin(yaw)*motion.side
            sy+=geo.meshHeight(sx,sz)-ground
          }
          const dx=sx-cx,dz=sz-cz,square=dx*dx+dz*dz
          const fromPlayer=Math.hypot(sx-x,sz-z)
          const stride=strides?.[person.model]
          const frames=batches[person.model].frames
          const pose=stride
            ? strideFrame(stride,travelled/(stride.length*person.height*person.bodyDepth!))
            : travelled*frames/(2*stepLength*person.height)
          person.frame=pose%frames
          const foot=stride ? footfallIndex(stride,pose) : Math.floor(travelled/stepLength)
          if(hear && foot===person.interval+1 && fromPlayer>1.35 && fromPlayer<9.5) {
            const strength=(1-fromPlayer/9.5)**1.3
            if(strength>loudest) {
              loudest=strength
              footstep={x:sx,z:sz,strength}
            }
          }
          person.interval=foot
          if(square<.49 || square>reach*reach)continue
          person.shadowOnly=square>12 && dx*direction.x+dz*direction.z<.23*Math.sqrt(square)
          if(person.shadowOnly && (compact || !campus || square>8*8))continue
          let px=sx,pz=sz
          if(fromPlayer<2.2){
            const side=Math.cos(yaw)*(sx-x)-Math.sin(yaw)*(sz-z)
            const gap=(1-fromPlayer/2.2)*.55*(Math.abs(side)>.04?Math.sign(side):person.side)
            const tx=sx+Math.cos(yaw)*gap,tz=sz-Math.sin(yaw)*gap
            if((!campus || studentClearance(tx,tz)) && geo.walkable(tx,tz) && !onMainRoad(geo,tx,tz)){px=tx;pz=tz}
          }
          person.x=px
          person.y=sy
          person.z=pz
          person.angle=yaw+(motion?.steer??0)
          person.look=motion?.look
          if(campus){
            const next=data[(index+3)%numFrames*4+3]
            const change=data[(index+4)%numFrames*4+3]-next
            const ahead=next+Math.atan2(Math.sin(change),Math.cos(change))*t-yaw
            person.bend=Math.atan2(Math.sin(ahead),Math.cos(ahead))
            person.gradeX=person.gradeZ=0
            if(square<24*24){
              // Sample the crossfall at the actual, possibly sidestepped,
              // position. Along the route retain raised walks and treads.
              const c=Math.cos(yaw),s=Math.sin(yaw)
              const lateral=(geo.meshHeight(px+c*.25,pz-s*.25)-geo.meshHeight(px-c*.25,pz+s*.25))*2
              const prior=(index+numFrames-1)%numFrames*4,next2=(index+2)%numFrames*4
              const grade=((data[b+1]-data[prior+1])*(1-t)+(data[next2+1]-data[a+1])*t)/(2*loop.spacing)
              const fade=Math.min(1,(24-Math.sqrt(square))*.25)
              person.gradeX=Math.max(-.18,Math.min(.18,lateral))*fade
              person.gradeZ=Math.max(-.23,Math.min(.23,grade))*fade
              person.y+=person.gradeX*((px-sx)*c-(pz-sz)*s)
            }
          }
          person.slotDistance=square
          visible.push(person)
        }
      }
      const trafficTime=signalTime()
      for(const {crossing,half,heading,walkers:list} of crosswalks) {
        if(Math.hypot(crossing.x-cx,crossing.z-cz)>reach+half) continue
        const {fx,fz,axis,junction}=crossing
        for(const person of list) {
          if(!batches[person.model])continue
          const speed=1.36
          const trip=pedestrianTrip(trafficTime,junction.cycle,axis,crossing.length,person.offset,speed,.55)
          const directionSign=trip.reverse ? -person.side : person.side
          const along=(trip.progress*2-1)*half*directionSign
          const side=person.side*Math.min(.59,crossing.halfWidth*.42)
          const sx=crossing.x+along*fx-side*fz,sz=crossing.z+along*fz+side*fx
          if(trip.moving) crossingPeople++
          else waitingPeople++
          const dx=sx-cx,dz=sz-cz,square=dx*dx+dz*dz
          if(square<.49 || square>reach*reach)continue
          person.shadowOnly=square>12 && dx*direction.x+dz*direction.z<.23*Math.sqrt(square)
          if(person.shadowOnly && (compact || !campus || square>8*8))continue
          person.x=sx
          person.y=geo.meshHeight(sx,sz)+.17
          person.z=sz
          const facing=trip.progress>=1 ? -directionSign : directionSign
          person.angle=heading+(facing>0 ? 0 : Math.PI)
          const batch=batches[person.model]
          const stride=strides?.[person.model]
          // Finish on frame zero so the curb idle transition starts in
          // double support, with both shoes in their original locations.
          const cycles=stride
            ? Math.max(1,Math.round(half*2/(stride.length*person.height*person.bodyDepth!)))
            : half*2/(stepLength*person.height)
          const progress=trip.moving ? (trip.progress*cycles)%1 : 0
          person.frame=stride ? strideFrame(stride,progress) : progress*batch.frames
          person.restFrame=undefined
          person.bend=0
          if(batch.attention && !trip.moving){
            const {period,offset,axes}=junction.cycle
            const wait=period-half*2/speed
            const since=trafficTime+offset-axes[axis].walkStart-person.offset-half*2/speed
            const elapsed=((since%period)+period)%period
            const {restFrames,restCycle}=batch.attention
            const pose=curbPose(elapsed,wait,person.blinkSeed!,batch.frames,restFrames,restCycle)
            person.restFrame=pose.frame
            person.bend=person.side*.52*Math.sin(Math.PI*pose.turn)
            // The signal pass flips before the delayed start of the next trip.
            if(trip.progress===1){
              person.angle=heading+(directionSign>0 ? 0 : Math.PI)+person.side*Math.PI*pose.turn
            }
          }
          person.slotDistance=square
          visible.push(person)
        }
      }
      visible.sort((a,b)=>a.slotDistance-b.slotDistance)
      const limit=compact?24:capacity
      const closeLimit=compact?6:14
      for(let i=0;i<visible.length && near+far<limit;i++) {
        const p=visible[i]
        const batch=batches[p.model]
        transform.position.set(p.x,p.y,p.z)
        transform.rotation.set(0,p.angle,0)
        const width=p.height*(p.shoulderWidth??1),depth=p.height*(p.bodyDepth??1)
        transform.scale.set(width,p.height,depth)
        transform.updateMatrix()
        const frame=p.restFrame??p.frame
        const gx=p.gradeX??0,gz=p.gradeZ??0
        const posedFrame=rigs?.[p.model]?.fit(frame,gx*width/p.height,gz*depth/p.height)??frame
        const gaze=campus ? studentGaze(clock,p.blinkSeed!,p.bend??0,p.restFrame!==undefined,p.look) : undefined
        // At sunset a student behind the camera may cast a long shadow into view.
        if(!compact && p.slotDistance<24*24 && p.outfit && gaze){
          studentShadow?.add(p.model,transform.matrix,posedFrame,p.outfit,gaze.head)
        }
        if(p.shadowOnly)continue
        const lod=p.slotDistance<close*close && near<closeLimit ? 0 : 1
        if(lod)far++
        else near++
        // Preserve the same crowd and detail slots, including offscreen sun
        // casters. Only skip submitting bodies entirely outside this view.
        personBounds.center.set(p.x,p.y+.94,p.z)
        if(!frustum.intersectsSphere(personBounds))continue
        const {mesh,poses,outfit,traits}=batch.meshes[lod]
        const slot=mesh.count++
        mesh.setMatrixAt(slot,transform.matrix)
        if(traits && p.traits)traits.setXYZW(slot,...p.traits)
        if(outfit && p.outfit)outfit.setXYZW(slot,...p.outfit)
        poses.setX(slot,campus ? posedFrame : Math.floor(frame))
        if(poses.itemSize>=2)poses.setY(slot,lod ? 0 : eyelidClosure(clock,p.blinkSeed!))
        if(poses.itemSize===4 && gaze){
          poses.setZ(slot,gaze.head)
          poses.setW(slot,lod ? 0 : gaze.eyes)
        }
        if(p.glasses && gaze && p.traits && p.slotDistance<17*17){
          glasses?.add(p.glasses,posed[p.model],transform.matrix,posedFrame,gaze.head,p.traits)
        }
        if(feet && p.slotDistance<22*22){
          const index=Math.floor(frame),a=index*3,b=a+3,t=frame-index
          const c=Math.cos(p.angle),s=Math.sin(p.angle)
          tilt.setFromUnitVectors(up,normal.set(-gx,1,-gz).normalize())
          transform.quaternion.multiply(tilt)
          for(const track of feet[p.model]){
            const lift=Math.max(0,(track[a+1]*(1-t)+track[b+1]*t)*p.height)
            if(lift>.15)continue
            const x=width*(track[a]*(1-t)+track[b]*t),z=depth*(track[a+2]*(1-t)+track[b+2]*t)
            transform.position.set(p.x+c*x+s*z,p.y+.006+gx*x+gz*z,p.z+c*z-s*x)
            transform.scale.set(width*.13+lift*.5,1,depth*.175+lift*.5)
            transform.updateMatrix()
            strength.setX(contact.count,1.63*(1-lift/.15)**2)
            contact.setMatrixAt(contact.count++,transform.matrix)
          }
        }else if(p.slotDistance<45*45){
          strength.setX(contact.count,1)
          transform.position.y+=.008
          transform.scale.set(p.height*.51,1,p.height*.41)
          transform.updateMatrix()
          contact.setMatrixAt(contact.count++,transform.matrix)
        }
      }
      attachCounts()
      return footstep
    },
    snapshot() { return {preload:staged?.plan,students,routes:paths.length,near,far,crossingPeople,waitingPeople,
      models:installed,expected:count,complete,failures,
      people:paths.reduce((total,p)=>total+p.walkers.length,0)} },
    dispose,
  }
}
