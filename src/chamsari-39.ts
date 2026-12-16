import type {Group} from 'three'
import {createRowKit,type RowKit} from './ku-anam138'
import {slab} from './chamsari-slab'
import {row39,shop39,floor39 as floor,outline39,start,end,run,count,step39,tables39,chairs39} from './chamsari-39-layout'
import {front39} from './chamsari-39-front'

const y=floor(0)

function shell(k:RowKit){
  const {box,wall,wood,ivory,dark,silver,grey,lamp}=k
  slab(k,grey,outline39,y-.484,y)
  slab(k,wall,outline39,floor(5),floor(5)+.213)
  slab(k,grey,[[0,0],[6.05,0],[9.53,3.48],[9.53,8.68],[10.12,8.68],[10.12,3.204],[6.296,-.68],[0,-.68]],y-.49,y-.135)
  box(wall,.074,4.34,y+8.2,.148,8.68,16.4)
  box(wall,4.765,8.605,y+8.2,9.53,.15,16.4)
  for(let n=0;n<5;n++){
    const b=floor(n),front=n===2||n===4
    if(n>0)slab(k,n===1?wood:ivory,[[2.97,0],...outline39.slice(1,4),[2.97,8.68]],b-.183,b)
    const a=front?start:0,l=n%2===0?8.68:end+.164
    box(ivory,2.97,(a+l)/2,b+1.64,.163,l-a,3.28)
    if(front)box(grey,1.485,start/2,b-.098,2.97,start,.196)
    if(n%2===1)box(grey,1.485,(8.68+end)/2,b-.098,2.97,8.68-end,.196)
    if(n<4)box(wall,1.485,(end+.162+1.246)/2,b+1.64,.114,end+.162-1.246,3.28)
    for(const d of [1.53,4.07,6.61])box(lamp,6.092,d,b+3.044,.113,.973,.049)
    box(lamp,1.53,n%2===0?.92:7.692,b+3.041,.617,.127,.047)
  }
  box(grey,.789,1.292,y+1.555,1.32,.144,3.11)
  box(wall,2.199,start+.083,floor(4)+1.61,1.339,.166,3.22)
  for(let n=0;n<4;n++){
    const up=n%2===0,u=up?2.185:.786,rail=up?2.758:.239
    for(let i=0;i<count;i++){
      const d=start+(i+.5)*run,t=step39(n,d)
      box(n===0?dark:grey,u,d,t-.115,1.365,run,.23)
      box(silver,u,d+(up?-.119:.119),t-.011,1.365,.026,.022)
      if(i%3===0)box(silver,rail,d,t+.412,.04,.04,.824)
    }
    k.f.box(silver,rail,floor(n)+2.46,-(start+end)/2,Math.hypot(end-start,3.28),.048,.046,Math.PI/2,
      Math.atan2(up?3.28:-3.28,end-start))
  }
}

function restaurant(k:RowKit){
  const {box,round,ivory,dark,silver,red,leaf,wood,grey}=k
  const leather=k.paint('#613431'),brass=k.paint('#bc844a')
  for(const [u,d] of tables39){
    round(dark,u,d,y+.356,.215,.712)
    round(silver,u,d,y+.727,.619,.063)
    round(dark,u,d,y+.763,.301,.032)
    for(let i=-4;i<=4;i++){
      const z=.061*i
      box(grey,u,d+z,y+.786,2*Math.sqrt(.083-z*z),.019,.014)
    }
    for(let i=0;i<6;i++){
      const t=i*Math.PI/3
      round(ivory,u+.459*Math.cos(t),d+.459*Math.sin(t),y+.796,.093,.067)
      round([red,leaf,wood][i%3],u+.459*Math.cos(t),d+.459*Math.sin(t),y+.833,.078,.021)
    }
    for(let i=0;i<3;i++){
      const t=i*2*Math.PI/3+.39,x=u+.719*Math.cos(t),z=d+.719*Math.sin(t)
      round(dark,x,z,y+.209,.153,.413)
      round(leather,x,z,y+.442,.176,.066)
    }
    round(brass,u,d,y+2.42,.079,1.334)
    for(let i=0;i<6;i++)round(silver,u,d,y+1.917+i*.167,.089,.029)
    round(brass,u,d,y+1.764,.169,.151)
    round(dark,u,d,y+1.68,.16,.021)
  }
  box(wood,6.266,8.322,y+.485,5.963,.343,.97)
  for(const b of [1.23,1.74,2.25]){
    box(dark,6.266,8.302,y+b,5.98,.378,.066)
    for(let i=0;i<15;i++)box(i%3===0?k.green:ivory,3.624+i*.37,8.294,y+b+.168,.221,.218,.271)
  }
}

function salon(k:RowKit){
  const {box,round,dark,wood,silver,lamp,ivory}=k
  const b=floor(1),mirror=k.paint('#91acb3')
  for(const [u,d] of chairs39){
    const s=u<6?-1:1
    round(silver,u,d,b+.056,.313,.103)
    round(dark,u,d,b+.278,.084,.411)
    box(dark,u,d,b+.491,.684,.684,.143)
    box(dark,u-s*.311,d,b+.811,.113,.692,.667)
    for(const a of [-1,1]){
      box(silver,u,d+a*.354,b+.645,.578,.046,.275)
      box(dark,u,d+a*.354,b+.801,.61,.062,.051)
    }
    box(wood,u+s*.864,d,b+.462,.408,1.478,.924)
    box(wood,u+s*1.039,d,b+1.627,.086,1.336,1.629)
    box(mirror,u+s*.98,d,b+1.627,.042,1.19,1.482)
    for(const a of [-1,1])box(lamp,u+s*.981,d+a*.627,b+1.627,.055,.044,1.489)
    for(let i=0;i<4;i++)round(i%2?ivory:k.gold,u+s*.824,d-.466+i*.133,b+1.012,.047,.177)
  }
}

export function add39(world:Group){
  const main=createRowKit(world,row39)
  const cut=createRowKit(world,{...row39,z:row39.z+6.05,ax:Math.SQRT1_2,az:Math.SQRT1_2})
  const south=createRowKit(world,{...row39,x:row39.x+3.48,z:row39.z+9.53,ax:1,az:0})
  shell(main)
  restaurant(main)
  salon(main)
  front39(main,cut,south)
  const kits=[main,cut,south]
  for(const k of kits){k.g.name=shop39.name;k.f.attach(k.g)}
  return {dispose(){for(const k of kits){world.remove(k.g);for(const r of k.resources)r.dispose()}}}
}
