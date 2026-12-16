import type {Group} from 'three'
import type {Geography} from './geo'
import {createRowKit} from './ku-anam138'
import {exitPosts,exitSupports} from './chamsari-mouth-layout'

export function addMouth(world:Group,geo:Geography){
  const [west,east]=exitSupports
  const k=createRowKit(world,{x:west[0],z:west[1],ax:1,az:0,width:1})
  k.g.name='안암오거리 · 30 표지와 고연전 현수막'
  const {round,box,surface,lettering,gradient,slate,dark,silver,gold}=k
  const span=east[0]-west[0],mid=span/2,y=geo.meshHeight(west[0]+mid,west[1])
  for(const [x,z] of exitPosts){
    const h=geo.meshHeight(x,z)
    round(slate,x-west[0],west[1]-z,h+.59,.087,.88)
    for(const dy of [.28,.911])round(silver,x-west[0],west[1]-z,h+dy,.092,.046)
  }
  for(const [x,z] of exitSupports){
    const u=x-west[0]
    round(silver,u,0,y+4.13,.144,8.41)
    for(let i=0;i<7;i++)round(i%2?gold:dark,u,0,y+.26+i*.128,.152,.126)
    for(const h of [4.31,5.48,6.91,7.91])box(slate,u,0,y+h,.392,.41,.096)
  }
  box(silver,mid,0,y+6.81,span,.114,.119)
  box(dark,mid,0,y+6.81,1.35,.214,1.36)
  surface(mid,-.116,y+6.81,1.34,1.35,c=>{
    gradient(c,1.34,1.35,'#272a34','#13161b')
    c.strokeStyle='#e34031';c.lineWidth=.122;c.beginPath();c.arc(.67,.675,.55,0,7);c.stroke()
    lettering(c,'30',.67,.694,.632,.84,'#fbfffe')
  })
  const w=span-1.58
  for(const front of [true,false]){
    const banner=surface(mid,front?-.014:.014,y+4.96,w,1.04,c=>{
      gradient(c,w,1.04,'#d93647','#ae2538')
      c.fillStyle='#f2cecc';c.beginPath();c.moveTo(0,0);c.lineTo(.86,0);c.lineTo(.43,.59);c.lineTo(.94,1.04);c.lineTo(0,1.04);c.fill()
      lettering(c,front?'지치고 병든':'오대빵..',front?2.72:1.81,.418,.426,2.34,'#ffdc72')
      lettering(c,front?'연세대여~':'실수로 너무 많이 먹었어요',front?4.93:4.71,.418,.416,front?2.19:3.86,'#fff6e8')
      lettering(c,front?'고려성':'청국장',3.89,.84,.243,3.25,'#ffece7')
      c.strokeStyle='#f7ddcd';c.lineWidth=.023;c.beginPath();c.arc(w-.65,.43,.354,0,7);c.stroke()
      lettering(c,'高',w-.65,.44,.408,.6,'#fff1da')
      lettering(c,'고려대학교 응원단',w-.64,.926,.106,1.16,'#fff5e7')
    },1,24,156)
    if(!front)banner.rotation.y=Math.PI
    const pos=banner.geometry.attributes.position
    for(let j=0;j<pos.count;j++){
      const t=pos.getX(j)/w+.5
      pos.setY(j,pos.getY(j)-.495*t*(1-t)+(front?-1:1)*(.5-t)*.23)
      pos.setZ(j,(front?1:-1)*(.22*t*(1-t)+.014*Math.sin(t*21)))
    }
    pos.needsUpdate=true
  }
  for(const h of [4.44,5.48,7.47,7.69,8.16]){
    const slope=h<6?.23:0
    for(let j=0;j<20;j++){
      const height=(t:number)=>y+h+slope*(.5-t)-(h<6?.4:1.45)*t*(1-t)
      const a=height(j/20),b=height((j+1)/20)
      box(dark,span*(j+.5)/20,0,(a+b)/2,span/20+.006,.027,.026,Math.atan2(b-a,span/20))
    }
  }
  k.f.attach(k.g)
  return {dispose(){world.remove(k.g);for(const r of k.resources)r.dispose()}}
}
