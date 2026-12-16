import { addAnamGuide } from './ku-anam-guide'
import type { Group } from 'three'
import {createRowKit} from './ku-anam138'
import {iceUnits,iceGrade,iceFrame} from './ku-goryeodae-104-layout'

export function addIceRow(world:Group){
  const k=createRowKit(world,iceFrame)
  k.g.name='고려대로 104–106'
  const {box,round,surface,random,paint,gradient,lettering,grey,silver,ivory,wall,slate,glass,wood,gold,dark,lamp}=k
  const white=paint('#f1f1eb'),teal=paint('#92dbe0'),walnut=paint('#583427'),blue=paint('#365965')
  const greyTile=paint('#a99e94'),cream=paint('#d9d1c2'),claret=paint('#6a1820')
  function label(x:number,d:number,y:number,w:number,h:number,bg:string,text:string,color:string,size=h*.68){
    surface(x,d,y,w,h,c=>{
      gradient(c,w,h,bg,bg)
      lettering(c,text,w*.5,h*.51,size,w*.923,color)
    })
  }
  function mirror(x:number,y:number,w:number,h:number,panes:number,transparent=false){
    if(!transparent)box(blue,x,-.023,y,w+.04,.18,h+.12)
    box(glass,x,-.142,y,w,.052,h)
    surface(x,-.175,y,w,h,c=>{
      gradient(c,w,h,'#93b6c7','#384a4a')
      for(let j=0;j<23;j++){
        const u=random()*w,v=random()*.38*h+.22*h
        c.fillStyle='#6c71757b';c.fillRect(u,v,.64,h-v)
        for(let t=v;t<h;t+=.22){c.fillStyle='#1e2f3769';c.fillRect(u+.04,t+.05,.49,.119)}
      }
      for(let j=0;j<110;j++){
        c.beginPath();c.fillStyle='#27342242';c.arc(random()*w,h*(.36+.58*random()),.21*random()+.05,0,Math.PI*2);c.fill()
      }
    },transparent?.29:.64)
    for(let j=0;j<=panes;j++)box(silver,x-w/2+j*w/panes,-.19,y,.064,.081,h+.123)
    for(const s of [-1,1])box(grey,x,-.192,y+s*h*.5,w+.092,.139,.068)
  }
  for(const [i,{a,b,door,base:y,depth,obstacles}] of iceUnits.entries()){
    const w=b-a,u=(a+b)/2,trim=[silver,walnut,white][i]
    k.finishedFloor(greyTile,i===1?walnut:cream,u,depth/2,y,w,depth,1.082,.036,u,3.5,w,7)
    box(white,u,7.13,y+1.44,w,.237,2.88)
    box(cream,u,depth/2,y+2.67,w,depth,.202)
    box(wall,u,(depth+7.25)/2,y+1.36,w,depth-7.25,2.75)
    for(const t of [a+.059,b-.059])box(white,t,3.51,y+1.32,.118,7.02,2.64)
    for(const [l,r] of [[a+.09,door-.719],[door+.719,b-.09]]){
      mirror((l+r)/2,y+1.28,r-l,2.49,Math.ceil((r-l)/1.52),true)
      box(trim,(l+r)/2,-.223,y+.103,r-l,.102,.165)
    }
    for(const t of [door-.72,door+.72])box(trim,t,-.1,y+1.31,.091,.35,2.61)
    box(glass,door+.692,.581,y+1.19,.051,1.3,2.38)
    for(const d of [-.072,1.237])box(trim,door+.692,d,y+1.18,.072,.069,2.36)
    box(silver,door+.616,1.14,y+1.09,.045,.054,.538)
    box(trim,door,0,y+2.47,1.39,.248,.18)
    for(let j=0;j<3;j++){
      const x=a+(j+.5)*w/3
      for(const z of [1.7,4.88]){
        round(dark,x,z,y+2.38,.012,.392)
        round(trim,x,z,y+2.11,.192,.153)
        round(lamp,x,z,y+2.027,.173,.02)
      }
      label(x,6.989,y+1.81,w*.273,.63,['#84c3ce','#462821','#e8e6e0'][i],
        [['팥빙수','과일빙수','정만빙수'],['HAND DRIP','Coffee house','ROASTING'],['SIM','MOBILE','DATA']][i][j],
        i===2?'#982337':'white',.212)
    }
    for(const {left,right,near,far} of obstacles){
      const x=(left+right)/2,z=(near+far)/2,l=far-near,v=right-left
      if(near>5 || l>3 || i===2){
        box(i===1?wood:white,x,z,y+.479,v,l,.958)
        box(trim,x,z,y+.987,v+.036,l+.035,.057)
        for(let j=0;j<7;j++){
          const t=(j-3)*.128
          if(i===2)box(j%2?dark:slate,x+t*v,z+t*l,y+1.047,.122,.207,.054)
          else round(j%2?ivory:walnut,x+t*v,z+t*l,y+1.117,.083,.196)
        }
      }else{
        box(wood,x,z,y+.733,.92,.89,.053)
        round(slate,x,z,y+.35,.057,.696)
        for(const s of [-1,1]){
          box(wood,x+s*.727,z,y+.445,.407,.436,.059)
          box(trim,x+s*.915,z,y+.709,.054,.436,.568)
          for(const d of [-.175,.175])box(walnut,x+s*.73,z+d,y+.207,.049,.047,.414)
        }
      }
    }
  }
  const [ice,coffee,mobile]=iceUnits.map(t=>t.base)
  for(const [x,w,y] of [[9.195,2.15,ice],[11.405,2.27,coffee]]){
    box(wall,x,7.1,y+1.26,w,9.5,3.54)
    box(dark,x,2.36,y+1.43,w,.2,2.87)
    for(let j=0;j<9;j++)box(grey,x,.14+j*.264,y+.086+j*.164,w-.226,.27,.17)
    for(const side of [-1,1])box(wall,x+side*(w/2-.077),1.2,y+1.42,.154,2.4,2.89)
    box(glass,x,0,y+1.22,w-.31,.033,2.44)
  }
  box(wall,5.135,5.7,ice+4.97,10.27,11.4,4.72)
  box(teal,4.06,-.187,ice+3.08,8.12,.428,1.06)
  label(4.06,-.412,ice+3.11,8.04,1,'#92dce0','정만빙수','#25426e',.61)
  label(.719,-.434,ice+3.466,1.23,.17,'#92dce0','SINCE 2010','#234776')
  label(7.42,-.434,ice+2.761,1.128,.214,'#92dce0','안암본점','#25426e')
  surface(2.13,-.448,ice+3.119,.86,.86,c=>{
    c.fillStyle='#ebede6';c.beginPath();c.arc(.43,.43,.404,0,2*Math.PI);c.fill()
    c.fillStyle='#31507b';c.beginPath();c.arc(.43,.455,.285,0,Math.PI);c.fill()
    lettering(c,'정만',.43,.326,.146,.51,'#31507b')
  },.999)
  mirror(4.01,ice+4.825,7.41,2.226,6)
  mirror(9.05,ice+5.06,1.56,1.58,2)
  label(4.04,-.146,ice+6.44,6.07,.86,'#bfb8a8','정만 FOOD','#284f80',.58)
  label(8.26,-.183,ice+2.22,.422,.254,'#303f6c','106','white')
  for(let j=0;j<3;j++){
    const x=.278+.391*j
    box(silver,x,-1.27,ice+.64,.376,.229,1.281)
    label(x,-1.395,ice+.77,.367,.81,j===0?'#ade5f1':'#fffce6',['빙수','팥','딸기'][j],'#6c2e24',.159)
  }
  box(greyTile,17.905,6,coffee+8.23,15.27,12,11.49)
  for(let i=0;i<13;i++)for(let j=0;j<12;j++)
    box((i+j)%3?wall:greyTile,10.858+i*1.174,-.027,coffee+3.083+j*.938,1.163,.06,.928)
  box(white,11.4,5.97,coffee+14.32,2.23,12.04,.978)
  mirror(11.42,coffee+9.08,1.746,10.64,3)
  for(const h of [6.59,10.18,12.71])box(silver,11.42,-.202,coffee+h,1.79,.14,.087)
  for(const x of [15.6,21.58]){
    mirror(x,coffee+4.91,5.39,2.32,2)
    mirror(x,coffee+8.366,5.39,2.14,7)
    for(let j=0;j<=7;j++)box(white,x-2.695+j*.77,-.27,coffee+8.37,.113,.18,2.26)
  }
  for(const x of [15.52,20.36,23.71])mirror(x,coffee+11.958,1.838,1.379,2)
  for(let j=0;j<14;j++){
    const t=Math.PI*(j+.5)/28,x=24.22+1.43*Math.sin(t),d=1.13-1.43*Math.cos(t)
    for(const h of [5,8.362,11.864])k.f.box(j%5?blue:silver,x,coffee+h,-d,.18,2.23,.092,-t)
    for(const h of [3.38,6.68,10.09,13.456])k.f.box(greyTile,x,coffee+h,-d,.18,1.072,.124,-t)
  }
  box(walnut,18.99,-.228,coffee+3.112,12.95,.494,1.054)
  surface(19.03,-.49,coffee+3.144,12.88,.972,c=>{
    gradient(c,12.88,.972,'#8f8375','#a69a84')
    for(let i=0;i<160;i++){
      c.fillStyle='rgba(38,20,12,'+(random()*.19)+')';c.fillRect(i*.081,0,.072,.98)
    }
    lettering(c,'전광수  Coffee house',6.44,.484,.69,10.73,'#241c18')
  })
  for(const x of [15.5,21.78])box(walnut,x,-.6,coffee+2.57,5.77,.84,.141)
  label(21.43,-.213,coffee+4.98,2.59,1.044,'#e0dd4b','임 대','#ce3538')
  label(18.66,-.151,coffee+10.134,10.94,.719,'#e6e6dd','Coffee     Bar     Shisha','#484441',.324)
  label(11.4,-.263,coffee+3.092,2.196,.582,'#e1ddce','대입시','#31517b')
  for(const x of [12.84,18.03,19.64,24.95])box(greyTile,x,-.231,coffee+1.343,.253,.51,2.71)
  box(white,28.71,4.23,mobile+4.404,6.34,8.46,3.66)
  for(const x of [25.99,31.43])box(white,x,0,mobile+1.46,.902,.433,2.93)
  mirror(28.71,mobile+4.768,3.958,1.676,1)
  surface(28.71,-.237,mobile+4.736,3.838,1.47,c=>{
    c.fillStyle='#1c372f6a';c.fillRect(0,0,3.838,1.47)
    const arc='CHINGU MOBILE'
    for(let i=0;i<arc.length;i++){
      const a=(i-6)*.137
      c.save();c.translate(1.919+1.791*Math.sin(a),2.166-1.891*Math.cos(a));c.rotate(a)
      lettering(c,arc[i],0,0,.296,.219,'#ffe1dd');c.restore()
    }
    lettering(c,'亲故通信',1.919,.993,.349,1.64,'#ffe3e1')
  },.96)
  const panda=(c:CanvasRenderingContext2D,x:number,y:number,s:number)=>{
    c.save();c.translate(x,y);c.scale(s,s)
    const dot=(u:number,v:number,r:number,color:string)=>{
      c.beginPath();c.arc(u,v,r,0,Math.PI*2);c.fillStyle=color;c.fill()
    }
    for(const sign of [-1,1])dot(sign*.339,-.29,.166,'#17191f')
    dot(0,.02,.449,'#191923');dot(0,.023,.416,'#faf8ec')
    for(const sign of [-1,1]){
      dot(sign*.164,.009,.111,'#16141a');dot(sign*.138,-.019,.035,'white')
    }
    dot(0,.137,.048,'#281c19');c.restore()
  }
  box(white,28.71,-.108,mobile+3.046,6.33,.242,.894)
  surface(28.71,-.244,mobile+3.047,6.23,.735,c=>{
    panda(c,.585,.368,.594)
    lettering(c,'CHINGU MOBILE 亲故通信',3.449,.389,.536,5.12,'#551929')
  },.999)
  label(25.99,-.245,mobile+2.04,.411,.256,'#344270','104','white')
  for(const [x,w,y,h] of [[30.013,1.012,1.318,1.918],[31.31,.731,1.584,.763]]){
    surface(x,-.269,mobile+y,w,h,c=>{
      gradient(c,w,h,'#af3038','#761822')
      if(h>1){
        panda(c,w/2,.22,.292)
        lettering(c,'CHINGU MOBILE',w/2,.476,.116,w*.916,'white')
        lettering(c,'亲故通信',w/2,.646,.127,w*.781,'white')
        for(let j=0;j<3;j++){
          c.beginPath();c.arc(w/2,1.211,.081+.064*j,-2.32,-.822)
          c.lineWidth=.026;c.strokeStyle='white';c.stroke()
        }
        lettering(c,'WIFI',w/2,1.384,.142,.58,'white')
        lettering(c,'SIM CARD',w/2,1.656,.125,.857,'white')
      }else{
        lettering(c,'친구모바일',w/2,.223,.121,.623,'white')
        lettering(c,'亲故通信',w/2,.484,.122,.566,'white')
      }
    })
  }
  for(let j=0;j<8;j++)box(silver,25.69+j*.85,2.2,mobile+6.83,.05,.051,1.27)
  for(const y of [6.4,7.37])box(grey,28.71,2.2,mobile+y,6.28,.049,.058)
  const paving=['#bdb8ae','#a6a09d','#a0a2a4','#ada9a5'].map(c=>paint(c))
  for(let i=0;i<83;i++)for(let j=0;j<16;j++){
    const u=(i+.5)*31.88/83,d=-(j+.5)*6.17/16
    box(j===8?gold:paving[Math.floor(4*random())],u,d,iceGrade(u,d)-.24,.381,.382,.48,-(u>27?.1047:.0357)*Math.min(1,-d*.5))
  }
  const dock=paint('#45a075')
  for(let j=0;j<7;j++){
    const u=14.35+j*.82,d=-5.34,y=iceGrade(u,d)
    box(dock,u,d,y+.21,.098,.349,.42)
    box(silver,u,d+.05,y+.382,.109,.226,.084)
  }
  const h=iceGrade(9.14,-5.83)
  round(silver,9.14,-5.83,h+2.1,.097,4.2)
  surface(9.14,-5.95,h+3.11,1.02,2.14,c=>{
    c.fillStyle='#b32121';c.beginPath();c.arc(.51,.51,.493,0,2*Math.PI);c.fill()
    c.fillStyle='#fff';c.beginPath();c.arc(.51,.51,.399,0,2*Math.PI);c.fill()
    lettering(c,'50',.51,.518,.524,.742,'#111')
    c.fillStyle='#e9ab22';c.fillRect(.095,1.046,.83,1.064)
    lettering(c,'단속중',.51,1.466,.213,.714,'#131313')
    lettering(c,'Photo',.51,1.79,.154,.66,'#161616')
  },.999)
  addAnamGuide(k)
  k.f.attach(k.g)
  return {dispose(){world.remove(k.g);for(const r of k.resources)r.dispose()}}
}
