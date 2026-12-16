import type {Group} from 'three'
import {createRowKit,type RowKit} from './ku-anam138'
import {slab} from './chamsari-slab'
import {stockShelves} from './chamsari-shelves'
import {woonRow,woonShop,woonPoint,woonOutline,woonFloor as floor,woonStep,stockWoon,chairsWoon,
  core,depth,span,width,split,start,end,count,run} from './chamsari-woon-layout'
import {drawWoon} from './chamsari-woon-front'

const y=floor(0)
function structure(k:RowKit){
  const {box,grey,wall,ivory,dark,wood,silver,lamp}=k
  slab(k,wall,woonOutline,floor(4),floor(4)+.228)
  slab(k,grey,[[5.86,0],[span,0],[span,depth],[core,depth],[5.86,7.85]],floor(-1)-.182,floor(-1))
  k.underFloor(grey,5.933,3.94,.146,7.88,floor(-1),y,.18)
  k.underFloor(grey,8.29,.069,4.86,.138,floor(-1),y,.18)
  k.underFloor(grey,6.853,.656,2.011,1.312,floor(-1),y,.18)
  box(wall,span-.069,depth/2,y+4.938,.138,depth,16.46)
  box(wall,split,depth-.069,y+4.938,span-core,.138,16.46)
  const len=Math.hypot(core,depth-width),angle=Math.atan2(depth-width,core)
  k.f.box(wall,core/2,y+6.584,-(depth+width)/2+.074,len,13.168,.148,angle)
  k.f.box(wall,6.857,y-1.736,-8.401,2.38,3.112,.168,angle)
  for(let n=0;n<4;n++){
    const b=floor(n)
    slab(k,n===1?wood:ivory,[[0,0],[core,0],[core,depth],[0,width]],b-.18,b)
    if(n===0||n===2)box(grey,split,start/2,b-.091,span-core,start,.182)
    if(n===1||n===3)box(grey,split,(depth+end)/2,b-.091,span-core,depth-end,.182)
    for(const [u,d] of [[1.724,1.989],[3.817,2.163],[5.842,2.175],[4.69,4.53],[6.68,6.71]])
      box(lamp,u,d,b+3.051,.138,1.237,.044)
  }
  for(let n=-1;n<=3;n++){
    const a=n===2?start:0,l=n===0||n===2?depth:end+.21
    k.underFloor(wall,core,(l+a)/2,.154,l-a,floor(n),floor(n+1),.18)
    if(n<3)box(wall,split,(end+.18+1.203)/2,floor(n)+1.646,.116,end+.18-1.203,3.292)
    box(lamp,8.618,7.857,floor(n)+3.018,.126,1.008,.04)
  }
  box(ivory,8.573,end/2,floor(3)-.092,split-core,end,.184)
  for(let n=-1;n<3;n++){
    const up=n%2===0,u=up?9.962:8.607,rail=up?10.472:8.069
    for(let i=0;i<count;i++){
      const d=start+(i+.5)*run,b=woonStep(n,d)
      box(n<0?dark:grey,u,d,b-.115,1.351,run,.23)
      box(silver,u,d+(up?-.118:.118),b-.013,1.35,.024,.026)
      if(i%3===0)box(silver,rail,d,b+.409,.036,.042,.818)
    }
    k.f.box(silver,rail,floor(n+.5)+.832,-(start+end)/2,Math.hypot(end-start,3.292),.046,.044,
      Math.PI/2,Math.atan2(up?3.292:-3.292,end-start))
  }
}

function rooms(k:RowKit){
  stockShelves(k,stockWoon,y)
  const {box,dark,silver,round,wood,ivory,lamp}=k
  const b=floor(1),mirror=k.paint('#859fa6'),blue=k.paint('#30465b')
  // Cash register, scanner and display behind the entrance glazing.
  box(dark,1.937,2.204,y+1.523,.559,.439,.526)
  box(blue,1.937,1.974,y+1.523,.511,.027,.402)
  box(silver,1.672,2.66,y+1.446,.166,.214,.16)
  for(const [u,d] of chairsWoon){
    const s=u>4?1:-1
    round(silver,u,d,b+.06,.311,.086)
    round(dark,u,d,b+.263,.076,.351)
    box(blue,u,d,b+.477,.671,.648,.152)
    box(blue,u-s*.304,d,b+.804,.126,.629,.665)
    for(const t of [-1,1]){
      box(wood,u,d+t*.327,b+.797,.552,.078,.087)
      box(silver,u,d+t*.327,b+.619,.107,.047,.318)
    }
    box(wood,u+s*.834,d,b+.464,.367,1.453,.928)
    box(dark,u+s*.961,d,b+1.67,.068,1.28,1.542)
    box(mirror,u+s*.905,d,b+1.67,.051,1.167,1.407)
    for(const a of [-1,1])box(lamp,u+s*.902,d+a*.626,b+1.664,.03,.034,1.454)
    for(let i=0;i<3;i++)round(i%2?ivory:blue,u+s*.753,d+.422-i*.115,b+1.023,.044,.19)
  }
}

export function addWoon(world:Group){
  const k=createRowKit(world,woonRow)
  const [x,z]=woonPoint(0,width)
  const front=createRowKit(world,{x,z,ax:-woonRow.az,az:woonRow.ax,width:1})
  structure(k)
  rooms(k)
  drawWoon(k,front)
  const kits=[k,front]
  for(const m of kits){m.g.name=woonShop.name;m.f.attach(m.g)}
  return {dispose(){for(const m of kits){world.remove(m.g);for(const r of m.resources)r.dispose()}}}
}
