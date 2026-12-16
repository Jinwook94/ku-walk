import type {RowKit} from './ku-anam138'
import {frontage} from './chamsari-glazing'
import {width,depth,core,mid,floor81 as floor,florist,grill,partition,units,entrance} from './chamsari-81-layout'

const y=floor(0)
function upper(k:RowKit,w:number,n:number){
  const {box,ivory,surface,dark,silver}=k
  const top=floor(4)+1.052,h=top-floor(1),t=floor(1)+h/2
  box(k.wall,w/2,.08,t,w,.16,h)
  surface(w/2,-.008,t,w,h,c=>{
    for(let i=0;i<n;i++){
      const a=w*i/n
      c.fillStyle='#615d62';c.fillRect(a,0,w/n,h)
      for(let j=0;j<3;j++){
        const b=.012+j*3.29
        c.fillStyle=i%3?'#959398':'#908e92';c.fillRect(a+.013,b,w/n-.022,.742)
        c.fillStyle=i%2?'#c8c6c8':'#c1bec0';c.fillRect(a+.013,b+.763,w/n-.022,1.755)
        c.fillStyle='#888489';c.fillRect(a+.013,b+2.54,w/n-.022,.726)
      }
    }
  },1,1,80)
  for(let j=1;j<=3;j++){
    const b=floor(j)+1.7
    box(silver,w/2,-.063,floor(j)+.074,w,.16,.081)
    for(let i=0;i<n;i++){
      if(j>1&&i%2)continue
      const u=(i+.5)*w/n,a=j===1?w/n-.045:1.003,v=j===1?2.58:1.697
      const open=j===1&&i%3===1
      box(j===1?dark:ivory,u,-.068,b,a+.075,.111,v+.103)
      surface(u,-.129,b,a,v,c=>{
        k.gradient(c,a,v,open?'#1b1619':i%2?'#604f49':'#4e6872',open?'#3a3133':i%2?'#c49886':'#b9c5c6')
        c.fillStyle='#e8e6e047'
        for(let x=0;x<a;x+=.039)c.fillRect(x,0,.011,v)
        c.fillStyle='#292a3149';c.fillRect(0,0,a,.14)
        c.fillStyle='#e0dfd7';c.fillRect(open?a*.63:a*.49,0,.051,v)
        if(open){c.fillStyle='#aeaeb0';c.fillRect(0,0,a*.61,v)}
      },1,1,76)
      if(open){
        box(ivory,u,-.312,b-v/2+.104,a,.448,.061)
        for(const s of [-1,1])box(dark,u+s*(a/2-.072),-.316,b-v/2+.346,.037,.424,.042)
      }
    }
  }
}
function steps(k:RowKit,u:number,w:number,n:number){
  for(let i=0;i<n;i++){
    const d=-(i+.5)*.298,t=entrance(d,n)
    k.box(k.grey,u,d,t-.338,w,.298,.676)
    k.box(k.silver,u,d-.116,t+.005,w,.05,.01)
  }
}
function flowers(k:RowKit){
  const {box,surface,lettering}=k,u=depth-florist
  frontage(k,.11,depth-.146,u,y,y+2.346)
  steps(k,u,2.48,4)
  const brown=k.paint('#47362e')
  for(const a of [.238,depth-.287])box(brown,a,.021,y+1.218,.493,.254,2.436)
  box(brown,depth/2,.021,y+2.832,depth,.264,1.083)
  surface(depth/2,-.124,y+2.832,depth,1.075,c=>{
    k.gradient(c,depth,1.075,'#342c29','#574539')
    for(let i=0;i<1.07;i+=.041){c.fillStyle='#100c0c55';c.fillRect(0,i,depth,.011)}
    lettering(c,'꽃 들 일 랑',u+.059,.457,.502,3.182,'#fcfcff')
    lettering(c,'F L O W E R   S H O P',u+2.323,.651,.079,1.316,'#ebe9e4')
  })
  box(k.ivory,depth-.096,-.396,y+2.503,.132,.864,1.195)
  for(const a of [1.084,1.734,2.441,3.072]){
    k.round(k.grey,a,-.374,y+.186,.245,.372)
    for(let i=0;i<6;i++)k.round(k.leaf,a+.164*Math.sin(i),-.374+.145*Math.cos(i),y+.502,.087,.28+k.random()*.48)
  }
}
export function draw81(k:RowKit,left:RowKit){
  upper(k,width,15);upper(left,depth,9);flowers(left)
  const {box,ivory,dark,silver,surface,lettering}=k
  const w=core-partition,u=(core+partition)/2
  box(k.wood,partition/2,.095,y+1.645,partition,.19,3.29)
  surface(partition/2,-.033,y+1.518,4.679,1.886,c=>{
    k.gradient(c,4.679,1.886,'#b3aaa4','#e0d8d2')
    lettering(c,'89 Flowers',1.339,.76,.361,1.939,'#b9623a')
    lettering(c,'❀',3.538,.686,.381,.596,'#a4582a')
  })
  surface(.131,-.853,y+2.503,.6,1.195,c=>{
    c.fillStyle='#edeae4';c.fillRect(0,0,.6,1.195);lettering(c,'꽃',.3,.496,.418,.531,'#c75b2b')
  })
  for(const a of units){
    box(ivory,a,-.258,y+.217,.774,.512,1.242)
    for(let j=0;j<12;j++)box(k.grey,a,-.524,y-.218+.079*j,.686,.023,.034)
  }
  for(const a of [.441,2.819,5.177])box(silver,a,-.069,y+1.517,.037,.117,1.953)
  frontage(k,partition,core,grill,y,y+2.32)
  steps(k,grill,3.88,3);steps(k,mid,3,3)
  for(const a of [core+.078,width-.078])box(k.wall,a,.081,y+1.201,.156,.162,2.402)
  box(dark,u,-.142,y+2.914,w,.318,1.219)
  surface(u,-.309,y+2.914,w,1.191,c=>{
    k.gradient(c,w,1.191,'#7d3232','#ab514c')
    c.fillStyle='#317946';c.fillRect(w-.42,0,.42,1.191)
    c.fillStyle='#f2eee9';c.beginPath();c.arc(.603,.583,.468,0,Math.PI*2);c.fill()
    lettering(c,'❉',.603,.576,.808,.825,'#2b7342')
    lettering(c,'장위동  유·성·집',3.686,.389,.569,4.893,'#fff4ed')
    lettering(c,'40년 전통 참숯구이 한우등심전문',3.217,.932,.206,4.098,'#fff4ed')
    lettering(c,'고대점',5.779,.806,.121,.657,'#fff4ed')
    lettering(c,'T.922.5443',5.779,1.011,.135,.841,'#fff4ed')
    c.fillStyle='#edcfc3';c.fillRect(6.33,0,.016,1.191)
    lettering(c,'고대갈비탕',7.643,.562,.467,2.316,'#ffefeb')
  })
  const ochre=k.paint('#d18c38'),hem=k.paint('#67412b')
  for(const [a,b,d] of [[partition,8.391,1.293],[8.391,core,.634]]){
    box(ochre,(a+b)/2,-d/2,y+2.279,b-a,d,.076)
    box(hem,(a+b)/2,-d,y+2.131,b-a,.046,.244)
  }
  box(k.green,14.33,-.26,y+.143,1.374,.52,1.106)
  box(ivory,mid,-.116,y+2.904,3,.347,1.31)
  surface(mid,-.301,y+2.904,3,1.31,c=>{
    k.gradient(c,3,1.31,'#e2d8d6','#c8b7b8')
    lettering(c,'2U Guest House',1.501,.51,.351,2.774,'#342025')
    lettering(c,'풀옵션 원룸텔   T.2038-8752   3/4F',1.51,1.031,.143,2.688,'#382729')
  })
  box(ivory,mid,.148,y+2.121,.98,.145,.258)
  surface(mid,.065,y+2.121,.94,.235,c=>{
    c.fillStyle='#ded6d2';c.fillRect(0,0,.94,.235)
    lettering(c,'일선집',.47,.119,.163,.736,'#31211d')
  })
  // The projecting sign reads along the street, perpendicular to the shopfront.
  box(ivory,.428,-.658,y+9.988,.173,1.231,1.59)
  left.surface(depth+.658,.331,y+9.988,1.224,1.59,c=>{
    c.fillStyle='#ece7e3';c.fillRect(0,0,1.224,1.59)
    c.fillStyle='#27232e';c.fillRect(.312,.074,.6,.615);c.fillRect(0,1.028,1.224,.562)
    lettering(c,'2U',.612,.38,.389,.562,'#f4edec')
    lettering(c,'게스트하우스',.612,.862,.163,1.139,'#292632')
    lettering(c,'T.2038',.612,1.183,.228,.95,'#faf5f1')
    lettering(c,'8752',.612,1.441,.228,.95,'#faf5f1')
  })
  box(k.wood,1.359,-.286,y+.061,1.818,.55,.896)
  box(dark,1.359,-.314,y+.531,1.872,.601,.071)
  for(const a of [.457,5.253]){
    box(silver,a,-.137,y+1.031,.058,.057,2.692)
    box(ivory,a,-.18,y+.958,.165,.156,.272)
  }
  box(silver,2.857,-.137,y+2.377,4.854,.057,.058)
  box(ivory,8.007,-.201,y+1.008,.685,.406,1.092)
  for(const a of [7.842,8.17]){
    k.round(silver,a,-.212,y+.116,.044,.837)
    box(k.dark,a,-.231,y+.287,.214,.232,.221)
  }
  surface(13.141,-.032,y+1.028,.645,1.916,c=>{
    c.fillStyle='#ede5de';c.fillRect(0,0,.645,1.916)
    Array.from('갈비탕').forEach((s,i)=>lettering(c,s,.32,.294+i*.579,.389,.524,'#7f241f'))
  })
  surface(9.146,-.035,y+.824,.884,1.075,c=>{
    c.fillStyle='#223732';c.fillRect(0,0,.884,1.075)
    lettering(c,'한우등심',.442,.24,.153,.756,'#f3e2da')
    lettering(c,'전문점',.442,.461,.134,.764,'#e9d4c9')
    lettering(c,'유·성·집',.442,.864,.169,.794,'#ebaca0')
  })
  box(ivory,12.286,1.025,y+.479,1.55,.632,.958)
  box(dark,12.286,1.025,y+.982,1.592,.683,.058)
  box(ivory,12.258,1.052,y+1.176,.458,.26,.337)
  box(k.slate,12.258,.915,y+1.176,.397,.025,.267)
}
