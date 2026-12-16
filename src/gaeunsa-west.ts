import {CanvasTexture,MeshBasicMaterial,MeshStandardMaterial,SRGBColorSpace} from 'three'
import type {RowKit} from './ku-anam138'
import {haEunBase,storey,flight,tables,textileParking} from './gaeunsa-west-layout'

export function drawWest(k:RowKit){
  const {g,box,paint,dark,grey,slate,ivory,silver,glass,wood,lamp,red,gold,round,surface,gradient,lettering,resources,random}=k
  g.name='개운사길 9·11'
  const y=haEunBase
  const mirror=new MeshStandardMaterial({color:0x374959,roughness:.165,metalness:.66})
  const clear=new MeshStandardMaterial({color:0x36515c,roughness:.152,metalness:.49,transparent:true,opacity:.41,depthWrite:false})
  const screen=new MeshBasicMaterial({color:0x568ecd})
  const desktop=document.createElement('canvas')
  desktop.width=320;desktop.height=180
  const ctx=desktop.getContext('2d')!
  gradient(ctx,320,180,'#192b54','#48649e')
  for(let j=0;j<5;j++)for(let i=0;i<4;i++){
    ctx.fillStyle=['#f59466','#2cc493','#79c6f9','#db614d'][(i+j)%4]
    ctx.fillRect(8+i*22,10+j*29,13,13)
    ctx.fillStyle='#d9e7ed';ctx.fillRect(6+i*22,26+j*29,17,1)
  }
  ctx.fillStyle='#152442';ctx.fillRect(0,166,320,14)
  lettering(ctx,'TOP CLASS',207,83,27,176,'#e4f4fd',true)
  lettering(ctx,'P R E M I U M    P C    C A F E',207,109,8,152,'#7ef7eb')
  const map=new CanvasTexture(desktop)
  map.colorSpace=SRGBColorSpace
  const monitor=new MeshBasicMaterial({map})
  resources.push(monitor,map)
  resources.push(mirror,clear,screen)
  const cream=paint('#dad5ca'),coral=paint('#bb684a'),concrete=paint('#938b80'),blue=paint('#183458'),black=paint('#111517')
  const text=lettering
  function plate(u:number,d:number,h:number,w:number,v:number,label:string,bg:string,ink:string,sub=''){
    box(slate,u,d+.069,h,w,.127,v)
    surface(u,d,h,w,v,c=>{
      gradient(c,w,v,bg,bg)
      c.fillStyle='#0002';c.fillRect(0,v-.045,w,.045)
      text(c,label,w/2,v*(sub?.385:.504),v*(sub?.57:.7),w*.926,ink)
      if(sub)text(c,sub,w/2,v*.817,v*.183,w*.923,ink)
    },1,1,128)
  }

  // The 1F shophouse, stair and garage have three independent thresholds.
  box(cream,.075,6.4,y+9.15,.15,12.8,18.46)
  box(cream,17.52,6.4,y+9.15,.16,12.8,18.46)
  box(concrete,8.8,12.73,y+9.15,17.6,.14,18.46)
  box(cream,12.52,6.4,y+7.1,.21,12.8,14.28)
  box(concrete,15,6.45,y+10.91,4.8,12.7,14.7)
  box(concrete,8.8,6.4,y+16.3,17.6,12.8,4.12)
  box(slate,8.8,6.4,y+18.39,17.73,12.91,.17)
  box(grey,8.45,9.19,y+19.31,6.2,4.73,1.82)
  box(grey,8.8,6.4,y-.25,17.6,12.8,.5)
  for(const side of [12.64,17.42]){
    box(dark,side,6.33,y+1.14,.052,12.62,.21)
    box(gold,side,6.33,y+.85,.052,12.62,.105)
    for(let j=0;j<9;j++)box(j%2?gold:black,side,.12,y+.11+j*.22,.21,.26,.216)
  }
  box(slate,15.02,6.43,y+3.19,4.87,12.7,.31)
  for(let i=0;i<3;i++)box(lamp,15,1.55+i*4.19,y+3.01,1.12,.18,.05)
  for(const x of [13,17.04])box(ivory,x,6.31,y+.009,.086,12.53,.018)
  for(let n=0;n<=3;n++){
    const floor=y+n*storey,pc=n>=2
    if(n){
      // Landing across both ends, separate return corridor along the right wall.
      box(pc?slate:ivory,4.48,6.4,floor-.092,8.96,12.8,.184)
      box(grey,11.59,6.4,floor-.092,1.72,12.8,.184)
      box(grey,9.845,1.56,floor-.092,1.77,3.12,.184)
      box(grey,9.845,11.06,floor-.092,1.77,3.48,.184)
    }
    box(pc?dark:cream,8.83,4.875,floor+1.77,.22,9.75,3.54)
    box(cream,8.83,12.31,floor+1.77,.22,.98,3.54)
    box(cream,8.83,10.785,floor+2.99,.22,2.07,1.14)
    if(!n)box(cream,8.83,10.785,floor+1.26,.22,2.07,2.52)
    for(const d of [1.3,10.7])box(lamp,10.54,d,floor+3.305,.88,.28,.045)
    plate(10.55,12.63,floor+1.66,3.35,.61,['1F    평창식당','2F    등촌샤브칼국수','3F    TOP CLASS PC','4F    TOP CLASS PC'][n],'#282634','#fff7e7')
    if(n<3){
      const tread=(flight.far-flight.near)/flight.steps
      for(let i=0;i<flight.steps;i++){
        const d=flight.near+tread*(i+.5),step=floor+(i+1)*storey/flight.steps
        box(grey,9.845,d,step-.142,1.77,tread+.002,.284)
        box(silver,9.845,d-tread*.43,step+.003,1.77,.036,.006)
        if(i%2===0)box(slate,10.8,d,step+.42,.048,.052,1.04)
        box(wood,10.8,d,step+.94,.094,tread+.02,.187)
      }
    }
    box(silver,10.8,6.22,floor+.49,.085,6.44,.98)
    box(dark,10.8,6.22,floor+1.01,.095,6.44,.071)
    // Walls and fixtures stop short of the through aisle at the back.
    box(pc?dark:wood,3.26,10.24,floor+.5,6.15,.87,1)
    box(pc?blue:ivory,3.26,10.24,floor+1.055,6.22,.92,.11)
    box(dark,5.76,10.23,floor+1.35,.47,.11,.33)
    plate(3.78,12.62,floor+2.14,6.94,.91,pc?'TOP CLASS     PC    •    FOOD':n?'샤브샤브     버섯칼국수     볶음밥':'한식백반    제육볶음    김치찌개',pc?'#141625':'#593e31','#fff2e0')
    for(let i=0;i<10;i++){
      box(pc?dark:concrete,4.41,1+i*1.1,floor+.004,8.48,.014,.008)
      box(pc?dark:concrete,.56+i*.84,6.43,floor+.004,.013,12.52,.008)
    }
    for(const [x,angle] of [[.192,Math.PI/2],[8.695,-Math.PI/2]]){
      box(pc?blue:wood,x,4.84,floor+.557,.071,9.64,1.093)
      for(const d of [1.89,4.65,7.41]){
        const panel=surface(x+(x<1?.056:-.056),d,floor+1.977,1.79,1.14,c=>{
          gradient(c,1.79,1.14,pc?'#16203b':'#593b28',pc?'#263457':'#271c17')
          if(pc){
            text(c,'TOP CLASS',.895,.475,.238,1.61,'#cfe9fd',true)
            text(c,'PREMIUM PC CAFE',.895,.79,.106,1.56,'#469fee')
          }else{
            for(let i=0;i<3;i++)for(let j=0;j<48;j++){
              c.fillStyle=['#e79038','#f4d982','#987229','#c43421','#69a449'][j%5]
              c.beginPath();c.arc(.36+i*.533+random()*.25-.125,.472+random()*.26-.13,.054,0,Math.PI*2);c.fill()
            }
            text(c,n?'샤브샤브   칼국수   볶음밥':'한식백반   김치찌개   제육볶음',.895,.879,.133,1.58,'#ffebbe')
          }
        },1,1,84)
        panel.rotation.y=angle
      }
    }
    for(const {u,d} of tables){
      box(dark,u,d,floor+.355,.19,.23,.71)
      box(pc?black:wood,u,d,floor+.758,2.02,.94,.096)
      for(const sign of [-1,1]){
        for(const dx of [-.49,.49]){
          const x=u+dx
          box(slate,x,d+sign*.79,floor+.215,.12,.11,.43)
          box(pc?dark:concrete,x,d+sign*.79,floor+.456,.66,.54,.099)
          box(pc?dark:wood,x,d+sign*1.044,floor+(pc?.99:.686),.64,.09,pc?1.08:.43)
          if(pc){
            box(blue,x,d+sign*.99,floor+1.36,.48,.08,.24)
            box(black,x,d+sign*.052,floor+1.213,.89,.084,.565)
            box(monitor,x,d+sign*.101,floor+1.22,.821,.021,.479)
            box(slate,x,d+sign*.31,floor+.83,.55,.19,.035)
            box(dark,x+.345,d+sign*.31,floor+.841,.08,.123,.056)
          }else{
            round(ivory,x,d+sign*.29,floor+.85,.106,.089)
            box(silver,x+.19,d+sign*.285,floor+.816,.019,.265,.019)
          }
        }
      }
      if(!pc){
        round(slate,u,d,floor+.865,.241,.124)
        round(silver,u,d,floor+.932,.247,.035)
        round(n?gold:red,u,d,floor+.957,.209,.023)
        round(dark,u,d,floor+2.943,.018,.75)
        round(n?dark:red,u,d,floor+2.516,.221,.15)
        round(lamp,u,d,floor+2.431,.167,.025)
      }
    }
    for(let j=0;j<4;j++)box(pc?screen:lamp,4.33,1.81+j*2.94,floor+3.322,pc?7.62:1.3,.094,.039)
    if(n===0){
      for(const [a,b] of [[.14,3.49],[5.29,8.73],[8.97,9.23],[11.25,12.41]]){
        box(clear,(a+b)/2,.055,y+1.33,b-a,.054,2.66)
        for(let j=a;j<b;j+=1.15)box(dark,j,.016,y+1.33,.06,.109,2.66)
        for(const h of [.11,1.22,2.53])box(silver,(a+b)/2,.011,y+h,b-a,.084,.068)
      }
      for(const x of [3.49,5.29,9.23,11.25]){
        box(dark,x,.012,y+1.33,.068,.149,2.66)
        box(glass,x,.46,y+1.205,.055,.92,2.41)
        box(silver,x,.882,y+1.195,.089,.05,.64)
      }
    }else{
      box(clear,4.4,.046,floor+1.221,8.72,.081,2.44)
      for(let j=0;j<=6;j++)box(slate,j*1.45,-.032,floor+1.22,.052,.093,2.44)
      box(cream,4.39,0,floor+.19,8.78,.22,.38)
      if(pc){
        surface(3.27,-.046,floor+1.39,6.47,2.09,c=>{
          gradient(c,6.47,2.09,'#c0c5d2','#e9e8ee')
          for(let j=0;j<3;j++){
            text(c,['TOP','PC','FOOD'][j],1.08+j*2.15,.84,.49,1.92,j?'#464655':'#5492c4')
            text(c,['CLASS','PREMIUM CAFE','& BEVERAGE'][j],1.08+j*2.15,1.23,.166,1.94,'#424452')
            c.fillStyle='#65748b';c.fillRect(2.151*j,0,.021,2.09)
          }
        },1,1,124)
      }
    }
    box(coral,4.4,.045,floor+3.002,8.8,.31,1.133)
    if(n>=2)plate(4.4,-.254,floor+3,8.79,1.03,'TOP   CLASS    PC    '+(n+1)+'F','#cbc5bf','#605b5c','PREMIUM PC CAFE')
    box(n?clear:dark,10.66,.08,floor+(n?1.78:3.06),3.52,.09,n?3.56:1)
    for(const x of [8.94,10.66,12.38])box(slate,x,0,floor+1.78,.072,.14,3.56)
    for(const dh of [2.5,3.5])box(slate,10.66,-.02,floor+dh,3.51,.131,.065)
  }
  box(coral,4.38,0,y+16.27,8.78,.27,4.08)
  box(mirror,10.66,0,y+16.27,3.48,.18,4.12)
  for(let j=0;j<21;j++)box(j%4?concrete:slate,random()*6.59+1,-.142,y+14.41+random()*3.58,.26+random()*.61,.027,.029)
  for(let j=0;j<4;j++){
    const h=y+5.39+j*storey
    box(cream,15.06,.022,h,5.08,.21,storey)
    box(mirror,15.99,-.12,h,2.05,.13,1.19)
    box(cream,15.99,-.18,h-.62,2.38,.41,.13)
    box(silver,15.99,-.21,h,.067,.094,1.22)
    box(grey,15.06,-.092,h+1.67,5.07,.04,.024)
  }
  box(mirror,6.84,-.16,y+15.91,2.51,.077,.92)
  plate(4.39,-.301,y+6.53,8.78,1.05,'등촌 샤브 칼국수    야채 버섯','#ebe6d8','#402e25','야채  버섯  매운탕     2F')
  plate(10.65,-.15,y+3.081,3.47,.84,'하 은 빌 딩','#302b2b','#e0d5b7')
  plate(15.18,-.246,y+3.36,5.87,.931,'TOP CLASS  PC    3F  4F','#353338','#ffc19a')
  plate(15.61,-.271,y+4.42,4.92,.84,'등촌샤브칼국수','#e3ddcd','#553830')
  surface(4.42,-.274,y+3.1,8.79,1.04,c=>{
    gradient(c,8.79,1.04,'#f6c4cb','#dca5ad')
    c.fillStyle='#2a2130';c.fillRect(6.44,0,2.35,1.04)
    text(c,'평 창 식 당',3.03,.538,.73,5.07,'#231b25')
    for(const [j,label] of ['한식','백반'].entries())text(c,label,5.83,.335+j*.41,.284,.89,'#221c22')
    for(const [j,label] of ['김치찌개','제육볶음','된장찌개','고등어구이'].entries())text(c,label,7.54,.185+j*.23,.163,1.8,'#fff')
  })
  for(let j=0;j<6;j++)box(red,4.42,-.25-j*.18,y+2.6-j*.046,8.82,.21,.078)
  box(red,4.42,-1.25,y+2.32,8.82,.053,.19)
  for(const u of [.43,8.38]){
    surface(u,-.167,y+1.18,.81,2.34,c=>{
      gradient(c,.81,2.34,'#8e5535','#d59853')
      for(let j=0;j<4;j++){
        c.fillStyle='#281e19';c.fillRect(.055,.062+j*.569,.7,.487)
        for(let i=0;i<48;i++){
          c.fillStyle=['#a22e13','#e49728','#518043','#f0d487'][i%4]
          c.beginPath();c.arc(.19+random()*.43,.161+j*.569+random()*.292,.043,0,Math.PI*2);c.fill()
        }
      }
    })
  }
  box(ivory,8.89,-.69,y+8.19,.25,1.22,9.09)
  for(const s of [-1,1]){
    surface(8.89+s*.135,-.69,y+8.19,1.22,9.09,c=>{
      gradient(c,1.22,9.09,'#d6d7df','#fff6ee')
      for(const [i,ch] of [...'PC등촌칼국수평창식당'].entries())text(c,ch,.61,.47+i*.815,.67,.95,i<2?'#bf271e':'#322936')
    },1,1,102).rotation.y=s*Math.PI/2
  }
  drawTextile(k,mirror)
}

function drawTextile(k:RowKit,mirror:MeshStandardMaterial){
  const {box,paint,grey,dark,ivory,surface,lettering,f}=k
  const y=textileParking.base,w=13.14,center=-10.78
  const porcelain=paint('#e1dfd9'),joint=paint('#a49f93'),soot=paint('#353437')
  box(grey,center,6.7,y-.18,w,13.4,.36)
  box(soot,center,12,y+1.54,w,2.63,3.08)
  for(const u of [-17.141,-4.42]){
    box(joint,u,5.58,y+1.56,.414,11.16,3.12)
    for(let j=0;j<5;j++)box(dark,u,-.03,y+.58*j+.34,.43,.09,.035)
  }
  box(porcelain,center,7.17,y+8.46,w,12.46,10.87)
  box(porcelain,center,.51,y+8.47,w-1.89,1.01,10.88)
  for(const s of [-1,1]){
    for(let j=0;j<10;j++){
      const a=(j+.5)*Math.PI/20
      const x=center+s*(w/2-.93+.93*Math.sin(a)),d=.93-.93*Math.cos(a)
      f.box(porcelain,x,y+8.46,-d,.171,10.86,.108,s*a)
      for(const dy of [3.14,4.9,8.38,11.79,13.98])f.box(joint,x,y+dy,-d,.216,.094,.24,s*a)
    }
  }
  for(let j=0;j<12;j++)box(joint,center-5.5+j,-.03,y+8.56,.014,.04,10.7)
  for(const dy of [3.14,4.9,8.38,11.79,13.98])box(joint,center,-.084,y+dy,w-1.86,.17,.096)
  for(const dy of [6.35,9.88]){
    for(let j=0;j<8;j++){
      const x=center-4.97+j*1.42,h=j===0||j===7?.77:1.32
      box(dark,x,-.052,y+dy+.66-h/2,1.418,.127,h)
      box(mirror,x,-.12,y+dy+.66-h/2,1.334,.032,h-.119)
      if(j===3||j===4)for(let i=0;i<11;i++)box(grey,x,-.15,y+dy-.55+.105*i,1.32,.024,.046)
    }
    for(const s of [-1,1])for(let j=0;j<5;j++)box(mirror,center+s*6.58,2.21+j*2.02,y+dy,.03,1.68,1.19)
  }
  box(dark,center,6.62,y+14.24,10.41,11.54,.69)
  // Half-round cap over the central dark vertical window.
  for(let i=0;i<36;i++){
    const x=(i-17.5)*.099,h=Math.sqrt(1.8**2-x*x)
    box(porcelain,center+x,.37,y+13.72+h/2,.103,1.28,h)
    if(Math.abs(x)<1.28){
      const rise=Math.sqrt(1.28**2-x*x)
      box(mirror,center+x,-.302,y+12.54+rise/2,.102,.083,2.76+rise)
    }
  }
  for(const offset of [-1.27,0,1.27])box(dark,center+offset,-.36,y+12.62,.074,.058,2.92)
  for(let i=0;i<7;i++)box(joint,center+5.86,1.56+i*1.78,y+7.68,1.6,.025,8.16)
  for(const x of [-15.8,-11,-6.12])box(k.lamp,x,3.22,y+2.98,.78,.18,.048)
  const side=surface(-17.37,2.15,y+8.48,.93,5.35,c=>{
    for(const [i,ch] of [...'영보직물㈜'].entries())lettering(c,ch,.464,.51+i*1.062,.81,.921,'#254468')
  },.994,1,110)
  side.rotation.y=-Math.PI/2
  for(const u of [-16.93,-14.05,-10.15,-7.29,-4.61])box(ivory,u,3.14,y+.009,.061,6.26,.018)
}
