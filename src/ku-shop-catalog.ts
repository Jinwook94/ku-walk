import {runWorker} from './worker-client'
import type {CampusWalks} from './ku-walk-worker'
import {distantPages} from './ku-shop-distance'
import {decodeSurface,fetchPack,shopRoot} from './ku-shop-pack'
import type {Transition} from './ku-shop-sources'

export type Sheet={ids:number[],far:string,farStart:number,bounds:[number,number,number],width:number,height:number,farBytes:number,file:string,start:number,sizes:number[]}
export type StreetBlock=[id:number,end:number,minX:number,minZ:number,maxX:number,maxZ:number]
export type ShopCatalog={
  blocks?:StreetBlock[]
  version:string
  paths:string
  signs:{file:string,width:number,height:number,rows:number}
  sheets:Sheet[]
  singles:{file:string,ids:number[],sizes:number[]}[]
  previews?:{file:string,level:3,raw:number,bytes:number}
  panes?:{file:string,level:2,sizes:number[]}
  seeds:[number,Transition][]
}
export const cellSize=32
export function cellAt(x:number,z:number) {
  return Math.floor(x/cellSize)+'_'+Math.floor(z/cellSize)
}

// Start this small script alongside the catalog. Waiting until the map
// tiles are in flight can queue the first walkers behind several MB of data.
function walkWorker(){
  if(!globalThis.Worker)return
  try{return new Worker(new URL('./ku-walk-worker.ts',import.meta.url),{type:'module'})}
  catch{return}
}

export type PreparedShops={
  walks:Promise<CampusWalks|null|undefined>,
  catalog:ShopCatalog,distant:ReturnType<typeof distantPages>,
  takeSigns:()=>Promise<{image:ImageBitmap,blob:Blob}|undefined>,dispose:()=>void,
}
type Preload={controller:AbortController,start:readonly number[],promise:Promise<PreparedShops|undefined>}
let preload:Preload|undefined

export function preloadShops(start:readonly number[]){
  const controller=new AbortController()
  preload={controller,start,promise:loadShops(controller.signal,start)}
}

export function prepareShops(signal:AbortSignal,start:readonly number[]){
  const entry=preload
  preload=undefined
  if(entry){
    if(!signal.aborted && start===entry.start){
      signal.addEventListener('abort',()=>entry.controller.abort(),{once:true})
      return entry.promise
    }
    entry.controller.abort()
    void entry.promise.then(shops=>shops?.dispose())
  }
  return loadShops(signal,start)
}

async function loadShops(signal:AbortSignal,start:readonly number[]):Promise<PreparedShops|undefined> {
  const version=import.meta.env.KU_SHOP_VERSION
  if(!version || typeof createImageBitmap!=='function')return
  let worker=walkWorker()
  // A script error can arrive before the catalog and its runWorker handlers.
  if(worker)worker.onerror=()=>{worker?.terminate();worker=undefined}
  try {
    // A slow or incomplete cache must never block entering the map.
    const deadline=AbortSignal.any([signal,AbortSignal.timeout(12000)])
    const response=await fetch(shopRoot+'index.json',{signal:deadline,cache:'no-cache'})
    if(!response.ok)return
    const catalog:ShopCatalog=await response.json()
    if(catalog.version!==version)return
    if(!catalog.sheets.length || !catalog.seeds.length || catalog.seeds.some(([id,values])=>
      !Number.isSafeInteger(id) || values.length!==4 || !values.every(Number.isSafeInteger)))return
    if(!catalog.sheets.every(s=>s.width>0 && s.height>0 && s.width<=1024 && s.height<=1024 &&
      s.ids.length===s.sizes.length && s.bounds.length===3 && s.bounds.every(Number.isFinite) &&
      s.sizes.every(n=>Number.isSafeInteger(n)&&n>0) && s.farBytes>0 && s.farStart>=0 && s.start>=0))return
    if(!catalog.singles?.every(c=>c.ids.length===c.sizes.length&&c.sizes.every(n=>Number.isSafeInteger(n)&&n>0)))return
    // Decode only if the renderer could not use the GPU-compressed sheet.
    let claimed=false
    const walks=worker && catalog.paths ?
      runWorker<CampusWalks>(worker,catalog.paths,deadline).then(data=>data??null,()=>undefined) :
      Promise.resolve(undefined)
    if(catalog.paths)worker=undefined // runWorker owns termination
    const distant=distantPages(catalog,start,signal)
    return {
      catalog,distant,walks,
      async takeSigns(){
        if(claimed)return
        claimed=true
        const blob=await fetchPack(catalog.signs.file,AbortSignal.any([signal,AbortSignal.timeout(6500)]))
        return {image:await decodeSurface(blob),blob}
      },
      dispose(){
        distant.dispose()
        claimed=true
      },
    }
  }catch(error) {
    if(!signal.aborted)console.warn('Using local shop artwork',error)
  }finally{worker?.terminate()}
}
