import {shopPreviews} from './ku-shop-previews'
import {decodeSurface,fetchPack} from './ku-shop-pack'
import type {ShopCatalog,Sheet} from './ku-shop-catalog'
import {canPrefetchSurroundings,canPrimeTablet} from './render-capacity'
import type {PaneRequest} from './ku-pane-worker'

type Page={sheet:Sheet,level:number,image?:ImageBitmap,seen:number,bytes:number}
type Pack={pages:Page[],priority:number,loading:boolean,failed:boolean}

function primePanes({panes,singles,seeds}:ShopCatalog,signal:AbortSignal,reduce:boolean){
  if(!panes || panes.level!==2 || !globalThis.Worker || signal.aborted)return
  const {file,sizes}=panes,ids=singles.flatMap(c=>c.ids)
  if(!Array.isArray(sizes) || sizes.length!==ids.length || sizes.some(n=>!Number.isSafeInteger(n)||n<=0) ||
    sizes.reduce((n,size)=>n+size,0)>8*1024*1024)return
  const dims=new Map(seeds)
  const dimensions=ids.map(id=>dims.get(id)?.slice(0,2).map(n=>Math.max(1,n>>(reduce?3:2)))??[])
  if(dimensions.some(d=>!d.length)||dimensions.reduce((n,[w,h])=>n+4*w*h,0)>(reduce?12:56)*1024*1024)return
  let ready:Map<number,ImageBitmap>|undefined
  try {
    const worker=new Worker(new URL('./ku-pane-worker.ts',import.meta.url),{type:'module'})
    const stop=()=>worker.terminate()
    signal.addEventListener('abort',()=>{
      stop()
      for(const image of ready?.values()??[])image.close()
      ready=undefined
    },{once:true})
    worker.onerror=worker.onmessageerror=stop
    worker.onmessage=({data}:MessageEvent<ImageBitmap[]|null>)=>{
      stop()
      if(!data)return
      if(signal.aborted){for(const image of data)image.close();return}
      ready=new Map(ids.map((id,i)=>[id,data[i]]))
    }
    worker.postMessage({file,sizes,dimensions,reduce} satisfies PaneRequest)
    return ()=>{const result=ready;ready=undefined;return result}
  } catch {return}
}

// Only the manifest blocks scene assembly. Prime the starting view in parallel
// with mesh generation. Later views can always use the original atlas painter.
export function distantPages(catalog:ShopCatalog,start:readonly number[],signal:AbortSignal) {
  const packs=new Map<string,Pack>()
  const pages:Page[]=catalog.sheets.map(sheet=>{
    const page={sheet,level:0,seen:-Infinity,bytes:sheet.width*sheet.height*4}
    let pack=packs.get(sheet.far)
    if(!pack)packs.set(sheet.far,pack={pages:[],loading:false,failed:false,priority:Infinity})
    pack.pages.push(page)
    return page
  })
  // A rapid pan can expose most of a street at once. On capable desktops
  // decode the small distant sheets during startup, with separate limits on
  // transfer and unpacked size. Close-up panels stay demand loaded.
  const panorama=canPrefetchSurroundings() &&
    pages.reduce((n,p)=>n+p.bytes,0)<=176*1024*1024 &&
    pages.reduce((n,p)=>n+p.sheet.farBytes,0)<=12*1024*1024
  // A quarter-size copy of each sheet fits into the existing 16 MiB
  // staging pool. It is only consumed when the projected texel bound allows.
  const tablet=canPrimeTablet()
  const previews=tablet && !catalog.previews && pages.reduce((n,p)=>n+p.bytes/16,0)<=12*1024*1024 &&
    pages.reduce((n,p)=>n+p.sheet.farBytes,0)<=12*1024*1024
  const budget=(panorama?64:16)*1024*1024
  const concurrency=panorama?12:3
  let bytes=0,active=0,downloaded=0,failures=0,frame=0
  const stop=new AbortController()
  const lifetime=AbortSignal.any([signal,stop.signal])
  // One small image set covers a full turn. Let the first street and its
  // people use the connection before requesting every distant storefront.
  const quick=tablet||panorama?shopPreviews(catalog,lifetime):undefined
  let takePanes=previews || (panorama && !quick) ? primePanes(catalog,lifetime,previews) : undefined
  function release(page:Page){
    if(!page.image)return
    bytes-=page.bytes
    page.image.close()
    page.image=undefined
  }
  async function load(pack:Pack){
    pack.loading=true
    active++
    try {
      const deadline=AbortSignal.any([lifetime,AbortSignal.timeout(12000)])
      const blob=await fetchPack(pack.pages[0].sheet.far,deadline)
      downloaded+=blob.size
      if(blob.size!==pack.pages.reduce((n,p)=>n+p.sheet.farBytes,0))throw Error('Incomplete distant cell')
      async function read(page:Page){
        if(page.image||page.seen<frame-2)return
        const {farStart,farBytes,width,height}=page.sheet
        const source=blob.slice(farStart,farStart+farBytes,'image/webp')
        const level=page.level
        const image=level ? await createImageBitmap(source,{imageOrientation:'flipY',premultiplyAlpha:'none',
          colorSpaceConversion:'none',resizeWidth:width>>level,resizeHeight:height>>level,resizeQuality:'high'}) :
          await decodeSurface(source)
        if(lifetime.aborted||page.seen<frame-2||level>page.level){image.close();return}
        if(image.width!==(width>>level)||image.height!==(height>>level)){image.close();throw Error('Invalid sheet size')}
        page.image=image
        page.level=level
        page.bytes=image.width*image.height*4
        bytes+=page.bytes
      }
      if(panorama)await Promise.all(pack.pages.map(read))
      else for(const page of pack.pages)await read(page)
    } catch(error) {
      if(!lifetime.aborted){
        pack.failed=true
        failures++
        console.warn('Drawing distant shop cell locally',error)
      }
    } finally {
      pack.loading=false
      active--
      pump()
    }
  }
  function pump(){
    if(lifetime.aborted||active>=concurrency)return
    const pending=[...packs.values()].filter(p=>!p.loading&&!p.failed&&p.priority<Infinity)
    for(const pack of pending.sort((a,b)=>a.priority-b.priority)){
      pack.priority=Infinity
      void load(pack)
      if(active===concurrency)break
    }
  }
  function request(i:number,distance:number,level=0) {
    const page=pages[i]
    page.seen=frame
    if(page.image && page.level>level)release(page)
    if(!page.image) {
      page.level=level
      const pack=packs.get(page.sheet.far)!
      if(!pack.loading)pack.priority=Math.min(pack.priority,distance)
    }
  }
  const [x,z,yaw]=start,dx=Math.sin(yaw),dz=Math.cos(yaw)
  const cone=Math.atan((innerWidth/innerHeight)*.61)+.10
  const slope=Math.tan(cone),padding=1/Math.cos(cone)
  if(!quick)for(const [i,{sheet:{bounds:[u,v,r]}}] of pages.entries()) {
    const distance=Math.hypot(u-x,v-z)
    const forward=(u-x)*dx+(v-z)*dz
    if(previews && distance>r+65 && pages[i].sheet.width>=32 && pages[i].sheet.height>=32)request(i,distance,2)
    else if(forward>=-r && Math.abs((u-x)*dz-(v-z)*dx)<=forward*slope+padding*r)request(i,distance)
    else if(panorama)request(i,distance+10000)
    else if(previews && pages[i].sheet.width>=32 && pages[i].sheet.height>=32)request(i,distance+10000,2)
  }
  pump()
  return {
    panorama,previews,quick,
    paneLevel:previews?3:2,
    takePanes:()=>takePanes?.(),
    begin(relocated=false){
      if(!frame && panorama && quick)takePanes=primePanes(catalog,lifetime,false)
      frame++
      if(quick && !quick.bytes && !quick.failed)void quick.start()
      if(relocated)for(const page of pages)if(!previews||page.level!==2)release(page)
      for(const pack of packs.values())pack.priority=Infinity
    },
    suspend(){
      quick?.suspend()
      for(const pack of packs.values())pack.priority=Infinity
      for(const page of pages){page.seen=-Infinity;release(page)}
    },
    request,
    failed(i:number){return packs.get(pages[i].sheet.far)!.failed},
    take(i:number,level=0){
      const page=pages[i],image=page.image
      if(!image || level<page.level)return
      bytes-=page.bytes
      page.image=undefined
      return {image,level:page.level}
    },
    finish(){
      for(const page of pages)if(page.image && frame-page.seen>2 && (bytes>budget||frame-page.seen>90))release(page)
      pump()
    },
    get bytes(){return bytes+(quick?.bytes??0)},
    stats:()=>({bytes,active,downloaded,failures,previewBytes:quick?.bytes,previewUses:quick?.uses,previewFailed:quick?.failed}),
    dispose(){stop.abort();for(const page of pages)release(page)},
  }
}
