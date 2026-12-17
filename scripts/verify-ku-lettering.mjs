import {test,after} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {createHash} from 'node:crypto'
import {createServer} from 'vite'
import {chromium} from 'playwright'
import {MeshBasicMaterial} from 'three'

const server=await createServer({configFile:false,optimizeDeps:{noDiscovery:true},
  server:{host:'127.0.0.1',port:0,hmr:false,watch:null,ws:false},appType:'custom'})
after(()=>server.close())
const load=name=>server.ssrLoadModule('/src/'+name+'.ts')
const {bannerContact}=await load('ku-banner-contact')
const {Geography}=await load('geo')
const {buildMeshes}=await load('meshes')
const {scienceLabels,scienceIndex,scienceSlot}=await load('ku-sci-signs')
const data=JSON.parse(readFileSync('public/world/korea-university.json'))
const legacy=data.storefronts.map(s=>s[7])
for(const [file,key] of [['anam-signs','koreaUniversityLabels'],['ku-print-house','kuPrintSigns'],
  ['ku-darling','kuDarlingSigns'],['ku-mammoth','kuMammothSigns'],['ku-marni','kuMarniSigns']]){
  legacy.push(...(await load(file))[key].map(l=>l.text))
}

test('campus and street slots precede all science wordmarks',async()=>{
  // Lock the original slots, allowing new campus labels to be appended.
  assert.equal(createHash('sha256').update(JSON.stringify(legacy.slice(0,893).map(text=>text===bannerContact?'[contact]':text))).digest('hex'),
    'd8befdad12cfd87f27ce5175d2e9c7f2790acb980269bc6ba2bc8b966e8812e0')
  // International Hall uses one back and two front cells on a single cloth.
  assert.deepEqual(legacy.flatMap((text,i)=>text===bannerContact?[i]:[]),
    [177,186,187,813,832])
  scienceLabels.forEach(({text,ink},i)=>assert.equal(scienceIndex(text,ink),i))
  assert.throws(()=>scienceIndex('missing','#fff'))
  const scene=await buildMeshes(new Geography(data),new MeshBasicMaterial(),new AbortController().signal,async()=>{})
  const byStyle=new Map(scienceLabels.map((_,i)=>[scienceSlot(legacy.length,i).style,i]))
  assert.equal(byStyle.size,scienceLabels.length)
  // Check the material 15 decoder against each painted rectangle.
  const occupied=new Set()
  scienceLabels.forEach((label,i)=>{
    const {style,cell,half,parts}=scienceSlot(legacy.length,i)
    const divisions=style>=0?1:style>=-2048?2:4
    const address=style>=0?style:-style-(divisions===2?1:2049)
    assert.deepEqual([Math.floor(address/divisions),address%divisions,divisions],[cell,half,parts],label.text)
    assert.ok(cell>=legacy.length&&cell<1024,label.text)
    for(let q=0;q<4/parts;q++){
      const slot=cell*4+half*4/parts+q
      assert.ok(!occupied.has(slot),label.text)
      occupied.add(slot)
    }
  })
  const counts=new Map()
  for(const mesh of scene.children){
    const detail=mesh.geometry?.attributes.detail
    if(!detail)continue
    for(let i=0;i<detail.count;i++){
      if(![15,37].includes(detail.getX(i)))continue
      const style=detail.getY(i)
      if(style>=0&&style<legacy.length)continue
      const id=byStyle.get(style)
      assert.ok(scienceLabels[id],mesh.name+' slot '+style)
      counts.set(id,(counts.get(id)??0)+1)
    }
  }
  for(const [i,l] of scienceLabels.entries())assert.ok(counts.get(i)>=4,l.text)
  // Four folds for each of eleven individual sheets and two matching pennants.
  const {prints,sections}=await load('ku-sci-banners')
  const {printStyle}=await load('ku-sci-signs')
  assert.equal(prints.length,12)
  assert.deepEqual(prints.filter(name=>name.endsWith('Contact')),['eastContact','slopeContact'])
  for(const name of prints)for(let part=0;part<sections;part++){
    const id=byStyle.get(printStyle(legacy.length,name,part))
    assert.equal(scienceLabels[id].name,name)
    assert.equal(scienceLabels[id].section,part)
    assert.equal(counts.get(id),name==='pennant'?8:4,name)
  }
  assert.equal(counts.get(scienceIndex('B2','#373f46')),8)
})

test('Chrome paints Hangul, Hanja and Latin within the sampled UV inset at both atlas sizes',async()=>{
  await server.listen()
  const browser=await chromium.launch({channel:'chrome'})
  try {
    const page=await browser.newPage({locale:'ko-KR'})
    await page.route('**/proof.html',r=>r.fulfill({contentType:'text/html',body:'<!doctype html>'}))
    await page.goto(server.resolvedUrls.local[0]+'proof.html')
    const failures=await page.evaluate(async start=>{
      const {storefrontSigns}=await import('/src/storefront-signs.ts')
      const {scienceLabels,scienceSlot}=await import('/src/ku-sci-signs.ts')
      const {storefronts}=await (await fetch('/world/korea-university.json')).json()
      const failures=[]
      for(const size of [2048,4096]){
        const {texture,rows}=storefrontSigns(storefronts,size,'korea-university')
        const canvas=texture.image,width=canvas.width/16,h=canvas.height/rows
        // Quarter cells keep the full row height even with the new banners.
        if(rows>64||canvas.width!==(size===4096?3840:2048)||canvas.height>size||h!==size/64)failures.push('atlas capacity')
        const ctx=canvas.getContext('2d'),hanja=new Set()
        for(const [i,{text}] of scienceLabels.entries()){
          const {cell,half,parts}=scienceSlot(start,i),w=width/parts
          const {data}=ctx.getImageData(cell%16*width+half*w,Math.floor(cell/16)*h,w,h)
          let ink=0,edge=0
          for(let p=0;p<w*h;p++)if(data[p*4+3]>107){
            ink++
            const x=(p%w+.5)/w,y=(Math.floor(p/w)+.5)/h
            if(x<.027||x>.973||y<.042||y>.958)edge++
          }
          if(ink<40||edge)failures.push({size,text,ink,edge})
          if(/^[産學館]$/.test(text))hanja.add(data.toString())
        }
        if(hanja.size!==3)failures.push('Hanja fallback')
        texture.dispose()
        canvas.width=0
      }
      return failures
    },legacy.length)
    assert.deepEqual(failures,[])
  } finally {await browser.close()}
})

test('the uphill guardhouse notice clears the path and the window frame',async()=>{
  const {dormApproachBuilding}=await load('anam-dorm-approach')
  const {dormGuardhouse}=await load('anam-dorm-approach-layout')
  const geo=new Geography(data)
  const signs=[]
  const batch={quad(a,b,c,d,color,n,kind){
    if(kind===15)signs.push([a,b,c,d])
  }}
  const [x,z]=[-551.97,-86.44]
  const ground=geo.surfaceHeight(x-1.57,z-.65,geo.meshHeight(x-1.57,z-.65),'walk')
  dormApproachBuilding(batch,dormGuardhouse,[0,40.483,0],[0,40.483,3.7],[-1,0,0],43,0,0)
  assert.equal(signs.length,1)
  for(const [u,y] of signs[0]){
    assert.ok(y>ground+.3)
    assert.ok(u<-.096)
  }
})
