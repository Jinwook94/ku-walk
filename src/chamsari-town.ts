import type {Group} from 'three'
import {createRowKit,type RowKit} from './ku-anam138'
import {slab} from './chamsari-slab'
import {stockShelves} from './chamsari-shelves'
import {townRow,point7,shop7,outline,base as y,width as w,depth as l,lip,cut,span,door,core,racks,till,gateEnd} from './chamsari-town-layout'
import {townFront} from './chamsari-town-front'

function tileWall(k:RowKit,width:number,top:number){
  const h=top-3.274
  k.surface(width/2,-.012,y+3.274+h/2,width,h,c=>{
    const tones=['#8a4435','#a04f3a','#a5523e','#8c463a','#914734','#ac5d45','#884335']
    c.fillStyle='#bfab97';c.fillRect(0,0,width,h)
    for(let j=0;j<h/.069;j++){
      for(let i=0;i<width;i+=.142){
        c.fillStyle=tones[Math.floor(k.random()*tones.length)]
        c.fillRect(i,j*.069,.134,.062)
        c.fillStyle='#52241961';c.fillRect(i,j*.069+.054,.134,.009)
        for(let v=1;v<4;v++){c.fillStyle='#e497702d';c.fillRect(i+.032*v,j*.069,.006,.054)}
      }
    }
    for(let j=0;j<width*59;j++){
      c.fillStyle='#2b0d0d0c';c.fillRect(k.random()*width,k.random()*h,.011+k.random()*.041,k.random()*.921)
    }
    const shade=c.createLinearGradient(0,0,0,h)
    shade.addColorStop(0,'#230b0845');shade.addColorStop(.13,'#37080000');shade.addColorStop(.76,'#09131c00');shade.addColorStop(1,'#45201449')
    c.fillStyle=shade;c.fillRect(0,0,width,h)
  },1,1,147)
}
function window7(k:RowKit,u:number,z:number,w:number,h:number,light:boolean,transom=false){
  const {box,surface,dark,silver}=k,m=light?k.ivory:dark
  box(dark,u,-.041,z,w+.109,.079,h+.107)
  surface(u,-.089,z,w,h,c=>{
    k.gradient(c,w,h,light?'#668b8d':'#30383f',light?'#b3c5c3':'#677378')
    c.fillStyle=light?'#d9cebc51':'#4c272342';c.fillRect(0,0,w/2,h)
    for(let i=0;i<w;i+=.039){
      c.fillStyle=k.random()<.4?'#e7e0d619':'#16253614';c.fillRect(i,0,.023,h)
    }
    c.fillStyle='#eeeeeb24';c.beginPath();c.moveTo(0,h*.48);c.lineTo(w,h*.126);c.lineTo(w,h*.22);c.lineTo(0,h*.53);c.fill()
  })
  for(const s of [-1,1]){
    box(m,u+s*w/2,-.119,z,.055,.072,h+.055)
    box(m,u,-.119,z+s*h/2,w,.072,.052)
  }
  if(transom)box(m,u,-.119,z-h*.102,w,.086,.069)
  box(m,u,-.119,z-(transom?.302*h:0),.051,.071,transom?.391*h:h)
  box(silver,u,-.104,z-h/2-.057,w+.226,.243,.048)
}
function upper(k:RowKit,corner:RowKit,e:RowKit,back:RowKit,west:RowKit){
  const h=10.127
  slab(k,k.wall,outline,y+2.81,y+h)
  slab(k,k.slate,outline,y+h,y+h+.118)
  for(const [m,a] of [[k,lip],[corner,span],[e,l-cut],[back,w],[west,l]] as const){
    tileWall(m,a,h)
    for(const [b,z] of [[.181,3.649],[.069,3.514]])m.box(m.slate,a/2,-b,y+z,a,.029,.035)
    m.box(m.grey,a/2,-.047,y+h,a+.049,.119,.075)
  }
  for(const [i,b] of [4.723,7.856].entries()){
    window7(k,4.651,y+b,1.637,1.496,!i)
    window7(corner,1.995,y+b,1.344,1.597,!i,!i)
    window7(e,2.481,y+b,1.794,1.413,!i)
    window7(west,4.887,y+b,1.13,1.325,false)
    for(const a of [2.247,7.421])window7(back,a,y+b,1.598,1.34,false)
  }
  k.box(k.slate,1.296,-.071,y+6.731,1.211,.162,6.943)
  for(let j=0;j<4;j++)window7(k,1.296,y+4.109+j*1.69,1.102,1.562,false)
  k.box(k.slate,4.219,4.376,y+h+.831,7.855,6.132,1.628)
  for(let j=0;j<7;j++)k.box(k.glass,1.013+j*1.068,1.234,y+h+.793,1.013,.067,1.316)
  k.box(k.dark,4.219,4.314,y+h+1.668,8.042,6.492,.117)
  for(const [u,b] of [[3.139,4.246],[4.736,3.817],[4.404,7.158]]){
    k.box(k.ivory,u,-.414,y+b,.943,.498,.646)
    for(const s of [-1,1]){
      k.box(k.slate,u+s*.369,-.371,y+b-.356,.044,.735,.065)
      k.box(k.slate,u+s*.369,-.103,y+b-.529,.046,.051,.418)
    }
    k.surface(u,-.692,y+b,.936,.638,c=>{
      k.gradient(c,.936,.638,'#e1dfd9','#aca9a1')
      c.fillStyle='#33373b';c.beginPath();c.arc(.316,.319,.271,0,7);c.fill()
      for(let j=1;j<20;j++){c.strokeStyle='#bdbebe';c.lineWidth=.009;c.beginPath();c.arc(.316,.319,j*.014,0,7);c.stroke()}
      k.lettering(c,'Carrier',.751,.192,.058,.201,'#1c497f')
    })
  }
  for(const [m,a] of [[k,5.539],[corner,2.121],[e,1.188]] as const){
    m.round(m.ivory,a,-.174,y+4.543,.027,1.874)
    m.box(m.ivory,a/2,-.18,y+3.614,a,.046,.046)
  }
}
function shutter(e:RowKit){
  const {box,surface,slate,grey}=e,a=l-cut,b=gateEnd-cut,w=b-a,u=(a+b)/2
  box(grey,u,.151,y+1.291,w,.279,3.983)
  for(const v of [a+.103,b-.103])box(slate,v,.116,y+1.206,.211,.393,3.822)
  surface(u,-.023,y+1.061,w-.229,3.455,c=>{
    const colors=['#44828e','#a06467','#bc904b','#6090a4','#a84550','#bfa356','#557990']
    for(let j=0;j<49;j++){
      c.fillStyle=j%7<2?colors[Math.floor(j/7)]:j%2?'#acaaa6':'#bcbab5'
      c.fillRect(0,j*.071,w-.229,.071)
      c.fillStyle='#43393788';c.fillRect(0,j*.071,w-.229,.008)
    }
  })
}
function interior(k:RowKit){
  const {box,silver,ivory,wall,slate,dark,lamp}=k
  slab(k,ivory,outline,y-.235,y)
  // Extend the granite steps around the diagonal at a constant perpendicular offset.
  for(const [off,h] of [[1.493,.318],[1.195,.159],[.912,0]]){
    const corner=off*(Math.SQRT2-1)
    slab(k,h===0?wall:slate,[[0,-off],[lip+corner,-off],[w+off,cut-corner],[w+off,l],[w,l],[w,cut],[lip,0],[0,0]],y-.718,y-h)
  }
  box(wall,.067,l/2,y+1.46,.134,l,2.92)
  box(wall,w/2,l-.074,y+1.46,w,.148,2.92)
  box(wall,core,l/2,y+1.422,.156,l,2.844)
  stockShelves(k,racks,y)
  for(const [i,label] of ['음료  ·  DRINKS','간편식  ·  MEAL','과자  ·  SNACKS'].entries()){
    k.surface(4.041+i*2.668,l-.163,y+2.278,2.641,.366,c=>{
      c.fillStyle=i===1?'#187d96':'#1a4e6c';c.fillRect(0,0,2.641,.366)
      k.lettering(c,label,1.321,.185,.138,2.119,'#fffefb')
    })
  }
  const [u,d,a,b]=till
  box(k.wood,u,d,y+.487,a,b,.974)
  box(silver,u,d,y+1.018,a+.072,b+.067,.088)
  for(const s of [-1,1]){
    box(dark,u+s*.649,d,y+1.176,.07,.069,.261)
    box(slate,u+s*.649,d,y+1.369,.492,.072,.327)
    box(dark,u+s*.649,d-.048,y+1.369,.453,.023,.294)
  }
  for(let i=0;i<4;i++)for(let j=0;j<3;j++){
    const a=3.597+i*1.991,b=1.747+j*2.444
    if(a-b>lip-1)continue
    box(silver,a,b,y+2.774,1.515,.252,.077);box(lamp,a,b,y+2.731,1.472,.219,.027)
  }
}
export function addTown(world:Group){
  const k=createRowKit(world,townRow)
  const side=(u:number,d:number,ax:number,az:number)=>{
    const [x,z]=point7(u,d)
    return createRowKit(world,{x,z,ax,az,width:1})
  }
  const corner=side(lip,0,Math.SQRT1_2,-Math.SQRT1_2),e=side(w,cut,0,-1),back=side(w,l,-1,0),west=side(0,l,0,1)
  interior(k);upper(k,corner,e,back,west);shutter(e);townFront(k,corner,e,door)
  const kits=[k,corner,e,back,west]
  for(const m of kits){m.g.name=shop7.name;m.f.attach(m.g)}
  return {dispose(){for(const m of kits){world.remove(m.g);for(const r of m.resources)r.dispose()}}}
}
