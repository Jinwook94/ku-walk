import { libraryGlassLift, libraryUpperFloors } from './ku-library-second-layout'

export const libraryLiftStops = [0,...libraryUpperFloors] as const
export type LibraryLiftStop = 0|1|2|3
export const libraryLiftCenter = [(libraryGlassLift.left+libraryGlassLift.right)/2,
  (libraryGlassLift.near+libraryGlassLift.far)/2] as const
export const libraryLiftLanding = [libraryLiftCenter[0],libraryGlassLift.near+.97] as const

type Position = readonly [number,number]
export type LibraryLiftRide = {
  dock:LibraryLiftStop
  from:LibraryLiftStop
  to:LibraryLiftStop
  start:Position
  elapsed:number
}

export function libraryLiftStopAt(u:number,d:number,h:number):LibraryLiftStop|undefined {
  if (Math.abs(u-libraryLiftCenter[0])>.92 || d<libraryGlassLift.near+.33 || d>libraryGlassLift.near+1.79) return
  const floor=libraryLiftStops.findIndex(offset=>Math.abs(h-offset)<.38)
  if (floor>=0) return floor as LibraryLiftStop
}

const open=.64, step=.71, close=.61
const motionTime=(a:LibraryLiftStop,b:LibraryLiftStop)=>a===b ? 0 : .49+Math.abs(a-b)*.97
const ease=(x:number)=>x*x*(3-2*x)
const mix=(a:number,b:number,t:number)=>a+(b-a)*t
const move=(a:Position,b:Position,t:number):Position=>[mix(a[0],b[0],t),mix(a[1],b[1],t)]

export type LiftPath={stops:readonly [number,number,number,number],center:Position,landing:Position}
export const libraryPath:LiftPath={stops:libraryLiftStops,center:libraryLiftCenter,landing:libraryLiftLanding}

function boardPosition(start:Position,progress:number,{center,landing}:LiftPath) {
  const align=.30
  if (Math.hypot(start[0]-landing[0],start[1]-landing[1])<.12)
    return move(start,center,ease(progress))
  return progress<align ? move(start,landing,ease(progress/align)) :
    move(landing,center,ease((progress-align)/(1-align)))
}

export function libraryLiftFrame(ride:LibraryLiftRide,path:LiftPath=libraryPath) {
  const {center,landing,stops}=path
  const {dock,from,to,start}=ride
  const origin=stops[from],destination=stops[to]
  let rem=Math.max(0,ride.elapsed)
  const call=motionTime(dock,from)
  const travel=motionTime(from,to)
  if (rem<call) {
    const altitude=mix(stops[dock],origin,ease(rem/call))
    return {phase:'calling',altitude,door:0,stop:undefined,position:start,playerHeight:origin,leaving:false,motor:1} as const
  }
  rem-=call
  if (rem<open) return {phase:'opening',altitude:origin,door:ease(rem/open),stop:from,position:start,playerHeight:origin,leaving:false,motor:0} as const
  rem-=open
  if (rem<step) return {phase:'boarding',altitude:origin,door:1,stop:from,position:boardPosition(start,rem/step,path),playerHeight:origin,leaving:false,motor:0} as const
  rem-=step
  if (rem<close) return {phase:'closing',altitude:origin,door:1-ease(rem/close),stop:from,position:center,playerHeight:origin,leaving:false,motor:0} as const
  rem-=close
  if (rem<travel) {
    const altitude=mix(origin,destination,ease(rem/travel))
    return {phase:'travel',altitude,door:0,stop:undefined,position:center,playerHeight:altitude,leaving:false,motor:1} as const
  }
  rem-=travel
  if (rem<open) return {phase:'arrival',altitude:destination,door:ease(rem/open),stop:to,position:center,playerHeight:destination,leaving:true,motor:0} as const
  rem-=open
  if (rem<step) return {phase:'exiting',altitude:destination,door:1,stop:to,position:move(center,landing,ease(rem/step)),playerHeight:destination,leaving:true,motor:0} as const
  rem-=step
  const door=rem<close ? 1-ease(rem/close) : 0
  return {phase:door>0 ? 'settling' : 'complete',altitude:destination,door,stop:to,position:landing,playerHeight:destination,leaving:true,motor:0} as const
}
