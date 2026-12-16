import type {RowKit} from './ku-anam138'
import {finishes} from './gaeunsa-stop'
import {lobby31 as y,rise31 as rise,posts31,chickenTables,studyDesks} from './gaeunsa-sangun-layout'

export function drawSangun(k:RowKit){
  const {box,round,dark,slate,silver,wood,lamp,ivory,paint,surface,lettering,random}=k
  const {board,opaque,marble,umber}=finishes(k)
  const mint=paint('#306763'),sand=paint('#cfac82'),steel=paint('#797e7d')
  const top=y+rise,low=y-rise
  // Keep the two flights open through different slabs.
  function slab(a:number,b:number,start:number,end:number,h:number){
    box(h===top?umber:marble,(a+b)/2,(start+end)/2,h-.071,b-a,end-start,.142)
  }
  for(const h of [low,top]){
    slab(.14,7.55,0,6.5,h)
    slab(.34,7.55,6.5,12,h)
    slab(.59,7.55,12,16.3,h)
    slab(7.55,10.06,7.105,11.96,h)
    box(h===top?slate:ivory,3.89,16.29,h+1.42,6.86,.12,2.87)
    box(marble,8.8,11.91,h+1.42,2.56,.12,2.87)
    for(const [a,b] of [[0,8.27],[9.91,16.3]])box(marble,7.55,(a+b)/2,h+1.43,.12,b-a,2.86)
    for(const d of [8.23,9.95])box(dark,7.55,d,h+1.24,.171,.08,2.48)
    box(dark,7.55,9.09,h+2.62,.171,1.8,.41)
    for(let i=0;i<8;i++){
      const d=1+i*2
      box(h===top?umber:ivory,.154+d*.031,d,h+1.43,.09,2.01,2.86)
    }
  }
  slab(7.55,10.06,0,1.92,y)
  slab(7.55,8.8,1.92,7.105,y)
  slab(8.8,10.06,1.92,7.105,top)
  slab(7.55,10.06,0,1.92,top)
  for(const [u,h] of [[8.17,low],[9.41,top]])box(marble,u,8.21,h+1.36,1.24,.12,2.72)
  slab(.14,7.55,0,16.31,y-.014)
  slab(7.55,10.06,7.105,11.96,y)
  slab(.14,10.06,0,16.31,top+2.812)
  box(mint,3.86,.072,low+1.45,7.53,.14,2.9)
  box(steel,3.86,.066,top+.174,7.55,.115,.348)
  box(marble,7.55,4.14,y+1.46,.12,8.28,2.92)
  box(steel,10.09,5.98,y+1.31,.12,11.96,8.73)
  box(marble,8.8,4.895,y+1.31,.106,6.75,8.77)
  box(marble,9.41,.06,low+1.45,1.26,.12,2.9)
  for(const sign of [1,-1]){
    const u=sign===1?8.17:9.41
    for(let j=0;j<17;j++){
      const d=1.92+(j+.5)*.305,h=y+sign*(j+1)*.18
      box(steel,u,d,h-.109,1.24,.306,.218)
      box(silver,u,d-sign*.126,h+.001,1.22,.034,.007)
      if(j%3===0)box(lamp,u-sign*.527,d,h+.14,.061,.164,.037)
    }
    board(u,10.92,y+sign*rise+1.55,1.13,.45,sign>0?'#2d2724':'#266154','#fff',sign>0?'← Goobne':'← CREAM')
  }
  board(8.18,.19,y+2.19,1.06,.308,'#262124','#fa5745','2F  굽네 ↑')
  board(9.41,.19,y+2.19,1.06,.308,'#225e56','#fff','B1  CREAM ↓')
  for(const {u,d} of chickenTables){
    box(wood,u,d,top+.75,1.55,.856,.083)
    for(const s of [-1,1]){
      box(dark,u+s*.56,d,top+.35,.081,.7,.7)
      box(umber,u,d+s*.72,top+.228,1.52,.412,.456)
      box(slate,u,d+s*.925,top+.653,1.52,.093,.451)
    }
    round(silver,u-.58,d,top+.912,.089,.24)
    round(dark,u,d,top+2.42,.012,.54)
    round(dark,u,d,top+2.121,.185,.146)
    round(lamp,u,d,top+2.043,.165,.021)
  }
  for(const {u,d} of studyDesks){
    box(sand,u,d-.23,low+.745,1.45,.87,.064)
    for(const s of [-1,1])box(sand,u+s*.704,d-.11,low+.687,.038,1.133,1.374)
    box(sand,u,d-.667,low+.68,1.42,.042,1.36)
    box(lamp,u,d-.544,low+1.25,1.36,.071,.036)
    box(mint,u,d+.383,low+.454,.512,.524,.114)
    box(mint,u,d+.627,low+.757,.51,.073,.54)
    round(dark,u,d+.39,low+.2,.083,.4)
  }
  for(const u of [2.38,5.09])for(const d of [2,6,10,14])box(lamp,u,d,low+2.849,.139,2.51,.048)
  surface(3.83,.161,low+1.921,3.92,.724,c=>lettering(c,"CREAM   Study Lounge",1.96,.36,.31,3.67,"#fff7de"),.99).rotation.y=Math.PI
  // Recessed sixth storey.
  box(steel,5.05,8.99,46.317,7.58,8.98,3.02)
  for(const u of [2.7,5.21,7.32])box(opaque,u,4.47,46.3,1.29,.1,1.14)
  box(silver,5.05,8.99,47.863,7.72,9.1,.09)
  surface(5.105,-.012,40.21,10.21,8.94,c=>{
    c.fillStyle='#abadab';c.fillRect(0,0,10.21,8.94)
    for(let j=0;j<112;j++)for(let i=0;i<46;i++){
      const v=88+Math.floor(random()*33)
      c.fillStyle='rgb('+v+','+(v+1)+','+(v+4)+')'
      c.fillRect(i*.234-(j%2)*.117,j*.081,.225,.072)
    }
  },1,1,130)
  surface(3.77,-.187,35.985,7.47,.56,c=>{
    c.fillStyle='#202023';c.fillRect(0,0,7.47,.56)
    lettering(c,'고대 사거리점',.66,.29,.166,1.13,'#fff')
    lettering(c,'Goobne',3.51,.335,.57,2.88,'#f0372a')
    lettering(c,'Beer Pub',5.39,.37,.251,1.06,'#fff',true)
    lettering(c,'2F',7.18,.24,.21,.39,'#fff')
  })
  for(const u of posts31){
    round(silver,u,-2.1,y+.379,.072,.848)
    round(ivory,u,-2.1,y+.69,.075,.066)
  }
  for(let i=0;i<15;i++)round(lamp,.67+i*.45,.218,y+2.262,.043,.073)
  for(const u of [1.16,5.12])surface(u,-.102,y+1.114,.68,.68,c=>{
    c.fillStyle='#ffda3a';c.beginPath();c.arc(.34,.34,.338,0,7);c.fill()
    lettering(c,'KEBAB',.34,.34,.144,.604,'#931c22')
  },.98)
  board(.97,-.12,y+2.11,.773,.278,'#142673','#ff423b','OPEN')
  round(silver,7.193,-.411,y+.287,.145,.573)
  box(slate,9.974,-.704,y+.045,.644,.538,.123)
  box(steel,9.974,-.76,y+1.009,.62,.131,1.818)
  surface(9.974,-.84,y+1.009,.62,1.818,c=>{
    c.fillStyle='#f4efe5';c.fillRect(0,0,.62,1.818)
    lettering(c,'CREAM',.31,.22,.118,.547,'#ad3037')
    lettering(c,'Study Lounge',.31,.37,.074,.55,'#ad3037')
    lettering(c,'B1 ↓',.31,.598,.145,.51,'#226259')
    for(let i=0;i<5;i++){
      c.fillStyle='#8f897d';c.fillRect(.06,.762+.071*i,.48,.016)
    }
    for(let i=0;i<4;i++){
      const x=.031+i%2*.284,t=1.18+Math.floor(i/2)*.242
      c.fillStyle='#9b785d';c.fillRect(x,t,.27,.224)
      c.fillStyle='#dfc5a1';c.fillRect(x,t,.27,.078)
      c.fillStyle='#574438';c.fillRect(x+.087,t+.11,.127,.114)
    }
  })
}

export function drawIseDetails(k:RowKit){
  const {box,round,paint,ivory,dark,silver,lamp,lettering,surface}=k
  const {board}=finishes(k),blue=paint('#22549f'),clay=paint('#95543b')
  const y=30.13
  board(3.55,-.567,y+2.81,7.1,.151,'#162c34','#fff','이세돈가스                                               CAFE GOODNEWS')
  surface(3.55,-.251,y+2.543,7.1,.54,c=>{
    lettering(c,'PORK CUTLET',1.59,.33,.116,1.46,'#eee9d8')
    lettering(c,'李世 돈가스 전문점',4.11,.262,.415,3.32,'#ecb536')
  },.998)
  for(const u of [2.19,2.6]){
    round(blue,u,-.727,y+.242,.193,.484)
    round(blue,u,-.727,y+.488,.214,.052)
  }
  for(const u of [3.236,4.883])round(clay,u,-.44,y+.152,.17,.304)
  box(dark,.663,-1.17,y+.046,.728,.668,.092)
  box(dark,.663,-1.19,y+.719,.636,.133,1.31)
  surface(.663,-1.27,y+.719,.636,1.31,c=>{
    c.fillStyle='#262525';c.fillRect(0,0,.636,1.31)
    lettering(c,'돈가스',.318,.149,.135,.53,'#f0e7cf')
    for(let i=0;i<3;i++){
      const v=.394+i*.318
      for(const [r,color] of [[.133,'#ddd5be'],[.09,'#b26c2d']] as const){
        c.fillStyle=color;c.beginPath();c.arc(.197,v,r,0,7);c.fill()
      }
      lettering(c,['돈가스','치즈','카레'][i],.466,v,.069,.222,'#efdfbe')
    }
  })
  surface(3.55,-.014,y+7.761,7.096,9.63,c=>{
    c.fillStyle='#b29b87';c.fillRect(0,0,7.096,9.63)
    for(let j=0;j<118;j++)for(let i=0;i<32;i++){
      const v=Math.floor(k.random()*38)
      c.fillStyle='rgb('+(138+v)+','+(81+v)+','+(58+v)+')'
      c.fillRect(i*.231-(j%2)*.1155,j*.082,.223,.074)
    }
  },1,1,132)
  box(dark,6.268,-.32,y+1.926,.163,.279,.119)
  box(lamp,6.268,-.397,y+1.854,.132,.121,.028)
  box(ivory,1.88,-.227,y+6.15,.827,.35,.581)
  for(let i=0;i<10;i++)box(silver,1.796,-.409,y+5.94+i*.045,.486,.02,.019)
}
