import {scienceMapRoads} from './ku-sci-f-access'
import { CanvasTexture, DodecahedronGeometry, Group, Mesh, MeshBasicMaterial, MeshStandardMaterial, PlaneGeometry, SRGBColorSpace } from 'three'
import type { Geography } from './geo'
import type { MetroFixtures } from './metro-fixtures'
import { campusWorld } from './ku-campus-layout'
import { lawDirectory } from './ku-law-approach-layout'
import { kuLawCafePoint } from './ku-law-cafe-layout'
import { eastDirectory } from './ku-plaza-east-layout'

// Project the campus footprints themselves so the board also follows map revisions.
function directoryFace(geo:Geography,lawMarker?:[number,number]) {
  const canvas=document.createElement('canvas')
  canvas.width=1536
  canvas.height=804
  const ctx=canvas.getContext('2d')!
  ctx.fillStyle='#ebe8df'
  ctx.fillRect(0,0,1536,804)
  ctx.save()
  ctx.beginPath()
  ctx.rect(12,89,803,697)
  ctx.clip()
  const offsetX=lawMarker ? 619 : 584, offsetY=lawMarker ? 326 : 342
  ctx.translate(offsetX,offsetY)
  ctx.scale(.55,.55)
  const path=(ring:number[])=>{
    ctx.beginPath()
    for(let i=0;i<ring.length;i+=2) ctx.lineTo(ring[i],ring[i+1])
  }
  ctx.strokeStyle='#ccc8bd'
  for(const [kind,width,,,,,ring] of scienceMapRoads(geo.data.roads)) {
    if(kind>5) continue
    path(ring)
    ctx.lineWidth=width
    ctx.stroke()
  }
  const halls=new Map<string,[number,number]>()
  for(const [,,,,name,[ring]] of geo.data.buildings) {
    if(!name || !/[관당홀원터교장실부동]$/.test(name) ||
      /서울대학교|용문고등학교|불교상담|승가원|젠터스|^\d+동/.test(name)) continue
    const x=ring[0],z=ring[1]
    if(x< -977 || x>260 || z< -407 || z>772) continue
    ctx.fillStyle='#672336'
    path(ring)
    ctx.fill()
    if(!halls.has(name)) halls.set(name,[x,z])
  }
  ctx.fillStyle='#d13939'
  ctx.beginPath()
  ctx.arc(...(lawMarker ?? campusWorld(eastDirectory.u,eastDirectory.v)),12,0,Math.PI*2)
  ctx.fill()
  ctx.restore()
  ctx.fillStyle='#392e2b'
  ctx.font='bold 25px sans-serif'
  ctx.fillText('고려대학교 서울캠퍼스 안내도',28,43)
  ctx.font='15px sans-serif'
  ctx.fillText('KOREA UNIVERSITY   CAMPUS MAP',28,69)
  if(lawMarker){
    ctx.fillStyle='#a31f37'
    ctx.font='bold 18px sans-serif'
    ctx.fillText('현 위치',offsetX+.55*lawMarker[0]+10,offsetY+.55*lawMarker[1]-5)
    ctx.font='15px sans-serif'
  }
  const entries=[...halls].sort((a,b)=>a[0].localeCompare(b[0],'ko')).slice(0,64)
  for(let col=0;col<2;col++) {
    const x=828+col*348
    ctx.fillStyle='#612539'
    ctx.fillRect(x,24,325,28)
    ctx.fillStyle='#fff'
    ctx.fillText(col?'건물 안내   02':'건물 안내   01',x+12,44)
    for(const [index,[name,[px,pz]]] of entries.slice(col*32,col*32+32).entries()) {
      const n=String(col*32+index+1).padStart(2,'0')
      ctx.fillStyle='#423739'
      ctx.fillText(n+'     '+name,x+6,75+index*22,310)
      ctx.fillText(n,offsetX+.55*px,offsetY-4+.55*pz)
    }
  }
  return canvas
}

export function addLawDirectory(world:Group,geo:Geography) {
  const {u,d,width,height,center}=lawDirectory
  const [x,z]=kuLawCafePoint(u,d)
  const [fx,fz]=kuLawCafePoint(u,d+.068)
  const map=new CanvasTexture(directoryFace(geo,[x,z]))
  map.colorSpace=SRGBColorSpace
  map.anisotropy=8
  const panel=new Mesh(new PlaneGeometry(width,height),new MeshBasicMaterial({map,color:0xbcbac1}))
  panel.name='법학관 신관 · 캠퍼스 안내도'
  panel.position.set(fx,geo.meshHeight(x,z)+.263+center,fz)
  panel.rotation.y=Math.atan2(fx-x,fz-z)
  world.add(panel)
  return {dispose(){
    panel.removeFromParent()
    panel.geometry.dispose()
    panel.material.dispose()
    map.dispose()
  }}
}

export function addEastDirectory(group:Group,fixtures:MetroFixtures,geo:Geography,stone:MeshStandardMaterial) {
  const {u,v,width,height}=eastDirectory
  const ground=(a:number,b:number)=>geo.meshHeight(...campusWorld(a,b))
  const base=ground(u,v)+.34
  const frame=new MeshStandardMaterial({color:'#302e2a',roughness:.48,metalness:.37})
  const textures:CanvasTexture[]=[],panels:Mesh<PlaneGeometry,MeshBasicMaterial>[]=[]
  function face(sheet:HTMLCanvasElement,x:number,y:number,z:number,w:number,h:number,tilt=0) {
    const map=new CanvasTexture(sheet)
    map.colorSpace=SRGBColorSpace
    map.anisotropy=8
    const panel=new Mesh(new PlaneGeometry(w,h),new MeshBasicMaterial({map,transparent:true}))
    panel.position.set(x,y,-z)
    panel.rotation.x=tilt
    group.add(panel)
    textures.push(map)
    panels.push(panel)
  }
  const sheet=directoryFace(geo)
  for(const side of [-1,1]) fixtures.box(frame,u+side*(width/2+.04),base+1,-v,.07,2.55,.09)
  fixtures.box(frame,u,base+1.46,-v,width+.08,height+.12,.095)
  face(sheet,u,base+1.46,v-.05,width,height)
  const heading=document.createElement('canvas')
  heading.width=1024
  heading.height=64
  const ctx=heading.getContext('2d')!
  ctx.fillStyle='#292925'
  ctx.fillRect(0,0,1024,64)
  ctx.fillStyle='#eeeade'
  ctx.font='bold 34px sans-serif'
  ctx.fillText('캠퍼스 안내도   CAMPUS MAP',16,46)
  face(heading,u,base+2.26,v-.049,width+.11,.166)
  // Low tilted information panel against the front edge of the planting.
  const sx=u+3.58,sv=v-.29,sy=ground(sx,sv)
  fixtures.box(stone,sx,sy+.36,-sv,.93,.66,.49)
  const small=document.createElement('canvas')
  small.width=640
  small.height=548
  const smallCtx=small.getContext('2d')!
  smallCtx.fillStyle='#77203b'
  smallCtx.fillRect(0,0,640,548)
  smallCtx.drawImage(sheet,0,0,816,804,7,31,626,478)
  face(small,sx,sy+.91,sv-.14,.96,.84,-.72)

  const rock=new DodecahedronGeometry(1,1)
  const vertices=rock.getAttribute('position')
  for(let i=0;i<vertices.count;i++) {
    const x=vertices.getX(i),y=vertices.getY(i),z=vertices.getZ(i)
    const dip=Math.exp(-Math.pow((x+.13)*5,2))*.32
    vertices.setXYZ(i,x*1.38+.11*y,Math.max(-.81,y*(1-dip)+.075*Math.sin(x*12+z*3)),Math.min(z,.70)*.74)
  }
  rock.computeVertexNormals()
  const marker=new Mesh(rock,stone)
  const rx=u-3.15,ry=ground(rx,v)+.94
  marker.position.set(rx,ry,-v-.30)
  group.add(marker)
  const engraving=document.createElement('canvas')
  engraving.width=1024
  engraving.height=64
  const ink=engraving.getContext('2d')!
  ink.fillStyle='#251f19'
  ink.font='bold 53px serif'
  ink.textAlign='center'
  ink.fillText('自由  正義  眞理의 廣場',512,52)
  face(engraving,rx,ry+.15,v-.221,2.32,.164)
  return {dispose(){
    for(const panel of panels) {panel.geometry.dispose();panel.material.dispose()}
    for(const texture of textures) texture.dispose()
    rock.dispose()
    frame.dispose()
  }}
}
