import type { LiftRoute } from './metro-lift-layout'
import type { LiftPhase } from './transit-phases'

export type MetroEntry = { x:number; z:number; angle:number }
type Surface<Pose> = { pose:Pose; subtitle:string; place?:string }
type RoomPosition<Room,Pose> = { kind:'room'; room:Room; entry?:MetroEntry; surface:Surface<Pose> }
type StationPosition<Room,Pose> = { kind:'street' } | RoomPosition<Room,Pose>
type LiftRide<Room,Cab> = {
  cab:Cab; route:LiftRoute; destination?:Room; elapsed:number; phase:LiftPhase; motor:number; doors:boolean
}
type Position<Room,Cab,Pose> = StationPosition<Room,Pose> | {
  kind:'lift'; origin?:RoomPosition<Room,Pose>; ride:LiftRide<Room,Cab>; surface:Surface<Pose>
}
type PassageKind = 'entrance' | 'stairs' | 'lift'
type PassageRequest = { kind:PassageKind }
type PassageState =
  | {kind:'idle'}
  | {kind:'loading'; request:PassageRequest}
  | {kind:'failed'; action:PassageKind}

export class MetroNavigation<Room,Cab,Pose> {
  private position: Position<Room,Cab,Pose> = { kind:'street' }
  private passage: PassageState = {kind:'idle'}

  get room() {
    if (this.position.kind === 'lift') return this.position.origin?.room
    return this.position.kind === 'room' ? this.position.room : undefined
  }
  get entry() { return this.position.kind === 'room' ? this.position.entry : undefined }
  get ride() { return this.position.kind === 'lift' ? this.position.ride : undefined }
  get pending() { return this.passage.kind === 'loading' ? this.passage.request.kind : undefined }
  get busy() { return this.passage.kind === 'loading' }
  get failed() { return this.passage.kind === 'failed' ? this.passage.action : undefined }

  begin(kind: PassageKind): PassageRequest | undefined {
    if (this.busy || this.position.kind === 'lift') return
    if (kind === 'entrance' && this.position.kind !== 'street') return
    if (kind === 'stairs' && this.position.kind !== 'room') return
    const request = {kind}
    this.passage = {kind:'loading',request}
    return request
  }

  isCurrent(request: PassageRequest) {
    return this.passage.kind === 'loading' && this.passage.request === request
  }

  finish(request: PassageRequest) {
    if (this.isCurrent(request)) this.cancelPassage()
  }

  fail(request: PassageRequest) {
    if (this.isCurrent(request)) this.passage = {kind:'failed',action:request.kind}
  }

  enter(room: Room, entry: MetroEntry | undefined, surface: Surface<Pose>) {
    if (this.position.kind === 'street') this.position = { kind:'room', room, entry, surface }
  }

  move(room: Room, entry: MetroEntry) {
    if (this.position.kind === 'room') {
      this.position = { ...this.position, room, entry }
    }
  }

  board(ride: LiftRide<Room,Cab>, surface: Surface<Pose>) {
    if (this.position.kind === 'lift') return
    this.position = this.position.kind === 'room'
      ? { kind:'lift', ride, origin:this.position, surface:this.position.surface }
      : { kind:'lift', ride, surface }
  }

  arrive(room: Room, entry: MetroEntry) {
    if (this.position.kind === 'lift') {
      this.position = { kind:'room', room, entry, surface:this.position.surface }
    }
  }

  cancelPassage() { this.passage = {kind:'idle'} }

  leave() {
    this.cancelPassage()
    if (this.position.kind === 'street') return
    const previous = this.position
    this.position = { kind:'street' }
    return previous
  }

  snapshot() {
    return { position:this.position.kind, passage:this.pending ?? this.passage.kind,
      failedPassage:this.failed }
  }
}
