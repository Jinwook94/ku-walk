// Pass the two JSONL stdout logs of verify-ku-sci-a-gate.mjs --north and
// --square. Use the same checkout for the logs and for the model geometry.
// Project the shared roof corner, then check its visibility in the images.
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {PerspectiveCamera,Vector3} from 'three'
import {createServer} from 'vite'

const files=process.argv.slice(2)
assert.equal(files.length,2,'Expected north and square camera logs')
const poses=new Map()
for(const file of files){
  const lines=(await readFile(file,'utf8')).trim().split('\n')
  for(const line of lines){
    if(!line.startsWith('{'))continue
    const row=JSON.parse(line)
    poses.set(row.id,row)
  }
}
const server=await createServer({configFile:false,optimizeDeps:{noDiscovery:true},
  server:{middlewareMode:true,ws:false,watch:null},appType:'custom'})
try{
  const {halls}=await server.ssrLoadModule('/src/ku-sci-a-layout.ts')
  const {drawHalls}=await server.ssrLoadModule('/src/ku-sci-a-halls.ts')
  const [, ,x,z]=halls[1].ring
  const heights=[]
  const batch={quad(){},tri(...args){
    for(const [a,y,c] of args.slice(0,3))if(a===x&&c===z)heights.push(y)
  }}
  drawHalls({tile:()=>batch})
  assert.ok(heights.length,'Missing west return roof vertex')
  const roof=new Vector3(x,Math.max(...heights),z)
  // Manually read at 1040 x 685 from six distinct panoramas listed in a.md.
  const refs={A09:[668,325],R1:[640,313],R2:[628,320],W1:[790,277],R6:[595,300],R4:[635,255]}
  for(const [id,[u,v]] of Object.entries(refs)){
    assert.ok(poses.has(id),'Missing camera '+id)
    const {pose,view}=poses.get(id)
    const camera=new PerspectiveCamera(view.fov,1040/685,.2,4800)
    camera.position.set(pose.x,pose.y+1.72,pose.z)
    camera.lookAt(pose.x+10*Math.sin(view.yaw),pose.y+1.7-9*view.pitch,pose.z+10*Math.cos(view.yaw))
    camera.updateMatrixWorld()
    const p=roof.clone().project(camera)
    const a=Math.round((1+p.x)*520),b=Math.round((1-p.y)*342.5)
    const error=Math.hypot(a-u,b-v)
    console.log(JSON.stringify({id,ref:[u,v],projected:[a,b],pixels:+error.toFixed(1)}))
    assert.ok(Math.max(Math.abs(p.x),Math.abs(p.y),Math.abs(p.z))<=1,id+' outside frustum')
  }
}finally{await server.close()}
