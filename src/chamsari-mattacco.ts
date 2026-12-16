import type {Group} from 'three'
import {createRowKit,type RowKit} from './ku-anam138'
import {mattaccoRow,shop27,point27,width as w,depth as l,core,base as y,upper,start,run,end,count,step27,
  kitchen,pubTables,curryTables,buffet,landing27} from './chamsari-mattacco-layout'
import {front27} from './chamsari-mattacco-front'

const ceiling=upper+3.227,roof=y+12.615
function structure(k:RowKit){
  const {box,slate,wall,grey,dark,wood,silver,lamp}=k
  const oak=k.paint('#775945')
  box(oak,w/2,l/2,y-.236,w,l,.472)
  box(wall,(w+core)/2,l/2,upper-.115,w-core,l,.23)
  box(wall,core/2,(end+l)/2,upper-.115,core,l-end,.23)
  box(wall,core,(end+.211)/2,(ceiling+y)/2,.172,end+.211,ceiling-y)
  box(wood,core,(end+.211+l)/2,y+1.72,.172,l-end-.211,3.44)
  box(wall,w-.077,l/2,(ceiling+y)/2,.154,l,ceiling-y)
  box(wall,.077,(l+landing27)/2,(ceiling+y)/2,.154,l-landing27,ceiling-y)
  box(wall,.077,landing27/2,y+4.598,.154,landing27,4.244)
  box(slate,w/2,l-.075,(ceiling+y)/2,w,.15,ceiling-y)
  box(grey,w/2,l/2,(roof+ceiling)/2,w,l,roof-ceiling)
  box(slate,w/2,l/2,roof+.066,w+.122,l+.122,.132)
  box(wall,1.507,l-2.634,roof+.964,3.014,5.268,1.928)
  box(k.paint('#16615f',.76),.4,2.473,roof+.154,1.658,5.018,.083)
  for(let i=0;i<count;i++){
    const d=start+(i+.5)*run,b=step27(d)
    box(dark,core/2,d,b-.125,core-.188,run,.25)
    box(silver,core/2,d-run/2+.024,b-.009,core-.215,.034,.018)
    for(const u of [.238,core-.226]){
      if(i%4===0)box(lamp,u,d,b+.189,.036,.085,.043)
      if(i%3===0)box(silver,u,d,b+.426,.033,.04,.852)
    }
  }
  const rise=upper-y
  for(const u of [.238,core-.226])
    k.f.box(silver,u,y+.887+rise/2,-(end+start)/2,Math.hypot(rise,end-start),.054,.053,Math.PI/2,Math.atan2(rise,end-start))
  box(slate,core/2,start/2,y-.012,core,start,.043)
  for(let i=0;i<7;i++){
    const d=.232+i*.038,b=y+2.756-.123*Math.sin(Math.PI*i/6)
    box(dark,.19+i*.296,d,b+.079,.309,.014,.017)
    k.round(lamp,.19+i*.296,d,b,.043,.072)
  }
  for(const d of [2.544,5.37,8.417])for(const u of [3.347,6.552,9.654]){
    k.round(lamp,u,d,upper-.259,.081,.042)
    k.round(lamp,u,d,ceiling-.066,.073,.057)
  }
}
function dining(k:RowKit){
  const {box,round,wood,ivory,dark,silver,slate,red,lamp}=k
  const saffron=k.paint('#cc962f'),walnut=k.paint('#573324'),olive=k.paint('#606636')
  for(const [i,[u,d,a,b]] of kitchen.entries()){
    box(i===1?walnut:slate,u,d,y+.48,a,b,.96)
    box(silver,u,d,y+.997,a+.039,b+.054,.074)
    if(i===0)for(let j=0;j<3;j++){
      box(wood,u-.917+j*.91,d,y+1.15,.678,.39,.216)
      box(ivory,u-.917+j*.91,d,y+1.258,.747,.427,.049)
    }
    if(i===1){
      box(dark,u+.929,d,y+1.267,.551,.173,.44)
      box(k.green,u+.929,d+.089,y+1.266,.507,.014,.394)
    }
    if(i===2)for(let j=0;j<3;j++){
      const a=u+(j-1)*1.069
      box(silver,a,d,y+1.627,1.026,.761,1.168)
      for(const t of [1.315,1.863]){
        box(dark,a,d-.397,y+t,.922,.051,.432)
        box(wood,a,d-.427,y+t,.69,.037,.233)
        box(silver,a,d-.489,y+t+.152,.719,.034,.046)
      }
    }
  }
  for(const [u,d,a,b] of buffet){
    box(walnut,u,d,upper+.481,a,b,.962)
    box(ivory,u,d,upper+.993,a+.043,b+.044,.069)
  }
  for(let i=0;i<6;i++){
    const x=6.711+i*.557
    round(silver,x,8.761,upper+1.132,.215,.202)
    round(i%2?red:saffron,x,8.761,upper+1.237,.185,.016)
  }
  for(const up of [false,true]){
    const h=up?upper:y
    for(const [u,d] of up?curryTables:pubTables){
      const width=up?1.453:1.926
      box(up?wood:walnut,u,d,h+.731,width,.866,.084)
      for(const s of [-1,1])for(const q of [-1,1]){
        const a=u+s*width*.287,b=d+q*.769
        box(dark,a,d+q*.319,h+.352,.074,.082,.704)
        box(walnut,a,b,h+.222,.438,.463,.444)
        box(up?olive:dark,a,b+q*.213,h+.692,.454,.065,.575)
        round(up?silver:ivory,a,d+q*.239,h+.795,.134,.044)
        if(up)round(q===1?saffron:red,a,d+q*.239,h+.822,.113,.013)
      }
      round(up?ivory:silver,u,d,h+.908,.066,.274)
      box(dark,u,d,h+2.924,.023,.023,.64)
      round(up?saffron:dark,u,d,h+2.585,.179,.174)
      round(lamp,u,d,h+2.488,.159,.036)
    }
  }
  for(const up of [false,true]){
    const floor=up?upper:y
    for(const s of [core+.117,w-.194]){
      box(walnut,s,3.408,floor+.542,.069,6.37,1.084)
      box(wood,s,3.408,floor+1.094,.11,6.37,.062)
      for(let j=0;j<29;j++)box(wood,s+(s>w/2?-.04:.04),.287+j*.222,floor+.539,.037,.024,1.067)
    }
    for(const [i,d] of [1.658,4.653,7.648].entries()){
      const x=w-.207
      box(walnut,x,d,floor+1.957,.07,1.424,1.188)
      k.surface(x-.04,d,floor+1.957,1.352,1.123,c=>{
        if(up){
          k.gradient(c,1.352,1.123,'#eab766','#ffdf99')
          for(let j=0;j<7;j++){
            const a=.148+j*.176,b=.696-.312*Math.sin(Math.PI*j/6)
            c.fillStyle='#a35431';c.fillRect(a-.084,b,.168,1.123-b)
            c.beginPath();c.arc(a,b,.084,Math.PI,2*Math.PI);c.fill()
            c.fillStyle='#672c25';c.fillRect(a-.039,b+.062,.078,.272)
          }
        }else{
          k.gradient(c,1.352,1.123,'#432622','#160f0b')
          k.lettering(c,'Mattacco Chicken',.676,.151,.119,1.213,'#ffe2bd')
          k.lettering(c,['현미베이크','오븐구이','로스트 치킨'][i],.676,.929,.138,1.183,'#fff4d7')
          c.fillStyle='#b2a38a';c.beginPath();c.ellipse(.676,.537,.479,.238,0,0,7);c.fill()
          for(let j=0;j<90;j++){
            const a=k.random()*6.28,r=k.random()
            c.fillStyle=['#de802b','#9e401a','#733824','#ffc383'][j%4]
            c.beginPath();c.arc(.676+Math.sin(a)*r*.377,.522+Math.cos(a)*r*.169,.046,0,7);c.fill()
          }
        }
      }).rotation.y=-Math.PI/2
    }
  }
  for(let j=0;j<3;j++)k.surface(3.71+j*2.156,l-.164,upper+1.864,1.649,1.366,c=>{
    k.gradient(c,1.649,1.366,'#edc988','#944623')
    c.strokeStyle='#71391e';c.lineWidth=.027
    for(let i=0;i<14;i++){
      c.beginPath();c.ellipse(.824,.683,.548,.105,i*Math.PI/14,0,Math.PI*2);c.stroke()
    }
    c.fillStyle='#f1cb75';c.beginPath();c.arc(.824,.683,.185,0,7);c.fill()
  })
}
export function addMattacco(world:Group){
  const k=createRowKit(world,mattaccoRow)
  const side=(u:number,d:number,ax:number,az:number)=>{
    const [x,z]=point27(u,d)
    return createRowKit(world,{x,z,ax,az,width:1})
  }
  const sides=[side(0,l,-1,0),side(w,0,1,0),side(w,l,0,-1)]
  structure(k);dining(k);front27(k,sides)
  for(const m of [k,...sides]){m.g.name=shop27.name;m.f.attach(m.g)}
  return {dispose(){for(const m of [k,...sides]){world.remove(m.g);for(const resource of m.resources)resource.dispose()}}}
}
