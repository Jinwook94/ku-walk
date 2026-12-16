import type {Group} from 'three'
import {createRowKit,type RowKit} from './ku-anam138'
import {clawMachines} from './chamsari-claw'
import {prepRow,shop25,point25,width as w,depth as l,split,core,mid,base as y,level,start,end,run,count,stair,
  salad,machines,nabeTables,bar,styling,desk} from './chamsari-preppers-layout'
import {front25} from './chamsari-preppers-front'

function shell(k:RowKit){
  const {box,ivory,wall,grey,slate,dark,silver,lamp}=k
  const top=level(3)
  box(grey,w/2,l/2,y-.242,w,l,.484)
  for(const u of [.073,w-.073])box(wall,u,l/2,(top+y)/2,.146,l,top-y)
  box(wall,w/2,l-.073,(top+y)/2,w,.146,top-y)
  box(ivory,split,l/2,y+1.712,.164,l,3.425)
  for(const n of [1,2])box(n===1?k.wood:ivory,core/2,l/2,level(n)-.093,core,l,.186)
  box(grey,w/2,l/2,top+.104,w,l,.208)
  box(slate,w/2,l/2,top+.241,w+.114,l+.112,.066)
  // The front cornice sits over the salon. Keep the uncertain top floor behind it.
  box(wall,7.1,7.066,top+1.637,10.113,4.854,2.928)
  box(slate,7.1,7.066,top+3.069,10.274,4.931,.098)
  for(const x of [3.71,7.055,10.46]){
    box(dark,x,4.605,top+1.696,1.849,.081,1.27)
    box(k.green,x,4.547,top+1.696,1.763,.062,1.18)
    box(silver,x,4.502,top+1.696,.047,.071,1.198)
  }
  box(wall,core,l/2,y+1.71,.162,l,3.42)
  box(wall,core,(end+.19)/2,level(1.5),.162,end+.19,3.425)
  box(wall,core,(start+l)/2,level(2.5),.162,l-start,3.425)
  box(grey,mid,(end+l)/2,level(1)-.099,w-core,l-end,.198)
  box(ivory,mid,start/2,level(2)-.097,w-core,start,.194)
  box(wall,mid,(1.316+end+.128)/2,level(1),.138,end+.128-1.316,6.85)
  box(ivory,mid+.728,1.511,y+1.62,1.439,.116,3.24)
  box(wall,mid-.729,start-.067,level(2.5),1.44,.132,3.425)
  box(dark,mid,.072,level(1)+.465,w-core,.142,3.159)
  box(ivory,mid,.084,level(2.185),w-core,.162,5.584)
  for(const back of [false,true]){
    const u=mid+(back?.721:-.721),rail=u+(back?.513:-.513)
    for(let i=0;i<count;i++){
      const d=start+(i+.5)*run,b=stair(d,back)
      box(slate,u,d,b-.113,1.307,run,.226)
      box(silver,u,d+(back?.114:-.114),b-.014,1.309,.028,.028)
      if(i%3===0)box(silver,rail,d,b+.417,.036,.036,.834)
      if(i%5===0)box(lamp,rail,d,b+.213,.047,.061,.053)
    }
    k.f.box(silver,rail,level(back?1.5:.5)+.849,-(end+start)/2,Math.hypot(end-start,3.425),.043,.047,
      Math.PI/2,Math.atan2(back?-3.425:3.425,end-start))
  }
  for(const n of [0,1,2])for(const u of [1.233,3.792,6.269,8.934])for(const d of [1.218,3.648,6.078,8.508]){
    if(n===0)box(lamp,u,d,level(1)-.225,.116,1.294,.055)
    else k.round(lamp,u,d,level(n+1)-.232,.082,.063)
  }
  box(lamp,mid,8.32,top-.06,.176,.879,.052)
  box(lamp,mid,.814,level(2)-.247,.712,.104,.039)
}
function prep(k:RowKit){
  const {box,round,dark,wood,ivory,silver,green}=k
  for(const [i,[u,d,a,b]] of salad.entries()){
    if(i===0||i===3){
      const x=i===0?u:.474,z=i===0?.496:d
      box(wood,x,z,y+.933,i===0?a:.506,i===0?.459:b,.086)
      for(const s of [-1,1])box(dark,x+(i===0?s*1.314:0),z+(i===0?0:1.624*s),y+.462,.056,.056,.924)
      for(let j=0;j<4;j++){
        const px=i===0?u+(j-1.5)*.703:.975,pz=i===0?1.116:d+(j-1.5)*.825
        round(dark,px,pz,y+.309,.053,.618)
        round(green,px,pz,y+.638,.209,.086)
        round(silver,px,pz,y+.022,.16,.044)
      }
    }else{
      box(i===1?green:silver,u,d,y+.49,a,b,.98)
      box(ivory,u,d,y+1.016,a+.038,b+.043,.072)
      if(i===2){
        box(green,u,d+.523,y+1.83,a,.434,1.609)
        for(let j=0;j<4;j++)box(silver,u+(j-1.5)*1.058,d+.281,y+1.83,.984,.062,1.524)
      }else{
        box(dark,u-.488,d-1.49,y+1.269,.4,.511,.45)
        for(let j=0;j<5;j++){
          const z=d-.606+j*.536
          box(silver,u-.506,z,y+1.081,.621,.471,.083)
          for(let f=0;f<12;f++)round([k.leaf,k.red,k.gold,green,wood][j],u-.716+f%4*.143,z+Math.floor(f/4)*.141-.141,y+1.148,.071,.071)
        }
        box(k.glass,u-.866,d+.446,y+1.362,.027,2.831,.591)
      }
    }
  }
  for(let j=0;j<3;j++)k.surface(1.203+1.393*j,8.499,y+1.941,1.323,.958,c=>{
    k.gradient(c,1.323,.958,'#103128','#366452')
    k.lettering(c,['Daily Diet Food','Salad','Plate'][j],.661,.172,.132,1.21,'#e7f1c6')
    for(let i=0;i<4;i++)k.lettering(c,['치킨 스테이크','수비드 닭가슴살','비프','단호박'][i],.661,.401+i*.136,.076,1.138,'#f3f2ed')
  })
  for(const u of [5.867,9.46]){
    box(dark,u,l-.261,y+1.233,1.084,.109,2.466)
    box(silver,u,l-.337,y+1.297,.752,.062,1.852)
  }
  k.surface(7.67,l-.174,y+1.855,2.46,1.307,c=>{
    k.gradient(c,2.46,1.307,'#98232d','#d93732')
    k.lettering(c,'K대',1.23,.425,.452,1.656,'#fff1c4')
    k.lettering(c,'인형뽑기 학과',1.23,.91,.292,2.162,'#fff8e9')
  })
  clawMachines(k,y,machines)
}
function dining(k:RowKit){
  const {box,round,dark,wood,silver,ivory,red,lamp}=k,b=level(1)
  for(const [u,d,a,l] of bar){
    box(dark,u,d,b+.478,a,l,.956)
    box(wood,u,d,b+.994,a+.036,l+.047,.076)
    for(const s of [-1,1])box(silver,u+s*a*.27,d,b+1.29,.761,.471,.537)
  }
  for(const [u,d] of nabeTables){
    box(wood,u,d,b+.726,1.69,.815,.078)
    round(dark,u,d,b+.346,.089,.692)
    box(dark,u,d,b+2.823,.026,.021,.851)
    round(red,u,d,b+2.426,.209,.367);round(lamp,u,d,b+2.234,.156,.035)
    for(const s of [-1,1])for(const t of [-1,1]){
      const x=u+s*.459,z=d+t*.764
      box(wood,x,z,b+.223,.432,.467,.446)
      box(dark,x,z+t*.215,b+.692,.433,.056,.519)
      round(ivory,x,d+t*.191,b+.818,.129,.099)
      round(k.gold,x,d+t*.191,b+.871,.116,.017)
    }
  }
}
function salon(k:RowKit){
  const {box,round,slate,silver,ivory,dark,lamp}=k,b=level(2)
  const leather=k.paint('#70463e'),mirror=k.paint('#657987')
  for(const [u,d] of styling){
    const s=u<5?1:-1,x=u-s*.961
    box(slate,x,d,b+1.51,.062,.963,1.624)
    box(mirror,x+s*.043,d,b+1.51,.031,.878,1.546)
    box(k.wood,x+s*.229,d,b+.934,.461,1.104,.065)
    for(const t of [-1,1])box(lamp,x+s*.054,d+t*.47,b+1.51,.037,.037,1.638)
    for(const j of [-1,0,1]){
      const px=x+s*.264,pz=d+j*.122+.281
      round([k.green,ivory,k.gold][j+1],px,pz,b+1.073,.044,.206)
      round(dark,px,pz,b+1.194,.024,.053)
    }
    round(silver,u,d,b+.038,.296,.071)
    round(silver,u,d,b+.289,.083,.495)
    box(leather,u,d,b+.552,.602,.633,.152)
    box(leather,u+s*.286,d,b+.882,.128,.618,.615)
    for(const t of [-1,1])box(dark,u,d+t*.335,b+.714,.514,.075,.147)
  }
  k.surface(5.057,l-.17,b+1.69,2.579,.961,c=>{
    k.gradient(c,2.579,.961,'#f1ddcd','#d9b9a5')
    k.lettering(c,'예쁨살롱',1.289,.365,.312,2.162,'#4e342b')
    k.lettering(c,'HAIR SALON',1.289,.687,.128,1.82,'#613c2e')
  })
  for(const [i,[u,d,a,l]] of desk.entries()){
    box(i?leather:ivory,u,d,b+(i?.276:.508),a,l,i?.552:1.016)
    if(i)box(leather,u,d+.549,b+.73,a,.215,.571)
    else box(dark,u,d,b+1.211,.51,.167,.383)
  }
}
export function addPreppers(world:Group){
  const k=createRowKit(world,prepRow)
  const side=(u:number,d:number,ax:number,az:number)=>{
    const [x,z]=point25(u,d)
    return createRowKit(world,{x,z,ax,az,width:1})
  }
  const sides=[side(0,l,-1,0),side(w,0,1,0),side(w,l,0,-1)]
  shell(k);prep(k);dining(k);salon(k);front25(k,sides)
  for(const m of [k,...sides]){m.g.name=shop25.name;m.f.attach(m.g)}
  return {dispose(){for(const m of [k,...sides]){world.remove(m.g);for(const resource of m.resources)resource.dispose()}}}
}
