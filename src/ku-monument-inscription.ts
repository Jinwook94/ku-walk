import { poemCenter } from './ku-forest-layout'
import { CanvasTexture, Mesh, MeshStandardMaterial, PlaneGeometry, SRGBColorSpace } from 'three'
import type { Group } from 'three'
import type { Geography } from './geo'
import { campusYaw } from './ku-campus-layout'
import { monumentPoint, monumentInscription, kuMonumentCourt, kuMonumentDepth, kuMonumentLevel } from './ku-monument-layout'

export function addKuMonumentInscription(geo:Geography,world:Group) {
  const sheet=document.createElement('canvas')
  sheet.width=768
  sheet.height=352
  const ctx=sheet.getContext('2d')!
  const background=ctx.createLinearGradient(0,0,768,352)
  background.addColorStop(0,'#353b39')
  background.addColorStop(.6,'#303534')
  background.addColorStop(1,'#232b2c')
  ctx.fillStyle=background
  ctx.fillRect(0,0,768,352)
  ctx.strokeStyle='#747873'
  ctx.lineWidth=2
  ctx.strokeRect(5,5,758,342)
  ctx.font='44px "Noto Serif KR","AppleMyungjo",serif'
  ctx.fillStyle='#a4a397'
  ctx.shadowColor='#1e2221'
  ctx.shadowOffsetY=2
  ctx.fillText('〈自由! 너 永遠한 活火山이여!〉',55,90,654)
  ctx.font='37px "Noto Serif KR","AppleMyungjo",serif'
  ctx.fillText('아! 1960年 4月 18日!',63,231,654)
  const map=new CanvasTexture(sheet)
  map.colorSpace=SRGBColorSpace
  map.anisotropy=4
  const {u,y,w,h}=monumentInscription
  const material=new MeshStandardMaterial({map,roughness:.88,metalness:.04})
  const plane=new PlaneGeometry(w,h)
  const mesh=new Mesh(plane,material)
  const [x,z]=monumentPoint(u,-kuMonumentDepth*.5-.030)
  mesh.position.set(x,kuMonumentLevel(kuMonumentCourt.count,(a,b)=>geo.meshHeight(a,b))+y,z)
  mesh.rotation.y=campusYaw
  mesh.name='4.18 Monument inscription'
  world.add(mesh)
  return {dispose(){mesh.removeFromParent();plane.dispose();map.dispose();material.dispose()}}
}

export function addPoemTitle(geo:Geography,world:Group){
  const sheet=document.createElement('canvas')
  sheet.width=1024
  sheet.height=448
  const ctx=sheet.getContext('2d')!
  ctx.fillStyle='#373833'
  ctx.textAlign='center'
  ctx.font='bold 51px "AppleMyungjo", "Noto Serif KR", serif'
  for(const [i,line] of ['늬들','마음은','우리가','안다','조지훈'].entries()){
    for(const [j,ch] of [...line].entries())ctx.fillText(ch,850-i*82,91+j*58+(i===4?116:0))
  }
  ctx.font='bold 53px "AppleMyungjo", "Noto Serif KR", serif'
  for(const [i,ch] of [...'조지훈시비'].entries())ctx.fillText(ch,158,88+i*68)
  const map=new CanvasTexture(sheet)
  map.colorSpace=SRGBColorSpace
  map.anisotropy=4
  const material=new MeshStandardMaterial({map,transparent:true,depthWrite:false})
  const plane=new PlaneGeometry(3.66,1.60)
  const mesh=new Mesh(plane,material)
  const [x,z]=poemCenter
  mesh.position.set(x,geo.meshHeight(x,z)+1.75,z+.278)
  mesh.name='서관 조지훈 시비'
  world.add(mesh)
  return {dispose(){mesh.removeFromParent();plane.dispose();map.dispose();material.dispose()}}
}
