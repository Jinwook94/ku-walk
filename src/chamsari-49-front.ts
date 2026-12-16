import {chickenArt} from './chamsari-49-art'
import type {RowKit} from './ku-anam138'
import {frontage} from './chamsari-glazing'
import {floor49 as floor,depth,width,west,east,mid,menus,grill,pub} from './chamsari-49-layout'

function windows(k:RowKit,l:number,r:number,b:number,h:number,count:number,high=false){
  const {box,dark,grey,slate}=k
  const x=(l+r)/2,y=b+h/2,w=r-l
  box(slate,x,-.025,y,w+.108,.138,h+.113)
  k.surface(x,-.099,y,w,h,c=>{
    k.gradient(c,w,h,high?'#42546a':'#597899',high?'#8193a1':'#bfc1b6')
    for(let i=0;i<count;i++){
      c.fillStyle=i%2?'#3d4a5826':'#899eb433'
      c.fillRect(i*w/count,0,w/count,h)
    }
    if(high){
      c.fillStyle='#20212a88';c.fillRect(0,0,w,.17)
      c.fillStyle='#c8c5bd55';c.fillRect(0,0,w*.31,h)
    }else{
      c.fillStyle='#3a494c4f'
      c.beginPath();c.moveTo(0,h*.47);c.lineTo(w,h*.24);c.lineTo(w,h);c.lineTo(0,h);c.fill()
      for(let i=0;i<count;i++)c.fillRect((i+.16)*w/count,h*(.61-.19*i/count),w/count*.64,h*.25)
    }
  },1,1,65)
  for(let i=0;i<=count;i++)box(dark,l+i*w/count,-.117,y,.048,.069,h+.038)
  if(!high)for(const a of [.439,.868])box(dark,x,-.123,b+a,w,.068,.048)
  if(high)box(grey,x,-.137,b-.048,w+.207,.24,.086)
}
function cladding(k:RowKit,w:number,front:boolean,side:boolean,rear=false){
  const {box,dark,grey,slate}=k
  const top=floor(8),split=floor(3)
  const stone=k.paint('#d4d5d6'),seam=k.paint('#a9abb1')
  box(rear?k.wall:slate,w/2,.11,(split+floor(1))/2,w,.22,split-floor(1))
  box(stone,w/2,.11,(top+split)/2,w,.22,top-split)
  for(let j=0;j<2;j++){
    const y=j?split:floor(1),h=(j?top:split)-y,n=Math.round(w/1.22),m=j?15:8
    for(let i=1;i<n;i++)box(j?seam:grey,w*i/n,-.006,y+h/2,.017,.012,h)
    for(let i=1;i<m;i++)box(j?seam:grey,w/2,-.006,y+h*i/m,w,.012,.017)
  }
  for(const y of [split,top])box(dark,w/2,-.044,y,w+.14,.277,.121)
  for(const n of [1,2]){
    const b=floor(n)
    if(rear){
      for(const x of [1.612,3.251])windows(k,x-.321,x+.321,b+.528,2.368,1,true)
      windows(k,5.038,9.856,b+.442,2.772,5)
      windows(k,14.336,20.783,b+.442,2.772,6)
      windows(k,22.467,26.73,b+.442,2.772,4)
    }else if(front){
      for(const [l,r,c] of [[.32,5.56,5],[6.08,11.28,5],[19.21,24.77,5],[25.34,27.21,2]])
        windows(k,l,r,b+.333,2.84,c)
      for(const x of [12.52,17.84])windows(k,x-.31,x+.31,b+1.24,.893,1,true)
      box(dark,mid,-.029,b+1.865,2.415,.083,3.189)
      windows(k,mid-.83,mid+.83,b+.528,2.357,2,true)
      box(slate,mid,-.216,b+.476,2.487,.418,.96)
    }else{
      const l=side?w-4.91:.37
      windows(k,l,l+4.53,b+.333,2.84,3)
      if(side)for(const x of [1.73,4.51,7.23])windows(k,x-.51,x+.51,b+.524,2.42,1)
      else windows(k,5.58,w-.401,b+.331,2.84,7)
    }
  }
  for(let n=3;n<8;n++){
    const b=floor(n)
    if(front){
      for(const x of [1.59,4.17,9.19,11.75,15.05,18.26,21.71])windows(k,x-.815,x+.815,b+.794,1.334,2,true)
      for(const x of [6.63,24.04,25.99])windows(k,x-.37,x+.37,b+1.235,.624,1,true)
    }else if(side){
      box(slate,w-4.13,-.018,b+1.57,2.182,.051,2.704)
      windows(k,w-5.03,w-3.22,b+.23,2.27,2,true)
      box(stone,w-4.13,-.262,b+.482,2.21,.573,.963)
      box(dark,w-4.13,-.27,b+1.004,2.21,.59,.047)
    }else for(const x of [1.45,4.34,8.83,12.41])windows(k,x-.737,x+.737,b+.894,1.24,2,true)
  }
}
function canopy(k:RowKit,l:number,r:number,y:number,san=false){
  const cloth=k.paint(san?'#323136':'#88736b'),span=san?1.13:1.769
  const {box,silver,dark,lamp}=k,x=(l+r)/2,w=r-l
  k.f.box(cloth,x,y+2.942,span/2,Math.hypot(span,.576),.071,w,Math.PI/2,Math.atan2(.576,span))
  box(cloth,x,-span,y+2.539,w,.07,.248)
  box(silver,x,-span,y+2.657,w,.086,.033)
  for(let i=0;i<=Math.round(w/1.18);i++){
    const u=l+.19+i*(w-.38)/Math.round(w/1.18)
    box(dark,u,-.381,y+2.469,.22,.208,.06)
    box(lamp,u,-.381,y+2.427,.152,.149,.024)
  }
}
function maniaSign(k:RowKit,w:number,side=false){
  const {box,surface,lettering,gradient,grey,silver}=k
  box(grey,w/2,-.159,pub+3.528,w,.337,1.288)
  surface(w/2,-.337,pub+3.528,w,1.276,c=>{
    gradient(c,w,1.276,'#766d7a','#92828c')
    c.fillStyle='#35313b';c.fillRect(.17,.318,w-.34,.318)
    if(side){
      c.fillStyle='#fcf4ec';c.fillRect(.239,.169,.861,.473)
      lettering(c,'Chicken',.666,.309,.158,.797,'#287551')
      lettering(c,'mania',.675,.497,.184,.731,'#287551')
      lettering(c,'치킨매니아',w*.605,.457,.601,w-.71,'#f1eaea',true)
    }else{
      lettering(c,'치킨을 사랑하는 사람들',1.34,.479,.145,2.1,'#e7e2df')
      c.font='bold .714px Georgia,serif';c.fillStyle='#ece6d8';c.textAlign='center'
      c.shadowColor='#100d18';c.shadowBlur=10;c.shadowOffsetY=9
      c.fillText('CHICKEN MANIA',w/2,.502,6.39);c.shadowOffsetY=c.shadowBlur=0
      lettering(c,'EUROPEAN CHICKEN PUB RESTAURANT',w/2,.926,.146,4.96,'#e5dfe1')
    }
    lettering(c,'가맹문의 1688-9242',side?.767:1.21,.978,.129,1.302,'#f1eee9')
    lettering(c,'고대점 922-4085',w-(side?.749:1.284),side?.972:.477,.142,side?1.23:2.13,'#f1eee9')
    lettering(c,'CHICKEN · BEER · TAKE OUT',side?w/2:w-1.589,.968,.122,side?1.52:2.419,'#d8d9df')
  })
  const n=side?5:11
  for(let i=0;i<n;i++){
    const u=.198+(w-.396)*i/(n-1)
    box(silver,u,-.331,pub+4.239,.034,.654,.034)
    box(grey,u,-.623,pub+4.294,.194,.153,.067)
  }
}
function chicken(k:RowKit){
  const {box,surface,lettering,ivory,dark,wood,green}=k
  const turf=k.paint('#356036'),brown=k.paint('#6e4830')
  box(turf,west/2,-.895,pub-.173,west,1.79,.17)
  for(const [l,r,door] of [[.497,6.591,5.77],[7.264,11.108,0]]){
    frontage(k,l,r,door,pub,pub+2.887)
    const a=door?door-.75:r,n=6
    for(let i=0;i<=n;i++)box(brown,l+(a-l)*i/n,-.024,pub+1.41,.055,.104,2.82)
    box(brown,(a+l)/2,-.019,pub+1.26,a-l,.079,.061)
    surface((a+l)/2,-.081,pub+1.612,a-l,.611,c=>{
      for(let i=0;i<n;i++){
        const x=(i+.5)*(a-l)/n
        lettering(c,['BARBECUE','Cold','Fried','Hot spicy','Honey','CHICKEN'][i],x,.245,.135,(a-l)/n-.097,'#fff5de',true)
        lettering(c,['Sauce','BEER','CHICKEN','CHICKEN','CHICKEN','MANIA'][i],x,.391,.117,(a-l)/n-.09,'#fff9e8')
      }
    },.99)
    canopy(k,l-.413,r+.244,pub)
  }
  for(const [l,r] of [[0,.484],[6.58,7.25],[11.13,west]])box(ivory,(l+r)/2,.062,pub+1.483,r-l,.231,2.966)
  for(const s of [-1,1])box(wood,5.77+s*.69,.447,pub+.49,.067,.718,.878)
  box(ivory,west/2,.071,pub+3.384,west,.212,1.186)
  maniaSign(k,west)
  for(const [i,u] of menus.entries()){
    box(dark,u,-1.217,pub-.041,.709,.428,.093)
    box(i===1?green:ivory,u,-1.217,pub+.87,.696,.067,1.82)
    surface(u,-1.261,pub+.87,.69,1.816,c=>{
      c.fillStyle=['#e8b652','#175345','#863739','#443434'][i];c.fillRect(0,0,.69,1.82)
      lettering(c,['실속세트','치킨메뉴','꿀메뉴','새우치킨'][i],.345,.198,.113,.609,'#faffee')
      lettering(c,i===1?'방문포장시':'치킨매니아',.345,.355,.083,.62,'#fff3ce')
      if(i===1){
        lettering(c,'3천원',.345,.624,.211,.604,'white')
        lettering(c,'할인!',.345,.827,.191,.638,'white')
      }
      for(let j=i===1?2:0;j<4;j++)for(const x of [.178,.512]){
        const y=.613+j*.295
        c.fillStyle='#ebdbca';c.beginPath();c.ellipse(x,y,.143,.102,0,0,7);c.fill()
        for(let a=0;a<12;a++){
          c.fillStyle=['#95401e','#b86728','#d59047'][(a+j)%3]
          c.beginPath();c.arc(x+.078*Math.cos(7*a),y+.046*Math.sin(4*a),.037,0,7);c.fill()
        }
      }
      lettering(c,'02)922-4085',.345,1.712,.08,.61,'white')
    })
  }
  box(k.red,.448,-1.41,pub-.059,.351,.351,.061)
  for(let i=0;i<8;i++)k.round(i===4||i===5?ivory:k.red,.448,-1.41,pub+.017+i*.063,.136-i*.015,.064)
}
function san(k:RowKit,w:number,side=false){
  const {box,slate,dark,surface,lettering}=k
  const door=side?2.416:23.11-east
  frontage(k,.354,w-.38,door,grill,grill+2.856)
  for(const u of [.166,w-.176])box(slate,u,.061,grill+1.469,.352,.224,2.94)
  for(const u of [door-1.163,door+1.163]){
    surface(u,-.056,grill+1.354,.391,.391,c=>{
      c.fillStyle='#bd263b';c.beginPath();c.arc(.195,.195,.194,0,7);c.fill()
      lettering(c,'산적',.195,.188,.141,.342,'white',true)
    },.99)
  }
  box(dark,w/2,.072,grill+3.327,w,.224,1.036)
  canopy(k,0,w,grill,true)
  box(slate,w/2,-.321,grill+3.426,w,.633,.882)
  box(dark,w/2,-.693,grill+3.412,w-.834,.138,.32)
  surface(w/2,-.775,grill+3.399,w,1.079,c=>{
    if(!side){
      lettering(c,'우삼겹전문',1.731,.533,.323,2.482,'#f3e6d1')
      lettering(c,'고대점 816-9438',w-1.84,.533,.276,2.683,'#f3e6d1')
    }
    c.font='italic 900 .88px AppleMyungjo,serif'
    c.textAlign='center';c.textBaseline='middle';c.strokeStyle='#faecd9';c.lineWidth=.053
    c.strokeText('산적',w/2,.604,2.464)
    c.fillStyle='#bc1f28';c.fillText('산적',w/2,.604,2.464)
  },.997)
}

function entry(k:RowKit){
  const {grey,dark,slate,box,silver,ivory,lettering,surface}=k,b=floor(0)
  for(const s of [-1,1]){
    const u=mid+s*2.447
    box(slate,u,.078,b+1.975,2.369,.193,3.95)
    windows(k,u-.332,u+.332,b+1.176,1.063,1,true)
    box(grey,mid+s*1.272,.036,b+1.902,.144,.24,3.804)
  }
  frontage(k,mid-1.231,mid+1.231,mid,b,b+3.811)
  box(grey,mid,-.754,b+3.945,3.982,1.683,.798)
  box(k.lamp,mid,-.834,b+3.509,.335,.216,.084)
  box(ivory,mid-1.604,-.093,b+1.426,.568,.103,.439)
  surface(mid-1.604,-.151,b+1.426,.563,.431,c=>{
    k.gradient(c,.563,.431,'#b0a39c','#a39089')
    lettering(c,'태종빌딩',.282,.23,.095,.491,'#342728')
  })
  surface(mid+1.283,-.094,b+1.412,.314,.361,c=>{
    c.fillStyle='#243259';c.fillRect(0,0,.32,.361)
    lettering(c,'고려대로26길',.157,.091,.044,.291,'white')
    lettering(c,'49',.157,.229,.141,.267,'white')
  })
  box(k.gold,mid,-.557,b-.061,1.327,.377,.036)
  {
    const u=17.99
    box(ivory,u,-.453,b+.607,1.32,.78,1.359)
    for(let i=0;i<14;i++)box(grey,u,-.851,b+.027+i*.084,1.21,.027,.031)
  }
  box(dark,18.61,-1.13,b+.617,.754,.071,1.368)
  surface(18.61,-1.173,b+.617,.748,1.361,c=>{
    k.gradient(c,.749,1.37,'#a12532','#762332')
    lettering(c,'산적',.374,.226,.217,.54,'#f2ebdb')
    lettering(c,'우삼겹의',.374,.599,.163,.695,'#ffc345')
    lettering(c,'기준',.374,.808,.15,.67,'#ffc345')
  })
  for(let i=0;i<3;i++){
    box(i===2?k.wood:ivory,25.843+i*.574,-.35,grill+.183,.539,.581,.482)
    box(silver,25.843+i*.574,-.35,grill+.439,.515,.559,.039)
  }
}
function storage(k:RowKit){
  const {box,slate,silver,dark,grey,ivory,wood,leaf}=k
  const blue=k.paint('#1977ae')
  box(grey,13.431,.016,grill+1.812,2.1,.21,4.1)
  k.surface(9.342,-.038,grill+1.899,6.028,3.658,c=>{
    k.gradient(c,6.03,3.66,'#24262b','#55545a')
    c.fillStyle='#0e131e55';c.fillRect(0,2.23,6.03,1.43)
    for(let i=0;i<4;i++){
      c.fillStyle='#a1b3cc1c'
      c.fillRect(i*1.507,.04,.419,1.731)
      c.fillStyle='#b7b9bb6e'
      c.fillRect(i*1.507+.23,.754,.727,.049)
    }
  },1,1,66)
  for(const x of [6.328,7.835,9.342,10.849,12.356])box(silver,x,-.062,grill+1.931,.046,.075,3.847)
  box(silver,9.342,-.053,grill+1.82,6.069,.079,.048)
  for(let i=0;i<14;i++)box(slate,5.47,-.846,grill+.434+i*.062,1.483,.062,.035)
  for(let i=0;i<18;i++)box(grey,5.982,-.096,grill+1.84+i*.043,.648,.116,.023)
  box(blue,9.874,-.414,grill+.861,3.872,.771,2.253)
  box(slate,9.874,-.414,grill+2.017,4.112,.978,.099)
  k.surface(9.874,-.813,grill+.932,3.86,2.09,c=>{
    k.gradient(c,3.86,2.09,'#0e345c','#398adc')
    for(let i=0;i<150;i++){
      const x=k.random()*3.86,y=k.random()*2.09
      c.fillStyle=i%2?'#b7e2ff24':'#101f381c'
      c.beginPath();c.moveTo(x,y);c.lineTo(x+.079,y-.228);c.lineTo(x+.127,y+.553);c.fill()
    }
  })
  for(const x of [8.038,11.521])box(dark,x,-.837,grill+.897,.021,.026,2.212)
  for(const x of [9.671,11.112])box(wood,x,-.89,grill+.634,.269,.049,1.57,.07)
  for(const [i,num] of [4,3,2].entries()){
    const x=6.586+.532*i
    for(let j=0;j<num;j++){
      const color=i===0?blue:i===1?leaf:k.red,y=grill-.066+j*.322
      box(color,x,-.556,y,.503,.416,.296)
      box(dark,x,-.768,y+.049,.218,.015,.067)
      for(const t of [-.128,.128])box(color,x,-.556,y+t,.519,.449,.036)
      if(j===num-1)for(let a=0;a<4;a++)for(let b=0;b<3;b++)
        k.round(k.green,x-.177+a*.118,-.423-b*.139,y+.164,.038,.146)
    }
  }
  k.surface(13.38,-.101,grill+1.546,.617,.429,c=>{
    k.gradient(c,.62,.43,'#2956ae','#183e87')
    k.lettering(c,'고려대로26길',.309,.084,.076,.527,'white')
    k.lettering(c,'49',.309,.252,.207,.447,'white')
  })
  box(ivory,13.38,-.047,grill+1.546,.63,.098,.442)
}
export function draw49(k:RowKit,left:RowKit,right:RowKit,back:RowKit,restaurant:RowKit){
  cladding(k,width,true,false)
  for(const side of [left,right])cladding(side,depth,false,side===left)
  cladding(back,width,false,false,true)
  const ground=grill+.54
  for(const x of [1.612,3.251])windows(back,x-.321,x+.321,ground+.45,2.27,1,true)
  windows(back,5.038,9.856,ground+.401,2.338,5)
  for(const x of [.877,12.876]){
    back.box(back.slate,x,-.163,ground+2.934,.083,.345,.085)
    back.box(back.ivory,x,-.382,ground+2.978,.155,.287,.156)
    back.box(back.dark,x,-.54,ground+2.978,.117,.04,.116)
  }
  back.box(back.silver,10.437,-.061,ground+5.255,.065,.067,8.536)
  back.box(back.ivory,12.363,-.061,ground+1.412,1.027,.141,1.39)
  back.box(back.slate,12.363,-.138,ground+1.19,.895,.039,.749)
  back.box(back.silver,12.363,-.162,ground+1.19,.049,.048,.761)
  chicken(k)
  entry(k)
  san(restaurant,width-east)
  san(right,4.906,true)
  const {box,grey,slate,ivory,silver}=left
  box(slate,depth/2,.086,pub+1.955,depth,.172,4.079)
  box(ivory,depth-2.52,-.035,pub+1.507,5.04,.168,3.047)
  for(const u of [1.73,4.51,7.23])box(grey,u,-.041,pub+1.81,1.059,.11,2.647)
  maniaSign({...left,
    box:(m,u,...args)=>box(m,u+depth-5,...args),
    surface:(u,...args)=>left.surface(u+depth-5,...args)},5,true)
  left.surface(depth-3.062,-.132,pub+1.342,3.712,2.639,c=>{
    chickenArt(c)
    left.lettering(c,'Fried',1.826,1.09,.472,1.723,'#fff8eb',true)
    left.lettering(c,'CHICKEN',1.826,1.486,.382,2.122,'#fff8eb')
    left.lettering(c,'BEER PUB',1.826,1.82,.177,1.467,'#fff8eb')
  })
  box(slate,depth-3.062,-.151,pub+1.96,3.72,.064,.032)
  for(const u of [depth-3.67,depth-2.441])box(slate,u,-.155,pub+1.34,.037,.08,2.66)
  box(grey,1.06,-.434,pub+1.316,1.364,.858,2.719)
  right.box(right.dark,(depth+4.906)/2,.092,grill+1.91,depth-4.906,.184,3.84)
  storage(right)
  right.box(right.grey,5.47,-.43,grill+.748,1.72,.78,1.624)
  for(const x of [4.911,5.316]){
    right.round(silver,x,-.338,grill+6.749,.144,8.94)
    for(let j=0;j<16;j++)right.round(grey,x,-.338,grill+2.48+j*.551,.151,.037)
    right.box(silver,x+.346,-.338,grill+2.094,.973,.288,.298,-.477)
    left.round(silver,x-4.75,-.231,pub+5.35,.057,9.668)
  }
}
