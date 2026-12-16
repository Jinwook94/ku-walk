import {frontage} from './chamsari-glazing'
import type {Group} from 'three'
import {createRowKit,type RowKit} from './ku-anam138'
import {bays,diningLevel as level,diningSeats,fiveFrame,glassView,mobile,printShop,snack,southFrame,stair,uplus} from './chamsari-five-layout'

function retail(w:RowKit,s:RowKit){
  for(const bay of bays){
    const {left:l,right:r,door,base:y,depth:d}=bay
    const k=bay.south?s:w
    const {box,ivory,dark,lamp,wood,silver,glass,red,gold}=k
    const width=r-l,m=(l+r)/2,h=level-y-.2
    box(ivory,m,d/2,y-.34,width,d,.68)
    box(bay===snack?wood:ivory,m,d-.07,y+h/2,width,.14,h)
    for(const a of [l+.056,r-.056]){
      if(bay!==uplus || a<m)box(ivory,a,d/2,y+h/2,.11,d,h)
      for(let b=1;b<d;b+=2)box(lamp,(a+m)/2,b,y+h-.05,.24,1.12,.06)
    }
    frontage(k,l,r,door,y,25.22)
    for(const [i,[a,b,n,f]] of bay.fixtures.entries()){
      const x=(a+b)/2,z=(n+f)/2
      const table=bay===snack && i>=2
      box(bay===snack?wood:ivory,x,z,y+.364,b-a,f-n,.728)
      box(table?dark:glass,x,z,y+.85,b-a,f-n,.235)
      box(silver,x,z,y+.98,b-a,f-n,.042)
      if(table)continue
      for(let j=0;j<5;j++){
        const px=b-a>f-n?a+(j+.5)*(b-a)/5:x,pz=b-a>f-n?z:n+(j+.5)*(f-n)/5
        if(bay===glassView){
          for(const offset of [-.041,.041])box(dark,px+offset,pz,y+1.058,.071,.061,.057)
          box(gold,px,pz,y+1.075,.044,.021,.012)
        }else if(bay===snack){
          box(i?red:silver,px,pz,y+1.086,.23,.34,.169)
        }else{
          box(dark,px,pz,y+1.12,.119,.06,.24)
          box([silver,red,gold][j%3],px,pz-.033,y+1.12,.102,.01,.2)
        }
      }
    }
    if(bay!==snack){
      k.surface(l+.84,-.018,y+1.21,1.18,1.62,c=>{
        k.gradient(c,1.18,1.62,'#eae9ef','#8eb3cc')
        k.lettering(c,bay===mobile?'이벤트':bay===glassView?'ACUVUE':'U+ 유독',.59,.235,.23,1,'#202638')
        for(let j=0;j<3;j++){
          c.fillStyle=['#412c43','#e0c1b0','#26384d'][j];c.fillRect(.14+j*.31,.5,.27,.66)
        }
        k.lettering(c,bay===glassView?'GLASS VIEW':'안암점',.59,1.407,.21,1,'#fff')
      })
    }
  }
  frontage(s,.05,5.58,0,uplus.base,25.22)
  const {box,surface,lettering,gradient,ivory,dark,grey}=w
  box(ivory,3.55,.03,25.82,7.1,.47,1.2)
  surface(3.55,-.213,25.82,7.1,1.2,c=>{
    gradient(c,7.1,1.2,'#b4b3bb','#e2dfe0')
    c.fillStyle='#cd3729';c.fillRect(.23,.26,1.14,.5)
    lettering(c,'SK telecom',.8,.51,.17,1,'#fff')
    lettering(c,'T',3.54,.59,1.15,1.36,'#344ba5')
    lettering(c,'T WORLD  안암점',6.19,1,.15,1.5,'#202530')
  })
  box(grey,10.85,2.8,24.46,2.17,5.6,3.6)
  box(w.paint('#b9afce'),10.86,-.032,24,2.02,.09,2.42)
  for(const [i,u] of [7.28,9.54].entries()){
    box(i?dark:w.gold,u,-.045,24.03,.38,.23,2.38)
    surface(u,-.17,24.03,.358,2.36,c=>{
      gradient(c,.358,2.36,i?'#142725':'#ffd436',i?'#394326':'#e3a70e')
      Array.from(i?'아프리카헤어':'김밥천국').forEach((v,j)=>lettering(c,v,.179,.32+j*.34,.267,.33,i?'#fce585':'#4c2d18'))
    })
  }
  surface(2.56,-.03,23.67,2.05,1.08,c=>{
    gradient(c,2.05,1.08,'#234068','#16334a')
    for(let j=0;j<3;j++){
      c.fillStyle='#e3e7df';c.fillRect(.04+j*.68,.13,.6,.89)
      lettering(c,['SKT','T','5G'][j],.34+j*.68,.38,.23,.54,'#ac2638')
      for(let n=0;n<4;n++){c.fillStyle=n%2?'#26567e':'#6f84a4';c.fillRect(.08+j*.68,.59+n*.095,.51,.034)}
    }
  })
  box(dark,9.48,-.06,25.82,4.8,.4,1.21)
  surface(9.48,-.27,25.82,4.8,1.21,c=>{
    c.fillStyle='#da5423';c.fillRect(0,0,4.8,1.21)
    c.fillStyle='#f6ce25';c.fillRect(0,.89,3.41,.32)
    lettering(c,'김밥천국',1.48,.45,.71,2.64,'#202234')
    lettering(c,'02) 926 - 0065  안암점',1.7,1.05,.235,3.17,'#13141b')
    c.fillStyle='#127478';c.fillRect(3.41,0,1.39,1.21)
    lettering(c,'✚',4.1,.42,.47,.8,'#e0c286')
    lettering(c,'임종남치과',4.1,.94,.233,1.3,'#ffd079')
  })
  for(const [k,l,r] of [[w,11.9,17.5],[s,0,5.62]] as const){
    const m=(l+r)/2
    k.box(k.ivory,m,.02,25.82,r-l,.38,1.2)
    for(const a of [l+.28,r-.28])k.box(k.ivory,a,.02,23.88,.56,.35,2.68)
    k.surface(m,-.19,25.82,r-l,1.2,c=>{
      gradient(c,r-l,1.2,'#c7bdbc','#958b89')
      lettering(c,'U⁺',(r-l)/2,.63,.94,2,'#ba005a')
    })
  }
  s.box(s.slate,12.11,.01,25.82,12.98,.32,1.2)
  s.surface(8.95,-.17,25.82,6.65,1.19,c=>{
    gradient(c,6.65,1.19,'#4d4b50','#868182')
    lettering(c,'⚯',.8,.56,1.07,1.45,'#ebd7b5')
    lettering(c,'GLASS VIEW',3.95,.58,.72,4.94,'#ead4b4')
  })
  s.surface(15.43,-.17,25.82,6.27,1.19,c=>{
    gradient(c,6.27,1.19,'#eae7dc','#aba59e')
    lettering(c,'명품떡볶이',1.18,.53,.33,2.17,'#352c2a')
    lettering(c,'청 년 다 방',3.45,.58,.59,2.24,'#302728')
    lettering(c,'통큰커피',5.41,.53,.32,1.61,'#302728')
  })
  s.surface(14.39,-.052,24.24,3.92,1.04,c=>{
    gradient(c,3.92,1.04,'#201d23','#3f3330')
    for(let j=0;j<5;j++){
      c.fillStyle='#cbbda7';c.fillRect(.06+j*.781,.06,.66,.91)
      c.fillStyle='#a2341f';c.beginPath();c.arc(.39+j*.781,.58,.26,0,7);c.fill()
      lettering(c,'청년다방',.39+j*.781,.17,.13,.58,'#3c2b22')
    }
  })
  s.box(s.grey,12.1,-.29,25.17,12.97,.79,.14)
  s.box(s.wall,14.37,.02,23.08,4.14,.24,.92)
  s.box(s.dark,14.37,-.12,23.62,4.14,.41,.16)
}

function printer(k:RowKit){
  const {box,ivory,dark,silver,lamp,surface,lettering,red}=k
  const y=printShop.base
  box(silver,-2.725,3.9,y-.3,5.45,7.8,.6)
  for(const a of [-5.39,-.06])box(ivory,a,3.9,y+1.44,.12,7.8,2.88)
  box(ivory,-2.72,7.72,y+1.44,5.42,.16,2.88)
  box(dark,-2.72,3.9,y+3.5,5.45,7.8,1.4)
  frontage(k,-5.31,-.13,-1.105,y,y+2.8)
  for(let i=0;i<4;i++){
    box(ivory,-4.51,1.32+i*1.27,y+.62,1.39,1.08,1.24)
    box(dark,-4.51,1.32+i*1.27,y+1.26,1.35,1.02,.09)
    box(lamp,-2.41,1.12+i*1.72,y+2.74,1.91,.19,.05)
  }
  box(silver,-1.94,6.76,y+.59,2.93,1.23,1.18)
  box(red,-.19,.06,y+1.41,.29,.21,2.82)
  for(let j=0;j<38;j++)box(j%2?ivory:dark,-5.39+.144*j,-.49,y+2.64,.144,1.06,.095)
  surface(-2.74,-.023,y+3.55,5.3,1.24,c=>{
    k.gradient(c,5.3,1.24,'#dcae17','#f2d433')
    lettering(c,'☼',.51,.61,.68,.78,'#342f27')
    lettering(c,'밤새출력',2.63,.63,.847,3.35,'#201f1d')
    c.fillStyle='#be2020';c.beginPath();c.arc(4.78,.63,.37,0,7);c.fill()
    lettering(c,'24',4.78,.63,.41,.58,'#fff')
  })
  surface(-3.58,-.031,y+.51,3.44,.89,c=>{
    k.gradient(c,3.44,.89,'#f7dc70','#cbac4c')
    for(const [j,v] of ['흑백','컬러','365일'].entries()){
      lettering(c,v,.57+j*1.14,.22,.26,1,'#231e1b')
      lettering(c,['35원','120원','24시간'][j],.57+j*1.14,.61,.38,1.04,'#af1719')
    }
  })
}

function restaurant(k:RowKit){
  const {box,wood,ivory,dark,silver,lamp,wall}=k
  const {left:l,right:r,base,start,count,run,rise}=stair
  box(wall,(l+r)/2,start/2,base-.26,r-l,start,.52)
  for(let i=0;i<count;i++){
    const d=start+run*(i+.5),h=(i+1)*rise
    box(dark,(l+r)/2,d,base+h/2,r-l,run,h)
    box(silver,(l+r)/2,d-run/2+.014,base+h-.012,r-l,.028,.024)
  }
  box(wall,(l+r)/2,1.41,level-.105,r-l,2.82,.21)
  for(const a of [l,r]){
    box(wall,a,3.3,base+1.83,.2,6.56,3.98)
    box(wood,a,3.3,level+.55,.2,6.56,1.1)
    for(let i=0;i<count;i++)box(silver,a+(a===l?.14:-.14),start+run*(i+.5),base+(i+1)*rise+.81,.061,run,.056)
  }
  const end=start+run*count
  for(const [a,b,d] of [[0,l,0],[r,17.5,0],[l,r,end]])
    box(wood,(a+b)/2,(18.6+d)/2,level-.105,b-a,18.6-d,.21)
  box(wall,8.75,8.72,level+1.48,17.5,.15,2.96)
  box(ivory,.08,4.34,level+1.48,.16,8.68,2.96)
  box(ivory,13.64,13.7,level+1.48,7.72,9.8,2.96)
  box(wall,3.5,13.7,24.54,7,9.8,3.86)
  box(wall,8.76,13.69,24.54,3.52,9.78,3.86)
  for(const {u,d} of diningSeats){
    box(wood,u,d,level+.75,1.51,.75,.08)
    box(dark,u,d,level+.36,.39,.32,.72)
    for(const a of [-.49,.49])box(wood,u,d+a,level+.23,1.41,.23,.46)
    box(silver,u,d,level+.803,.37,.36,.024)
    box(lamp,u,d,level+2.84,.82,.25,.07)
  }
}

function upper(k:RowKit,south:boolean){
  const {box,surface,lettering,gradient,random,glass,dark,silver,wood,leaf,f}=k
  const w=south?18.6:17.5,m=w/2,b=south?5.62:8.2
  const trim=k.paint('#a4574d')
  box(trim,m,.08,level+.18,w,.2,.36)
  box(trim,m,.08,29.26,w,.2,.33)
  for(const [l,r] of [[0,b],[b,w]]){
    const opening=south?l===0:l!==0,n=Math.ceil((r-l)/1.62),bay=(r-l)/n
    const metal=opening?trim:dark
    for(let j=0;j<n;j++){
      const u=l+bay*(j+.5)
      box(metal,u-bay/2,.011,27.94,.092,.21,2.38)
      if(opening && (j===0||j===n-1)){
        const dir=j===0?1:-1
        for(const y of [26.98,29])f.box(trim,u-dir*bay*.315,y,.49,bay*.78,.064,.07,-dir*1.08)
        f.box(glass,u-dir*bay*.315,27.99,.49,bay*.78,2,.016,-dir*1.08)
        box(trim,u-dir*bay*.13,-.99,27.99,.068,.069,2.07)
      }else{
        box(glass,u,.08,27.94,bay,.02,2.34)
        if(!opening)box(metal,u,.04,27.31,bay,.08,.052)
      }
      if(opening){
        box(wood,u,.33,27.01,.34,.32,.35)
        for(let i=-2;i<=2;i++)box(leaf,u+i*.065,.33,27.32+random()*.14,.084,.14,.44,i*.31)
      }
    }
  }
  if(!south)surface(3.84,.044,27.94,1.77,1.68,c=>{
    gradient(c,1.77,1.68,'#163a36','#23392d')
    for(const [i,t] of ['EAT','DRINK','PLAY'].entries())lettering(c,t,.9,.43+.41*i,.38,1.53,'#c8d2c5')
  })
  box(dark,m,-.03,29.92,w,.37,1.36)
  surface(m,-.23,29.92,w,1.34,c=>{
    const span=south?5.62:w
    gradient(c,w,1.34,'#f1dc84','#d9ba48')
    if(!south){
      lettering(c,'30년 전통',1.74,.45,.43,3,'#bb333c')
      lettering(c,'한방토종순대',1.74,.98,.4,3.1,'#b93e41')
      lettering(c,'KBS,MBC,SBS 전국방영',15.41,.45,.34,3.8,'#25252b')
      lettering(c,'02.966.5609',15.41,.96,.4,3.3,'#272938')
    }
    lettering(c,'병 천',span*.32,.69,.94,span*.31,'#a82630')
    lettering(c,'토 종 순 대',span*(south?.664:.604),.69,.93,span*(south?.4:.314),'#18243c')
    if(south){
      c.fillStyle='#2695a7';c.fillRect(b,0,w-b,1.34)
      lettering(c,'임 종 남 치 과 의 원',12.12,.54,.83,11.9,'#f8faff')
      lettering(c,'Dr. Lim’s Dental Clinic',12.12,1.11,.33,8,'#ecf5ed')
    }
  },1,1,135)
  surface(m,-.014,32.32,w,3.46,c=>{
    gradient(c,w,3.46,'#795243','#9b6e58')
    for(let i=0;i<31;i++)for(let j=0;j<88;j++){
      c.fillStyle=random()>.5?'#f8be8e39':'#311e2255'
      c.fillRect(j*.22-i%2*.11,i*.113,.208,.104)
    }
  },1,1,84)
  for(let i=0;i<4;i++){
    const u=(i+.5)*w/4,a=w/4-.4
    box(dark,u,-.055,31.61,a,.12,1.83)
    surface(u,-.124,31.65,a-.12,1.56,c=>{
      gradient(c,a,1.56,south?'#ced9e3':'#526370',south?'#f1eada':'#212635')
      c.fillStyle=i%2?'#205193':'#c52b3b'
      c.beginPath();c.arc(a/2,.71,.54,0,7);c.fill()
      lettering(c,'뉴코리아'[i],a/2,.72,.54,.84,'#fff')
      if(!south)lettering(c,'BILLIARD CLUB',a/2,1.415,.207,2.88,'#f3bbb2')
    },1,1,125)
    box(silver,u-a*.3,-.14,31.62,.049,.04,1.75)
  }
  if(south){
    surface(9.3,-.16,33.21,11,.97,c=>{
      lettering(c,'뉴 코 리 아',2.47,.51,.77,4.8,'#4575bf')
      for(let i=0;i<5;i++){
        c.fillStyle=i%2?'#2c5796':'#c85754';c.beginPath();c.arc(5.58+1.11*i,.5,.46,0,7);c.fill()
      }
    },.99)
    surface(8.73,1.17,36.59,12,1.12,c=>{
      for(let j=0;j<6;j++){
        c.fillStyle='#474544';c.fillRect(j*2,0,1.6,1.12)
        lettering(c,'아프리카헤어'[j],j*2+.8,.61,.93,1.35,'#efe2bf')
      }
    },.99)
  }
  for(let j=0;j<4;j++){
    const a=2.53+j*(w-4.8)/3
    box(silver,a,1.15,35.07,1.76,.09,1.15)
    for(const t of [-.41,.41])box(dark,a+t,1.09,35.07,.76,.05,1.04)
  }
}

export function addFiveRow(world:Group){
  const w=createRowKit(world,fiveFrame),s=createRowKit(world,southFrame)
  w.g.name='참살이길 · 밤새출력과 병천토종순대'
  s.g.name='안암로 · 글라스뷰와 청년다방'
  printer(w)
  retail(w,s)
  restaurant(w)
  w.box(w.paint('#784e40'),8.75,9.3,31.76,17.5,18.6,4.58)
  w.box(w.ivory,8.75,9.3,35.71,15.1,16.2,3.32)
  upper(w,false)
  upper(s,true)
  for(const k of [w,s])k.f.attach(k.g)
  return {dispose(){for(const k of [w,s]){world.remove(k.g);for(const r of k.resources)r.dispose()}}}
}
