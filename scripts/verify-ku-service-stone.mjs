import assert from 'node:assert/strict'
import {after,test} from 'node:test'
import {createServer} from 'vite'
const server=await createServer({configFile:false,server:{middlewareMode:true,hmr:false,watch:null},optimizeDeps:{noDiscovery:true}})
after(()=>server.close())
const load=name=>server.ssrLoadModule('/src/'+name+'.ts')
const {GeometryBatch}=await load('meshes')
const {drawMainServiceStone}=await load('ku-main-service')
const {mainServicePoint,mainServiceBlocks,serviceLight,serviceTrees,annexOut}=await load('ku-main-service-layout')

test('Four wing windows and two gable windows sit behind the stone and ironwork',()=>{
  const batch=new GeometryBatch()
  drawMainServiceStone(batch,{meshHeight:()=>0})
  assert.ok(batch.positions.every(Number.isFinite)&&batch.normals.every(Number.isFinite))
  const [x,z]=mainServicePoint(0,0)
  const depth=[]
  for(let i=0;i<batch.details.length;i+=2){
    if(batch.details[i]!==22||batch.details[i+1]!==.38)continue
    const k=i*1.5
    depth.push(Math.round(100*((batch.positions[k]-x)*annexOut[0]+(batch.positions[k+2]-z)*annexOut[1])))
  }
  assert.deepEqual(depth.sort((a,b)=>a-b),[...Array(16).fill(-139),...Array(8).fill(-70)])
})

test('Service grove trunks and light block feet but the fork remains passable',()=>{
  const blocks=(u,d)=>mainServiceBlocks(...mainServicePoint(u,d),0,.29,()=>0)
  for(const [u,d] of [...serviceTrees,serviceLight])assert.ok(blocks(u,d))
  for(let i=0;i<20;i++)assert.equal(blocks(35.9-i*.11,1+i*.48),false)
})
