import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {after,test} from 'node:test'
import {Color,DoubleSide,Group,MeshBasicMaterial,Raycaster,Vector3} from 'three'
import {createServer} from 'vite'

const server=await createServer({configFile:false,optimizeDeps:{noDiscovery:true},
  server:{middlewareMode:true,ws:false,watch:null},appType:'custom'})
after(()=>server.close())
const {Geography}=await server.ssrLoadModule('/src/geo.ts')
const {buildMeshes,GeometryBatch}=await server.ssrLoadModule('/src/meshes.ts')
const data=JSON.parse(readFileSync(new URL('../public/world/korea-university.json',import.meta.url),'utf8'))
const geo=new Geography(data)
const segments=geo.segments.slice()
const material=new MeshBasicMaterial({side:DoubleSide})
const scene=await buildMeshes(geo,material,new AbortController().signal,async()=>{})
const roads=scene.children.filter(mesh=>mesh.name.startsWith('Road tile '))

// Intersect the actual packed geometry, including triangles from neighbouring tiles.
// Sampling away from shared edges distinguishes duplicate pavement from a shared seam.
function layers(x,z) {
  const y=geo.meshHeight(x,z)
  const ray=new Raycaster(new Vector3(x,y+.26,z),new Vector3(0,-1,0),0,.11)
  return ray.intersectObjects(roads,false).map(({object,point,face})=>{
    const {detail,pigment}=object.geometry.attributes
    return {kind:detail.getX(face.a),red:pigment.getX(face.a),lift:point.y-y}
  })
}

function pavement(x,z) {
  const base=layers(x,z).filter(hit=>Math.abs(hit.lift-.175)<.004)
  assert.equal(base.length,1,JSON.stringify({x,z,base}))
  return base[0]
}

test('인문관 앞 굽은 차도와 자유마루 횡단로에는 차도 한 겹만 남고 양옆 보도는 이어진다',()=>{
  for(const [x,z] of [[-341.31,195.86],[-341.14,195.83],[-347.64,214.9]]) {
    assert.ok(pavement(x,z).red<.2)
  }
  assert.ok(pavement(-343.36,194.87).red>.3)
  assert.ok(pavement(-339.03,197.66).red>.3)
})

test('안암역 대각선 횡단보도는 보행 링크와 보충 포장이 차도에 겹치지 않고 흰 줄을 유지한다',()=>{
  for(const [x,z] of [[-548.34,377.25],[-547.88,377.72],[-544.82,376.38],[-546.94,363.92],[-541,385.33]]) {
    assert.ok(pavement(x,z).red<.12)
  }
  assert.ok(layers(-547.88,377.72).some(hit=>hit.kind===5&&hit.lift>.21))
  assert.ok(!layers(-548.34,377.25).some(hit=>hit.kind===5))
  assert.ok(segments.every((segment,i)=>segment===geo.segments[i]))
})

test('종암교의 측량된 교면과 접속부에 지상 도로가 겹치지 않는다',()=>{
  for(const [x,z] of [[318.51,-169.065],[319.319,-167.429]]){
    const surface=layers(x,z).filter(hit=>hit.kind===4||hit.kind===47)
    assert.deepEqual(surface.map(hit=>hit.kind),[47])
  }
})

test('백주년기념관 회랑, 서관 계단, 상가와 하나광장 출입구의 같은 높이에 윗면이 하나만 있다',()=>{
  const meshes=scene.children.filter(m=>m.isMesh)
  for(const [x,y,z] of [
    [-86.3232,29.758,70.32074],[-83.74669,29.758,68.03555],[-96.42978,29.758,62.74026],
    [-352.347,40.816,106.736],[-499.235,29.52993,338.46734],[-491.684,29.217,351.747],
    [-544.656,30.21,252.957],[-321.456,27.79,346.855],[-51.088,24.81,-329.465],
  ]) {
    const ray=new Raycaster(new Vector3(x,y+.003,z),new Vector3(0,-1,0),0,.006)
    const hits=ray.intersectObjects(meshes,false).filter(h=>h.object.geometry.attributes.normal.getY(h.face.a)>.9)
    assert.equal(hits.length,1,JSON.stringify({x,y,z,hits:hits.map(h=>[h.object.name,h.point.y])}))
  }
})

test('상가 기초와 지하 벽은 마감재 아래에서 끝나고 바닥 높이는 유지된다',async()=>{
  const {createRowKit}=await server.ssrLoadModule('/src/ku-anam138.ts')
  const world=new Group()
  const k=createRowKit(world,{x:0,z:0,ax:1,az:0,width:10})
  k.finishedFloor(k.grey,k.wood,5,6,29.31,10,12,1.082,.036,5,3.5,10,7)
  k.underFloor(k.wall,5,.08,10,.16,26,29.31,.036)
  k.f.attach(k.g)
  world.updateMatrixWorld(true)
  try {
    for(const [d,expected] of [[.067,[29.31,29.274,28.228]],[3,[29.31,29.274]],[8,[29.274]]]){
      const ray=new Raycaster(new Vector3(3.57,30,-d),new Vector3(0,-1,0))
      const heights=ray.intersectObject(world,true).map(h=>h.point.y)
      assert.deepEqual(heights.map(y=>Number(y.toFixed(4))),expected)
    }
  } finally {
    for(const r of k.resources)r.dispose()
  }
})

test('타일 분할은 부분 겹침만 제거하고 경계, UV, 층간 높이를 보존한다',()=>{
  const batch=new GeometryBatch(),group=new Group(),up=[0,1,0]
  function surface(x,z,w,d,y,kind){
    batch.quad([x,y,z],[x+w,y,z],[x+w,y,z+d],[x,y,z+d],new Color(kind),up,kind,0,w,d)
  }
  surface(0,0,8,6,1,20)
  surface(1,2,6,1,1,21)
  surface(2,1,1,4,1,8)
  surface(0,0,8,6,4,45)
  surface(8,0,1,6,1,7)
  batch.partitionFloorFaces()
  batch.finish(group,material,'test')
  const mesh=group.children[0]
  const {position,textureMeters,detail}=mesh.geometry.attributes
  for(let i=0;i<position.count;i++){
    if(detail.getX(i)!==20)continue
    assert.ok(Math.abs(position.getX(i)-textureMeters.getX(i))<1e-5)
    assert.ok(Math.abs(position.getZ(i)-textureMeters.getY(i))<1e-5)
  }
  // Uneven spacing avoids samples landing on the triangulation diagonal.
  for(let x=.0431;x<9;x+=.1123)for(let z=.0357;z<6;z+=.1345){
    const hits=new Raycaster(new Vector3(x,5,z),new Vector3(0,-1,0)).intersectObject(mesh)
    const kind=x>8?7:x>2&&x<3&&z>1&&z<5?8:x>1&&x<7&&z>2&&z<3?21:20
    assert.deepEqual(hits.map(hit=>detail.getX(hit.face.a)),x>8?[7]:[45,kind],JSON.stringify({x,z}))
  }
  mesh.geometry.dispose()
})

test('다른 재질의 계단 코와 슬래브는 겹치는 부피만 빠지고 완성 높이는 일정하다',async()=>{
  const {partitionFloorBoxes}=await server.ssrLoadModule('/src/ku-floor-boxes.ts')
  const stone={id:1},trim={id:2},wall={id:3},pane={transparent:true}
  const boxes=new Map([
    [stone,[[0,1,0,6,2,4]]], [trim,[[.5,1.99,0,2,.02,.1]]],
    [wall,[[0,.5,1,3,3,.15]]], [pane,[[0,1.9,0,2,.2,2]]],
  ].map(([m,parts])=>[Object.assign(m,{depthWrite:true}),parts]))
  partitionFloorBoxes(boxes)
  const tops=(x,z)=>[...boxes].flatMap(([m,parts])=>parts.filter(([u,y,v,w,h,d])=>
    !m.transparent && Math.abs(x-u)<w/2 && Math.abs(z-v)<d/2 && Math.abs(y+h/2-2)<1e-6).map(()=>m))
  assert.deepEqual(tops(.02,.01),[trim])
  assert.deepEqual(tops(.02,1.01),[stone])
  assert.deepEqual(tops(1.86,.01),[stone])
  assert.deepEqual(boxes.get(pane),[[0,1.9,0,2,.2,2]])
})

test('도로와 건물 사이도 경계를 공유하고 경사면과 위층은 원래 높이를 지킨다',()=>{
  const group=new Group(),planes=new Map(),up=[0,1,0]
  const road=new GeometryBatch(),building=new GeometryBatch()
  const add=(batch,x,w,base,slope,kind)=>{
    const pt=(u,z)=>[u,base+slope*u,z]
    batch.quad(pt(x,0),pt(x+w,0),pt(x+w,3),pt(x,3),new Color(kind),up,kind)
  }
  add(road,0,4,2,0,21)
  add(road,0,8,4,.1,20)
  add(road,2,1,4,.1,45)
  add(building,3,4,2,0,45)
  add(building,0,7,5,0,20)
  road.partitionFloorFaces(planes,true)
  building.partitionFloorFaces(planes)
  road.finish(group,material,'road')
  building.finish(group,material,'building')
  for(const x of [1.17,2.75,3.1,3.71,4.29,6.88]){
    const ray=new Raycaster(new Vector3(x,6,1.37),new Vector3(0,-1,0))
    const hits=ray.intersectObjects(group.children)
    assert.equal(hits.length,3)
    assert.equal(hits[0].point.y,5)
    assert.ok(Math.abs(hits[1].point.y-(4+x*.1))<1e-5)
    assert.equal(hits[2].object.name,x<4?'road':'building')
  }
  for(const mesh of group.children)mesh.geometry.dispose()
})
