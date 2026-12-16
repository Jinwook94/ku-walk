import type {Group} from 'three'
import {createRowKit,type RowKit} from './ku-anam138'
import {drawSalmon} from './chamsari-26-55-front'
import {salmonRow,salmonPoint,salmonShop,salmonFloor as floor,width,depth,core,divider,start,end,count,run,step,tables} from './chamsari-26-55-layout'

function stairs(k:RowKit){
  const {box,wall,grey,dark,lamp,silver}=k
  const mid=core/2
  for(let n=-1;n<=2;n++){
    const y=floor(n),h=floor(n+1)-y
    const a=n%2?end:0,b=n%2?depth:start
    box(grey,mid,(a+b)/2,y-.09,core,b-a,.18)
    box(lamp,mid,(a+b)/2,y+h-.126,.526,.226,.06)
    const l=n===2?start-.119:0,r=n===0||n===2?depth:end+.121
    box(wall,core,(l+r)/2,y+h/2,.158,r-l,h)
    box(wall,mid,(start+end)/2,y+h/2,.132,end-start+.26,h)
    if(n===2)break
    const x=n===0?2.09:.76,rail=n===0?core-.163:.244
    for(let i=0;i<count;i++){
      const d=start+(i+.5)*run,t=step(n,d)
      box(grey,x,d,t-.101,1.29,run,.202)
      box(dark,x,d+(n===0?-.104:.104),t-.008,1.29,.026,.016)
      box(silver,rail,d,t+.922,.038,.26,.044)
      if(i%3===0)box(silver,rail,d,t+.455,.032,.032,.91)
    }
  }
  for(const [n,d] of [[-1,end+.012],[2,start-.044]])box(wall,2.09,d,floor(n)+1.62,1.29,.156,3.24)
}
function dining(k:RowKit){
  const {box,round,grey,dark,silver,lamp}=k
  const wood=k.paint('#9a5d37'),seat=k.paint('#7e2d25')
  for(let n=-1;n<=1;n++){
    const y=floor(n),l=n===0?core:4.76
    box(wood,(width+l)/2,6.94,y+.49,width-l,1,.98)
    box(silver,(width+l)/2,6.94,y+1.01,width-l,1.05,.063)
    for(const [u,d] of tables[n+1]){
      round(dark,u,d,y+.347,.112,.694)
      box(wood,u,d,y+.724,1.31,.755,.068)
      for(const s of [-1,1])for(const t of [-1,1]){
        round(dark,u+s*.313,d+t*.624,y+.199,.081,.398)
        round(seat,u+s*.313,d+t*.624,y+.424,.2,.053)
      }
      if(n===0&&u>divider){
        round(silver,u,d,y+.781,.254,.061)
        round(dark,u,d,y+.822,.218,.026)
        round(silver,u,d,y+2.309,.094,1.55)
        round(grey,u,d,y+1.543,.201,.147)
      }
      box(lamp,u,d+.431,y+2.971,.656,.189,.062)
    }
  }
}
export function addSalmon(world:Group){
  const {ax,az}=salmonRow
  function kit(u:number,d:number,ax:number,az:number){
    const [x,z]=salmonPoint(u,d)
    return createRowKit(world,{x,z,ax,az,width:1})
  }
  const k=kit(0,0,ax,az),left=kit(0,depth,-az,ax),right=kit(width,0,az,-ax)
  const {box,wall,grey,ivory}=k
  const bottom=floor(-1),top=floor(3)
  box(grey,width/2,depth/2,top+.113,width,depth,.226)
  box(wall,width/2,depth-.077,(top+bottom)/2,width,.154,top-bottom)
  for(const u of [.08,width-.08])box(wall,u,depth/2,bottom+1.623,.16,depth,3.246)
  box(wall,width/2,.077,bottom+1.623,width,.154,3.246)
  for(let n=-1;n<=2;n++)box(ivory,(width+core)/2,depth/2,floor(n)-.09,width-core,depth,.18)
  box(wall,divider,depth/2,floor(0)+1.62,.166,depth,3.24)
  for(const [d,h,t] of [[-.345,.69,.125],[-.901,.422,.254]])box(grey,width/2,d,floor(0)-t-.192,width,h,.384)
  stairs(k);dining(k);drawSalmon(k,left,right)
  const kits=[k,left,right]
  for(const m of kits){m.g.name=salmonShop.name;m.f.attach(m.g)}
  return {dispose(){for(const m of kits){world.remove(m.g);for(const r of m.resources)r.dispose()}}}
}
