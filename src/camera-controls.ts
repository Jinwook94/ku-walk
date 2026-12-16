const minZoom = .65
const maxZoom = 2
const zoomStep = 1.18

type Pointer = {id:number,x:number,y:number,type:string}
type CameraGesture =
  | { kind:'idle' }
  | { kind:'pending' | 'drag' | 'after-pinch'; pointer:Pointer }
  | { kind:'pinch'; first:Pointer; second:Pointer }

export class CameraControls {
  private gesture:CameraGesture = {kind:'idle'}
  private targetZoom = 1
  private readonly zoomOut: HTMLButtonElement
  private readonly zoomIn: HTMLButtonElement

  constructor(
    private readonly canvas:HTMLCanvasElement,
    buttons:HTMLElement,
    look:(dx:number,dy:number)=>void,
    unlockAudio:()=>void,
  ) {
    this.zoomOut = buttons.querySelector<HTMLButtonElement>('[data-camera-zoom="out"]')!
    this.zoomIn = buttons.querySelector<HTMLButtonElement>('[data-camera-zoom="in"]')!
    this.zoomOut.addEventListener('click',()=>this.setZoom(this.zoom/zoomStep))
    this.zoomIn.addEventListener('click',()=>this.setZoom(this.zoom*zoomStep))

    canvas.addEventListener('wheel',event=>{
      const unit=event.deltaMode===WheelEvent.DOM_DELTA_LINE ? 16 :
        event.deltaMode===WheelEvent.DOM_DELTA_PAGE ? canvas.clientHeight : 1
      const movement=Math.max(-180,Math.min(180,event.deltaY*unit))
      if (!movement) return
      event.preventDefault()
      this.setZoom(this.zoom*Math.exp(-movement*.0022))
    },{passive:false})

    canvas.addEventListener('pointerdown',event=>{
      if (event.button!==0) return
      const gesture = this.gesture
      const pointer = {id:event.pointerId,x:event.clientX,y:event.clientY,type:event.pointerType}
      if (gesture.kind === 'pinch') return
      if (gesture.kind === 'idle') this.gesture = {kind:'pending',pointer}
      else {
        const first = gesture.pointer
        if (first.id === pointer.id || first.type !== 'touch' || pointer.type !== 'touch') return
        this.gesture = {kind:'pinch',first,second:pointer}
      }
      canvas.setPointerCapture(pointer.id)
      if (event.isTrusted && pointer.type==='mouse') unlockAudio()
    })
    canvas.addEventListener('pointermove',event=>{
      const gesture = this.gesture
      if (gesture.kind === 'idle') return
      const {pointerId:id,clientX:x,clientY:y}=event
      if (gesture.kind === 'pinch') {
        const {first,second} = gesture
        const pointer = first.id === id ? first : second.id === id ? second : undefined
        if (!pointer) return
        const other = pointer === first ? second : first
        const previousDistance=Math.max(16,Math.hypot(pointer.x-other.x,pointer.y-other.y))
        const distance=Math.max(16,Math.hypot(x-other.x,y-other.y))
        this.setZoom(this.zoom*distance/previousDistance)
        Object.assign(pointer,{x,y})
        return
      }
      const {pointer} = gesture
      if (pointer.id !== id) return
      const dx=x-pointer.x, dy=y-pointer.y
      if (gesture.kind !== 'after-pinch') {
        if (pointer.type==='touch' && gesture.kind === 'pending' && Math.hypot(dx,dy)<4) return
        this.gesture = {kind:'drag',pointer}
        look(dx,dy)
      }
      Object.assign(pointer,{x,y})
    })
    const release=(event:PointerEvent)=>{
      const gesture = this.gesture
      if (gesture.kind === 'idle') return
      if (gesture.kind === 'pinch') {
        const {first,second} = gesture
        const remaining = first.id === event.pointerId ? second : second.id === event.pointerId ? first : undefined
        if (!remaining) return
        // The remaining finger can pinch again, but cannot rotate the camera.
        this.gesture = {kind:'after-pinch',pointer:remaining}
      } else {
        if (gesture.pointer.id !== event.pointerId) return
        this.gesture = {kind:'idle'}
      }
      if (event.type==='pointerup' && event.isTrusted && event.pointerType!=='mouse') unlockAudio()
    }
    for (const type of ['pointerup','pointercancel','lostpointercapture'] as const) canvas.addEventListener(type,release)
  }

  get zoom() { return this.targetZoom }
  get phase() { return this.gesture.kind }

  shortcut(key:string) {
    switch (key) {
      case '+': case '=': this.setZoom(this.zoom*zoomStep); return true
      case '-': this.setZoom(this.zoom/zoomStep); return true
      default: return false
    }
  }

  clearPointers() {
    const gesture = this.gesture
    this.gesture = {kind:'idle'}
    if (gesture.kind === 'idle') return
    const pointers = gesture.kind === 'pinch' ? [gesture.first,gesture.second] : [gesture.pointer]
    for (const {id} of pointers) {
      if (this.canvas.hasPointerCapture(id)) this.canvas.releasePointerCapture(id)
    }
  }

  setZoom(value:number) {
    if (!Number.isFinite(value)) return
    const zoom=Math.max(minZoom,Math.min(maxZoom,value))
    if (zoom===this.targetZoom) return
    this.targetZoom=zoom
    this.zoomOut.disabled=zoom===minZoom
    this.zoomIn.disabled=zoom===maxZoom
  }
}
