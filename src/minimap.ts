import { limit, type Mode, type WorldData } from './geo'
import { drawMap, fitMap, floorMap, sizeMap, worldMap, type MapCamera, type MapFloor,
  type MapLandmark, type MapPlayer, type MapPosition } from './map-drawing'
import { onLocaleChange, t } from './i18n'
import { localizePlace } from './i18n/places'

type MapControls = {
  dialog:HTMLDialogElement
  canvas:HTMLCanvasElement
  title:HTMLElement
  legend:HTMLElement
  buttons:HTMLButtonElement[]
}

export class Minimap {
  private world?: ReturnType<typeof worldMap>
  private interior?: ReturnType<typeof floorMap>
  private player:MapPlayer & {speed:number,mode:Mode} = {x:0,z:0,heading:0,speed:0,mode:'walk'}
  private miniCamera?: MapCamera
  private mapCamera?: MapCamera
  private mapTitle = ''
  private readonly pointers = new Map<number,MapPosition>()
  private needsMiniDraw = true
  private lastMiniHeading = 0

  constructor(private readonly canvas:HTMLCanvasElement, private readonly controls:MapControls) {
    new ResizeObserver(() => {
      this.needsMiniDraw = true
      this.drawMini()
    }).observe(canvas)
    new ResizeObserver(() => this.drawFull()).observe(controls.canvas)
    this.bindFullMap()
    onLocaleChange(()=>{
      this.updateAccessibleName()
      this.needsMiniDraw = true
      this.drawMini()
      if (this.controls.dialog.open) {
        this.updateFullTitle()
        this.drawFull()
      }
    })
  }

  private get map() { return this.interior ?? this.world }
  get gesturePhase() {
    if (!this.controls.dialog.open) return 'closed'
    return this.pointers.size === 2 ? 'pinch' : this.pointers.size === 1 ? 'pan' : 'idle'
  }

  setWorld(data:WorldData, landmarks:MapLandmark[], title:string) {
    this.world = worldMap(data,landmarks)
    this.mapTitle = title
    this.invalidateMini()
  }

  setMetro(room?:MapFloor) {
    this.interior = room ? floorMap(room) : undefined
    this.updateAccessibleName()
    this.invalidateMini()
  }

  private updateAccessibleName() {
    this.canvas.setAttribute('aria-label',t(this.interior ? 'indoorMinimap' : 'minimap'))
  }

  private invalidateMini() {
    this.needsMiniDraw = true
    this.miniCamera = undefined
    if (this.controls.dialog.open) this.prepareFullMap()
  }

  draw(x:number,z:number,heading:number,speed:number,mode:Mode) {
    this.player = {x,z,heading,speed,mode}
    this.drawMini()
  }

  private drawMini() {
    const scene = this.map
    const {clientWidth:width,clientHeight:height} = this.canvas
    if (!scene || !width || !height) return
    const {x,z,heading,speed,mode} = this.player
    const range = mode==='walk' ? 295 : mode==='fly' ? 1050 : 390+Math.min(Math.abs(speed),70)*5.5
    const desiredScale = Math.min(width,242)/range
    const current = this.miniCamera
    const smoothScale = !current || Math.abs(current.scale-desiredScale)<.004
      ? desiredScale : current.scale+(desiredScale-current.scale)*.32
    const target = scene.floor ? fitMap(scene.bounds,width,height,25) : {x,z,scale:smoothScale}
    if (current && !this.needsMiniDraw && Math.abs(heading-this.lastMiniHeading)<.012 &&
        Math.hypot(x-current.x,z-current.z)*target.scale<.45 &&
        Math.abs(target.scale-current.scale)<.001 && !scene.floor) return
    drawMap(sizeMap(this.canvas,width,height),width,height,scene,target,this.player)
    this.miniCamera = target
    this.lastMiniHeading = heading
    this.needsMiniDraw = false
  }

  open() {
    const {dialog} = this.controls
    if (!this.map || dialog.open) return false
    dialog.showModal()
    this.prepareFullMap()
    return true
  }

  private prepareFullMap() {
    const scene = this.map
    if (!scene) return
    this.updateFullTitle()
    this.controls.legend.classList.toggle('floor-legend',Boolean(scene.floor))
    this.fit()
  }

  private updateFullTitle() {
    const floor = this.map?.floor
    this.controls.title.textContent = floor ? t('floorMap',{floor}) : t('regionMap',{place:localizePlace(this.mapTitle)})
  }

  private fit() {
    const scene = this.map
    const {clientWidth:width,clientHeight:height} = this.controls.canvas
    if (!scene || !width || !height) return
    this.mapCamera = fitMap(scene.bounds,width,height,scene.floor?42:24)
    this.drawFull()
  }

  private recenter() {
    const scene = this.map
    const {clientWidth:width,clientHeight:height} = this.controls.canvas
    if (!scene || !width || !height) return
    const {x,z} = this.player
    const scale = fitMap(scene.bounds,width,height,scene.floor?42:24).scale
    this.mapCamera = {x,z,scale:scene.floor?scale*1.65:Math.max(scale,Math.min(width,height)/590)}
    this.drawFull()
  }

  private drawFull() {
    const scene = this.map
    const {canvas,dialog,buttons} = this.controls
    const {clientWidth:width,clientHeight:height} = canvas
    const camera = this.mapCamera
    if (!dialog.open || !scene || !camera || !width || !height) return
    const fit = fitMap(scene.bounds,width,height,scene.floor?42:24).scale
    camera.scale = limit(camera.scale,fit,Math.max(fit,scene.floor?fit*5:3))
    camera.x = limit(camera.x,scene.bounds[0],scene.bounds[2])
    camera.z = limit(camera.z,scene.bounds[1],scene.bounds[3])
    drawMap(sizeMap(canvas,width,height),width,height,scene,camera,this.player,true)
    buttons.find(button=>button.dataset.mapAction==='zoom-in')!.disabled = camera.scale>=Math.max(fit,scene.floor?fit*5:3)
    buttons.find(button=>button.dataset.mapAction==='zoom-out')!.disabled = camera.scale<=fit
  }

  private pan(dx:number,dy:number) {
    const camera = this.mapCamera
    if (!camera) return
    camera.x -= dx/camera.scale
    camera.z -= dy/camera.scale
  }

  private zoom(factor:number,point?:MapPosition) {
    const scene = this.map, camera = this.mapCamera
    const {clientWidth:width,clientHeight:height} = this.controls.canvas
    if (!scene || !camera || !width || !height) return
    const fit = fitMap(scene.bounds,width,height,scene.floor?42:24).scale
    const scale = limit(camera.scale*factor,fit,Math.max(fit,scene.floor?fit*5:3))
    if (point) {
      const delta=1/camera.scale-1/scale
      camera.x += (point.x-width/2)*delta
      camera.z += (point.z-height/2)*delta
    }
    camera.scale=scale
  }

  private bindFullMap() {
    const {canvas,dialog,buttons} = this.controls
    const at = (event:MouseEvent) => {
      const rect=canvas.getBoundingClientRect()
      return {x:event.clientX-rect.left,z:event.clientY-rect.top}
    }
    for (const button of buttons) button.addEventListener('click',()=>{
      switch (button.dataset.mapAction) {
        case 'fit': this.fit(); return
        case 'center': this.recenter(); return
        case 'zoom-in': this.zoom(1.32); break
        case 'zoom-out': this.zoom(1/1.32); break
      }
      this.drawFull()
    })
    canvas.addEventListener('wheel',event=>{
      event.preventDefault()
      const multiplier=event.deltaMode===1 ? 16 : event.deltaMode===2 ? canvas.clientHeight : 1
      this.zoom(Math.exp(-limit(event.deltaY*multiplier,-220,220)*.0025),at(event))
      this.drawFull()
    },{passive:false})
    canvas.addEventListener('pointerdown',event=>{
      if (event.button !== 0 || this.gesturePhase === 'pinch' || this.gesturePhase === 'closed') return
      this.pointers.set(event.pointerId,at(event))
      canvas.setPointerCapture(event.pointerId)
      canvas.classList.add('dragging')
    })
    canvas.addEventListener('pointermove',event=>{
      const previous=this.pointers.get(event.pointerId)
      if (!previous) return
      const current=at(event)
      const other=Array.from(this.pointers.entries()).find(([id])=>id!==event.pointerId)?.[1]
      this.pointers.set(event.pointerId,current)
      if (this.gesturePhase === 'pinch' && other) {
        const oldDistance=Math.hypot(previous.x-other.x,previous.z-other.z)
        const newDistance=Math.hypot(current.x-other.x,current.z-other.z)
        this.pan((current.x-previous.x)/2,(current.z-previous.z)/2)
        if (oldDistance>4 && newDistance>4) {
          this.zoom(newDistance/oldDistance,{x:(current.x+other.x)/2,z:(current.z+other.z)/2})
        }
      } else {
        this.pan(current.x-previous.x,current.z-previous.z)
      }
      this.drawFull()
    })
    const end = (event:PointerEvent) => {
      this.pointers.delete(event.pointerId)
      if (!this.pointers.size) canvas.classList.remove('dragging')
    }
    for (const type of ['pointerup','pointercancel','lostpointercapture'] as const) canvas.addEventListener(type,end)
    dialog.addEventListener('close',()=>{
      const ids = Array.from(this.pointers.keys())
      this.pointers.clear()
      canvas.classList.remove('dragging')
      for (const id of ids) {
        if (canvas.hasPointerCapture(id)) canvas.releasePointerCapture(id)
      }
    })
    dialog.addEventListener('keydown',event=>{
      if (event.ctrlKey || event.metaKey || event.altKey) return
      switch (event.key) {
        case 'ArrowLeft': this.pan(44,0); break
        case 'ArrowRight': this.pan(-44,0); break
        case 'ArrowUp': this.pan(0,44); break
        case 'ArrowDown': this.pan(0,-44); break
        case '+': case '=': this.zoom(1.32); break
        case '-': this.zoom(1/1.32); break
        case 'Home': this.recenter(); break
        default: return
      }
      event.preventDefault()
      this.drawFull()
    })
  }
}
