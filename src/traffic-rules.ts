export type Maneuver = 'straight' | 'left' | 'right' | 'uturn'
export type SignalAxis = 0 | 1
export type TrafficAspect = 'red' | 'amber' | 'green' | 'arrow' | 'arrow-amber' | 'straight-arrow'
export type PedestrianAspect = 'red' | 'walk' | 'clearance'
export type ApproachSignal = {
  id:number; axis:SignalAxis; cycle:SignalCycle
  protectedTurn:boolean; unprotectedLeft:boolean; rightArrow:boolean
}

interface AxisSettings {
  green:number; amber:number; allRed:number; turn:number
  crossing:number; vehicles:boolean; simultaneous?:boolean
}
interface AxisPhase {
  start:number; greenEnd:number; amberEnd:number; arrowStart:number; arrowEnd:number; end:number
  walkStart:number; vehicles:boolean; simultaneous:boolean; amber:number
}
export interface SignalCycle {
  period:number; offset:number; axes:[AxisPhase,AxisPhase]
}

const pedestrianEntry = 7
const redCountdownLimit = 99
const redCountdownBlank = 6

function pedestrianTiming(distance:number) {
  const clearance = Math.max(1,Math.ceil(distance/1.3))
  const total = pedestrianEntry+Math.ceil(distance)
  return {walk:total-clearance,clearance,total}
}

export function makeSignalCycle(settings:[AxisSettings,AxisSettings],offset:number):SignalCycle {
  function phase(start:number,axis:AxisSettings):AxisPhase {
    const walkStart=start+1
    const pedestrianEnd=axis.crossing ? walkStart+pedestrianTiming(axis.crossing).total : start
    const greenEnd=axis.vehicles ? Math.max(start+axis.green,pedestrianEnd+1) : pedestrianEnd
    const amberEnd=greenEnd+(axis.vehicles ? axis.amber : 0)
    const simultaneous=Boolean(axis.simultaneous&&axis.turn>0)
    const arrowStart=amberEnd+axis.allRed
    const arrowEnd=arrowStart+(simultaneous ? 0 : axis.turn)
    const end=axis.turn&&!simultaneous ? arrowEnd+axis.amber+axis.allRed : amberEnd+axis.allRed
    return {start,greenEnd,amberEnd,arrowStart,arrowEnd,end,walkStart,vehicles:axis.vehicles,simultaneous,amber:axis.amber}
  }
  const a=phase(0,settings[0]),b=phase(a.end,settings[1])
  return {period:b.end,offset,axes:[a,b]}
}

function cyclePosition(clock:number,cycle:SignalCycle) {
  const position=(clock+cycle.offset)%cycle.period
  return position<0 ? position+cycle.period : position
}

export function signalAspect(clock:number,{cycle,axis}:ApproachSignal):TrafficAspect {
  const time=cyclePosition(clock,cycle),stage=cycle.axes[axis]
  if (!stage.vehicles || time<stage.start || time>=stage.end) return 'red'
  if (time<stage.greenEnd) return stage.simultaneous ? 'straight-arrow' : 'green'
  if (time<stage.amberEnd) return 'amber'
  if (time<stage.arrowStart || stage.arrowEnd===stage.arrowStart) return 'red'
  if (time<stage.arrowEnd) return 'arrow'
  return time<stage.arrowEnd+stage.amber ? 'arrow-amber' : 'red'
}

export function pedestrianSignal(clock:number,cycle:SignalCycle,axis:SignalAxis,distance:number) {
  const time=cyclePosition(clock,cycle)
  const start=cycle.axes[axis].walkStart
  const {walk,total}=pedestrianTiming(distance)
  const elapsed=time-start
  if (distance>0 && elapsed>=0 && elapsed<total) {
    if (elapsed<walk) return {aspect:'walk' as const,lamps:2,seconds:0}
    return {aspect:'clearance' as const,lamps:Math.floor((elapsed-walk)*2)%2===0 ? 2 : 0,
      seconds:Math.ceil(total-elapsed)}
  }
  const wait=(start-time+cycle.period)%cycle.period
  return {aspect:'red' as const,lamps:1,
    seconds:distance>0 && wait>redCountdownBlank && wait<=redCountdownLimit ? Math.ceil(wait) : 0}
}

export function pedestrianTrip(clock:number,cycle:SignalCycle,axis:SignalAxis,distance:number,delay:number,speed:number,curbOffset=0) {
  const sinceStart=clock+cycle.offset-cycle.axes[axis].walkStart
  const pass=Math.floor(sinceStart/cycle.period)
  const elapsed=sinceStart-pass*cycle.period-delay
  const {walk,total}=pedestrianTiming(distance)
  const path=distance+curbOffset*2
  const canCross=delay<walk && delay+path/speed<=total
  const progress=canCross ? Math.max(0,Math.min(1,elapsed*speed/path)) : 0
  return {progress,moving:progress>0&&progress<1,reverse:pass%2!==0}
}

export const vehicleLamps:Record<TrafficAspect,number> = {
  red:1,amber:2,green:4,arrow:9,'arrow-amber':3,'straight-arrow':12,
}

export function canPassSignal(aspect:TrafficAspect,maneuver:Maneuver,approach:ApproachSignal) {
  const through=aspect==='green'||aspect==='straight-arrow'
  const arrow=aspect==='arrow'||aspect==='straight-arrow'
  if (maneuver==='left') return approach.protectedTurn ? arrow : approach.unprotectedLeft&&through
  if (maneuver==='uturn') return approach.protectedTurn ? arrow : through
  if (maneuver==='right') return through || aspect==='amber'&&!approach.rightArrow
  return through
}

export function mustStopForRightTurn(aspect:TrafficAspect) {
  return aspect==='red'||aspect==='arrow'||aspect==='arrow-amber'
}

export function brakingSpeed(distance:number,deceleration:number,targetSpeed=0) {
  return Math.sqrt(targetSpeed**2+2*deceleration*Math.max(0,distance))
}

export function followingGap(speed:number) {
  return 1.7+speed*1.05
}

export type VehicleFootprint = {
  x:number;z:number;y:number;heading:number;length:number;width:number
}

export function vehiclesOverlap(a:VehicleFootprint,b:VehicleFootprint,clearance=0) {
  const x=b.x-a.x,z=b.z-a.z
  if (Math.abs(a.y-b.y)>1.9 || x*x+z*z>((a.length+b.length)*.61+clearance)**2) return false
  const ax=Math.sin(a.heading),az=Math.cos(a.heading)
  const bx=Math.sin(b.heading),bz=Math.cos(b.heading)
  const dot=Math.abs(ax*bx+az*bz),cross=Math.abs(ax*bz-az*bx)
  const la=a.length*.5,wa=a.width*.5,lb=b.length*.5,wb=b.width*.5
  return Math.abs(x*ax+z*az)<la+lb*dot+wb*cross+clearance &&
    Math.abs(x*az-z*ax)<wa+lb*cross+wb*dot+clearance &&
    Math.abs(x*bx+z*bz)<lb+la*dot+wa*cross+clearance &&
    Math.abs(x*bz-z*bx)<wb+la*cross+wa*dot+clearance
}
