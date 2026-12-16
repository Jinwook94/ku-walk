import type {Group} from 'three'
import {createRowKit,type RowKit} from './ku-anam138'
import {frontage} from './chamsari-glazing'
import {ediyaRow,shop35,point35,base as y,width,depth,core,mid,door,mala,maker,step35,start,run,count,end,
  coffeeTables,counters,pots,printers,workbenches} from './chamsari-ediya-layout'
import {front35} from './chamsari-ediya-front'

function structure(k:RowKit){
  const {box,dark,silver,wall,grey,ivory,slate,lamp}=k
  const top=y+6.647
  box(grey,width/2,depth/2,maker-.102,width,depth,.204)
  box(k.tile,core/2,depth/2,y-.11,core,depth,.22)
  box(wall,core/2,depth/2,mala-.104,core,depth,.208)
  box(ivory,width/2,depth/2,top-.091,width,depth,.182)
  for(const u of [.072,width-.072])box(wall,u,depth/2,(top+maker)/2,.144,depth,top-maker)
  box(wall,width/2,depth-.076,(top+maker)/2,width,.152,top-maker)
  k.underFloor(grey,width/2,.073,width,.146,maker,y,.22)
  box(wall,core,(end+.15)/2,(top+maker)/2,.148,end+.15,top-maker)
  box(wall,core,(end+.15+depth)/2,y+1.452,.148,depth-end-.15,3.311)
  box(wall,mid,(end+.149+1.134)/2,(top+maker)/2,.124,end+.149-1.134,top-maker)
  box(slate,mid,start/2,y-.114,width-core,start,.228)
  box(grey,mid,(end+depth)/2,mala-.106,width-core,depth-end,.212)
  for(const sign of [-1,1]){
    const up=sign>0,u=mid+sign*.78,rail=u-sign*.557,rise=step35(end,up)-y
    box(grey,mid+sign*1.337,.093,y+1.421,.473,.186,2.842)
    for(let i=0;i<count;i++){
      const d=start+(i+.5)*run,b=step35(d,up)
      box(i%2?grey:slate,u,d,b-.119,1.463,run,.238)
      box(silver,u,d-run/2+.015,b-.008,1.461,.03,.016)
      if(i%3===0)box(silver,rail,d,b+.434,.041,.041,.868)
      if(i%4===0)box(lamp,rail,d,b+.234,.051,.049,.034)
    }
    k.f.box(silver,rail,y+rise/2+.885,-start-count*run/2,Math.hypot(rise,count*run),.047,.048,Math.PI/2,Math.atan2(rise,count*run))
  }
  frontage(k,.475,core-.235,door,y,y+2.474)
  box(slate,.245,.053,y+1.22,.49,.188,2.44)
  box(dark,core-.113,.065,y+1.227,.242,.168,2.454)
  box(dark,core/2,.053,y+2.842,core,.184,.908)
  box(slate,width/2,-.364,y-.137,width,.742,.149)
  box(dark,door,-.751,y-.051,1.396,1.343,.042)
  for(const x of [1.132,3.313,5.617,8.967])for(const d of [1.112,3.414,5.789,7.646]){
    if(x<core){
      box(lamp,x,d,mala-.255,.096,1.096,.044)
      box(lamp,x,d,y-.257,.168,1.176,.054)
    }
    for(let i=-1;i<=1;i++)k.round(lamp,x+i*.219,d,top-.214,.057,.051)
  }
}
function cafe(k:RowKit){
  const {box,round,wood,ivory,slate,dark,glass,lamp}=k
  const navy=k.paint('#1a314f'),oak=k.paint('#be915e')
  for(const [i,[u,d,w,l]] of counters.entries()){
    box(navy,u,d,y+.486,w,l,.972)
    box(wood,u,d,y+1.005,w+.057,l+.04,.073)
    if(!i){
      box(glass,u-.999,d,y+1.352,1.398,.82,.621)
      for(const h of [1.068,1.374,1.687]){
        box(ivory,u-.999,d,y+h,1.403,.815,.027)
        if(h<1.6)for(let j=0;j<5;j++)round(j%2?oak:ivory,u-1.512+j*.255,d-.203,y+h+.069,.103,.118)
      }
      box(dark,u+.688,d-.207,y+1.26,.569,.241,.426)
      box(lamp,u+.688,d-.337,y+1.281,.506,.033,.336)
    }
  }
  for(let i=0;i<3;i++){
    const a=3.213+i*1.102
    box(dark,a,depth-.246,y+2.147,1.071,.114,.794)
    k.surface(a,depth-.311,y+2.147,1.021,.739,c=>{
      k.gradient(c,1.03,.74,'#17324a','#162437')
      k.lettering(c,['ESPRESSO','BEVERAGE','DESSERT'][i],.501,.103,.096,.941,'#eddab3')
      for(let j=0;j<7;j++){
        c.fillStyle='#efeeef';c.fillRect(.073,.21+.069*j,.433+.093*(j%3),.014);c.fillRect(.844,.21+.069*j,.116,.014)
      }
    })
  }
  box(navy,1.779,depth-.202,y+1.758,3.204,.172,1.464)
  k.surface(1.779,depth-.299,y+1.758,3.166,1.446,c=>{
    k.gradient(c,3.17,1.45,'#1a2a47','#172132')
    k.lettering(c,'EDIYA COFFEE',1.583,.642,.282,2.718,'#f4eadb')
    k.lettering(c,'EST.  2001',1.583,1.011,.094,1.019,'#c4ae8b')
  })
  k.surface(5.217,5.842,y+1.245,.462,.258,c=>{
    k.gradient(c,.47,.26,'#172538','#3b566d')
    k.lettering(c,'EDIYA',.231,.126,.083,.421,'#fff')
  })
  for(const [u,d] of coffeeTables){
    round(dark,u,d,y+.362,.049,.722)
    round(oak,u,d,y+.733,.351,.065)
    for(const s of [-1,1]){
      round(oak,u+s*.613,d,y+.428,.218,.082)
      box(navy,u+s*.808,d,y+.674,.061,.382,.537)
      for(const a of [-1,1])box(wood,u+s*.612,d+a*.126,y+.213,.248,.045,.426)
    }
    round(ivory,u,d,y+.849,.064,.173)
    round(dark,u,d,y+.941,.069,.017)
    round(dark,u,d,y+2.715,.012,.769)
    round(navy,u,d,y+2.335,.172,.131)
    round(lamp,u,d,y+2.264,.128,.024)
  }
}
function restaurant(k:RowKit){
  const {box,round,ivory,dark,glass,wood,silver,gold}=k
  const birch=k.paint('#dcb585'),seat=k.paint('#292629')
  function chair(x:number,d:number,s:number){
    box(seat,x,d,mala+.448,.462,.428,.073)
    for(const a of [-1,1]){
      box(birch,x+a*.208,d-s*.174,mala+.232,.045,.044,.464)
      box(birch,x+a*.208,d+s*.191,mala+.472,.042,.043,.944)
    }
    box(birch,x,d+s*.191,mala+.915,.442,.046,.081)
    box(seat,x,d+s*.194,mala+.724,.387,.035,.276)
  }
  box(birch,3.929,.598,mala+.795,4.737,.582,.079)
  for(let i=0;i<6;i++){
    const u=1.959+i*.792
    chair(u,1.291,1)
    box(wood,u,.469,mala+.392,.087,.318,.784)
    round(ivory,u,.569,mala+.939,.051,.213)
  }
  for(const [u,d] of pots){
    box(birch,u,d,mala+.732,1.66,.741,.075)
    for(const a of [-1,1])for(const s of [-1,1]){
      chair(u+.427*a,d+s*.529,s)
      box(wood,u+.713*a,d+s*.253,mala+.36,.074,.074,.72)
    }
    round(ivory,u,d,mala+.851,.197,.151)
    round(k.red,u,d,mala+.932,.171,.009)
  }
  box(silver,5.999,3.947,mala+.409,.912,4.447,.818)
  box(glass,5.566,3.947,mala+1.286,.044,4.447,.931)
  const ingredients=[k.leaf,wood,ivory,k.red,gold]
  for(let i=0;i<3;i++){
    const b=mala+.826+i*.437
    box(dark,6.006,3.947,b,.914,4.457,.044)
    for(let j=0;j<11;j++){
      box(silver,5.902,1.974+j*.393,b+.087,.597,.358,.158)
      box(ingredients[(j+i*3)%5],5.886,1.974+j*.393,b+.177,.538,.311,.039)
    }
    box(k.lamp,5.788,3.947,b+.357,.045,4.434,.038)
  }
  box(wood,2.234,8.202,mala+.498,3.878,.684,.996)
  box(ivory,1.264,8.205,mala+1.467,.796,.64,.946)
  k.surface(1.264,7.876,mala+1.623,.746,.236,c=>{
    k.gradient(c,.75,.24,'#efece1','#c6c2b5')
    k.lettering(c,'SELF',.373,.118,.134,.619,'#bc3122')
  })
  for(let j=0;j<6;j++)round(ivory,1.967+j*.362,8.097,mala+1.157,.133,.312)
}
function workshop(k:RowKit){
  const {box,round,slate,dark,silver,ivory,glass,lamp}=k
  const filament=[k.red,k.gold,k.green,k.paint('#479da8')]
  for(const [i,[u,d]] of printers.entries()){
    const s=u<core/2?1:-1
    box(silver,u,d,maker+.41,.895,1.151,.82)
    box(dark,u,d,maker+.855,.918,1.156,.079)
    box(slate,u,d,maker+.944,.676,.709,.102)
    for(const side of [-1,1]){
      box(silver,u-s*.196,d+side*.303,maker+1.306,.051,.051,.699)
      box(dark,u+s*.29,d+side*.303,maker+1.299,.038,.036,.699)
    }
    box(silver,u,d,maker+1.674,.64,.712,.067)
    box(glass,u+s*.321,d,maker+1.313,.023,.619,.612)
    box(lamp,u,d,maker+1.613,.028,.566,.022)
    box(slate,u,d,maker+1.334,.057,.63,.053)
    box(dark,u,d,maker+1.259,.156,.152,.167)
    round(filament[i%4],u,d,maker+1.082,.127,.167)
    round(filament[(i+1)%4],u-.034,d,maker+1.814,.178,.195)
    round(dark,u-.034,d,maker+1.916,.06,.016)
    box(lamp,u+s*.353,d+.177,maker+.966,.017,.135,.07)
  }
  const info=k.surface(3.324,.171,maker+1.816,3.243,.762,c=>{
    k.gradient(c,3.25,.77,'#e4e4da','#bfcbc7')
    k.lettering(c,'메이커그라운드',1.622,.296,.277,2.819,'#273536')
    k.lettering(c,'3D PRINTING     /     MAKER SPACE',1.622,.579,.095,2.759,'#873931')
  })
  info.rotation.y=Math.PI
  for(const [u,d,w,l] of workbenches){
    box(k.wood,u,d,maker+.797,w,l,.096)
    for(const s of [-1,1]){
      box(dark,u+s*.733,d,maker+.391,.065,1.042,.782)
      box(slate,u+s*.523,d,maker+1.047,.119,.613,.407)
      box(dark,u+s*.601,d,maker+1.047,.042,.561,.355)
    }
    for(const j of [-1,0,1])box(filament[j+1],u,d+.281*j,maker+.917,.141,.14,.144)
  }
}
export function addEdiya(world:Group){
  const k=createRowKit(world,ediyaRow)
  const kit=(u:number,d:number,ax:number,az:number)=>{
    const [x,z]=point35(u,d)
    return createRowKit(world,{x,z,ax,az,width:1})
  }
  const left=kit(0,depth,-1,0),right=kit(width,0,1,0),rear=kit(width,depth,0,-1)
  structure(k);cafe(k);restaurant(k);workshop(k);front35(k,left,right,rear)
  const kits=[k,left,right,rear]
  for(const m of kits){m.g.name=shop35.name;m.f.attach(m.g)}
  return {dispose(){for(const m of kits){world.remove(m.g);for(const resource of m.resources)resource.dispose()}}}
}
