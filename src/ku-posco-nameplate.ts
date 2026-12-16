import { CanvasTexture, Group, Mesh, MeshBasicMaterial, PlaneGeometry, SRGBColorSpace, TextureLoader } from 'three'
import crestUrl from './assets/ku-campus-crest.png'
import { frontAxis,frontPoint,poscoGate } from './ku-posco-front-layout'

export function addPoscoNameplate(world:Group){
  const group=new Group()
  group.name='LG-POSCO경영관 · 정문 명판'
  const {center,glass,y}=poscoGate
  const labels:Mesh<PlaneGeometry,MeshBasicMaterial>[]=[]
  const add=(d:number,height:number,width:number,h:number,text?:string)=>{
    const canvas=document.createElement('canvas')
    canvas.width=1024
    canvas.height=Math.round(1024*h/width)
    if(text){
      const ctx=canvas.getContext('2d')!
      ctx.fillStyle='#282924'
      ctx.font='bold '+Math.round(canvas.height*.85)+'px "Apple SD Gothic Neo",sans-serif'
      ctx.textAlign='center'
      ctx.textBaseline='middle'
      ctx.fillText(text,512,canvas.height*.55,985)
    }
    const map=text?new CanvasTexture(canvas):new TextureLoader().load(crestUrl)
    map.colorSpace=SRGBColorSpace
    const item=new Mesh(new PlaneGeometry(width,h),new MeshBasicMaterial({map,transparent:true,depthWrite:false,toneMapped:false}))
    const [x,z]=frontPoint(center,d)
    item.position.set(x,y+height,z)
    item.rotation.y=Math.atan2(-frontAxis[1],frontAxis[0])
    labels.push(item)
    group.add(item)
  }
  add(.578,8.56,3.95,.46,'LG-POSCO 경영관')
  add(glass+.222,3.53,.57,.68)
  add(glass+.218,3.02,5.24,.232,'KOREA UNIVERSITY BUSINESS SCHOOL')
  world.add(group)
  return {dispose(){
    world.remove(group)
    for(const item of labels){
      item.geometry.dispose()
      item.material.map?.dispose()
      item.material.dispose()
    }
  }}
}
