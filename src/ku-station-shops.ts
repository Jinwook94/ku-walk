import { draw148Front, furnish148 } from './ku-anam148'
import { drawValuePlace, drawPrintSign, drawAnamRoadSign } from './ku-anam152'
import { drawTeaFront, drawDessertSign } from './ku-nahitea'
import type {Geography} from './geo'
import { stationFinishes } from './ku-station-finishes'
import { ConeGeometry,Mesh } from 'three'
import { drawExitSixForecourt } from './ku-exit-six'
import { addStationRoad } from './ku-anam-station-road'
import type {Group} from 'three'
import {createRowKit} from './ku-anam138'
import {gateFloor,northFrame,stationPosts,stationUnits} from './ku-gate-row-layout'

export function addStationShops(world:Group,geo:Geography){
  const kit=createRowKit(world,northFrame)
  const {g,f,resources,paint,box,round,surface,lettering,gradient,random,slate,silver,wall,wood,ivory,grey,dark,lamp,red,gold}=kit
  const finishes=stationFinishes(kit,geo)
  const {glass,upper,floor}=finishes
  g.position.y=gateFloor
  g.name='안암로 148–164'
  const white=paint('#eeeae4'),mint=paint('#71bcbc'),wine=paint('#962e42'),brick=paint('#9d5744'),blue=paint('#20517b')
  function panel(x:number,y:number,w:number,h:number,text:string,bg:string,ink:string,d=-.29){
    box(slate,x,d+.09,y,w,.16,h)
    surface(x,d,y,w,h,c=>{
      gradient(c,w,h,bg,bg)
      gradient(c,w,h,'#ffffff25','#00000024')
      lettering(c,text,w/2,h*.54,Math.min(.61,h*.68),w*.93,ink)
    })
  }
  function brickwork(a:number,b:number,h:number,light=false,d=-.084,base=3.25){
    const w=b-a
    return surface((a+b)/2,d,base+h/2,w,h,c=>{
      c.fillStyle=light?'#b39580':'#77605b';c.fillRect(0,0,w,h)
      for(let j=0;j<h/.079;j++)for(let i=-1;i<w/.23;i++){
        c.fillStyle=light?['#bc8a6d','#a86e55','#c09479','#ab7c64'][Math.floor(random()*4)]:['#7a4c45','#673937','#75433e','#86514b'][Math.floor(random()*4)]
        c.fillRect((i+j%2*.5)*.23,j*.079,.222,.071)
      }
      gradient(c,w,h,'#00000055','#00000000')
    })
  }
  function windowBay(x:number,y:number,w:number,h:number,n:number){
    box(dark,x,-.115,y,w,.06,h)
    box(glass,x,-.16,y,w,.02,h)
    for(let j=0;j<=n;j++)box(silver,x-w/2+w*j/n,-.185,y,.056,.07,h)
    for(const k of [-1,1])box(white,x,-.17,y+k*h/2,w+.08,.14,.07)
  }
  const products=[ivory,red,mint,blue,white,gold,brick]
  for(const [i,{a,b,depth,h,door,obstacles}] of stationUnits.entries()){
    const x=(a+b)/2,w=b-a,frame=i===0?slate:i<3||i===7?dark:i===6?wood:i===5?silver:white
    for(const edge of [a+.06,b-.06])box(i===0?brick:wall,edge,depth/2,h/2,.12,depth,h)
    box(wall,x,depth-.06,h/2,w,.12,h)
    box(floor,x,depth/2,-.19,w,depth,.38)
    box(ivory,x,depth/2,3.22,w,depth,.16)
    if(i!==3&&i!==4)box(slate,x,depth/2,h-.08,w,depth,.16)
    box(frame,x,.06,2.82,w,.25,.82)
    if(i<3||i>=5)box(i===0?brick:i<3?dark:wall,x,.04,(h+3.2)/2,w,.23,h-3.2)
    if(i===1||i===2)drawPrintSign(kit,a,b,i===2)
    else if(i===3)drawTeaFront(kit,a,door,b)
    else if(i===4)drawDessertSign(kit,a,b)
    else if(i>=5)draw148Front(kit,stationUnits[i])
    if(i===0){
      surface(x,-.306,2.95,3.87,.738,c=>{
        gradient(c,3.87,.738,'#414041','#302f34')
        lettering(c,'GS',1.609,.396,.622,.86,'#f0f0ef')
        lettering(c,'25',2.367,.396,.622,.816,'#74bdd9')
      })
      for(const side of [-1,1]){
        box(mint,x+side*2.87,-.18,2.97,1.7,.18,.28)
        surface(x+side*2.87,-.28,2.97,1.69,.269,c=>{
          lettering(c,side<0?'Lifestyle Platform':'GS25',.845,.14,.116,1.59,'#2e5966')
        },.99)
        box(white,x+side*2.87,-.18,2.72,1.7,.18,.09)
      }
      const fabric=slate
      for(let k=0;k<12;k++)box(fabric,x,-.25-k*.092,2.56-k*.031,w-.11,.103,.066)
      box(fabric,x,-1.31,2.14,w-.1,.05,.19)
      box(silver,x,-1.35,2.24,w-.08,.035,.026)
    }
    if(!door){
      for(let j=0;j<44;j++)box(j%9===0?[wine,blue,gold][(j/9)%3]:j%3?silver:grey,x,0,.03+j*.055,w,.09,.052)
      continue
    }
    for(const [l,r] of [[a,door-.64],[door+.64,b]]){
      const n=Math.ceil((r-l)/1.42)
      box(glass,(l+r)/2,.032,1.19,r-l,.03,2.38)
      for(let j=0;j<=n;j++)box(frame,l+(r-l)*j/n,0,1.21,.064,.115,2.42)
      for(const y of [.075,2.37])box(frame,(l+r)/2,0,y,r-l,.11,.085)
    }
    box(glass,door-.61,.57,1.16,.035,1.13,2.27)
    box(frame,door-.61,1.12,1.16,.064,.06,2.32)
    box(silver,door-.54,1,.98,.04,.043,.49)
    if(i===1)surface(b-.97,-.075,1.41,1.6,1,c=>{
      lettering(c,'복사 · 제본',.8,.27,.23,1.56,'#263c83')
      lettering(c,'학 위 논 문',.8,.63,.27,1.56,'#872b31')
    },.96)
    for(let j=1;j<depth;j+=2)box(lamp,x,j,3.09,w*.61,.18,.043)
    if(i===5||i===6){
      furnish148(kit,stationUnits[i])
      continue
    }
    for(const [k,{left,right,near,far}] of obstacles.entries()){
      const cx=(left+right)/2,cz=(near+far)/2,dx=right-left,dz=far-near
      const shelving=i===0||k===1
      box(i===1||i===7?grey:wood,cx,cz,.43,dx,dz,.86)
      box(white,cx,cz,.89,dx+.05,dz+.05,.076)
      if(k===1 && (i===1||i===7)){
        for(let j=0;j<6;j++){
          box(slate,cx,cz,.97+j*.27,dx,dz,.041)
          for(let t=left+.21;t<right-.16;t+=.39)box(j%2?white:ivory,t,near+.31,1.096+j*.27,.34,.54,.18)
        }
        panel(cx,2.78,dx,.33,'출력    ·    복사    ·    제본','#e9eddf','#18385d',near-.05)
      }else if(k===1 && i>=3){
        const menu=['','','','MILK TEA      FRUIT TEA      LATTE','DESSERT    •    CAKE']
        panel(cx,2.36,dx-.18,.66,menu[i],'#323332','#fff4cf',near+.16)
        for(let t=left+.18;t<right-.18;t+=.26){
          round(ivory,t,near+.27,1.09,.09,.29)
          round(dark,t,near+.27,1.24,.1,.026)
        }
        box(silver,cx,cz+.12,1.28,.89,.38,.69)
        box(dark,cx,cz-.09,1.41,.74,.06,.17)
      }else if(i===7){
        for(const d of [near+.62,far-.67]){
          box(ivory,cx,d,1.119,dx-.051,.947,.383)
          box(dark,cx,d-.474,1.18,.72,.036,.128)
          box(silver,cx,d,1.353,.858,.824,.089)
          box(white,cx,d+.052,1.439,.786,.68,.104)
          box(slate,cx-.251,d-.285,1.413,.282,.184,.046)
          for(let j=0;j<3;j++)box(slate,cx,d-.481,.192+j*.234,.29,.04,.038)
        }
      }else if(shelving){
        for(let j=0;j<4;j++){
          const y=.96+j*.344
          box(i===0?white:wood,cx,cz,y,dx,dz,.05)
          for(let t=left+.15;t<right-.07;t+=.18){
            box(products[Math.floor(random()*products.length)],t,near+.1,y+.14,.135,.17,.22)
          }
        }
      }else{
        box(slate,cx,near+.51,1.12,.51,.26,.42)
        box(dark,cx,near+.37,1.15,.43,.036,.26)
        for(let j=0;j<5;j++)box(i===1?white:ivory,cx,far-.28,.95+j*.055,.44,.41,.042)
      }
    }
  }
  brickwork(-11.96,0,3.1,true)
  brickwork(-11.96,0,.87,true,-.101,2.394)
  for(const [l,r] of [[-11.96,-11.72],[-8.69,-8.05],[-4.86,-4.2],[-1.54,-1.29],[-.289,0]]){
    box(brick,(l+r)/2,-.077,1.2,r-l,.169,2.4)
    brickwork(l,r,2.4,true,-.167,0)
  }
  box(blue,-5.98,-.17,6.241,12.12,.518,.217)
  box(white,-5.98,-.16,6.413,12.22,.604,.147)
  for(const y of [3.37,3.42])box(wood,-5.98,-.157,y,11.96,.049,.033)
  panel(-8.37,2.028,.43,.263,'148-1','#342733','#fff',-.268)
  for(const x of [-10.23,-6.51,-2.13])windowBay(x,4.92,1.17,1.31,2)
  // Red steel bays around two glazed floors and an open roof terrace.
  for(const y of [3.42,6.48,9.52,10.84,12.19])box(wine,-18.04,-.24,y,11.24,.32,.19)
  for(const u of [-23.49,-12.59])box(wine,u,-.21,7.76,.26,.38,9.02)
  for(const y of [3.5,6.55]){
    // Transoms and the dark horizontal reveal under each steel beam.
    box(slate,-18.04,-.13,y+.2,10.89,.096,.062)
    box(silver,-18.04,-.116,y+2.76,10.89,.087,.037)
    for(let j=0;j<5;j++){
      const p=-23.43+j*2.17
      box(slate,p+.77,-.146,y+2.29,1.49,.041,.035)
      box(slate,p+1.51,-.146,y+2.51,.034,.041,.451)
    }
    box(floor,-18.04,4,y,11.11,8,.17)
    box(upper,-18.04,-.05,y+1.45,10.85,.045,2.85)
    for(let j=1;j<10;j++)box(wine,-23.48+j*1.09,-.13,y+1.45,.055,.095,2.87)
    for(let j=0;j<5;j++){
      const u=-22.52+j*2.17
      box(wood,u,1.21,y+.8,1.08,.8,.083)
      box(slate,u,1.21,y+.4,.09,.09,.8)
      for(const k of [-1,1]){
        box(wood,u+k*.72,1.21,y+.48,.39,.45,.08)
        box(wood,u+k*.9,1.21,y+.73,.062,.45,.62)
        for(const l of [-1,1])box(slate,u+k*.72,1.21+l*.18,y+.25,.055,.055,.5)
      }
      box(lamp,u,1.6,y+2.78,.49,.14,.065)
    }
  }
  box(slate,-18.04,4,9.55,11.1,8,.14)
  box(wall,-21.57,5,11,3.41,4,2.92)
  for(let j=0;j<=16;j++)box(slate,-23.46+j*.68,0,10.16,.043,.06,1.13)
  box(dark,-18.04,0,10.72,11,.11,.063)
  brickwork(-40.6,-33,11.92)
  brickwork(-33.13,-29.01,5.39,false,3.813,4.095)
  const laneWall=brickwork(-46.61,-34.61,11.88,false,6)
  laneWall.rotation.y=-Math.PI/2
  drawValuePlace(kit,upper)
  for(const {u,d,h,r} of stationPosts){
    round(r>.15?grey:slate,u,d,h/2+.13,r,h)
    if(r>.15){
      for(let j=0;j<8;j++)round(j%2?gold:dark,u,d,.35+j*.14,r+.02,.14)
      box(slate,u,d,8.6,.19,2.3,.15)
      for(const k of [-1,1])round(silver,u,d+k*.45,8.03,.3,.93)
    }
  }
  for(const height of [5.92,6.26,6.44,7.13,8.9]){
    for(const [a,b] of [[-41,-37.48],[-37.48,-12.23],[-12.23,0]]){
      const dz=(b-a)/16
      const sag=(i:number)=>height-.0029*dz*dz*i*(16-i)
      for(let j=0;j<16;j++)box(dark,a+dz*(j+.5),-5+(height-6)*.17,(sag(j)+sag(j+1))/2,dz+.022,.029,.029,Math.atan2(sag(j+1)-sag(j),dz))
    }
  }
  drawAnamRoadSign(kit)
  // The pedestrian signals are already in the municipal survey. The parasol
  // sits on its own post between the shutter and the crossing.
  const shade=new Mesh(new ConeGeometry(1.61,.57,8),paint('#bc80c8'))
  shade.position.set(-24.96,2.82,3.74)
  shade.rotation.y=Math.PI/8
  g.add(shade)
  resources.push(shade.geometry)
  for(let j=0;j<8;j++){
    const t=j*Math.PI/4+Math.PI/8
    f.box(silver,-24.96+.713*Math.cos(t),2.54,3.74+.713*Math.sin(t),1.19,.019,.019,-t)
  }
  for(const [u,d] of [[-30.2,-5.18],[-28.22,-5.18],[-26.71,-5.18]]){
    for(let j=0;j<4;j++)for(let k=0;k<4;k++)box(gold,u+j*.31,d+k*.31,-.028*(d+k*.31)+.014,.302,.3,.025)
  }
  for(let j=0;j<9;j++)box(gold,-28.09,-1.94-j*.3,.028*(1.94+j*.3)+.014,.56,.294,.024)
  for(const u of [-23.28,-15.9]){
    const label='150'
    panel(u,2.08,.37,.239,label,'#20315d','#fffcf0',-.12)
  }
  addStationRoad(kit,finishes)
  drawExitSixForecourt(kit)
  f.attach(g)
  return {dispose(){world.remove(g);for(const resource of resources)resource.dispose()}}
}
