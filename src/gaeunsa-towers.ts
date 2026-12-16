import {MeshStandardMaterial} from 'three'
import type {RowKit} from './ku-anam138'
import {furniture,levelRise,lobbyY,stairRun,wangrim,type Tower} from './gaeunsa-towers-layout'

export function drawTower(k:RowKit,t:Tower){
  const {box,g,paint,ivory,grey,slate,dark,silver,wood,red,lamp,round,random,gradient,lettering,surface}=k
  const {width:w,split,levels,first,second}=t
  const west=t===wangrim,y=lobbyY,h=levelRise
  const mirror=new MeshStandardMaterial({color:0x254351,metalness:.59,roughness:.178})
  const pane=new MeshStandardMaterial({color:0x254754,metalness:.46,roughness:.16,opacity:.51,transparent:true,depthWrite:false})
  k.resources.push(mirror,pane)
  g.name=t.shop.name
  const pale=paint('#e2dfd5'),brown=paint('#503635'),ink=paint('#211e21'),lime=paint('#b8c554')
  const oak=paint('#64452e'),blue=paint('#1658ae'),aqua=paint('#58abbc'),wine=paint('#763431')
  const stone=west?slate:pale
  function sign(u:number,d:number,v:number,width:number,height:number,title:string,bg:string,color:string,sub=''){
    box(dark,u,d+.082,v,width,.15,height)
    surface(u,d,v,width,height,c=>{
      gradient(c,width,height,bg,bg)
      c.fillStyle='#0002';c.fillRect(0,height*.94,width,height*.06)
      lettering(c,title,width/2,height*(sub?.375:.515),height*(sub?.51:.676),width*.936,color)
      if(sub)lettering(c,sub,width/2,height*.81,height*.192,width*.94,color)
    },1,1,117)
  }
  box(stone,w/2,12.22,y+10.53,w,.16,21.56)
  for(const u of [.07,w-.07])box(stone,u,6.16,y+10.53,.14,12.3,21.56)
  const roof=levels.length*h
  box(stone,w/2,6.23,y+roof+(21.28-roof)/2,w,12.14,21.28-roof)
  box(grey,w/2,6.15,y+21.29,w+.21,12.53,.16)
  box(slate,w*.51,8.61,y+22.28,5.26,4.07,1.9)
  box(grey,w/2,6.15,y-.26,w,12.3,.52)
  box(stone,split,6.15,y+h/2,.154,12.3,h)
  for(let n=0;n<levels.length;n++){
    const v=y+n*h,training=n>1
    const floor=training?wood:n===1?grey:pale
    if(n){
      box(floor,(w+1.82)/2,6.15,v-.09,w-1.82,12.3,.18)
      box(grey,.91,1.4,v-.09,1.82,2.8,.18)
      box(grey,.91,10.55,v-.09,1.82,3.5,.18)
    }
    box(ivory,3.31,4.575,v+h/2,.17,9.15,h)
    box(ivory,3.31,11.955,v+h/2,.17,.69,h)
    box(stone,3.31,10.38,v+(n?2.95:h/2),.17,2.46,n?1.06:h)
    if(n<levels.length-1){
      const {start,end,count}=stairRun,run=(end-start)/count
      for(let i=0;i<count;i++){
        const rise=v+(i+1)*h/count,d=start+run*(i+.5)
        box(grey,.984,d,rise-.13,1.68,run,.26)
        box(ivory,.984,d-run*.37,rise+.005,1.68,.032,.01)
        box(stone,1.81,d,rise+.414,.052,run,.99)
        box(wood,1.81,d,rise+.94,.089,run,.18)
      }
    }
    box(slate,1.82,5.8,v+.47,.12,6.11,.94)
    box(silver,1.82,5.8,v+.97,.143,6.11,.06)
    sign(1.66,12.11,v+1.66,2.73,.68,(n+1)+'F   '+levels[n],'#2c2927','#ffeed7')
    for(const d of [1.57,10.51])box(lamp,1.65,d,v+h-.226,.9,.16,.041)
    for(let d=1.2;d<12;d+=2.34)for(let u=4.68;u<w;u+=3.33){
      box(lamp,u,d,v+h-.239,n?.36:1.64,.169,.048)
    }
    for(const x of [3.448,w-.196]){
      if(training){
        for(let j=0;j<6;j++)box(mirror,x,.96+j*1.81,v+1.59,.044,1.76,2.34)
      }else if(n||!west){
        box(oak,x,5.98,v+.511,.059,11.75,1.02)
        for(let j=0;j<4;j++){
          const panel=surface(x+(x<w/2?.059:-.059),1.64+2.58*j,v+1.887,1.53,1.22,c=>{
            gradient(c,1.53,1.22,'#40261c','#251817')
            for(let i=0;i<70;i++){
              c.fillStyle=['#d29440','#d2592a','#ede1af','#7f9146'][i%4]
              c.beginPath();c.arc(.51+random()*.5,.31+random()*.34,.05+random()*.077,0,Math.PI*2);c.fill()
            }
            lettering(c,west?'무등산 참숯갈비':n?'MASS PLATE':x<w/2?'감자탕':'옥두헌',.765,.983,.162,1.38,'#ffefcd')
          },1,1,94)
          panel.rotation.y=x<w/2?Math.PI/2:-Math.PI/2
        }
      }
    }
    if(n){
      box(pane,(w+3.36)/2,.018,v+1.35,w-3.36,.059,2.7)
      for(let u=3.47;u<=w;u+=1.55)box(west?dark:silver,u,-.04,v+1.35,.063,.098,2.7)
      box(stone,(w+3.36)/2,0,v+3.09,w-3.36,.33,.78)
      box(stone,(w+3.36)/2,.02,v+.22,w-3.36,.14,.44)
      box(west?brown:mirror,1.69,.01,v+h/2,3.38,.24,h)
      for(let j=0;j<2;j++)box(slate,.21+j*1.77,-.13,v+h/2,.027,.038,h)
      for(let j=0;j<2;j++)box(slate,1.69,-.13,v+.18+j*1.74,3.38,.036,.026)
      for(let d=.76;d<12;d+=.75)box(slate,(w+3.47)/2,d,v+.004,w-3.47,.011,.009)
      for(let u=3.59;u<w;u+=.75)box(slate,u,6.11,v+.004,.01,11.98,.008)
    }
    if(!n&&west){
      for(let d=.6;d<12;d+=.62)box(grey,7.6,d,v+.003,8.3,.012,.006)
      for(let u=3.74;u<11.8;u+=.62)box(grey,u,6.07,v+.003,.01,12.08,.006)
      for(let i=0;i<6;i++){
        const x=4.285+i*1.31
        box(pane,x,10.213,v+1.082,1.258,.038,2.147)
        for(const s of [-1,1])box(slate,x+s*.643,10.17,v+1.081,.049,.069,2.157)
        box(silver,x+.519,10.129,v+1.09,.045,.063,.571)
        box(lamp,x,10.19,v+2.153,1.24,.105,.089)
      }
      sign(7.56,10.141,v+2.421,7.91,.421,'COLD    DRINKS          ·          FRESH    FOOD','#09518a','#fff')
    }
    for(const o of furniture.get(t)![n]){
      const {u,d,w:b,l}=o
      if(o.kind==='bar'){
        box(wood,u,d,v+.519,b,l,1.038)
        box(dark,u,d,v+1.07,b+.04,l+.065,.064)
        box(slate,u+.52,d,v+1.27,.086,.133,.406)
        box(dark,u+.52,d,v+1.49,.52,.094,.37)
        if(d>8)sign(u,12.094,v+2.08,b,.61,n?levels[n]:u<split?'감자탕   뼈다귀해장국':'순두부   만두   두부전골','#402e29','#f9ebdd')
      }else if(o.kind==='rack'){
        const along=l>b
        for(let j=0;j<5;j++){
          box(pale,u,d,v+.12+j*.348,b,l,.05)
          for(let m=.094;m<Math.max(b,l);m+=.195){
            const col=[blue,aqua,pale,wine,k.gold,k.green][Math.floor(random()*6)]
            const px=along?u:u-b/2+m,pd=along?d-l/2+m:d,py=v+.287+j*.348
            if(along){
              box(col,px,pd,py,b-.12,.169,.261)
              box(pale,px,pd,py+.027,b-.111,.115,.052)
            }else{
              round(col,px,d-l*.37,py,.071,.238)
              box(pale,px,d-l*.37,py+.133,.074,.074,.043)
            }
          }
        }
      }else if(o.kind==='table'){
        box(slate,u,d,v+.38,.18,.18,.76)
        box(wood,u,d,v+.785,b,.892,.062)
        for(const s of [-1,1]){
          box(dark,u,d+s*.782,v+.217,b*.72,.42,.434)
          box(wine,u,d+s*.782,v+.468,b*.744,.43,.092)
          box(brown,u,d+s*.977,v+.71,b*.744,.058,.464)
          for(const dx of [-.25,.25])round(ivory,u+dx,d+s*.31,v+.853,.094,.078)
        }
        round(silver,u,d,v+.85,.218,.071)
        round(west?ink:red,u,d,v+.894,.174,.025)
        round(west&&n?silver:dark,u,d,v+2.713,west&&n?.085:.014,1.08)
        round(west&&n?silver:ivory,u,d,v+2.124,.216,.153)
        if(!west||!n)round(lamp,u,d,v+2.037,.183,.022)
      }else if(o.kind==='trainer'){
        box(ink,u,d,v+.121,1.08,1.94,.22)
        box(slate,u,d,v+.237,.88,1.9,.021)
        for(const s of [-1,1]){
          box(grey,u+s*.509,d-.69,v+.726,.078,.078,1.25)
          box(dark,u+s*.509,d-.41,v+1.145,.093,.61,.094)
        }
        box(ink,u,d-.67,v+1.397,1.13,.249,.39)
        box(aqua,u,d-.537,v+1.39,.34,.032,.162)
      }else{
        box(west?blue:wine,u,d,v+.064,1.04,1.96,.102)
        if(!west)for(const s of [-1,1]){
          box(silver,u+s*.58,d-.58,v+.77,.08,.101,1.54)
          box(dark,u+s*.58,d-.58,v+1.34,.18,.39,.08)
        }
        box(west?pale:dark,u,d+.21,v+.298,.761,1.35,.37)
      }
    }
  }
  function doorway(a:number,b:number,u:number,r:number,frame=dark){
    for(const [lo,hi] of [[a,u-r],[u+r,b]]){
      box(pane,(lo+hi)/2,.03,y+1.311,hi-lo,.047,2.622)
      for(const dy of [.109,2.46])box(frame,(lo+hi)/2,-.02,y+dy,hi-lo,.101,.116)
      for(let x=lo;x<hi;x+=1.138)box(frame,x,.012,y+1.31,.069,.119,2.62)
    }
    for(const s of [-1,1]){
      const x=u+s*r
      box(frame,x,0,y+1.311,.081,.138,2.622)
      box(pane,x,.4,y+1.172,.041,.798,2.344)
      box(frame,x,.792,y+1.172,.05,.05,2.344)
      box(silver,x-s*.073,.691,y+1.072,.041,.04,.539)
    }
    box(grey,u,-.23,y-.134,r*2+.25,.465,.268)
    box(slate,u,.71,y+.011,r*1.93,1.24,.022)
  }
  doorway(.14,3.24,1.8,1.02)
  doorway(3.39,split-.077,first,.83,west?silver:oak)
  box(stone,w/2,.04,y+3.033,w,.28,.89)
  if(west){
    box(k.green,second,5.31,y+.015,5.22,10.64,.03)
    box(dark,second,10.68,y+1.61,5.21,.14,3.22)
    box(pane,second,10.573,y+1.33,2.84,.052,2.66)
    sign(1.69,-.223,y+3.047,3.26,.713,'왕 림 빌 딩','#534439','#efdebc')
    const width=split-3.36,mid=(split+3.36)/2
    surface(mid,-.226,y+3.18,width,1.19,c=>{
      gradient(c,width,1.19,'#0863bb','#0c3982')
      for(const u of [.41,5.93]){
        c.fillStyle='#60c8da';c.fillRect(u,.481,2.05,.228)
        c.fillStyle='#e1f6fe';c.fillRect(u,.711,2.05,.088)
      }
      lettering(c,'Lifestyle Platform',1.42,.597,.13,1.94,'#244057')
      lettering(c,'뉴고대안암점',6.96,.591,.126,1.91,'#244057')
      lettering(c,'GS',3.44,.576,.879,1.72,'#fff')
      lettering(c,'25',4.96,.576,.879,1.71,'#82d5e6')
    })
    box(ivory,mid,-.523,y+2.563,width+.12,.85,.107)
    for(const x of [3.98,7.11,11.25])round(lamp,x,-.77,y+2.411,.114,.182)
    for(let i=0;i<3;i++)for(let j=0;j<4-i;j++){
      const x=10.96+i*.34
      box(aqua,x,.441,y+.219+j*.44,.325,.64,.427)
      for(let a=0;a<3;a++)box(pale,x-.113+a*.112,.104,y+.219+j*.44,.076,.049,.32)
    }
    for(let j=0;j<4;j++)sign(4.53+j*.661,-.14,y+.61,.59,.513,['행사','1+1','2+1','SALE'][j],'#f9e8d0','#ba1a31')
    sign(14.59,-.291,y+3.174,5.62,1.014,'무등산 참숯갈비','#e6ddca','#234734','숯불화로구이    02-925-0062')
    sign(14.59,-.328,y+2.405,5.39,.587,'100%  직접 끓이는 한우국밥','#f2eee8','#443538')
    sign(7.52,-.158,y+4.01,8.25,.82,'무등산                       갈  비','#d8d9df','#303839')
    sign(7.6,-.153,y+7.55,8.39,.691,'4:1 기구 필라테스     플라잉 요가     소도구 필라테스','#dce2e3','#262937')
  }else{
    doorway(split+.078,w-.15,second,.83,oak)
    sign(1.67,-.229,y+3.044,3.29,.823,'淸       坪','#d5c8b9','#4d443b')
    for(let i=0;i<5;i++){
      box(ink,5.67,-.239-i*.16,y+3.378-i*.178,4.58,.211,.208)
      box(lime,10.89,-.255-i*.169,y+3.38-i*.181,5.856,.219,.218)
    }
    for(let i=0;i<28;i++)for(let j=0;j<5;j++)box(slate,3.46+i*.165,-.308-j*.16,y+3.461-j*.178,.079,.218,.156)
    surface(10.892,-.777,y+3.045,5.889,1.388,c=>{
      gradient(c,5.889,1.388,'#d7e082','#adbc48')
      for(let i=0;i<104;i++){
        c.fillStyle='#888f46';c.fillRect(i*.057,0,.009,1.388)
        c.fillStyle='#eef3ab';c.fillRect(i*.057+.011,0,.007,1.388)
      }
    }).rotation.x=-.79
    for(let i=0;i<8;i++)round(lamp,8.32+i*.739,-.86,y+2.492,.066,.091)
    for(const a of [3.52,6.67]){
      for(let i=0;i<15;i++)box(oak,a+i*.067,-.074,y+1.31,.016,.035,2.26)
      for(let j=0;j<21;j++)box(oak,a+.47,-.073,y+.23+j*.108,.99,.03,.019)
    }
    sign(5.71,-1.126,y+2.988,2.54,.543,'감자탕 · 뼈다귀해장국','#fff8e7','#872f21')
    sign(8.69,-1.149,y+3.094,1,.867,'옥두헌','#f4f0e4','#302a26','손두부')
    for(const x of [8.96,12.83])sign(x,-.11,y+1.39,1.18,.307,'옥두헌 손두부','#5a5745','#fefbf0')
    for(let i=0;i<5;i++)sign(3.18,-.235,y+.262+i*.411,.535,.37,['감자탕','해장국','전골','식사','포장'][i],'#fbefe2','#692521')
    sign(8.63,-.221,y+6.541,10.19,.824,'MASS  PLATE     안암본점','#958d82','#fff')
    sign(8.63,-.229,y+10.037,10.26,.951,'Plus    플러스 휘트니스 클럽','#9c3437','#fff1bb')
  }
  // Smaller windows over the continuous glazed lower floors.
  for(let n=levels.length;n<6;n++){
    const v=y+h*(n+.5)
    box(west?brown:mirror,1.72,-.079,v,3.43,.43,h)
    box(west?grey:pale,(w+3.43)/2,.022,v,w-3.43,.24,h)
    const cols=west?4:3,step=(w-3.43)/cols
    for(let j=0;j<cols;j++){
      const x=3.43+(j+.5)*step,b=step*(west?.85:.56),height=west?2.39:1.24
      box(mirror,x,-.131,v,b,.145,height)
      box(stone,x,-.224,v,.048,.07,height)
      box(stone,x,-.228,v-height/2,b+.21,.335,.094)
      if(random()>.44)for(let i=0;i<8;i++)box(silver,x-b*.252,-.218,v+height*(.32-i*.093),b*.46,.025,.029)
      if(west)box(ivory,x-step/2,-.333,v,.193,.516,h)
    }
    box(stone,w/2,-.23,v-h/2,w,.33,.137)
    for(let i=0;i<4;i++)box(grey,1.73,-.306,v-1.31+i*.866,3.37,.03,.021)
  }
  const x=west?11.93:1.61
  box(west?pale:ink,x,-.891,y+7.52,.22,1.56,6.71)
  for(const s of [-1,1])surface(x+s*.119,-.891,y+7.52,1.56,6.71,c=>{
    gradient(c,1.56,6.71,west?'#f7f3ee':'#161620',west?'#e9e4dd':'#262634')
    for(const [i,ch] of [...(west?'참숯갈비':'매스플레이트')].entries())lettering(c,ch,.78,.611+i*(west?1.034:.735),.647,1.34,west?i<2?'#b12927':'#235c43':'#fff')
    c.fillStyle=west?'#0775b7':'#332831';c.fillRect(.067,4.48,1.426,2.109)
    lettering(c,west?'GS':'2F',.78,5.045,.629,1.24,'#fff')
    lettering(c,west?'25':'PASTA',.78,5.88,.637,1.25,'#d1f2fc')
  },1,1,107).rotation.y=s*Math.PI/2
}
