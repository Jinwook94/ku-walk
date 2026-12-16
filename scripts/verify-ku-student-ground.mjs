// node scripts/verify-ku-student-ground.mjs http://localhost:5173
import assert from 'node:assert/strict'
import {createRequire} from 'node:module'
import {mkdir} from 'node:fs/promises'

const {chromium}=createRequire(import.meta.url)('playwright')
const origin=new URL(process.argv[2]??'http://localhost:5173')
assert.ok(['localhost','127.0.0.1','[::1]'].includes(origin.hostname))
const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']})
try{
  const page=await browser.newPage({viewport:{width:1120,height:540}})
  const errors=[]
  page.on('console',msg=>{if(msg.type()==='error')errors.push(msg.text())})
  page.on('pageerror',e=>errors.push(e.message))
  await page.route('**/ground.html',r=>r.fulfill({contentType:'text/html',body:'<body style="margin:0"></body>'}))
  await page.goto(new URL('ground.html',origin).href)
  const metrics=await page.evaluate(async()=>{
    const T=await import('/node_modules/.vite/deps/three.js')
    const {loadPedestrianModels,castBatches}=await import('/src/pedestrian-models.ts')
    const {soleTracks}=await import('/src/ku-student-shadow.ts')
    const {groundRig}=await import('/src/ku-student-ground.ts')
    const assets=await loadPedestrianModels('students')
    const results=[]
    for(const asset of assets){
      const soles=soleTracks(asset),n=asset.frames
      const rig=groundRig(asset,soles,n)
      let before=0,after=0,worst=0,count=0,kneeStep=0
      if(rig.fit(3.5,0,0)!==3.5)throw Error('Changed flat walk')
      for(const [x,z] of [[0,.12],[0,-.12],[.08,.06],[-.08,-.06]]){
        const base=asset.animation.image.height
        // Follow the corrected knee at quarter-frame intervals across the
        // loop boundary too. A flipped pole vector causes a visible snap.
        const {data,width}=rig.animation.image
        for(const {start,points} of asset.attention.legs){
          const knee=points[1]
          let last
          for(let tick=0;tick<=n*4;tick++){
            rig.reset()
            const row=rig.fit((tick/4)%n,x,z)
            const v=new T.Vector3()
            for(let axis=0;axis<3;axis++){
              const index=4*(row*width+3*(start+1)+axis)
              let value=T.DataUtils.fromHalfFloat(data[index+3])
              for(let k=0;k<3;k++)value+=T.DataUtils.fromHalfFloat(data[index+k])*knee[k]
              v.setComponent(axis,value)
            }
            if(last)kneeStep=Math.max(kneeStep,v.distanceTo(last))
            last=v
          }
        }
        rig.reset()
        for(let f=0;f<n;f++)if(rig.fit(f,x,z)!==base+f)throw Error('Missing pose')
        const fitted=soleTracks({...asset,animation:rig.animation})
        for(let f=0;f<n;f++)for(let j=0;j<4;j++){
          const a=f*3,b=(base+f)*3
          const old=soles[j],next=fitted[j]
          if(old[a+1]>.025)continue
          const delta=next[b+1]-old[a+1]-x*next[b]-z*next[b+2]
          before+=Math.abs(x*old[a]+z*old[a+2])
          after+=Math.abs(delta)
          worst=Math.max(worst,Math.abs(delta))
          count++
        }
      }
      results.push({samples:count,kneeStep,before:before/count*1000,after:after/count*1000,worst:worst*1000})
      rig.animation.dispose()
    }
    const scene=new T.Scene(),camera=new T.OrthographicCamera(-2.45,2.45,1.18,-1.18,.01,30)
    camera.position.set(-6,.92,0)
    camera.lookAt(0,.82,0)
    const renderer=new T.WebGLRenderer({antialias:true})
    renderer.setSize(1120,540)
    document.body.appendChild(renderer.domElement)
    scene.background=new T.Color('#c6cdd4')
    const sun=new T.DirectionalLight(0xffffff,2)
    sun.position.set(-3,4,2)
    const grade=.15
    const pavement=new T.Mesh(new T.PlaneGeometry(15,15),new T.MeshStandardMaterial({color:'#938e87'}))
    pavement.rotation.x=-Math.PI/2-Math.atan(grade)
    scene.add(pavement,sun,new T.HemisphereLight(0xffffff,0xffeadd,1.85))
    const asset=assets[4],rig=groundRig(asset,soleTracks(asset),4)
    const lighting={sunMatrix:{value:new T.Matrix4()},sunDepth:{value:null},directShadows:{value:0}}
    const {mesh,poses,outfit}=castBatches({...asset,animation:rig.animation},4,lighting).meshes[0]
    mesh.count=4
    scene.add(mesh)
    for(let i=0;i<4;i++){
      const z=i-1.5
      mesh.setMatrixAt(i,new T.Matrix4().setPosition(0,z*grade-.07,z))
      outfit.setXYZW(i,0,1,2,0)
    }
    pavement.position.y=-.07
    window.preview=(fit,phase)=>{
      rig.reset()
      for(let i=0;i<4;i++){
        const f=(i*8+phase)%asset.frames
        poses.setX(i,fit?rig.fit(f,0,grade):f)
      }
      poses.needsUpdate=true
      renderer.render(scene,camera)
    }
    return results
  })
  console.table(metrics)
  await mkdir('output/ku-students',{recursive:true})
  for(const fit of [false,true]){
    await page.evaluate(fit=>window.preview(fit,1),fit)
    await page.screenshot({path:'output/ku-students/slope-'+(fit?'fit':'flat')+'.png'})
  }
  // Reuse the same four texture rows for a different phase. A missed
  // partial GPU upload would leave the same students frozen in place.
  const still=await page.screenshot()
  await page.evaluate(()=>window.preview(true,6.25))
  assert.ok(!still.equals(await page.screenshot()),'Stale grounded skeletons')
  assert.deepEqual(errors,[])
  for(const m of metrics)assert.ok(m.samples>80 && m.after<.25 && m.worst<.5 && m.kneeStep<.03,JSON.stringify(m))
}finally{await browser.close()}
