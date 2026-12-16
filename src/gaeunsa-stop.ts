import {MeshStandardMaterial,type Material} from 'three'
import type {RowKit} from './ku-anam138'
import {stopFloor as y,cafeRise,seatRows,kioskPosts,compose,hansot} from './gaeunsa-stop-layout'

export function finishes(k:RowKit){
  const {surface,box,lettering,gradient,paint,dark,slate,silver,wood,ivory,lamp,random}=k
  const pane=new MeshStandardMaterial({color:0x2a3d4b,metalness:.53,roughness:.14,transparent:true,opacity:.54,depthWrite:false})
  const opaque=new MeshStandardMaterial({color:0x25404d,metalness:.64,roughness:.18})
  k.resources.push(pane,opaque)
  const marble=paint('#dfdbd2'),umber=paint('#563a2e'),black=paint('#232223'),cream=paint('#eadcca')
  function board(u:number,d:number,v:number,w:number,h:number,bg:string,ink:string,label:string,sub=''){
    box(slate,u,d+.067,v,w,.124,h)
    surface(u,d,v,w,h,c=>{
      gradient(c,w,h,bg,bg)
      c.fillStyle='#0002';c.fillRect(0,h*.932,w,h*.068)
      lettering(c,label,w/2,h*(sub?.382:.52),h*(sub?.533:.68),w*.915,ink)
      if(sub)lettering(c,sub,w/2,h*.797,h*.209,w*.923,ink)
    },1,1,144)
  }
  function storefront(lo:number,hi:number,door:number,r:number,trim:Material){
    for(const [a,b] of [[lo,door-r],[door+r,hi]]){
      const w=b-a
      box(pane,a+w/2,.044,y+1.36,w,.064,2.72)
      for(const h of [.103,2.369,2.68])box(trim,a+w/2,0,y+h,w,.13,.087)
      for(let x=a;x<b-.04;x+=1.088)box(trim,x,.018,y+1.36,.066,.128,2.72)
    }
    for(const s of [-1,1]){
      const x=door+s*r
      box(trim,x,0,y+1.36,.082,.161,2.72)
      box(pane,x,.373,y+1.153,.033,.738,2.306)
      box(trim,x,.741,y+1.153,.049,.046,2.306)
      box(silver,x-s*.057,.65,y+1.05,.029,.041,.61)
    }
    box(trim,door,.051,y+2.51,r*2,.136,.313)
    box(slate,door,.757,y+.012,r*1.94,1.194,.026)
    box(cream,door,-.171,y-.11,r*2+.139,.353,.22)
  }
  function tiles(x:number,v:number,w:number,h:number,size:number,stone:string){
    surface(x,-.019,v,w,h,c=>{
      c.fillStyle='#928b82';c.fillRect(0,0,w,h)
      for(let i=0;i<w;i+=size)for(let j=0;j<h;j+=size*.642){
        c.fillStyle=stone;c.fillRect(i+.009,j+.009,size-.014,size*.642-.015)
        c.fillStyle='rgba(49,36,25,'+random()*.069+')';c.fillRect(i,j,size,size*.642)
      }
      for(let i=0;i<w*h*48;i++){
        c.fillStyle=random()>.5?'#fff2':'#321f1330'
        c.fillRect(random()*w,random()*h,.014,.019)
      }
    },1,1,59)
  }
  function sash(u:number,v:number,w:number,h:number,light:boolean){
    const trim=light?ivory:slate
    box(trim,u,-.05,v,w+.15,.131,h+.14)
    box(opaque,u,-.135,v,w,.078,h)
    for(const i of [-1,0,1])box(trim,u+i*w*.49,-.193,v,.047,.046,h)
    box(marble,u,-.223,v-h*.5-.076,w+.23,.284,.068)
    if(light||random()>.54)for(let i=0;i<12;i++)
      box(light?silver:slate,u+w*.247,-.183,v+h*(.462-i*.081),w*.443,.022,.031)
  }
  function room(a:number,b:number,depth:number,ceiling:number){
    const mid=(a+b)/2,w=b-a
    box(cream,mid,depth/2,y-.21,w,depth,.42)
    box(marble,mid,depth/2,y+ceiling+.067,w,depth,.134)
    box(marble,mid,depth-.067,y+ceiling/2,w,.134,ceiling)
    for(const x of [a+.045,b-.045])box(marble,x,depth/2,y+ceiling/2,.09,depth,ceiling)
    for(let d=1.17;d<depth;d+=2.41)box(lamp,mid,d,y+ceiling-.038,w*.63,.118,.052)
    for(let d=.53;d<depth;d+=.53)box(k.grey,mid,d,y+.004,w,.009,.008)
    for(let x=a+.5;x<b;x+=.5)box(k.grey,x,depth/2,y+.004,.009,depth,.008)
  }
  function menu(u:number,d:number,h:number,w:number,v:number,title:string){
    box(wood,u,d+.076,h,w,.12,v)
    surface(u,d,h,w,v,c=>{
      gradient(c,w,v,'#fff5e7','#d9cab6')
      lettering(c,title,w/2,v*.069,v*.07,w*.89,'#4f2319')
      for(let i=0;i<4;i++){
        const cy=(.223+i*.21)*v
        c.fillStyle='#3d2a23';c.fillRect(w*.051,cy-v*.093,w*.53,v*.176)
        for(let j=0;j<56;j++){
          c.fillStyle=['#e18d31','#bc3215','#7d9924','#dbc9ae'][j%4]
          c.beginPath();c.arc((.175+random()*.29)*w,cy+(random()-.5)*v*.102,.043*w,0,Math.PI*2);c.fill()
        }
        for(let j=0;j<3;j++){
          c.fillStyle='#6d5445';c.fillRect(w*.63,cy+v*(j-1)*.031,w*(.19+.114*random()),v*.009)
        }
      }
    },1,1,135)
  }
  return {board,storefront,tiles,sash,room,menu,black,marble,umber,cream,opaque,pane}
}

export function drawFishCorner(k:RowKit){
  const {box,round,dark,grey,silver,slate,ivory,wood,gold,lamp,paint,surface,lettering}=k
  const {board,storefront,tiles,sash,room,menu,black,marble,umber,cream,opaque,pane}=finishes(k)
  k.g.name='개운사길 19 · 캡틴어와 공카라'
  room(0,1.92,4.62,2.74)
  storefront(.08,1.84,.96,.555,umber)
  box(dark,.96,2.99,y+.539,1.74,.38,1.078)
  box(umber,.96,3.65,y+1.46,1.76,1.38,2.77)
  box(wood,1.68,1.63,y+1.11,.32,2.18,2.22)
  for(let i=0;i<9;i++)for(let j=0;j<5;j++){
    const x=.287+i*.171,v=y+1.263+j*.264
    box(gold,x,2.925,v,.022,.042,.128)
    round(gold,x,2.925,v+.063,.037,.043)
  }
  box(grey,.96,2.22,y+3.07,1.92,4.65,.64)
  for(let j=0;j<6;j++)box(cream,.96,-.13-j*.145,y+2.89-j*.061,1.96,.19,.082)
  board(.96,-.136,y+2.286,1.11,.448,'#281f18','#ff6139','열 쇠')
  surface(.253,-.127,y+1.42,.477,1.579,c=>{
    c.fillStyle='#fffcf0';c.fillRect(0,0,.477,1.579)
    for(const [i,label] of ['도 장','열 쇠','고무인','비상개방'].entries())lettering(c,label,.24,.231+i*.372,.194,.437,i%2?'#213251':'#aa1f18')
  })
  board(1.64,-.129,y+1.56,.418,.31,'#fff','#a22619','열쇠')
  const left=1.92,right=11.56,mid=(left+right)/2
  const cafe=y+cafeRise,upper=cafe+3.54
  box(marble,mid,6.15,y-.26,right-left,12.3,.52)
  for(const x of [left+.068,right-.068])box(cream,x,6.15,y+3.61,.136,12.3,7.22)
  box(cream,mid,12.23,y+3.61,right-left,.14,7.22)
  box(cream,4.07,4.735,y+3.61,.174,9.47,7.22)
  box(cream,4.07,10.88,y+1.84,.174,2.82,3.68)
  box(cream,4.07,12.016,cafe+1.77,.174,.568,3.54)
  box(wood,7.816,6.15,cafe-.089,7.49,12.3,.178)
  box(slate,3.06,10.39,cafe-.092,2.036,3.82,.184)
  for(let i=0;i<20;i++){
    const d=2.1+(i+.5)*.319,v=y+cafeRise*(i+1)/20
    box(grey,3.056,d,v-.17,1.924,.319,.34)
    box(silver,3.056,d-.125,v+.005,1.934,.019,.01)
    box(wood,2.142,d,v+.933,.072,.326,.191)
    if(i%2===0)box(slate,2.142,d,v+.475,.036,.036,.946)
  }
  storefront(2.06,3.986,3.07,.807,black)
  storefront(4.159,11.43,5.95,.805,umber)
  box(marble,mid,.043,y+3.17,9.64,.248,.99)
  for(const x of [2.156,4.12,11.34])box(marble,x,-.059,y+1.52,.338,.399,3.04)
  board(5.78,-.241,y+3.131,3.42,.81,'#211f26','#fbf7ed','Captain 魚','캡틴어')
  board(9.51,-.241,y+3.131,4.04,.81,'#f2eff2','#453f4e','반건조 생선구이 · 연어솥밥 · 사시미 · 초밥')
  board(1.997,-.266,y+1.729,.268,.22,'#174184','#fff','19')
  menu(4.664,-.18,y+1.293,.787,2.34,'캡틴어')
  menu(2.28,-1.041,y+1.07,.59,2.099,'24시 OPEN')
  box(black,9.35,-.531,y+.34,4.1,1.062,.69)
  for(let i=0;i<8;i++)box(grey,9.35,-1.067,y+.051+.081*i,4.07,.019,.063)
  for(const [i,v] of [y,cafe].entries()){
    box(umber,9.192,10.63,v+.542,4.37,1.36,1.084)
    box(black,9.192,10.63,v+1.124,4.436,1.415,.081)
    board(8.09,12.127,v+2.089,5.13,.82,i?'#ece1d2':'#30211d',i?'#352720':'#e8dbc6',i?'GONGKARA    COFFEE FREE':'캡틴어    솥밥 · 생선구이')
    for(const {u,d} of seatRows){
      box(slate,u,d,v+.359,.124,.14,.718)
      box(i?ivory:wood,u,d,v+.759,1.56,.881,.082)
      for(const sign of [-1,1]){
        box(i?umber:slate,u,d+sign*.768,v+.244,1.29,.504,.489)
        box(i?wood:umber,u,d+sign*.996,v+.716,1.29,.103,.494)
        if(i){
          box(dark,u+sign*.344,d+sign*.166,v+.848,.405,.231,.04)
          box(silver,u+sign*.344,d+sign*.06,v+.989,.405,.028,.26)
          round(cream,u-sign*.331,d+sign*.24,v+.914,.068,.215)
        }else{
          round(black,u,d+sign*.226,v+.876,.188,.162)
          round(ivory,u,d+sign*.226,v+.967,.168,.027)
          round(cream,u+.389,d+sign*.226,v+.864,.082,.132)
        }
      }
      round(dark,u,d,v+2.94,.012,1.18)
      round(i?cream:umber,u,d,v+2.414,.199,.213)
      round(lamp,u,d,v+2.306,.174,.029)
    }
    for(let d=.36;d<12;d+=.36)box(i?umber:grey,7.813,d,v+.004,7.25,.009,.009)
    for(let d=1.62;d<12;d+=2.64)box(lamp,7.65,d,v+3.442,1.65,.117,.065)
  }
  box(pane,7.711,.134,cafe+1.641,7.48,.058,3.283)
  for(let i=0;i<=6;i++)box(dark,4.032+1.235*i,.052,cafe+1.641,.076,.144,3.283)
  box(marble,7.701,-.376,cafe-.085,7.7,1.17,.17)
  for(let i=0;i<27;i++)box(black,3.982+i*.286,-.918,cafe+.55,.029,.04,1.1)
  for(const h of [.12,1.11])box(dark,7.69,-.918,cafe+h,7.61,.081,.061)
  board(7.695,-.999,cafe+1.538,7.574,.829,'#eee8e5','#2c2734','24h 언제나 자유롭게     공카라    GONGKARA','COFFEE FREE                                     CAFE LOUNGE')
  box(marble,mid,6.18,upper+8.046,9.64,12.23,16.092)
  tiles(mid,upper+8.024,9.64,16.048,.992,'#d0cbc4')
  for(let i=0;i<5;i++){
    const v=upper+1.59+i*3.11
    for(const u of i===0?[5.43,9.71]:[5.44,7.63,9.94]){
      sash(u,v,1.29,1.056,false)
      box(grey,u,-.266,v+.648,1.63,.456,.071)
    }
  }
  // W5 looks along the north return, including the windows recessed
  // beneath the projecting side wall above the parking entrance.
  for(let i=0;i<7;i++){
    const v=i<2?y+1.59+i*cafeRise:upper+1.59+(i-2)*3.11
    for(const d of [2.56,6.17,9.78]){
      box(black,right+.04,d,v,.135,2.95,1.41)
      box(opaque,right+.12,d,v,.06,2.78,1.26)
      box(black,right+.17,d,v,.066,.066,1.32)
    }
    if(i>=2){
      box(cream,mid,12.32,v,9.56,.29,3.09)
      for(const u of [3.57,7.4,10.01])box(opaque,u,12.49,v,.99,.08,1.17)
    }
  }
  box(marble,2.984,-.053,y+13.105,2.012,.209,19.08)
  box(opaque,2.97,-.184,y+13.16,1.074,.08,18.06)
  for(let i=0;i<12;i++)box(black,2.97,-.254,y+4.347+i*1.59,1.103,.055,.074)
  box(dark,7.721,.047,y+23.265,7.824,.628,.229)
  box(grey,mid,6.19,y+23.437,9.71,12.46,.137)
}

export function drawCoffeeCorner(k:RowKit){
  const {box,round,f,grey,slate,dark,ivory,silver,wood,gold,surface,lettering,paint,lamp}=k
  const {board,storefront,sash,tiles,room,menu,black,marble,umber,cream,opaque}=finishes(k)
  const yellow=paint('#f5bc19'),brick=paint('#7f4532')
  k.g.name='개운사길 22-2 · 한솥과 컴포즈커피'
  for(const shop of [compose,hansot]){
    const coffee=shop===compose
    const {left,right,doorLeft,doorRight,obstacles}=shop.plan
    const ctr=(left+right)/2,w=right-left+.168
    room(left-.084,right+.084,10.58,2.894)
    storefront(left,right,(doorLeft+doorRight)/2,(doorRight-doorLeft)/2,coffee?black:silver)
    box(coffee?brick:marble,ctr,5.27,y+3.186,w,10.51,.592)
    for(const [i,o] of obstacles.entries()){
      const u=(o.left+o.right)/2,d=(o.near+o.far)/2,b=o.right-o.left,l=o.far-o.near
      if(i===0||i===4){
        box(umber,u,d,y+.531,b,l,1.062)
        box(cream,u,d,y+1.088,b+.038,l+.05,.053)
        box(dark,u,d,y+1.292,.344,.08,.39)
        for(let x=o.left+.22;x<o.right;x+=.256)round(coffee?ivory:dark,x,d+.25,y+1.244,.096,.258)
      }else if(coffee&&i===1||!coffee&&i===3){
        for(let h=.29;h<1.93;h+=.303){
          box(wood,u,d,y+h,b,l,.055)
          for(let j=o.near+.15;j<o.far;j+=.27)box((j*10|0)%2?cream:brick,u,j,y+h+.131,b*.87,.168,.21)
        }
      }else{
        box(slate,u,d,y+.361,.128,.118,.722)
        box(wood,u,d,y+.758,b,.52,.079)
        for(const s of [-1,1])round(umber,u,d+s*.444,y+.231,.176,.462)
      }
    }
    board(ctr,10.39,y+1.92,w-.55,.914,coffee?'#1a1815':'#eee6da',coffee?'#ffcc32':'#523321',coffee?'COMPOSE  COFFEE':'한솥도시락',coffee?'ESPRESSO      LATTE     ADE':'도시락     덮밥     치킨마요')
  }
  // Brick pier, yellow valance and service window on the north half.
  for(let i=0;i<28;i++){
    box(brick,.14,-.086,y+.06+i*.12,.26,.256,.105)
    box(brick,4.722,-.086,y+.06+i*.12,.229,.256,.105)
  }
  board(2.4,-.309,y+3.054,4.8,.82,'#211e1a','#ffd72e','COMPOSE COFFEE')
  box(yellow,2.408,-.531,y+2.575,4.714,1.08,.084)
  box(yellow,2.408,-1.038,y+2.474,4.714,.05,.193)
  box(umber,1.402,-.114,y+.549,2.271,.299,1.098)
  box(black,1.402,-.288,y+1.119,2.299,.48,.078)
  for(let j=0;j<6;j++)box(lamp,.47+j*.759,-.667,y+2.478,.113,.183,.03)
  board(1.431,.117,y+2.055,2.224,.32,'#211a15','#f0e4c9','COFFEE   •   TAKE OUT')
  menu(4.39,-.12,y+.946,.512,1.78,'COFFEE')
  box(yellow,.312,-.654,y+5.105,.201,1.06,4.76)
  for(const s of [-1,1]){
    surface(.312+s*.114,-.654,y+5.105,1.05,4.76,c=>{
      c.fillStyle='#ffcf28';c.fillRect(0,0,1.05,4.76)
      c.translate(.52,2.38);c.rotate(Math.PI/2)
      lettering(c,'COMPOSE COFFEE',0,0,.421,4.52,'#231c15')
    },1,1,126).rotation.y=s*Math.PI/2
  }
  // White sign box, ribbed folding canopy and menu on the south half.
  board(7.07,-.323,y+3.165,4.5,.881,'#fff5e2','#9d3519','한 솥','따끈한 한 끼    도시락')
  box(yellow,7.06,-.312,y+2.706,4.51,.288,.074)
  surface(7.06,-.713,y+2.491,4.58,1.22,c=>{
    c.fillStyle='#393431';c.fillRect(0,0,4.58,1.22)
    c.fillStyle='#242423';for(let a=0;a<4.58;a+=.037)c.fillRect(a,0,.009,1.22)
    c.fillRect(0,1.13,4.58,.09)
  }).rotation.x=-1.17
  for(const x of [5.08,9.014])box(slate,x,-.571,y+2.266,.062,1.44,.038)
  board(5.64,-.103,y+1.492,1.162,.236,'#fff0cc','#8e351c','한솥  도시락')
  menu(8.653,-.142,y+1.093,.705,2.023,'한솥')
  box(ivory,9.11,-.605,y+4.467,.241,1.033,2.77)
  for(const s of [-1,1])surface(9.11+s*.132,-.605,y+4.467,1.032,2.77,c=>{
    c.fillStyle='#fffcf4';c.fillRect(0,0,1.032,2.77)
    c.fillStyle='#ffc527';c.fillRect(.426,.115,.18,.96)
    lettering(c,'한',.52,1.55,.554,.72,'#c84311')
    lettering(c,'솥',.52,2.195,.554,.72,'#c84311')
  }).rotation.y=s*Math.PI/2
  const top=y+13.97
  box(marble,4.66,5.32,y+8.692,9.32,10.55,10.504)
  tiles(4.66,y+8.692,9.32,10.504,.308,'#bdb9b1')
  for(let j=0;j<3;j++){
    const v=y+4.969+j*3.204
    for(const x of [1.72,7.64])sash(x,v,2.239,1.547,true)
    sash(4.68,v,1.926,j?2.29:1.64,true)
    for(let a=0;a<5;a++){
      box(opaque,9.343,1.32+a*1.889,v,.07,1.776,1.8)
      box(silver,9.386,1.31+a*1.889,v,.043,.057,1.82)
    }
    box(dark,9.355,5.26,v-1.011,.106,10.44,.115)
    if(j){
      for(let i=0;i<27;i++){
        const angle=(i/26-.5)*Math.PI,u=4.67+Math.sin(angle)*1.15,d=-Math.cos(angle)*1.15
        f.box(cream,u,v-1.25,-d,.168,.269,.163,angle)
        if(i<=13)box(cream,4.67,d,v-1.25,Math.abs(u-4.67)*2+.071,.156,.233)
        f.box(silver,u,v-.673,-d,.031,.98,.038,angle)
        for(const height of [-.24,-.338,-1.051])f.box(silver,u,v+height,-d,.161,.048,.044,angle)
      }
    }
  }
  box(marble,4.661,5.25,top,9.59,10.92,.147)
  for(let i=0;i<28;i++){
    const dx=(i-13.5)*.087
    box(cream,4.68+dx,-.48,top-.408+Math.sqrt(1.52-dx*dx)*.47,.091,1.24,.159)
  }
  for(const x of [4.564,5.634]){
    box(cream,x,-.258,y+3.76,.998,.424,.61)
    surface(x,-.487,y+3.76,.951,.559,c=>{
      c.fillStyle='#d7d0bf';c.fillRect(0,0,.951,.559)
      for(let i=0;i<17;i++){
        c.fillStyle=i%2?'#a6a095':'#393a38'
        c.beginPath();c.arc(.326,.279,.246-i*.014,0,2*Math.PI);c.fill()
      }
    })
  }
  // Parking office and recessed industrial frontage at the end of the driveway.
  box(grey,9.88,1.823,y+1.029,1.12,3.65,2.373)
  box(ivory,9.883,1.832,y+2.26,1.323,3.784,.144)
  box(silver,9.88,-.028,y+.964,.942,.092,2.057)
  for(let i=0;i<8;i++)for(const h of [.16,1.454])box(slate,9.88,-.084,y+h+i*.041,.612,.023,.024)
  box(opaque,10.462,1.761,y+1.33,.043,3.171,.996)
  box(dark,11.275,10.64,y+2.85,3.91,1.75,5.96)
  board(11.28,9.719,y+4.95,3.89,.926,'#ebe7dd','#92733c','안암동 최고 가격   프리미엄 헬스장')
  board(11.28,9.713,y+3.459,3.84,1.93,'#15213d','#fff','NO.1   GRAND OPEN','FITNESS')
  box(slate,11.25,4.896,y-.171,3.8,9.79,.191)
  for(const u of kioskPosts){
    round(black,u,-2.91,y+.332,.072,.784)
    round(gold,u,-2.91,y+.627,.075,.045)
  }
  for(let j=0;j<5;j++)box(wood,6.945,-2.654-j*.127,y+.379,2.55,.107,.057)
  for(const u of [5.832,8.061]){
    box(dark,u,-2.91,y+.321,.083,.589,.075)
    for(const d of [-2.682,-3.131])box(black,u,d,y+.117,.082,.077,.417)
  }
}
