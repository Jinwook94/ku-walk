import {avenueSignals} from './ku-natural-05-road'
import type { WorldData } from './geo'
import {
  makeSignalCycle, pedestrianSignal, signalAspect, vehicleLamps,
  type ApproachSignal, type SignalAxis, type SignalCycle,
} from './traffic-rules'
import fixtures from './assets/traffic/fixtures.json'
import kuSignals from './assets/traffic/ku-signals.json'
import { gaeunsanPoint, gaeunsanVehiclePosts } from './ku-gaeunsan-junction-layout'
import countdownSites from './assets/traffic/countdown-sites.json'

type CountdownSite = [x:number,z:number,devices:number,standalone:boolean,name:string]
const signalCountdownSites=countdownSites as Partial<Record<WorldData['id'],CountdownSite[]>>
const gaeunsanCountdown:CountdownSite=[...gaeunsanPoint(-.6,24.1),2,true,'개운산입구 교차로']
const kuCountdowns=[...(signalCountdownSites['korea-university'] ?? []),gaeunsanCountdown]
// Two southbound heads on the campus side beyond the main gate.
const anamSouthPole={position:[-135.94,217.08],heads:[[5.593,4.532,.63,-.7766,2,2,0,0]]}
// Four arms of the same skewed junction. Its two far-side signal pairs
// exceed the proximity threshold and must share a single stop-line plan.
const jegiVehiclePoles=new Set(['-215.07,376.09','-223.18,355.63','-257.23,356.16','-259.33,377.33'])
const kuPoles=[...kuSignals,...gaeunsanVehiclePosts,anamSouthPole,...avenueSignals]

export interface SignalJunction {
  id:number
  x:number
  z:number
  width:number
  fx:number
  fz:number
  turns:[boolean,boolean]
  cycle:SignalCycle
  crossingMeters:[number,number]
  standalone:boolean
}
type SignalHead = {x:number;z:number;px:number;pz:number;fx:number;fz:number;arrow:boolean;priority:number;site?:string}
type Group = {members:SignalHead[];x:number;z:number;site?:string}
type CrossingGeometry = {x:number;z:number;fx:number;fz:number;length:number;halfWidth:number}
export type CrossingSignal = CrossingGeometry & {
  axis:SignalAxis; junction:SignalJunction; row:number; countdown:boolean
}
type PedestrianHead = {x:number;z:number;fx:number;fz:number;junction?:SignalJunction;crossing?:CrossingSignal}

export type SurveyedSignalPole = (typeof fixtures.signals)[number]

export function surveyedSignalPoles(region: WorldData['id']): SurveyedSignalPole[] {
  return region === 'korea-university' ? kuPoles : fixtures.signals
}

export function hasSurveyedTraffic(region: WorldData['id'],x:number,z:number) {
  if (region === 'korea-university') {
    return kuPoles.some(({position:[px,pz]})=>Math.hypot(x-px,z-pz)<1.85)
  }
  return fixtures.surveyAreas.some(([cx,cz,radius])=>Math.hypot(x-cx,z-cz)<=radius)
}

function heads(data:WorldData) {
  const result:SignalHead[]=[]
  for (const [x,z,ax,az,kind,profile] of data.markings?.signals ?? []) {
    if (kind===7 || !profile && hasSurveyedTraffic(data.id,x,z)) continue
    const span=Math.hypot(ax,az)
    if (span<.3) continue
    result.push({x,z,px:x+ax,pz:z+az,fx:-az/span,fz:ax/span,
      arrow:kind===3||kind===6||profile==='ganggamchan',priority:span+(kind===3 ? 2 : 0)})
  }
  for (const pole of surveyedSignalPoles(data.id)) {
    const {position:[x,z],heads}=pole
    const site=gaeunsanVehiclePosts.some(site=>site===pole) ? 'gaeunsan' :
      data.id==='korea-university' && jegiVehiclePoles.has(x+','+z) ? 'jegi' : undefined
    for (const [ax,az,fx,fz,kind,count,back] of heads) {
      if (kind===7 && (!back||back===7)) continue
      result.push({x,z,px:x+ax,pz:z+az,fx,fz,arrow:[3,6].includes(kind)||[3,6].includes(back),
        priority:Math.hypot(ax,az)+count*1.5,site})
    }
  }
  return result
}

function surveyedWalks(data:WorldData):CrossingGeometry[] {
  return (data.markings?.crossings ?? []).map(([acrossX,acrossZ,[ring]])=>{
    const span=Math.hypot(acrossX,acrossZ),fx=acrossX/span,fz=acrossZ/span
    let min=Infinity,max=-Infinity,left=Infinity,right=-Infinity
    for(let i=0;i<ring.length;i+=2) {
      const x=ring[i],z=ring[i+1],long=x*fx+z*fz,lat=z*fx-x*fz
      min=Math.min(min,long)
      max=Math.max(max,long)
      left=Math.min(left,lat)
      right=Math.max(right,lat)
    }
    const mid=(min+max)*.5,side=(left+right)*.5
    return {x:mid*fx-side*fz,z:mid*fz+side*fx,fx,fz,length:max-min,halfWidth:(right-left)*.5}
  }).filter(crossing=>crossing.length>=3.5&&crossing.length<=65)
}

function facingCrossing(crossings:CrossingGeometry[],x:number,z:number,fx:number,fz:number) {
  let score=11,match:CrossingGeometry|undefined
  for(const crossing of crossings) {
    const dx=x-crossing.x,dz=z-crossing.z
    if(Math.abs(dx)>46||Math.abs(dz)>46) continue
    if((fx||fz)&&Math.abs(fx*crossing.fx+fz*crossing.fz)<.68) continue
    const along=Math.abs(dx*crossing.fx+dz*crossing.fz), lateral=Math.abs(dz*crossing.fx-dx*crossing.fz)
    const candidate=Math.abs(along-crossing.length*.5)+Math.max(0,lateral-crossing.halfWidth)*1.75
    if(candidate<score) {
      score=candidate
      match=crossing
    }
  }
  return match
}

const cell=(x:number,z:number)=>Math.floor(x/48)+','+Math.floor(z/48)
const pole=(x:number,z:number)=>x+','+z
const signalAxis=(junction:Pick<SignalJunction,'fx'|'fz'>,fx:number,fz:number):SignalAxis=>
  Math.abs(fx*junction.fx+fz*junction.fz)>=Math.SQRT1_2 ? 0 : 1

export function signalApproach(junction:SignalJunction,fx:number,fz:number):ApproachSignal {
  const axis=signalAxis(junction,fx,fz)
  return {id:junction.id,cycle:junction.cycle,axis,protectedTurn:junction.turns[axis],unprotectedLeft:false,rightArrow:false}
}

export function createSignalPlan(data:WorldData) {
  const groups:Group[]=[]
  for (const head of heads(data).sort((a,b)=>b.priority-a.priority)) {
    let best:Group|undefined
    let distance=34**2
    for (const group of groups) {
      if(group.site!==head.site) continue
      if(head.site==='jegi'){best=group;break}
      const range=Math.min((group.x-head.px)**2+(group.z-head.pz)**2,
        Math.min(...group.members.map(member=>((member.x-head.x)**2+(member.z-head.z)**2)*1.2)))
      if (range<distance && (group.x-head.x)**2+(group.z-head.z)**2<60**2) {
        distance=range
        best=group
      }
    }
    if (best) {
      best.members.push(head)
      best.x+=(head.px-best.x)/best.members.length
      best.z+=(head.pz-best.z)/best.members.length
    } else groups.push({members:[head],x:head.px,z:head.pz,site:head.site})
  }
  const grid=new Map<string,SignalJunction[]>()
  const poles=new Map<string,SignalJunction>()
  const junctions=groups.map(({members,x,z},id)=>{
    const {fx,fz}=members[0]
    const width=Math.max(8,Math.min(21,Math.max(...members.map(head=>Math.hypot(head.x-x,head.z-z)))*.68))
    const junction:SignalJunction={id,x,z,fx,fz,width,turns:[false,false],crossingMeters:[0,0],standalone:false,
      cycle:makeSignalCycle([{green:26,amber:3,allRed:2,turn:0,crossing:0,vehicles:true},
        {green:22,amber:3,allRed:1,turn:0,crossing:0,vehicles:true}],0)}
    for (const head of members) {
      if (head.arrow) junction.turns[signalAxis(junction,head.fx,head.fz)]=true
      poles.set(pole(head.x,head.z),junction)
    }
    const key=cell(x,z)
    if (!grid.has(key)) grid.set(key,[])
    grid.get(key)!.push(junction)
    return junction
  })
  function nearest(x:number,z:number,maxDistance=44) {
    let distance=maxDistance**2
    let selected:SignalJunction|undefined
    for (let dx=-1;dx<=1;dx++) for (let dz=-1;dz<=1;dz++) {
      for (const j of grid.get(cell(x+dx*48,z+dz*48)) ?? []) {
        const range=(j.x-x)**2+(j.z-z)**2
        if (range<distance) {
          selected=j
          distance=range
        }
      }
    }
    return selected
  }
  const crossingShapes=surveyedWalks(data)
  const crossings:CrossingSignal[]=[]
  const resolved=new Map<CrossingGeometry,CrossingSignal>()
  const pedestrianPoles=new Map<string,PedestrianHead[]>()
  const extraPedestrianHeads:PedestrianHead[]=[]
  function attachCrossing(geometry:CrossingGeometry) {
    const existing=resolved.get(geometry)
    if (existing) return existing
    const junction=nearest(geometry.x,geometry.z,38)
    if (!junction) return
    const axis=signalAxis(junction,geometry.fx,geometry.fz)
    const crossing={...geometry,junction,axis,row:1+junctions.length*2+crossings.length,countdown:false}
    junction.crossingMeters[axis]=Math.max(junction.crossingMeters[axis],geometry.length)
    crossings.push(crossing)
    resolved.set(geometry,crossing)
    return crossing
  }
  function rememberPedestrianHead(head:PedestrianHead) {
    const key=pole(head.x,head.z)
    const attached=pedestrianPoles.get(key)
    if(attached) attached.push(head)
    else pedestrianPoles.set(key,[head])
  }
  function attachHead(x:number,z:number,fx:number,fz:number) {
    const geometry=facingCrossing(crossingShapes,x,z,fx,fz)
    const crossing=geometry && attachCrossing(geometry)
    const junction=crossing?.junction ?? poles.get(pole(x,z)) ?? nearest(x,z)
    if (geometry && !fx && !fz) {
      const facing=(geometry.x-x)*geometry.fx+(geometry.z-z)*geometry.fz>=0 ? 1 : -1
      fx=geometry.fx*facing
      fz=geometry.fz*facing
    }
    if (junction && !crossing) {
      if (!fx && !fz) {
        const dx=junction.x-x,dz=junction.z-z
        const distance=Math.hypot(dx,dz)
        fx=distance>.01 ? dx/distance : junction.fx
        fz=distance>.01 ? dz/distance : junction.fz
      }
      const axis=signalAxis(junction,fx,fz)
      junction.crossingMeters[axis]=Math.max(junction.crossingMeters[axis],Math.min(28,junction.width*1.45))
    }
    rememberPedestrianHead({x,z,fx,fz,junction,crossing})
  }
  for(const [x,z,,,kind] of data.markings?.signals ?? []) {
    if(kind===7&&!hasSurveyedTraffic(data.id,x,z)) attachHead(x,z,0,0)
  }
  for(const {position:[x,z],heads} of surveyedSignalPoles(data.id)) {
    for(const [,,fx,fz,kind,,back] of heads) {
      if(kind===7) attachHead(x,z,fx,fz)
      if(back===7) attachHead(x,z,-fx,-fz)
    }
  }
  const countdowns=data.id==='korea-university' ? kuCountdowns : signalCountdownSites[data.id] ?? []
  for(const [x,z,count,standalone] of countdowns) {
    const nearby=crossingShapes.map(shape=>({shape,range:Math.hypot(shape.x-x,shape.z-z)}))
      .filter(({range})=>range<(standalone ? 24 : 44)).sort((a,b)=>a.range-b.range)
    for(const {shape} of nearby.slice(0,Math.max(1,Math.floor(count/2)))) {
      const crossing=attachCrossing(shape)
      if (!crossing) continue
      crossing.countdown=true
      if(standalone && !groups[crossing.junction.id].members.some(head=>signalAxis(crossing.junction,head.fx,head.fz)===crossing.axis)) {
        crossing.junction.standalone=true
      }
      for(const side of [-1,1]) {
        if([...pedestrianPoles.values()].some(attached=>attached.some(head=>head.crossing===crossing&&
            ((head.x-shape.x)*shape.fx+(head.z-shape.z)*shape.fz)*side>0))) continue
        const lift=side*(shape.length*.5+1.25)
        const head={x:shape.x+shape.fx*lift,z:shape.z+shape.fz*lift,fx:-shape.fx*side,fz:-shape.fz*side,crossing}
        extraPedestrianHeads.push(head)
        rememberPedestrianHead(head)
      }
    }
  }
  for (const junction of junctions) {
    const members=groups[junction.id].members
    const counts=[0,0]
    for (const head of members) counts[signalAxis(junction,head.fx,head.fz)]+=head.priority
    const primary=counts[0]>=counts[1] ? 0 : 1
    const wide=junction.width>=15
    const allRed=wide ? 2 : 1
    const config=(axis:SignalAxis)=>({green:axis===primary ? wide ? 40 : 32 : 23,
      amber:wide&&axis===primary ? 4 : 3,allRed,turn:junction.turns[axis] ? 9 : 0,
      crossing:junction.crossingMeters[axis],vehicles:!junction.standalone || axis===primary,
    })
    // The survey gives positions and head types. Local phase lengths and offsets remain simulated.
    const offset=Math.round(junction.x*.13-junction.z*.11)+17
    junction.cycle=makeSignalCycle([config(0),config(1)],offset)
  }
  function pedestrianHead(x:number,z:number,fx=0,fz=0) {
    const attached=pedestrianPoles.get(pole(x,z))
    if(!attached || (!fx && !fz)) return attached?.at(-1)
    return attached.reduce((best,head)=>fx*head.fx+fz*head.fz>fx*best.fx+fz*best.fz ? head : best)
  }
  function row(junction:SignalJunction,axis:SignalAxis) {
    return 1+junction.id*2+axis
  }
  function lens(x:number,z:number,fx:number,fz:number,bulb:number,pedestrian=false,arrow=false) {
    const head=pedestrian ? pedestrianHead(x,z,fx,fz) : undefined
    const crossing=head?.crossing
    const junction=crossing?.junction ?? head?.junction ?? poles.get(pole(x,z)) ?? nearest(x,z)
    const channel=pedestrian ? bulb===0 ? 4 : 5 : arrow ? 3 : bulb
    const index=crossing?.row ?? (junction ? row(junction,signalAxis(junction,fx,fz)) : 0)
    return index*8+channel
  }
  function countdown(x:number,z:number,fx:number,fz:number) {
    const crossing=pedestrianHead(x,z,fx,fz)?.crossing
    return crossing?.countdown ? crossing.row*8+6 : undefined
  }
  function pedestrianAspectAt(junction:SignalJunction,axis:SignalAxis,clock:number) {
    return pedestrianSignal(clock,junction.cycle,axis,junction.crossingMeters[axis]).aspect
  }
  function writeLamps(clock:number,bytes:Uint8Array) {
    bytes.set([1,1,0,1])
    for(const junction of junctions) for(const axis of [0,1] as const) {
      const state=signalAspect(clock,{id:junction.id,axis,cycle:junction.cycle,
        protectedTurn:junction.turns[axis],unprotectedLeft:false,rightArrow:false})
      const ped=pedestrianSignal(clock,junction.cycle,axis,junction.crossingMeters[axis])
      bytes.set([vehicleLamps[state],ped.lamps,0,1],row(junction,axis)*4)
    }
    for(const crossing of crossings) {
      const ped=pedestrianSignal(clock,crossing.junction.cycle,crossing.axis,crossing.length)
      bytes.set([1,ped.lamps,crossing.countdown ? ped.seconds : 0,ped.aspect==='red' ? 1 : 2],crossing.row*4)
    }
  }
  return {junctions,crossings,extraPedestrianHeads,nearest,pedestrianHead,lens,countdown,pedestrianAspectAt,writeLamps,
    lampRows:1+junctions.length*2+crossings.length}
}

export type SignalPlan=ReturnType<typeof createSignalPlan>
