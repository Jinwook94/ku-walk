import type {RowKit} from './ku-anam138'
import {duck47 as y,gym47,menus47} from './chamsari-47-layout'

function chicken(c:CanvasRenderingContext2D,x:number,t:number,scale:number){
  c.save();c.translate(x,t);c.scale(scale,scale)
  const oval=(a:number,b:number,w:number,h:number,color:string)=>{
    c.fillStyle=color;c.strokeStyle='#622217';c.lineWidth=.021
    c.beginPath();c.ellipse(a,b,w,h,0,0,7);c.fill();c.stroke()
  }
  oval(-.206,-.42,.148,.12,'#c43127');oval(-.067,-.463,.161,.137,'#cd2e1b')
  oval(.101,-.406,.14,.111,'#c5251d')
  oval(-.03,.359,.417,.291,'#fbc538');oval(0,0,.443,.406,'#f7c326')
  for(const s of [-1,1]){
    oval(s*.145,-.062,.046,.082,'#34201f')
    oval(s*.145-.009,-.082,.014,.021,'#fff')
    oval(s*.255,.074,.074,.038,'#ef9141')
  }
  oval(.011,.12,.139,.135,'#902822');oval(.012,.065,.15,.062,'#ec6218')
  oval(-.278,.323,.169,.146,'#ffcf32')
  c.restore()
}

function restaurant(k:RowKit){
  const {box,surface,lettering,gradient,dark,silver,ivory,lamp}=k
  const orange=k.paint('#ea762b')
  for(const a of [.135,7.409])box(orange,a,-.055,y+1.39,.25,.31,2.78)
  box(orange,3.78,-.235,y+2.656,7.56,.639,.281)
  box(k.gold,3.77,-.207,y+3.31,7.55,.536,1.165)
  surface(3.77,-.49,y+3.31,7.53,1.163,c=>{
    gradient(c,7.54,1.17,'#fbc337','#e58220')
    c.fillStyle='#392a2b';c.fillRect(1.17,.903,4.53,.259)
    c.fillStyle='#f7ece6';c.fillRect(5.69,.903,1.84,.259)
    chicken(c,.687,.586,.861)
    c.font='900 .819px sans-serif';c.lineWidth=.118;c.lineJoin='round'
    c.textAlign='center';c.textBaseline='middle';c.strokeStyle='#3a2426'
    for(const [a,title,color] of [[2.44,'오리','#ffcf23'],[4.42,'날 닭','#fff7f5']] as const){
      c.strokeText(title,a,.459,1.948);c.fillStyle=color;c.fillText(title,a,.459,1.948)
    }
    lettering(c,'훈제오리 · 훈제삼겹 · 옛날통닭 · 닭발',3.438,1.043,.165,4.21,'#fff')
    lettering(c,'02-6949-2221',6.614,1.041,.176,1.66,'#362222')
    c.fillStyle='#a44026';c.beginPath();c.ellipse(6.337,.54,.543,.298,-.4,0,7);c.fill()
    for(let i=0;i<5;i++){
      c.fillStyle='#ef6240';c.beginPath();c.moveTo(5.87+i*.19,.51);c.lineTo(6.04+i*.19,.03);c.lineTo(6.08+i*.19,.41);c.fill()
    }
    for(let i=0;i<2;i++){
      c.fillStyle='#f9bf23';c.fillRect(6.84+i*.276,.294,.221,.472)
      c.fillStyle='#fff8ee';c.fillRect(6.827+i*.276,.24,.249,.153)
    }
  })
  for(const a of [.73,2.06,3.39,4.72,6.05,7.22])box(lamp,a,-.446,y+2.495,.217,.162,.049)
  for(const sign of [-1,1]){
    const blade=surface(.139+sign*.104,-.978,y+3.266,1.102,1.107,c=>{
      c.fillStyle='#fbd65b';c.beginPath();c.arc(.551,.552,.542,0,7);c.fill()
      chicken(c,.546,.449,.595)
      lettering(c,'오리날닭',.551,.845,.211,.934,'#652920')
    },.999)
    blade.rotation.y=sign*Math.PI/2
  }
  box(silver,.14,-.659,y+3.27,.064,1.028,.084)
  box(k.green,1.56,-.535,y+.024,2.684,1.121,.056)
  box(k.wood,5.951,-.782,y+.058,2.83,1.651,.119)
  surface(.469,-.157,y+1.29,.453,2.402,c=>{
    gradient(c,.46,2.41,'#f67c25','#f3aa19')
    for(const [j,t] of [...'300도 가마 훈연'].entries())lettering(c,t,.226,.164+.228*j,.201,.326,'#382326')
  })
  const hood=k.paint('#685753')
  k.f.box(hood,5.978,y+2.258,.914,1.91,.071,2.821,Math.PI/2,.266)
  box(hood,5.978,-1.812,y+1.939,2.827,.104,.191)
  surface(5.978,-1.874,y+1.937,2.795,.181,c=>lettering(c,'오리날닭',1.397,.098,.127,1.053,'#fff'),.999)
  for(const a of [4.607,7.344]){
    box(silver,a,-.924,y+1.992,.042,1.737,.042)
    box(silver,a,-.087,y+1.31,.055,.055,2.573)
  }
  for(const [u,w] of [[1.599,2.535],[5.904,2.775]]){
    surface(u,-.084,y+1.381,w,2.226,c=>{
      gradient(c,w,2.23,'#282622ba','#55463648')
      c.fillStyle='#c7c1ae50';c.fillRect(0,1.382,w,.56)
      for(let j=0;j<5;j++){
        c.fillStyle='#161e2370';c.fillRect(j*w/5+.05,1.42,w*.15,.43)
      }
      c.fillStyle='#eadababb';c.fillRect(0,1.473,w,.029)
      for(let j=0;j<4;j++){
        c.lineWidth=.012;c.strokeStyle='#1a151979';c.beginPath();c.moveTo(0,.23+j*.041)
        c.quadraticCurveTo(w*.49,.58+j*.044,w,.279+j*.058);c.stroke()
      }
    },.94)
  }
  for(const u of [2.936,4.437])box(silver,u,.062,y+1.227,.044,.065,2.387)
  const [u,d,w,t]=menus47[6]
  box(silver,u,d,y+.896,w,t,1.567)
  box(dark,u,d-.536,y+.916,w-.138,.038,1.141)
  for(let i=0;i<5;i++)box(silver,u,d-.572,y+.39+i*.262,w-.121,.052,.033)
  box(k.glass,u,d-.604,y+.917,w-.224,.014,1.091)
  for(const s of [-1,1])box(silver,u+s*.128,d-.239,y+1.796,.171,.228,.244)
  box(k.grey,4.945,-.396,y+.794,.58,.632,1.351)
  box(dark,4.945,-.721,y+1.079,.492,.031,.62)
  surface(4.945,-.742,y+1.081,.472,.592,c=>{
    gradient(c,.48,.6,'#263442','#483f3d')
    lettering(c,'오리날닭',.236,.13,.071,.388,'#fee299')
    for(let j=0;j<3;j++){c.fillStyle='#f4e3c7';c.fillRect(.036,.246+j*.098,.398,.06)}
  })
}

function outside(k:RowKit){
  const {box,surface,gradient,lettering,dark,silver,grey,ivory,random}=k
  box(grey,-1.16,1.956,y+1.225,2.32,4.01,3.21)
  box(k.wall,-1.16,-.121,y+2.548,2.316,.257,.476)
  for(let i=0;i<37;i++)box(i%5?grey:silver,-1.16,-.077,y-.188+i*.067,2.212,.084,.054)
  box(ivory,-1.154,-.196,y+2.827,2.397,.128,.131)
  box(ivory,-2.27,-.179,y+1.318,.139,.145,3.062)
  for(const [i,[a,d,w,t]] of menus47.entries()){
    if(i===6)continue
    if(i===8){
      k.round(grey,a,d,y+4.683,.105,10.26)
      for(const h of [1.88,3.4,5.01])k.round(silver,a,d,y+h,.126,.099)
      box(silver,a,d-.131,y+2.76,.207,.125,.39)
      continue
    }
    const h=i<3?1.95:i<6?.942:i===7?2.06:1.604
    const base=i<6?y+.052:y-.137
    box(dark,a,d,base+.036,w,t,.072)
    box(i===7?ivory:dark,a,d,base+h/2,w,.059,h)
    surface(a,d-.036,base+h/2,w,h,c=>{
      if(i===7||i===9){
        gradient(c,w,h,i===7?'#ffffff':'#efc751','#f1db98')
        const text=i===7?['운전면허','연수연습','장롱면허','2F']:['만','화','카','페']
        text.forEach((s,j)=>lettering(c,s,w/2,h*(.167+.209*j),w*(i===7?.231:.443),w*.94,i===7?'#b64d3d':'#241f25'))
        return
      }
      gradient(c,w,h,i===1||i===10?'#9f532e':'#2c2421','#181615')
      lettering(c,i===1||i===10?'Big Event':'오리날닭',w/2,h*.11,w*.151,w*.91,'#f9dda9')
      for(let j=0;j<3;j++){
        const x=w*.397,b=h*(.292+j*.268)
        c.fillStyle='#dcb682';c.beginPath();c.ellipse(x,b,w*.301,h*.103,0,0,7);c.fill()
        for(let q=0;q<44;q++){
          const ang=q*2.4,r=Math.sqrt(random())
          c.fillStyle=['#933b21','#e89547','#8b9a4a','#c0502a'][q%4]
          c.fillRect(x+w*(Math.cos(ang)*r*.223-.037),b+h*(Math.sin(ang)*r*.069-.017),w*.082,h*.036)
        }
        c.fillStyle='#f1e1c7';c.fillRect(w*.72,b,w*.245,.033)
      }
    })
  }
}

function upper(k:RowKit){
  const {box,wall,ivory,grey,surface,dark,lettering,gradient,random,silver}=k
  function masonry(a:number,t:number,w:number,h:number,d:number){
    return surface(a,d,t,w,h,c=>{
      gradient(c,w,h,'#7d625c','#a38477')
      for(let j=0;j<h/.089;j++)for(let i=-1;i<w/.242;i++){
        const v=random()
        c.fillStyle='rgb('+Math.round(95+v*47)+','+Math.round(49+v*31)+','+Math.round(40+v*33)+')'
        c.fillRect(i*.242+.121*(j%2),j*.089,.23,.078)
      }
    },1,1,124)
  }
  box(k.wood,3.78,.098,y+7.46,7.56,.19,7.24)
  masonry(3.78,y+7.46,7.56,7.24,-.015)
  masonry(-.009,y+5.29,10.22,11.43,5.11).rotation.y=-Math.PI/2
  masonry(11.172,y+5.29,10.22,11.43,5.11).rotation.y=Math.PI/2
  function glass(a:number,b:number,l:number,h:number,n:number){
    const w=b-a,t=h-l,u=(a+b)/2
    box(dark,u,-.055,(l+h)/2,w+.115,.12,t+.122)
    surface(u,-.127,(l+h)/2,w,t,c=>{
      gradient(c,w,t,'#526070','#231f22')
      for(let i=0;i<n;i++){
        c.fillStyle=i%2?'#abbaaf26':'#13191b50'
        c.fillRect(i*w/n,0,w/n,t)
        c.fillStyle='#c1c6bd26';c.fillRect(i*w/n+.074,t*.443,w/n-.142,t*.417)
      }
      for(let j=0;j<3;j++){
        c.lineWidth=.018;c.strokeStyle='#1514198a';c.beginPath();c.moveTo(0,.192+j*.121)
        c.quadraticCurveTo(w*.54,t*.347,w,t*.24+j*.115);c.stroke()
      }
    },1,1,106)
    for(let i=0;i<=n;i++)box(dark,a+i*w/n,-.158,(l+h)/2,.057,.083,t)
    for(const z of [l,h])box(grey,u,-.158,z,w,.096,.059)
  }
  for(let i=0;i<2;i++){
    const h=7.784+i*.627
    box(dark,4.047,-.152,y+h,1.967,.026,.041)
  }
  const pale=k.paint('#e8e5da')
  box(pale,3.782,-.063,y+5.564,7.536,.087,3.31)
  glass(1.14,6.476,y+3.917,y+6.137,6)
  surface(3.081,-.218,y+5.12,2.749,.513,c=>lettering(c,'G O S U',1.374,.254,.276,2.35,'#82d0e8'),.999)
  for(const a of [4.684,5.922])surface(a,-.21,y+5.001,.177,2.101,c=>{
    gradient(c,.18,2.11,'#1d1f27','#1c1e20')
    for(let i=0;i<14;i++){
      c.strokeStyle='#e2c361';c.lineWidth=.036;c.beginPath();c.moveTo(.001,.119+i*.15)
      c.lineTo(.087,.04+i*.15);c.lineTo(.176,.119+i*.15);c.stroke()
    }
  })
  glass(.866,1.304,y+7.53,y+9.524,1)
  glass(3.055,5.06,y+7.616,y+9.364,2)
  glass(5.87,6.36,y+7.62,y+9.376,1)
  for(let i=0;i<3;i++)box(silver,4.058,-.327,y+7.753+i*.272,2.209,.058,.056)
  for(const a of [3.032,5.081])box(silver,a,-.327,y+7.96,.048,.067,.86)
  box(k.wood,5.454,4.564,gym47+4.72,8.68,9.134,2.49)
  masonry(5.454,gym47+4.72,8.68,2.49,-.023)
  glass(2.16,6.222,y+11.42,y+12.831,4)
  box(pale,5.48,4.32,y+13.405,8.96,9.88,.193)
  box(k.wood,9.299,2.609,y+12.01,3.714,5.15,3.772)
  glass(8.148,10.612,y+5.757,y+13.462,2)
  box(ivory,9.289,2.291,y+13.921,4.1,6.19,.172)
  box(dark,9.289,-.826,y+14.015,4.186,.086,.124)
  function panel(u:number,t:number,w:number,h:number,bg:string,text:string,ink:string,size:number){
    box(dark,u,-.325,y+t,w+.048,.223,h+.046)
    surface(u,-.45,y+t,w,h,c=>{
      gradient(c,w,h,bg,bg)
      lettering(c,text,w/2,h*.493,size,w*.956,ink)
    })
  }
  panel(3.764,6.692,7.469,1.156,'#d7d4d0','','#211f22',.52)
  surface(3.764,-.461,y+6.692,7.459,1.129,c=>{
    lettering(c,'고수의운전면허',2.618,.566,.592,4.17,'#242730',true)
    lettering(c,'면허·연수',5.772,.564,.541,2.156,'#e3b122')
  },.999)
  panel(3.749,10.354,7.467,1.29,'#dfd3bf','','#35251f',.5)
  surface(3.749,-.466,y+10.354,7.443,1.277,c=>{
    for(const a of [.156,5.911]){c.fillStyle='#252a2f';c.fillRect(a,.171,1.365,.931)}
    lettering(c,'프리미엄',.839,.419,.217,1.219,'#eee')
    lettering(c,'그룹피티',.839,.836,.237,1.219,'#eee')
    lettering(c,'근력학교',3.731,.643,.936,3.861,'#27252a')
    lettering(c,'921',6.59,.405,.316,1.069,'#eee')
    lettering(c,'5354',6.59,.815,.312,1.069,'#eee')
  },.999)
  panel(9.433,8.114,2.323,3.987,'#22252a','','#fff',.4)
  surface(9.433,-.468,y+8.114,2.292,3.941,c=>{
    for(const [i,t] of ['근력학교','그룹 피티','체력 향상','지방 감량','삼대 오백','t.921.5354'].entries())
      lettering(c,t,1.148,.343+.647*i,.399,2.08,'#efe7d2')
  },.999)
  panel(9.354,3.011,3.544,.812,'#221d29','아이언맨즈헤어','#eeeaf3',.439)
  panel(9.354,4.118,3.544,1.375,'#eeeef0','','#222',.442)
  surface(9.354,-.463,y+4.118,3.49,1.342,c=>{
    lettering(c,'고수의운전면허',1.745,.49,.417,3.173,'#20222b')
    c.fillStyle='#ebb839';c.fillRect(.513,.891,2.454,.303)
    lettering(c,'이용문의 02-929-0907',1.749,1.053,.181,2.31,'#171822')
  },.999)
  box(wall,9.324,-.081,y+5.313,3.596,.188,.873)
  surface(7.681,-.239,y+1.978,.333,.424,c=>{
    gradient(c,.34,.43,'#233241','#152237')
    lettering(c,'47',.167,.209,.192,.29,'white')
  })
  for(const [d,h] of [[1.932,4.225],[4.589,4.409],[6.46,4.244]]){
    box(silver,-.306,d,y+h,.573,1.066,.819)
    surface(-.603,d,y+h,1.018,.779,c=>{
      gradient(c,1.02,.78,'#cec9bf','#8d8a85')
      c.fillStyle='#29292c';c.beginPath();c.arc(.396,.39,.331,0,7);c.fill()
      c.strokeStyle='#a8a6a0';c.lineWidth=.011
      for(let i=1;i<13;i++){c.beginPath();c.arc(.396,.39,.026*i,0,7);c.stroke()}
      for(let i=0;i<12;i++){
        c.beginPath();c.moveTo(.396,.39);c.lineTo(.396+.334*Math.cos(i*.524),.39+.334*Math.sin(i*.524));c.stroke()
      }
      for(let i=0;i<18;i++){c.fillStyle='#656768';c.fillRect(.8,.13+.029*i,.15,.012)}
    }).rotation.y=-Math.PI/2
    box(grey,-.328,d,y+h-.458,.675,1.215,.082)
    box(ivory,-.13,d+.636,y+h-.618,.072,.073,1.486)
  }
  for(const h of [3.292,3.433,5.102])box(ivory,-.108,4.812,y+h,.068,9.388,.061)
  for(const d of [1.106,5.703,8.826])box(grey,-.082,d,y+5.424,.096,.103,10.912)
  const blade=surface(11.06,-.852,y+7.992,1.231,4.51,c=>{
    gradient(c,1.24,4.52,'#1b1a1f','#272332')
    for(const [i,t] of [...'아이언맨즈헤어'].entries())lettering(c,t,.612,.337+i*.636,.424,1.051,'#fff')
  })
  blade.rotation.y=Math.PI/2
}
export function draw47(k:RowKit){
  restaurant(k)
  outside(k)
  upper(k)
}
