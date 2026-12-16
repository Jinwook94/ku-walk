import assert from 'node:assert/strict'
import {after,test} from 'node:test'
import {Color,Group,Matrix4,MeshLambertMaterial,Vector3} from 'three'
import {createServer} from 'vite'

const vite=await createServer({configFile:false,appType:'custom',optimizeDeps:{noDiscovery:true},
  server:{middlewareMode:true,ws:false,watch:null}})
after(()=>vite.close())
const {ShopFixtures,ShopPaint}=await vite.ssrLoadModule('/src/ku-shop-fixtures.ts')

test('surrounding preload leaves small devices and metered links on demand',async()=>{
  const {canWarmSurroundings,canPrefetchSurroundings}=await vite.ssrLoadModule('/src/render-capacity.ts')
  const desktop={maxTouchPoints:0,hardwareConcurrency:8}
  assert.equal(canPrefetchSurroundings(desktop),true)
  for(const device of [{...desktop,maxTouchPoints:1},{...desktop,hardwareConcurrency:4},{...desktop,deviceMemory:4}]){
    assert.equal(canWarmSurroundings(device),false)
    assert.equal(canPrefetchSurroundings(device),false)
  }
  for(const connection of [{saveData:true},{effectiveType:'3g'}])
    assert.equal(canPrefetchSurroundings({...desktop,connection}),false)
})

test('a desktop pan keeps the same conservative mip until distance or zoom changes',async()=>{
  const {PerspectiveCamera,Sphere}=await import('three')
  const {mipLevel}=await vite.ssrLoadModule('/src/ku-shop-mips.ts')
  const camera=new PerspectiveCamera(60,1.4,.2,4800)
  const panel={bounds:new Sphere(new Vector3(0,0,-160),2),step:.01,width:512,height:1024}
  const level=()=>mipLevel(panel,camera,1200,true)
  const initial=level()
  assert.ok(initial>0)
  for(const angle of [0,.3,.6,1,2,Math.PI]){
    camera.rotation.y=angle
    camera.updateMatrixWorld()
    assert.equal(level(),initial)
    if(angle<.6)assert.ok(level()<=mipLevel(panel,camera,1200))
  }
  camera.zoom=4
  camera.updateProjectionMatrix()
  assert.ok(level()<initial)
  camera.position.z=-155
  assert.equal(level(),0)
})

test('background terrain starts only within both limits and cannot publish after cancellation',async()=>{
  const {PerspectiveCamera}=await import('three')
  const {createWorldStream}=await vite.ssrLoadModule('/src/world-stream.ts')
  const original=Object.getOwnPropertyDescriptor(globalThis,'navigator')
  const MiB=1024*1024
  const camera=new PerspectiveCamera(60,1,.1,4000)
  const pack={bounds:[[0,0,200,2]],boxes:[null],pass:0,bytes:4*MiB}
  const rebuild=()=>assert.fail('Unexpected rebuild')
  try{
    Object.defineProperty(globalThis,'navigator',{configurable:true,value:{hardwareConcurrency:8,maxTouchPoints:0}})
    const fetches=[]
    const read=async(packs,signal)=>{fetches.push(signal);return new Group()}
    for(const [bytes,ms] of [[4*MiB,1000],[49*MiB,100]]){
      const stream=createWorldStream([{...pack,bytes}],5*MiB,read,rebuild,ms)
      assert.equal(stream.snapshot().busy,false)
      stream.dispose()
    }
    const stream=createWorldStream([pack],5*MiB,read,rebuild,100)
    assert.equal(fetches.length,1)
    assert.equal(stream.frame(camera,()=>assert.fail('Premature attach'),false,0,0),true)
    stream.dispose()
    assert.equal(fetches[0].aborted,true)
    await Promise.resolve()
    assert.equal(stream.snapshot().bytes,5*MiB)
    const live=createWorldStream([pack],5*MiB,read,rebuild,100)
    await Promise.resolve()
    camera.rotation.y=Math.PI
    let attached=0
    const attach=(_,replace)=>{assert.equal(replace,false);attached++}
    for(let i=0;i<2;i++)assert.equal(live.frame(camera,attach,false,0,0),true)
    assert.equal(attached,1)
    assert.equal(live.snapshot().remaining,0)
    live.dispose()
  }finally{
    if(original)Object.defineProperty(globalThis,'navigator',original)
    else delete globalThis.navigator
  }
})

test('shop instances preserve per-item paint, placement and dimensions',()=>{
  const group=new Group(),kit=new ShopFixtures()
  const red=new ShopPaint({color:0xff0000}),green=new ShopPaint({color:0x00ff00})
  for(const [i,paint] of [red,green].entries()){
    kit.box(paint,i*5,2,3,1,2,3)
    kit.round(group,paint,i*5,2,3,.25,2)
  }
  kit.attach(group)
  assert.deepEqual(group.children.map(m=>m.geometry.type),['BoxGeometry','CylinderGeometry'])
  for(const mesh of group.children){
    assert.equal(mesh.count,2)
    for(const i of [0,1]){
      const color=new Color(),matrix=new Matrix4()
      mesh.getColorAt(i,color)
      mesh.getMatrixAt(i,matrix)
      assert.ok(color.equals([red,green][i].color))
      assert.deepEqual(new Vector3().setFromMatrixPosition(matrix).toArray(),[5*i,2,3])
      assert.deepEqual(new Vector3().setFromMatrixScale(matrix).toArray(),
        mesh.geometry.type==='CylinderGeometry'?[.25,2,.25]:[1,2,3])
    }
  }
  let disposed=0
  for(const mesh of group.children)mesh.addEventListener('dispose',()=>disposed++)
  kit.dispose()
  assert.equal(disposed,2)
})

test('preserve glass sorting and material boundaries when splitting overlapping floor layers',()=>{
  const group=new Group(),kit=new ShopFixtures()
  const glass=new ShopPaint({transparent:true,opacity:.4,depthWrite:false})
  const custom=new MeshLambertMaterial()
  kit.round(group,glass,0,1,2,.2,1)
  kit.box(custom,10,2,3,1,2,3)
  kit.box(new ShopPaint(),0,-.5,0,4,1,4)
  kit.box(new ShopPaint(),0,-.125,0,2,.25,2)
  kit.attach(group)
  const pane=group.children.find(m=>m.material===glass)
  assert.equal(pane.isInstancedMesh,undefined)
  assert.equal(group.children.find(m=>m.material===custom).instanceColor,null)
  const floor=group.children.find(m=>m.instanceColor)
  assert.equal(floor.count,6)
  let volume=0
  for(let i=0;i<floor.count;i++){
    const matrix=new Matrix4()
    floor.getMatrixAt(i,matrix)
    volume+=matrix.determinant()
  }
  assert.equal(volume,16)
  kit.dispose()
})

test('GPU tile eviction respects recent draws, nearby views and exact re-entry buffers',async()=>{
  const {trackWorldTiles}=await vite.ssrLoadModule('/src/world-tiles.ts')
  const {Mesh,BoxGeometry}=await import('three')
  const world=new Group(),tile=new Mesh(new BoxGeometry())
  const bytes=tile.geometry.attributes.position.array
  tile.name='Road tile 0/0'
  const dynamic=new Mesh(new BoxGeometry())
  world.add(tile,dynamic)
  const tiles=trackWorldTiles(world)
  let releases=0
  tile.geometry.addEventListener('dispose',()=>releases++)
  const here=new Vector3(),away=new Vector3(1000,0,0)
  tiles.frame(0,here)
  tile.onAfterRender()
  tiles.frame(15000,here)
  tile.onAfterRender()
  tiles.frame(20000,away)
  assert.equal(releases,0)
  tiles.frame(26000,away)
  tiles.frame(27000,away)
  assert.equal(releases,1)
  assert.equal(tiles.snapshot().resident,0)
  tiles.frame(28000,here)
  tile.onAfterRender()
  assert.equal(tile.geometry.attributes.position.array,bytes)
  const {total,resident,evictions}=tiles.snapshot()
  assert.deepEqual({total,resident,evictions},{total:1,resident:1,evictions:1})
})

test('small fixtures retain transform and paint across stores while glass stays local',async()=>{
  const {ShopLamp}=await vite.ssrLoadModule('/src/ku-shop-fixtures.ts')
  const {combineFixtures}=await vite.ssrLoadModule('/src/ku-fixture-batches.ts')
  const street=new Group(),kits=[],glass=[],expected=[]
  for(let i=0;i<3;i++){
    const store=new Group(),kit=new ShopFixtures()
    store.position.set(-545+i*3,2,410+i)
    store.rotation.y=.2*i
    street.add(store)
    kits.push(kit)
    const paint=new ShopPaint({color:0x203040+i*33}),lamp=new ShopLamp({color:0xffffff})
    const pane=new ShopPaint({transparent:true,opacity:.49,depthWrite:false})
    kit.round(store,paint,.5,1.4,2,.4,3)
    kit.box(paint,1,2,3,4,1,.7,.31)
    kit.box(lamp,0,1,2,3,1,3)
    kit.box(pane,1,2,3,4,5,6)
    kit.attach(store)
    glass.push(store.children.find(m=>m.material===pane))
  }
  function records(){
    const rows=[]
    street.updateWorldMatrix(true,true)
    street.traverse(m=>{
      if(!m.isInstancedMesh||m.material.transparent)return
      for(let i=0;i<m.count;i++){
        const matrix=new Matrix4(),color=m.material.color.clone()
        if(m.instanceColor)m.getColorAt(i,color)
        m.getMatrixAt(i,matrix)
        rows.push([m.geometry.type,color.getHex(),...matrix.premultiply(m.matrixWorld).elements])
      }
    })
    return rows.sort((a,b)=>a[0].localeCompare(b[0])||a[1]-b[1]||a[14]-b[14])
  }
  expected.push(...records())
  const dispose=combineFixtures(street)
  const result=records()
  assert.equal(result.length,9)
  assert.equal(street.children.filter(m=>m.isInstancedMesh).length,3)
  for(const [i,row] of result.entries()){
    assert.deepEqual(row.slice(0,2),expected[i].slice(0,2))
    row.slice(2).forEach((n,j)=>assert.ok(Math.abs(n-expected[i][j+2])<2e-6))
  }
  for(const pane of glass)assert.equal(pane.parent.parent,street)
  dispose()
  for(const kit of kits)kit.dispose()
})

test('opaque depth pass preserves the color order and skips sparse views',async()=>{
  const {worldDepth}=await vite.ssrLoadModule('/src/world-depth.ts')
  const {ShaderMaterial}=await import('three')
  const depth=worldDepth(),surface=new ShaderMaterial()
  const tile={object:{},geometry:{index:{count:50000}},material:surface}
  const other={object:{},material:new MeshLambertMaterial()}
  const list=[tile,other]
  assert.equal(depth.prepend(list,surface),0)
  const second={...tile,object:{}}
  list.push(second)
  assert.equal(depth.prepend(list,surface),2)
  assert.deepEqual(list.slice(2),[tile,other,second])
  assert.equal(list[0].object,tile.object)
  assert.equal(list[1].object,second.object)
  assert.equal(list[0].material.colorWrite,false)
  assert.equal(list[0].material.depthWrite,true)
  depth.dispose()
  surface.dispose()
  other.material.dispose()
})

test('only a complete, visible opaque tile hides the object behind it in the matching camera',async()=>{
  const {BoxGeometry,Frustum,Matrix4,Mesh,MeshBasicMaterial,PerspectiveCamera}=await import('three')
  const {opaqueTileFaces}=await vite.ssrLoadModule('/src/mesh-transfer.ts')
  const {streetVisibility}=await vite.ssrLoadModule('/src/ku-shop-visibility.ts')
  const {opaqueFaces}=await import('./ku-world-geometry.mjs')
  const surface=new Group(),street=new Group()
  const wall=new Mesh(new BoxGeometry(12,12,.01),new MeshBasicMaterial())
  wall.geometry.translate(0,0,-5)
  wall.geometry.computeBoundingBox()
  wall.geometry.computeBoundingSphere()
  const box=new Mesh(new BoxGeometry(),new MeshBasicMaterial())
  box.position.z=-10
  street.add(box)
  surface.add(wall)
  const camera=new PerspectiveCamera(60,1,.2,4800)
  const visibility=streetVisibility(street)
  const view=new Frustum().setFromProjectionMatrix(camera.projectionMatrix)
  const other=new Frustum().setFromProjectionMatrix(new Matrix4().makePerspective(-1,1,1,-1,.2,4800))
  const face=(kind,index=[0,1,2,0,2,3])=>opaqueFaces({name:'Building tile example',index,attributes:[
    {name:'position',array:[-6,-6,-5,6,-6,-5,6,6,-5,-6,6,-5]},
    {name:'detail',array:Array(4).fill([kind,0]).flat()},
  ]})
  for(const kind of [13,15,22,37,38,40,75,81])assert.equal(face(kind),undefined)
  assert.equal(face(1,[0,1,2]),undefined)
  opaqueTileFaces.set(wall,face(1))
  visibility.update(camera,surface)
  assert.equal(box.intersectsFrustum(view),false)
  assert.equal(box.intersectsFrustum(other),true)
  const stable=visibility.snapshot().revision
  visibility.update(camera,surface)
  assert.equal(visibility.snapshot().revision,stable)
  camera.zoom=1.5
  camera.updateProjectionMatrix()
  visibility.update(camera,surface)
  assert.equal(visibility.snapshot().revision,stable+1)
  camera.zoom=1
  camera.updateProjectionMatrix()
  visibility.update(camera,surface)
  assert.equal(visibility.snapshot().revision,stable+2)
  assert.equal(box.intersectsFrustum(view),false)
  const behind=wall.geometry.boundingBox.clone().translate(new Vector3(0,0,-10))
  assert.equal(visibility.hidesSurface(view,behind),true)
  assert.equal(visibility.hidesSurface(other,behind),false)
  assert.equal(visibility.hidesSurface(view,wall.geometry.boundingBox),false)
  wall.visible=false
  visibility.update(camera,surface)
  assert.equal(visibility.hidesSurface(view,behind),false)
  assert.equal(box.intersectsFrustum(view),true)
  wall.visible=true
  opaqueTileFaces.set(wall,face(1,[0,1,3,0,3,2])) // folded outline
  visibility.update(camera,surface)
  assert.equal(box.intersectsFrustum(view),true)
  visibility.batches.dispose()
})

test('back-forward cache releases a live context and restores once in either event order',async()=>{
  const {releaseCachedGraphics}=await vite.ssrLoadModule('/src/page-graphics.ts')
  const old=globalThis.window
  try{
    for(const early of [false,true]){
      const target=globalThis.window=new EventTarget()
      target.setTimeout=setTimeout
      const canvas=new EventTarget(),calls=[]
      const ext={loseContext:()=>calls.push('leave'),restoreContext:()=>calls.push('return')}
      releaseCachedGraphics(canvas,{isContextLost:()=>false,getExtension:()=>ext})
      const hide=()=>target.dispatchEvent(Object.assign(new Event('pagehide'),{persisted:true}))
      const show=()=>target.dispatchEvent(new Event('pageshow'))
      const lost=()=>canvas.dispatchEvent(new Event('webglcontextlost'))
      show()
      hide()
      if(early)lost()
      assert.deepEqual(calls,['leave'])
      show()
      if(!early)lost()
      await new Promise(r=>setTimeout(r,10))
      show()
      assert.deepEqual(calls,['leave','return'])
    }
  }finally{if(old)globalThis.window=old;else delete globalThis.window}
})

test('a forecast image that fills the budget is installed once instead of being requeued',async()=>{
  const {BoxGeometry,Mesh,MeshBasicMaterial,PerspectiveCamera,Sphere,Texture}=await import('three')
  const {streamShops}=await vite.ssrLoadModule('/src/ku-shop-stream.ts')
  const {sources}=await vite.ssrLoadModule('/src/ku-shop-sources.ts')
  const root=new Group(),camera=new PerspectiveCamera(60,1,.2,4800)
  const near=new Group(),map=new Texture(),geometry=new BoxGeometry(.1,.1,.1)
  const panel=new Mesh(geometry,new MeshBasicMaterial({map}))
  // Just outside the main view, inside the wider forecast cone.
  panel.position.set(6.3,0,-10)
  near.add(panel)
  const far=new Mesh(geometry,new MeshBasicMaterial({map:new Texture()}))
  root.add(near,far)
  root.updateMatrixWorld(true)
  let draws=0,uploads=0
  // The queue permits one oversized surface. Plain dimensions are enough
  // for this test, without allocating its pixel buffer.
  const draw=()=>{draws++;return {width:6400,height:6400}}
  sources.set(map,{id:1,transition:[6400,6400,0,0],draw})
  const shops=streamShops(root,[{near,far,panels:[panel],draw,bytes:4,worldBounds:new Sphere(panel.position,.1)}])
  const renderer={domElement:{height:780},initTexture(){uploads++}}
  shops.update(camera,renderer)
  assert.equal(shops.snapshot().queued,1)
  for(let i=0;i<12;i++)shops.update(camera,renderer)
  assert.equal(draws,1)
  assert.equal(uploads,1)
  assert.equal(shops.snapshot().queuedBytes,0)
  map.image=null
  shops.dispose()
})

test('fixed artwork drops its backing store after upload and repaints after eviction',async()=>{
  const {PaintedTexture,campusArtwork}=await vite.ssrLoadModule('/src/ku-artwork.ts')
  const {Mesh,MeshBasicMaterial,PlaneGeometry,PerspectiveCamera}=await import('three')
  const original=globalThis.document
  let draws=0
  try{
    globalThis.document={createElement:()=>({getContext:()=>({})})}
    const map=new PaintedTexture(512,128,()=>draws++)
    const mesh=new Mesh(new PlaneGeometry(2,.5),new MeshBasicMaterial({map}))
    const camera=new PerspectiveCamera()
    const art=campusArtwork()
    art.bind(mesh)
    assert.equal(draws,0)
    for(let i=1;i<=2;i++){
      art.frame()
      mesh.onBeforeRender({domElement:{height:800}},null,camera)
      const pixels=map.image
      assert.equal(pixels,map.image)
      assert.equal(draws,i)
      assert.equal(art.snapshot().bytes,512*128*4)
      map.onUpdate(map)
      assert.equal(pixels.width,0)
      assert.equal(map.source.data,null)
      art.reset()
      art.reset()
      assert.equal(art.snapshot().bytes,0)
    }
    mesh.geometry.dispose()
    mesh.material.dispose()
    map.dispose()
  }finally{if(original)globalThis.document=original;else delete globalThis.document}
})

test('survey atlas restores offline once and closes late bitmaps after disposal',async()=>{
  const {prepareStorefrontAtlas,restoreStorefrontAtlases}=await vite.ssrLoadModule('/src/storefront-atlas.ts')
  const original=globalThis.createImageBitmap
  let closed=0,opened=0
  const blob=new Blob(['test'])
  const bitmap=()=>({width:4096,height:64,close(){closed++}})
  try{
    globalThis.createImageBitmap=async source=>{assert.equal(source,blob);opened++;return bitmap()}
    const shops={catalog:{signs:{width:4096,height:64,rows:1}},takeSigns:async()=>({image:bitmap(),blob})}
    const {texture}=await prepareStorefrontAtlas({},4096,new AbortController().signal,shops)
    texture.onUpdate(texture)
    assert.equal(texture.image,null)
    assert.equal(closed,1)
    await Promise.all([restoreStorefrontAtlases(),restoreStorefrontAtlases()])
    assert.equal(opened,1)
    assert.equal(texture.image.width,4096)
    texture.onUpdate(texture)
    const pending=restoreStorefrontAtlases()
    texture.dispose()
    await pending
    await restoreStorefrontAtlases()
    assert.equal(texture.image,null)
    assert.equal(opened,2)
    assert.equal(closed,3)
  }finally{if(original)globalThis.createImageBitmap=original;else delete globalThis.createImageBitmap}
})

test('tablet priming is bounded, respects data saver and never blocks a demanded retry',async()=>{
  const {canPrimeTablet,tabletView}=await vite.ssrLoadModule('/src/render-capacity.ts')
  const {createWorldStream}=await vite.ssrLoadModule('/src/world-stream.ts')
  const {PerspectiveCamera}=await import('three')
  const device={maxTouchPoints:5,hardwareConcurrency:4}
  const display={width:820,height:1180}
  assert.ok(tabletView(device,display))
  assert.ok(!tabletView(device,{width:390,height:850}))
  assert.ok(!canPrimeTablet({...device,connection:{saveData:true}},display))
  assert.ok(!canPrimeTablet({...device,connection:{effectiveType:'3g'}},display))
  const originals=Object.getOwnPropertyDescriptors(globalThis)
  const MiB=1024*1024
  const packs=Array.from({length:15},()=>({pass:0,boxes:[null],bounds:[[0,0,150,3]],bytes:MiB,raw:2*MiB}))
  try{
    for(const [name,value] of Object.entries({navigator:device,screen:display}))
      Object.defineProperty(globalThis,name,{value,configurable:true})
    const camera=new PerspectiveCamera(60,1,.1,500)
    let requests=0,attached=0
    const load=async batch=>{
      if(++requests===1){assert.ok(batch.length<15);throw Error('Failed prefetch')}
      return new Group()
    }
    const attach=()=>attached++
    const stream=createWorldStream(packs,2*MiB,load,()=>assert.fail('Unexpected fallback'),200)
    await Promise.resolve()
    assert.equal(requests,1)
    assert.equal(stream.frame(camera,attach,false,0,0),true)
    assert.equal(stream.snapshot().failed,false)
    camera.rotation.y=Math.PI
    assert.equal(stream.frame(camera,attach,false,0,0),false)
    await Promise.resolve()
    assert.equal(stream.frame(camera,attach,false,0,0),true)
    assert.equal(attached,1)
    assert.equal(stream.snapshot().remaining,0)
    stream.dispose()
    const huge=createWorldStream(packs.map(p=>({...p,raw:8*MiB})),2*MiB,load,()=>assert.fail(),200)
    assert.equal(huge.snapshot().busy,false)
    huge.dispose()
  }finally{
    for(const key of ['navigator','screen']){
      if(originals[key])Object.defineProperty(globalThis,key,originals[key])
      else delete globalThis[key]
    }
  }
})

test('static campus cells preserve transformed bounds, visibility and animated siblings',async()=>{
  const {indexCampusBlocks}=await vite.ssrLoadModule('/src/ku-campus-blocks.ts')
  const {Mesh,BoxGeometry,DynamicDrawUsage,InstancedMesh,MeshStandardMaterial}=await import('three')
  const root=new Group(),room=new Group(),blocks=new Map()
  room.position.set(5,1,9)
  room.rotation.y=.1
  root.add(room)
  const g=new BoxGeometry(),m=new MeshStandardMaterial()
  const items=Array.from({length:5},(_,i)=>{
    const mesh=new Mesh(g,m)
    mesh.position.x=i
    room.add(mesh)
    return mesh
  })
  items[2].visible=false
  const moving=new InstancedMesh(g,m,2)
  moving.instanceMatrix.setUsage(DynamicDrawUsage)
  room.add(moving)
  root.updateMatrixWorld(true)
  const expected=items.map(mesh=>mesh.matrixWorld.clone())
  indexCampusBlocks(root,blocks)
  root.updateMatrixWorld(true)
  assert.equal(blocks.size,1)
  const [[block,bounds]]=blocks
  for(const [i,mesh] of items.entries()){
    assert.equal(mesh.parent,block)
    assert.ok(mesh.matrixWorld.equals(expected[i]))
    assert.ok(bounds.containsPoint(new Vector3().setFromMatrixPosition(mesh.matrixWorld)))
  }
  assert.equal(moving.parent,room)
  assert.equal(items[2].visible,false)
})

test('worker traffic preserves all vertex, index, UV and wheel buffers for each fleet variant',async()=>{
  const {buildVehicle}=await vite.ssrLoadModule('/src/vehicle-model.ts')
  const {vehicleSpecs}=await vite.ssrLoadModule('/src/vehicle-catalog.ts')
  const {buildWheel}=await vite.ssrLoadModule('/src/vehicle-details.ts')
  const {packParts,unpackParts}=await vite.ssrLoadModule('/src/traffic-geometry.ts')
  function verify(parts){
    const buffers=new Set()
    const data=packParts(parts,buffers)
    const copy=unpackParts(structuredClone(data))
    assert.deepEqual([...copy.keys()],[...parts.keys()])
    for(const [key,geometry] of parts){
      const result=copy.get(key)
      assert.ok(geometry.boundingSphere.equals(result.boundingSphere))
      if(geometry.index)assert.deepEqual(geometry.index.array,result.index.array)
      for(const [name,attr] of Object.entries(geometry.attributes)){
        assert.equal(attr.itemSize,result.attributes[name].itemSize)
        assert.equal(attr.normalized,result.attributes[name].normalized)
        assert.deepEqual(attr.array,result.attributes[name].array)
      }
    }
    const transferred=structuredClone(data,{transfer:[...buffers]})
    assert.ok(unpackParts(transferred).size)
    assert.ok([...buffers].every(a=>!a.byteLength))
  }
  for(const model of Object.keys(vehicleSpecs)){
    for(const taxi of model==='sonata-the-edge'?[true,false]:[false]){
      for(const level of ['near','medium','far'])
        verify(buildVehicle(model,level==='near',taxi,level!=='near',level==='far'))
    }
    verify(buildWheel(model,true).take())
  }
})

test('tile preview never detaches the shared archive or installs a stale worker result',async()=>{
  const {tilePreview}=await vite.ssrLoadModule('/src/tile-preview.ts')
  const original=globalThis.Worker
  const workers=[]
  globalThis.Worker=class {
    constructor(){workers.push(this)}
    postMessage(data,transfer){this.packet=structuredClone(data,{transfer})}
    terminate(){this.terminated=true}
  }
  try{
    const data=new Uint8Array([1,2,3,4,5])
    const packet={attributes:[{block:{data:data.subarray(0,2)}}],index:{data:data.subarray(2)}}
    const received=[],record=a=>received.push(a)
    const preview=tilePreview()
    preview.submit(packet,record)
    assert.deepEqual([...data],[1,2,3,4,5])
    assert.deepEqual([...workers[0].packet.index.data],[3,4,5])
    assert.equal(preview.available,false)
    preview.stop()
    assert.ok(workers[0].terminated)
    preview.submit(packet,record)
    workers[0].onmessage({data:['old']})
    assert.equal(preview.available,false)
    workers[1].onmessage({data:['new']})
    assert.deepEqual(received,[['new']])
    assert.ok(preview.available)
    preview.submit(packet,record)
    workers[1].onmessage({data:null})
    assert.equal(preview.available,false)
    assert.ok(workers[1].terminated)
    assert.deepEqual(received,[['new']])
  }finally{
    if(original)globalThis.Worker=original
    else delete globalThis.Worker
  }
})
