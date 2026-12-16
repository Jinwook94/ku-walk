import {battingCage,snackVan} from './ku-natural-batting'
import {Group} from 'three'
import {createRowKit,type RowKit} from './ku-anam138'
import {boundaries,infillLots,servicePoles,type Lot} from './chamsari-infill-layout'
import type {Geography} from './geo'

function fascia(k:RowKit,s:string,u:number,y:number,w:number,h:number,bg:string,fg:string,d=-.22){
  if(!s)return
  k.box(k.slate,u,d+.095,y,w,.18,h)
  k.surface(u,d,y,w,h,c=>{
    const a=w,b=h
    k.gradient(c,a,b,bg,bg)
    c.fillStyle='#ffffff42'
    c.fillRect(0,0,a,b*.045)
    if(s==='McDonald’s'){
      c.strokeStyle=fg
      c.lineWidth=b*.1
      c.beginPath()
      for(const x of [.12,.12+b*.34/a]){
        c.moveTo(a*x,b*.85)
        c.bezierCurveTo(a*x,b*-.06,a*x+b*.34,b*-.06,a*x+b*.34,b*.85)
      }
      c.stroke()
      k.lettering(c,s,a*.57,b*.51,b*.64,a*.62,'#ffffff')
    }else if(s==='대빵오락실'){
      c.fillStyle='#242225'
      c.fillRect(.24*a,b*.08,a*.52,b*.84)
      k.lettering(c,'대빵',a*.38,b*.48,b*.67,a*.19,'#ffcf00')
      k.lettering(c,'오락실',a*.59,b*.48,b*.63,a*.245,'#fff')
    }else{
      if(s.startsWith('CACTI')){
        for(let i=0;i<20;i++){
          c.fillStyle=['#faca72','#6fc9de','#eb87c6'][i%3]
          c.beginPath()
          c.arc(a*(i+.5)/20,b*(i%2),b*.24,0,Math.PI*2)
          c.fill()
        }
      }
      k.lettering(c,s,a/2,b*.51,b*.64,a*.9,fg,s==='OLIVE YOUNG')
    }
  },1,1,88)
}

function shopfront(k:RowKit,l:Lot){
  const {box,dark,silver,lamp,ivory,wood,glass}=k
  const {frame:{width:w},door,base:y,lobby,skin,levels,accent,ink}=l
  const mullion=skin==='brick'?wood:skin==='stone'?silver:dark
  box(ivory,w/2,lobby/2,y-.14,w,lobby,.28)
  box(dark,w/2,lobby/2,y+2.84,w,lobby,.16)
  box(k.slate,w/2,lobby,y+1.4,w,.15,2.8)
  const spans=door?[[.08,door-.74],[door+.74,w-.08]]:[[.08,w-.08]]
  for(const [a,b] of spans){
    const count=Math.max(1,Math.round((b-a)/1.43))
    for(let i=0;i<=count;i++){
      const u=a+i*(b-a)/count
      box(mullion,u,.01,y+1.39,.073,.12,2.78)
      if(i===count)continue
      const center=u+(b-a)/count/2
      box(glass,center,.032,y+1.45,(b-a)/count-.07,.025,2.52)
      box(mullion,center,.012,y+.11,(b-a)/count,.12,.22)
      box(door?lamp:silver,center,.82,y+2.71,.54,.14,.06)
    }
  }
  if(door){
    box(glass,door,0,y+2.53,1.44,.03,.42)
    box(mullion,door,0,y+2.3,1.5,.1,.085)
    box(glass,door+.68,.62,y+1.13,.038,1.24,2.22)
    box(mullion,door+.68,1.23,y+1.13,.05,.05,2.24)
    box(silver,door+.6,1.09,y+1.08,.04,.04,.57)
  }
  for(const [a,b] of door?[[.2,door-1.13],[door+1.13,w-.2]]:[[.17,w-.17]]){
    if(b-a<.5)continue
    // Keep all furniture in the two solid strips of the lobby plan.
    const title=levels[0]
    if(title==='대빵오락실'||title==='CACTI GACHA SHOP'){
      const capsule=title==='CACTI GACHA SHOP'
      const rim=k.paint(capsule?'#f274b3':'#77358f')
      const count=Math.max(1,Math.floor((b-a)/(capsule?.74:1.13)))
      const pitch=(b-a)/count
      for(let i=0;i<count;i++){
        const u=a+(i+.5)*pitch
        box(ivory,u,2.14,y+1.06,pitch-.05,.77,2.12)
        box(rim,u,1.72,y+1.13,pitch-.075,.09,1.86)
        box(lamp,u,1.66,y+2.02,pitch-.085,.06,.13)
        for(let j=0;j<(capsule?2:1);j++){
          const mid=capsule?.73+.89*j:1.4
          box(capsule?ivory:dark,u,1.65,y+mid,pitch-.14,.063,capsule?.53:.94)
          for(let m=-1;m<=1;m++){
            box([k.red,k.gold,k.leaf,ivory][(i+j+m+1)%4],u+m*pitch*.21,1.57,
              y+mid-(capsule?.06:.28)+.055*(m===0?1:0),pitch*.19,.13,.15)
          }
          box(dark,u,1.6,y+mid-(capsule?.32:.56),pitch-.16,.2,.105)
          box(lamp,u,1.49,y+mid-(capsule?.32:.56),.115,.02,.066)
        }
        if(!capsule)box(silver,u,1.59,y+1.69,.043,.06,.37)
      }
    }else if(title==='OLIVE YOUNG'){
      box(silver,(a+b)/2,1.88,y+.47,b-a,.8,.94)
      const count=Math.floor((b-a)/.59)
      for(let j=0;j<3;j++){
        box(ivory,(a+b)/2,1.88,y+.95+.37*j,b-a,.75,.047)
        for(let i=0;i<count;i++)box([k.red,k.gold,ivory,k.leaf][(j+i)%4],a+.3+i*.59,1.69,y+1.1+.37*j,.34,.21,.26)
      }
    }else{
      if(title==='McDonald’s'||title==='KUMA KITCHEN'||title==='Waffle Alley'){
        for(let u=a+.92;u<b-.84;u+=2.16){
          box(wood,u,2.16,y+.78,1.03,.86,.083)
          box(dark,u,2.16,y+.38,.14,.15,.76)
          for(const dir of [-1,1]){
            box(dark,u+.65*dir,2.18,y+.25,.4,.46,.5)
            box(title==='McDonald’s'?k.gold:wood,u+.82*dir,2.18,y+.72,.067,.46,.54)
          }
          box(ivory,u,1.92,y+.97,.215,.04,.3)
        }
        for(let u=a+.72;u<b-.63;u+=1.46){
          box(lamp,u,3.94,y+1.95,1.29,.08,.74)
          box(k.red,u,3.88,y+2.21,1.29,.045,.13)
          box(wood,u,3.88,y+1.87,.68,.043,.29)
        }
      }else box(wood,(a+b)/2,1.88,y+.47,b-a,.8,.94)
      for(let i=a+.5;i<b;i+=1.7){
        box(lamp,i,1.89,y+2.19,.38,.38,.19)
        box(dark,i,1.89,y+2.48,.033,.033,.48)
      }
    }
  }
  if(levels[0]==='Waffle Alley'){
    // The stone entrance and numbered jamb at the east end of the deck.
    for(let i=0;i<3;i++)box(ivory,17.68,-.19-i*.29,y-.08-i*.1,3.32,.29,.14)
    for(const u of [16.1,19.22])box(silver,u,-.17,y+1.82,.29,.38,3.66)
    box(ivory,17.68,-.5,y+3.19,3.41,1,.21)
    fascia(k,'58-5',19.2,y+1.84,.4,.22,'#33496a','#ffffff',-.39)
    box(silver,18.73,-.17,y+1.14,.71,.34,2.28)
    k.surface(18.73,-.352,y+1.16,.65,2.13,c=>{
      k.gradient(c,.65,2.13,'#187283','#234862')
      k.lettering(c,'STUDY CAFE',.325,.29,.083,.56,'#fff8eb')
      for(let j=0;j<3;j++){
        const top=.42+j*.54
        c.fillStyle=['#b688ba','#91658d','#a7b3c4'][j];c.fillRect(.04,top,.57,.49)
        c.fillStyle='#f2d9ed';c.fillRect(.06,top+.04,.53,.045)
        for(let i=0;i<4;i++)c.fillRect(.075+i*.13,top+.24,.11,.11)
      }
    })
    box(dark,16.23,-.66,y+2.39,.06,1.12,.07)
    const blade=k.surface(16.22,-.99,y+2.04,.66,.66,c=>{
      c.fillStyle='#263877';c.beginPath();c.arc(.33,.33,.325,0,Math.PI*2);c.fill()
      k.lettering(c,'Waffle Alley',.33,.33,.104,.59,'#faf7ef')
    },.99)
    blade.rotation.y=Math.PI/2
    // The west return carries a compressor above the recessed entrance.
    box(ivory,-.52,.95,y+4.93,1.04,1.37,.83)
    for(let j=0;j<9;j++)box(dark,-1.05,.95,y+4.61+j*.078,.028,1.21,.031)
    for(const d of [.18,1.72]){
      box(silver,-.62,d,y+4.46,1.35,.077,.084)
      box(silver,-1.25,d,y+5.06,.06,.06,1.26)
      box(silver,-.62,d,y+5.68,1.35,.067,.067)
    }
    box(silver,-1.25,.95,y+5.68,.06,1.62,.07)
    box(k.paint('#266359'),8,-.27,y+8.58,15.86,.14,1.31)
    const roof=k.paint('#565653')
    for(let j=0;j<7;j++){
      box(roof,8,-.15-j*.105,y+3.96-j*.177,16,.26,.21)
      box(dark,8,-.29-j*.105,y+3.88-j*.177,16,.042,.036)
    }
    fascia(k,levels[0],8,y+3.39,11,.76,accent,ink,-.99)
    box(k.wood,8,-.55,y-.055,16,1.1,.12)
    for(let i=0;i<=12;i++)box(dark,.25+i*1.29,-.99,y+.47,.055,.055,.94)
    for(const h of [.31,.93])box(dark,8,-.99,y+h,15.58,.053,.05)
    return
  }
  fascia(k,levels[0],w/2,y+3.31,w-.16,.94,accent,ink)
}

function serviceFace(k:RowKit,l:Lot){
  const {box,dark,grey,silver,ivory}=k
  const {base:y,frame:{width:w},levels,skin,finish}=l
  const facade=k.paint(finish),closed=levels[1]?.includes('한의원')
  box(facade,w/2,.13,y+1.45,w,.26,2.9)
  const entry=closed?w/2:w*.32
  if(closed){
    box(dark,entry,-.04,y+1.4,w-.42,.1,2.8)
    for(let j=0;j<11;j++)box(j===3?k.gold:silver,entry,-.12,y+.12+j*.248,w-.53,.085,.24)
    box(k.gold,w-.31,-.21,y+1.41,.136,.16,2.82)
    return
  }
  box(dark,entry,-.027,y+1.14,1.63,.086,2.28)
  for(const s of [-1,1]){
    box(silver,entry+.39*s,-.083,y+1.13,.745,.045,2.19)
    box(k.slate,entry+.39*s,-.112,y+1.48,.622,.042,1.21)
    box(ivory,entry+.1*s,-.167,y+1.07,.036,.056,.43)
  }
  box(skin==='brick'?k.green:grey,entry,-.42,y+2.46,2.13,.96,.193)
  for(let u=entry+2;u<w-.71;u+=2.35){
    box(dark,u,-.045,y+1.73,1.29,.1,.91)
    for(let i=-3;i<=3;i++)box(silver,u+i*.177,-.129,y+1.73,.038,.071,.97)
  }
  for(let i=0;i<Math.min(5,Math.floor(w/4));i++){
    const u=w-1.04-1.42*i
    box(ivory,u,-.26,y+3.31,1.13,.5,.71)
    box(grey,u,-.53,y+3.31,.94,.04,.57)
    for(let j=-3;j<=3;j++)box(silver,u,-.56,y+3.31+j*.074,.97,.028,.024)
  }
  box(grey,w-.31,-.086,y+l.height*.5,.085,.11,l.height)
}

function trim(k:RowKit,l:Lot){
  const {box,dark,ivory,silver}=k
  const {base:y,frame:{width:w},skin,levels,depth:d}=l
  const title=levels[0]
  if(skin==='brick'){
    for(let i=1;i<l.height/.24;i++)box(k.slate,w/2,-.005,y+.24*i,w,.016,.012)
    for(const x of [.22,w-.22])box(silver,x,-.12,y+l.height/2,.059,.078,l.height)
  }
  if(title==='골목집'||title==='돼야지'||title==='박군'||title==='막걸리'){
    const cloth=title==='골목집'?ivory:k.paint(title==='막걸리'?'#984520':'#805246')
    for(let j=0;j<8;j++)box(cloth,w/2,-.16-j*.107,y+2.89-j*.056,w-.18,.117,.083)
    for(let i=.18;i<w-.1;i+=.28)box(cloth,i,-.954,y+2.41,.256,.105,.16)
  }
  if(title.startsWith('IZAKAYA')){
    for(const s of [-1,1])box(dark,w*(.5+s*.241),-.44,y+4.23,w*.517,.82,.178,s*-.324)
    for(let u=.27;u<w;u+=.38)box(k.wood,u,-.278,y+2.77,.15,.44,.15)
  }
  if(title==='McDonald’s'){
    box(dark,.01,d/2,y+3.64,.24,d,1.47)
    for(let j=0;j<6;j++){
      const t=1.28+j*2.32
      box(dark,0,t,y+2,.18,2.3,3.4)
      box(k.slate,-.104,t,y+1.96,.052,2.15,2.41)
      box(dark,-.13,t,y+1.96,.06,.065,2.43)
    }
    const emblem= k.surface(-.16,4.29,y+3.76,2.12,1.47,c=>{
      k.lettering(c,'M',1.06,.735,1.39,1.46,'#ffca09')
    },1,1,96)
    emblem.rotation.y=-Math.PI/2
  }
  if(title==='대빵오락실'||title==='CACTI GACHA SHOP'){
    if(title==='CACTI GACHA SHOP'){
      const pink=k.paint('#e15a95')
      for(const u of [.27,l.door-.99,l.door+.99,w-.27]){
        box(pink,u,-.093,y+1.4,.46,.225,2.8)
        for(let j=0;j<4;j++)box([ivory,k.gold,k.green,silver][j],u,-.22,y+.44+.64*j,.26,.04,.27)
      }
    }
    const bg=title==='대빵오락실'?'#a1252b':'#d12446'
    fascia(k,title==='대빵오락실'?'히어로 보드게임카페   5F':'NEW TREND  PC',1.76,y+4.07,3.28,1.61,bg,'#ffffff',-.36)
  }
}

function rearDetails(k:RowKit,l:Lot){
  const {name,base:y,frame:{width:w},height:h}=l
  const {box,silver,grey,dark}=k
  if(name.endsWith('안암어울림센터')){
    const red=k.paint('#a12a31')
    fascia(k,'안암어울림센터',w*.64,y+3.74,w*.65,.68,'#a6252e','#ffffff',-.47)
    box(dark,w/2,-.16,y+1.36,w-.21,.17,2.72)
    for(const u of [.39,w/2,w-.39])k.round(k.ivory,u,-.39,y+1.37,.272,2.74)
    for(let n=0;n<3;n++){
      const fy=y+3.03+n*3.28
      box(red,w/2,-.33,fy,w,.64,.31)
      k.round(red,1.04,-.26,fy+.24,1.02,.78)
      k.round(k.ivory,1.04,-.26,fy+1.88,.31,2.52)
    }
  }
  if(name.includes('이면')){
    const wall=name.includes('북')?k.slate:k.wall
    box(wall,w/2,-.091,y+.766,w,.18,1.532)
    box(silver,w/2,-.22,y+1.55,w,.24,.09)
    if(name.endsWith('5')||name.endsWith('북1')){
      for(let j=0;j<13;j++)box(j===3?k.gold:j===7?k.red:silver,w/2,-.264,y+.1+.197*j,w-.25,.124,.195)
    }
    for(const n of [0,1])box(grey,w/2,-.238,y+3.83+.19*n,w,.084,.084)
  }
  if(!l.parking&&(name.includes('차고')||name.includes('셔터'))){
    for(let j=0;j<15;j++)box(j%3===0?grey:silver,w*.59,-.196,y+.091+j*.178,w*.68,.086,.174)
    box(dark,w*.59,-.255,y+2.75,w*.7,.34,.17)
  }
  if(name.includes('황벽돌')||name.includes('창살')){
    for(let fy=y+4.06;fy<y+h-1;fy+=3.28){
      const count=Math.round(w/3.12)
      for(let j=0;j<count;j++){
        const u=(j+.5)*w/count
        for(let n=-3;n<=3;n++)box(dark,u+n*.244,-.27,fy+.77,.046,.07,.82)
        box(dark,u,-.27,fy+1.2,1.68,.076,.065)
      }
    }
  }
  if(name.includes('종단 창')||name.includes('공동현관')){
    box(silver,w*.78,-.21,y+h/2,1.91,.39,h)
    for(let n=0;n<l.levels.length;n++)box(k.green,w*.78,-.44,y+1.95+n*3.28,1.6,.115,3.17)
  }
  if(name.includes('동측 계단')){
    for(let i=0;i<16;i++){
      box(silver,1.41+i*.263,-.526,y+.2*i+.1,.27,.94,.18)
      if(i%3===0)box(dark,1.41+i*.263,-.98,y+.2*i+.6,.05,.05,.96)
    }
    box(dark,3.38,-.98,y+2.57,5.3,.065,.061,.65)
  }
}

function parkingBay(k:RowKit,l:Lot,geo:Geography){
  const {box,dark,silver,ivory}=k
  const {base:y,frame:{width:w},lobby:d,point,pier}=l
  const concrete=k.paint('#a59d92'),shade=k.paint('#514e49')
  box(concrete,pier/2,d/2,y+1.4,pier,d,2.8)
  box(concrete,w-.36,d/2,y+1.4,.72,d,2.8)
  box(dark,1,-.04,y+1.17,1.39,.13,2.33)
  box(k.slate,1,-.12,y+1.25,1.18,.05,1.97)
  box(silver,1.49,-.19,y+1.15,.044,.08,.52)
  box(k.paint('#787472'),w/2+.64,d/2,y+.002,w-2.72,d,.004)
  box(shade,w/2,d-.04,y+1.36,w-.28,.1,2.72)
  box(shade,w/2,d/2,y+2.76,w,d,.09)
  box(ivory,w/2,-.13,y+2.87,w+.1,.36,.24)
  if(l.name.endsWith('22길 필로티')){
    // Window pair and recessed letter boxes visible from the downhill approach.
    for(const u of [w-5.2,w-2.9]){
      box(dark,u,d-.11,y+1.63,1.86,.09,1.28)
      box(k.slate,u,d-.17,y+1.63,1.72,.04,1.14)
      box(dark,u,d-.21,y+1.63,.047,.06,1.18)
      box(silver,u,d-.21,y+.98,1.98,.25,.076)
    }
    for(let i=0;i<3;i++)for(let j=0;j<5;j++){
      box(dark,w-.78,1.1+i*.37,y+.87+j*.17,.12,.35,.159)
      box(silver,w-.85,1.1+i*.37,y+.91+j*.17,.035,.28,.025)
    }
    for(let j=1;j<7;j++)box(shade,w/2+.65,j*.6,y+.004,w-2.74,.014,.008)
  }
  for(let u=pier+.43;u<w-1.72;u+=2.47){
    box(ivory,u,d/2,y+.013,.065,d,.024)
    box(dark,u+1,d-.62,y+.081,1.33,.16,.16)
    box(k.gold,u+1,d-.62,y+.165,.57,.17,.024)
    box(ivory,u+.64,d*.54,y+2.67,.86,.14,.08)
  }
  for(const u of [pier+.04,w-.76]){
    for(let j=0;j<6;j++)box(j%2?dark:k.gold,u,.18,y+.22+j*.14,.13,.38,.14)
  }
  // Sample each end of the sloping driveway where it meets the street.
  const n=Math.ceil((w-pier)/.55),dw=(w-pier)/n
  for(let j=0;j<n;j++){
    const u=pier+(j+.5)*dw,street=geo.meshHeight(...point(u,-1.48))+.18
    const slope=Math.atan2(y-street,1.48)
    k.f.box(concrete,u,(y+street)/2-.055,.74,Math.hypot(1.48,y-street)+.04,.11,dw+.002,Math.PI/2,slope)
    box(concrete,u,-.048,y-.52,dw,.1,1)
  }
  const rise=y-geo.meshHeight(...point(1,-1))-.16
  for(let i=0;i<3;i++)box(silver,1,-.17-i*.29,y-.33-rise*i/3,1.86,.3,.66)
}

function draw(k:RowKit,l:Lot,geo:Geography){
  const {box,dark,silver,ivory}=k
  const {base:y,frame:{width:w},height:h,depth:d,finish,levels,skin,point}=l
  const wall=k.paint(finish),pane=k.paint(skin==='glass'?'#37546b':skin==='brick'?'#4f4942':'#4e6063')
  const low=Math.min(y-1,...[0,w].flatMap(u=>[0,d].map(t=>geo.meshHeight(...point(u,t))-.36)))
  box(wall,w/2,d/2,(low+y)/2,w,d,y-low)
  box(wall,w/2,d/2,y+h/2+1.39,w,d,h-2.78)
  box(wall,w/2,(l.lobby+d)/2,y+1.4,w,d-l.lobby,2.8)
  box(silver,w/2,d/2,y+h,w+.21,d+.21,.17)
  box(wall,w*.57,d*.55,y+h+.85,w*.32,d*.37,1.7)
  for(const side of [0,1]){
    box(wall,side?w-.064:.064,d/2,y+1.4,.128,d,2.8)
    for(let n=1;n<levels.length;n++){
      const fy=y+4.06+3.28*(n-1)
      for(let t=1.48;t<d-.8;t+=3.25){
        const x=side?w+.035:-.035
        box(dark,x,t,fy+1.61,.09,1.57,1.69)
        box(pane,x+(side?.055:-.055),t,fy+1.61,.035,1.42,1.54)
        box(silver,x,t,fy+.75,.33,1.74,.094)
      }
      box(pane,w*(side?.72:.28),d+.04,fy+1.61,w*.28,.08,1.61)
    }
  }
  if(l.name.endsWith('22길 벽돌 주택')){
    box(silver,w/2,-.42,y+3.87,w+.2,.94,.25)
    box(k.grey,w/2,-.34,y+h,w+.5,.88,.24)
    for(let i=0;i<26;i++)box(dark,w/2,-.36,y+4.16+i*.107,w,.03,.022)
    for(let u=.18;u<w;u+=.72)box(silver,u,-.35,y+5.5,.04,.05,2.85)
  }
  if(l.name.endsWith('22길 남측 현관')){
    const tile=k.paint('#bfbab6')
    box(tile,2.95,-.11,y+1.42,1.9,.28,2.96)
    box(dark,2.95,-.27,y+2.22,1.32,.07,.53)
    box(k.slate,2.95,-.32,y+2.22,1.16,.04,.39)
    box(tile,2.95,-.38,y+1.93,1.48,.31,.07)
    box(dark,4.16,-.21,y+6.62,.76,.47,7.28)
    for(let j=0;j<6;j++)box(k.wood,3.84+j*.13,-.48,y+6.62,.066,.14,7.28)
    // Service side along the blind spur, perpendicular to the parking ramp.
    for(const t of [5.9,10.5]){
      box(dark,w+.05,t,y+1.15,.11,3.98,2.52)
      for(let j=0;j<15;j++)box(j%4?silver:k.grey,w+.12,t,y+.04+j*.155,.071,3.7,.142)
      box(k.grey,w+.18,t,y+2.48,.47,4.14,.19)
    }
    for(const t of [1.3,4,8.2,13,17.9])box(k.grey,w+.07,t,y+1.46,.15,.13,3.07)
    for(const t of [14.4,16.4]){
      box(dark,w+.04,t,y+1.58,.09,1.46,1)
      for(let j=-3;j<=3;j++)box(silver,w+.13,t+j*.19,y+1.58,.04,.035,1.06)
    }
    box(silver,w+.06,d/2,y+3.22,.17,d,.12)
  }
  if(l.parking)parkingBay(k,l,geo)
  else if(!l.door&&!levels[0])serviceFace(k,l)
  else shopfront(k,l)
  trim(k,l)
  rearDetails(k,l)
  for(let n=1;n<levels.length;n++){
    const fy=y+4.06+3.28*(n-1),wide=skin==='glass'||skin==='round'||skin==='arcade'
    const bays=Math.max(2,Math.round(w/(wide?2.02:3.12)))
    if(l.name.endsWith('22길 필로티')){
      for(let j=0;j<4;j++)box(silver,w/2,-.012,fy+j*.8,w,.032,.018)
      for(let j=1;j<9;j++)box(silver,j*w/9,-.012,fy+1.13,.016,.032,3.28)
      continue
    }
    const frame=wide?dark:silver
    box(frame,w/2,-.045,fy+.01,w+.08,.21,.118)
    for(let j=0;j<bays;j++){
      const u=w*(j+.5)/bays,bw=w/bays-(wide?.047:.49),wh=wide?2.49:1.82
      box(frame,u,-.032,fy+1.35,bw,.09,wh)
      box(pane,u,-.092,fy+1.35,bw-.105,.043,wh-.105)
      box(frame,u,-.135,fy+1.35,.05,.06,wh)
      box(frame,u,-.137,fy+1.81,bw,.04,.04)
      if((j+n)%3===0)box(ivory,u,-.124,fy+1.99,bw-.12,.016,.23)
    }
    const label=levels[n]
    if(label==='임대')fascia(k,'임대   3290   5018',8,fy+1.25,10,.94,'#fff069','#a04335',-.25)
    else if(label)fascia(k,label,w/2,fy+2.69,w*(wide?.94:.81),.86,
      label.includes('한의원')?'#263667':wide?'#292930':'#e8dfcd',
      label.includes('한의원')?'#ffca35':wide?'#ffedcb':'#742f24',-.27)
    if(skin==='round'){
      for(const u of [.35,w-.35])k.round(wall,u,.21,fy+1.49,.381,3.28)
      box(dark,w/2,-.07,fy+.18,w-.39,.57,.26)
    }
  }
  if(levels[0]==='KUMA KITCHEN')fascia(k,'유자유   김치떡볶이',w-1.32,y+2.86,2.59,1.04,'#f8eee6','#ab2823',-.39)
  if(levels[0]==='OLIVE YOUNG')fascia(k,'STOON',1.65,y+3.31,3.18,.94,'#cbc4bb','#303034',-.24)
}
function overhead(world:Group,geo:Geography){
  const k=createRowKit(world,{x:-540,z:540,ax:0,az:1,width:1})
  const {box,round,silver,dark,grey}=k
  k.g.name='참살이길 · 전신주와 통신선'
  for(const [i,[x,z]] of servicePoles.entries()){
    const u=z-540,d=x+540,y=geo.meshHeight(x,z)
    round(grey,u,d,y+4.65,.16,9.4)
    for(const h of [2.5,4.7,5.2,6.6,8.6])round(dark,u,d,y+h,.178,.083)
    for(let j=0;j<6;j++)round(j%2?k.gold:dark,u,d,y+.45+j*.16,.172,.153)
    box(silver,u,d,y+8.67,.128,1.62,.136)
    box(k.slate,u,d+.23,y+4.52,.515,.325,.7)
    for(const h of [5.07,8.87]){
      for(const a of [-.61,0,.61]){
        if(h>8)round(k.ivory,u,d+a,y+h,.068,.284)
        if(i===2||i>=4)continue
        const [nx,nz]=servicePoles[i+1],rise=geo.meshHeight(nx,nz)-y
        for(let n=0;n<6;n++){
          const t=(n+.5)/6
          const altitude=(p:number)=>y+h+rise*p-1.95*p*(1-p)
          const dh=altitude((n+1)/6)-altitude(n/6)
          const du=(nz-z)/6,dd=(nx-x)/6
          k.f.box(dark,u+t*(nz-z),altitude(t),-d-t*(nx-x)-a,Math.hypot(du,dd,dh),.025,.025,
            Math.atan2(dd,du),Math.atan2(dh,Math.hypot(du,dd)))
        }
      }
    }
  }
  k.f.attach(k.g)
  return {dispose(){world.remove(k.g);for(const item of k.resources)item.dispose()}}
}

function lotBoundary(world:Group,geo:Geography){
  const k=createRowKit(world,{x:-580,z:680,ax:1,az:0,width:1})
  k.g.name='고려대로24길 · 골목 옹벽과 공터 펜스'
  const {box,wall,silver,dark}=k
  snackVan(k,geo.meshHeight(-593,678.5))
  battingCage(k,geo.meshHeight(-560,682.35))
  for(const {x,z,length,height,kind} of boundaries){
    const count=Math.ceil(length/1.6),w=length/count
    for(let j=0;j<count;j++){
      const u=x+(j+.5)*w,d=680-z,y=geo.meshHeight(u,z)
      box(wall,u+580,d,y+height/2-.31,w+.01,.237,height+.62)
      box(silver,u+580,d,y+height,w+.02,.27,.087)
      for(let t=.29;t<height;t+=.293)box(silver,u+580,d,y+t,w,.243,.017)
      if(kind==='retaining')box(dark,u+580,d,y+.44,w,.245,.062)
      box(silver,u+580-w/2,d,y+height/2,.082,.259,height+.26)
    }
  }
  k.f.attach(k.g)
  return {dispose(){world.remove(k.g);for(const item of k.resources)item.dispose()}}
}

export const infillSections=[overhead,lotBoundary,...infillLots.map(l=>(world:Group,geo:Geography)=>{
  const k=createRowKit(world,l.frame)
  k.g.name=l.name
  draw(k,l,geo)
  k.f.attach(k.g)
  return {dispose(){world.remove(k.g);for(const item of k.resources)item.dispose()}}
})]
