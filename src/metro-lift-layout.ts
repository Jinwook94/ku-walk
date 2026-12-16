export type LiftFloor = 'street' | 'hall' | 'platform2'
type LiftType = 'street' | 'platform'

export interface LiftStop {
  floor: LiftFloor
  x: number
  z: number
  angle: number
  reach?: number
}

export interface Lift {
  station: '낙성대'
  type: LiftType
  id: string
  distance: number
  name?: string
  capacity?: string
  stops: readonly [LiftStop,LiftStop]
}

export interface LiftRoute {
  lift: Lift
  from: LiftStop
  to: LiftStop
}

export const liftFloors: Record<LiftFloor,string> = {street:'1F',hall:'B1',platform2:'B2'}

export function liftConnections(lifts: readonly Lift[]) {
  return lifts.flatMap(lift => {
    const [from,to] = lift.stops
    return [{lift,from,to},{lift,from:to,to:from}]
  })
}

export function liftPoint(stop: LiftStop,forward: number,side = 0) {
  const fx = Math.sin(stop.angle), fz = Math.cos(stop.angle)
  return {x:stop.x+forward*fx+side*fz,z:stop.z+forward*fz-side*fx}
}

export function atLift(stop: LiftStop,x: number,z: number) {
  const dx = x-stop.x, dz = z-stop.z
  const fx = Math.sin(stop.angle), fz = Math.cos(stop.angle)
  const front = dx*fx+dz*fz
  return front >= .22 && front < (stop.reach ?? 3.2) && Math.abs(dx*fz-dz*fx) < 1.65
}

export function insideLift(stop: LiftStop,x: number,z: number) {
  const dx = x-stop.x, dz = z-stop.z
  const fx = Math.sin(stop.angle), fz = Math.cos(stop.angle)
  const front = dx*fx+dz*fz
  return front < .20 && front > -2.26 && Math.abs(dx*fz-dz*fx) < 1.30
}
