import {drawBurger} from './chamsari-burger'
import type {Group} from 'three'
import {createRowKit,type RowKit} from './ku-anam138'
import {burgerEnd,burgerStart,burgerWidth,langBoard,langFrame,langSide,langCorner,langOutline,langBase as y,langBays,langDesks,salmonTables,langSecond,langThird,langStep,langRun,langSteps,flightStart,flightEnd} from './chamsari-lang-layout'
import {frontage} from './chamsari-glazing'
import {slab} from './chamsari-slab'

function tower(k:RowKit){
  const {box,wall,ivory,wood,dark,slate,silver,lamp}=k
  slab(k,k.tile,langOutline,y-.48,y)
  box(wall,.071,10.4,28.6,.14,20.8,7.32)
  box(wall,burgerEnd/2,20.72,32.17,burgerEnd,.16,14.34)
  box(wall,5.57,10.4,36.09,.15,20.8,7.36)
  // Floor openings follow the two flights. Both landings are outside the openings.
  for(const [j,base] of [langSecond,langThird].entries()){
    const near=j?5.48:3.63,far=j?7.34:5.48,l=j?5.57:0
    slab(k,ivory,[[l,0],[15.1,0],[18.2,3.1],[18.2,near],[l,near]],base-.19,base)
    for(const [a,b,n,f] of [[l,flightEnd,near,far],[flightStart,18.2,near,far],[l,18.2,far,burgerStart]])
      box(ivory,(a+b)/2,(n+f)/2,base-.095,b-a,f-n,.19)
    slab(k,ivory,[[l,burgerStart],[18.2,burgerStart],[burgerEnd,20.8],[l,20.8]],base-.19,base)
    const d=(near+far)/2,start=j?flightEnd:flightStart,dir=j?1:-1
    for(let i=0;i<langSteps;i++){
      const u=start+dir*langRun*(i+.5),step=langStep(u,!!j)
      box(slate,u,d,step-.136,langRun,far-near,.272)
      box(silver,u-dir*(langRun/2-.016),d,step-.01,.032,far-near,.019)
      if(i%4===0)box(silver,u,near+.135,step+.414,.051,.052,.828)
    }
    const dy=base-(j?langSecond:y),len=langRun*langSteps
    box(silver,(flightStart+flightEnd)/2,near+.135,base-dy/2+.93,Math.hypot(dy,len),.047,.046,dir*Math.atan2(dy,len))
    for(const z of [near,far]){
      box(wood,(flightEnd+flightStart)/2,z,base+.51,len,.115,1.02)
      box(silver,(flightEnd+flightStart)/2,z,base+1.04,len,.134,.041)
    }
    box(wall,start,d,base+.51,.13,far-near,1.02)
    for(const [a,b] of [[6.33,3.47],[7.27,8.15],[16.13,4.4],[16.13,6.4],[12,2.25]])
      box(lamp,a,b,base-.243,.73,.29,.076)
  }
  box(wall,11.8,5.48,27.98,6.05,.17,5.85)
  box(wall,12.9,7.34,27.04,10.6,.18,3.85)
  box(wall,10.6,14.01,27.04,.14,13.2,3.85)
  box(wall,7.95,13.99,27.01,5.27,13.23,3.77)
  for(const [base,upper] of [[langSecond,false],[langThird,true]] as const){
    for(const {u,d} of langDesks){
      box(wood,u,d,base+.754,1.68,.78,.067)
      for(const t of [-.73,.73])box(dark,u+t,d,base+.36,.054,.67,.72)
      for(const t of [-.411,.411]){
        box(upper?k.slate:k.red,u+t,d+.61,base+.445,.52,.46,.094)
        box(dark,u+t,d+.61,base+.212,.071,.079,.424)
        box(upper?k.slate:k.red,u+t,d+.804,base+.69,.52,.068,.5)
      }
      if(upper){
        for(const t of [-.816,0,.816])box(wood,u+t,d,base+1.046,.037,.837,.54)
        box(ivory,u,d-.39,base+1.046,1.68,.047,.54)
        box(lamp,u,d-.27,base+1.28,1.53,.067,.045)
      }else{
        k.round(silver,u,d,base+.821,.19,.04)
        for(const t of [-.53,.53])k.round(ivory,u+t,d,base+.837,.072,.094)
      }
      box(lamp,u,d,base+(upper?3.42:3.56),1.14,.19,.044)
    }
  }
  slab(k,wall,[[5.57,0],...langOutline.slice(1,-1),[5.57,20.8]],36.53,39.88)
  for(let i=0;i<16;i++)box(dark,.1+i*.36,.043,33.36,.037,.061,1.06)
  box(dark,2.79,.043,33.91,5.58,.072,.067)
}

function storefronts(k:RowKit){
  const {box,ivory,wall,silver,dark,lamp,glass,slate,surface,lettering,gradient,random}=k
  const orange=k.paint('#d1733c')
  for(const [i,b] of langBays.entries()){
    const {left:l,right:r,depth,door}=b,m=(l+r)/2
    const trim=i===1?dark:ivory
    box(wall,m,depth-.063,y+1.9,r-l,.126,3.8)
    box(trim,r-.053,depth/2,y+1.9,.106,depth,3.8)
    box(trim,m,-.013,y+3.188,r-l,.368,1.314)
    frontage(k,l+.05,r-.06,door,y,y+2.55)
    for(let j=0;j<3;j++)box(lamp,l+(j+.5)*(r-l)/3,1.96,y+3.68,.43,.21,.097)
    for(const [a,q,n,f] of b.racks){
      const u=(a+q)/2,d=(n+f)/2,w=q-a,h=f-n
      if(i===0){
        box(slate,u,d,y+1.09,w,h,2.18)
        for(let z=n+.63;z<f;z+=1.44){
          const x=u+(u>4?-1:1)*(w/2+.012)
          box(dark,x,z,y+1.37,.037,.72,.95)
          box(glass,x+.022,z,y+1.37,.018,.64,.87)
          box(lamp,x,z,y+1.98,.037,.61,.067)
        }
      }else if(i===1){
        box(orange,u,d,y+.46,w,h,.92)
        box(silver,u,d,y+.951,w,h,.063)
        if(n<1)box(glass,u,d,y+1.31,w,h,.648)
        for(let j=0;j<3;j++){
          const x=a+(j+.5)*w/3
          k.round(k.gold,x,d,y+1.045,Math.min(w/7,.31),.073)
          for(let t=0;t<5;t++)k.round(k.red,x+.13*Math.sin(t*1.26),d+.14*Math.cos(t*1.26),y+1.089,.053,.012)
        }
      }else{
        const shades=[k.red,k.gold,k.green,ivory,slate]
        for(let j=0;j<6;j++){
          box(silver,u,d,y+.135+j*.318,w,h,.043)
          for(let t=0;t<9;t++){
            const x=w>h?a+w*(t+.5)/9:u,z=h>w?n+h*(t+.5)/9:d
            box(shades[(j*3+t)%5],x,z,y+.273+j*.318,.128,.127,.229)
          }
        }
      }
    }
  }
  surface(2.785,-.206,y+3.18,5.54,1.28,c=>{
    gradient(c,5.54,1.28,'#eceae5','#c4c5cb')
    lettering(c,'△',.47,.61,.76,.8,'#1a1a22')
    lettering(c,'PHOTO ACE',3.14,.529,.386,3.73,'#191923')
    lettering(c,'self photo studio',3.14,.938,.211,3.1,'#282729')
  })
  // Individual print strips pinned at uneven heights across the studio glass.
  for(const [a,b] of [[.51,2.88],[4.46,5.41]]){
    surface((a+b)/2,-.009,y+1.47,b-a,1.88,c=>{
      for(let j=0;j<116*(b-a);j++){
        c.save()
        c.translate(random()*(b-a),.15+random()*1.47);c.rotate((random()-.5)*.48)
        c.fillStyle=['#fffbea','#cec9c7','#ebe6ef','#231d1f'][j%4];c.fillRect(0,0,.103,.234)
        for(let t=0;t<3;t++){
          c.fillStyle=random()>.5?'#554442':'#978991';c.fillRect(.013,.013+.065*t,.077,.057)
          c.fillStyle='#e2b6a0';c.fillRect(.038,.019+.065*t,.028,.029)
        }
        c.restore()
      }
    },.94,1,183)
  }
  surface(8.525,-.207,y+3.18,5.88,1.28,c=>{
    gradient(c,5.88,1.28,'#303133','#121316')
    lettering(c,'Anything more?',.69,.52,.137,1.11,'#f1e9d7')
    lettering(c,'No more!',.69,.72,.137,.98,'#f1e9d7')
    lettering(c,'no more pizza',3.23,.644,.62,3.95,'#ed884a')
    lettering(c,'고려대점',5.491,.64,.128,.66,'#e3ddd1')
  })
  box(orange,8.52,-.364,y+2.506,5.89,.75,.124)
  box(orange,5.706,.006,y+1.27,.274,.27,2.54)
  surface(7.315,-.01,y+1.38,2.79,1.81,c=>{
    for(let i=0;i<34;i++)for(let j=0;j<2;j++){
      c.fillStyle=(i+j)%2?'#cf7853':'#f1e8db';c.fillRect(i*.083,.15+j*.083,.084,.085)
    }
    c.fillStyle='#f2debb';c.beginPath();c.arc(.69,.75,.46,0,7);c.fill()
    lettering(c,'PIZZA',.69,.76,.187,.75,'#b14427')
    lettering(c,'PICK UP     DELIVERY',1.41,1.51,.183,2.61,'#f0c18b')
  },.932)
  surface(13.29,-.204,y+3.18,3.61,1.27,c=>{
    gradient(c,3.61,1.27,'#edece8','#b5b6c1')
    lettering(c,'zeroSTORE',1.8,.548,.627,3.48,'#a6a7be')
    c.fillStyle='#242122';c.fillRect(0,1.017,3.61,.26)
    lettering(c,'저당간식 / 제로 전문 편의점',1.82,1.143,.122,3.12,'#f7f7f4')
  })
  surface(14.317,-.034,y+1.23,1.433,2.44,c=>{
    gradient(c,1.433,2.44,'#e4e2db','#aeafb7')
    for(const [j,t] of ['ZERO 간식','모아놨습니다','걱정 없이,','군것질하세요'].entries())
      lettering(c,t,.71,.47+j*.33,.169,1.32,'#231f22')
    c.fillStyle='#272628';c.fillRect(0,1.96,1.433,.48)
    lettering(c,'zeroSTORE',.714,2.19,.19,1.22,'#eee')
  })
}

function restaurant(k:RowKit){
  const {box,dark,wood,silver,lamp,ivory,surface,lettering,gradient,random}=k
  box(silver,15.55,3.75,y+1.83,.15,7.5,3.67)
  box(wood,11.46,7.525,y+1.87,8.19,.15,3.74)
  for(const {d,u} of salmonTables){
    const depth=18.2-u
    box(wood,d,depth,y+.762,1.52,.93,.087)
    box(dark,d,depth,y+.376,.24,.34,.753)
    for(const t of [-.586,.586])box(wood,d,depth+t,y+.245,1.42,.267,.49)
    for(let j=0;j<3;j++)k.round(ivory,d-.43+j*.427,depth,y+.828,.147,.033)
    box(lamp,d,depth,y+3.61,.33,.31,.06)
  }
  frontage(k,9.24,15.55,13.55,y,y+2.54)
  box(dark,12.37,.006,y+3.14,6.36,.31,1.44)
  surface(12.37,-.166,y+3.14,6.36,1.39,c=>{
    gradient(c,6.36,1.39,'#5b5a61','#2c2e36')
    c.strokeStyle='#e7e5dc';c.lineWidth=.073;c.beginPath();c.arc(.82,.69,.567,0,7);c.stroke()
    c.fillStyle='#f1efed';c.beginPath();c.arc(.82,.69,.531,0,6.284);c.fill()
    c.fillStyle='#282830';c.beginPath();c.arc(.82,.69,.402,0,6.284);c.fill()
    c.fillStyle='#f1efed';c.fillRect(.575,.479,.48,.274)
    for(const x of [.586,.71,.92,1.021])c.fillRect(x,.733,.036,.139)
    for(const [i,t] of Array.from('TARTARE & SALMON').entries()){
      c.save();c.translate(.82,.69);c.rotate((i-7.5)*.161);lettering(c,t,0,-.464,.093,.078,'#231f1e');c.restore()
    }
    lettering(c,'육회바른연어',.82,1.136,.078,.497,'#242024')
    lettering(c,'육회바른연어',3.822,.598,.705,4.612,'#f5f3ee')
    lettering(c,'신선한 육회와 바른 연어의 조화',2.772,1.164,.134,2.55,'#fff')
    lettering(c,'고대안암점   02-953-8882',5.11,1.164,.133,1.974,'#fff')
  })
  for(const [a,b] of [[3.1,9.24],[9.24,15.566]]){
    box(k.slate,(a+b)/2,-.39,y+2.45,b-a,.98,.101)
    box(dark,(a+b)/2,-.844,y+2.359,b-a,.08,.181)
  }
  box(k.wall,5.25,.067,y+1.88,4.33,.14,3.76)
  surface(6.14,-.022,y+1.22,6.05,2.43,c=>{
    gradient(c,6.05,2.43,'#b7aca2','#7e6c5e')
    for(let j=0;j<18;j++)for(let t=0;t<7;t++){
      c.fillStyle=random()>.5?'#dfc29789':'#3a2c214d'
      c.fillRect(j*.35,t*.35,.334,.336)
    }
    c.fillStyle='#f0eee5';c.fillRect(.12,.03,2.68,2.38)
    lettering(c,'대표메뉴',1.46,.32,.27,2.31,'#181920')
    for(let i=0;i<2;i++){
      c.fillStyle='#242330';c.fillRect(.34,.53+i*.9,2.21,.822)
      for(let j=0;j<7;j++){
        c.fillStyle=j<4?'#f09865':'#a3423d'
        c.fillRect(.74+.221*j,.676+i*.9,.196,.408)
      }
    }
  })
}

// Staggered orange tile joints and darker rain marks under the windowsills.
function brick(k:RowKit,l:number,r:number,bottom:number,h:number){
  const w=r-l
  k.box(k.wood,(l+r)/2,.076,bottom+h/2,w,.15,h)
  k.surface((l+r)/2,-.009,bottom+h/2,w,h,c=>{
    k.gradient(c,w,h,'#6a4434','#a06347')
    for(let j=0;j<h/.098;j++)for(let t=-1;t<w/.214;t++){
      const x=(t+j%2*.5)*.214
      c.fillStyle=['#ac674a','#99573e','#a76749','#985841','#b26f4e','#885441'][Math.floor(k.random()*6)]
      c.fillRect(x,j*.098,.203,.088)
      c.fillStyle='#fed8b82e';c.fillRect(x,j*.098,.203,.009)
    }
    const shade=c.createLinearGradient(0,0,0,h)
    shade.addColorStop(0,'#24141399');shade.addColorStop(.17,'#34161519');shade.addColorStop(.74,'#f3c79109');shade.addColorStop(1,'#251f292b')
    c.fillStyle=shade;c.fillRect(0,0,w,h)
    for(let t=0;t<w*18;t++){
      c.fillStyle='#3b262115';c.fillRect(k.random()*w,0,.011+k.random()*.027,h*.68*k.random())
    }
  },1,1,106)
}

function windows(k:RowKit,l:number,r:number,bottom:number,h:number,n:number,pale=false){
  const {box,glass,silver,dark,random}=k
  const w=r-l,m=(l+r)/2,y=bottom+h/2
  const metal=pale?silver:dark
  box(glass,m,.102,y,w,.021,h)
  k.surface(m,.078,y,w,h,c=>{
    k.gradient(c,w,h,'#7296b4','#1d2635')
    for(let j=0;j<n;j++){
      const x=w*j/n,a=w/n
      c.fillStyle=random()>.42?'#16253790':'#f4e3d341';c.fillRect(x,0,a,h)
      if(random()>.64){
        for(let i=0;i<44;i++){c.fillStyle='#dfd5ca55';c.fillRect(x,i*h/48,a,h/71)}
      }
    }
    for(let j=0;j<w/3;j++){
      const z=h*(.18+random()*.26)
      c.fillStyle='#aba39866';c.fillRect(j*3,z,2.982,h)
      for(let i=0;i<5;i++)for(let t=0;t<3;t++){
        c.fillStyle='#1a222c77';c.fillRect(j*3+.091+i*.58,z+.12+t*.65,.443,.368)
      }
    }
    c.lineWidth=.018;c.strokeStyle='#19203092'
    for(let i=0;i<3;i++){
      c.beginPath();c.moveTo(0,.48+i*.066);c.quadraticCurveTo(w*.4,.97+i*.082,w,.68+i*.081);c.stroke()
    }
  },.55,1,104)
  for(let j=0;j<=n;j++)box(metal,l+w*j/n,.022,y,.074,.145,h)
  for(const t of [bottom,bottom+h])box(metal,m,.022,t,w,.15,.079)
  box(silver,m,-.067,bottom-.07,w+.04,.21,.062)
}

function upper(k:RowKit,w:number,west=false){
  const {box,ivory,silver,dark,surface,gradient,lettering}=k
  const left=west?0:3.1,topLeft=west?5.57:left
  brick(k,left,w,28.88,.26)
  brick(k,left,w,30.96,1.95)
  brick(k,topLeft,w,34.79,2.17)
  brick(k,topLeft,w,38.75,1.18)
  if(west){
    const tile=k.paint('#c6b9a5')
    const edges=[0,1.89,3.72,5.57,7.18,8.76,10.34,11.92,13.5,15.1]
    for(let i=0;i<edges.length;i++){
      const edge=edges[i],h=i<3?4.03:10.98
      box(tile,edge,.005,28.9+h/2,.186,.374,h)
      for(let j=0;j<h/.151;j++)box(k.grey,edge,-.186,28.9+j*.151,.186,.011,.009)
      if(i===0)continue
      const l=edges[i-1]+.087,r=edge-.087
      windows(k,l,r,29.14,1.82,1)
      if(i<=3)continue
      windows(k,l,r,32.91,1.88,1)
      windows(k,l,r,36.96,1.79,1)
    }
    box(dark,10.35,-.24,35.45,9.56,.148,.55)
    surface(10.35,-.327,35.45,9.56,.56,c=>{
      gradient(c,9.56,.56,'#22232b','#161721')
      lettering(c,'LANG. STUDY CAFE',4.78,.289,.532,7.24,'#f1ede9')
      lettering(c,'고려대점',8.97,.165,.121,1,'#eee')
      lettering(c,'02-926-3001',8.97,.396,.109,1,'#eee')
    })
    surface(12.72,-.081,33.83,1.27,1.36,c=>{
      lettering(c,'24H',.635,.454,.45,1.24,'#dce2e2')
      lettering(c,'OPEN',.635,.913,.369,1.23,'#dce2e2')
    },.87)
  }else{
    for(const [i,b] of [29.14,32.91,36.96].entries()){
      for(let j=0;j<3;j++){
        const l=3.1+j*1.93
        windows(k,l+.13,l+1.76,b,1.82,2)
        box(ivory,l,-.046,b+.91,.18,.22,1.86)
      }
      windows(k,8.91,w-.17,b,1.82,i===0?13:8,true)
    }
    surface(16.14,-.062,33.84,1.97,1.6,c=>{
      lettering(c,'24H',.985,.49,.59,1.76,'#f1efef')
      lettering(c,'OPEN',.985,1.08,.491,1.72,'#f1efef')
    },.87)
    for(const [x,m] of [[7.49,silver],[8.16,dark],[8.37,silver]] as const){
      box(m,x,-.23,28.04,.047,.113,6.12)
      box(ivory,x,-.26,26.13,.381,.32,.51)
      box(m,x,-.449,26.19,.23,.058,.24)
    }
  }
}

function vestibule(k:RowKit){
  const {box,surface,lettering,gradient,silver,dark,wall}=k
  const w=3.1*Math.SQRT2,m=w/2
  for(const a of [.23,w-.23]){
    box(silver,a,.11,y+1.82,.46,.34,3.64)
    box(dark,a,.068,34.34,.42,.28,11.03)
  }
  box(wall,m,.04,y+3.01,w,.26,1.63)
  surface(m,-.104,y+3.01,w,1.59,c=>{
    gradient(c,w,1.59,'#30516a','#172637')
    lettering(c,'LANG. STUDY CAFE   3F',m,.52,.366,w-.36,'#f8e1ae')
    lettering(c,'식사하세요     오시는 길   2F',m,1.17,.287,w-.43,'#f7e7de')
  })
  surface(.786,.21,y+1.056,.99,2.09,c=>{
    gradient(c,.99,2.09,'#f5f1e1','#ccc5b5')
    lettering(c,'랭스터디카페',.5,.244,.14,.94,'#131418')
    for(let j=0;j<21;j++){
      c.fillStyle=j%5?'#6b6b67':'#9c4e38'
      c.fillRect(.09,.487+j*.069,j%5?.79:.58,.017)
    }
  })
  for(const b of [29.14,32.91,36.96])windows(k,.4,w-.4,b,1.83,2)
  for(const [b,h] of [[28.88,.26],[30.97,1.94],[34.74,2.22],[38.78,1.12]])box(silver,m,.03,b+h/2,w,.18,h)
  surface(m,-.124,33.81,w-.85,1.73,c=>{
    gradient(c,w-.85,1.73,'#40586b','#788894')
    lettering(c,'LANG.',.86,.746,.368,1.48,'#fff')
    lettering(c,'STUDY CAFE',.86,1.09,.228,1.48,'#fff')
    lettering(c,'24H',2.64,.61,.449,1.51,'#fff')
    lettering(c,'OPEN',2.64,1.111,.393,1.51,'#fff')
  },.853)
  surface(m,-.123,35.88,w,1.86,c=>{
    gradient(c,w,1.86,'#e6e4e0','#c4c0b9')
    c.fillStyle='#24232a';c.beginPath();c.arc(m,.91,.767,0,7);c.fill()
    lettering(c,'LANG',m,.89,.343,1.36,'#ebe8e2')
    lettering(c,'STUDY CAFE',m,1.21,.135,1.26,'#e8dfcf')
  })
}

export function addLang(world:Group){
  const main=createRowKit(world,langFrame),side=createRowKit(world,langSide),entry=createRowKit(world,langCorner)
  tower(main)
  storefronts(main)
  restaurant(side)
  upper(main,15.1,true)
  upper(side,burgerStart)
  const corner=createRowKit(world,{...langSide,x:langSide.x+burgerStart,ax:Math.SQRT1_2,az:-Math.SQRT1_2})
  const east=createRowKit(world,{...langSide,x:langSide.x+20.8,z:langFrame.z+burgerEnd,ax:0,az:-1})
  for(const [b,h] of [[28.88,.26],[30.96,1.95],[34.79,2.17],[38.75,1.18]])brick(corner,0,burgerWidth,b,h)
  for(const b of [29.14,32.91,36.96])windows(corner,0,burgerWidth,b,1.82,b===29.14?1:3)
  brick(east,0,burgerEnd-10.701,28.88,11.05)
  drawBurger(main,side,corner,east)
  vestibule(entry)
  street(main,side,entry)
  const kits=[main,side,entry,corner,east]
  for(const k of kits){k.g.name='고려대로24길 55 · 랭스터디카페';k.f.attach(k.g)}
  return {dispose(){for(const k of kits){world.remove(k.g);for(const r of k.resources)r.dispose()}}}
}

function street(k:RowKit,s:RowKit,e:RowKit){
  const {box,dark,silver,ivory,surface,gradient,lettering}=k
  const a=langBoard[1]-langFrame.z,d=langBoard[0]-langFrame.x
  for(const sign of [-1,1]){
    k.f.box(ivory,a,25.742,-d+sign*.156,.053,1.526,.753,Math.PI/2,sign*.178)
    const placard=surface(a,d-sign*.189,25.755,.728,1.461,c=>{
      gradient(c,.728,1.461,'#f6f5ed','#dfdddb')
      lettering(c,'랭스터디카페',.364,.238,.114,.672,'#222326')
      for(let j=0;j<22;j++){
        c.fillStyle=j%7?'#767267':'#b95049';c.fillRect(.072,.368+j*.041,j%7?.478:.58,.013)
      }
      lettering(c,'02.926.3001',.364,1.342,.083,.643,'#2b2929')
    })
    placard.rotation.y=sign>0?0:Math.PI
    placard.rotation.x=-.178*sign
  }
  const smile=surface(14.86,-.549,y+2.56,.83,.85,c=>{
    c.fillStyle='#f8f8f6';c.beginPath();c.arc(.415,.425,.407,0,7);c.fill()
    c.fillStyle='#141519'
    for(let j=0;j<4;j++){
      c.beginPath();c.ellipse(.206+.139*j,.279,.059,.115,(j-1.5)*.3,0,7);c.fill()
    }
    c.strokeStyle='#141519';c.lineWidth=.081;c.beginPath();c.arc(.415,.454,.206,0,Math.PI);c.stroke()
  },.99)
  smile.rotation.y=-Math.PI/2
  box(silver,14.86,-.308,y+2.87,.075,.68,.052)
  e.surface(4.135,-.091,26.72,.385,.321,c=>{
    gradient(c,.385,.321,'#2a3154','#131935')
    lettering(c,'55',.19,.19,.165,.311,'#f4f6fe')
  })
  for(let i=0;i<5;i++){
    const h=28.68+i*.063
    for(let j=0;j<20;j++){
      const t=j/20,q=(j+1)/20
      const z=(r:number)=>h-.23*Math.sin(7*r)+.063*Math.sin(25*r+i)
      const a=z(t),b=z(q)
      e.box(i%2?e.silver:e.dark,4.39*(t+q)/2,-.276-i*.023,(a+b)/2,Math.hypot(.2195,b-a)+.01,.021,.024,Math.atan2(b-a,.2195))
    }
  }
  for(const h of [29.54,29.68,29.73,29.85]){
    box(dark,7.55,-.43,h,15.15,.026,.026,.034)
    s.box(s.dark,10.49,-.277,h,14.78,.029,.026,-.028)
  }
  const blade=surface(14.95,-.77,34.85,1.44,4.75,c=>{
    gradient(c,1.44,4.75,'#172837','#28333b')
    for(const [j,t] of Array.from('식사하세요').entries())lettering(c,t,.72,.366+j*.513,.47,1.16,'#f8df61')
    lettering(c,'2F',.72,2.963,.44,.78,'#d9d5c2')
    lettering(c,'LANG.',.72,3.694,.338,1.3,'#f1edda')
    lettering(c,'STUDY CAFE',.72,4.061,.221,1.32,'#f1edda')
    lettering(c,'3F',.72,4.456,.245,.84,'#f1edda')
  })
  blade.rotation.y=Math.PI/2
  for(const [j,x] of [10.16,11.28,14.829].entries()){
    s.surface(x,-.026,26.24,.96,1.96,c=>{
      gradient(c,.96,1.96,j?'#d0e6e3':'#f5e2db','#eee4d8')
      lettering(c,['육회 · 연어','육회막국수','육회물회'][j],.48,.242,.163,.89,'#2f2822')
      c.fillStyle='#2c3138';c.beginPath();c.arc(.48,.859,.438,0,7);c.fill()
      for(let i=0;i<67;i++){
        const radius=.379*Math.sqrt(s.random()),r=s.random()*6.283
        c.fillStyle=['#b32f2d','#a44e32','#d9824e','#dfad89','#579047'][i%5]
        c.beginPath();c.ellipse(.48+radius*Math.cos(r),.859+radius*Math.sin(r),.064,.032,r,0,7);c.fill()
      }
      lettering(c,'육회바른연어',.48,1.572,.128,.89,'#382621')
      c.fillStyle='#5d5346';c.fillRect(.16,1.759,.66,.022)
    })
  }
  for(let j=0;j<2;j++){
    const u=10.34+j*.424
    box(silver,u,.322,y+1.45,.324,.52,.591)
    box(dark,u,.038,y+1.57,.291,.037,.251)
  }
}
