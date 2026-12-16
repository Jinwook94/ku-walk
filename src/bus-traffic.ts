import {
  CanvasTexture, Color, DynamicDrawUsage, InstancedBufferAttribute, InstancedMesh,
  Object3D, PlaneGeometry, ShaderMaterial, SRGBColorSpace, type Group,
} from 'three'
import type { Geography } from './geo'
import type { TrafficSound } from './ride-audio'
import type { Maneuver, VehicleFootprint } from './traffic-rules'
import { buildBus, busDimensions, busMaterial } from './bus-model'
import { services, TransitPath, type BusPose, type BusRoute, type BusType } from './transit-routes'

function routeSigns(routes: BusRoute[]) {
  const board = document.createElement('canvas')
  const width = 256
  board.width = width * routes.length
  board.height = 48
  const pen = board.getContext('2d')!
  pen.textBaseline = 'middle'
  for (const [i,route] of routes.entries()) {
    pen.save()
    pen.translate(i*width,0)
    pen.fillStyle = '#111411'
    pen.fillRect(0,0,width,board.height)
    pen.fillStyle = '#ffac42'
    if (route.type === 'village') {
      pen.font = '700 32px system-ui,sans-serif'
      pen.fillText(route.number.slice(0,2),17,25)
      pen.font = '800 43px system-ui,sans-serif'
      pen.fillStyle = '#ffdba1'
      pen.fillText(route.number.slice(2),87,25,width-105)
    } else {
      pen.font = '700 31px system-ui,sans-serif'
      pen.fillText(route.number,9,26)
      const inset = 16+pen.measureText(route.number).width
      pen.font = '700 23px system-ui,sans-serif'
      pen.fillText(route.destination,inset,26,width-inset-8)
    }
    pen.restore()
  }
  const texture = new CanvasTexture(board)
  texture.colorSpace = SRGBColorSpace
  return texture
}

interface Bus {
  path: TransitPath
  sign: number
  clock:number
  pace:number
  committed?:number
  rightStop?:{id:number;seconds:number}
  waiting:boolean
  probe:BusPose
  color: Color
  pose: BusPose
  visible: boolean
}
type BusControl = (vehicle:VehicleFootprint,speed:number,maneuver:Maneuver,committed?:number,stoppedAt?:number)=>{
  gap:number;limit:number;crossing?:{id:number;distance:number;allowed:boolean}
}
const sightRadiusSquared = 520**2
const emptyPose=():BusPose=>({phase:'layover',x:0,z:0,heading:0,speed:0,brake:0,door:0,stopId:'',active:false})

export function createBusTraffic(geo: Geography, world: Group) {
  const routes = services[geo.data.id]
  const atlas = routeSigns(routes)
  const material = busMaterial(atlas,routes.length)
  const buses = routes.flatMap((route,sign) => {
    const path = new TransitPath(route), color = new Color(route.color)
    return route.initialStops.map<Bus>((stop) => ({
      path,sign,color,clock:path.initialPhase(stop),visible:false,pace:1,waiting:false,probe:emptyPose(),pose:emptyPose(),
    }))
  })
  const groups = (['city','coach','village'] as const).flatMap(type => {
    const list = buses.filter(bus=>bus.path.route.type === type)
    if (!list.length) return []
    const geometry = buildBus(type)
    const state = new InstancedBufferAttribute(new Float32Array(list.length*4),4).setUsage(DynamicDrawUsage)
    geometry.setAttribute('serviceState',state)
    const shell = new InstancedMesh(geometry,material,list.length)
    shell.instanceMatrix.setUsage(DynamicDrawUsage)
    for (const [i,bus] of list.entries()) shell.setColorAt(i,bus.color)
    shell.instanceColor!.setUsage(DynamicDrawUsage)
    shell.name = 'Scheduled buses · '+type
    shell.frustumCulled = false
    shell.count = 0
    world.add(shell)
    return [{type,list,state,shell}]
  })
  const shadowGeometry = new PlaneGeometry(1,1)
  shadowGeometry.rotateX(-Math.PI/2)
  const shadowMaterial = new ShaderMaterial({
    transparent:true,depthWrite:false,
    vertexShader:`
      varying vec2 stamp;
      void main() {
        stamp = 2.0*uv-1.0;
        gl_Position = projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1);
      }
    `,
    fragmentShader:`
      varying vec2 stamp;
      void main() {
        vec2 span = max(abs(stamp)-vec2(0.44,0.68),vec2(0));
        float falloff = 1.0-smoothstep(0.0,0.31,length(span));
        gl_FragColor = vec4(0.05,0.052,0.044,0.42*falloff);
      }
    `,
  })
  const shadow = new InstancedMesh(shadowGeometry,shadowMaterial,buses.length)
  shadow.instanceMatrix.setUsage(DynamicDrawUsage)
  shadow.name = 'Scheduled buses · tire contact'
  shadow.frustumCulled = false
  shadow.count = 0
  world.add(shadow)
  shadowGeometry.addEventListener('dispose',() => {
    atlas.dispose()
    material.dispose()
    shadowMaterial.dispose()
  })
  const dummy = new Object3D()
  let footprints:VehicleFootprint[]=[]
  function updateBus(bus:Bus,dt:number,control?:BusControl) {
    const {pose,probe,path}=bus
    path.sample(bus.clock,pose)
    bus.waiting=false
    let target=1,maxAdvance=dt
    let authorizedCrossing:{id:number;remaining:number}|undefined
    if (control && pose.active && pose.phase!=='at-stop') {
      path.sample(bus.clock+1.85,probe)
      const turn=Math.sin(probe.heading-pose.heading)
      const maneuver=turn<-.35 ? 'right' : turn>.35 ? 'left' : 'straight'
      const size=busDimensions[path.route.type]
      const {gap,limit,crossing}=control({...size,x:pose.x,z:pose.z,y:geo.meshHeight(pose.x,pose.z),heading:pose.heading},
        pose.speed*bus.pace,maneuver,bus.committed,bus.rightStop&&bus.rightStop.seconds>=.8 ? bus.rightStop.id : undefined)
      target=Math.min(1,limit/Math.max(.8,pose.speed))
      maxAdvance=Math.min(maxAdvance,gap/Math.max(.8,pose.speed))
      bus.waiting=Boolean(crossing&&!crossing.allowed&&gap<1.6&&target<.4)
      if (crossing?.allowed) authorizedCrossing={id:crossing.id,remaining:crossing.distance-size.length*.5}
      if (crossing?.id!==bus.committed) bus.committed=undefined
      if (crossing?.id!==bus.rightStop?.id || maneuver!=='right') bus.rightStop=undefined
      if (maneuver==='right' && crossing && !crossing.allowed && gap<1.1 && pose.speed*bus.pace<.13) {
        bus.rightStop??={id:crossing.id,seconds:0}
        bus.rightStop.seconds+=dt
      }
    }
    if (target<bus.pace) bus.pace=Math.max(target,bus.pace-dt*.65)
    else bus.pace=Math.min(target,bus.pace+dt*.59)
    if (pose.phase==='at-stop' || !pose.active) bus.pace=1
    const advance=Math.min(maxAdvance,dt*bus.pace)
    if (authorizedCrossing && advance*pose.speed>=authorizedCrossing.remaining) bus.committed=authorizedCrossing.id
    bus.clock+=advance
    path.sample(bus.clock,pose)
    if (advance<dt*.96) {
      pose.speed*=advance/dt
      pose.brake=Math.max(pose.brake,Math.min(1,(1-advance/dt)*2))
    }
  }

  function renderBus(type: BusType, pose: BusPose, shell: InstancedMesh, slot: number, groundShadows: boolean) {
    const {x,z,heading} = pose
    const dx = Math.sin(heading)*2.5, dz = Math.cos(heading)*2.5
    const front = geo.meshHeight(x+dx,z+dz)
    const back = geo.meshHeight(x-dx,z-dz)
    const pitch = Math.atan2(back-front,5)
    const y = (front+back)*.5+.162
    dummy.position.set(x,y,z)
    dummy.rotation.set(pitch,heading,0,'YXZ')
    dummy.scale.set(1,1,1)
    dummy.updateMatrix()
    shell.setMatrixAt(slot,dummy.matrix)
    if (groundShadows) {
      const {length,width} = busDimensions[type]
      dummy.position.y += .062
      dummy.scale.set(width+1.17,1,length+.89)
      dummy.updateMatrix()
      shadow.setMatrixAt(shadow.count++,dummy.matrix)
    }
  }

  return {
    advance(dt: number, eyeX: number, eyeZ: number, night: boolean, groundShadows: boolean, audible?: TrafficSound,control?:BusControl) {
      footprints=[]
      shadow.count = 0
      if (audible) {
        audible.distance = Infinity
        audible.boarding = undefined
      }
      for (const {type,list,state,shell} of groups) {
        let visible = 0
        for (const bus of list) {
          const {pose} = bus
          updateBus(bus,dt,control)
          if (pose.active) footprints.push({...busDimensions[type],x:pose.x,z:pose.z,heading:pose.heading,y:geo.meshHeight(pose.x,pose.z)})
          const dx = pose.x-eyeX, dz = pose.z-eyeZ
          const distanceSquared = dx*dx+dz*dz
          bus.visible = pose.active && distanceSquared < sightRadiusSquared
          if (!bus.visible) continue
          if (audible && distanceSquared < Math.min(74,audible.distance)**2) {
            audible.x = pose.x
            audible.z = pose.z
            audible.distance = Math.max(1,Math.sqrt(distanceSquared))
            audible.speed = pose.speed
            audible.heading = pose.heading
            audible.boarding = pose.door > .06 ? bus.path.route.number+'/'+pose.stopId : undefined
          }
          renderBus(type,pose,shell,visible,groundShadows)
          shell.setColorAt(visible,bus.color)
          state.setXYZW(visible,pose.door,pose.brake,bus.sign,Number(night))
          visible++
        }
        shell.visible = visible > 0
        shell.count = visible
        if (!visible) continue
        shell.instanceMatrix.needsUpdate = true
        shell.instanceColor!.needsUpdate = true
        state.needsUpdate = true
      }
      shadow.visible = shadow.count > 0
      if (shadow.count) shadow.instanceMatrix.needsUpdate = true
    },
    footprints:()=>footprints,
    snapshot() {
      return buses.map(bus=>({
        route:bus.path.route.number,x:bus.pose.x,z:bus.pose.z,heading:bus.pose.heading,
        phase:bus.pose.phase,speed:bus.pose.speed,door:bus.pose.door,stopId:bus.pose.stopId,visible:bus.visible,waiting:bus.waiting,
      }))
    },
  }
}
