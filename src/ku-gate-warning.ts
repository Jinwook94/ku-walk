import { BoxGeometry, CanvasTexture, CircleGeometry, CylinderGeometry, Group, Mesh, MeshBasicMaterial, MeshStandardMaterial, PlaneGeometry, SRGBColorSpace } from 'three'
import type { Geography } from './geo'
import { campusWorld } from './ku-campus-layout'
import { gateNoEntryPoint, gateWarningPoint } from './ku-gate-forecourt'

function warningFace(back:boolean){
  const canvas=document.createElement('canvas')
  canvas.width=512
  canvas.height=856
  const ctx=canvas.getContext('2d')!
  const white=back?'#999c98':'#fffef1'
  ctx.lineJoin='round'
  const triangle=(width:number,color:string)=>{
    ctx.strokeStyle=color
    ctx.lineWidth=width
    ctx.stroke()
  }
  ctx.beginPath()
  ctx.moveTo(256,45)
  ctx.lineTo(469,413)
  ctx.lineTo(43,413)
  ctx.closePath()
  ctx.fillStyle=back?white:'#faed66'
  ctx.fill()
  triangle(80,white)
  if(!back) triangle(61,'#e43958')
  ctx.fillStyle=white
  ctx.fillRect(59,467,394,382)
  if(!back){
    ctx.strokeStyle=ctx.fillStyle='#22201f'
    ctx.lineWidth=8
    ctx.strokeRect(72,480,368,356)
    ctx.font='900 100px "Apple SD Gothic Neo","Malgun Gothic",sans-serif'
    ctx.textAlign='center'
    ctx.textBaseline='middle'
    ctx.fillText('속도를',256,593,290)
    ctx.fillText('줄이시오',256,729,339)
    ctx.beginPath()
    ctx.arc(256,193,15,0,2*Math.PI)
    ctx.fill()
    ctx.lineWidth=22
    ctx.lineCap='round'
    for(const [a,b,c,d] of [[256,221,256,275],[256,224,218,257],[256,224,294,257],[256,273,230,336],[256,273,283,336]]){
      ctx.beginPath()
      ctx.moveTo(a,b)
      ctx.lineTo(c,d)
      ctx.stroke()
    }
    for(let i=-2;i<=2;i++){
      const u=256+i*42
      ctx.beginPath()
      ctx.moveTo(u-12,368)
      ctx.lineTo(u+12,368)
      ctx.lineTo(u+10-i*6,351-Math.abs(i)*18)
      ctx.lineTo(u-10-i*6,351-Math.abs(i)*18)
      ctx.fill()
    }
  }
  const map=new CanvasTexture(canvas)
  map.colorSpace=SRGBColorSpace
  map.anisotropy=8
  return map
}

function noEntrySign(world:Group,geo:Geography,metal:MeshStandardMaterial){
  const canvas=document.createElement('canvas')
  canvas.width=canvas.height=512
  const ctx=canvas.getContext('2d')!
  ctx.fillStyle='#bdb8ac'
  ctx.fillRect(0,0,512,512)
  ctx.beginPath()
  ctx.arc(256,256,248,0,Math.PI*2)
  ctx.fillStyle='#90231a'
  ctx.fill()
  ctx.fillStyle='#f2e9df'
  ctx.fillRect(42,206,428,100)
  ctx.font='800 76px "Apple SD Gothic Neo","Noto Sans KR",sans-serif'
  ctx.fillStyle='#292938'
  ctx.textAlign='center'
  ctx.textBaseline='middle'
  Array.from('진입금지').forEach((letter,i)=>ctx.fillText(letter,104+i*101,261))
  const map=new CanvasTexture(canvas)
  map.colorSpace=SRGBColorSpace
  map.anisotropy=8
  const red=new MeshBasicMaterial({map,toneMapped:false})
  const sign=new Group()
  sign.name='고려대 정문 · 진입금지'
  const [x,z]=campusWorld(...gateNoEntryPoint)
  sign.position.set(x,geo.meshHeight(x,z)+.286,z)
  // Map bearing 59 degrees, measured clockwise from north (-Z).
  sign.rotation.y=(180-59)*Math.PI/180
  const post=new CylinderGeometry(.022,.026,2.248,12)
  const plate=new CylinderGeometry(.407,.407,.026,48)
  const front=new CircleGeometry(.405,48)
  const clamp=new BoxGeometry(.449,.043,.056)
  const foot=new CylinderGeometry(.091,.096,.014,18)
  const pole=new Mesh(post,metal)
  pole.position.y=1.122
  const base=new Mesh(foot,metal)
  base.position.y=.006
  const zinc=new MeshStandardMaterial({color:'#565358',roughness:.86,metalness:.14,envMapIntensity:.19})
  const disc=new Mesh(plate,zinc)
  disc.rotation.x=Math.PI/2
  disc.position.set(0,1.838,.057)
  const label=new Mesh(front,red)
  label.position.set(0,1.838,.072)
  sign.add(base,pole,disc,label)
  for(const y of [1.63,2.046]){
    const bar=new Mesh(clamp,metal)
    bar.position.set(0,y,.015)
    sign.add(bar)
  }
  world.add(sign)
  return ()=>{
    sign.removeFromParent()
    for(const item of [map,red,zinc,post,plate,front,clamp,foot])item.dispose()
  }
}

export function addGateWarning(world:Group,geo:Geography){
  const group=new Group()
  group.name='고려대 정문 · 속도를 줄이시오'
  const [x,z]=campusWorld(...gateWarningPoint)
  group.position.set(x,geo.meshHeight(x,z)+.286,z)
  group.rotation.y=.21
  const post=new CylinderGeometry(.019,.021,1.37,10)
  const metal=new MeshStandardMaterial({color:'#787978',metalness:.38,roughness:.71,envMapIntensity:.37})
  const pole=new Mesh(post,metal)
  pole.position.y=.68
  group.add(pole)
  const panel=new PlaneGeometry(.536,.896)
  const materials=[false,true].map(back=>{
    const material=new MeshBasicMaterial({map:warningFace(back),alphaTest:.52})
    const mesh=new Mesh(panel,material)
    mesh.position.set(0,1.16,back ? .024 : .037)
    if(back)mesh.rotation.y=Math.PI
    group.add(mesh)
    return material
  })
  world.add(group)
  const removeNoEntry=noEntrySign(world,geo,metal)
  return {dispose(){
    removeNoEntry()
    group.removeFromParent()
    for(const m of materials){m.map?.dispose();m.dispose()}
    post.dispose()
    metal.dispose()
    panel.dispose()
  }}
}
