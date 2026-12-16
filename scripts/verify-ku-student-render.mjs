// Run with local or global Playwright and Chrome installed.
// node scripts/verify-ku-student-render.mjs http://localhost:5173
import assert from 'node:assert/strict'
import {createRequire} from 'node:module'
import {mkdir} from 'node:fs/promises'

const {chromium}=createRequire(import.meta.url)('playwright')
const origin=new URL(process.argv[2] ?? 'http://127.0.0.1:5173')
assert.ok(['127.0.0.1','localhost','[::1]'].includes(origin.hostname),'Use the local KU Walk Vite dev server')
const output='output/ku-students'
await mkdir(output,{recursive:true})
const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']})
try{
  const page=await browser.newPage({viewport:{width:1280,height:720}})
  const errors=[]
  page.on('console',msg=>{if(msg.type()==='error')errors.push(msg.text())})
  page.on('pageerror',e=>errors.push(e.message))
  page.on('response',r=>{if(r.status()>=400)errors.push(r.url()+' '+r.status())})
  await page.route('**/portraits.html',r=>r.fulfill({contentType:'text/html',body:'<body style="margin:0"></body>'}))
  await page.goto(new URL('/portraits.html',origin).href)
  const tests=await page.evaluate(async()=>{
    const {loadPedestrianModels,castBatches}=await import('/src/pedestrian-models.ts')
    const T=await import('/node_modules/.vite/deps/three.js')
    const renderer=new T.WebGLRenderer({antialias:true})
    renderer.setSize(1280,720)
    document.body.appendChild(renderer.domElement)
    const scene=new T.Scene(),camera=new T.OrthographicCamera(-.34,.34,.19125,-.19125,.01,30)
    camera.position.set(0,1.55,6)
    scene.background=new T.Color('#999999')
    const sun=new T.DirectionalLight(0xffffff,2)
    sun.position.set(1,3,3)
    scene.add(sun,new T.HemisphereLight(0xffffff,0xffeeee,1.95))
    const lighting={sunMatrix:{value:new T.Matrix4()},sunDepth:{value:null},directShadows:{value:0}}
    const draw=(asset,count,lod=0)=>{
      const batch=castBatches(asset,count,lighting)
      const {mesh,poses,traits,outfit}=batch.meshes[lod]
      mesh.count=count
      scene.add(mesh)
      return {mesh,poses,traits,outfit,dispose:batch.dispose}
    }
    const gl=renderer.getContext()
    const pixels=()=>{
      renderer.render(scene,camera)
      const buf=new Uint8Array(1280*720*4)
      gl.readPixels(0,0,1280,720,gl.RGBA,gl.UNSIGNED_BYTE,buf)
      if(gl.getError())throw Error('WebGL readback failed')
      return buf
    }
    const students=await loadPedestrianModels('students')
    const {assignStudents}=await import('/src/ku-students.ts')
    const roster=Array.from({length:240},()=>({model:-1}))
    assignStudents(roster)
    const dressed=model=>roster.find(p=>p.model===model && (model>=4 || p.outfit[3])).outfit
    const results=[]
    for(const asset of students){
      const {mesh,poses,traits,outfit,dispose}=draw(asset,2)
      for(let i=0;i<2;i++){
        mesh.setMatrixAt(i,new T.Matrix4().setPosition(i*.335-.168,1.69-asset.height,0))
        traits.setXYZW(i,...roster.filter(p=>p.model===results.length)[i].traits)
        outfit.setXYZW(i,...dressed(results.length))
        poses.setXY(i,6,0)
      }
      const frame=t=>{poses.setY(1,t);poses.needsUpdate=true;return pixels()}
      const a=frame(0),mid=frame(.5),b=frame(1),rest=frame(0)
      let left=0,right=0,reopened=0,partial=0
      for(let i=0;i<a.length;i+=4){
        if(a[i]!==b[i]){if((i/4)%1280<640)left++;else right++}
        if(a[i]!==rest[i])reopened++
        if(a[i]!==mid[i]&&mid[i]!==b[i])partial++
      }
      // Space the bodies apart for full shoulder motion during the idle clip.
      camera.zoom=.53
      camera.updateProjectionMatrix()
      for(let i=0;i<2;i++)mesh.setMatrixAt(i,new T.Matrix4().setPosition(i*.61-.305,1.69-asset.height,0))
      mesh.instanceMatrix.needsUpdate=true
      const basePose=pixels()
      const motion=(phase,head,eyes,baseline)=>{
        poses.setXYZW(1,phase,0,head,eyes)
        poses.needsUpdate=true
        const next=pixels()
        if(!baseline)return next
        let diff=0
        for(let i=0;i<a.length;i+=4)if(baseline[i]!==next[i]){
          if(i/4%1280<640)throw Error('Gaze affected neighbour')
          diff++
        }
        return diff
      }
      const glance=motion(6,0,.19,basePose),turn=motion(6,.36,0,basePose)
      const idle=motion(asset.frames+1,0,0)
      const breath=motion(asset.frames+5,0,0,idle)
      camera.zoom=1
      camera.updateProjectionMatrix()
      for(let i=0;i<2;i++)mesh.setMatrixAt(i,new T.Matrix4().setPosition(i*.335-.168,1.69-asset.height,0))
      mesh.instanceMatrix.needsUpdate=true
      poses.setXYZW(1,6,0,0,0)
      poses.needsUpdate=true
      // Isolate each geometric control, holding skin, hair and lighting fixed.
      const initial=traits.array.slice(4,8)
      const changes=[]
      for(const axis of [0,1]){
        const target=initial.slice()
        target[axis]=initial[axis]>0 ? -.85 : .85
        traits.setXYZW(1,...target)
        traits.needsUpdate=true
        const altered=pixels()
        let diff=0
        for(let i=0;i<a.length;i+=4)if(a[i]!==altered[i]){
          if(i/4%1280<640)throw Error('Face adjustment affected neighbour')
          diff++
        }
        changes.push(diff)
      }
      results.push({left,right,reopened,partial,changes,glance,turn,breath})
      dispose()
    }
    // Toggle just one backpack with both wearers at the same walk phase.
    camera.zoom=.38
    camera.position.y=1.16
    camera.updateProjectionMatrix()
    for(let model=0;model<4;model++)for(const lod of [0,1]){
      const {mesh,poses,outfit,dispose}=draw(students[model],2,lod)
      for(let i=0;i<2;i++){
        mesh.setMatrixAt(i,new T.Matrix4().makeRotationY(Math.PI).setPosition(i*.86-.43,0,0))
        poses.setXY(i,6,0)
        outfit.setXYZW(i,...dressed(model))
      }
      const a=pixels()
      outfit.setW(1,0)
      outfit.needsUpdate=true
      const b=pixels()
      let changed=0
      for(let i=0;i<a.length;i+=4)if(a[i]!==b[i]){
        if(i/4%1280<640)throw Error('Backpack toggle affected neighbour')
        changed++
      }
      if(changed<10000)throw Error('Missing pack '+model+' LOD '+lod)
      dispose()
    }
    camera.position.y=1.55
    camera.zoom=1
    camera.updateProjectionMatrix()
    for(const cast of ['walkers','display']){
      for(const asset of await loadPedestrianModels(cast)){
        const {mesh,poses,dispose}=draw(asset,1)
        mesh.setMatrixAt(0,new T.Matrix4().setPosition(0,1.69-asset.height,0))
        const a=pixels()
        poses.setX(0,8)
        poses.needsUpdate=true
        const b=pixels()
        if(poses.itemSize!==1 || !a.some((v,i)=>v!==b[i]))throw Error(cast+' did not move')
        dispose()
      }
    }
    const {createGlasses}=await import('/src/ku-student-glasses.ts')
    const eyewear=createGlasses(scene,2)
    let pair=[]
    window.glasses=(start,angle)=>{
      pair.forEach(b=>b.dispose())
      eyewear.reset()
      const fittings=[]
      pair=students.slice(start,start+2).map((asset,i)=>{
        const batch=draw(asset,1)
        const style=1+(start/2+i)%2
        const student=roster.find(p=>p.model===start+i && p.glasses===style)??roster.find(p=>p.model===start+i && p.glasses)
        const yaw=(i?1:-1)*.29
        const frame=6.4+i*4
        const transform=new T.Matrix4().makeRotationY(angle)
        transform.setPosition(i*.335-.168,1.69-asset.height,0)
        batch.mesh.setMatrixAt(0,transform)
        batch.outfit.setXYZW(0,...student.outfit)
        batch.traits.setXYZW(0,...student.traits)
        batch.poses.setXYZW(0,frame,0,yaw,-yaw*.32)
        fittings.push(()=>eyewear.add(student.glasses,asset,transform,frame,yaw,student.traits))
        return batch
      })
      const bare=pixels()
      fittings.forEach(f=>f())
      const worn=pixels()
      const changes=[0,0]
      for(let i=0;i<bare.length;i+=4){
        if(Math.abs(worn[i]-bare[i])>10)changes[Number(i/4%1280>=640)]++
      }
      return changes
    }
    window.clearGlasses=()=>{
      eyewear.dispose()
      if(scene.children.some(m=>m.name.startsWith('Students · ')))throw Error('Leaked eyewear')
    }
    window.portrait=(start,closure,twins,look=false)=>{
      pair.forEach(b=>b.dispose())
      pair=(twins?[students[start],students[start]]:students.slice(start,start+2)).map((asset,i)=>{
        const batch=draw(asset,1)
        batch.mesh.setMatrixAt(0,new T.Matrix4().setPosition(i*.335-.168,1.69-asset.height,0))
        batch.outfit.setXYZW(0,...dressed(twins?start:start+i))
        const sign=i===0?-1:1
        batch.traits.setXYZW(0,...(twins ? [.18+.76*sign,.7*sign,.72*sign,.9*sign] : roster.find(p=>p.model===start+i).traits))
        batch.poses.setXY(0,twins?6:6+i*4,closure)
        if(look)batch.poses.setXYZW(0,asset.frames+1,closure,-sign*.36,-sign*.14)
        return batch
      })
      renderer.render(scene,camera)
    }
    window.jackets=(start,angle)=>{
      pair.forEach(b=>b.dispose())
      camera.zoom=.53
      camera.position.y=1.105
      camera.updateProjectionMatrix()
      pair=students.slice(start,start+2).map((asset,i)=>{
        const batch=draw(asset,1)
        batch.mesh.setMatrixAt(0,new T.Matrix4().makeRotationY(angle).setPosition((i-.5)*.615,1.59-asset.height,0))
        batch.outfit.setXYZW(0,...dressed(start+i))
        batch.poses.setX(0,6+i*4)
        return batch
      })
      renderer.render(scene,camera)
    }
    const panels=[]
    window.relief=(model,surface)=>{
      pair.forEach(b=>b.dispose())
      pair=[]
      // Replay with only the encoded direction or surface height
      // flattened, keeping the underlying dye and coverage identical.
      const portrait=surface!=='jacket'
      // Test skin at conversational distance, before the fine detail fades.
      camera.position.z=surface==='skin'?1.2:6
      camera.zoom=portrait?1:.53
      camera.position.y=portrait?1.46:1.105
      camera.updateProjectionMatrix()
      const asset=students[model]
      const image=asset.atlas.image
      const canvas=document.createElement('canvas')
      canvas.width=image.width
      canvas.height=image.height
      const ctx=canvas.getContext('2d')
      ctx.drawImage(image,0,0)
      const {data}=ctx.getImageData(0,0,image.width,image.height)
      if(surface==='jacket'){
        // Bound the ivory thread on the rear panel after WebP decoding.
        // Keep the two low outer characters out of the tiger's bounding box.
        const span=(top,bottom,x0=0,x1=360)=>{
          let left=x1,right=x0
          for(let y=top;y<bottom;y++)for(let x=x0;x<x1;x++){
            if(data[((583+y)*image.width+642+x)*4+1]<120)continue
            left=Math.min(left,x)
            right=Math.max(right,x)
          }
          return right-left
        }
        // Check the wool on both sides of the tiger, away from the raised
        // ivory thread and the gathered hem. A flat panel decodes to 128.
        const folds=[]
        for(const start of [90,262]){
          let valley=0,ridge=0
          for(let y=195;y<345;y++)for(let x=Math.ceil(start*1.524);x<(start+48)*1.524;x++){
            const i=((518+y)*image.width+518+x)*4
            folds.push(data[i+3])
            if(data[i+1]>=100)continue
            if(data[i+3]<105)valley++
            if(data[i+3]>146)ridge++
          }
          if(valley<500 || ridge<500)throw Error('Missing wool folds '+model+' '+start)
        }
        for(const other of panels){
          const different=folds.filter((a,i)=>Math.abs(a-other[i])>12).length
          if(different<1500)throw Error('Repeated jacket fold pattern '+model)
        }
        panels.push(folds)
        const arch=span(20,150)
        const black=model>=6
        const widths=black ? [span(146,265),span(270,299),span(300,350)]
          : [span(110,210,111,250),span(215,235),span(238,282)]
        const ratios=widths.map(width=>width/arch)
        // Approximate tiger, date and department widths from each product photo.
        const expected=black ? [.63,.15,.8] : [.44,.09,.68]
        if(arch<260 || arch>295 || ratios.some((r,i)=>Math.abs(r-expected[i])>[.05,.02,.05][i])){
          throw Error('Back embroidery layout '+model+' '+arch+' '+ratios)
        }
        if(black){
          let gold=0
          for(let y=300;y<350;y++)for(let x=0;x<360;x++){
            const i=((583+y)*image.width+642+x)*4
            if(data[i+1]>120 && data[i]-data[i+2]>25)gold++
          }
          if(gold<350)throw Error('Missing gold lettering on '+model)
        }
      }
      const atlas=new T.DataTexture(data,image.width,image.height)
      atlas.colorSpace=asset.atlas.colorSpace
      atlas.minFilter=atlas.magFilter=T.LinearFilter
      atlas.needsUpdate=true
      const batch=draw({...asset,atlas},1)
      batch.mesh.setMatrixAt(0,new T.Matrix4().setPosition(0,1.59-asset.height,0))
      batch.poses.setX(0,6)
      batch.outfit.setXYZW(0,...dressed(model))
      const backgroundColor=scene.background
      scene.background=new T.Color(0x00ff00)
      const lit=pixels()
      if(surface==='skin'){
        const left=asset.faceTile%8*256,top=Math.floor(asset.faceTile/8)*256
        for(let y=top;y<top+256;y++)for(let x=left;x<left+256;x++)data[(y*image.width+x)*4+3]=128
      }else if(surface==='hair'){
        const left=asset.hairTile%8*256
        for(let y=512;y<1024;y++)for(let x=left;x<left+512;x++){
          const i=(y*image.width+x)*4
          data[i]=data[i+2]=188 // sRGB neutral axis
        }
      }else for(let y=512;y<1024;y++)for(let x=512;x<2048;x++)data[(y*image.width+x)*4+3]=128
      atlas.needsUpdate=true
      const flat=pixels()
      scene.background=backgroundColor
      batch.dispose()
      atlas.dispose()
      let diff=0
      for(let i=0;i<lit.length;i+=4){
        if(Math.abs(lit[i]-flat[i])>3)diff++
        const background=buf=>buf[i]===0 && buf[i+1]===255 && buf[i+2]===0
        if(background(lit)!==background(flat))throw Error('Surface shading changed coverage')
      }
      return diff
    }
    return results
  })
  assert.equal(tests.length,8)
  for(const t of tests){
    assert.ok(t.glance>100 && t.turn>t.glance*3 && t.breath>1000,JSON.stringify(t))
    assert.ok(t.changes.every(n=>n>5000))
    assert.equal(t.left,0,'Only the right instance should blink')
    assert.equal(t.reopened,0,'The reopened pose must match the original')
    assert.ok(t.right>100 && t.partial>50,'Missing closed or intermediate eyelid pose')
  }
  for(let i=0;i<tests.length;i+=2)for(const closure of [0,1]){
    await page.evaluate(([start,t])=>window.portrait(start,t),[i,closure])
    await page.screenshot({path:output+'/face'+i+'-'+closure+'.png'})
  }
  for(let i=0;i<tests.length;i++){
    await page.evaluate(i=>window.portrait(i,0,true),i)
    await page.screenshot({path:output+'/traits'+i+'.png'})
  }
  for(let i=0;i<tests.length;i+=2){
    await page.evaluate(i=>window.portrait(i,0,false,true),i)
    await page.screenshot({path:output+'/gaze'+i+'.png'})
  }
  for(const start of [0,2,4,6])for(const angle of [0,1]){
    const changes=await page.evaluate(([i,a])=>window.glasses(i,a),[start,angle])
    assert.ok(changes.every(n=>n>800),'Missing glasses '+start+' '+changes)
    await page.screenshot({path:output+'/glasses-'+start+'-'+angle+'.png'})
  }
  await page.evaluate(()=>window.clearGlasses())
  for(const first of [4,6])for(const [view,angle] of [['front',0],['back',Math.PI],['side',-Math.PI/2]]){
    await page.evaluate(([model,yaw])=>window.jackets(model,yaw),[first,angle])
    await page.screenshot({path:output+'/jacket-'+first+'-'+view+'.png'})
  }
  for(let model=0;model<8;model++){
    const changed=await page.evaluate(i=>window.relief(i,'hair'),model)
    console.log('Hair',model,changed,'shaded pixels')
    assert.ok(changed>100,'Missing strand highlights on '+model)
    const skin=await page.evaluate(i=>window.relief(i,'skin'),model)
    console.log('Skin',model,skin,'shaded pixels')
    assert.ok(skin>500,'Missing skin relief on '+model)
  }
  for(let model=4;model<8;model++){
    const changed=await page.evaluate(i=>window.relief(i,'jacket'),model)
    assert.ok(changed>500,'Missing surface relief on jacket '+model)
    console.log('Jacket',model,changed,'shaded pixels')
  }
  const route=await page.evaluate(async()=>{
    const {Geography}=await import('/src/geo.ts')
    const {createSignalPlan}=await import('/src/traffic-signals.ts')
    const {createPedestrians}=await import('/src/pedestrians.ts')
    const T=await import('/node_modules/.vite/deps/three.js')
    const geo=new Geography(await (await fetch('/world/korea-university.json')).json())
    const signals=createSignalPlan(geo.data)
    const crossing=signals.crossings.find(c=>c.length>7 && c.length<26 && [-1,1].every(side=>
      geo.walkable(c.x+side*(c.length/2+.55)*c.fx,c.z+side*(c.length/2+.55)*c.fz)))
    const {x,z,fx,fz,axis,junction,length,halfWidth}=crossing
    const {axes,period,offset}=junction.cycle
    const world=new T.Group(),camera=new T.PerspectiveCamera()
    camera.position.set(x-fz*12,2,z+fx*12)
    camera.lookAt(x,2,z)
    const lighting={sunMatrix:{value:new T.Matrix4()},sunDepth:{value:null},directShadows:{value:0}}
    let time=0
    const people=await createPedestrians(geo,world,lighting,signals,()=>time)
    const duration=(length+1.1)/1.36
    const stats={walk:0,idle:0,maxTurn:0,turn:0,roster:people.snapshot().students}
    // Follow the positive-side student (second departure) through a full signal
    // period, including the delay after the next walk light turns on.
    const walkFrames=(await (await import('/src/pedestrian-models.ts')).loadPedestrianModels('students'))[0].frames
    const matrix=new T.Matrix4()
    let previous
    for(let tick=-10;tick<=Math.ceil(period*20)+10;tick++){
      const t=tick/20
      time=axes[axis].walkStart-offset+2.2+t
      people.advance(.05,camera,x+100,z+100,false,false,false)
      const distance=(Math.min(duration,Math.max(0,t))-Math.max(0,t-period))*1.36-length/2-.55
      const side=Math.min(.59,halfWidth*.42)
      let found=false
      for(const mesh of world.children){
        const pose=mesh.geometry.getAttribute('poseFrame')
        if(!pose)continue
        for(let i=0;i<mesh.count;i++){
          mesh.getMatrixAt(i,matrix)
          const m=matrix.elements
          if(Math.hypot(m[12]-x-distance*fx+side*fz,m[14]-z-distance*fz-side*fx)>.002)continue
          const yaw=Math.atan2(m[8],m[10])
          if(previous!==undefined){
            const angle=Math.abs(Math.atan2(Math.sin(yaw-previous),Math.cos(yaw-previous)))
            stats.maxTurn=Math.max(stats.maxTurn,angle)
            stats.turn+=angle
          }
          previous=yaw
          const frame=pose.getX(i)
          if(t>0 && t<duration && frame>=0 && frame<walkFrames)stats.walk++
          if(t>duration+.4 && t<period-.4 && frame>=walkFrames+1 && frame<walkFrames+17)stats.idle++
          found=true
        }
      }
      if(!found)throw Error('Missing crossing student at '+t)
    }
    // Exercise the real path manager, including its extra rows for poses
    // on slopes. Each pair of rims must stay with a visible student.
    const frames=world.children.filter(m=>m.name.endsWith(' rims'))
    const lenses=world.children.filter(m=>m.name.endsWith(' lenses'))
    const body=world.children.filter(m=>m.geometry.getAttribute('poseFrame'))
    const matrix2=new T.Matrix4()
    stats.fittings=0
    for(let tick=0;tick<120;tick++){
      camera.position.set(-200,2,159)
      camera.lookAt(-200,2,149)
      people.advance(.1,camera,-200,159,false,false,false)
      for(const [style,rim] of frames.entries()){
        const lens=lenses[style]
        if(lens.count!==rim.count)throw Error('Lens count')
        for(let slot=0;slot<rim.count;slot++){
          rim.getMatrixAt(slot,matrix)
          lens.getMatrixAt(slot,matrix2)
          if(!matrix.equals(matrix2))throw Error('Detached lens')
          const [gx,gy,gz]=matrix.elements.slice(12)
          const anchored=body.some(mesh=>{
            for(let i=0;i<mesh.count;i++){
              mesh.getMatrixAt(i,matrix2)
              const [x,y,z]=matrix2.elements.slice(12)
              if(Math.hypot(x-gx,z-gz)<.4 && gy-y>1.2 && gy-y<1.9)return true
            }
            return false
          })
          if(!anchored)throw Error('Detached glasses')
          stats.fittings++
        }
      }
    }
    if(stats.fittings<20)throw Error('Missing path eyewear')
    people.advance(.1,camera,-200,159,true,false,false)
    if([...frames,...lenses].some(m=>m.count))throw Error('Glasses left in airborne view')
    people.dispose()
    return stats
  })
  assert.ok(route.walk>80 && route.idle>50 && route.maxTurn<.2 && Math.abs(route.turn-Math.PI)<.001,JSON.stringify(route))
  console.log(route)
  assert.deepEqual(errors,[])
  console.table(tests)
}finally{
  await browser.close()
}
