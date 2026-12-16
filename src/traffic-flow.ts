import type { Geography } from './geo'
import {
  connectLanes, edgePose, lanePoint, makeTrafficNetwork, outgoingLane,
  type Gate, type TrafficCurve, type TrafficEdge, type TrafficMove, type TrafficPose,
} from './traffic-network'
import { brakingSpeed, canPassSignal, followingGap, mustStopForRightTurn, pedestrianSignal, signalAspect, vehiclesOverlap,
  type ApproachSignal, type Maneuver, type VehicleFootprint } from './traffic-rules'

type VehicleSize = {length:number;width:number}
type Route = {
  edge:TrafficEdge;lane:number;entry:number;end:number
  move?:TrafficMove;curve?:TrafficCurve;nextLane?:number;nextEntry?:number;lock?:string
}
export type TrafficCar<Style> = {
  id:number; style:Style; size:VehicleSize; route:Route[]; distance:number
  speed:number; pace:number; seed:number; travelled:number
  pose:TrafficPose; turning?:Maneuver; braking:boolean; waiting?:Gate
  passed?:{id:number;at:number}; rightStop?:{id:number;since:number}; terminalSince?:number; blockedSince?:number
}
type Occupant<Style>={car:TrafficCar<Style>;station:number}
const radius=505
const maximumCars=130
const spawnInterval=1.2
const sampleSeconds=.05
const anticipation=62
const laneKey=(edge:TrafficEdge,lane:number)=>edge.id*6+lane
const occupancyKey=(x:number,z:number)=>Math.floor(x/9)+','+Math.floor(z/9)
const speedLimit=[20,14,12,10,7.4]
const spawnSpacing=[100,92,140,200,310]
const clamp=(x:number,lo:number,hi:number)=>Math.max(lo,Math.min(hi,x))
const hash=(n:number)=>((Math.imul(n^n>>>16,0x45d9f3b)>>>0)%8191)/8191

function random(car:{seed:number}) {
  car.seed=(Math.imul(car.seed,1664525)+1013904223)>>>0
  return car.seed/4294967296
}

function chooseMove(edge:TrafficEdge,lane:number,car:{seed:number}) {
  const weighted: {move:TrafficMove;weight:number}[]=[]
  const marked=edge.arrows?.get(lane)
  const available=marked ? edge.moves.filter(move=>marked.has(move.kind)) : edge.moves
  for (const move of available.length ? available : edge.moves) {
    let weight=0
    const sameRoad=move.edge.segment.road===edge.segment.road ||
      move.edge.segment.road[5]!=='' && move.edge.segment.road[5]===edge.segment.road[5]
    if (move.kind==='straight') weight=sameRoad ? 23 : 4
    else if (move.kind==='uturn') weight=lane===0 ? 5.2 : 0
    else if (move.kind==='left') weight=lane===0 ? 3.3 : 0
    else if (lane===edge.lanes.length-1) weight=3.5
    if (weight) weighted.push({move,weight:weight*(move.edge.moves.length ? 1 : .18)})
  }
  if (!weighted.length) return edge.moves.find(move=>move.kind!=='uturn')
  let pick=random(car)*weighted.reduce((sum,option)=>sum+option.weight,0)
  for (const {move,weight} of weighted) {
    pick-=weight
    if (pick<=0) return move
  }
  return weighted.at(-1)?.move
}

function makeLeg(edge:TrafficEdge,lane:number,entry:number,car:{seed:number}):Route {
  const move=chooseMove(edge,lane,car)
  const base={edge,lane,entry,end:edge.length}
  if (!move) return base
  const nextLane=outgoingLane(edge,lane,move)
  const angle=edge.fx*move.edge.fx+edge.fz*move.edge.fz
  const [a,b]=lanePoint(edge,lane,edge.length)
  const [x,z]=lanePoint(move.edge,nextLane,move.exit)
  const gap=Math.hypot(x-a,z-b)
  const merge=move.kind==='straight'&&(gap>1.13||angle<.88||nextLane!==lane)
  const resource=edge.conflict ?? (move.kind==='straight'&&!merge ? undefined :
    'node:'+Math.round(edge.endX/5)+','+Math.round(edge.endZ/5)+','+edge.segment.road[3])
  if (!resource&&move.kind==='straight' && gap<.16 && angle>.997) return {...base,move,nextLane,nextEntry:move.exit}
  const inset=move.kind==='uturn' ? 1.1 : move.kind==='straight' ? merge ? 3.25 : .9 : 4.3
  const end=Math.max(entry,edge.length-Math.min(inset,edge.length*.42))
  const nextEntry=move.exit+Math.min(inset,(move.edge.length-move.exit)*.42)
  const curve=connectLanes({edge,lane,distance:end},{edge:move.edge,lane:nextLane,distance:nextEntry},move.kind)
  return {...base,end,move,nextLane,nextEntry,curve,lock:resource}
}

function extendRoute<Style>(car:TrafficCar<Style>) {
  let distance=-car.distance
  for (const leg of car.route) distance+=leg.end-leg.entry+(leg.curve?.length ?? 0)
  for (let i=0;i<26 && distance<anticipation;i++) {
    const last=car.route.at(-1)!
    if (!last.move) break
    const leg=makeLeg(last.move.edge,last.nextLane!,last.nextEntry!,car)
    car.route.push(leg)
    distance+=leg.end-leg.entry+(leg.curve?.length ?? 0)
  }
}

function length(leg:Route) {
  return leg.end-leg.entry+(leg.curve?.length ?? 0)
}

function poseOn(leg:Route,station:number) {
  const position=leg.entry+station
  if (leg.curve && position>leg.end) return leg.curve.at(position-leg.end)
  return edgePose(leg.edge,leg.lane,position)
}

function nextSignal<Style>(car:TrafficCar<Style>) {
  let past=-car.distance
  for (let i=0;i<car.route.length;i++) {
    const leg=car.route[i]
    for (const gate of leg.edge.gates) {
      const distance=past+gate.distance-leg.entry
      if (distance<0 || gate.distance<leg.entry || gate.distance>leg.end || distance>anticipation ||
          car.passed?.id===gate.id && car.travelled-car.passed.at<52) continue
      let maneuver:Maneuver='straight'
      let beyond=past
      for (let j=i;j<car.route.length && beyond<distance+37;j++) {
        const next=car.route[j]
        if (next.move?.junction===gate.id && next.move.kind!=='straight') {
          maneuver=next.move.kind
          break
        }
        beyond+=length(next)
      }
      return {gate,distance,maneuver}
    }
    past+=length(leg)
  }
}

export function createTrafficFlow<Style>(geo:Geography, select:(index:number)=>{style:Style;size:VehicleSize}) {
  const network=makeTrafficNetwork(geo)
  // Closely spaced signals on Anam-ro need more room for queues to clear.
  const spawnSpacingScale=geo.data.id==='korea-university' ? 1.4 : 1
  const cars:TrafficCar<Style>[]=[]
  const carPositions=new Map<string,TrafficCar<Style>[]>()
  let busFootprints:readonly VehicleFootprint[]=[]
  const lanes=new Map<number,Occupant<Style>[]>()
  const reservations=new Map<string,TrafficCar<Style>[]>()
  const stats={
    passed:0, redStops:0, releases:0, rightOnRed:0, blocked:0,
    turns:{left:0,right:0,uturn:0,straight:0},
  }
  let id=0, accumulator=0, clock=0, spawnClock=spawnInterval, originX=NaN,originZ=NaN,candidateIndex=0
  let candidates:{edge:TrafficEdge;lane:number;station:number;priority:number}[]=[]
  let localCount=0

  function register(car:TrafficCar<Style>,key=occupancyKey(car.pose.x,car.pose.z)) {
    const list=carPositions.get(key)
    if (list) list.push(car)
    else carPositions.set(key,[car])
  }

  function blocked(footprint:VehicleFootprint,except?:TrafficCar<Style>,clearance=.08) {
    for (const vehicle of busFootprints) if (vehiclesOverlap(footprint,vehicle,clearance)) return true
    for (let dx=-1;dx<=1;dx++) for (let dz=-1;dz<=1;dz++) {
      const lane=carPositions.get(occupancyKey(footprint.x+dx*9,footprint.z+dz*9))
      for (const other of lane ?? []) {
        if (other!==except && vehiclesOverlap(footprint,{...other.pose,...other.size},clearance)) return true
      }
    }
    return false
  }

  function futurePose(car:TrafficCar<Style>,travel:number) {
    let remaining=car.distance+travel
    for (const [i,leg] of car.route.entries()) {
      if (remaining<length(leg)-1e-5 || i===car.route.length-1) return poseOn(leg,remaining)
      remaining-=length(leg)
    }
    return car.pose
  }

  function collectCandidates(x:number,z:number) {
    candidates=[]
    candidateIndex=0
    for (const edge of network.nearby(x,z,radius+16)) {
      const kind=edge.segment.road[0]
      if (!edge.moves.length || (!edge.campusAccess && !edge.segment.road[5]) || (edge.x-x)**2+(edge.z-z)**2>radius**2) continue
      const road=edge.segment.road
      const coordinates=road[6]
      if (road[4] && Math.hypot(coordinates[0]-coordinates.at(-2)!,coordinates[1]-coordinates.at(-1)!)<15) continue
      // Seed the inbound campus lane from its entrance. The survey runs
      // backwards from the rotary, which would put both spawns at the bend.
      const inbound=edge.campusAccess==='science' && edge.reverse
      const phaseSeed=Math.round(inbound ? coordinates.at(-2)!*17+coordinates.at(-1)!*11 : coordinates[0]*17+coordinates[1]*11)
      const spacingM=edge.shoppingStreet ? 84 : edge.campusAccess ? 119 : spawnSpacing[kind]*spawnSpacingScale
      for (let lane=0;lane<edge.lanes.length;lane++) {
        const phase=spacingM*hash(phaseSeed+lane*1699+Number(edge.reverse && !inbound)*1333)
        const offset=edge.segment.offset
        for (let step=Math.ceil((offset-phase)/spacingM)*spacingM+phase;step<offset+edge.length;step+=spacingM) {
          const station=clamp(edge.reverse ? edge.length-step+offset : step-offset,.05,edge.length-.05)
          const [cx,cz]=lanePoint(edge,lane,station)
          const distance=Math.hypot(cx-x,cz-z)
          if (distance>radius || distance<9) continue
          const priority=distance*(kind<=1 ? .60 : kind===2 ? .86 : 1.18)+hash(edge.id+lane*901)*35
          candidates.push({edge,lane,station,priority})
        }
      }
    }
    candidates.sort((a,b)=>a.priority-b.priority)
    originX=x
    originZ=z
  }

  function spawn(x:number,z:number,initial:boolean,visible:(x:number,z:number)=>boolean) {
    if (Math.hypot(x-originX,z-originZ)>60 || !Number.isFinite(originX)) collectCandidates(x,z)
    if (!candidates.length) return
    carPositions.clear()
    for (const car of cars) register(car)
    let created=0
    const quota=initial ? maximumCars : 3
    for (let attempt=0;attempt<candidates.length && cars.length<maximumCars && created<quota;attempt++) {
      const slot=candidates[candidateIndex++%candidates.length]
      const {edge,lane,station}=slot
      const pose=edgePose(edge,lane,station)
      const offset=Math.hypot(x-pose.x,z-pose.z)
      if (offset<9 || (!initial && (offset<105 || offset<430&&visible(pose.x,pose.z)))) continue
      // Leave room along narrow streets even when the previous car has
      // already cleared the spawn point. Parallel streets refill independently.
      if ((edge.campusAccess || edge.shoppingStreet) && cars.some(car=>{
        const other=car.route[0].edge
        const sameStreet = edge.campusAccess ? Boolean(other.campusAccess) : other.segment.road === edge.segment.road
        // Avoid queues spilling across successive uphill side streets.
        const separation=edge.shoppingStreet ? 48 : edge.segment.road[5]==='개운사길' ? 95 : 65
        return sameStreet && Math.hypot(car.pose.x-pose.x,car.pose.z-pose.z)<separation
      })) continue
      let occupied=false
      for (let dx=-1;dx<=1&&!occupied;dx++) for (let dz=-1;dz<=1&&!occupied;dz++) {
        occupied=Boolean(carPositions.get(occupancyKey(pose.x+dx*9,pose.z+dz*9))?.some(car=>{
          const range=Math.hypot(car.pose.x-pose.x,car.pose.z-pose.z)
          const side=Math.abs((car.pose.z-pose.z)*edge.fx-(car.pose.x-pose.x)*edge.fz)
          return range<2.65 || range<13 && side<1.48
        }))
      }
      if (occupied) continue
      const carId=id++
      const {size,style}=select(carId)
      if (blocked({...pose,...size},undefined,.32)) continue
      const seed={seed:(carId+17)*4817}
      const leg=makeLeg(edge,lane,0,seed)
      if (station>leg.end) continue
      const speed=edge.campusAccess || edge.shoppingStreet ? 3.5 : (edge.segment.road[0]<=1 ? 7 : 4.5)+2*hash(carId)
      const car:TrafficCar<Style>={id:carId,style,size,route:[leg],distance:station,
        speed,pace:.84+.29*random(seed),seed:seed.seed,travelled:0,pose,braking:false}
      extendRoute(car)
      const nearSignal=nextSignal(car)
      if (nearSignal && nearSignal.distance<10 &&
          !canPassSignal(signalAspect(clock,nearSignal.gate),nearSignal.maneuver,nearSignal.gate)) {
        if (nearSignal.distance<car.size.length*.5+.75) continue
        car.speed=0
      }
      cars.push(car)
      register(car)
      created++
    }
  }

  function indexCars() {
    lanes.clear()
    reservations.clear()
    carPositions.clear()
    const add=(key:number,car:TrafficCar<Style>,station:number)=>{
      const list=lanes.get(key)
      if (list) list.push({car,station})
      else lanes.set(key,[{car,station}])
    }
    for (const car of cars) {
      register(car)
      const leg=car.route[0]
      const station=leg.entry+car.distance
      add(laneKey(leg.edge,leg.lane),car,station)
      if (leg.curve && leg.move && station>=leg.end) {
        add(laneKey(leg.move.edge,leg.nextLane!),car,leg.nextEntry!-(length(leg)-car.distance))
        if (leg.lock) {
          const list=reservations.get(leg.lock)
          if (list) list.push(car)
          else reservations.set(leg.lock,[car])
        }
      }
    }
    for (const lane of lanes.values()) lane.sort((a,b)=>a.station-b.station)
  }

  function frontCar(car:TrafficCar<Style>) {
    let before=-car.distance
    for (const leg of car.route) {
      const front=lanes.get(laneKey(leg.edge,leg.lane))?.find(entry=>
        entry.car!==car && before+entry.station-leg.entry>0)
      if (front) return {car:front.car,gap:before+front.station-leg.entry-(car.size.length+front.car.size.length)*.5}
      before+=length(leg)
      if (before>42) break
    }
  }

  function clearTurningTraffic(gate:ApproachSignal,vehicle:VehicleFootprint,opposingOnly:boolean) {
    const j=network.junctions[gate.id]
    const fx=Math.sin(vehicle.heading),fz=Math.cos(vehicle.heading)
    return !cars.some(other=>{
      const {x,z,heading,y}=other.pose
      const dx=x-j.x,dz=z-j.z,range=Math.hypot(dx,dz)
      if(Math.abs(y-vehicle.y)>1.9 || range>j.width+24 || other.speed<.35 && range>j.width*.8) return false
      const ox=Math.sin(heading),oz=Math.cos(heading),alignment=ox*fx+oz*fz
      if(opposingOnly ? alignment>-.60 : Math.abs(alignment)>.72) return false
      return range<j.width*.8 || -dx*ox-dz*oz>0 && range<j.width+Math.max(7,other.speed*2.8)
    }) && !busFootprints.some(bus=>{
      const heading=Math.sin(bus.heading)*fx+Math.cos(bus.heading)*fz
      return Math.abs(bus.y-vehicle.y)<1.9 && Math.hypot(bus.x-j.x,bus.z-j.z)<j.width+7 &&
        (opposingOnly ? heading<-.60 : Math.abs(heading)<.72)
    })
  }

  function canEnter(gate:ApproachSignal,maneuver:Maneuver,vehicle:VehicleFootprint,stoppedForRight:boolean,near:boolean) {
    const aspect=signalAspect(clock,gate)
    const allowed=canPassSignal(aspect,maneuver,gate)
    if (!near) return allowed
    const junction=network.junctions[gate.id]
    const parallelPedestrian=network.signalPlan.pedestrianAspectAt(junction,gate.axis,clock)!=='red'
    if (maneuver==='right') {
      if(parallelPedestrian) return false
      if(allowed) return true
      const crossingPedestrian=network.signalPlan.pedestrianAspectAt(junction,gate.axis===0 ? 1 : 0,clock)!=='red'
      return !gate.rightArrow && mustStopForRightTurn(aspect) && stoppedForRight && !crossingPedestrian &&
        clearTurningTraffic(gate,vehicle,false)
    }
    if((maneuver==='uturn'||maneuver==='left')&&!gate.protectedTurn) {
      return allowed&&!parallelPedestrian&&clearTurningTraffic(gate,vehicle,true)
    }
    return allowed
  }

  function step(car:TrafficCar<Style>,dt:number) {
    extendRoute(car)
    const leg=car.route[0]
    const actual=leg.entry+car.distance
    const turn=leg.move?.kind
    let limit=(leg.edge.campusAccess || leg.edge.shoppingStreet ? 4 : speedLimit[leg.edge.segment.road[0]])*car.pace
    let room=Infinity
    const turnCap=turn==='uturn' ? 3.2 : turn==='left' ? 5.7 : turn==='right' ? 4.9 : limit
    limit=Math.min(limit,brakingSpeed(leg.end-actual,2.7,turnCap))
    if (!leg.move) {
      const remain=leg.end-actual-.08
      limit=Math.min(limit,brakingSpeed(remain,2.8))
      room=Math.min(room,remain)
      if (remain<.35) car.terminalSince??=clock
    }
    const front=frontCar(car)
    if (front) {
      limit=Math.min(limit,brakingSpeed(front.gap-followingGap(car.speed),2.85,front.car.speed))
      room=Math.min(room,front.gap-1.25)
    }
    const control=nextSignal(car)
    let authorized=false
    const wasWaiting=car.waiting
    car.waiting=undefined
    if (control) {
      const {gate,distance,maneuver}=control
      const buffer=car.size.length*.5+.75
      const stopping=distance-buffer
      const aspect=signalAspect(clock,gate)
      if(maneuver==='right' && mustStopForRightTurn(aspect)) {
        if(car.rightStop?.id!==gate.id) car.rightStop=undefined
        if(stopping<1.15 && car.speed<.13) car.rightStop??={id:gate.id,since:clock}
      } else {
        car.rightStop=undefined
      }
      const stopped=car.rightStop?.id===gate.id&&clock-car.rightStop.since>=.8
      authorized=canEnter(gate,maneuver,{...car.pose,...car.size},stopped,distance<25)
      if (!authorized) {
        limit=Math.min(limit,brakingSpeed(stopping,2.7))
        room=Math.min(room,stopping)
        if (stopping<2.2) car.waiting=gate
      }
      if (car.waiting && (!wasWaiting || wasWaiting.id!==gate.id)) stats.redStops++
      if (wasWaiting && authorized && wasWaiting.id===gate.id) stats.releases++
    }

    const toConnector=leg.end-actual
    if (leg.curve && leg.move && toConnector>=0 && toConnector<14) {
      const front=car.size.length*.5
      const hold=Math.max(0,toConnector-front*.77-.5)
      const departure=lanes.get(laneKey(leg.move.edge,leg.nextLane!))?.find(({station})=>station>=leg.nextEntry!-1.6)
      const occupiedExit=departure && departure.car!==car &&
        departure.station-leg.nextEntry!<(car.size.length+departure.car.size.length)*.5+1.35
      const holders=leg.lock ? reservations.get(leg.lock) ?? [] : []
      const conflict=holders.some(other=>other!==car &&
        (turn!=='straight'||other.route[0].move?.kind!=='straight'||
         Math.abs(leg.edge.fx*other.route[0].edge.fx+leg.edge.fz*other.route[0].edge.fz)<.94))
      let clear=!occupiedExit&&!conflict
      if (clear && leg.lock && toConnector<8) {
        const curve=leg.curve
        for (const measure of [1.6,4.6,7.6]) {
          if (blocked({...curve.at(Math.min(curve.length,measure)),...car.size},car,.18)) {
            clear=false
            break
          }
        }
      }
      if (!clear) room=Math.min(room,hold)
      else if (leg.lock && !car.waiting && toConnector<front+1.2 && room>.02) {
        if (!reservations.has(leg.lock)) reservations.set(leg.lock,holders)
        holders.push(car)
      }
    }

    limit=Math.min(limit,brakingSpeed(room,3.2))
    const oldSpeed=car.speed
    const speed=clamp(limit,oldSpeed-5.5*dt,oldSpeed+2.35*dt)
    let travel=Math.min(Math.max(0,room),Math.max(0,(oldSpeed+speed)*.5*dt))
    if (travel>0 && blocked({...futurePose(car,travel),...car.size},car)) {
      let clear=0,closed=travel
      for (let i=0;i<5;i++) {
        const middle=(clear+closed)*.5
        if (blocked({...futurePose(car,middle),...car.size},car)) closed=middle
        else clear=middle
      }
      travel=clear
      stats.blocked++
    }
    car.speed=travel+.001<speed*dt ? travel/dt : speed
    car.braking=car.speed<oldSpeed-.035||Boolean(car.waiting)||car.speed<.4 && Boolean(front)
    car.travelled+=travel
    if (travel>.025 || car.waiting) car.blockedSince=undefined
    else car.blockedSince??=clock
    if (control && authorized && travel>0 && control.distance<=travel+car.size.length*.5) {
      car.passed={id:control.gate.id,at:car.travelled}
      if(control.maneuver==='right'&&mustStopForRightTurn(signalAspect(clock,control.gate))) stats.rightOnRed++
      car.rightStop=undefined
      stats.passed++
    }
    car.distance+=travel
    let remaining=car.route[0]
    for (let i=0;i<16 && car.route.length>1 && car.distance>=length(remaining)-1e-5;i++) {
      car.distance=Math.max(0,car.distance-length(remaining))
      if (remaining.move && (remaining.move.kind!=='straight' || remaining.lock)) stats.turns[remaining.move.kind]++
      car.route.shift()
      remaining=car.route[0]
    }
    const previousCell=occupancyKey(car.pose.x,car.pose.z)
    car.pose=poseOn(remaining,car.distance)
    const nextCell=occupancyKey(car.pose.x,car.pose.z)
    if (previousCell!==nextCell) {
      const old=carPositions.get(previousCell)!
      old.splice(old.indexOf(car),1)
      register(car,nextCell)
    }
    car.turning=remaining.move && remaining.move.kind!=='straight' && length(remaining)-car.distance<17 ?
      remaining.move.kind : undefined
  }

  function advance(dt:number,x:number,z:number,visible:(x:number,z:number)=>boolean,
    buses:readonly VehicleFootprint[]=[]) {
    busFootprints=buses
    accumulator=Math.min(.25,accumulator+dt)
    let advanced=false
    while (accumulator>=sampleSeconds) {
      accumulator-=sampleSeconds
      const initial=clock===0
      clock+=sampleSeconds
      spawnClock+=sampleSeconds
      if (spawnClock>=spawnInterval) {
        spawnClock=0
        for (let i=cars.length-1;i>=0;i--) {
          const car=cars[i],distance=Math.hypot(x-car.pose.x,z-car.pose.z)
          const hidden=distance>75&&!visible(car.pose.x,car.pose.z)
          if (distance>radius+105 || hidden&&(car.terminalSince!==undefined&&clock-car.terminalSince>7 ||
              car.blockedSince!==undefined&&clock-car.blockedSince>38)) cars.splice(i,1)
        }
        spawn(x,z,initial,visible)
      }
      indexCars()
      for (const car of cars) step(car,sampleSeconds)
      advanced=true
    }
    localCount=cars.filter(car=>(car.pose.x-x)**2+(car.pose.z-z)**2<180**2).length
    return advanced
  }

  function constraints(vehicle:VehicleFootprint,speed:number,maneuver:Maneuver,committed?:number,stoppedAt?:number) {
    const fx=Math.sin(vehicle.heading),fz=Math.cos(vehicle.heading)
    let gap=Infinity,limit=Infinity
    let crossing:{id:number;distance:number;allowed:boolean}|undefined
    const front=vehicle.length*.5
    for (const edge of network.nearby(vehicle.x,vehicle.z,40)) {
      if (edge.fx*fx+edge.fz*fz<.87) continue
      for (const gate of edge.gates) for (let i=0;i<edge.lanes.length;i++) {
        const [x,z]=lanePoint(edge,i,gate.distance)
        const rx=x-vehicle.x,rz=z-vehicle.z
        const along=rx*fx+rz*fz,across=Math.abs(rx*fz-rz*fx)
        if (along<0 || along>40 || across>2.4 || crossing && along>=crossing.distance) continue
        const allowed=along<front||gate.id===committed||canEnter(gate,maneuver,vehicle,stoppedAt===gate.id,along<25)
        crossing={id:gate.id,distance:along,allowed}
      }
    }
    if (crossing&&!crossing.allowed) {
      gap=crossing.distance-front-.75
      limit=brakingSpeed(gap,2.2)
    }
    for (const car of cars) {
      const rx=car.pose.x-vehicle.x,rz=car.pose.z-vehicle.z
      const along=rx*fx+rz*fz
      const across=Math.abs(rx*fz-rz*fx)
      if (along<=0 || along>29 || across>(vehicle.width+car.size.width)*.49 ||
          Math.abs(car.pose.y-vehicle.y)>1.9) continue
      const leadGap=along-front-car.size.length*.5
      gap=Math.min(gap,leadGap-1.2)
      const speedAhead=Math.max(0,car.speed*Math.cos(car.pose.heading-vehicle.heading))
      limit=Math.min(limit,brakingSpeed(leadGap-followingGap(speed),2.2,speedAhead))
    }
    return {gap:Math.max(0,gap),limit,crossing}
  }

  const description=network.describe()
  return {advance,cars,constraints,signalPlan:network.signalPlan,get time(){return clock},
    snapshot:()=>({
      clock,total:cars.length,within180m:localCount,waiting:cars.filter(car=>car.waiting).length,
      moving:cars.filter(car=>car.speed>1).length,
      network:description,...stats,turns:{...stats.turns},
      phaseSamples:network.junctions.filter(j=>Math.hypot(j.x-originX,j.z-originZ)<110).slice(0,6).map(j=>({
        id:j.id,x:j.x,z:j.z,axes:([0,1] as const).map(axis=>signalAspect(clock,{id:j.id,cycle:j.cycle,axis,
          protectedTurn:j.turns[axis],unprotectedLeft:false,rightArrow:false})),
      })),
      crossingSignals:network.signalPlan.crossings.filter(c=>Math.hypot(c.x-originX,c.z-originZ)<150).map(c=>({
        x:c.x,z:c.z,countdown:c.countdown,...pedestrianSignal(clock,c.junction.cycle,c.axis,c.length),
      })),
    }),
  }
}
