import type {Group} from 'three'
import {createRowKit,type RowKit} from './ku-anam138'
import {depth,door,kongPoint,kongShop,split,tables,width,y} from './chamsari-kong-layout'
import {frontage} from './chamsari-glazing'
import {street} from './chamsari-kong-front'

function brick(k:RowKit,w:number,base:number,top:number){
  const h=top-base
  k.box(k.tile,w/2,.086,(base+top)/2,w,.172,h)
  k.surface(w/2,-.009,(base+top)/2,w,h,c=>{
    c.fillStyle='#242226';c.fillRect(0,0,w,h)
    for(let i=0;i<h/.083;i++)for(let j=-1;j<w/.227;j++){
      const n=Math.floor(k.random()*25)
      c.fillStyle='rgb('+(62+n)+','+(55+n)+','+(60+n)+')'
      c.fillRect(.227*j+(i%2)*.1135,i*.083,.216,.074)
    }
  },1,1,92)
}
function windowPane(k:RowKit,x:number,b:number,w:number,h:number,white=true){
  const frame=white?k.ivory:k.dark
  k.box(frame,x,-.066,b+h*.5,w,.129,h)
  k.surface(x,-.137,b+h*.5,w-.139,h-.14,c=>{
    k.gradient(c,w,h,'#3d525d','#94a2a5')
    c.fillStyle='#38414d';c.fillRect(0,0,w*.305,h)
    c.fillStyle='#b3dcd449';c.fillRect(w*.482,0,w*.169,h)
    c.fillStyle='#dfeafd26';c.beginPath();c.moveTo(0,.197);c.lineTo(w,h*.49);c.lineTo(w,h*.68);c.lineTo(0,.32);c.fill()
  },1,1,71)
  for(const a of [.335,.704])k.box(frame,x+w*(a-.5),-.15,b+h/2,.044,.054,h)
  k.box(k.grey,x,-.093,b-.032,w+.11,.225,.071)
}
function dining(k:RowKit){
  const {box,round,slate,dark,silver,ivory}=k
  box(k.tile,width/2,depth/2,y-.115,width,depth,.23)
  const walnut=k.paint('#422f25')
  for(let i=0;i<24;i++)box(walnut,split/2,.175+i*.341,y+.008,split,.335,.018)
  for(const u of [.162,split-.153])box(k.wall,u,4.88,y+1.778,.042,9.462,3.561)
  box(slate,split/2,8.688,y+.522,split,1.162,1.031)
  box(silver,split/2,8.664,y+1.066,split,1.217,.067)
  for(const x of [1.298,3.432,5.468]){
    box(ivory,x,9.279,y+1.979,1.986,.432,1.277)
    box(k.lamp,x,4.886,y+3.389,.19,4.729,.062)
  }
  for(let i=0;i<6;i++){
    const u=.584+i*1.044
    box(k.wood,u,9.041,y+1.964,.922,.064,.918)
    k.surface(u,9.003,y+1.968,.899,.88,c=>{
      k.gradient(c,.9,.88,'#f0e4cb','#e0d3bc')
      k.lettering(c,['콩 생삼겹','콩 생목살','콩 통껍살','콩 소갈비살','콩 차돌박이','고품콩'][i],.451,.439,.175,.818,'#4c2c25')
    })
  }
  for(const [u,d] of tables){
    round(dark,u,d,y+.368,.177,.736)
    round(walnut,u,d,y+.756,.654,.096)
    round(silver,u,d,y+.816,.365,.043)
    round(dark,u,d,y+.845,.302,.028)
    for(let j=-5;j<=5;j++)box(silver,u+j*.049,d,y+.862,.012,2*Math.sqrt(.086-(j*.049)**2),.011)
    round(silver,u,d,y+2.691,.093,1.549)
    round(slate,u,d,y+1.901,.231,.127)
    for(const a of [-1,1]){
      round(dark,u,d+a*.81,y+.242,.218,.445)
      round(k.red,u,d+a*.81,y+.486,.224,.049)
    }
  }
  frontage(k,0,split,door,y,y+2.368)
  box(k.green,1.366,-.016,y+.433,2.596,.038,.838)
  box(k.wood,5.311,-.016,y+.433,2.102,.038,.838)
  box(k.tile,split/2,.09,y+2.957,split,.172,1.212)
  box(k.wall,split,depth/2,y+1.766,.16,depth,3.541)
  for(let i=0;i<11;i++)box(k.grey,8.036,2.189+i*.281,y+.092*i,2.757,.287,.184)
}
export function addKong(world:Group){
  const {ax,az}=kongShop
  function side(u:number,d:number,ax:number,az:number){
    const [x,z]=kongPoint(u,d)
    return createRowKit(world,{x,z,ax,az,width:1})
  }
  const k=side(0,0,ax,az),l=side(0,depth,-az,ax),r=side(width,0,az,-ax),back=side(width,depth,-ax,-az)
  const {box,round,grey,silver,dark}=k
  const roof=y+12.713
  brick(k,width,y+3.462,roof)
  for(const m of [l,r,back])brick(m,m===back?width:depth,y-.35,roof)
  box(grey,width/2,depth/2,roof+.061,width+.077,depth+.077,.148)
  box(k.wall,width/2,depth/2,y+3.552,width,depth,.204)
  for(let n=0;n<3;n++){
    const b=y+4.293+n*3.014
    for(const x of [2.023,5.004])windowPane(k,x,b,1.741,1.303)
    windowPane(k,8.015,b-.818,1.692,1.11)
    for(const x of [2.644,7.465]){
      windowPane(l,x,b,1.417,1.306)
      windowPane(back,x,b,1.792,1.311)
    }
    windowPane(r,7.64,b,1.367,1.316)
    if(n>0)windowPane(r,2.239,b-.374,3.833,1.976,false)
  }
  box(k.tile,7.964,2.063,roof+1.042,2.964,3.944,2.082)
  box(grey,7.964,2.063,roof+2.109,3.135,4.088,.126)
  windowPane(k,7.967,roof+.41,1.627,.884)
  for(const x of [.181,.294,6.331])round(k.wood,x,-.058,y+7.973,.038,9.53)
  for(let i=0;i<3;i++)box(dark,width/2,-.205,y+5.989+i*.048,width,.037,.029)
  l.round(silver,depth-.521,-.271,y+5.914,.172,11.832)
  for(let i=0;i<19;i++)l.round(grey,depth-.521,-.271,y+.459+i*.594,.182,.031)
  // Metal housings above the timber screen at the west property line.
  const cedar=k.paint('#623931')
  for(let i=0;i<22;i++)box(cedar,width+1.04,.071,y-.138+.148*i,2.081,.174,.144)
  for(const u of [width+.069,width+1.054,width+2.012])box(cedar,u,.069,y+1.381,.079,.211,3.216)
  for(const [x,h] of [[10.093,.612],[11.082,.948]]){
    box(k.ivory,x,.456,y+3.042+h/2,.951,.624,h)
    for(let i=0;i<12;i++)box(grey,x,.134,y+3.098+h*i/13,.814,.03,.019)
  }
  dining(k);street(k)
  const kits=[k,l,r,back]
  for(const m of kits){m.g.name=kongShop.name;m.f.attach(m.g)}
  return {dispose(){for(const m of kits){world.remove(m.g);for(const resource of m.resources)resource.dispose()}}}
}
