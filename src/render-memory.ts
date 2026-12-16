import {canWarmSurroundings,tabletView} from './render-capacity'

export const MiB=1024*1024

// Count only owned allocations. Decoded tiles and uploaded textures already
// contribute to GPU bytes. Compressed sources and pending work live on CPU.
export function createRenderMemory(gpuLimit:number,sourceLimit:number){
  let gpu=0,sources=0,reserved=0,peak=0,pressure=0,relief=0,denied=0,changes=0
  const ratio=()=>Math.max(gpu/gpuLimit,(sources+reserved)/sourceLimit)
  function sample(graphics:number,cpu:number){
    gpu=graphics
    sources=cpu
    peak=Math.max(peak,gpu+cpu+reserved)
    const load=ratio()
    const next=load>=1?2:load>=.88?1:0
    // Fast attack, slow recovery. Avoid a load/evict loop on the boundary.
    if(next>pressure){
      pressure=next
      changes++
      relief=0
    }else if(pressure && load<(pressure===2?.90:.77)){
      if(++relief>=90){pressure--;changes++;relief=0}
    }else relief=0
  }
  function reserve(bytes:number){
    if(bytes<=0 || !Number.isSafeInteger(bytes) || sources+reserved+bytes>sourceLimit){
      denied++
      return
    }
    reserved+=bytes
    let owned=true
    return ()=>{
      if(owned)reserved-=bytes
      owned=false
    }
  }
  return {
    sample,reserve,
    get level(){return pressure},
    get scale(){return pressure===2?.62:pressure===1?.81:1},
    get prefetch(){return pressure===0 && ratio()<.92},
    // Uploading a decoded bitmap frees its CPU copy. Soft pressure from
    // sources alone should not hold those uploads until the first pan.
    get canWarmTextures(){return pressure<2 && gpu<gpuLimit*.77},
    snapshot:()=>({gpu,sources,reserved,gpuLimit,sourceLimit,pressure,peak,changes,denied}),
  }
}

// One renderer per game. Fallback settings are conservative when navigator
// lacks a memory estimate, including WebKit on iOS.
function rendererBudget(){
  const desktop=canWarmSurroundings()
  return createRenderMemory((desktop?1280:tabletView()?416:368)*MiB,(desktop?320:128)*MiB)
}
export const renderMemory=/* @__PURE__ */ rendererBudget()
