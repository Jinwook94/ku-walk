import { CanvasTexture, Mesh, MeshBasicMaterial, MeshStandardMaterial, PlaneGeometry, SRGBColorSpace, Group } from 'three'
import { MetroFixtures } from '../../metro-fixtures'
import type { Geography } from '../../geo'
import { boards } from './locations'
import { plazaBoard } from '../../ku-campus-layout'

export function addBoards(world:Group,geo:Geography){
  const fixtures=new MetroFixtures()
  const group=new Group()
  world.add(group)
  const {width}=plazaBoard
  const frame=new MeshStandardMaterial({color:'#37403e',metalness:.35,roughness:.52})
  const trim=new MeshStandardMaterial({color:'#b5996b',metalness:.38})
  const canvas=document.createElement('canvas')
  canvas.width=1536
  canvas.height=864
  const c=canvas.getContext('2d')!
  c.fillStyle='#844035'
  c.fillRect(0,0,1536,864)
  c.fillStyle='#bb9166'
  c.fillRect(0,172,1536,692)
  for(let i=0;i<21000;i++){
    c.fillStyle=i%2?'#613c2626':'#ffedcd30'
    c.fillRect(i*173%1536,172+(i*i*37+i*17)%692,4,3)
  }
  c.fillStyle='#841e36'
  c.fillRect(0,0,1536,172)
  c.fillStyle='#fff7e5'
  c.font='bold 92px sans-serif'
  c.fillText('고려대 게시판',70,120)
  c.font='bold 44px sans-serif'
  c.fillText('KU   /   BOARD',1140,105)
  const colors=['#fff3ba','#fee4d8','#f7f6eb','#cde6df','#e4e5fb']
  for(let i=0;i<10;i++){
    c.save()
    c.translate(180+i%5*294,360+Math.floor(i/5)*314)
    c.rotate(Math.sin(i*7+2)*.1)
    c.fillStyle='#53231144'
    c.fillRect(-116,-123,248,268)
    c.fillStyle=colors[(i*3+Math.floor(i/5))%5]
    c.fillRect(-124,-134,248,268)
    c.fillStyle='#91344a'
    c.beginPath()
    c.arc(0,-110,11,0,Math.PI*2)
    c.fill()
    c.fillStyle='#52443899'
    for(let j=0;j<4;j++)c.fillRect(-89,-58+j*32,110+((i+j)*49)%72,7)
    c.fillRect(16,90,72,6)
    c.restore()
  }
  const map=new CanvasTexture(canvas)
  map.colorSpace=SRGBColorSpace
  map.anisotropy=4
  const paint=new MeshBasicMaterial({map,toneMapped:false})
  const face=new PlaneGeometry(width-.1,1.35)
  for(const board of boards){
    const {x,z,yaw,c,s}=board
    const base=board.base(geo)
    const box=(material:MeshStandardMaterial,u:number,y:number,w:number,h:number,d:number)=>
      fixtures.box(material,x+u*c,base+y,z-u*s,w,h,d,yaw)
    for(const u of [-1.04,1.04]){
      box(frame,u,.91,.095,2.12,.11)
      const foot=board.floor??base+geo.meshHeight(x+u*c,z-u*s)-geo.meshHeight(x,z)
      box(frame,u,foot-base+.04,.26,.12,.38)
      box(trim,u,foot-base+.13,.12,.06,.14)
    }
    box(frame,0,1.4,width,1.45,.13)
    box(trim,0,2.13,width+.06,.035,.26)
    box(frame,0,2.18,width+.16,.075,.38)
    for(const side of [1,-1]){
      const panel=new Mesh(face,paint)
      panel.position.set(x+s*side*.067,base+1.4,z+c*side*.067)
      panel.rotation.y=yaw+(side<0?Math.PI:0)
      group.add(panel)
    }
  }
  fixtures.attach(group)
  return {dispose(){
    world.remove(group)
    for(const resource of [fixtures,face,paint,map,trim,frame])resource.dispose()
  }}
}
