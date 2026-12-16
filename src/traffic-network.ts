import type { Geography, RoadSegment } from './geo'
import { createSignalPlan, signalApproach, type SignalJunction } from './traffic-signals'
import type { ApproachSignal, Maneuver } from './traffic-rules.ts'

export type TrafficPose = {x:number;z:number;y:number;heading:number;pitch:number}
export type Gate = ApproachSignal & {distance:number; surveyed:boolean}
export type TrafficEdge = {
  id:number
  campusAccess?:'dorm'|'science'
  shoppingStreet?:boolean
  segment:RoadSegment
  reverse:boolean
  length:number
  x:number
  z:number
  endX:number
  endZ:number
  fx:number
  fz:number
  heading:number
  lanes:number[]
  moves:TrafficMove[]
  gates:Gate[]
  arrows?:Map<number,Set<Maneuver>>
  conflict?:string
}
export type TrafficMove = {edge:TrafficEdge;kind:Maneuver;exit:number;junction?:number}
export type TrafficLane = {edge:TrafficEdge;lane:number;distance:number}
const clamp=(x:number,lo:number,hi:number)=>Math.max(lo,Math.min(hi,x))
const cellSize=32
const cell=(x:number,z:number)=>Math.floor(x/cellSize)+','+Math.floor(z/cellSize)
const node=(x:number,z:number,layer:number)=>Math.round(x*4)+','+Math.round(z*4)+','+layer

function bucket<T>(table:Map<string,T[]>,key:string,value:T) {
  const list=table.get(key)
  if (list) list.push(value)
  else table.set(key,[value])
}

export function lanePoint(edge:TrafficEdge,lane:number,distance:number) {
  const across=edge.lanes[lane]
  return [edge.x+edge.fx*distance-edge.fz*across,edge.z+edge.fz*distance+edge.fx*across] as const
}

export function outgoingLane(edge:TrafficEdge,lane:number,move:TrafficMove) {
  if (move.kind==='left'||move.kind==='uturn') return 0
  if (move.kind==='right') return move.edge.lanes.length-1
  if (move.edge.segment.road===edge.segment.road && move.edge.lanes.length===edge.lanes.length) return lane
  const [x,z]=lanePoint(edge,lane,edge.length)
  const next=move.edge
  const across=(z-next.z)*next.fx-(x-next.x)*next.fz
  let best=0
  for (let i=1;i<next.lanes.length;i++) {
    if (Math.abs(next.lanes[i]-across)<Math.abs(next.lanes[best]-across)) best=i
  }
  return best
}

export function edgePose(edge:TrafficEdge,lane:number,station:number):TrafficPose {
  const [x,z]=lanePoint(edge,lane,station)
  const s=edge.segment, t=edge.reverse ? 1-station/edge.length : station/edge.length
  return {x,z,y:s.ay+(s.by-s.ay)*t,heading:edge.heading,pitch:Math.atan2((s.ay-s.by)*(edge.reverse ? -1 : 1),edge.length)}
}

// Only these two service ways continue the dormitory road. Follow the
// centre in the uphill direction, then turn south past the gym driveway.
// Other unsigned paths (including the stairs) must stay pedestrian-only.
function dormAccess({road,az,bz}:RoadSegment){
  if(road[5]==='고려대학교 기숙사언덕')return true
  const [x,z]=road[6]
  // Use a single uphill stream between the station and the dorm gate.
  if(road[5]==='개운사길')return x===-561 && z===76.8 ||
    x===-567.9 && z===-.1 && road[6].at(-1)===76.8
  if(road[0]!==5)return false
  return x===-788.6 && z===-283.2 ||
    x===-633.4 && z===212 && az<=-133.9 && bz>=-283.2
}

// Only the surveyed inbound lane at the main gate, rotary and east exit.
// Other unnamed service roads include the square and the fenced south gate.
// Offsets are to the right of travel, clear of the gatehouse and median.
function scienceAccess({road,az,bz}:RoadSegment){
  if(road[0]!==5)return
  const [x,z]=road[6]
  if(x===-708.6 && z===495.1)return {reverse:true,across:1.72}
  // The through lane and the one-way loop share a survey origin.
  if(x===-705.5 && z===519.1)return road[4] ? {reverse:false,across:0} : {reverse:true,across:1.5}
  if(x===-736.9 && z===517.8 || x===-732.1 && z===508.3)return {reverse:false,across:0}
  if(x===-677.1 && z===582.5){
    // The rendered bend skirts the trees east of the imported centreline.
    if(bz<az)return {reverse:true,across:az>=555 && az<579 ? -1.32 : az>=544 ? 0 : 1.28}
    if(bz<=666.8)return {reverse:false,across:az>646 ? .35 : 1.35}
  }
  // End the east-gate route before the obstructed final segment.
  if(x===-634.9 && z===666.8 && bz<673)return {reverse:false,across:0}
}

export function makeTrafficNetwork(geo:Geography) {
  const plan=createSignalPlan(geo.data)
  const start=new Map<string,TrafficEdge[]>()
  const grid=new Map<string,TrafficEdge[]>()
  const edges:TrafficEdge[]=[],scienceEdges:TrafficEdge[]=[]
  for (const s of geo.segments) {
    const science=geo.data.id==='korea-university' ? scienceAccess(s) : undefined
    const campusAccess=science ? 'science' : geo.data.id==='korea-university' && dormAccess(s) ? 'dorm' : undefined
    if (s.length<.12 || !campusAccess && (s.road[0]>4 || !s.road[4]&&s.road[1]<4.2)) continue
    // The two one-way streets run in opposite directions. Leave the
    // connecting alleys on their own traffic and lane rules.
    const shoppingStreet=geo.data.id==='korea-university' && Boolean(s.road[4]) &&
      (s.road[5]==='고려대로24길' || s.road[5]==='고려대로26길')
    for (const reverse of campusAccess ? [science?.reverse ?? true] : s.road[4] ? [false] : [false,true]) {
      const heading=s.angle+(reverse ? Math.PI : 0)
      const sign=reverse ? -1 : 1
      const x=reverse ? s.bx : s.ax, z=reverse ? s.bz : s.az
      const left=s.road[4] ? (reverse ? -s.rightEdge : s.leftEdge) : .18
      const right=reverse ? -s.leftEdge : s.rightEdge
      const count=clamp(Math.min(s.road[4] ? s.road[2] : Math.ceil(s.road[2]/2),Math.floor((right-left+.35)/2.7)),1,5)
      // Allow for the retaining wall at the bend above the dorm.
      // Use the centre of the one-way shopping streets, leaving both kerbs to students.
      const lanes=science ? [science.across] : shoppingStreet ? [0] : campusAccess
        ? [z < -190 && z > -222 && x > -650 ? .53 : 0]
        : Array.from({length:count},(_,i)=>left+(right-left)*(i+.5)/count)
      const edge:TrafficEdge={id:edges.length,segment:s,campusAccess,shoppingStreet,reverse,length:s.length,x,z,
        endX:reverse ? s.ax : s.bx,endZ:reverse ? s.az : s.bz,fx:sign*s.dx/s.length,fz:sign*s.dz/s.length,
        heading,lanes,moves:[],gates:[]}
      if(science)scienceEdges.push(edge)
      else edges.push(edge)
      bucket(start,node(x,z,s.road[3]),edge)
      bucket(grid,cell((s.ax+s.bx)*.5,(s.az+s.bz)*.5),edge)
    }
  }
  // Spawn priorities on existing streets depend on stable edge IDs.
  for(const edge of scienceEdges){
    edge.id=edges.length
    edges.push(edge)
  }
  function nearby(x:number,z:number,range:number) {
    const result:TrafficEdge[]=[]
    for (let dx=Math.floor((x-range)/cellSize);dx<=Math.floor((x+range)/cellSize);dx++) {
      for (let dz=Math.floor((z-range)/cellSize);dz<=Math.floor((z+range)/cellSize);dz++) {
        const list=grid.get(dx+','+dz)
        if (list) result.push(...list)
      }
    }
    return result
  }
  for (const edge of edges) {
    const layer=edge.segment.road[3]
    const endpoint=node(edge.endX,edge.endZ,layer)
    const candidates=start.get(endpoint) ?? []
    const junction=layer ? undefined : plan.nearest(edge.endX,edge.endZ,30)
    if (candidates.some(other=>other.segment.road!==edge.segment.road &&
        Math.abs(edge.fx*other.fx+edge.fz*other.fz)<.82)) {
      edge.conflict='node:'+endpoint
    }
    for (const next of candidates) {
      const dot=edge.fx*next.fx+edge.fz*next.fz
      if (next.segment===edge.segment||dot<-.56) continue
      const cross=edge.fx*next.fz-edge.fz*next.fx
      const sameStreet=next.segment.road===edge.segment.road ||
        Boolean(edge.segment.road[5])&&next.segment.road[5]===edge.segment.road[5]
      const kind:Maneuver=dot>(sameStreet ? .68 : .83) ? 'straight' : cross>0 ? 'right' : 'left'
      if (kind==='left'&&junction&&edge.conflict) {
        const approach=signalApproach(junction,edge.fx,edge.fz)
        if (!approach.protectedTurn&&!approach.unprotectedLeft) continue
      }
      edge.moves.push({edge:next,kind,exit:0,junction:junction?.id})
    }
  }
  function at(edge:TrafficEdge,x:number,z:number) {
    return (x-edge.x)*edge.fx+(z-edge.z)*edge.fz
  }
  function sameCarriageway(a:TrafficEdge,b:TrafficEdge) {
    return (a.segment.road===b.segment.road ||
      Boolean(a.segment.road[5]) && a.segment.road[5]===b.segment.road[5]) &&
      a.fx*b.fx+a.fz*b.fz>.90 && Math.abs((b.x-a.x)*a.fz-(b.z-a.z)*a.fx)<12
  }
  const surveyStops=new Map<number,TrafficEdge[]>()
  for (const [ink,,coords] of geo.data.markings?.lines ?? []) {
    if (ink!==3) continue
    const [ax,az]=coords,[bx,bz]=coords.slice(-2)
    const sx=bx-ax,sz=bz-az, length=Math.hypot(sx,sz)
    if (length<2||length>45) continue
    const x=(ax+bx)*.5,z=(az+bz)*.5
    const junction=plan.nearest(x,z,43)
    if (!junction) continue
    for (const edge of nearby(x,z,30)) {
      if (edge.segment.road[3] || Math.abs(sx*edge.fx+sz*edge.fz)>.38*length ||
          at(edge,junction.x,junction.z)<at(edge,x,z)-5) continue
      const determinant=edge.fx*sz-edge.fz*sx
      for (let lane=0;lane<edge.lanes.length;lane++) {
        const [ex,ez]=lanePoint(edge,lane,0)
        const rx=ax-ex,rz=az-ez
        const line=(rx*edge.fz-rz*edge.fx)/determinant
        const station=(rx*sz-rz*sx)/determinant
        if (line<-.06||line>1.06||station<0||station>=edge.length) continue
        if (edge.gates.some(gate=>gate.id===junction.id)) break
        edge.gates.push({...signalApproach(junction,edge.fx,edge.fz),distance:station,surveyed:true})
        if (!surveyStops.has(junction.id)) surveyStops.set(junction.id,[])
        surveyStops.get(junction.id)!.push(edge)
        break
      }
    }
  }
  for (const j of plan.junctions) for (const edge of nearby(j.x,j.z,39)) {
    if (edge.segment.road[3] || edge.segment.road[0]>3) continue
    const station=at(edge,j.x,j.z)
    const across=(j.z-edge.z)*edge.fx-(j.x-edge.x)*edge.fz
    const outer=clamp(Math.abs(across)-edge.segment.road[1]*.26,0,j.width)
    const stop=station-Math.sqrt((j.width+3)**2-outer**2)
    if (stop<0||stop>=edge.length||Math.abs(across)>j.width+edge.segment.road[1]*.5+1) continue
    if (surveyStops.get(j.id)?.some(other=>sameCarriageway(edge,other))) continue
    edge.gates.push({...signalApproach(j,edge.fx,edge.fz),distance:stop,surveyed:false})
  }
  // Match measured markings to the inbound lane and the first usable maneuver downstream.
  for (const [x,z,fx,fz,,kind] of geo.data.markings?.arrows ?? []) {
    const permitted:Maneuver[]=[]
    if ([7,8,9,14,15].includes(kind)) permitted.push('straight')
    if ([5,8,11,13,14].includes(kind)) permitted.push('left')
    if ([6,9,13,14].includes(kind)) permitted.push('right')
    if ([10,11,15].includes(kind)) permitted.push('uturn')
    if (!permitted.length) continue
    let approach:{edge:TrafficEdge;lane:number;station:number}|undefined
    let best=2.75**2
    for (const edge of nearby(x,z,15)) {
      if (edge.segment.road[3]||edge.fx*fx+edge.fz*fz<.875) continue
      const atStation=clamp(at(edge,x,z),0,edge.length)
      for (let lane=0;lane<edge.lanes.length;lane++) {
        const [px,pz]=lanePoint(edge,lane,atStation)
        const range=(x-px)**2+(z-pz)**2
        if (range<best) {
          approach={edge,lane,station:atStation}
          best=range
        }
      }
    }
    if (!approach) continue
    let {edge,lane,station}=approach
    let distance=edge.length-station
    for (let i=0;i<12&&distance<42;i++) {
      if (edge.moves.some(move=>move.kind!=='straight'&&permitted.includes(move.kind)) ||
          permitted.includes('straight')&&edge.moves.some(move=>move.kind!=='straight')) {
        const direction=edge.arrows??=new Map()
        direction.set(lane,new Set([...(direction.get(lane)??[]),...permitted]))
        break
      }
      const forward=edge.moves.find(move=>move.kind==='straight'&&sameCarriageway(edge,move.edge))
      if (!forward) break
      lane=outgoingLane(edge,lane,forward)
      edge=forward.edge
      distance+=edge.length
    }
  }
  // The mapped arrow, road name and an opposing lane must all agree before a U-turn is added.
  for (const [x,z,fx,fz,,kind] of geo.data.markings?.arrows ?? []) {
    if (kind!==10 && kind!==11 && kind!==15) continue
    const possible=nearby(x,z,39)
    const approach=possible.map(edge=>{
      const d=clamp(at(edge,x,z),0,edge.length)
      const [cx,cz]=lanePoint(edge,0,d)
      return {edge,distance:(cx-x)**2+(cz-z)**2}
    }).filter(({edge,distance})=>!edge.segment.road[3] && edge.fx*fx+edge.fz*fz>.87 && distance<32)
      .sort((a,b)=>a.distance-b.distance)[0]?.edge
    if (!approach?.segment.road[5]) continue
    const junction=plan.nearest(x+fx*14,z+fz*14,33)
    const forward=clamp(junction ? (junction.x-x)*fx+(junction.z-z)*fz-4 : 12,6,26)
    const tx=x+fx*forward,tz=z+fz*forward
    const inbound=possible.filter(edge=>sameCarriageway(approach,edge) && (edge.endX-tx)**2+(edge.endZ-tz)**2<15**2)
      .sort((a,b)=>(a.endX-tx)**2+(a.endZ-tz)**2-(b.endX-tx)**2-(b.endZ-tz)**2)[0]
    if (!inbound || inbound.moves.some(move=>move.kind==='uturn')) continue
    const [sx,sz]=lanePoint(inbound,0,inbound.length)
    const exits=nearby(sx,sz,42).flatMap(edge=>{
      if (edge.segment.road[3] || edge.segment.road[5]!==inbound.segment.road[5] || edge.fx*fx+edge.fz*fz>-.88) return []
      const exit=clamp(at(edge,sx,sz),0,Math.max(0,edge.length-.35))
      const [ex,ez]=lanePoint(edge,0,exit)
      const gap=Math.hypot(ex-sx,ez-sz)
      if (gap<2.1||gap>27||fx*(ez-sz)-fz*(ex-sx)>-.6) return []
      return [{edge,exit,gap:gap+Math.abs((ex-sx)*fx+(ez-sz)*fz)*.85}]
    }).sort((a,b)=>a.gap-b.gap)
    const target=exits[0]
    if (target) {
      inbound.moves.push({edge:target.edge,exit:target.exit,kind:'uturn',junction:junction?.id})
      const arrows=inbound.arrows??=new Map()
      const lane=arrows.get(0) ?? new Set<Maneuver>()
      lane.add('uturn')
      if (kind===15) lane.add('straight')
      if (kind===11) lane.add('left')
      arrows.set(0,lane)
    }
  }
  for (const edge of edges) {
    edge.gates.sort((a,b)=>a.distance-b.distance)
    edge.moves.sort((a,b)=>a.edge.id-b.edge.id)
  }
  return {edges,nearby,junctions:plan.junctions,signalPlan:plan,
    describe:()=>({junctions:plan.junctions.length,stopLines:edges.reduce((n,e)=>n+e.gates.filter(g=>g.surveyed).length,0),
      gates:edges.reduce((n,e)=>n+e.gates.length,0),markedApproaches:edges.filter(e=>e.arrows).length,uturns:edges.filter(e=>e.moves.some(m=>m.kind==='uturn')).length}),
  }
}

export type TrafficNetwork=ReturnType<typeof makeTrafficNetwork>

export type TrafficCurve = {length:number;at:(distance:number)=>TrafficPose}

export function connectLanes(from:TrafficLane,to:TrafficLane,kind:Maneuver):TrafficCurve {
  const a=edgePose(from.edge,from.lane,from.distance)
  const b=edgePose(to.edge,to.lane,to.distance)
  const gap=Math.hypot(a.x-b.x,a.z-b.z)
  const handle=kind==='uturn' ? clamp(gap*.58,3.8,11) : clamp(gap*.53,1.45,9)
  const ax=a.x+from.edge.fx*handle,az=a.z+from.edge.fz*handle
  const bx=b.x-to.edge.fx*handle,bz=b.z-to.edge.fz*handle
  function sample(t:number):TrafficPose {
    const w=1-t
    const x=w**3*a.x+3*w*w*t*ax+3*w*t*t*bx+t**3*b.x
    const z=w**3*a.z+3*w*w*t*az+3*w*t*t*bz+t**3*b.z
    const dx=w*w*(ax-a.x)+2*w*t*(bx-ax)+t*t*(b.x-bx)
    const dz=w*w*(az-a.z)+2*w*t*(bz-az)+t*t*(b.z-bz)
    return {x,z,y:a.y+(b.y-a.y)*t,heading:Math.atan2(dx,dz),pitch:a.pitch+(b.pitch-a.pitch)*t}
  }
  const stations=[0]
  let last=a
  for (let i=1;i<=16;i++) {
    const point=sample(i/16)
    stations.push(stations[i-1]+Math.hypot(point.x-last.x,point.z-last.z))
    last=point
  }
  return {
    length:stations[16],
    at(distance:number) {
      const i=stations.findIndex(d=>d>=distance)
      if (i<1) return i===0 ? a : b
      const t=(i-1+(distance-stations[i-1])/Math.max(.001,stations[i]-stations[i-1]))/16
      return sample(t)
    },
  }
}
