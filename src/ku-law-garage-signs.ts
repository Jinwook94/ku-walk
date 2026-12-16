import { CanvasTexture, DoubleSide, Group, Mesh, MeshBasicMaterial, PlaneGeometry, SRGBColorSpace } from 'three'
import type { Geography } from './geo'
import { kuLawCafePoint as point } from './ku-law-cafe-layout'
import { lawGarage, lawGarageY } from './ku-law-garage-layout'

const font='900 80px "Apple SD Gothic Neo","Malgun Gothic",sans-serif'
function canvas(width:number,height:number) {
  const c=document.createElement('canvas')
  c.width=width
  c.height=height
  const ctx=c.getContext('2d')!
  ctx.textAlign='center'
  ctx.textBaseline='middle'
  ctx.font=font
  return ctx
}

function lintel(){
  const ctx=canvas(1024,197)
  ctx.fillStyle='#27498b'
  ctx.fillRect(0,0,440,197)
  ctx.strokeStyle='#f6f5ef'
  ctx.lineWidth=5
  ctx.strokeRect(9,9,421,179)
  ctx.fillStyle='#f6f5ef'
  ctx.font='bold 58px sans-serif'
  ctx.fillText('주차장 출입구',220,62,397)
  ctx.fillText('출차 시 진입금지',220,136,405)
  ctx.fillStyle='#e8bf50'
  ctx.fillRect(440,0,584,197)
  ctx.fillStyle='#24201d'
  ctx.font=font
  ctx.fillText('제한높이',626,106,326)
  ctx.fillStyle='#fbf9ee'
  ctx.beginPath()
  ctx.arc(908,98,80,0,Math.PI*2)
  ctx.fill()
  ctx.strokeStyle='#982b30'
  ctx.lineWidth=15
  ctx.stroke()
  ctx.fillStyle='#19191b'
  ctx.font='900 54px sans-serif'
  ctx.fillText('2.3m',908,103,135)
  for(const y of [30,166]) {
    ctx.beginPath()
    ctx.moveTo(884,y)
    ctx.lineTo(932,y)
    ctx.lineTo(908,y===30 ? 65 : 136)
    ctx.fill()
  }
  return ctx.canvas
}

function warning(){
  const ctx=canvas(170,680)
  ctx.fillStyle='#f0e6cb'
  ctx.fillRect(0,0,170,680)
  ctx.fillStyle='#385f50'
  ctx.fillRect(14,15,142,650)
  ctx.fillStyle='#f3f1ea'
  ctx.font='bold 116px sans-serif'
  for(const [i,c] of [...'출차주의'].entries())ctx.fillText(c,85,110+154*i)
  return ctx.canvas
}

function paint(){
  const ctx=canvas(768,1024)
  ctx.fillStyle='#dbd9ce'
  for(const [row,text] of ['출차시','진입금지'].entries()){
    const cell=768/text.length
    for(const [i,c] of [...text].entries()){
      ctx.save()
      ctx.translate(cell*(i+.5),row*512+271)
      ctx.scale(cell/81,6.31)
      ctx.fillText(c,0,0)
      ctx.restore()
    }
  }
  // Stable chips with more wear along the wheel tracks.
  let state=1949
  const rand=()=>((state=Math.imul(1664525,state)+1013904223>>>0)/4294967296)
  ctx.globalCompositeOperation='destination-out'
  for(let i=0;i<11700;i++){
    const x=rand()*768, y=rand()*1024
    ctx.globalAlpha=.24+rand()*.73
    ctx.fillRect(x,y,rand()*4,rand()*(Math.abs(x-384)>218 ? 7 : 4))
  }
  return ctx.canvas
}

export function addLawGarageLabels(world:Group,geo:Geography){
  const {left,right,face,hinge}=lawGarage
  const group=new Group()
  group.name='법학관 신관 · 주차장 표지와 노면 도색'
  const resources:{dispose():void}[]=[]
  const ground=(x:number,z:number)=>geo.meshHeight(x,z)
  const center=(left+right)/2,base=lawGarageY(center,face,ground)
  function panel(image:HTMLCanvasElement,width:number,height:number,u:number,d:number,y:number){
    const [x,z]=point(u,d),[fx,fz]=point(u,d+1)
    const map=new CanvasTexture(image)
    map.colorSpace=SRGBColorSpace
    map.anisotropy=8
    const geometry=new PlaneGeometry(width,height)
    const material=new MeshBasicMaterial({map})
    const mesh=new Mesh(geometry,material)
    mesh.position.set(x,y,z)
    mesh.rotation.y=Math.atan2(fx-x,fz-z)
    resources.push(map,geometry,material)
    group.add(mesh)
  }
  panel(lintel(),1.94,.37,center,face+.013,base+2.53)
  panel(warning(),.227,.794,left+.215,hinge-.078,base+1.885)
  const map=new CanvasTexture(paint())
  map.colorSpace=SRGBColorSpace
  map.anisotropy=8
  const geometry=new PlaneGeometry(1,1,10,40)
  const {position,uv}=geometry.attributes
  for(let i=0;i<position.count;i++){
    const u=left-.21-3.19*uv.getX(i),d=-9.65-4.38*uv.getY(i)
    const [x,z]=point(u,d)
    position.setXYZ(i,x,lawGarageY(u,d,ground)+.016,z)
  }
  const material=new MeshBasicMaterial({map,side:DoubleSide,transparent:true,opacity:.85,depthWrite:false})
  group.add(new Mesh(geometry,material))
  resources.push(map,geometry,material)
  world.add(group)
  return {dispose(){
    group.removeFromParent()
    for(const r of resources)r.dispose()
  }}
}
