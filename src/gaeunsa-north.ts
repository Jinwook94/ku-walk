import type {RowKit} from './ku-anam138'
import {church,hair,mart,meal,reason,type NorthUnit} from './gaeunsa-north-layout'

export function drawNorthUnit(k:RowKit,unit:NorthUnit){
  const {box,paint,slate,grey,dark,ivory,silver,glass,wood,lamp,surface,lettering}=k
  const {w,d,base:y,paint:tint,floors,shop}=unit
  const h=unit.building[0],body=paint(tint),pane=paint('#314456'),sash=unit===meal?dark:silver
  const works=unit.name.endsWith('공사망'),ribbon=unit.name.endsWith('유리동')
  const top=y+h
  box(body,w/2,d/2,y+(h+3.18)/2,w,d,h-3.18)
  box(grey,w/2,d/2,top,w+.18,d+.17,.16)
  box(body,w*.64,d*.67,top+.69,w*.38,d*.34,1.34)
  box(dark,w*.64,d*.67,top+1.4,w*.39,d*.35,.11)
  box(grey,w/2,d/2-.61,y-.55,w,d+1.22,1.1)
  if(works){
    for(let i=0;i<5;i++)box(silver,w/2,-.05,y+2.93*i,w,.08,.046)
    box(body,w/2,d/2,y+1.62,w,d,3.24)
    for(let i=0;i<9;i++)box(ivory,(i+.5)*w/9,-.21,y+1.36,w/9-.018,.08,2.72)
    box(silver,w/2,-.09,y+6.6,w*.61,.04,.58)
    return
  }
  if(unit===meal||unit===mart||ribbon||unit.name.includes('벽돌동')){
    const height=h-3.18
    surface(w/2,-.006,y+3.18+height/2,w,height,c=>{
      c.fillStyle='#ae8b77'
      c.fillRect(0,0,w,height)
      const courses=['#894d39','#804739','#995740','#754238','#884d43']
      for(let j=0;j<height/.102;j++)for(let i=-1;i<w/.267;i++){
        c.fillStyle=courses[Math.floor(k.random()*courses.length)]
        c.fillRect((i+(j%2)*.5)*.267,j*.102,.256,.094)
      }
      k.gradient(c,w,height,'#26181728','#160e0c42')
    },1,1,68)
  }
  const bays=unit===reason?7:unit===church?3:Math.round(w/3.25)
  for(let j=1;j<floors;j++){
    const a=y+1.86+j*2.94
    if(unit===hair||unit===church||unit===reason)for(let i=0;i<3;i++)box(grey,w/2,-.01,a-1.58+i*.98,w,.022,.014)
    if(ribbon&&j<=2){
      box(pane,w/2,-.077,a,w-.36,.14,2.94)
      for(let i=0;i<12;i++)box(silver,.25+i*(w-.5)/11,-.17,a,.05,.1,2.94)
      for(let i=-1;i<=1;i++)box(silver,w/2,-.22,a+i*.98,w,.23,.071)
    }else for(let i=0;i<bays;i++){
      const u=w*(i+.5)/bays,bw=unit===hair&&i===1?.61:w/bays*.58
      box(sash,u,-.036,a,bw+.11,.08,1.39)
      box(pane,u,-.09,a,bw,.035,1.26)
      box(sash,u+.11,-.13,a,.04,.052,1.32)
      box(silver,u,-.097,a-.73,bw+.24,.24,.074)
      if((i+j)%3===1&&unit!==reason){
        const blind=grey
        box(blind,u,-.111,a+.38,bw,.014,.47)
      }
      if(unit===reason){
        box(ivory,u-.21,-.31,a-.41,.81,.51,.59)
        for(let t=0;t<6;t++)box(grey,u-.21,-.58,a-.61+t*.08,.62,.036,.035)
      }
    }
    for(const side of [0,w])for(let i=0;i<3;i++){
      const z=d*(i+.5)/3
      box(sash,side,z,a,.09,1.6,1.41)
      box(pane,side,z,a,.11,1.49,1.31)
      box(sash,side,z,a,.15,.052,1.34)
    }
  }
  function sign(text:string,bg:string,ink:string,u:number,width:number,a:number,height:number,sub=''){
    box(dark,u,-.147,a,width,.29,height)
    surface(u,-.302,a,width,height,c=>{
      c.fillStyle=bg;c.fillRect(0,0,width,height)
      lettering(c,text,width/2,height*(sub?.38:.5),height*(sub?.46:.67),width*.89,ink,true)
      if(sub)lettering(c,sub,width/2,height*.81,height*.18,width*.83,'#57647a')
    })
  }
  if(unit===church){
    box(body,w/2,d/2,y+1.62,w,d,3.24)
    box(dark,2.03,-.07,y+1.52,3.38,.15,3.04)
    box(pane,2.27,-.17,y+1.29,1.82,.07,2.54)
    box(silver,2.27,-.23,y+1.29,.08,.07,2.54)
    for(const u of [6.05,9.86]){
      box(grey,u,-.07,y+1.32,3.71,.16,2.59)
      box(ivory,u,-.17,y+1.36,3.51,.07,2.27)
      for(let i=0;i<9;i++)box(silver,u,-.22,y+1.29+i*.12,3.48,.05,.044)
    }
    for(const u of [1.12,3.46,5.8,8.26,10.6]){
      box(k.gold,u,-.16,y+4.58,2.34,.18,1.95)
      box(pane,u,-.27,y+4.58,2.23,.08,1.84)
      surface(u,-.34,y+4.8,2.23,1.36,c=>{
        c.fillStyle='#d8dbee';c.fillRect(0,0,2.23,1.36)
        lettering(c,'로뎀나무교회',1.115,.72,.21,1.91,'#344059')
      },1,1,98)
    }
    sign('로 뎀 나 무 교 회','#a49b91','#ffe396',w/2,w*.86,y+6.46,1)
    return
  }
  if(!shop){
    box(body,w/2,d/2,y+1.62,w,d,3.24)
    for(let i=0;i<5;i++){
      const u=w*(i+.5)/5
      box(i===1?dark:pane,u,-.05,y+1.35,w/5-.14,.12,2.7)
      box(silver,u,-.12,y+.89,w/5-.1,.05,.046)
    }
    return
  }
  const {doorLeft:l,doorRight:r}=shop.plan
  box(ivory,w/2,d/2,y+3,w,d,.48)
  box(ivory,w/2,d-.1,y+1.4,w,.2,2.8)
  for(const u of [.08,w-.08])box(body,u,d/2,y+1.4,.16,d,2.8)
  const left=shop.plan.left-.16
  if(unit===reason){
    // Recessed forecourt next to the 24 h store, with a separate glass return.
    box(dark,left,5.85,y+1.38,.16,11.7,2.76)
    box(grey,left/2,4.4,y+.011,left,8.8,.022)
    for(const u of [1.38,5.46])box(ivory,u,4.4,y+.027,.066,8.8,.012)
    for(const u of [1.3,3.5,5.7])box(dark,u,.13,y+.44,.13,.13,.88)
    box(slate,left/2,-.16,y+2.98,left,.41,.49)
  }
  for(const [a,b] of [[left,l],[r,w-.12]]){
    box(glass,(a+b)/2,.061,y+1.38,b-a,.034,2.75)
    const n=Math.ceil((b-a)/1.45)
    for(let i=0;i<=n;i++)box(dark,a+(b-a)*i/n,.04,y+1.38,.074,.11,2.76)
    box(dark,(a+b)/2,.04,y+2.36,b-a,.12,.082)
    box(dark,(a+b)/2,.04,y+.089,b-a,.12,.178)
    box(silver,(a+b)/2,-.034,y+.94,b-a,.024,.034)
  }
  box(dark,(l+r)/2,.04,y+2.37,r-l,.11,.11)
  box(glass,(l+r)/2,.05,y+2.59,r-l,.06,.32)
  box(silver,l+.044,.65,y+1.21,.036,.036,.64)
  box(glass,l+.046,.67,y+1.17,.03,1.29,2.34)
  for(const v of [1.1,3.55,6.02])box(lamp,w/2,v,y+2.74,w*.75,.15,.035)
  const shopWidth=w-left
  box(wood,left+shopWidth/2,d-.92,y+.55,shopWidth-2,1.11,1.1)
  if(unit===meal||unit===hair){
    box(slate,w/2,d-1.56,y+1.11,w-2,.22,.11)
    for(let i=0;i<4;i++){
      const u=1.55+i*(w-3.1)/3
      box(dark,u,d-.25,y+1.99,1.21,.16,1.15)
      box(unit===meal?ivory:pane,u,d-.37,y+1.99,1.1,.04,.98)
      if(unit===meal)for(let j=0;j<6;j++)box(wood,u,d-.41,y+1.68+j*.12,.84,.02,.038)
      box(lamp,u,d-1.85,y+2.43,.43,.35,.153)
    }
  }
  for(const u of [left+.5,w-.72]){
    if(unit===mart||unit===reason){
      for(let j=0;j<4;j++){
        box(ivory,u,d/2+.67,y+.35+j*.42,.78,d-2.43,.06)
        for(let i=0;i<12;i++)box([body,wood,ivory,pane][(i+j)%4],u,d*.23+i*.046*d,y+.53+j*.42,.59,.26,.27)
      }
    }else for(let i=0;i<3;i++){
      const v=2.51+i*2.43
      box(dark,u,v,y+.37,.46,.47,.74)
      box(wood,u,v,y+.74,.82,1.06,.082)
      if(unit===hair)box(silver,u<1?.2:w-.2,v,y+1.55,.13,1.21,1.43)
    }
  }
  if(unit===meal){
    sign('MEAL PLAN B','#eee9df','#a34c4e',w*.51,w*.89,y+2.97,1.16,'BURRITO & HOTDOG')
    box(wood,w/2,-.59,y+.02,w,1.2,.05)
    for(const u of [.52,w-.65]){
      k.round(silver,u,-.56,y+.33,.21,.59)
      for(let i=0;i<5;i++)box(k.leaf,u+.16*Math.sin(i*2.5),-.56+.11*Math.cos(i*2.5),y+.88,.12,.12,.6+.28*Math.cos(i))
    }
  }else if(unit===hair){
    sign("I’HAIR",'#ad7e55','#fff8df',w*.44,5.4,y+3.12,1.03)
    box(dark,w/2,-.24,y+2.62,w,.57,.15)
    for(let i=0;i<5;i++)box(lamp,1+i*2.12,-.26,y+2.53,.19,.16,.048)
  }
  else if(unit===mart){
    sign('승 가 마 트','#1d3731','#ffc556',w/2,w,y+3,.81)
    const pink=paint('#b04e80')
    for(let i=0;i<18;i++)box(i%2?pink:ivory,(i+.5)*w/18,-.81,y+2.54,w/18,1.66,.13)
  }else sign('REASON STORE','#cba75c','#ffffff',w*.71,w*.54,y+3,.89)
}
