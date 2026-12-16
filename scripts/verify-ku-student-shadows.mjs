// node scripts/verify-ku-student-shadows.mjs http://localhost:5173
import assert from 'node:assert/strict'
import {createRequire} from 'node:module'
const {chromium}=createRequire(import.meta.url)('playwright')
const origin=new URL(process.argv[2]??'http://localhost:5173')
assert.ok(['localhost','127.0.0.1','[::1]'].includes(origin.hostname))
const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']})
try{
  const page=await browser.newPage({viewport:{width:960,height:540}})
  const errors=[]
  page.on('console',msg=>{if(msg.type()==='error')errors.push(msg.text())})
  page.on('pageerror',e=>errors.push(e.message))
  await page.route('**/shadows.html',r=>r.fulfill({contentType:'text/html',body:'<body style="margin:0"></body>'}))
  await page.goto(new URL('shadows.html',origin).href)
  const results=await page.evaluate(async()=>{
    const T=await import('/node_modules/.vite/deps/three.js')
    const {loadPedestrianModels}=await import('/src/pedestrian-models.ts')
    const {StudentShadow,soleTracks}=await import('/src/ku-student-shadow.ts')
    const source=(await import('/src/surface.frag.glsl?raw')).default
    const assets=await loadPedestrianModels('students')
    const {measureStride,strideFrame,footfallIndex}=await import('/src/ku-student-stride.ts')
    const drift=[]
    for(const asset of assets){
      const tracks=soleTracks(asset)
      const stride=measureStride(tracks,asset.frames)
      let old=0,corrected=0
      for(let f=0;f<asset.frames;f++){
        // Independently follow the lowest contact, including heel-to-toe roll.
        const i=3*f
        const height=t=>t[i+1]+t[i+4]
        const sole=tracks.reduce((a,b)=>height(a)<height(b)?a:b)
        const slide=sole[i+2]-sole[i+5]
        old+=Math.abs(1.38/asset.frames-slide)
        corrected+=Math.abs(stride.distance[f+1]-stride.distance[f]-slide)
        const distance=.5*(stride.distance[f]+stride.distance[f+1])
        const frame=strideFrame(stride,3+distance/stride.length)
        if(Math.abs(frame-(3*asset.frames+f+.5))>1e-5)throw Error('Stride interpolation')
      }
      if(corrected>.025 || corrected>old*.35)throw Error('Sliding sole '+corrected)
      drift.push({before:Math.round(old*1000),after:Math.round(corrected*1000)})
      let count=0
      for(let i=1;i<=600;i++){
        const frame=strideFrame(stride,i/200)
        const step=footfallIndex(stride,frame)
        if(step!==count){
          const f=Math.floor(frame%asset.frames)
          if(step!==count+1 || !tracks.some(t=>t[3*f+4]<=.026))throw Error('Off-beat step')
          count=step
        }
      }
      if(count!==6)throw Error('Footstep count '+count)
      for(const track of tracks){
        const heights=track.filter((_,i)=>i%3===1)
        if(!track.every(Number.isFinite)||Math.min(...heights)>.04||Math.max(...heights)<.055)
          throw Error('Invalid sole contact range '+Math.min(...heights)+'..'+Math.max(...heights))
      }
    }
    const pass=new StudentShadow(assets,1)
    const renderer=new T.WebGLRenderer()
    renderer.setSize(960,540)
    document.body.appendChild(renderer.domElement)
    const scene=new T.Scene(),camera=new T.OrthographicCamera(-4,4,2.25,-2.25,.1,20)
    camera.position.set(2.5,10,0)
    camera.up.set(0,0,-1)
    camera.lookAt(2.5,0,0)
    const enabled={value:1}
    // Isolate the shipping surface comparison against a white receiver.
    const material=new T.ShaderMaterial({
      uniforms:{studentDepth:{value:pass.depth},studentMatrix:{value:pass.transform},studentShadows:enabled},
      vertexShader:`varying vec3 vPosition;
        void main(){
          vPosition=(modelMatrix*vec4(position,1.)).xyz;
          gl_Position=projectionMatrix*viewMatrix*vec4(vPosition,1.);
        }`,
      fragmentShader:`uniform sampler2D studentDepth;
        uniform mat4 studentMatrix;
        uniform float studentShadows;
        varying vec3 vPosition;
        ${source.slice(source.indexOf('float studentVisibility('),source.indexOf('float sunVisibility('))}
        void main(){ gl_FragColor=vec4(vec3(studentVisibility(5.)),1.); }`,
    })
    const surface=new T.Mesh(new T.PlaneGeometry(20,16).rotateX(-Math.PI/2),material)
    scene.add(surface)
    const gl=renderer.getContext(),matrix=new T.Matrix4()
    const render=(elevation,frame,bag)=>{
      pass.reset()
      pass.add(0,matrix,frame,[1,2,3,bag],.18)
      const sun=new T.Vector3(-1,elevation,0).normalize()
      if(!pass.render(renderer,sun,0,0,0)||renderer.getRenderTarget())throw Error('Target not restored')
      renderer.render(scene,camera)
      const bytes=new Uint8Array(960*540*4)
      gl.readPixels(0,0,960,540,gl.RGBA,gl.UNSIGNED_BYTE,bytes)
      if(gl.getError())throw Error('WebGL read failed')
      return bytes.filter((_,i)=>i%4===0)
    }
    const dark=a=>a.reduce((n,v)=>n+Number(v<128),0)
    const difference=(a,b)=>a.reduce((n,v,i)=>n+Number(Math.abs(v-b[i])>30),0)
    const day=render(1,4,0)
    const sunset=render(.27,4,0)
    const stride=render(.27,13,0)
    const packed=render(.27,4,1)
    surface.rotation.z=.16
    const slope=render(.27,4,0)
    surface.rotation.z=0
    for(let i=0;i<4;i++){
      const step=new T.Mesh(new T.BoxGeometry(.43,.15*(i+1),5),material)
      step.position.set(1+i*.43,.075*(i+1),0)
      scene.add(step)
    }
    const stairs=render(.27,4,0)
    enabled.value=0
    const off=render(.27,4,0)
    pass.reset()
    if(pass.render(renderer,new T.Vector3(0,1,0),0,0,0))throw Error('Stale silhouette')
    pass.dispose()
    return {drift,day:dark(day),sunset:dark(sunset),off:dark(off),stride:difference(stride,sunset),
      bag:difference(packed,sunset),slope:difference(slope,sunset),steps:difference(stairs,sunset)}
  })
  console.log(results)
  assert.deepEqual(errors,[])
  assert.ok(results.day>1000 && results.sunset>results.day*2)
  assert.equal(results.off,0)
  for(const k of ['stride','bag','slope','steps'])assert.ok(results[k]>150,k)
}finally{
  await browser.close()
}
