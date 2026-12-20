import type { Mode } from './geo'
import { trackButton } from './features/analytics/page'

type HoldAction = 'accelerate' | 'brake' | 'rise' | 'descend' | 'up' | 'down' | 'left' | 'right'
type Capture = {id:number, target:HTMLElement}
type BrakeIntent = 'pending' | 'stop' | 'reverse'
type HoldPress = Capture & ({kind:'held'} | {kind:'brake'; intent:BrakeIntent})
type StickPress = Capture & {x:number;y:number;range:number;horizontal:number;forward:number}

export class TouchControls {
  private readonly pad: HTMLElement
  private readonly walkPace: HTMLButtonElement
  private readonly presses = new Map<HoldAction,HoldPress>()
  private drag?: StickPress
  private mode: Mode = 'drive'
  private steeringAmount = 0

  get usingStick() { return !!this.drag }

  get horizontal() {
    return this.drag?.horizontal ?? (Number(this.held('right')) - Number(this.held('left')))
  }
  get forward() {
    return this.drag?.forward ?? (Number(this.held('up')) - Number(this.held('down')))
  }

  steering(dt:number) {
    const target = this.horizontal
    const delta = target - this.steeringAmount
    const maxChange = dt * (target === 0 ? 13 : 6.5)
    this.steeringAmount += Math.sign(delta) * Math.min(Math.abs(delta),maxChange)
    return this.steeringAmount
  }
  get running() { return this.walkPace.hasAttribute('data-running') }

  constructor(private readonly root:HTMLElement,private readonly unlockAudio:()=>void) {
    this.pad = root.querySelector<HTMLElement>('.touch-pad')!
    this.walkPace = root.querySelector<HTMLButtonElement>('#walk-pace')!
    this.walkPace.addEventListener('click',event=>{
      if (this.mode !== 'walk') return
      this.walkPace.toggleAttribute('data-running')
      if (event.isTrusted) this.unlockAudio()
    })
    this.pad.addEventListener('pointerdown',event=>{
      if (event.button!==0 || this.drag) return
      this.drag = {
        id:event.pointerId,target:this.pad,x:event.clientX,y:event.clientY,
        range:this.pad.clientWidth*.34,horizontal:0,forward:0,
      }
      this.begin(event,this.drag)
    })
    this.pad.addEventListener('pointermove',event=>{
      const drag=this.drag
      if (!drag || drag.id!==event.pointerId) return
      const x=(event.clientX-drag.x)/drag.range
      const y=(drag.y-event.clientY)/drag.range
      const distance=Math.hypot(x,y)
      const strength=Math.max(0,(Math.min(distance,1)-.1)/.9)
      drag.horizontal=x*strength/Math.max(distance,.1)
      drag.forward=y*strength/Math.max(distance,.1)
      this.updatePad()
    })
    this.bindRelease(this.pad,event=>{
      if (this.drag?.id!==event.pointerId) return false
      this.drag=undefined
      this.updatePad()
      return true
    })
    for (const button of root.querySelectorAll<HTMLButtonElement>('[data-pedal], [data-direction]')) {
      const action=(button.dataset.pedal ?? button.dataset.direction) as HoldAction
      button.addEventListener('pointerdown',event=>{
        if (event.button!==0 || this.presses.has(action)) return
        const capture:HoldPress = action === 'brake'
          ? {id:event.pointerId,target:button,kind:'brake',intent:'pending'}
          : {id:event.pointerId,target:button,kind:'held'}
        this.presses.set(action,capture)
        trackButton(button)
        this.begin(event,capture)
      })
      this.bindRelease(button,event=>{
        if (this.presses.get(action)?.id!==event.pointerId) return false
        this.presses.delete(action)
        button.removeAttribute('data-pressed')
        return true
      })
    }
  }

  setMode(mode:Mode) {
    if (mode !== 'walk') this.walkPace.removeAttribute('data-running')
    this.mode=mode
    this.root.dataset.inputMode=mode
  }

  held(action:HoldAction) {
    return this.presses.has(action)
  }

  brakeIntent(speed:number,accelerating:boolean) {
    const press = this.presses.get('brake')
    if (press?.kind !== 'brake') return 'released'
    // Sample speed once for each physical press, even if two presses happen between frames.
    if (press.intent === 'pending') press.intent = speed <= .35 && !accelerating ? 'reverse' : 'stop'
    return press.intent
  }

  snapshot() {
    const brake = this.presses.get('brake')
    return { stick:this.drag ? 'held' : 'idle', brake:brake?.kind === 'brake' ? brake.intent : 'released' }
  }

  clear() {
    const captures:Capture[]=Array.from(this.presses.values())
    if (this.drag) captures.push(this.drag)
    this.presses.clear()
    this.steeringAmount = 0
    this.drag=undefined
    this.updatePad()
    for (const {id,target} of captures) {
      target.removeAttribute('data-pressed')
      if (target.hasPointerCapture(id)) target.releasePointerCapture(id)
    }
  }

  private begin(event:PointerEvent,{id,target}:Capture) {
    event.preventDefault()
    target.setPointerCapture(id)
    target.setAttribute('data-pressed','')
    if (event.isTrusted && event.pointerType==='mouse') this.unlockAudio()
  }

  private bindRelease(target:HTMLElement,release:(event:PointerEvent)=>boolean) {
    target.addEventListener('pointerup',event=>{
      if (release(event) && event.isTrusted) this.unlockAudio()
    })
    target.addEventListener('pointercancel',release)
    target.addEventListener('lostpointercapture',release)
  }

  private updatePad() {
    const range=this.drag?.range ?? 0
    this.pad.toggleAttribute('data-pressed',Boolean(this.drag))
    this.pad.style.setProperty('--stick-x',this.horizontal*range+'px')
    this.pad.style.setProperty('--stick-y',-this.forward*range+'px')
  }
}
