import {stationCourt} from './gaeunsa-courts'
import {rampGate} from './gaeunsa-utilities-layout'
import {secondStreet} from './gaeunsa-second'
import {drawCareHome} from './gaeunsa-care'
import type {RowKit} from './ku-anam138'
import {laneFinishes,type LaneBuilding} from './gaeunsa-lanes-layout'

export function drawLaneBuilding(k:RowKit,b:LaneBuilding){
  if(['유영빌딩','청솔하우스','개운사2길31'].includes(b.address))return secondStreet(k,b)
  if(b.segment==='E22')return stationCourt(k,b)
  if(b.address==='승가원행복마을')return drawCareHome(k,b)
  const {box,paint,slate,grey,silver,ivory,wood,dark,lamp,surface,lettering}=k
  const {w,d,y,levels,finish,use,label,shop}=b
  const body=paint(laneFinishes[finish]),pane=paint('#283947'),h=b.building[0],top=y+h
  const tiled=finish==='tile',band=finish==='blue',shopfront=use==='shop'||!!shop
  const sash=finish==='ivory'||band?slate:silver
  if(b.address==='60-2'){
    // The sloping stair enclosure follows the back of the mart. It is a
    // closed exterior stair, with visible treads behind the glass.
    box(body,w/2,d-.1,y+1.52,w,.2,8.32)
    box(body,w/2,d/2,y-.63,w,d,3.61)
    const run=w/18
    for(let i=0;i<18;i++){
      const u=w-(i+.5)*run
      box(grey,u,.52,y+2.89-i*.126,run,.79,.15)
      box(slate,u,.42,y+5.48-i*.164,run+.02,1.25,.19,.38)
    }
    for(let i=0;i<6;i++){
      const u=(i+.5)*w/6,height=4.17-.399*(w-u)
      box(k.glass,u,.03,y+1.19+height/2,w/6,.05,height)
      box(dark,(i+1)*w/6,-.05,y+1.19+height/2,.067,.13,height+.32)
    }
    for(const h of [1.18,2.35])box(dark,w/2,-.07,y+h,w,.13,.072)
    box(slate,w-1.05,-.09,y+3.58,2.1,.16,3.71)
    for(let i=0;i<22;i++)box(grey,w-1.05,-.19,y+1.84+i*.164,2.1,.08,.055)
    box(dark,w-1.05,-.12,y+.95,2.09,.22,1.79)
    box(slate,w*.5,-.07,y+4.03,7.97,.15,.14,.38)
    return
  }
  // Retain the plinth on the downhill side. Never close an open shop with
  // the generic upper-storey box.
  box(slate,w/2,d/2,y-2.53,w,d,5)
  box(body,w/2,d/2,top-(h-3.02)/2,w,d,h-3.02)
  box(grey,w/2,d/2,top,w+.16,d+.18,.14)
  if(use==='works'){
    box(body,w/2,d/2,y+1.56,w,d,3.12)
    for(let u=.57;u<w;u+=1.14)box(silver,u,-.06,y+1.7,1.12,.12,3.4)
    box(ivory,w/2,-.14,y+3.38,w,.09,.16)
    for(let u=.12;u<w;u+=2.3)box(grey,u,-.02,y+4.95,.05,.08,3.1)
    return
  }
  if(tiled){
    for(const v of [0,d])box(dark,w/2,v,top-.08,w+.6,.75,.28)
    for(let u=.06;u<w;u+=.28)box(slate,u,-.15,top+.05,.14,.52,.16)
    box(wood,w/2,-.06,top-.29,w+.5,.21,.18)
  }else{
    box(body,w*.68,d*.69,top+.76,w*.31,d*.32,1.52)
    box(slate,w*.68,d*.69,top+1.56,w*.31+.2,d*.32+.22,.1)
    box(slate,w/2,-.08,top-.18,w+.2,.22,.13)
  }
  if(b.address==='JUNG빌딩'||b.address==='86-2'){
    hillHouses(k,b)
    return
  }
  const bays=Math.max(2,Math.round(w/3.35))
  for(let j=1;j<levels;j++){
    const mid=y+1.68+2.92*j
    if(use==='dining'&&j===1)continue
    if(use==='noodles'){
      // The narrow stair windows sit in a pale, nearly blank return.
      box(slate,1.21,-.04,mid,.98,.12,1.62)
      box(pane,1.21,-.12,mid,.84,.06,1.49)
      box(dark,1.21,-.16,mid-.32,.92,.05,.07)
      box(pane,w-.61,-.05,mid+.12,1.17,.15,2.16)
      for(const u of [0,w])box(pane,u,d*.48,mid,.14,1.32,1.51)
      box(pane,w*.5,d,mid,1.27,.12,1.33)
      continue
    }
    if(band||finish==='stone')box(grey,w/2,-.03,mid-1.37,w,.07,.11)
    for(let i=0;i<bays;i++){
      if(use==='dining'&&i===0)continue
      const u=w*(i+.5)/bays
      const narrow=i===bays-1&&use==='stilts',bw=w/bays*(band?.94:narrow?.27:.59)
      box(sash,u,-.032,mid,bw+.13,.097,1.51)
      box(pane,u,-.095,mid,bw,.049,1.38)
      box(sash,u+.12,-.135,mid,.046,.053,1.41)
      if((i+j)%4===0)box(silver,u,-.143,mid+.51,bw,.04,.32)
      if(i===0 && j%2===1 && !band){
        box(ivory,u,-.24,mid-.99,.84,.47,.52)
        box(grey,u-.12,-.486,mid-.99,.43,.036,.39)
      }
    }
    for(let i=1;i<=Math.floor(d/3.6);i++){
      const v=d*i/(Math.floor(d/3.6)+1)
      for(const u of [0,w]){
        box(sash,u,v,mid,.1,1.14,1.21)
        box(pane,u,v,mid,.13,1,1.05)
      }
    }
    for(let i=0;i<bays;i++)box(pane,(i+.5)*w/bays,d,mid,1.37,.12,1.18)
  }
  if(label==='개운승복'){
    // The shutter occupies the left bay. The cream return is below the brick storeys.
    box(ivory,w/2,d/2,y+1.46,w,d,3.12)
    box(grey,1.12,-.10,y+1.19,2.18,.21,2.41)
    for(let i=0;i<16;i++)box(i===11?k.gold:silver,1.12,-.217,y+.1+i*.144,2.03,.04,.12)
    box(slate,3.21,-.07,y+1.41,1.53,.16,1.32)
    for(let i=0;i<14;i++)box(silver,2.56+i*.1,-.17,y+1.4,.045,.064,1.27)
    box(pane,4.43,-.07,y+1.13,.79,.15,2.26)
    for(const mid of [y+4.62,y+7.54]){
      box(slate,1.19,-.23,mid,1.88,.48,1.56)
      box(pane,1.19,-.49,mid,1.68,.07,1.39)
      box(silver,1.32,-.55,mid,.062,.09,1.4)
    }
    box(silver,3.32,-.25,y+2.92,3.25,.51,.84)
    surface(3.32,-.52,y+2.92,3.21,.81,c=>{
      c.fillStyle='#efe8db';c.fillRect(0,0,3.21,.81)
      lettering(c,label,1.605,.405,.51,2.84,'#284c76')
    })
    box(ivory,w-.21,-.62,y+4.31,.14,1.01,2.05)
    surface(w-.29,-.62,y+4.31,.98,2,c=>{
      c.fillStyle='#f6eee2';c.fillRect(0,0,.98,2)
      for(let i=0;i<label.length;i++)lettering(c,label[i],.49,.28+i*.47,.39,.76,'#254569')
    }).rotation.y=-Math.PI/2
    return
  }
  if(b.segment==='N8'){
    // Recessed undercroft with an opaque limit. Only the outside lane is public.
    box(dark,w/2,d/2+.38,y+1.45,w,d-.76,3.12)
    box(slate,w/2,.37,y+.02,w,.76,.08)
    for(const u of [.29,w/2,w-.29]){
      box(grey,u,.29,y+1.36,.52,.6,3.34)
      for(let j=0;j<3;j++)box(k.gold,u,-.035,y+.21+j*.22,.47,.07,.09)
    }
    for(const u of [w*.24,w*.76])box(lamp,u,.35,y+2.94,.41,.23,.04)
    for(let i=1;i<=4;i++){
      box(grey,w/2,-.18,y+2.98+i*2.92,w,.06,.052)
      box(silver,w*.37,-.22,y+1.6+i*2.92,1.36,.16,1.24)
      for(let n=0;n<6;n++)box(grey,w*.37,-.32,y+1.11+i*2.92+n*.18,1.26,.045,.059)
    }
    box(slate,w*.13,-.27,y+8.99,.14,.17,11.9)
    return
  }
  if(b.address==='27길56-3'){
    for(let i=1;i<4;i++){
      const mid=y+1.55+i*2.92
      box(ivory,w*.5,-.18,mid,7.83,.15,1.64)
      box(pane,w*.5,-.29,mid,7.58,.09,1.42)
      for(let j=-3;j<=3;j++)box(ivory,w*.5+j,-.37,mid,.08,.08,1.46)
    }
    box(ivory,w*.5,-.31,y+3.13,8.43,.66,.28)
  }
  if(b.address==='드림하우스'){
    for(let i=1;i<5;i++){
      const mid=y+1.61+2.92*i
      box(pane,w/2,-.23,mid,w-.24,.12,1.48)
      for(let j=1;j<5;j++)box(grey,w*j/5,-.34,mid,.09,.14,1.51)
      box(wood,w/2,-.26,mid-.84,w,.26,.12)
    }
  }
  if(b.address==='27길52-5'){
    const hedge=paint('#476439')
    box(wood,w/2,-.23,y+.33,w,.42,.72)
    for(let i=0;i<6;i++)box(hedge,.8+i*1.63,-.26,y+.94,1.42,.59,.64+i%3*.17)
    box(k.green,w/2,-.46,y+3.27,w,.96,.14)
    box(pane,1.2,-.16,y+8.91,2.26,.36,4.62)
    for(let i=0;i<4;i++)box(grey,1.2,-.37,y+6.71+i*1.46,2.35,.09,.078)
    box(dark,1.2,-.41,y+11.36,2.83,1.03,.15)
    for(const u of [4.9,8.35])for(let i=-3;i<=3;i++)box(silver,u+i*.25,-.19,y+4.56,.042,.065,1.52)
  }
  if(b.address==='27길52-18'){
    const shade=paint('#3f736b')
    box(shade,w*.33,-.61,y+2.64,3.1,1.28,.16)
    for(const u of [w*.33-1.44,w*.33+1.44])box(shade,u,-1.18,y+1.26,.07,.07,2.62)
    for(let i=0;i<2;i++)for(let j=0;j<4;j++){
      const u=w*(j+.5)/4,mid=y+1.68+i*2.92
      for(let n=-4;n<=4;n++)box(silver,u+n*.22,-.21,mid,.033,.043,1.58)
      box(silver,u,-.22,mid,2.14,.058,.052)
    }
    box(pane,w*.33,-.23,y+7.06,1.38,.26,8.33)
    for(let j=0;j<6;j++)box(silver,w*.33,-.39,y+3.19+j*1.46,1.42,.07,.057)
  }
  if(b.address==='27길52-16'){
    box(pane,3.65,-.22,y+7.07,2.05,.26,8.43)
    for(let j=0;j<6;j++)box(silver,3.65,-.38,y+3.04+j*1.48,2.11,.07,.061)
    for(const u of [2.7,3.65,4.6])box(silver,u,-.38,y+7.07,.064,.07,8.43)
    // Sign faces west, down the lane. Position follows the same gate as collision.
    const sign=surface(rampGate[0]-b.frame.x,b.frame.z-rampGate[1],y+.05,.89,.42,c=>{
      c.fillStyle='#e6c541'
      c.fillRect(0,0,.89,.42)
      lettering(c,'주차금지',.445,.21,.165,.82,'#922d22')
    })
    sign.rotation.y=-Math.PI/2
  }
  if(b.address==='동광하이츠빌라'){
    for(let i=0;i<3;i++){
      const mid=y+1.53+i*2.92
      box(ivory,w/2,-.16,mid,w,.37,2.91)
      for(const u of [4.21,14.82]){
        box(pane,u,-.38,mid,7.1,.12,1.77)
        for(let j=-5;j<=5;j++)box(dark,u+j*.65,-.47,mid,.068,.07,1.82)
      }
    }
    box(body,w/2,-.37,y+6.71,2.84,.47,13.43)
    box(pane,w/2,-.64,y+6.71,1.47,.09,13.38)
    box(slate,w/2,-.91,y+2.62,2.95,1.05,.19)
    return
  }
  if(b.address==='베스트빌라'){
    box(body,w/2,d/2,y+1.5,w,d,3.03)
    k.round(body,.9,.9,y+h/2,1.32,h)
    for(let j=1;j<levels;j++){
      const low=y+2.92*j
      k.round(grey,.9,.9,low,1.34,.18)
      box(dark,4.85,-.18,low+1.59,6.4,.2,1.83)
      box(pane,4.85,-.31,low+1.59,6.26,.1,1.72)
      for(const u of [3.79,5.86]){
        box(slate,u,-.38,low+1.59,.08,.09,1.72)
        box(ivory,u,-.39,low+.39,.85,.59,.48)
        for(let i=0;i<5;i++)box(grey,u,-.71,low+.23+i*.078,.67,.067,.036)
      }
    }
    for(let i=0;i<3;i++){
      const u=2.86+i*2.81
      box(slate,u,-.12,y+1.36,2.71,.24,2.72)
      for(let j=0;j<15;j++)box(j%5===3?k.gold:silver,u,-.27,y+.18+j*.166,2.58,.11,.149)
    }
    surface(.81,-.47,y+3.61,1.78,.41,c=>{
      c.fillStyle='#bdb8ab';c.fillRect(0,0,1.78,.41)
      lettering(c,'B E S T',.89,.205,.28,1.6,'#2b2529')
    })
    return
  }
  if(b.address==='개운사2길서편'||b.address==='개운사2길주택'){
    box(body,w/2,d/2,y+1.51,w,d,3.02)
    for(let i=0;i<bays;i++){
      const u=(i+.5)*w/bays
      box(pane,u,-.07,y+1.57,2.02,.16,1.46)
      for(let j=-5;j<=5;j++)box(slate,u+j*.18,-.18,y+1.57,.033,.06,1.48)
      box(ivory,u,-.31,y+.47,.89,.56,.58)
      for(let j=0;j<4;j++)box(grey,u,-.62,y+.32+.1*j,.69,.044,.04)
      if(i%2)box(k.red,u,-.1,y+2.55,w/bays,.27,.37)
    }
    if(b.address==='개운사2길서편'){
      box(pane,w*.79,-.25,y+4.12,1.31,.49,7.71)
      box(silver,w*.79,-.68,y+2.47,2.31,1.34,.12)
    }
    return
  }
  if(!shop){
    box(body,w/2,d/2,y+1.51,w,d,3.02)
    if(use==='stilts'||use==='garage'){
      box(slate,w*.54,-.04,y+1.36,w*.8,.1,2.72)
      for(let i=0;i<=2;i++)box(grey,w*(.14+i*.4),-.12,y+1.38,.38,.28,2.76)
      for(let i=0;i<3;i++)box(silver,w*.74,-.108,y+.86+i*.42,w*.36,.03,.064)
    }else{
      const u=w*.33
      box(tiled?wood:slate,u,-.08,y+1.19,1.65,.18,2.38)
      box(pane,u,-.183,y+1.21,1.43,.07,2.18)
      box(silver,u+.39,-.249,y+1.06,.038,.07,.55)
      box(slate,u,-.28,y+2.49,2.13,.65,.14)
      box(lamp,u,-.24,y+2.403,.64,.14,.045)
      box(pane,w*.73,-.079,y+1.46,w*.34,.17,shopfront?2.1:1.07)
      for(let i=-1;i<=1;i++)box(sash,w*(.73+i*.085),-.17,y+1.46,.052,.05,shopfront?2.1:1.07)
      if(tiled)box(grey,w*.81,-.13,y+2.51,.35,.25,.41)
    }
  }else drawPublicFront(k,b)
  if(use==='noodles'){
    drawIlwol(k,b)
    return
  }
  if(b.address==='개운사길41-1'){
    // Glazed stair bay and the small barred windows along the alley.
    box(ivory,2.13,-.2,y+5.87,3.61,.4,11.74)
    for(let j=0;j<4;j++){
      const height=y+1.44+2.92*j
      box(pane,2.13,-.45,height,3.08,.13,2.56)
      box(silver,2.13,-.54,height,.09,.08,2.56)
      box(silver,2.13,-.54,height+.65,3.08,.08,.07)
      box(ivory,0,d*.52,height,.13,.78,.94)
      box(pane,0,d*.52,height,.16,.66,.83)
    }
    box(grey,2.13,-.71,y+2.73,3.46,1.48,.15)
    box(paint('#803f32'),w*.71,-.31,y+.42,w*.55,.22,.84)
    box(silver,w*.71,-.31,y+.88,w*.55,.26,.08)
  }
  if(tiled&&b.segment==='W2'){
    for(let i=-4;i<=4;i++)box(ivory,w*(.73+i*.039),-.226,y+1.46,.037,.052,1.21)
    box(ivory,w*.73,-.23,y+1.46,w*.36,.05,.045)
    box(silver,w*.48,-.21,y+1.48,.077,.19,2.96)
    box(wood,w/2,-.31,y+2.83,w,.16,.083)
  }
  if(b.segment==='W8'&&use==='stilts'){
    const white=b.address==='개운사2길10'
    box(dark,w*.52,-.18,y+1.3,w*.79,.05,2.6)
    for(const u of [.11,.9])box(body,w*u,-.26,y+1.46,.53,.41,2.92)
    for(let j=1;j<levels;j++){
      const sill=y+.99+2.92*j
      for(const u of [w*.25,w*.75]){
        box(slate,u,-.34,sill+.62,2.46,.07,.075)
        for(let i=-5;i<=5;i++)box(slate,u+i*.23,-.34,sill+.29,.035,.035,.65)
      }
    }
    if(white){
      box(k.gold,1.5,-.46,y+.52,.31,.38,1.04)
      box(ivory,w*.49,-.51,y+.91,4.24,.11,.13)
      for(let i=0;i<5;i++)box(k.red,2.21+i*.79,-.58,y+.91,.35,.04,.13)
    }
    box(slate,w*.5,-.32,y+2.94,w,.45,.74)
    surface(w*.5,-.56,y+2.94,w-.21,.69,c=>lettering(c,label,(w-.21)/2,.35,.39,w-.56,'#ede8df'))
    return
  }
  if(use==='dining'){
    box(paint('#494241'),w/2,-.075,y+4.39,w,.15,2.96)
    // The common lobby is a closed, separate bay beside the restaurant.
    const granite=paint('#544e50'),blue=paint('#284769')
    box(granite,1.55,-.23,y+h/2,3.1,.51,h)
    box(blue,1.55,-.53,y+h/2+1.51,1.86,.12,h-3.02)
    for(let i=0;i<8;i++)box(dark,1.55,-.62,y+3.13+i*1.48,1.92,.08,.076)
    box(granite,1.55,-.41,y+2.94,3.25,1.21,1.06)
    box(pane,1.55,-.54,y+1.15,2.17,.1,2.37)
    for(const u of [.47,1.54,2.63])box(silver,u,-.62,y+1.17,.052,.09,2.36)
    for(const u of [1.43,1.66])box(silver,u,-.71,y+1.13,.032,.055,.76)
    box(lamp,1.55,-.78,y+2.39,.63,.15,.025)
    surface(.21,-.57,y+2.04,.39,.29,c=>{
      c.fillStyle='#184680'
      c.fillRect(0,0,.39,.29)
      lettering(c,'21-3',.195,.15,.124,.34,'white')
    },1,1,180)
    box(paint('#984d39'),7.23,-.17,y+2.89,8.23,.38,.77)
    box(slate,w*.85,-.56,y+2.64,w*.3,1.18,.46)
    box(pane,w,d*.47,y+4.31,.14,d*.85,1.96)
    for(let i=1;i<5;i++)box(slate,w+.08,d*.18*i,y+4.31,.07,.09,2.03)

    const brick=paint('#714137'),awning=paint('#41404c')
    for(const u of [.17,b.door-1.03,b.door+1.03,w-.17])box(brick,u,-.13,y+1.45,.34,.37,2.9)
    box(awning,w*.758,-.6,y+2.53,w*.31,1.14,.12)
    box(awning,w*.758,-1.13,y+2.37,w*.31,.12,.31)
    box(slate,w/2,-.14,y+5.74,w,.33,.43)
    for(let i=1;i<4;i++){
      const u=w*(i+.5)/4
      box(dark,u,-.17,y+4.45,w/4-.22,.23,2.16)
      box(pane,u,-.3,y+4.45,w/4-.45,.05,1.98)
    }
  }
  if(label==='CU'){
    const violet=paint('#4f3691'),green=paint('#96cc38')
    box(violet,w/2,-.22,y+3.03,w,.43,.94)
    for(const u of [w*.17,w*.67]){
      box(ivory,u,-.69,y+2.46,w*.31,1.32,.13)
      box(slate,u,-1.34,y+2.35,w*.31,.09,.22)
    }
    // The convenience store faces the uphill lane. The cross street sees
    // the barred windows, side canopy and separate building entrance.
    box(wood,w,d/2,y+1.3,.14,d,2.6)
    for(const v of [3.8,8,12]){
      box(pane,w+.1,v,y+1.85,.1,1.89,1.21)
      for(let i=-4;i<=4;i++)box(silver,w+.18,v+i*.21,y+1.85,.04,.036,1.32)
    }
    box(slate,w+.1,1.45,y+1.23,.12,1.64,2.46)
    box(green,w+.36,1.78,y+2.58,.78,2.86,.15)
    surface(w+.16,1.64,y+2.99,2.54,.52,c=>{
      c.fillStyle='#b6ada1';c.fillRect(0,0,2.54,.52)
      lettering(c,'삼정빌딩',1.27,.26,.33,2.18,'#efcb78')
    }).rotation.y=Math.PI/2
  }
  if(label==='미래약국'||label==='고대메디칼약국'){
    const mirae=label==='미래약국',blue=paint('#245995'),awning=paint('#913e50')
    // Two distinct elevations, street pavement and the back lane.
    for(const v of [-.27,d+.12]){
      const u=mirae?w*.38:w*.56
      box(slate,u,v,y+1.33,w*.67,.13,2.66)
      box(pane,u,v,y+1.34,w*.64,.17,2.49)
      for(let j=-2;j<=2;j++)box(silver,u+w*.152*j,v,y+1.33,.054,.23,2.63)
      box(silver,u,v,y+1.96,w*.65,.23,.065)
      const sign=surface(u,v<0?-.402:d+.254,y+1.42,.58,.62,c=>{
        c.fillStyle='#f2f2ec';c.fillRect(0,0,.58,.62)
        lettering(c,'약',.29,.31,.47,.49,'#b02a65')
      })
      if(v>0)sign.rotation.y=Math.PI
    }
    const banner=(u:number,v:number,h:number,width:number,height:number)=>{
      box(mirae?body:blue,u,v,y+h,width,.27,height)
      surface(u,v-.145,y+h,width,height,c=>{
        c.fillStyle=mirae?'#8a8580':'#29598c';c.fillRect(0,0,width,height)
        if(!mirae){
          c.fillStyle='#a5d750';c.fillRect(.17,.35,.6,.2);c.fillRect(.37,.15,.2,.6)
        }
        lettering(c,label,width*.54,height*.5,height*.61,width*.78,'#ffffff')
      },1,1,108)
    }
    if(mirae){
      box(awning,w*.44,-.6,y+2.74,w*.87,1.3,.13)
      box(awning,w*.44,-1.19,y+2.57,w*.87,.11,.26)
      banner(w*.5,-.36,5.83,8,.92)
      banner(w*.82,-.23,11.44,3.88,.74)
      for(const j of [2,3])for(let i=0;i<3;i++){
        const u=w*(i+.5)/3
        box(body,u,-.17,y+1.67+j*2.92,w/3,.12,2.83)
        box(pane,u,-.25,y+1.67+j*2.92,w*.24,.08,1.14)
        box(dark,u,-.31,y+1.67+j*2.92,.057,.07,1.17)
      }
    }else{
      banner(w*.5,-.36,3.64,w-.16,.92)
      box(blue,.36,-.44,y+7,.72,.33,3.84)
      surface(.36,-.62,y+7,.72,3.84,c=>{
        c.fillStyle='#194c7b';c.fillRect(0,0,.72,3.84)
        for(let i=0;i<label.length;i++)lettering(c,label[i],.36,.35+i*.52,.42,.57,'#ffffff')
      })
    }
    return
  }
  if(label){
    const market=label==='CU',signW=use==='dining'?7.11:Math.min(w-.24,shopfront?8.5:3.2),signH=shopfront?.79:.44
    const u=use==='dining'?b.door:shopfront?w*.5:w*.33
    box(dark,u,-.17,y+2.96,signW,.36,signH)
    surface(u,market?-.45:use==='dining'?-.41:-.36,y+2.96,signW,signH,c=>{
      c.fillStyle=market?'#50338e':label==='황금부동산'?'#fbb328':use==='dining'||finish==='brick'?'#8d4633':'#393732'
      c.fillRect(0,0,signW,signH)
      if(market){
        c.fillStyle='#84c43b';c.fillRect(.05,.23,signW*.38,.32);c.fillRect(signW*.6,.23,signW*.39,.32)
        c.fillStyle='#84b938';c.fillRect(0,signH-.09,signW,.09)
      }
      if(use==='dining'){
        for(let j=0;j<8;j++){
          c.fillRect(0,j*.1,signW,.009)
          for(let x=j%2*.155;x<signW;x+=.31)c.fillRect(x,j*.1,.012,.1)
        }
      }
      if(market)lettering(c,'Nice to',signW*.235,.38,.22,1.03,'#4a327e')
      lettering(c,label,signW/2,signH/2,signH*.66,signW-.21,market?'#ffffff':label==='황금부동산'?'#204eb0':'#fff5dc')
    },1,1,105)
  }
}

function drawPublicFront(k:RowKit,b:LaneBuilding){
  const {box,glass,dark,wood,ivory,slate,silver,lamp}=k
  const {w,d,y,door}=b
  box(slate,w/2,d/2,y-.06,w,d,.12)
  box(ivory,w/2,d/2,y+2.94,w,d,.24)
  box(wood,w/2,d-.11,y+1.42,w,.22,2.84)
  for(const u of [.075,w-.075])box(ivory,u,d/2,y+1.41,.15,d,2.82)
  for(const [a,c] of [[.13,door-.74],[door+.74,w-.13]]){
    box(glass,(a+c)/2,.05,y+1.36,c-a,.076,2.72)
    const count=Math.ceil((c-a)/1.7)
    for(let i=0;i<=count;i++)box(dark,a+i*(c-a)/count,.03,y+1.36,.075,.12,2.72)
    box(silver,(a+c)/2,-.025,y+.92,c-a,.06,.064)
  }
  box(dark,w/2,.04,y+2.31,w,.12,.11)
  box(wood,w/2,d-1,y+.56,w-.8,1.5,1.12)
  for(let v=1.8;v<d-2;v+=2.3){
    box(lamp,w/2,v,y+2.77,w*.61,.14,.05)
    for(const u of [1.14,w-1.14]){
      if(b.use==='noodles'){
        box(wood,u,v+.61,y+.91,.84,2.27,.1)
        box(slate,u,v+.61,y+.45,.26,2.22,.9)
        for(const dz of [0,1.1]){
          const seat=u<w/2?1.94:w-1.94
          box(dark,seat,v+dz,y+.31,.19,.19,.62)
          box(wood,seat,v+dz,y+.63,.44,.42,.074)
        }
      }else if(b.use==='market'){
        box(slate,u,v+.58,y+.87,.23,2.15,1.74)
        for(let j=0;j<4;j++){
          box(ivory,u,v+.58,y+.35+j*.4,1.51,2.15,.08)
          for(let i=0;i<5;i++)box([wood,k.red,k.gold,k.green][(i+j)%4],u,v-.21+i*.37,y+.51+j*.4,1.14,.29,.24)
        }
      }else{
        box(wood,u,v+.63,y+.75,1.72,.82,.1)
        box(dark,u,v+.63,y+.36,.32,.4,.72)
        for(const dz of [-.05,1.33])box(wood,u,v+dz,y+.25,1.57,.39,.5)
      }
    }
  }
}

function drawIlwol(k:RowKit,b:LaneBuilding){
  const {box,paint,surface,lettering,lamp}=k
  const {w,y,door}=b
  const black=paint('#242226'),charcoal=paint('#39373c'),edge=paint('#77757b')
  for(const [left,right] of [[0,door-.78],[door+.78,w]]){
    box(black,(left+right)/2,-.06,y+1.37,right-left,.19,2.74)
    for(let u=left+.06;u<right;u+=.119)box(charcoal,u,-.18,y+1.35,.053,.06,2.7)
  }
  box(black,w/2,-.11,y+2.62,w,.26,.53)
  box(charcoal,w/2,-.76,y+2.92,w+.2,1.63,.11)
  for(let u=.05;u<w;u+=.67)box(edge,u,-.76,y+2.99,.039,1.62,.05)
  for(const u of [.11,door-.87,door+.87,w-.11])box(black,u,-.21,y+1.44,.16,.29,2.88)
  box(lamp,door,-.55,y+2.85,1.1,.12,.05)
  surface(door,-.26,y+2.61,2.56,.46,c=>lettering(c,'日月の製麺',1.28,.23,.31,2.43,'#fff9ed'))
  surface(.59,-.23,y+1.3,.48,2.25,c=>{
    c.fillStyle='#211f20';c.fillRect(0,0,.48,2.25)
    for(const [i,a] of [...'日月の製麺所'].entries())lettering(c,a,.24,.31+i*.32,.25,.41,'#fff9ed')
  })
  surface(w-.63,-.235,y+1.89,.72,.45,c=>lettering(c,'41-3',.36,.23,.23,.67,'#eee9de'))
}

// 86 faces the main road. Its brick neighbor follows the diagonal of the
// parking approach. Neither the residential doors nor the car gate are open.
function hillHouses(k:RowKit,b:LaneBuilding){
  const {w,d,y,levels,finish}=b
  const {box,paint,dark,slate,silver,ivory,wood,surface,lettering}=k
  const body=paint(laneFinishes[finish]),pane=paint('#4d626b')
  const blue=paint('#285571'),stucco=paint('#c4b4a7')
  box(body,w/2,d/2,y+1.51,w,d,3.02)
  const jung=b.address==='JUNG빌딩'
  function windowAt(u:number,h:number,width:number,height:number,depth:number){
    box(ivory,u,-depth,h,width+.12,.12,height+.13)
    box(pane,u,-depth-.08,h,width,.06,height)
    box(silver,u,-depth-.13,h,.056,.043,height)
  }
  for(let j=0;j<levels;j++){
    const h=y+1.53+j*2.92
    for(let i=1;i<=4;i++)box(pane,w*i/5,d,h,1.36,.13,1.16)
    for(const u of [0,w])box(pane,u,d*.68,h,.17,1.47,1.24)
    if(jung){
      windowAt(4.78,h,1.12,1.17,.04)
      if(j>1){
        box(stucco,8.79,-.38,h,4.49,.77,2.94)
        windowAt(8.79,h,4.05,2.37,.8)
        for(const u of [6.58,11])box(pane,u,-.41,h,.11,.64,2.35)
        for(let i=0;i<16;i++)box(ivory,6.84+i*.26,-1,h-.79,.026,.035,.62)
        box(ivory,8.79,-1,h-.46,4.03,.05,.053)
      }else windowAt(8.38,h,1.82,1.22,.04)
    }else if(j>=2){
      box(ivory,w/2,-.32,h-1.24,w,.73,.19)
      box(body,w/2,-.28,h-1,w,.61,.34)
      for(let i=0;i<5;i++)windowAt(w*(i+.5)/5,h+.23,w/5-.22,1.88,.55)
      box(pane,0,d*.39,h+.23,.18,d*.78,1.92)
      for(let i=0;i<4;i++)box(ivory,0,i*d*.24,h+.23,.23,.06,1.96)
      box(ivory,0,d*.39,h-1.24,.33,d*.8,.19)
    }else{
      windowAt(2.17,h,1.68,1.14,.05)
      windowAt(10.85,h,2.56,1.24,.05)
    }
  }
  if(jung){
    box(dark,1.76,-.15,y+5.92,3.52,.32,11.84)
    // The stair has dark horizontal louvers alongside a curved glass strip.
    for(let j=0;j<3;j++){
      const h=y+4.37+j*2.92
      box(blue,3.03,-.37,h,.82,.38,2.88)
      for(const u of [2.62,3.44])box(silver,u,-.56,h,.064,.064,2.92)
      for(let i=0;i<18;i++)box(slate,1.14,-.43,h-1.36+i*.16,2.48,.56,.062)
      box(ivory,3.03,-.58,h-1.39,.91,.08,.08)
    }
    box(wood,1.92,-.25,y+1.26,2.27,.31,2.51)
    box(pane,1.92,-.44,y+1.21,1.86,.09,2.37)
    box(dark,1.87,-.66,y+2.64,3.76,1.32,.53)
    surface(1.87,-1.34,y+2.64,3.71,.5,c=>lettering(c,'JUNG',1.51,.25,.39,2.22,'#e3c88b'))
  }else{
    // Gate and window returns are seen first when climbing from the fork.
    for(const j of [0,1]){
      const h=y+1.56+j*2.92
      box(ivory,0,1.52,h,.12,2.41,1.37)
      box(pane,-.09,1.52,h,.07,2.27,1.24)
      for(const v of [.88,1.55,2.22])box(silver,-.16,v,h,.05,.06,1.24)
    }
    box(ivory,.27,-.16,y+2.85,.16,.18,5.94)
    box(dark,1.98,-.23,y+.72,3.62,.13,1.45)
    for(let j=0;j<15;j++)box(slate,.36+j*.23,-.32,y+.84,.05,.05,1.61)
    for(const u of [.24,3.69])box(body,u,-.28,y+.88,.32,.42,1.76)
    box(slate,6.51,-.09,y+1.28,4.59,.2,2.56)
    for(let j=0;j<20;j++)box(dark,6.51,-.21,y+.13+j*.12,4.56,.04,.032)
    box(ivory,6.51,-.23,y+2.64,5.02,.52,.21)
    for(const u of [4.1,8.92])box(ivory,u,-.21,y+1.32,.21,.43,2.64)
    box(body,5.62,-.25,y+4.29,3.8,.54,2.41)
    windowAt(5.62,y+4.29,3.57,1.96,.53)
  }
}
