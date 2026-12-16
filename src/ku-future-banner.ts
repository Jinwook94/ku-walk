import { CanvasTexture, Group, Mesh, MeshStandardMaterial, PlaneGeometry, SRGBColorSpace } from 'three'
import { bannerBay } from './ku-future-east'
import type { Geography } from './geo'
import tigerUrl from './assets/ku-banner-tiger.svg'
import crestUrl from './assets/ku-campus-crest.png'

export function addFutureBanner(world:Group,geo:Geography){
  const canvas=document.createElement('canvas')
  canvas.width=720
  canvas.height=1280
  const ctx=canvas.getContext('2d')!
  const gold='#e3bb7d',ivory='#fff9ef'
  const cloth=ctx.createLinearGradient(0,0,0,1280)
  cloth.addColorStop(0,'#891c3c')
  cloth.addColorStop(.55,'#68142d')
  cloth.addColorStop(1,'#801e39')
  ctx.fillStyle=cloth
  ctx.fillRect(0,0,720,1280)
  ctx.strokeStyle=gold
  ctx.lineWidth=2
  ctx.strokeRect(21,22,678,1232)
  ctx.textAlign='center'
  function text(label:string,y:number,size:number,width:number,weight=700,color=ivory,x=360){
    ctx.fillStyle=color
    ctx.font=weight+' '+size+'px "Apple SD Gothic Neo","Malgun Gothic",Arial,sans-serif'
    ctx.fillText(label,x,y,width)
  }
  text('고려대학교',253,48,234)
  text('KOREA UNIVERSITY',282,21,228)
  text('2026 중앙일보 대학평가',423,56,614,800)
  text('종합',639,125,218,900,ivory,155)
  text('1',639,136,76,900,gold,319)
  text('위',639,125,110,900,ivory,408)
  text('The JoongAng University Rankings 2026',762,31,600,600)
  text('No.1 Overall',850,72,580,800)
  ctx.fillStyle=gold
  ctx.fillRect(60,957,600,2)
  text('학문분야 평가',1056,51,580,800)
  text('최우수등급 최다 획득',1123,51,580,800)
  text('Most Top-Rated Academic Fields',1182,30,590,600)
  for(let x=0;x<720;x++){
    const fold=.019*Math.sin(x*.124)+.015*Math.cos(x*.048)
    ctx.fillStyle='rgba('+(fold<0?'0,0,0,':'255,205,212,')+Math.abs(fold)+')'
    ctx.fillRect(x,0,1,1280)
  }
  const map=new CanvasTexture(canvas)
  map.colorSpace=SRGBColorSpace
  map.anisotropy=4
  const crest=new Image(),tiger=new Image()
  crest.onload=()=>{
    ctx.save()
    ctx.filter='grayscale(1) brightness(1.6)'
    ctx.drawImage(crest,0,104,217,190,309,99,102,98)
    ctx.filter='none'
    ctx.fillStyle=ivory
    ctx.strokeStyle=ivory
    ctx.strokeRect(311,65,98,33)
    text('KOREA',90,25,92)
    ctx.restore()
    map.needsUpdate=true
  }
  crest.src=crestUrl
  tiger.onload=()=>{
    ctx.drawImage(tiger,458,462,216,225)
    map.needsUpdate=true
  }
  tiger.src=tigerUrl
  const {width,top,bottom,center}=bannerBay
  const banner=new Mesh(new PlaneGeometry(width,top-bottom),new MeshStandardMaterial({map}))
  // First plaza-facing wall, measured from the corner of the south frontage.
  const angle=Math.atan2(19.6,-23.2)
  banner.rotation.y=angle
  banner.position.set(-197.1+center*Math.cos(angle)+.31*Math.sin(angle),
    geo.rawHeight(-249,199.6)-.18+(top+bottom)/2,200.6-center*Math.sin(angle)+.31*Math.cos(angle))
  world.add(banner)
  return {dispose(){
    crest.onload=null
    tiger.onload=null
    world.remove(banner)
    banner.geometry.dispose()
    banner.material.dispose()
    map.dispose()
  }}
}
