import {ExtrudeGeometry,Mesh,Shape} from 'three'
import type {RowKit} from './ku-anam138'
import {stone} from './chamsari-stone'
import {base as y,diner,attic,width as w,depth as l,core,mid,board,utilities31} from './chamsari-baskin-layout'

function arch(k:RowKit){
  const {surface,lettering:t,box,random}=k
  const pink=k.paint('#db7495'),sand=k.paint('#e2c2b2')
  const shape=new Shape()
  shape.moveTo(.613,0);shape.lineTo(.613,1.946)
  shape.quadraticCurveTo(.613,2.664,1.331,2.664);shape.lineTo(4.969,2.664)
  shape.quadraticCurveTo(5.687,2.664,5.687,1.946);shape.lineTo(5.687,0)
  shape.lineTo(5.51,0);shape.lineTo(5.51,1.946);shape.quadraticCurveTo(5.51,2.487,4.969,2.487)
  shape.lineTo(1.331,2.487);shape.quadraticCurveTo(.79,2.487,.79,1.946);shape.lineTo(.79,0);shape.closePath()
  const mesh=new Mesh(new ExtrudeGeometry(shape,{depth:.24,bevelThickness:.018,bevelSize:.017,bevelSegments:3}),pink)
  mesh.position.set(0,y,-.047);k.g.add(mesh);k.resources.push(mesh.geometry)
  for(const u of [.329,core-.329])box(sand,u,.038,y+1.33,.658,.288,2.66)
  box(sand,core/2,.038,y+3.052,core,.288,.802)
  // Leave an actual opening through the terrazzo around the folding doors.
  for(const [u,b,a,h] of [[.315,1.328,.63,2.656],[5.985,1.328,.63,2.656],[3.15,3.077,core,.926]]){
    surface(u,-.185,y+b,a,h,c=>{
      c.fillStyle='#e1c1b0';c.fillRect(0,0,a,h)
      for(let i=0;i<a*h*1843;i++){
        c.fillStyle=['#312529a0','#83555384','#ffffede0'][i%3]
        c.fillRect(random()*a,random()*h,.004+random()*.018,.007+random()*.013)
      }
    },1,1,212)
  }
  surface(3.152,-.286,y+3.072,4.158,.876,c=>{
    t(c,'baskin',.816,.44,.485,1.473,'#fff6ea')
    t(c,'robbins',3.341,.44,.485,1.558,'#fff6ea')
    t(c,'BR',2.048,.444,.814,1.002,'#fff6ea')
    t(c,'31',2.046,.444,.701,.609,'#ef5091')
  },.999,1,305)
  for(const u of [3.234,4.608])box(pink,u,.772,y+1.116,.097,.11,.439)
  for(const [i,u] of [2.011,2.817].entries())surface(u,-.036,y+.739,.757,1.112,c=>{
    k.gradient(c,.757,1.112,i?'#e3c398':'#e8689c',i?'#faf0d1':'#eeb8df')
    t(c,i?'CONE':'31 DAY',.378,.166,.154,.707,'#fff8e7')
    c.fillStyle='#b47a4b';c.beginPath();c.moveTo(.18,.536);c.lineTo(.373,1.027);c.lineTo(.58,.536);c.fill()
    for(let j=0;j<3;j++){
      c.fillStyle=['#734528','#fde6cc','#ffa9bb'][j];c.beginPath();c.arc(.38+(j-1)*.121,.443-(j%2)*.111,.139,0,7);c.fill()
    }
  })
  box(k.grey,3.15,-.3715,y-.116,6.35,.743,.232)
  box(k.slate,mid,-.254,y-.121,3.055,.53,.211)
}
function signs(k:RowKit){
  const {surface,lettering:t,box,dark,ivory}=k
  const gold='#e6bb4d',white='#fff8ef'
  box(dark,mid,-.208,y+3.093,3.383,.431,1.471)
  surface(mid,-.43,y+3.093,3.376,1.463,c=>{
    k.gradient(c,3.376,1.463,'#262428','#131318')
    t(c,'빈티지',.563,.254,.266,1.001,gold)
    for(const [i,x] of [.574,2.796].entries()){
      t(c,i?'노래':'코인',x,.729,.599,1.087,'#ddd9eb')
      t(c,i?'고려대점':'연습장',x,1.161,.215,.917,gold)
    }
    for(let i=0;i<4;i++){
      c.lineWidth=.019;c.strokeStyle=i%2?'#b2d9ef':white;c.beginPath();c.arc(1.69,.726,.571-.043*i,0,7);c.stroke()
    }
    c.lineWidth=.021;c.strokeStyle=white;c.beginPath();c.roundRect(1.353,.579,.554,.136,.049);c.stroke()
    c.beginPath();c.arc(1.953,.647,.117,0,7);c.stroke()
    for(let j=0;j<4;j++){c.beginPath();c.roundRect(1.537+j*.071,.528,.07,.203,.035);c.stroke()}
    c.beginPath();c.moveTo(1.549,.722);c.lineTo(1.592,.889);c.lineTo(1.572,1.011);c.stroke()
  })
  surface(mid,-.119,y+2.243,2.256,.254,c=>{
    c.fillStyle='#9f2529';c.fillRect(0,0,2.256,.254);t(c,'귀빈  中華  중화요리  2F',1.128,.126,.182,2.129,'#ffdf91')
  })
  surface(9.327,-.221,y+1.131,.554,2.164,c=>{
    k.gradient(c,.554,2.164,'#443c36','#2b2325')
    t(c,'ATTIC',.277,.142,.143,.524,gold);t(c,'bar & whisky',.277,.284,.069,.511,white);t(c,'3F',.277,.457,.121,.437,gold)
    for(let j=0;j<5;j++){
      c.fillStyle=['#774028','#a86834','#fff0b6'][j%3]
      c.fillRect(.046+j*.098,1.407,.077,.282);c.fillRect(.064+j*.098,1.316,.036,.116)
    }
    t(c,'7:00pm - 1:00am',.277,1.979,.067,.489,gold)
  })
  const [u,d,a,b]=board
  box(dark,u,d,y+.392,a,b,.784)
  surface(u,d-b/2-.007,y+.408,a,.733,c=>{
    c.fillStyle='#282724';c.fillRect(0,0,a,.733)
    for(const [i,s] of ['★ ATTIC','칵테일','위스키','3F'].entries())t(c,s,a/2,.109+i*.166,.081,a-.062,white)
  })
  box(ivory,3.642,-.24,diner+2.599,7.109,.373,.928)
  surface(3.642,-.44,diner+2.599,7.101,.912,c=>{
    k.gradient(c,7.101,.912,'#d74348','#b32c34')
    t(c,'070)',.735,.378,.174,1.131,white);t(c,'4797-7435',.817,.627,.193,1.378,white)
    t(c,'귀    빈',3.535,.483,.73,2.436,'#ffcb39')
    t(c,'(貴賓)',5.725,.269,.265,1.433,white);t(c,'중화요리',5.941,.635,.336,2.023,white)
  })
  for(const s of [-1,1])for(const side of [true,false]){
    const u=side?w-.121:.118,b=side?diner+1.847:y+4.491
    if(s===1)box(side?k.red:ivory,u,-.698,b,.154,1.385,2.682)
    surface(u+s*.082,-.698,b,1.374,2.67,c=>{
      c.fillStyle=side?'#ab292d':s===-1?'#ebc857':'#f6f4ed';c.fillRect(0,0,1.374,2.67)
      for(const [j,label] of (side?['귀','빈','중화요리','2F']:['코인','노래','연습장','B1']).entries())
        t(c,label,.687,.407+j*.624,j<2?.573:.334,1.279,side?gold:'#2a2b31')
    }).rotation.y=s*Math.PI/2
  }
}
function northWall(k:RowKit){
  const {box,slate,dark,silver,grey}=k
  stone(k,0,l,y-.42,y+13.32)
  const band=k.paint('#c8afa0')
  for(const b of [3.172,4.88,7.3,10.7])box(band,l/2,-.022,y+b,l,.023,.301)
  for(const [x,b] of [[2.113,4.806],[3.614,4.806],[6.376,1.415],[7.336,1.415],[2.113,8.166]]){
    box(dark,x,-.058,y+b,.792,.096,1.352)
    box(k.green,x,-.117,y+b,.701,.035,1.258)
    box(slate,x,-.148,y+b-.211,.771,.071,.047)
    box(silver,x,-.153,y+b-.682,.833,.181,.053)
  }
  box(grey,l/2,-.206,y+2.957,l,.396,.158)
  for(const x of [.425,4.768,9.695])box(slate,x,-.066,y+1.26,.042,.051,3.333)
  for(const h of [2.41,2.485])box(dark,l/2,-.085,y+h,l,.033,.026)
}
function utilities(k:RowKit){
  const {box,round,dark,slate,grey,silver,ivory}=k
  const [[u,d,a,b],[x,z]]=utilities31
  for(const t of [.291,1.149]){
    box(grey,u,d,y+t,a,b,.829)
    k.surface(u,d-b/2-.016,y+t,a-.043,.781,c=>{
      k.gradient(c,1,.781,'#aaa7a1','#858580')
      c.fillStyle='#383736';c.beginPath();c.arc(.389,.39,.344,0,7);c.fill()
      c.fillStyle='#6d6d68'
      for(let i=0;i<4;i++){
        c.save();c.translate(.389,.39);c.rotate(i*Math.PI/2);c.beginPath()
        c.ellipse(.123,.109,.162,.084,.735,0,7);c.fill();c.restore()
      }
      c.lineWidth=.007;c.strokeStyle='#a3a399'
      for(let r=.04;r<.35;r+=.027){c.beginPath();c.arc(.389,.39,r,0,7);c.stroke()}
      for(let i=0;i<8;i++)c.fillRect(.782,.456+i*.032,.18,.013)
    })
  }
  round(grey,x,z,y+5.018,.183,10.584)
  round(dark,x,z,y+.692,.199,1.685)
  for(let j=0;j<6;j++)round(k.gold,x,z,y+.072+j*.257,.202,.114)
  for(const t of [1.629,3.556,5.284,6.673,7.13])round(silver,x,z,y+t,.195,.076)
  box(ivory,x,z-.209,y+4.252,.391,.214,.574)
  for(let i=0;i<5;i++)box(slate,x,z-.322,y+4.105+i*.053,.282,.013,.018)
  for(const h of [5.273,6.667,7.138]){
    box(dark,x+.107,z,y+h,.988,.077,.069)
    for(const s of [-1,1])round(ivory,x+.107+s*.391,z,y+h+.087,.052,.174)
  }
  // Cables sag between the utility pole and the service connections.
  for(const [h,rise] of [[5.357,-1.536],[5.458,-1.491],[7.214,-.749]]){
    const at=(t:number)=>y+h+t*rise-1.127*t*(1-t)
    for(let j=0;j<12;j++){
      const dx=-x/12,dz=(1.28-z)/12,dy=at((j+1)/12)-at(j/12)
      k.f.box(dark,x+(j+.5)*dx,(at(j/12)+at((j+1)/12))/2,-z-(j+.5)*dz,
        Math.hypot(dx,dy,dz)+.005,.023,.023,Math.atan2(dz,dx),Math.atan2(dy,Math.hypot(dx,dz)))
    }
    box(slate,0,1.28,at(1),.148,.192,.121)
  }
}
function windows(k:RowKit,sides:RowKit[]){
  const {box,dark,glass,slate}=k
  for(const [i,b] of [diner,attic,y+10.038].entries()){
    const left=i===1?1.426:1.007,right=i===1?6.325:5.735,h=i===0?2.145:2.396
    stone(k,0,left,b,b+3.31);stone(k,right,w,b,b+3.31)
    stone(k,left,right,b+h,b+3.31)
    if(!i){
      box(glass,3.371,.066,b+1.074,4.73,.028,h)
      for(const t of [.044,1.159,h-.046])box(dark,3.371,.027,b+t,4.742,.139,.094)
      for(let j=0;j<=6;j++)box(dark,left+j*(right-left)/6,.021,b+(j%2?1.634:1.077),.072,.117,j%2?.96:h)
      k.surface(1.536,-.069,b+.798,.714,.331,c=>{
        c.fillStyle='#29385b';c.fillRect(0,0,.714,.331);k.lettering(c,'OPEN',.357,.167,.241,.669,'#ff91bf')
      })
      for(let j=0;j<6;j++){
        k.round(k.ivory,2.336+j*.541,.317,b+.15,.132,.277)
        k.round(k.leaf,2.336+j*.541,.317,b+.373,.159,.223)
      }
    }else{
      const a=(right+left)/2
      k.surface(a,-.031,b+h/2,right-left,h,c=>k.gradient(c,right-left,h,'#203641','#829496'),i===1?.73:1)
      for(let j=0;j<=4;j++)box(slate,left+j*(right-left)/4,-.053,b+h/2,.049,.064,h)
      box(slate,a,-.062,b+.038,right-left,.121,.076)
    }
    for(const offset of [.814,2.182]){
      box(dark,8.686,-.042,b+offset,.766,.079,1.079)
      box(k.green,8.686,-.091,b+offset,.692,.047,.976)
      box(slate,8.686,-.113,b+offset-.191,.737,.091,.043)
    }
  }
  for(const [i,side] of sides.entries()){
    const span=i===2?w:l
    if(i===0){northWall(side);continue}
    stone(side,0,span,y-.32,y+13.32)
    for(const b of [diner,attic,y+10.038])for(const x of [2.51,5.466,8.197]){
      side.box(side.slate,x,-.047,b+1.54,1.871,.083,1.514)
      side.box(side.green,x,-.097,b+1.54,1.762,.032,1.417)
      side.box(side.silver,x,-.132,b+1.54,.043,.049,1.426)
      side.box(side.silver,x,-.144,b+.767,1.93,.217,.069)
    }
  }
}
export function front31(k:RowKit,sides:RowKit[]){
  arch(k);windows(k,sides);signs(k);utilities(k)
}
