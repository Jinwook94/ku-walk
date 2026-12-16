import type {RowKit} from './ku-anam138'
import {ventiY,greekY,ricoY,upper45,posts45} from './chamsari-45-layout'

function pane(k:RowKit,l:number,r:number,b:number,t:number,n:number,alpha=.92){
  const w=r-l,h=t-b,m=(l+r)/2
  k.surface(m,-.079,(b+t)/2,w,h,c=>{
    k.gradient(c,w,h,'#364554','#1e1e24')
    for(let i=0;i<n;i++){
      const a=i*w/n,p=w/n
      c.fillStyle=i%2?'#94a2a140':'#90969826'
      c.fillRect(a,.016,p,h)
      c.fillStyle='#cad2be36'
      c.fillRect(a,.47*h,p,.494*h)
      c.fillStyle='#1516235c'
      for(let j=0;j<3;j++)c.fillRect(a+(.05+.33*j)*p,.56*h,p*.214,h*.159)
    }
    for(let i=0;i<4;i++){
      c.strokeStyle='#0f111747';c.lineWidth=.016
      c.beginPath();c.moveTo(0,h*.48+i*.044);c.quadraticCurveTo(w*.41,.214*h,w,.22*h+i*.09);c.stroke()
    }
  },alpha,1,102)
  for(let i=0;i<=n;i++)k.box(k.dark,l+w*i/n,-.087,(b+t)/2,.056,.119,h)
  for(const y of [b,t])k.box(k.dark,m,-.089,y,w,.13,.066)
}

function coffeeBanner(k:RowKit,l:number,r:number){
  const m=(l+r)/2,w=r-l
  k.box(k.grey,m,-.105,27.128,w,.369,1.113)
  k.surface(m,-.306,27.128,w,1.103,c=>{
    k.gradient(c,w,1.11,'#686464','#948f8f')
    for(let i=0;i<w;i+=1.28){c.fillStyle='#4a414245';c.fillRect(i,0,.012,1.108)}
    c.fillStyle='#433e3d';c.fillRect(w/2-1.572,.72,2.69,.308)
    k.lettering(c,'THE VENTI',w/2-.22,.398,.612,2.717,'#ff693c')
    k.lettering(c,'—  COFFEE & BEVERAGE  —',w/2-.214,.873,.121,2.56,'white')
    c.fillStyle='#ef633a';c.beginPath();c.roundRect(w/2+1.222,.098,.529,.707,.069);c.fill()
    c.fillStyle='#fff5ee';c.beginPath();c.moveTo(w/2+1.303,.319);c.lineTo(w/2+1.668,.319)
    c.lineTo(w/2+1.594,.687);c.lineTo(w/2+1.384,.687);c.fill()
    k.lettering(c,'V',w/2+1.486,.212,.161,.29,'#fff')
    if(w>5.1)k.lettering(c,'더벤티 473호  고대점',.471,.375,.067,.844,'#fff')
  })
  k.box(k.silver,m,-.201,27.728,w,.561,.086)
}

function venti(k:RowKit,n:RowKit){
  const {box,surface,lettering,gradient,dark,grey}=k
  coffeeBanner(k,0,5.21)
  coffeeBanner(n,6.72,14.55)
  pane(n,6.86,14.42,ventiY,26.55,5,.39)
  n.box(n.dark,10.641,.048,ventiY+.106,7.672,.165,.212)
  n.surface(10.651,-.174,25.244,7.519,2.2,c=>{
    c.fillStyle='#9bb1bb7c';c.fillRect(0,1.496,7.52,.704)
    for(const [j,x] of [1.24,1.829,2.48,4.562,5.214,5.921].entries()){
      const h=[.941,1.212,.849,1.327,1.059,1.264][j]
      c.save();c.translate(x,1.663);c.rotate((j%3-1)*.163)
      c.fillStyle=['#673519','#d49751','#efbc68','#d94860','#ec8064','#ee3737'][j]
      c.beginPath();c.moveTo(-.317,-h);c.lineTo(.317,-h);c.lineTo(.217,0);c.lineTo(-.217,0);c.fill()
      c.fillStyle='#f6e9dc';c.fillRect(-.334,-h,.668,.043)
      for(let t=0;t<16;t++){
        c.fillStyle=j<3?'#fff0db48':'#ffcfbe80';c.fillRect(k.random()*.432-.216,-h+k.random()*h*.69,.043,.064)
      }
      n.lettering(c,'THE VENTI',0,-h*.54,.081,.423,'#fff')
      c.restore()
    }
    n.lettering(c,'MORE DELICIOUS',3.611,.789,.146,1.768,'white')
    n.lettering(c,'MORE ABSOLUTE',3.611,1.044,.145,1.781,'white')
  },.994,1,146)
  box(grey,.147,.017,25.326,.367,.374,2.596)
  box(dark,2.584,-.52,26.478,5.123,1.047,.076)
  box(dark,2.584,-1.012,26.339,5.126,.079,.228)
  surface(2.584,-1.059,26.339,5.07,.225,c=>lettering(c,'The Venti is Lovely',2.531,.112,.158,2.062,'#fff',true),.999)
  surface(3.731,-.094,24.67,1.391,.664,c=>{
    gradient(c,1.4,.67,'#ef6a42','#bb502a')
    lettering(c,'TAKE',.695,.183,.276,1.063,'#fff')
    lettering(c,'OUT',.695,.475,.269,.873,'#fff')
  })
  for(const u of [.347,4.987]){
    surface(u,-.217,25.299,.558,1.873,c=>{
      gradient(c,.56,1.88,'#ede1e1','#9171a3')
      lettering(c,u<1?'주문은 여기':'THE VENTI',.28,.269,.093,.515,'#513068')
      c.fillStyle='#8b527e';c.fillRect(.084,.416,.391,.613)
      for(let j=0;j<6;j++){c.fillStyle='#fff8ee';c.fillRect(.081,1.161+j*.09,.382,.039)}
    })
  }
  // The counter opens under the awning. Smoked glass is confined to the transom.
  surface(3.583,-.128,26.025,2.945,.289,c=>{
    gradient(c,2.95,.29,'#202024','#15151a')
    lettering(c,'THE VENTI    •    PICK UP',1.47,.144,.119,2.578,'#fc9c64')
  })
  for(let j=0;j<4;j++){
    box(dark,2.653+j*.617,.311,25.156,.436,.387,.125)
    box(grey,2.653+j*.617,.307,25.391,.209,.243,.346)
    box(dark,2.653+j*.617,.336,25.587,.374,.362,.073)
  }
  for(let i=0;i<3;i++)box(k.lamp,1.113+i*1.471,-.629,26.423,.42,.087,.032)
}

function shops(k:RowKit){
  const {box,dark,ivory,surface,lettering,gradient}=k
  const blue=k.paint('#558ac2')
  box(ivory,6.989,-.095,27.151,3.557,.354,1.236)
  surface(6.989,-.286,27.151,3.547,1.219,c=>{
    gradient(c,3.55,1.22,'#efe4e0','#ccc4bb')
    c.fillStyle='#655d553f'
    for(let i=0;i<18;i++)c.fillRect(.21*i,0,.009,1.22)
    for(let j=0;j<6;j++)c.fillRect(0,.21*j,3.55,.009)
    c.fillStyle='#f4d578';c.beginPath();c.arc(1.777,.52,.431,0,7);c.fill()
    c.strokeStyle='#639dd6';c.lineWidth=.055;c.stroke()
    c.beginPath();c.arc(1.753,.544,.286,.52,5.712)
    c.lineTo(2.031,.572);c.lineTo(1.942,.58);c.lineTo(1.91,.722);c.stroke()
    lettering(c,'GREEK DAY',1.777,1.02,.178,1.409,'#4176ad')
    lettering(c,'스무스한 하루, 그릭데이',.605,.827,.089,1.104,'#4176ad')
    lettering(c,'고려대점',3.162,.827,.094,.591,'#4176ad')
  })
  for(const u of [5.559,7.103])box(blue,u,-.044,25.452,.079,.115,2.408)
  for(const y of [24.31,26.616])box(blue,6.331,-.044,y,1.625,.112,.099)
  surface(7.894,-.108,25.392,1.259,1.813,c=>{
    gradient(c,1.26,1.82,'#dc3e31','#bf322a')
    for(let i=0;i<2;i++){
      c.fillStyle='#f2cb4b';c.fillRect(.057,.033+i*.9,.412,.788)
      lettering(c,'BEST MENU',.845,.291+i*.9,.079,.692,'#f6e9d8')
      for(let j=0;j<4;j++){c.fillStyle='#e6cfb5';c.fillRect(.54,.411+i*.9+j*.074,.536,.018)}
    }
  })
  for(let i=0;i<3;i++)box(k.silver,6.341,-.028,24.936+i*.104,1.383,.016,.031)
  box(ivory,10.469,-.153,27.168,3.38,.47,1.101)
  box(ivory,10.47,-.421,26.538,3.391,.842,.077)
  for(let i=0;i<21;i++)box(i%2?k.red:ivory,8.921+i*.154,-.793,26.441,.153,.054,.157)
  surface(10.504,-.087,24.994,3.096,1.13,c=>{
    gradient(c,3.1,1.13,'#f7e4e2','#efe4e3')
    for(const x of [.497,2.627])for(let i=0;i<3;i++){
      c.fillStyle='#a27d57';c.fillRect(x-.231+.212*i,.238,.023,.715)
      for(let j=0;j<4;j++){
        c.fillStyle=['#cb3241','#f99c4e','#94ad48'][(i+j)%3]
        c.beginPath();c.arc(x-.219+.212*i,.298+j*.142,.083,0,7);c.fill()
      }
    }
    lettering(c,'ASMR',1.555,.295,.241,.957,'#8e2435')
    lettering(c,'왕가탕후루',1.555,.681,.184,.982,'#c33246')
    c.fillStyle='#bd3346';c.fillRect(0,1.04,3.1,.091)
  })
  surface(10.34,-.094,25.963,2.756,.687,c=>{
    lettering(c,'REAL 100%',1.374,.146,.186,1.548,'white')
    lettering(c,'생과일 탕후루',1.374,.424,.129,1.221,'#ffc062')
  },.99)
  box(dark,9.749,-.061,25.621,.039,.094,2.454)
  box(k.silver,9.583,-.145,25.391,.047,.086,.578)
  box(k.grey,13.789,-.186,27.278,3.459,.578,1.491)
  surface(13.789,-.491,27.278,3.438,1.463,c=>{
    gradient(c,3.45,1.47,'#827e80','#535157')
    c.save();c.translate(.429,.69);c.rotate(.649);c.fillStyle='#a63449'
    c.beginPath();c.arc(0,-.218,.191,0,7);c.fill();c.fillRect(-.071,-.069,.142,.478);c.restore()
    lettering(c,'RICOSTAR   B1',1.994,.444,.308,2.492,'#ffd34f')
    lettering(c,'코인',1.053,.971,.474,.959,'#87d463')
    lettering(c,'노래연습장',2.415,.971,.424,1.725,'#de5662')
  })
}

function brick(k:RowKit,l:number,r:number,b:number,t:number){
  const w=r-l,h=t-b
  k.surface((l+r)/2,-.018,(b+t)/2,w,h,c=>{
    k.gradient(c,w,h,'#665452','#967e72')
    for(let j=0;j<h/.091;j++)for(let i=-1;i<w/.242;i++){
      const v=k.random()
      c.fillStyle='rgb('+Math.round(88+v*49)+','+Math.round(46+v*32)+','+Math.round(33+v*36)+')'
      c.fillRect(i*.242+.121*(j%2),j*.091,.226,.08)
    }
  },1,1,105)
}

function finishUpper(k:RowKit,n:RowKit){
  const {box,paint,dark,grey}=k
  const clay=paint('#784633'),edge=paint('#d4ccc2')
  box(clay,7.71,7.275,34.68,15.42,14.55,6.412)
  box(clay,9.715,7.38,38.815,11.41,13.972,1.918)
  box(grey,9.716,7.318,39.795,11.551,14.352,.159)
  box(edge,7.698,7.23,37.969,15.708,14.872,.139)
  // Leave actual openings behind the first band of glass on both streets.
  for(const [kit,w,posts] of [[k,15.42,[[0,.117],[5.068,5.404],[8.562,8.987],[12.05,15.42]]],
      [n,14.55,[[0,.483],[6.503,6.89],[14.4,14.55]]]] as const){
    brick(kit,0,w,30.364,37.891)
    kit.box(clay,w/2,.071,30.922,w,.142,1.116)
    for(const [l,r] of posts){
      brick(kit,l,r,27.673,30.364)
      kit.box(clay,(l+r)/2,.064,29.019,r-l,.128,2.692)
    }
  }
  for(const [l,r] of [[27.673,28.251],[29.473,30.364]])n.box(clay,3.494,.082,(l+r)/2,6.058,.161,r-l)
  box(edge,6.071,-.031,27.824,12.142,.204,.165)
  n.box(edge,10.664,-.033,27.824,7.719,.216,.165)
  n.box(grey,10.68,-.148,28.549,7.691,.077,.058)
  n.box(grey,10.68,-.148,29.945,7.691,.077,.058)
  const roof=paint('#443535')
  box(roof,9.323,.545,39.774,9.312,1.517,.162)
  box(clay,13.923,1.261,39.113,2.993,2.652,2.808)
  box(grey,13.943,1.174,40.548,3.33,3.26,.152)
  pane(k,12.514,15.094,28.144,40.092,1)
  for(let i=0;i<5;i++)box(grey,13.804,-.158,30.367+i*2.312,2.64,.136,.063)
  for(const kit of [k,n]){
    const a=kit===k?.117:6.89,b=kit===k?5.068:14.40
    pane(kit,a,b,27.804,30.383,kit===k?4:5,.55)
    pane(kit,a,b,31.443,33.667,kit===k?4:5)
    kit.box(dark,(a+b)/2,-.097,30.918,b-a,.272,1.042)
    kit.surface((a+b)/2,-.247,30.918,b-a,1.036,c=>{
      kit.gradient(c,b-a,1.04,'#363136','#443f41')
      kit.lettering(c,'CHIPOLEON',(b-a)/2,.514,.54,b-a-.41,'#595556')
    })
  }
  for(const [l,r] of [[5.404,8.562],[8.987,12.05]]){
    pane(k,l,r,27.823,30.344,1,.58)
    pane(k,l,r,31.533,33.669,1)
    pane(k,l+.576,r-.588,34.888,36.497,2)
    box(edge,(l+r)/2,-.111,36.622,r-l-.932,.28,.122)
  }
  box(dark,8.727,-.167,30.944,6.847,.211,1.003)
  k.surface(8.727,-.284,30.944,6.819,.983,c=>{
    k.gradient(c,6.82,.99,'#383338','#443e42')
    k.lettering(c,'CHIPOLEON',3.107,.505,.657,5.634,'#575258')
  })
  pane(n,.483,6.503,28.251,29.473,5)
  pane(n,.483,6.503,31.375,32.748,5)
  pane(n,.483,6.503,35.12,36.46,5)
  const blade=paint('#e86a39')
  box(blade,5.156,-.771,30.229,.189,1.544,4.309)
  for(const s of [-1,1])k.surface(5.156+s*.109,-.771,30.229,1.492,4.279,c=>{
    k.gradient(c,1.5,4.28,'#f1efe9','#dcdad3')
    c.fillStyle='#e66438';c.fillRect(0,2,1.5,2.28)
    c.translate(.738,3.17);c.rotate(Math.PI/2);k.lettering(c,'THE VENTI',0,0,.274,2.05,'#fff')
  }).rotation.y=s*Math.PI/2
}

function alley(n:RowKit){
  const {box,surface,dark,lettering,gradient,ivory}=n
  const pink=n.paint('#dc597e'),edge=n.paint('#af4462')
  box(n.slate,4.342,-.148,27.087,4.619,.411,1.19)
  box(pink,4.235,.056,25.331,4.363,.139,2.515)
  for(let j=0;j<6;j++)for(let i=0;i<4;i++){
    box(edge,2.421+j*.723,-.025,24.424+i*.601,.653,.041,.552)
    box(pink,2.421+j*.723,-.051,24.424+i*.601,.607,.024,.512)
  }
  for(const u of [4.152,4.341])box(dark,u,-.11,25.362,.046,.091,.336)
  brick(n,6.45,6.816,24.031,26.588)
  box(n.slate,1.061,-.232,26.983,2.138,.611,1.611)
  surface(1.061,-.553,26.983,2.13,1.604,c=>{
    gradient(c,2.13,1.61,'#585762','#373842')
    lettering(c,'코인',1.063,.514,.548,1.253,'#fff')
    lettering(c,'노래',1.063,1.114,.548,1.253,'#fff')
  })
  for(const a of [.216,1.948])surface(a,-.097,25.265,.351,1.369,c=>{
    gradient(c,.36,1.37,'#f4f3ea','#c4c1b6')
    lettering(c,'500',.176,.36,.142,.334,'#262628')
    lettering(c,'500',.176,.997,.142,.334,'#262628')
  })
  for(let j=0;j<4;j++)box(ivory,1.897,1.94+j*1.232,24.664-j*.746,.034,.842,.089)
}

function street(k:RowKit,n:RowKit){
  const {box,round,grey,silver,surface,lettering,gradient}=k
  for(const [i,[u,d,r]] of posts45.entries()){
    if(i===1){
      box(silver,u,d,24.952,.708,.227,1.512)
      surface(u,d-.124,24.952,.692,1.496,c=>{
        gradient(c,.7,1.5,'#fff','#d6d1c9')
        lettering(c,'GREEK DAY',.344,.151,.099,.613,'#307db0')
        for(let j=0;j<4;j++){
          c.fillStyle='#76accc';c.fillRect(.053,.282+j*.303,.244,.24)
          c.fillStyle='#463f3e';c.fillRect(.324,.313+j*.303,.304,.036)
        }
      })
    }else if(i===3){
      round(k.dark,u,d,24.49,r,.841)
    }else{
      round(grey,u,d,28.961,r,10.675)
      for(const y of [25.192,26.735,28.49,29.078,31.97])round(silver,u,d,y,r+.02,.094)
      for(let j=0;j<8;j++)round(j%2?k.gold:k.dark,u,d,24.188+j*.123,r+.014,.116)
      box(silver,u+.156,d,30.441,.397,.388,.623)
    }
  }
  box(silver,1.703,-1.93,28.836,2.12,.052,.053)
  surface(1.49,-1.976,28.784,2.427,.624,c=>{
    gradient(c,2.43,.63,'#254d86','#19345b')
    c.strokeStyle='white';c.lineWidth=.018;c.strokeRect(.037,.032,2.353,.552)
    lettering(c,'고려대로24길',1.212,.197,.205,1.891,'#fff')
    lettering(c,'41   Goryeodae-ro 24-gil   45',1.212,.421,.117,2.194,'#fff')
  })
  n.box(n.silver,9.004,-.778,27.365,.041,.291,1.221)
  n.surface(9,-.944,27.158,1.056,.318,c=>{
    gradient(c,1.06,.32,'#f5f3eb','#d9d8d1')
    n.lettering(c,'일방통행',.528,.156,.189,.918,'#21252b')
  })
  n.surface(9,-.958,27.81,.921,.921,c=>{
    c.fillStyle='#cd3433';c.beginPath();c.arc(.46,.46,.453,0,7);c.fill()
    c.fillStyle='#eeeae4';c.beginPath();c.arc(.46,.46,.377,0,7);c.fill()
    c.strokeStyle='#cd3433';c.lineWidth=.058;c.beginPath();c.moveTo(.161,.201);c.lineTo(.746,.718);c.stroke()
    c.strokeStyle='#1b1a20';c.lineWidth=.104;c.beginPath();c.moveTo(.689,.607)
    c.quadraticCurveTo(.554,.232,.341,.459);c.stroke()
    c.fillStyle='#1b1a20';c.beginPath();c.moveTo(.204,.559);c.lineTo(.293,.331);c.lineTo(.469,.525);c.fill()
  },.999)
}

export function front45(k:RowKit,n:RowKit){
  venti(k,n)
  shops(k)
  finishUpper(k,n)
  alley(n)
  street(k,n)
}
