// Keep a short click independent of frame rate. A held pointer switches to
// continuous travel after the initial one-metre step.
export class FlightControls {
  private press?: {id:number,button:HTMLButtonElement,direction:number,started:number}
  private steps=0
  private readonly down:HTMLButtonElement
  private readonly up:HTMLButtonElement
  private readonly height:HTMLElement

  constructor(private readonly root:HTMLElement){
    this.down=root.querySelector<HTMLButtonElement>('[aria-keyshortcuts="Q"]')!
    this.up=root.querySelector<HTMLButtonElement>('[aria-keyshortcuts="E"]')!
    this.height=root.querySelector('bdi')!
    for(const [button,direction] of [[this.down,-1],[this.up,1]] as const){
      button.addEventListener('pointerdown',event=>{
        if(event.button!==0 || this.press || root.hidden)return
        // Keep Space available for flight after a mouse press. Tab focus
        // and native keyboard activation still work on both buttons.
        event.preventDefault()
        if(document.activeElement instanceof HTMLButtonElement)document.activeElement.blur()
        button.setPointerCapture(event.pointerId)
        this.press={id:event.pointerId,button,direction,started:performance.now()}
        this.steps+=direction
        button.toggleAttribute('data-pressed',true)
      })
      const release=(event:PointerEvent)=>{
        if(this.press?.id!==event.pointerId || this.press.button!==button)return
        this.press=undefined
        button.removeAttribute('data-pressed')
      }
      button.addEventListener('pointerup',release)
      button.addEventListener('pointercancel',release)
      button.addEventListener('lostpointercapture',release)
      button.addEventListener('click',event=>{
        // Native keyboard and assistive activation has no pointerdown.
        if(!event.detail && !root.hidden)this.steps+=direction
      })
    }
  }

  show(visible:boolean){
    this.clear()
    this.root.hidden=!visible
  }

  clear(){
    const press=this.press
    this.press=undefined
    if(press?.button.hasPointerCapture(press.id))press.button.releasePointerCapture(press.id)
    this.steps=0
    this.down.removeAttribute('data-pressed')
    this.up.removeAttribute('data-pressed')
  }

  update(metres:number){
    const label=Math.max(0,Math.round(metres))+' m'
    if(this.height.textContent!==label)this.height.textContent=label
  }

  read(axis:number,dt:number){
    const held=this.press && performance.now()-this.press.started>200 ? this.press.direction : 0
    const step=this.steps
    this.steps=0
    const active=axis || this.press?.direction || step
    this.down.toggleAttribute('data-pressed',active<0)
    this.up.toggleAttribute('data-pressed',active>0)
    return step+(axis || held)*31*dt
  }
}
