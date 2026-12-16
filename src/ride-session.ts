import type { Region } from './geo'

type RegionTarget = { region: Region; observation: string }
type RegionRequest = RegionTarget & { controller: AbortController }

type RegionState =
  | { kind: 'idle' }
  | { kind: 'loading'; active?: Region; request: RegionRequest }
  | { kind: 'ready'; active: Region }
  | { kind: 'failed'; active?: Region; target: RegionTarget }

type GraphicsState = 'starting' | 'ready' | 'recovering' | 'unavailable'

export class RideSession {
  private regionState: RegionState = { kind:'idle' }
  private graphicsState: GraphicsState = 'starting'

  get active() { return 'active' in this.regionState ? this.regionState.active : undefined }
  get pending() { return this.regionState.kind === 'loading' ? this.regionState.request : undefined }
  get failedTarget() { return this.regionState.kind === 'failed' ? this.regionState.target : undefined }
  get selected() { return this.pending?.region ?? this.active }
  get canRender() { return this.graphicsState === 'ready' }

  get overlay() {
    if (this.graphicsState === 'unavailable') return { kind:'graphics-unavailable' } as const
    if (this.graphicsState === 'recovering') return { kind:'graphics-recovery' } as const
    if (this.regionState.kind === 'failed') return { kind:'region-failed', region:this.regionState.target.region } as const
    if (this.regionState.kind === 'loading') return { kind:'region-loading', region:this.regionState.request.region } as const
    if (this.regionState.kind === 'ready') return { kind:'hidden' } as const
    return { kind:'initial' } as const
  }

  startRegion(region: Region, observation: string): RegionRequest {
    const previous = this.pending
    const request = { region, observation, controller:new AbortController() }
    this.regionState = { kind:'loading', active:this.active, request }
    previous?.controller.abort()
    return request
  }

  isCurrent(request: RegionRequest) { return this.pending === request }

  finishRegion(request: RegionRequest) {
    if (this.isCurrent(request)) this.regionState = { kind:'ready', active:request.region }
  }

  failRegion(request: RegionRequest) {
    if (!this.isCurrent(request)) return
    const { region, observation } = request
    this.regionState = { kind:'failed', active:this.active, target:{region,observation} }
  }

  useActiveRegion() {
    const active = this.active
    if (active && !this.pending) this.regionState = { kind:'ready', active }
  }

  graphicsStarted() {
    if (this.graphicsState === 'starting') this.graphicsState = 'ready'
  }

  graphicsFailed() {
    if (this.graphicsState === 'starting') this.graphicsState = 'unavailable'
  }

  contextLost() {
    if (this.graphicsState === 'ready') this.graphicsState = 'recovering'
  }

  contextRestored() {
    if (this.graphicsState === 'recovering') this.graphicsState = 'ready'
  }

  snapshot() {
    return { region:this.regionState.kind, graphics:this.graphicsState, overlay:this.overlay.kind }
  }
}
