import type {RowKit} from './ku-anam138'
import {frontage} from './chamsari-glazing'
import {butcherFloor as floor,depth,width,core,mid,cut,boards} from './chamsari-butcher-layout'
const y=floor(0),corner=cut*Math.SQRT2,span=depth-cut
const ink='#17171f',white='#fff9f1',scarlet='#dd3b33',navy='#182b67'
function masonry(k:RowKit,l:number,r:number,base:number){
  const {box,random,surface}=k
  const h=floor(5)-base,w=r-l,x=(l+r)/2
  box(k.wall,x,.109,base+h/2,w,.206,h)
  surface(x,-.008,base+h/2,w,h,c=>{
    c.fillStyle='#a28272';c.fillRect(0,0,w,h)
    const reds=['#a55341','#a75341','#ad5c48','#af624b','#ac5942','#b96550','#994937']
    for(let j=0;j<h/.086;j++)for(let i=0;i<=w/.217;i++){
      const a=i*.217-(j%2)*.109,b=j*.086
      c.fillStyle=reds[Math.floor(random()*reds.length)];c.fillRect(a,b,.209,.079)
      c.fillStyle='#e4927138';c.fillRect(a,b,.204,.013)
      c.fillStyle='#50281b42';c.fillRect(a,b+.072,.204,.007)
    }
    for(let i=0;i<54;i++){
      const x=w*random()
      c.fillStyle='#42251b0a';c.fillRect(x,0,.03+random()*.27,h*random())
    }
  },1,1,94)
  box(k.slate,x,-.017,floor(5)+.048,w+.052,.341,.096)
}
function windowBay(k:RowKit,x:number,n:number,w:number,text='',count=3){
  const {box,dark,silver,surface,lettering}=k
  const h=n===1?1.76:n===2?1.845:1.62,t=floor(n)+1.683
  box(dark,x,-.039,t,w+.134,.122,h+.124)
  surface(x,-.109,t,w,h,c=>{
    k.gradient(c,w,h,n===2?'#4e3d39':'#435660',n===1?'#956651':'#acb8b6')
    for(let i=0;i<count;i++){
      c.fillStyle=i%2?'#9fb8c947':'#51363444';c.fillRect(w*i/count,0,w/count,h)
    }
    c.fillStyle='#c9d5dd30';c.beginPath();c.moveTo(0,h*.37);c.lineTo(w,h*.09);c.lineTo(w,h*.43);c.lineTo(0,h*.78);c.fill()
    if(text==='SS'){
      c.fillStyle='#efece0';c.fillRect(.06,h-.443,w-.12,.389)
      lettering(c,'SS',w*.32,h-.438,.635,w*.526,white,true)
      lettering(c,'SS',w*.32,h-.433,.59,w*.506,ink,true)
      lettering(c,'헤어',w*.731,h-.318,.352,w*.392,ink)
    }else if(text)lettering(c,text,w/2,h-.356,.485,w-.237,'#e7dbff',true)
  },1,1,155)
  for(let i=0;i<=count;i++)box(n<3?dark:silver,x-w/2+w*i/count,-.124,t,.041,.067,h)
  box(k.tile,x,-.121,t-h/2-.044,w+.174,.276,.092)
  box(k.red,x,-.082,t+h/2+.099,w+.222,.3,.149)
}
function upper(k:RowKit,left:RowKit,bevel:RowKit,right:RowKit,rear:RowKit){
  masonry(k,cut,width,y+2.531);masonry(left,0,span,y+2.531)
  masonry(bevel,0,corner,y+2.531);masonry(right,0,depth,y);masonry(rear,0,width,y)
  for(let n=1;n<=4;n++){
    for(let j=0;j<4;j++)windowBay(left,2.015+3.702*j,n,3.092,n===1?'SS':n===2?['Private','Ping Pong','Club','24H'][j]:'')
    windowBay(k,5.033,n,3.979,n===1?'SS':n===2?'🏓':'')
    windowBay(bevel,corner/2,n,corner-.43,n===1?'SS':'',2)
    if(n>1){
      const t=floor(n)+1.731
      k.box(k.dark,9.967,-.047,t,3.348,.13,1.946)
      k.box(k.wood,9.967,-.111,t+.814,3.348,.255,.251)
      k.box(k.red,9.967,-.227,t-.732,3.493,.477,.719)
      for(let i=0;i<9;i++)k.box(i%2?k.leaf:k.green,8.537+i*.351,-.228,t-.254,.368,.326,.37+k.random()*.301)
      windowBay(rear,5.12,n,2.964)
    }
    if(n>=3)windowBay(right,11.437,n,2.626)
  }
  left.box(left.ivory,9.036,-.217,y+6.615,10.745,.323,1.227)
  left.surface(9.036,-.394,y+6.615,10.733,1.218,c=>{
    left.gradient(c,10.74,1.22,'#e6dce1','#cec8ca')
    left.lettering(c,'SS',4.41,.608,1.04,3.67,ink,true)
    left.lettering(c,'헤 어',6.994,.675,.611,2.246,ink)
  })
  left.box(left.red,7.729,-.154,y+9.843,14.532,.259,1.027)
  left.surface(7.729,-.298,y+9.843,14.521,1.018,c=>{
    left.gradient(c,14.53,1.02,'#c93532','#96272c')
    left.lettering(c,'24시·무인',2.113,.507,.584,3.367,white)
    left.lettering(c,'짱탁구장',6.877,.508,.854,5.297,white)
    left.lettering(c,'짱탁구장',6.877,.508,.797,5.185,'#264e99')
    left.lettering(c,'3F     24시간 OPEN',11.796,.488,.412,4.427,white)
  })
  bevel.box(bevel.red,corner/2,-.197,y+8.402,corner-.314,.226,2.811)
  bevel.surface(corner/2,-.323,y+8.402,corner-.33,2.799,c=>{
    bevel.gradient(c,corner,2.8,navy,'#293fb3')
    bevel.lettering(c,'🏓',1.065,.869,1.346,1.583,white)
    bevel.lettering(c,'3F',2.396,.402,.353,.672,white)
    c.fillStyle=scarlet;c.fillRect(0,1.252,corner,1.56)
    bevel.lettering(c,'24시·무인',1.418,1.576,.342,2.39,white)
    bevel.lettering(c,'짱탁구장',1.418,2.152,.569,2.695,white)
  })
  for(let i=0;i<15;i++){
    const u=1.14+i*.718
    k.round(k.wood,u,1.186,floor(5)+.432,.051,.937)
    k.box(i%2?k.leaf:k.green,u,1.186,floor(5)+1.058,.858,.716,.896+k.random()*.673,k.random()*.59-.286)
  }
}
function awning(k:RowKit,l:number,r:number){
  const w=r-l,x=(l+r)/2
  // Extend the two drip edges to meet the neighbouring 45-degree sheet.
  const start=l===cut||w===corner,end=r===span||w===corner
  const a=start?.429:0,b=end?.429:0
  k.box(k.green,x,-.265,y+2.742,w,.501,.424)
  const sheet=k.surface(x,-.575,y+2.908,w,1.28,c=>{
    k.gradient(c,w,1.28,'#4a8993','#77a0a0')
    for(let a=0;a<w;a+=.057){
      c.fillStyle='#225e6f70';c.fillRect(a,0,.015,1.28)
      c.fillStyle='#d0ece544';c.fillRect(a+.017,0,.013,1.28)
    }
  },1,1,107)
  sheet.rotation.x=-.803
  const positions=sheet.geometry.getAttribute('position')
  for(let i=0;i<positions.count;i++){
    const scale=positions.getY(i)<0?1:.11
    positions.setX(i,positions.getX(i)+(positions.getX(i)<0?-a:b)*scale)
  }
  positions.needsUpdate=true
  k.box(k.silver,x+(b-a)/2,-1.042,y+2.456,w+a+b,.082,.084)
  const signWidth=Math.min(4.418,w*.97)
  k.surface(x,-1.09,y+2.899,signWidth,.725,c=>{
    for(const [j,t] of ['고대','정육식당'].entries()){
      const u=signWidth*(j?.667:.167),max=signWidth*(j?.659:.327)
      k.lettering(c,t,u+.014,.37,.601,max,ink)
      k.lettering(c,t,u,.334,.578,max-.047,j?'#ed5650':'#e7e9f8')
    }
  },.997)
  for(let i=0;i<Math.ceil(w/2);i++)k.box(k.dark,l+(i+.5)*w/Math.ceil(w/2),-.527,y+3.501,.314,.193,.187)
}
function menu(k:RowKit,u:number,d:number){
  k.box(k.silver,u,d,y+.342,.575,.12,1.043)
  k.surface(u,d-.074,y+.457,.572,.792,c=>{
    k.gradient(c,.58,.8,navy,ink)
    const beef=u<1?u<.31:u>3.16
    c.fillStyle=scarlet;c.fillRect(0,.531,.58,.28)
    k.lettering(c,beef?'한우1+등급':'한돈1등급',.286,.111,.083,.548,white)
    k.lettering(c,beef?'9,500':'5,900',.286,.367,.161,.527,white)
    k.lettering(c,beef?'최고의 가성비':'정육식당',.286,.667,.111,.54,white)
  })
}
function grill(left:RowKit,b:RowKit){
  const {box,ivory,dark,surface,lettering}=left
  frontage(left,.141,span,depth-12.835,y,y+2.557)
  for(const x of [.097,3.714,13.421,span-.127])box(ivory,x,.02,y+1.297,.217,.267,2.594)
  awning(left,0,span);awning(b,0,corner)
  box(dark,8.394,-1.095,y+2.282,9.38,2.212,.095)
  box(left.tile,8.394,-2.169,y+2.147,9.38,.062,.282)
  for(const x of [3.753,13.029])box(dark,x,-1.623,y+.962,.045,.046,2.318)
  box(ivory,1.161,-.031,y+1.264,1.934,.14,2.528)
  surface(1.161,-.118,y+1.264,1.92,2.491,c=>{
    left.gradient(c,1.93,2.5,'#f4efe6','#d5c6ae')
    lettering(c,'도매 — 가공 — 판매직판',.96,.203,.142,1.834,ink)
    for(let i=0;i<6;i++){
      c.fillStyle=i%2?'#b44d44':'#e7907d'
      c.beginPath();c.ellipse(.95,.746+i*.157,.811,.272,.34,0,6.284);c.fill()
      c.strokeStyle='#f6d8bd';c.lineWidth=.054;c.stroke()
    }
    lettering(c,'고대정육식당',.96,2.104,.245,1.803,scarlet)
  })
  for(const [j,t] of ['한우1+등급','한돈1등급','꽃등심','삼겹살','생갈비','정육판매'].entries())
    surface(3.343,-.165,y+2.224-j*.343,.595,.34,c=>{
      c.fillStyle=white;c.fillRect(0,0,.6,.35)
      lettering(c,t,.297,.17,.106,.572,j%2?navy:scarlet)
    })
  box(ivory,depth-3.06,-.633,y+.309,1.039,1.043,.814)
  for(let i=0;i<8;i++)box(left.grey,depth-3.06,-1.163,y+.012+i*.083,.974,.045,.024)
  for(const [u,d] of boards.slice(0,2))menu(left,depth-d,u)
  box(left.gold,.83,-.503,y+.232,1.151,.137,.706)
  surface(.83,-.589,y+.232,1.14,.702,c=>{
    left.gradient(c,1.15,.71,'#f5dc4f','#eec93f')
    lettering(c,'주차금지',.57,.31,.202,1.063,scarlet)
    lettering(c,'고대정육식당',.57,.546,.112,1.05,ink)
  })
  frontage(b,0,corner,corner/2,y,y+2.543)
  b.box(b.dark,corner/2,-.048,y+2.378,corner,.158,.259)
  b.surface(corner/2,-.142,y+2.378,corner,.25,c=>{
    b.gradient(c,corner,.26,'#483725','#2d2217')
    b.lettering(c,'REASONABLE PRICE & BIG QUANTITY',corner/2,.123,.149,corner-.083,'#efe2bb')
  })
  for(const s of [-1,1]){
    const x=corner/2+s*1.182
    b.box(b.ivory,x,-.004,y+1.116,.795,.172,2.232)
    b.surface(x,-.104,y+1.261,.706,1.234,c=>{
      b.gradient(c,.71,1.24,'#d2b996','#c2a78a')
      b.lettering(c,'WANTED',.353,.164,.142,.68,'#4f3925')
      b.lettering(c,s===1?'🐷':'🐮',.353,.621,.451,.592,ink)
      b.lettering(c,s===1?'PIG MEAT':'BEEF',.353,1.063,.129,.68,ink)
    })
    menu(b,.31+s*.321,-.614)
  }
}
function side(k:RowKit){
  const {box,surface,lettering,dark,ivory,red}=k
  awning(k,cut,core)
  box(dark,(cut+core)/2,.08,y+1.276,core-cut,.16,2.552)
  surface((cut+core)/2,-.013,y+1.276,core-cut,2.55,c=>{
    for(let i=0;i<8;i++)for(let j=0;j<4;j++){
      const x=i*.765,b=j*.638
      c.fillStyle=(i+j)%2?'#593939':'#833634';c.fillRect(x,b,.765,.638)
      c.strokeStyle='#a49e93';c.lineWidth=.043;c.strokeRect(x,b,.765,.638)
      if((i+j)%2===0)lettering(c,'고대정육',x+.38,b+.311,.095,.655,white)
    }
  })
  for(const s of [-1,1]){
    box(ivory,mid+s*1.65,.03,y+1.29,.251,.25,2.58)
    box(dark,mid+s*1.81,-.56,y+.656,.483,.166,1.52)
    surface(mid+s*1.81,-.656,y+.656,.479,1.511,c=>{
      k.gradient(c,.48,1.52,s===1?navy:ink,'#332838')
      for(const [i,t] of (s===1?['OPEN','24시무인','짱탁구장','3F']:['구릉키친','INDIAN','NEPALI','B1']).entries())
        lettering(c,t,.24,.209+i*.333,.137,.463,i===2?'#ff9b76':white)
    })
  }
  box(red,mid,-.76,y-.142,2.342,1.52,.05)
  box(ivory,mid,-.195,y+2.554,3.66,.488,.412)
  surface(mid,-.451,y+2.554,3.65,.404,c=>{
    k.gradient(c,3.66,.41,'#fffcf8','#ccc6c7')
    lettering(c,'2F      SS  HAIR      2F',1.825,.204,.276,3.435,ink)
  })
  box(dark,mid,-.261,y+4.887,4.16,.551,4.258)
  surface(mid,-.555,y+4.887,4.149,4.237,c=>{
    k.gradient(c,4.16,4.24,'#412226','#150f1b')
    c.fillStyle='#ae4e37';c.beginPath();c.moveTo(0,.94)
    for(let i=0;i<=45;i++)c.lineTo(i*.093,.126+k.random()*.56)
    c.lineTo(4.16,.94);c.fill()
    lettering(c,'구릉키친',2.076,1.08,.164,1.684,white)
    lettering(c,"GURUNG'S KITCHEN",2.076,1.519,.479,3.847,'#ec5547')
    lettering(c,'INDIAN & NEPALI FUSION',2.076,1.93,.13,3.089,white)
    lettering(c,'인도네팔 요리 전문점',2.076,2.165,.201,3.214,white)
    lettering(c,'B1   서울 성북구 안암로 81-4',2.076,2.489,.105,3.1,white)
    for(const [i,t] of ['탈리세트','모모','비리야니','난','치킨커리','탄두리'].entries()){
      const x=.377+i*.679
      for(let j=0;j<53;j++){
        c.fillStyle=j?['#933e22','#d08433','#e2bc7e','#742e22','#65743c'][j%5]:white
        c.beginPath();c.arc(x+(j?k.random()-.5:0)*.375,3.055+(j?k.random()-.5:0)*.342,j?.054:.278,0,Math.PI*2);c.fill()
      }
      lettering(c,t,x,3.481,.088,.633,white)
    }
    lettering(c,'AND   VARIOUS OTHER MENU ITEMS',2.076,3.879,.093,3.593,white)
  })
  box(ivory,cut+.026,-.743,y+5.71,.186,1.472,3.921)
}
export function drawButcher(k:RowKit,left:RowKit,bevel:RowKit,right:RowKit,rear:RowKit){
  upper(k,left,bevel,right,rear);grill(left,bevel);side(k);skewer(k)
  left.surface(span+.743,cut-.132,y+5.71,1.464,3.906,c=>{
    left.gradient(c,1.47,3.91,'#f4ebe6','#d7cbc3')
    for(const [i,t] of ['SS','헤','어'].entries())left.lettering(c,t,.732,.679+i*1.249,.843,1.228,ink,i===0)
  })
}

function skewer(k:RowKit){
  const {box,red,ivory,dark,surface,lettering,wood,round}=k
  const u=13.382,b=24.962
  box(wood,u,.865,b+.926,2.42,1.986,1.85)
  box(red,u,.842,b+1.945,2.533,2.148,.247)
  box(dark,u,-.161,b+.87,1.702,.079,1.74)
  const shutter=k.paint('#563834')
  for(const s of [-1,1]){
    const x=u+s*.415
    for(let j=0;j<16;j++)box(shutter,x,-.217,b+.073+j*.106,.753,.046,.089)
    box(red,u+s*1.042,-.303,b+.896,.434,.488,1.792)
  }
  surface(u-1.042,-.558,b+.896,.428,1.788,c=>{
    k.gradient(c,.43,1.79,'#b43931','#8d2720')
    lettering(c,'SINCE',.214,.146,.101,.387,white)
    for(const [i,t] of [...'1983'].entries())lettering(c,t,.214,.431+i*.376,.307,.339,white)
  })
  surface(u+1.042,-.558,b+.896,.428,1.788,c=>{
    k.gradient(c,.43,1.79,'#b43931','#8d2720')
    for(const [i,t] of [...'안암골의 명물'].entries())lettering(c,t,.214,.169+i*.244,.222,.376,white)
  })
  box(red,u,-.282,b+2.856,1.763,.179,1.796)
  surface(u,-.383,b+2.856,1.756,1.792,c=>{
    k.gradient(c,1.76,1.8,'#df4338','#ad2526')
    c.strokeStyle=white;c.lineWidth=.016;c.strokeRect(.022,.022,1.712,1.748)
    for(const [i,t] of [...'안암꼬치'].entries())lettering(c,t,.439+i%2*.878,.466+Math.floor(i/2)*.87,.739,.799,white)
  })
  box(wood,u,-.392,b+.039,1.638,.674,.078)
  for(let i=0;i<3;i++)box(k.silver,u,-.295-i*.177,b+.082,1.639,.014,.01)
  box(k.grey,u-1.26,-.204,b+2.332,.04,.944,.033)
  const disk=surface(u-1.26,-.672,b+2.332,.726,.736,c=>{
    c.beginPath();c.arc(.363,.368,.35,0,Math.PI*2)
    c.fillStyle=white;c.fill();c.strokeStyle=navy;c.lineWidth=.028;c.stroke()
    for(const [i,t] of ['안암','꼬치'].entries())lettering(c,t,.363,.219+i*.29,.232,.498,scarlet)
  },.998)
  disk.rotation.y=-.559
  for(const x of [15.068,15.593]){
    round(ivory,x,.13,b+.271,.204,.542)
    for(let i=0;i<12;i++)box(i%2?k.leaf:k.green,x+k.random()*.412-.206,k.random()*.45-.109,b+.699,.116,.093,.59+k.random()*.331,k.random()*1.6-.8)
  }
}
