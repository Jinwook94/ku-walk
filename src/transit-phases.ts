export type LiftPhase = 'boarding' | 'closing' | 'waiting' | 'travelling' | 'opening' | 'exiting' | 'complete'
export const liftTiming = {
  boarding: .71,
  doorsClosed: 1.67,
  departure: 1.82,
  doorsOpen: .86,
  exitBegins: .76,
  exitDuration: 1.1,
  arrivalDuration: 1.91,
} as const

export function liftPhaseAt(elapsed:number, arriveAt:number): LiftPhase {
  if (elapsed < liftTiming.boarding) return 'boarding'
  if (elapsed < liftTiming.doorsClosed) return 'closing'
  if (elapsed < liftTiming.departure) return 'waiting'
  if (elapsed < arriveAt) return 'travelling'
  if (elapsed < arriveAt+liftTiming.exitBegins) return 'opening'
  if (elapsed < arriveAt+liftTiming.arrivalDuration) return 'exiting'
  return 'complete'
}

export type TrainPhase = 'stopped' | 'announcing' | 'departing' | 'away' | 'arriving'
type TrainSchedule = {
  announcement:readonly [start:number,end:number]
  departure:number
  away:number
  arrival:number
  arrivalExclusive?:boolean
}
export const platformTrain = {
  announcement:[6.2,7], departure:9, away:28, arrival:48,
} as const satisfies TrainSchedule
export const naksTrain = {
  announcement:[9.1,9.9], departure:11.2, away:30.20, arrival:46, arrivalExclusive:true,
} as const satisfies TrainSchedule

export function trainPhaseAt(time:number,schedule:TrainSchedule): TrainPhase {
  if (schedule.arrivalExclusive ? time > schedule.arrival : time >= schedule.arrival) return 'arriving'
  if (time >= schedule.away) return 'away'
  if (time >= schedule.departure) return 'departing'
  if (time >= schedule.announcement[0] && time < schedule.announcement[1]) return 'announcing'
  return 'stopped'
}
