// npm run audit:ku-floors [-- http://127.0.0.1:5173 output-directory]
// Requires local or global Playwright, Chrome and uv (or set PYTHON to an interpreter with numpy and shapely>=2).
import {createRequire} from 'node:module'
import {fileURLToPath} from 'node:url'
import {spawn} from 'node:child_process'
import {createServer} from 'vite'
import {readFileSync,mkdirSync,openSync,writeSync,closeSync,writeFileSync,unlinkSync} from 'node:fs'
import {join} from 'node:path'
import assert from 'node:assert/strict'

const {chromium}=createRequire(import.meta.url)('playwright')
const server=process.argv[2]?undefined:await createServer({server:{host:'127.0.0.1',hmr:false,watch:null}})
await server?.listen()
const url=new URL(process.argv[2]??server.resolvedUrls.local[0])
assert(['127.0.0.1','localhost','[::1]'].includes(url.hostname),'Use a local Vite dev server')
const out=process.argv[3]??process.env.KU_AUDIT_OUTPUT??'output/ku-floor-audit'
mkdirSync(out,{recursive:true})
const file=join(out,'faces.bin')
const browser=await chromium.launch({channel:'chrome',args:['--enable-gpu']})
const fd=openSync(file,'w')
try{
  const page=await browser.newPage({viewport:{width:1280,height:720}})
  page.on('pageerror',e=>console.error(e.message))
  // Inspect the mounted objects, including Three.js instances added outside the mesh worker.
  await page.route('**/src/main.ts*',async route=>{
    const response=await route.fetch()
    const source=(await response.text()).replace('function frame(now) {','function frame(now) {if(window.freezeAudit)return;')
    await route.fulfill({response,body:source+'\nwindow.readFloorScene=()=>({world,geo:geography,renderer,camera,scene})'})
  })
  await page.route('**/__audit',async route=>{
    const bytes=route.request().postDataBuffer()
    assert.equal(writeSync(fd,bytes),bytes.length)
    await route.fulfill({status:200,body:'ok'})
  })
  await page.goto(new URL('/?view=ku-humanities',url).href)
  await page.waitForFunction(()=>{
    const snap=window.__KU_WALK__?.snapshot()
    return snap?.region==='korea-university' && snap.drawCalls>0 && window.readFloorScene?.().world
  },null,{timeout:120000})
  const result=await page.evaluate(async()=>{
    window.freezeAudit=true
    const {world,geo,renderer}=window.readFloorScene()
    if(renderer.getContext().isContextLost())throw Error('WebGL context lost')
    world.updateMatrixWorld(true)
    let all=0,total=0,used=0,skipped=0,groups=[],ns=[],chunk=new Float32Array(16*50000),k=0
    world.traverseVisible(m=>{if(m.isMesh&&m.geometry?.attributes?.position)ns.push(m)})
    let vp=world.position.clone(),mat=world.matrix.clone()
    async function flush(){if(k)await fetch('/__audit',{method:'POST',body:chunk.subarray(0,k)});k=0}
    for(const m of ns){
     let g=m.geometry,{position:p,pigment:c,normal:n,detail:d}=g.attributes,I=g.index?.array
     let name='',o=m;while(o&&o!==world){if(o.name)name=o.name+'/'+name;o=o.parent}
     let material=Array.isArray(m.material)?m.material[0]:m.material
     const len=I?I.length:p.count,size=m.isInstancedMesh?m.count:1
     all+=len*size/3
     if(!material.depthWrite||m.isSkinnedMesh||material.transparent||/leaves|foliage|pedestrian|student|traffic|crown|trees|vehicle/i.test(name)){skipped+=len*size/3;continue}
     const gi=groups.length,prev=used
     let X=new Float64Array(3*p.count)
     for(let ins=0;ins<size;ins++){
      if(m.isInstancedMesh){m.getMatrixAt(ins,mat);mat.premultiply(m.matrixWorld)}else mat.copy(m.matrixWorld)
      for(let i=0;i<p.count;i++){
       vp.fromBufferAttribute(p,i).applyMatrix4(mat);X[3*i]=vp.x;X[3*i+1]=vp.y;X[3*i+2]=vp.z
      }
      total+=len/3
      for(let i=0;i<len;i+=3){
       let a=I?I[i]:i,b=I?I[i+1]:i+1,e=I?I[i+2]:i+2
       let A=3*a,B=3*b,C=3*e,dx=X[B]-X[A],dz=X[B+2]-X[A+2],dy=X[B+1]-X[A+1],u=X[C]-X[A],v=X[C+2]-X[A+2],w=X[C+1]-X[A+1]
       let h=dz*u-dx*v
       if(Math.abs(h)<.004||h*h<(dy*v-dz*w)**2+(dx*w-dy*u)**2)continue
       if(!d&&material.side===0&&h<0)continue
       if(d&&n&&n.getY(a)<-.55)continue
       for(let q of [A,B,C]){chunk[k++]=X[q];chunk[k++]=X[q+1];chunk[k++]=X[q+2]}
       chunk[k++]=d?d.getX(a):-1;chunk[k++]=d?d.getY(a):material.map?.id??0
       chunk[k++]=c?c.getX(a):material.color?.r??0;chunk[k++]=c?c.getY(a):material.color?.g??0;chunk[k++]=c?c.getZ(a):material.color?.b??0
       chunk[k++]=gi;chunk[k++]=X[A+1]-geo.meshHeight(X[A],X[A+2])
       used++
       if(k===chunk.length)await flush()
      }
     }
     if(used>prev)groups.push([name||m.type,used-prev,material.type])
    }
    await flush()
    return {all,total,used,skipped,groups}
  })
  assert(result.used>0,'No surface triangles captured')
  writeFileSync(join(out,'index.json'),JSON.stringify(result))
  console.log('Surface triangles',result.used,'of',result.all)
  const script=fileURLToPath(new URL('./audit-ku-floors.py',import.meta.url))
  const args=process.env.PYTHON?[script,out]:['run','--script',script,out]
  const status=await new Promise((resolve,reject)=>{
    const job=spawn(process.env.PYTHON??'uv',args,{stdio:'inherit'})
    job.once('error',reject)
    job.once('exit',resolve)
  })
  assert.equal(status,0,'Surface intersection check failed')
  unlinkSync(file)
  // Freeze simulation while comparing tiny camera rotations at every priority pair.
  const points=JSON.parse(readFileSync(join(out,'priority.json'),'utf8'))
  const scores=[]
  for(const [id,[x,y,z]] of points.entries()){
    const score=await page.evaluate(([x,y,z,id])=>{
      const {renderer,camera,scene}=window.readFloorScene()
      const gl=renderer.getContext(),w=640,h=320
      if(!id){
        renderer.setPixelRatio(1)
        renderer.setSize(w,h,false)
      }
      const yaw=id*2.4,px=x-1.65*Math.sin(yaw),pz=z-1.65*Math.cos(yaw)
      const frames=[]
      for(let i=0;i<4;i++){
        const a=yaw+.000085*i
        camera.position.set(px,y+1.5,pz)
        camera.lookAt(px+10*Math.sin(a),y+1.5-10*Math.tan(.71+.00006*i),pz+10*Math.cos(a))
        renderer.render(scene,camera)
        const pixels=new Uint8Array(w*h*4)
        gl.readPixels(0,0,w,h,gl.RGBA,gl.UNSIGNED_BYTE,pixels)
        if(gl.isContextLost())throw Error('WebGL context lost during camera check')
        frames.push(pixels)
      }
      // gl.readPixels starts at the bottom. Count solid 4x4 changed blocks
      // to suppress thin edges that naturally move with the camera.
      const run=new Uint16Array(w)
      let blocks=0
      for(let row=0;row<h*.54;row++){
        let width=0
        for(let col=0;col<w;col++){
          let changed=false
          for(let k=(row*w+col)*4,end=k+3;k<end;k++){
            const a=frames[0][k],b=frames[1][k],c=frames[2][k],d=frames[3][k]
            if(Math.max(a,b,c,d)-Math.min(a,b,c,d)>23){changed=true;break}
          }
          run[col]=changed?run[col]+1:0
          width=run[col]>=4?width+1:0
          if(width>=4)blocks++
        }
      }
      return blocks
    },[x,y,z,id])
    scores.push({id,x,y,z,blocks:score})
  }
  scores.sort((a,b)=>b.blocks-a.blocks)
  writeFileSync(join(out,'camera-check.json'),JSON.stringify(scores,null,2))
  console.log('Checked',scores.length,'camera positions. Highest changed block counts',scores.slice(0,5))
}finally{
  closeSync(fd)
  await browser.close()
  await server?.close()
}
