import {PaintedTexture} from './ku-artwork'
import { clc } from './ku-posco-clc-layout'
import { addClc } from './ku-posco-clc'
import { Group, Mesh, MeshBasicMaterial, MeshStandardMaterial, PlaneGeometry, SRGBColorSpace, type Material } from 'three'
import type { MetroFixtures } from './metro-fixtures'
import { poscoSecondPlan } from './ku-campus-layout'
import { poscoGalleryY, poscoHyundaiDoor, poscoStepY } from './ku-posco-second-route'
import { addPoscoClass } from './ku-posco-class'
import { lecture } from './ku-posco-class-layout'
import { lyceumThird } from './ku-station-court-layout'

export function addPoscoSecond(campus:Group,f:MetroFixtures) {
  const resources:{dispose():void}[]=[]
  const paint=(color:string,metalness=0,roughness=.58)=>{
    const m=new MeshStandardMaterial({color,metalness,roughness})
    resources.push(m)
    return m
  }
  const paper=paint('#bcb6ae'),stone=paint('#948779',.03,.32),wood=paint('#63311e'),cherry=paint('#995836')
  const metal=paint('#696c6c',.46,.37)
  const charcoal=paint('#272a33'),bronze=paint('#957353'),window=paint('#647e8b',.28,.23)
  const light=new MeshBasicMaterial({color:'#fff4db'})
  const glass=new MeshStandardMaterial({color:'#487176',transparent:true,opacity:.32,roughness:.19,depthWrite:false})
  resources.push(light,glass)
  const box=(m:Material,u:number,v:number,y:number,w:number,d:number,h:number,yaw=0,roll=0)=>
    f.box(m,u,y,-v,w,h,d,yaw,roll)
  function label(text:string,u:number,v:number,y:number,w:number,rotation:number) {
    const map=new PaintedTexture(768,104,ctx=>{
      ctx.fillStyle='#5e2129'
      ctx.fillRect(0,0,768,104)
      ctx.fillStyle='#fff4dd'
      ctx.font='600 54px sans-serif'
      ctx.textAlign='center'
      ctx.textBaseline='middle'
      ctx.fillText(text,384,53,732)
    })
    map.colorSpace=SRGBColorSpace
    const m=new Mesh(new PlaneGeometry(w,.37),new MeshBasicMaterial({map}))
    m.position.set(u,y,-v)
    m.rotation.y=rotation
    campus.add(m)
    resources.push(map,m.material,m.geometry)
  }
  const base=lyceumThird
  const {landing:[l,a,r,b],gallery:[,front,end,back],cross:[,near],stair:[left,,right,foot]}=poscoSecondPlan
  const portal=poscoHyundaiDoor
  const yB1=poscoGalleryY(268)
  function wall(u:number,v:number,y:number,w:number,d:number,h=2.92) {
    box(paper,u,v,y+h/2,w,d,h)
    box(wood,u,v,y+.39,w+.024,d+.024,.78)
    box(bronze,u,v,y+.82,w+.044,d+.044,.055)
    box(charcoal,u,v,y+.064,w+.053,d+.053,.128)
  }
  // Short landing from the plaza stairs to the Lyceum–Hyundai gallery.
  const mid=(l+r)/2,z=(a+b)/2
  box(stone,mid,z,base-.1,r-l,b-a,.20)
  box(paper,mid,z,base+2.96,r-l,b-a,.16)
  wall(l,z,base,.12,b-a)
  wall(mid,a,base,r-l,.12)
  wall((r+right)/2,b,base,r-right,.12)
  for(let u=l+1.52;u<r;u+=2.84)box(light,u,z,base+2.86,.4,1.2,.03)
  label('←  라이시움    현대자동차경영관  →',r-.18,z,base+2.61,3,-Math.PI/2)
  // The staircase has two flights and a level intermediate landing.
  const stairU=(left+right)/2
  for(const [start,stop,count] of [[b,52.2,22],[52.2,53.8,1],[53.8,foot,22]]) {
    const step=(stop-start)/count
    for(let i=0;i<count;i++){
      const v=start+(i+.5)*step,h=poscoStepY(v)
      box(stone,stairU,v,h-.14,right-left,step+.002,.28)
      box(metal,stairU,v+step/2-.025,h,right-left,.036,.009)
    }
    const dy=poscoStepY(stop)-poscoStepY(start),run=stop-start
    const slope=Math.atan2(dy,run),length=Math.hypot(dy,run)
    const y=(poscoStepY(stop)+poscoStepY(start))/2,v=(start+stop)/2
    box(paper,stairU,v,y+3.06,length+.16,right-left,.16,Math.PI/2,slope)
    box(light,stairU,v,y+2.945,.39,1.45,.039,Math.PI/2,slope)
    for(const [x,sign] of [[left,1],[right,-1]]){
      box(paper,x,v,y+1.46,.15,run,3.35+Math.abs(dy))
      box(wood,x+sign*.083,v,y+.49,length,.09,.88,Math.PI/2,slope)
      box(metal,x+sign*.18,v,y+.94,length,.061,.065,Math.PI/2,slope)
    }
  }
  label('2F   라운지  ·  라이시움',stairU,59.96,poscoStepY(60)+2.59,2.61,Math.PI)
  label('1F   백주년기념삼성관',stairU,b-.11,base+2.7,2.61,0)
  // Main aisle from the Lyceum vestibule to the mapped east return.
  const width=end-r
  box(stone,(end+r)/2,(front+back)/2,base-.112,width,back-front,.224)
  box(paper,(end+r)/2,(front+back)/2,base+2.96,width,back-front,.16)
  wall(end,(near+front)/2,base,.12,near-front)
  wall(r,(a+front)/2,base,.12,a-front)
  wall(r,(back+b)/2,base,.12,back-b)
  wall((end+r)/2,back,base,width,.12)
  for(let i=0;i<13;i++){
    const v=front+1.43+i*2.94
    box(light,195.35,v,base+2.865,.43,1.33,.034)
    box(metal,195.35,v,base+.005,width,.017,.01)
  }
  label('중앙광장  ·  백주년기념삼성관',r+.09,z,base+2.6,2.92,Math.PI/2)
  label('라이시움  3F',195.35,29.06,base+2.61,2.32,Math.PI)
  label('현대자동차경영관  →',195.35,back-.086,base+1.76,2.61,0)
  // Spread the fitted 1.60 m difference between the two mapped floors over
  // the long passage. End bays and both sets of doors remain level.
  for(const [start,stop] of [[197,257],[257,271.72]]){
    const u=(start+stop)/2,dy=poscoGalleryY(stop)-poscoGalleryY(start)
    const h=poscoGalleryY(u),length=Math.hypot(dy,stop-start),roll=Math.atan2(dy,stop-start)
    box(stone,u,portal.v,h-.1,length,back-near,.2,0,roll)
    box(paper,u,portal.v,h+2.99,length,back-near,.16,0,roll)
    for(const v of [near,back]){
      const bridge=start===257
      if(!bridge && v===near){
        for(const [l,r] of [[start,lecture.center-lecture.half],[lecture.center+lecture.half,clc.stairU-clc.stairHalf],[clc.stairU+clc.stairHalf,stop]]){
          const x=(l+r)/2,y=poscoGalleryY(x),span=(r-l)/Math.cos(roll)
          box(paper,x,v,y+1.47,span,.11,2.97,0,roll)
          box(wood,x,v,y+.39,span,.14,.78,0,roll)
          box(bronze,x,v,y+.806,span,.18,.048,0,roll)
        }
      }else{
        box(bridge?glass:paper,u,v,h+1.47,length,.11,2.97,0,roll)
        box(wood,u,v,h+.39,length,.14,.78,0,roll)
        box(bronze,u,v,h+.806,length,.18,.048,0,roll)
      }
      for(let x=start+.1;x<stop;x+=bridge?1.2:4.25) {
        if(v===near && x+2.41>lecture.center-lecture.half && x<clc.stairU+clc.stairHalf)continue
        box(bridge?metal:cherry,x,v,poscoGalleryY(x)+1.45,.099,.16,2.9)
        if(!bridge && x+2.41<stop){
          box(wood,x+1.76,v,poscoGalleryY(x+1.76)+1.12,1.12,.146,2.24)
          box(window,x+1.76,v,poscoGalleryY(x+1.76)+1.58,.71,.17,.66)
          box(bronze,x+2.13,v,poscoGalleryY(x+2.13)+.96,.19,.23,.05)
        }
      }
    }
    for(let x=start+.98;x<stop;x+=2.3){
      box(light,x,portal.v,poscoGalleryY(x)+2.891,.36,1.19,.034,0,roll)
      box(metal,x,portal.v,poscoGalleryY(x)+.003,.014,back-near,.008)
    }
  }
  resources.push(addClc(campus,f,label))
  resources.push(addPoscoClass(campus,f,label))
  const u=portal.u
  box(stone,u,(near+85.4)/2,yB1-.11,3.1,85.4-near,.22)
  box(paper,u,(near+85.4)/2,yB1+3,3.1,85.4-near,.19)
  wall(u,near,yB1,3.1,.12)
  wall(u+1.55,(near+85.4)/2,yB1,.12,85.4-near)
  wall(u-1.55,(back+85.4)/2,yB1,.12,85.4-back)
  for(let v=65;v<85;v+=2.8)box(light,u,v,yB1+2.89,1.16,.48,.04)
  for(const x of [259.7,262.32]) {
    for(const s of [-1,1]) {
      box(metal,x,portal.v+s*portal.half,yB1+1.32,.146,.075,2.64)
      box(glass,x,portal.v+s*1.395,yB1+1.28,.08,.56,2.56)
    }
    box(metal,x,portal.v,yB1+2.57,.17,3.4,.16)
  }
  label('←  현대자동차경영관  B1',274.74,64.54,yB1+1.63,2.7,-Math.PI/2)
  label('현대자동차경영관  B1',259.57,portal.v,yB1+2.69,2.7,-Math.PI/2)
  label('LG-POSCO경영관  2F',262.44,portal.v,yB1+2.69,2.7,Math.PI/2)
  label('LG-POSCO경영관  ·  라이시움',u,85.53,yB1+2.64,2.86,Math.PI)
  return {dispose(){for(const resource of resources)resource.dispose()}}
}
