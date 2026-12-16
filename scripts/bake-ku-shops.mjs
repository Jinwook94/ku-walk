import {closeRenderBrowser} from './close-render-browser.mjs'
import {createHash} from 'node:crypto'
import {gzipSync} from 'node:zlib'
import sharp from 'sharp'
import {mkdir,readdir,readFile,writeFile,rename,rm,mkdtemp} from 'node:fs/promises'
import {fileURLToPath} from 'node:url'
import {join} from 'node:path'
import {chromium} from 'playwright'
import {createServer} from 'vite'
import {shopVersion} from './ku-shop-version.mjs'

const root=fileURLToPath(new URL('../',import.meta.url))
const version=shopVersion(root)
const output=join(root,'public/ku-shops')
const digest=b=>createHash('sha256').update(b).digest('hex').slice(0,24)+'.bin'
const packs=data=>new Set([data.paths,data.previews?.file,data.signs.file,data.panes.file,...data.singles.map(s=>s.file),...data.sheets.flatMap(s=>[s.far,s.file])].filter(Boolean))

// Preserve each pane's alpha, UVs and independent mip chain. Packing one
// smaller level together lets a desktop turn reveal hundreds of distant
// windows without downloading the corresponding close-up cells.
async function packPanes(catalog,staging){
  const dimensions=new Map(catalog.seeds),images=[],level=2
  for(const {file,ids,sizes} of catalog.singles){
    const data=await readFile(join(staging,file))
    let offset=0
    const batch=ids.map((id,i)=>{
      const [w,h]=dimensions.get(id)
      const start=offset
      offset+=sizes[i]
      return sharp(data.subarray(start,offset))
        .resize(Math.max(1,w>>level),Math.max(1,h>>level),{fit:'fill'})
        .webp({lossless:true,effort:1}).toBuffer()
    })
    images.push(...await Promise.all(batch))
  }
  const bytes=Buffer.concat(images),file=digest(bytes)
  await writeFile(join(staging,file),bytes)
  return {file,level,sizes:images.map(image=>image.length)}
}
// One bounded, directly uploadable copy for sudden turns on tablets.
// Store rows bottom-up, including alpha, to match the original flipped UVs.
// Keep the full WebP cells and desktop pane pack independent of this cache.
async function packPreviews(catalog,staging){
  const sizes=new Map(catalog.seeds)
  const inputs=[]
  for(const {ids,sizes:parts,file} of catalog.singles){
    let start=0
    ids.forEach((id,i)=>{
      const [width,height]=sizes.get(id)
      inputs.push({file,start,size:parts[i],width,height})
      start+=parts[i]
    })
  }
  for(const s of catalog.sheets)
    inputs.push({file:s.far,start:s.farStart,size:s.farBytes,width:s.width,height:s.height})
  const pixels=inputs.reduce((n,{width,height})=>n+Math.max(1,width>>3)*Math.max(1,height>>3),0)
  if(!pixels || pixels>4*1024*1024)return
  const parts=[]
  let previous,blob
  for(const {file,start,size,width,height} of inputs){
    if(previous!==file){blob=await readFile(join(staging,file));previous=file}
    parts.push(await sharp(blob.subarray(start,start+size)).ensureAlpha().toColourspace('srgb').flip()
      .resize(Math.max(1,width>>3),Math.max(1,height>>3),{fit:'fill'}).raw().toBuffer())
  }
  const raw=Buffer.concat(parts)
  if(raw.length!==pixels*4)throw Error('Unexpected shop preview dimensions')
  const bytes=gzipSync(raw),file=digest(bytes)
  await writeFile(join(staging,file),bytes)
  return {file,bytes:bytes.length,raw:raw.length,level:3}
}
async function cached() {
  try {
    const data=JSON.parse(await readFile(join(output,'index.json'),'utf8'))
    if(data.version!==version || !data.sheets.length)return false
    for(const name of packs(data)){
      if(!/^[a-f0-9]{24}\.bin$/.test(name)||digest(await readFile(join(output,name)))!==name)return false
    }
    return true
  }catch{return false}
}
async function build() {
  const cache=join(root,'.cache')
  await mkdir(cache,{recursive:true})
  const staging=await mkdtemp(join(cache,'ku-shops-'))
  let server,browser,total=0,files=0
  try {
    server=await createServer({root,configFile:false,cacheDir:join(cache,'shop-vite'),appType:'custom',
      server:{host:'127.0.0.1',port:0,watch:null,hmr:false,ws:false},optimizeDeps:{noDiscovery:true,include:['three','three/addons/utils/BufferGeometryUtils.js']}})
    await server.listen()
    try {browser=await chromium.launch({channel:'chrome'})}
    catch {browser=await chromium.launch()}
    const page=await browser.newPage({locale:'ko-KR'})
    await page.exposeFunction('savePaths',async paths=>{
      const bytes=gzipSync(paths)
      const name=digest(bytes)
      await writeFile(join(staging,name),bytes)
      return name
    })
    await page.exposeFunction('savePack',async images=>{
      const encoded=await Promise.all(images.map(image=>sharp(Buffer.from(image,'base64'))
        .webp({lossless:true,effort:1}).toBuffer()))
      const bytes=Buffer.concat(encoded)
      const name=digest(bytes)
      await writeFile(join(staging,name),bytes)
      total+=bytes.length
      if(++files%10===0)console.log('Packed',files,(total/1e6).toFixed(1),'MB')
      return {file:name,sizes:encoded.map(image=>image.length)}
    })
    page.on('pageerror',e=>console.error(e.message))
    page.on('console',m=>{if(m.type()==='error') console.error(m.text().slice(0,240))})
    await page.route('**/bake.html',r=>r.fulfill({contentType:'text/html',body:'<!doctype html><meta charset=utf-8>'}))
    await page.goto(server.resolvedUrls.local[0]+'bake.html')
    const korean=await page.evaluate(async()=>{
      await document.fonts.ready
      const ctx=document.createElement('canvas').getContext('2d')
      ctx.font='bold 48px sans-serif'
      const pixels=letter=>{
        ctx.clearRect(0,0,80,80)
        ctx.fillText(letter,0,55)
        return ctx.canvas.toDataURL()
      }
      const missing=pixels('\u{10ffff}')
      if(pixels('가')===pixels('힣'))return false
      ctx.font='700 48px "AppleMyungjo", "Songti SC", "Noto Serif CJK KR", serif'
      return new Set([...Array.from('産學館',pixels),missing]).size===4
    })
    if(!korean)throw Error('Install Korean and Hanja fonts before baking KU shop signs.')
    const catalog=await page.evaluate(async v=>(await import('/scripts/ku-shop-baker.ts')).bake(v),version)
    catalog.panes=await packPanes(catalog,staging)
    catalog.previews=await packPreviews(catalog,staging)
    if(catalog.previews){total+=catalog.previews.bytes;files++}
    total+=catalog.panes.sizes.reduce((n,size)=>n+size,0)
    files++
    if(shopVersion(root)!==version)throw Error('Shop inputs changed while baking. Rebuild to publish a consistent set.')
    await writeFile(join(staging,'index.json'),JSON.stringify(catalog))
    await mkdir(output,{recursive:true})
    for(const file of packs(catalog))await rename(join(staging,file),join(output,file))
    await rename(join(staging,'index.json'),join(output,'index.json'))
    const keep=packs(catalog)
    for(const file of await readdir(output)) {
      if(/^[a-f0-9]{24}\.bin$/.test(file)&&!keep.has(file))await rm(join(output,file))
    }
    console.log('KU shops:',catalog.seeds.length,'textures,',catalog.sheets.length,'sheets,',files,'packs,',(total/1e6).toFixed(1),'MB')
  }finally{
    try {
      await server?.close()
      await rm(staging,{recursive:true,force:true})
    }finally{
      await closeRenderBrowser(browser)
    }
  }
}
if(!process.argv.includes('--force') && await cached())console.log('Verified KU shop packs',version)
else await build()
