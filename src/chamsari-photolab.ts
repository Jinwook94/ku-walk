import type {Group} from 'three'
import {createRowKit,type RowKit} from './ku-anam138'
import {slab} from './chamsari-slab'
import {photoRow,point23,shop23,width as w,depth as l,cut,outline,base as y,upper,split,core,landing,
  count,run,start,end,step23,booths,props,rice,tables,counter} from './chamsari-photolab-layout'
import {front23} from './chamsari-photolab-front'

function shell(k:RowKit){
  const {box,grey,wall,slate,silver,lamp,dark,ivory}=k
  const top=y+6.611
  slab(k,ivory,outline,y-.392,y)
  slab(k,wall,[[0,cut],[cut,0],[core,0],[core,l],[0,l]],upper-.184,upper)
  slab(k,grey,outline,top,y+12.86)
  slab(k,slate,outline,y+12.86,y+12.951)
  box(grey,w-1.427,l-1.92,y+13.733,2.854,3.84,1.623)
  box(wall,w-.075,l/2,y+3.31,.15,l,6.62)
  box(wall,w/2,l-.074,y+3.31,w,.148,6.62)
  box(ivory,split,l/2,y+1.69,.152,l,3.38)
  box(wall,core,(end+.146)/2,y+3.31,.154,end+.146,6.62)
  box(wall,core,(end+l)/2,y+1.686,.154,l-end,3.371)
  box(grey,landing,(end+l)/2,upper-.103,w-core,l-end,.206)
  box(dark,landing,.075,y+3.139,w-core,.154,1.625)
  for(let i=0;i<count;i++){
    const d=start+(i+.5)*run,h=step23(d)
    box(slate,landing,d,h-.123,1.493,run,.246)
    box(silver,landing,d-run/2+.017,h-.008,1.473,.034,.016)
    for(const u of [core+.219,w-.219]){
      if(i%3===0)box(silver,u,d,h+.421,.033,.033,.842)
      if(i%4===1)box(lamp,u,d,h+.229,.047,.063,.039)
    }
  }
  for(const u of [core+.219,w-.219]){
    k.f.box(silver,u,y+(upper-y)/2+.865,-(start+end)/2,Math.hypot(upper-y,end-start),.045,.045,Math.PI/2,Math.atan2(upper-y,end-start))
  }
  for(const u of [1.148,3.611,5.413,7.281,8.677])for(const d of [1.079,3.481,5.782,7.749]){
    if(u+d<cut+.458)continue
    box(lamp,u,d,upper-.222,.096,1.077,.057)
    k.round(lamp,u,d,top-.058,.08,.039)
  }
}
function studio(k:RowKit){
  const {box,round,wood,silver,dark,ivory,glass,lamp}=k
  const white=k.paint('#f6f5ed'),curtain=k.paint('#c7b9bc')
  const colors=['#d55753','#586f99','#e8b642','#9f799a','#6b955b'].map(c=>k.paint(c))
  for(const x of [1.291,3.716,6.123])box(white,x,7.109,y+1.411,.145,2.884,2.822)
  for(const x of booths){
    box(white,x,8.322,y+1.415,2.321,.744,2.83)
    box(dark,x,7.917,y+1.343,.763,.092,1.184)
    box(glass,x,7.861,y+1.186,.711,.022,.639)
    box(silver,x,7.845,y+1.715,.232,.068,.227)
    box(dark,x,7.797,y+1.715,.136,.044,.139)
    for(const s of [-1,1]){
      box(lamp,x+s*.467,7.906,y+1.313,.089,.114,1.59)
      for(let j=0;j<7;j++)round(curtain,x+s*(.637+j*.082),5.789+j%2*.074,y+1.203,.074,2.386)
    }
    box(white,x,5.789,y+2.587,2.388,.133,.451)
    k.surface(x,5.708,y+2.55,1.524,.229,c=>{
      c.fillStyle='#f2eee7';c.fillRect(0,0,1.524,.229)
      k.lettering(c,x<3?'01    HIGH ANGLE':'02    PHOTO LAB +',.762,.115,.123,1.326,'#252229')
    })
  }
  const [[a,b],[v,d]]=props
  for(let i=0;i<3;i++){
    const h=y+.179+i*.366
    box(white,a,b,h,.706,1.635,.047)
    for(let j=0;j<5;j++){
      const z=b-.608+j*.307,m=colors[(i+j)%5]
      round(m,a,z,h+.119,.137,.193)
      for(const s of [-1,1])round(m,a,z+s*.093,h+.222,.058,.078)
    }
  }
  for(const u of [a-.311,a+.311])for(const t of [b-.764,b+.764])box(silver,u,t,y+.513,.029,.029,1.026)
  box(wood,v,.496,y+.781,1.713,.548,.065)
  for(const s of [-1,1]){
    box(wood,v+s*.733,.482,y+.379,.064,.384,.758)
    round(wood,v+s*.379,d+.305,y+.244,.173,.488)
    box(white,v+s*.423,.451,y+.941,.324,.234,.258)
  }
  box(white,5.871,3.293,y+1.04,.422,2.932,2.081)
  for(let i=0;i<3;i++)for(let j=0;j<15;j++){
    const z=2.071+j*.172,h=y+.887+.374*i
    box(silver,5.533,z,h,.247,.024,.027)
    round(colors[(i*3+j)%5],5.484,z,h-.107,.073,.221)
  }
  box(white,.627,6.716,y+.495,.936,2.687,.99)
  box(silver,1.107,6.716,y+1.618,.059,2.469,1.231)
  for(const t of [5.537,7.891])box(lamp,1.15,t,y+1.61,.028,.063,1.129)
}
function takeout(k:RowKit){
  const {box,round,silver,ivory,dark,wood}=k
  const orange=k.paint('#ee9f32')
  for(const [i,[u,d,a,b]] of rice.entries()){
    box(i===1?wood:ivory,u,d,y+.478,a,b,.956)
    box(silver,u,d,y+.981,a+.019,b+.033,.053)
  }
  box(orange,8.896,2.172,y+1.169,.722,3.199,.298)
  for(let i=0;i<7;i++){
    const d=.901+i*.423
    box(ivory,8.689,d,y+1.42,.309,.278,.198)
    box(dark,8.641,d,y+1.427,.113,.29,.213)
    box(i%2?k.red:k.green,8.523,d,y+1.437,.021,.134,.144)
  }
  box(dark,6.994,4.336,y+1.23,.485,.223,.427)
  for(let i=0;i<3;i++)round(silver,7.076+i*.833,7.461,y+1.238,.308,.451)
  for(const s of [-1,1]){
    box(wood,6.653,1.814+s*.731,y+.494,.277,.072,.986)
    round(wood,6.831,1.814+s*.521,y+.272,.146,.544)
  }
  box(wood,6.624,1.814,y+1.011,.388,1.711,.058)
}
function diner(k:RowKit){
  const {box,round,wood,dark,silver,lamp}=k
  const purple=k.paint('#482e64')
  for(const [u,d] of tables){
    box(wood,u,d,upper+.742,1.477,.827,.067)
    round(dark,u,d,upper+.352,.068,.703)
    for(const s of [-1,1])for(const t of [-1,1]){
      const a=u+s*.354,b=d+t*.711
      box(dark,a,b,upper+.231,.415,.411,.462)
      box(purple,a,b+t*.181,upper+.682,.416,.059,.489)
      round(k.ivory,a,d+t*.219,upper+.82,.133,.089)
      round(t>0?k.red:k.gold,a,d+t*.219,upper+.868,.114,.012)
    }
    box(dark,u,d,upper+2.736,.022,.022,.657)
    round(dark,u,d,upper+2.385,.218,.193);round(lamp,u,d,upper+2.273,.177,.041)
  }
  for(const [u,d,a,b] of counter){
    box(purple,u,d,upper+.482,a,b,.964)
    box(silver,u,d,upper+.993,a+.066,b+.032,.063)
  }
  for(let i=0;i<4;i++){
    box(dark,.894+i*.857,7.969,upper+1.456,.719,.658,.852)
    box(silver,.894+i*.857,7.627,upper+1.464,.604,.034,.673)
  }
}
export function addPhotoLab(world:Group){
  const k=createRowKit(world,photoRow)
  const kit=(u:number,d:number,ax:number,az:number)=>{
    const [x,z]=point23(u,d)
    return createRowKit(world,{x,z,ax,az,width:1})
  }
  const sides=[kit(0,cut,-Math.SQRT1_2,Math.SQRT1_2),kit(0,l,-1,0),kit(w,0,1,0),kit(w,l,0,-1)]
  shell(k);studio(k);takeout(k);diner(k);front23(k,sides)
  for(const m of [k,...sides]){m.g.name=shop23.name;m.f.attach(m.g)}
  return {dispose(){for(const m of [k,...sides]){world.remove(m.g);for(const r of m.resources)r.dispose()}}}
}
