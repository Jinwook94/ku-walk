import {PaintedTexture} from './ku-artwork'
import {
  CanvasTexture, CylinderGeometry, Group, InstancedMesh, Matrix4, Mesh, MeshBasicMaterial,
  MeshStandardMaterial, PlaneGeometry, RepeatWrapping, SphereGeometry, SRGBColorSpace,
} from 'three'
import type { MetroFixtures } from './metro-fixtures'
import {
  campusB1, graduateRoomCarrels, graduateRoomEntry, graduateRoomFloors, graduateRoomGroupTable,
  graduateRoomIslands, graduateRoomPiers, graduateRoomPlants, graduateRoomWalls, graduateRoomWindow,
  inGraduateRoom, readingPoint,
} from './ku-campus-layout'

export function addGraduateReadingRoom(campus:Group, fixtures:MetroFixtures) {
  const room = new Group()
  const [originU,originV] = readingPoint(0,0)
  room.position.set(originU,campusB1,-originV)
  campus.add(room)
  const resources:{dispose():void}[] = []
  const finish = (color:string,roughness=.72,metalness=0) => {
    const material = new MeshStandardMaterial({color,roughness,metalness,emissive:color,emissiveIntensity:.12})
    material.onBeforeCompile=shader=>{
      shader.fragmentShader=shader.fragmentShader.replace('#include <lights_fragment_end>',`
        #include <lights_fragment_end>
        reflectedLight.directDiffuse *= 0.14;
        reflectedLight.directSpecular *= 0.25;
        reflectedLight.indirectDiffuse *= 0.79;
      `)
    }
    resources.push(material)
    return material
  }
  const paint=finish('#bdc8a4'), ceiling=finish('#deded6'), skirting=finish('#777b70')
  const desk=finish('#eaeae4'), edge=finish('#e1ded2'), chair=finish('#93ab96'), hub=finish('#737a70')
  const aluminum=finish('#c7cfcc',.40,.36), rubber=finish('#303737'), light=finish('#fff8e7')
  light.emissiveIntensity=.92
  const wood=finish('#9d805d'), moss=[finish('#657936'),finish('#788b43'),finish('#8c9851')]
  const leaf=[finish('#355639'),finish('#496a40'),finish('#537748')]
  const frosted=finish('#c7d6cb',.42), glass=finish('#87aaac',.15)
  glass.transparent=true
  glass.opacity=.23
  glass.depthWrite=false
  frosted.transparent=true
  frosted.opacity=.79
  frosted.depthWrite=false
  const slate=finish('#a7a4a3',.39)
  const floorTile=document.createElement('canvas')
  floorTile.width=floorTile.height=128
  const ctx=floorTile.getContext('2d')!
  const pixels=ctx.createImageData(128,128)
  let seed=103
  for(let i=0;i<pixels.data.length;i+=4) {
    seed=(Math.imul(seed,1664525)+1013904223)>>>0
    const value=197+(seed>>>27)-16
    pixels.data[i]=value
    pixels.data[i+1]=value-1
    pixels.data[i+2]=value
    pixels.data[i+3]=255
  }
  ctx.putImageData(pixels,0,0)
  ctx.fillStyle='#a7a3a0'
  ctx.fillRect(0,0,128,1)
  ctx.fillRect(0,0,1,128)
  const tile=new CanvasTexture(floorTile)
  tile.wrapS=tile.wrapT=RepeatWrapping
  tile.colorSpace=SRGBColorSpace
  slate.map=tile
  slate.bumpMap=tile
  slate.bumpScale=.012
  resources.push(tile)

  const box=(material:MeshStandardMaterial,x:number,y:number,z:number,w:number,h:number,d:number,angle=0) =>
    fixtures.box(material,x+originU,y+campusB1,-z-originV,w,h,d,angle)
  type Instance = [number,number,number,number,number,number]
  const circles=new Map<MeshStandardMaterial,Instance[]>()
  const greenery=new Map<MeshStandardMaterial,Instance[]>()
  const instance=(batch:Map<MeshStandardMaterial,Instance[]>,material:MeshStandardMaterial,shape:Instance) => {
    const items=batch.get(material)
    if(items) items.push(shape)
    else batch.set(material,[shape])
  }
  const round=(material:MeshStandardMaterial,x:number,y:number,z:number,r:number,h:number) =>
    instance(circles,material,[x,y,z,2*r,h,2*r])
  const wall=(l:number,f:number,r:number,b:number) => {
    box(paint,(l+r)/2,1.62,(f+b)/2,r-l+.18,3.24,b-f+.18)
    box(skirting,(l+r)/2,.055,(f+b)/2,r-l+.202,.11,b-f+.202)
  }
  for(const [l,f,r,b] of graduateRoomFloors) {
    const geometry=new PlaneGeometry(r-l,b-f)
    const uv=geometry.attributes.uv
    for(let i=0;i<uv.count;i++) uv.setXY(i,(l+uv.getX(i)*(r-l))/.60,(f+uv.getY(i)*(b-f))/.60)
    const surface=new Mesh(geometry,slate)
    surface.rotation.x=-Math.PI/2
    surface.position.set((l+r)/2-originU,.012,originV-(f+b)/2)
    room.add(surface)
    resources.push(geometry)
    box(ceiling,(l+r)/2-originU,3.243,(f+b)/2-originV,r-l,.045,b-f)
  }
  for(const [l,f,r,b] of graduateRoomWalls) wall(l,f,r,b)
  for(const [x,z,w] of graduateRoomPiers) {
    box(paint,x,1.62,z,w,3.24,w)
    box(skirting,x,.065,z,w+.035,.13,w+.035)
  }

  const {x,front,jambs:[lower,upper],back,gateX,gateDividers}=graduateRoomEntry
  for(const [from,to] of [[front,lower],[upper,back]]) {
    const mid=(from+to)/2
    box(glass,x,1.55,mid,.018,3.1,to-from)
    box(frosted,x-.014,1.20,mid,.018,1.04,to-from)
    for(const y of [.07,.70,1.72,2.53,3.10]) box(aluminum,x,y,mid,.075,.052,to-from)
  }
  for(const z of [front,lower,upper,back]) box(aluminum,x,1.56,z,.080,3.11,.067)
  box(aluminum,x,2.52,(lower+upper)/2,.095,.068,upper-lower)
  box(glass,x,2.80,(lower+upper)/2,.027,.55,upper-lower)
  for(const z of [lower,upper]) {
    const mid=x+.44
    box(glass,mid,1.28,z,.84,2.46,.021)
    box(frosted,mid,1.19,z,.83,1.02,.032)
    for(const X of [x+.031,x+.86]) box(aluminum,X,1.27,z,.049,2.49,.041)
    for(const y of [.06,.72,1.70,2.505]) box(aluminum,mid,y,z,.86,.044,.044)
    box(rubber,x+.78,1.19,z,.029,.71,.085)
  }
  for(const z of gateDividers) {
    box(desk,gateX,.48,z,.78,.96,.23)
    box(aluminum,gateX,1.00,z,.76,.08,.22)
    box(rubber,gateX-.21,1.046,z,.16,.017,.14)
    box(light,gateX-.225,1.059,z,.06,.008,.048)
  }
  const signMap=new PaintedTexture(1024,190,sign=>{
    sign.fillStyle='#333d36'
    sign.textAlign='center'
    sign.font='600 58px system-ui,sans-serif'
    sign.fillText('103  대학원 열람실',512,82)
    sign.font='42px system-ui,sans-serif'
    sign.fillText('Graduate Reading Room',512,140)
  })
  signMap.colorSpace=SRGBColorSpace
  const signMaterial=new MeshBasicMaterial({map:signMap,transparent:true,depthWrite:false})
  const signGeometry=new PlaneGeometry(1.70,.32)
  const title=new Mesh(signGeometry,signMaterial)
  title.rotation.y=-Math.PI/2
  title.position.set(x-.04,2.79,-(lower+upper)/2)
  room.add(title)
  resources.push(signMap,signMaterial,signGeometry)

  const window=graduateRoomWindow
  const windowDepth=window.back-window.front
  const windowCenter=(window.front+window.back)/2
  box(glass,window.x,1.67,windowCenter,.029,3.15,windowDepth)
  for(const y of [.13,.88,1.65,2.43,3.13]) box(aluminum,window.x,y,windowCenter,.077,.052,windowDepth)
  for(let i=0;i<=6;i++) {
    const z=window.front+i*windowDepth/6
    box(aluminum,window.x,1.66,z,.078,3.08,.056)
    box(desk,window.x+.30,.52,z,.55,1.04,.061)
  }
  box(desk,window.x+.30,1.059,windowCenter,.56,.070,windowDepth-.08)
  for(let i=0;i<6;i++) {
    const z=window.front+(i+.50)*windowDepth/6
    round(aluminum,window.x+.44,2.89,z,.009,.62)
    round(desk,window.x+.44,2.54,z,.128,.112)
    round(light,window.x+.44,2.476,z,.112,.014)
  }

  function officeChair(x:number,z:number,facing:number) {
    box(chair,x,.467,z,.44,.072,.43)
    box(chair,x,.752,z+.205*facing,.441,.355,.081)
    for(const side of [-1,1]) {
      box(edge,x+.223*side,.745,z+.210*facing,.038,.374,.088)
      box(hub,x+.225*side,.54,z,.028,.179,.045)
      box(edge,x+.225*side,.63,z,.067,.036,.305)
    }
    round(hub,x,.238,z,.034,.36)
    for(let i=0;i<5;i++) {
      const angle=i*Math.PI*2/5
      box(edge,x+.126*Math.sin(angle),.094,z-.126*Math.cos(angle),.034,.032,.25,angle)
      round(hub,x+.222*Math.sin(angle),.049,z-.222*Math.cos(angle),.035,.088)
    }
  }
  for(const [x,z] of graduateRoomIslands) {
    box(desk,x,.755,z,1.61,.055,1.10)
    box(edge,x,1.003,z,1.61,.449,.056)
    box(edge,x,1.003,z,.055,.449,1.10)
    for(const dx of [-.774,.774]) {
      box(desk,x+dx,.517,z,.062,1.03,1.095)
      box(edge,x+dx,1.067,z,.063,.332,1.095)
    }
    for(const side of [-1,1]) for(const dx of [-.406,.406]) officeChair(x+dx,z+.70*side,side)
  }
  for(const {x,y:z,facing} of graduateRoomCarrels) {
    box(desk,x,.755,z+.32*facing,1.52,.053,.60)
    for(const dx of [-.773,.773]) box(desk,x+dx,.697,z,.061,1.39,1.25)
    box(edge,x,1.11,z+.634*facing,1.55,.55,.062)
    officeChair(x+.32,z-.195*facing,-facing)
  }
  const {x:tableX,y:tableZ}=graduateRoomGroupTable
  box(desk,tableX,.766,tableZ,5.03,.063,1.50)
  box(edge,tableX,1.070,tableZ,4.95,.55,.064)
  for(const dx of [-2.20,0,2.20]) box(desk,tableX+dx,.387,tableZ,.069,.74,1.43)
  for(const side of [-1,1]) for(const dx of [-1.87,-.64,.64,1.87]) officeChair(tableX+dx,tableZ+.81*side,side)
  for(const [x,z] of graduateRoomPlants) {
    round(desk,x,.295,z,.23,.59)
    round(wood,x,.588,z,.205,.038)
    round(wood,x,.978,z,.031,.785)
    for(let i=0;i<22;i++) {
      const angle=i*2.39996
      const radius=.10+(i%6)*.041
      instance(greenery,leaf[i%leaf.length],[x+Math.cos(angle)*radius,1.14+(i%7)*.058,z+Math.sin(angle)*radius,.22,.13,.18])
    }
  }
  // Timber battens and planted panels on the rear feature wall.
  for(let i=0;i<103;i++) {
    const x=183.66+i*.138
    const cluster=Math.floor(i/12)
    if(cluster%2===0) {
      box(moss[cluster%moss.length],x,1.51,69.263,.139,2.78,.055)
      for(let j=0;j<12;j++) instance(greenery,moss[(i+j)%moss.length],
        [x, .28+j*.22,69.216+(i%3)*.012,.126,.20,.087])
    } else box(wood,x,1.58,69.236,.071,2.98,.075)
  }
  for(let x=182.18;x<198;x+=1.77) {
    for(let z=49.22;z<69;z+=1.70) {
      if(!inGraduateRoom(...readingPoint(x,z))) continue
      round(aluminum,x,3.214,z,.114,.026)
      round(light,x,3.196,z,.090,.020)
    }
  }
  for(const [batch,geometry] of [[circles,new CylinderGeometry(.5,.5,1,14)],
    [greenery,new SphereGeometry(.5,7,5)]] as const) {
    const matrix=new Matrix4()
    for(const [material,items] of batch) {
      const mesh=new InstancedMesh(geometry,material,items.length)
      for(const [i,[x,y,z,w,h,d]] of items.entries()) {
        matrix.makeScale(w,h,d).setPosition(x,y,-z)
        mesh.setMatrixAt(i,matrix)
      }
      mesh.computeBoundingSphere()
      room.add(mesh)
      resources.push(mesh)
    }
    resources.push(geometry)
  }
  return {dispose() { for(const resource of resources) resource.dispose() }}
}
