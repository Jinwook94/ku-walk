import {CanvasTexture, SRGBColorSpace, type Group, type Texture} from 'three'

// The same LCG is used for painted pixels and for furniture. Replaying a
// recorded transition keeps geometry identical when a draw is skipped.
export type Transition=[width:number,height:number,start:number,end:number]
export type Source={id:number,transition:Transition,draw:()=>HTMLCanvasElement}
export const sources=new WeakMap<Texture,Source>()
type Run={index:number,transitions?:Map<number,Transition>}
const runs=new WeakMap<Group,Run>()
export function beginShopRun(world:Group,transitions?:Map<number,Transition>,index=0) {
  const run={index,transitions}
  runs.set(world,run)
  return run
}

export function shopPainter(world:Group) {
  const run=runs.get(world)
  let seed=138
  const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
  function paint(w:number,h:number,density:number,draw:(c:CanvasRenderingContext2D)=>void) {
    const width=Math.min(3072,Math.ceil(density*w)),height=Math.max(32,Math.round(width*h/w))
    const id=run ? run.index++ : -1
    const saved=run?.transitions?.get(id),start=seed
    function render() {
      const canvas=document.createElement('canvas')
      canvas.width=width
      canvas.height=height
      const ctx=canvas.getContext('2d')!
      ctx.scale(width/w,height/h)
      draw(ctx)
      return canvas
    }
    const skip=saved && saved[0]===width && saved[1]===height && saved[2]===start
    // An empty transition map means a runtime cache miss. Run the painter to
    // advance its seed, then immediately free the backing store. The offline
    // baker (no transition map) still needs every original canvas.
    let image=skip ? undefined : render()
    if(image && run?.transitions){image.width=0;image=undefined}
    const map=new CanvasTexture(image)
    if(skip) seed=saved[3]
    map.colorSpace=SRGBColorSpace
    map.anisotropy=8
    if(run) sources.set(map,{id,transition:[width,height,start,seed],draw(){
      const current=seed
      seed=start
      try {return render()} finally {seed=current}
    }})
    return map
  }
  return {random,paint}
}
