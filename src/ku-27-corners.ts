import {flowerPots} from './ku-27-blooms'
import {ExtrudeGeometry,Mesh,Shape,type Material} from 'three'
import type {RowKit} from './ku-anam138'
import type {Unit} from './ku-27-layout'
import {flowerLanding,milkCut,milkClearance} from './ku-27-layout'

// Each facade uses its own horizontal axis, with positive inset into the room.
// Positions on the cut corner share the same frame as the diagonal door test.
export function facade(k:RowKit,y:number,x:number,d:number,angle:number){
  const c=Math.cos(angle),s=Math.sin(angle)
  function box(mat:Material,u:number,v:number,h:number,w:number,depth:number,height:number){
    k.f.box(mat,x+c*u-s*v,y+h,-d-s*u-c*v,w,height,depth,angle)
  }
  function panel(u:number,v:number,h:number,w:number,height:number,draw:(ctx:CanvasRenderingContext2D)=>void,density=142,opacity=1){
    const mesh=k.surface(x+c*u-s*v,d+s*u+c*v,y+h,w,height,draw,opacity,1,density)
    mesh.rotation.y=angle
  }
  function glass(left:number,right:number,bottom:number,top:number,frame:Material,divisions=1){
    const w=right-left,h=top-bottom,mid=(left+right)/2
    box(k.glass,mid,.061,bottom+h/2,w,.026,h)
    for(const a of [bottom,top])box(frame,mid,.023,a,w+.055,.1,.054)
    for(let i=0;i<=divisions;i++)box(frame,left+i*w/divisions,.023,bottom+h/2,.046,.1,h)
    // Faint sky reflections fade as the viewing area approaches the sill.
    panel(mid,-.002,bottom+h/2,w,h,c=>{
      k.gradient(c,w,h,'#afc6dbbb','#c9d4db00')
      c.fillStyle='#dbe9ed57'
      c.beginPath();c.moveTo(w*.43,0);c.lineTo(w*.62,0);c.lineTo(w*.17,h);c.lineTo(0,h);c.fill()
    },48,.26)
  }
  return {box,panel,glass}
}

export function shell(k:RowKit,unit:Unit,cut:number){
  const {w,depth:d,front:{base:y},building:[h]}=unit
  const body=k.paint(unit.finish)
  if(unit.label==='철남'){
    // No. 25 is one building. Do not fill the upstairs dining room or B1.
    k.box(body,w/2,d/2,y+(h+6.018)/2,w,d,h-6.018)
    k.box(k.ivory,w/2,d/2,y+2.795,w,d,.251)
    k.box(k.ivory,w/2,d/2,y-.078,w,d,.156)
    k.box(k.wall,w/2,d-.064,y+1.335,w,.128,2.67)
    k.box(k.wall,.062,d/2,y+1.335,.124,d,2.67)
    return
  }
  if(!cut)k.box(body,w/2,d/2,y+(h+2.67)/2,w,d,h-2.67)
  else{
    const shape=new Shape()
    shape.moveTo(0,0);shape.lineTo(w-cut,0);shape.lineTo(w,cut)
    shape.lineTo(w,d);shape.lineTo(0,d);shape.closePath()
    const geometry=new ExtrudeGeometry(shape,{depth:h-2.67,bevelEnabled:false})
    const mesh=new Mesh(geometry,body)
    mesh.rotation.x=-Math.PI/2;mesh.position.y=y+2.67
    k.g.add(mesh);k.resources.push(geometry)
  }
  k.box(k.ivory,w/2,d/2,y-.817,w,d,1.63)
  k.box(k.wall,w/2,d-.064,y+1.335,w,.128,2.67)
  k.box(k.wall,.062,d/2,y+1.335,.124,d,2.67)
  for(let a=.3;a<d;a+=.6)k.box(k.grey,w/2,a,y-.001,w,.008,.002)
  for(let a=.3;a<w;a+=.6)k.box(k.grey,a,d/2,y-.001,.008,d,.002)
  k.box(k.ivory,w/2,d/2,y+2.647,w-cut*.45,d-cut*.45,.038)
}

function upper(k:RowKit,unit:Unit,f:ReturnType<typeof facade>,span:number,bays:number,corner=false){
  const {floors,building:[h],label}=unit
  const {box,panel}=f
  const brickHeight=h-3.5
  const openDining=label==='철남'
  panel(span/2,-.008,3.5+brickHeight/2,span,brickHeight,c=>{
    c.fillStyle='#a58e7e';c.fillRect(0,0,span,brickHeight)
    const colors=label==='철남'?['#805d50','#6f5148','#845c4b','#785447']:['#77402f','#693a2f','#723c2d','#854432']
    for(let row=0;row<brickHeight/.086;row++)for(let i=0;i<span/.234+1;i++){
      c.fillStyle=colors[Math.floor(k.random()*colors.length)]
      c.fillRect((i-(row%2)/2)*.234,row*.086,.221,.075)
    }
    if(openDining)c.clearRect(span*.08,brickHeight-2.52,span*.84,1.72)
  },69,openDining?.999:1)
  box(k.slate,span/2,-.035,h,span+.08,.21,.15)
  const sash=k.paint('#372c29'),blue=k.paint('#45515c')
  for(let floor=1;floor<floors;floor++){
    const a=3.57+(floor-1)*3.08
    const count=floor===1&&label==='철남'?1:bays
    const wide=floor===1||floor===floors-1&&label==='MILK COUNTRY'
    for(let i=0;i<count;i++){
      const x=(i+.5)*span/count,b=span/count*(wide?.84:.58)
      const height=wide?1.72:1.33
      if(openDining&&floor===1){
        f.glass(x-b/2,x+b/2,a+.73,a+2.45,sash,corner?3:6)
        continue
      }
      box(sash,x,-.049,a+1.59,b+.12,.081,height+.14)
      box(blue,x,-.1,a+1.59,b,.04,height)
      const n=wide?Math.max(2,Math.round(b/1.14)):2
      panel(x,-.124,a+1.59,b,height,c=>{
        k.gradient(c,b,height,'#1b242e','#617283')
        c.fillStyle='#baa0827f';c.fillRect(.04,0,b*.37,height*.85)
        c.fillStyle='#22293599'
        for(let j=0;j<n;j++)c.fillRect(j*b/n,height*(.39+.22*k.random()),b/n,.7)
        for(let j=0;j<n;j++){
          c.fillStyle='#ffdfa3';c.fillRect((j+.42)*b/n,.3,.078,.027)
        }
      },61)
      for(let j=1;j<n;j++)box(sash,x-b/2+j*b/n,-.15,a+1.59,.048,.083,height)
      box(k.slate,x,-.13,a+1.52-height/2,b+.28,.29,.083)
      if(!corner&&floor>1){
        for(let j=0;j<4;j++)box(k.dark,x,-.273,a+.92+j*.103,b+.1,.028,.023)
        for(const dir of [-1,1])box(k.dark,x+dir*b*.48,-.27,a+1.06,.032,.044,.46)
      }
    }
  }
}

function openLeaf(k:RowKit,y:number,x:number,d:number,angle:number,trim:Material){
  const {box,glass}=facade(k,y,x,d,angle+Math.PI/2)
  glass(0,1.19,.061,2.32,trim)
  box(k.silver,1.04,-.083,1.08,.035,.036,.58)
  for(const h of [.84,1.32])box(k.silver,1.04,-.034,h,.039,.11,.038)
}

export function drawMilkCountry(k:RowKit,unit:Unit){
  const {w,depth:d,front:{base:y}}=unit
  const {box,paint,wood,lamp,lettering}=k
  const cream=paint('#f3eee7'),oak=paint('#ad7958'),white=paint('#fffaf2')
  const front=facade(k,y,0,0,0),corner=facade(k,y,w-milkCut,0,Math.PI/4)
  const side=facade(k,y,w,milkCut,Math.PI/2)
  const span=milkCut*Math.SQRT2,mid=span/2,l=mid-milkClearance,r=mid+milkClearance
  shell(k,unit,milkCut)
  upper(k,unit,front,w-milkCut,2)
  upper(k,unit,corner,span,1,true)
  upper(k,unit,side,d-milkCut,2)
  for(const [face,length] of [[front,w-milkCut],[corner,span],[side,d-milkCut]] as const){
    face.box(cream,length/2,-.038,2.953,length+.035,.171,1.208)
    for(const x of [.103,length-.103])face.box(cream,x,.012,1.175,.208,.22,2.35)
    face.box(oak,length/2,-.116,3.553,length+.02,.06,.04)
  }
  front.glass(.21,w-milkCut-.21,.115,2.33,oak)
  front.box(cream,(w-milkCut)/2,.026,.047,w-milkCut,.14,.094)
  corner.glass(.22,l,.08,2.33,oak)
  corner.glass(r,span-.22,.08,2.33,oak)
  openLeaf(k,y,w-milkCut+(r-.036)*Math.SQRT1_2,(r-.036)*Math.SQRT1_2,Math.PI/4,oak)
  corner.panel(mid,-.135,2.971,2.88,1.06,c=>{
    k.gradient(c,2.88,1.06,'#ece6dd','#ddd6cd')
    for(const [i,text] of ['MILK','COUNTRY'].entries()){
      c.font='bold .343px Georgia, serif';c.textAlign='center';c.textBaseline='middle'
      c.fillStyle='#534337';c.fillText(text,1.44,.35+.339*i)
      c.fillStyle='#fff2c6';c.fillText(text,1.428,.339+.339*i)
    }
  },210)
  side.box(cream,(d-milkCut)/2,.055,1.175,d-milkCut,.16,2.35)
  side.panel(1.24,-.046,1.17,1.89,2.24,c=>{
    k.gradient(c,1.89,2.24,'#e1e1db','#bdbdb8')
    lettering(c,'MILK COUNTRY',.945,1.09,.115,1.44,'#584d47')
  })
  for(let i=0;i<3;i++)side.box(k.wall,2.51+i*.29,-.074,2.03,.243,.09,.24)
  // The timber planks fill the triangular landing up to the corner threshold.
  for(let i=0;i<20;i++){
    const step=milkCut/20,length=milkCut-i*step
    box(i%3?wood:oak,w-length/2,(i+.5)*step,y+.005,length,step-.005,.011)
  }
  box(oak,.64,2.65,y+.47,.89,4.27,.94)
  box(white,.64,2.65,y+.966,.96,4.34,.062)
  box(wood,2.08,4.39,y+.52,2.12,.8,1.04)
  box(cream,2.08,4.39,y+1.04,2.19,.88,.06)
  for(const height of [1.24,1.62,2]){
    box(oak,.208,2.41,y+height,.274,3.8,.04)
    for(let i=0;i<13;i++){
      box(i%3?white:wood,.233,.78+i*.265,y+height+.1,.144,.146,.16)
    }
  }
  box(k.dark,1.56,4.18,y+1.27,.42,.16,.33)
  for(const x of [1.63,2.9,4.35]){
    box(k.dark,x,2.88,y+2.48,.017,.017,.32)
    k.round(lamp,x,2.88,y+2.27,.115,.12)
  }
  for(const z of [3.9,4.94]){
    box(wood,w-.69,z,y+.385,.071,.071,.77)
    box(oak,w-.69,z,y+.79,1.05,.81,.063)
  }
  box(oak,2.25,5.71,y+1.29,3.78,.16,2.53)
  for(let i=0;i<15;i++)box(wood,.5+i*.246,5.62,y+1.29,.03,.038,2.53)
}

export function drawCheolnam(k:RowKit,unit:Unit){
  const {w,depth:d,front:{base:y,plan:{doorLeft:l,doorRight:r}}}=unit
  const {box,paint,ivory,grey,slate,red,dark,wood,lamp,lettering}=k
  const white=paint('#fffdf9'),trim=paint('#ac2019'),frame=paint('#302222')
  const front=facade(k,y,0,0,0),east=facade(k,y,w,0,Math.PI/2)
  shell(k,unit,0)
  upper(k,unit,front,w,3)
  upper(k,unit,east,d,1,true)
  for(const [f,span] of [[front,w],[east,d]] as const){
    f.box(white,span/2,-.045,2.927,span+.065,.167,1.27)
    if(f===front){
      f.box(white,l/2,-.019,.38,l,.148,.76)
      f.box(white,(r+w)/2,-.019,.38,w-r,.148,.76)
    }else f.box(white,span/2,-.019,.38,span,.148,.76)
    for(const x of [.17,span-.17])f.box(white,x,.023,1.46,.34,.218,1.68)
    for(let i=0;i<4;i++){
      const x=(i+.5)*span/4
      f.box(dark,x,-.24,3.524,.025,.49,.024)
      f.box(slate,x,-.476,3.469,.141,.143,.143)
      f.box(lamp,x,-.476,3.39,.116,.118,.015)
    }
    f.panel(span/2,-.141,2.929,span-.08,1.21,c=>{
      const center=(span-.08)/2
      k.gradient(c,span,1.21,'#fffefa','#f4f2ec')
      c.fillStyle='#bc201a';c.textAlign='center';c.textBaseline='middle'
      c.font='900 .81px sans-serif';c.fillText('철남',center-.59,.62,1.46)
      c.font='800 .29px sans-serif';c.fillText('두루치기',center+.769,.48,1.21)
      c.fillText('전문점',center+.769,.8,1.21)
    },172)
  }
  front.glass(.34,l,.77,2.275,frame,4)
  front.glass(r,w-.34,.77,2.275,frame)
  east.glass(.34,d-.34,.77,2.275,grey,3)
  for(const x of [l,r])box(trim,x,-.088,y+1.15,.077,.113,2.3)
  box(trim,(l+r)/2,-.087,y+2.267,r-l,.123,.071)
  openLeaf(k,y,r-.039,0,0,trim)
  front.panel(w-.224,-.116,1.55,.424,1.24,c=>{
    c.fillStyle='#cd251b'
    c.beginPath();c.roundRect(.016,.04,.392,.51,.08);c.fill()
    c.fillRect(.175,.49,.074,.715)
    c.fillStyle='#fff';c.beginPath();c.arc(.212,1.146,.019,0,2*Math.PI);c.fill()
  },220,.999)
  front.panel(w/2,-.175,4.14,w-.2,.634,c=>{
    k.gradient(c,w,.634,'#eee7d6','#fff9ef')
    lettering(c,'엄 마 손',2.49,.341,.51,2.64,'#252420')
    lettering(c,'식 당',4.93,.34,.51,1.74,'#aa2925')
    lettering(c,'2F',6.77,.38,.286,.53,'#652720')
  })
  east.panel(d/2,-.151,6.434,d-.12,.78,c=>{
    k.gradient(c,d,.78,'#e4d8c6','#d3bd92')
    lettering(c,'COFFEE & HOF',(d-.12)/2,.34,.35,d-.38,'#673930')
  })
  for(const [i,dish] of ['김치두루치기','부대찌개'].entries()){
    east.panel(1.219+i*1.327,-.176,5.166,.813,1.054,c=>{
      k.gradient(c,.813,1.054,'#211b1d','#30252a')
      c.fillStyle='#a83f2e';c.beginPath();c.arc(.409,.396,.342,0,Math.PI*2);c.fill()
      for(let j=0;j<91;j++){
        const r=.292*Math.sqrt(j/91)
        c.fillStyle=['#edb072','#772826','#f9d7ad','#6d8433'][j%4]
        c.fillRect(.371+r*Math.cos(j*2.4),.377+r*Math.sin(j*2.4),.061,.043)
      }
      c.fillStyle='#e6c44d';c.fillRect(.039,.823,.735,.197)
      lettering(c,dish,.402,.915,.127,.697,'#201c16')
    })
  }
  for(let i=0;i<5;i++){
    front.panel(1.23+1.257*i,-.18,5.13,.74,.94,c=>{
      k.gradient(c,.74,.94,'#fffbdf','#eee5c2')
      c.fillStyle='#673325';c.beginPath();c.arc(.37,.352,.292,0,Math.PI*2);c.fill()
      for(let n=0;n<65;n++){
        const a=n*2.4,t=.24*Math.sqrt(n/65)
        c.fillStyle=['#bc5039','#6f943e','#ea9663','#e7bc84'][n%4]
        c.fillRect(.34+Math.cos(a)*t,.33+Math.sin(a)*t,.062,.05)
      }
      lettering(c,['오징어볶음','동태찌개','김치찌개','제육볶음','김치두루치기'][i],.37,.8,.128,.69,'#652b21')
    })
  }
  box(white,w-.16,-.58,y+4.65,.18,1.12,2.65)
  for(const dir of [-1,1]){
    const sign=facade(k,y,w-.16+.095*dir,0,dir*Math.PI/2)
    sign.panel(-.58*dir,0,4.65,1.09,2.64,c=>{
      k.gradient(c,1.09,2.64,'#ffe28f','#f1c979')
      Array.from('엄마손식당').forEach((letter,i)=>lettering(c,letter,.545,.294+i*.455,.433,.8,i>=3?'#a32121':'#251f18'))
      lettering(c,'2F',.545,2.417,.273,.62,'#342a1c')
    })
  }
  // Steel tables and the service counter leave a clear path behind the red door.
  for(const x of [1.04,2.81,6.86]){
    box(dark,x,1.086,y+.36,.087,.087,.72)
    box(k.silver,x,1.086,y+.754,.89,.76,.073)
    k.round(slate,x,1.086,y+.8,.211,.025)
    for(const z of [.57,1.579]){
      box(dark,x,z,y+.217,.206,.22,.433)
      box(red,x,z,y+.447,.416,.365,.06)
    }
    box(ivory,x+.28,1.18,y+.922,.114,.126,.253)
    box(lamp,x,1.086,y+2.579,.914,.14,.058)
  }
  box(wood,w/2,3.2,y+.481,w-.42,.89,.962)
  box(k.silver,w/2,3.2,y+.984,w-.36,.94,.051)
  for(let i=0;i<12;i++)box(ivory,.53+i*.32,3.27,y+1.12,.256,.3,.183)
  box(frame,5.57,3.18,y+1.28,.4,.22,.39)
}

export function drawSeven(k:RowKit,unit:Unit){
  const {w,depth:d,front:{base:y,plan},building:[h]}=unit
  const {cut,halfOpening}=plan.diagonalDoor!
  const {box,paint,lettering,ivory,grey,silver,slate,dark,green,red,wood,lamp}=k
  const milk=paint('#eee8d9'),aluminium=paint('#c9cbc9'),awning=paint('#126556')
  const orange=paint('#eb6e1c'),navy=paint('#223456'),window=paint('#627384')
  const front=facade(k,y,0,0,0),corner=facade(k,y,w-cut,0,Math.PI/4),side=facade(k,y,w,cut,Math.PI/2)
  const width=cut*Math.SQRT2,mid=width/2
  shell(k,unit,cut)
  for(const [f,len] of [[front,w-cut],[corner,width],[side,d-cut]] as const){
    const center=len/2
    // Recessed second-floor office and the narrower window under the parapet.
    f.box(slate,center,-.084,h,len,.235,.107)
    f.box(ivory,center,-.065,h-.24,len,.138,.355)
    for(let i=1;i<5;i++)f.box(silver,len*i/5,-.03,7.62,.012,.079,3.78)
    for(const a of [6.39,7.45,8.52])f.box(silver,center,-.032,a,len,.072,.016)
    for(const [a,b,hh,count] of [[5.12,len-.69,1.68,3],[8.04,len*.36,.87,2]]){
      f.box(dark,center,-.096,a,b+.14,.094,hh+.13)
      f.box(window,center,-.153,a,b,.043,hh)
      for(let i=1;i<count;i++)f.box(slate,center-b/2+i*b/count,-.2,a,.053,.073,hh)
      f.box(silver,center,-.169,a-hh/2-.061,b+.26,.27,.077)
    }
    f.panel(center,-.25,5.1,len-.74,1.28,c=>{
      const width=len-.74
      k.gradient(c,width,1.28,'#24303d','#5a6471')
      for(const [i,text] of (f===corner?['DAE BAK   Real Estate','Welcome!   대박부동산']:['상가·건물·투자상담     대박부동산     임대 관리 상담','매매  |  건물  |  상가  |  전·월세  |  원·투룸']).entries()){
        c.fillStyle='#182543';c.fillRect(0,.082+i*.69,width,.39)
        lettering(c,text,width/2,.277+i*.69,.217,width-.13,'#f7f7f0')
      }
    })
    f.box(milk,center,-.096,3.332,len+.025,.238,1.47)
    f.panel(center,-.229,3.858,3.03,.42,c=>{
      k.gradient(c,3.03,.42,'#f5ece0','#e6ddd1')
      lettering(c,'대 박',1.02,.22,.331,1.01,'#242023')
      lettering(c,'부 동 산',2.22,.22,.331,1.29,'#a42826')
    })
    f.panel(center,-.248,3.169,len-.01,.785,c=>{
      k.gradient(c,len,.785,'#dbd5ca','#aea9a1')
      const word=Math.min(2.76,len*.59),stripe=(len-word)/2-.11
      for(const [i,tone] of ['#ef751e','#00705b','#ce251e'].entries()){
        c.fillStyle=tone
        for(const x of [0,len-stripe])c.fillRect(x,.141+i*.19,stripe,.129)
      }
      lettering(c,'7-ELEVEN',center,.43,.5,word,'#fffef7')
    },181)
    f.box(awning,center,-.47,2.593,len+.32,1.05,.116)
    f.box(green,center,-.978,2.494,len+.72,.076,.224)
    f.panel(center,-1.022,2.492,len+.69,.211,c=>{
      k.gradient(c,len+.69,.211,'#135547','#0f403c')
      lettering(c,'SINCE 1927    세계 1등 편의점',len-.45,.11,.096,1.62,'#fff7e7')
    })
    for(const x of [.112,len-.112])f.box(milk,x,0,1.295,.224,.246,2.59)
    if(f!==corner){
      f.glass(.23,len-.23,.296,2.52,aluminium,3)
      f.box(silver,center,0,.14,len,.19,.28)
      f.box(milk,center,.34,1.013,len-.47,.43,.073)
      f.box(awning,center,-.037,1.182,len-.47,.039,.042)
    }
  }
  for(const x of [mid-halfOpening,mid+halfOpening])corner.box(silver,x,-.057,1.26,.062,.142,2.52)
  corner.glass(.21,mid-halfOpening,.075,2.47,silver)
  corner.glass(mid+halfOpening,width-.21,.075,2.47,silver)
  const leaf=mid+halfOpening-.045
  openLeaf(k,y,w-cut+leaf*Math.SQRT1_2,leaf*Math.SQRT1_2,Math.PI/4,silver)
  // Horizontal courses on the timber apron. Keep the underlying walking plane level.
  for(let i=0;i<16;i++){
    const step=cut/16,length=cut-i*step
    box(i%3?wood:k.wall,w-length/2,(i+.5)*step,y+.004,length,step-.009,.011)
  }
  const products=[navy,red,green,orange,milk,k.gold]
  function shelf(f:ReturnType<typeof facade>,u:number,z:number,span:number,rows:number){
    const count=Math.max(4,Math.floor(span/.15))
    for(let j=0;j<rows;j++){
      const a=.203+j*.341
      f.box(silver,u,z,a,span,.457,.058)
      f.box(k.gold,u,z-.217,a+.012,span,.028,.045)
      for(let i=0;i<count;i++){
        const x=u+(i+.5-count/2)*span/count,height=.184+k.random()*.107
        f.box(products[(j*3+Math.floor(i/3))%6],x,z,a+.028+height/2,span/count-.018,.288,height)
        f.box(ivory,x,z-.147,a+.112,span/count-.038,.015,.049)
      }
    }
    for(const x of [u-span/2,u+span/2])f.box(slate,x,z,.15+.17*rows,.034,.47,.346*rows)
  }
  shelf(corner,.879,.18,1.18,5)
  shelf(corner,width-.879,.18,1.18,5)
  for(const z of [2.34,4.64]){
    shelf(front,3.5,z-.22,4.22,4)
    shelf(front,3.5,z+.22,4.22,4)
  }
  for(let i=0;i<5;i++){
    const x=2.69+i*1.227
    box(ivory,x,d-.49,y+1.126,1.213,.76,2.252)
    box(window,x,d-.898,y+1.03,1.12,.068,1.9)
    for(let j=0;j<5;j++)box(milk,x,d-.941,y+.24+j*.318,1.11,.035,.037)
    box(lamp,x,d-.896,y+2.093,1.086,.068,.173)
  }
  box(slate,w-.67,5.39,y+.469,.91,2.37,.932)
  box(milk,w-.67,5.39,y+.981,.96,2.41,.104)
  box(dark,w-.78,5.12,y+1.234,.14,.421,.368)
  for(let i=0;i<5;i++)box(lamp,1.03+i*1.64,d/2,y+2.584,.122,d-1.5,.058)
  for(let j=0;j<6;j++){
    front.box(green,w-cut-.62,-.28,.136+j*.16,.67,.484,.14)
    for(let i=0;i<5;i++)front.box(dark,w-cut-.89+i*.13,-.529,.136+j*.16,.081,.01,.054)
  }
  front.panel(1.351,-.115,1.398,1.73,2.181,c=>{
    k.gradient(c,1.73,2.18,'#90c6e7','#e6f1ec')
    lettering(c,'행복충전소',.87,.71,.242,1.41,'#b8243d')
    c.fillStyle='#fff';c.fillRect(.58,1.435,.58,.551)
    for(const [i,tone] of ['#ee7c21','#138a68','#c92723'].entries()){
      c.fillStyle=tone;c.fillRect(.58,1.516+i*.069,.58,.051)
    }
  })
  const blade=w-cut+.084
  box(grey,blade,-1.09,y+4.5,.084,2.4,.09)
  box(navy,blade,-1.59,y+4.186,.091,1.63,.57)
  const directions=facade(k,y,blade+.053,0,Math.PI/2)
  directions.panel(-1.59,0,4.19,1.6,.55,c=>{
    k.gradient(c,1.6,.55,'#194e85','#163963')
    c.strokeStyle='#e1e6e8';c.lineWidth=.016;c.strokeRect(.021,.021,1.558,.508)
    lettering(c,'고려대로27길  ›',.8,.194,.172,1.45,'#ffffff')
    lettering(c,'Goryeodae-ro 27-gil',.8,.395,.095,1.47,'#ffffff')
  },193)
  box(grey,blade,-.69,y+5.67,.069,1.42,.071)
  box(lamp,blade,-1.37,y+5.61,.225,.43,.074)
  // At the uphill end the office stair climbs back toward the convenience store.
  for(let i=0;i<12;i++){
    const a=1.04+(11-i)*.19
    side.box(slate,2.26+i*.155,-.45,a/2,.154,.93,a)
  }
  side.box(k.gold,1.746,-.482,3.02,.07,1.19,.61)
  const stairSign=facade(k,y,w+.45,d-2.52,0)
  stairSign.panel(0,-.09,3.02,1.18,.58,c=>{
    k.gradient(c,1.18,.58,'#ffe670','#eac955')
    lettering(c,'대박부동산',.59,.312,.235,1.11,'#302d24')
  })
  side.box(k.gold,.319,-.66,4.76,.177,1.28,2.52)
  const estate=facade(k,y,w+.66,cut+.212,0)
  estate.panel(0,0,4.76,1.28,2.52,c=>{
    k.gradient(c,1.28,2.52,'#ffdd46','#e1af2b')
    Array.from('대박부동산').forEach((letter,i)=>lettering(c,letter,.64,.29+i*.482,.405,.93,i>=3?'#b22a1d':'#322a25'))
  })
}

// Shuttered counter facing the northbound lane, distinct from the restaurant
// entrance around the corner. Do not put a second doorway through this shutter.
export function drawBanhShutter(k:RowKit,unit:Unit){
  const {front:{base:y},w,depth:d}=unit,m=w/2
  const {box,paint,silver,dark,slate,grey,ivory,surface,gradient,lettering,random}=k
  const brown=paint('#564338'),red=paint('#884332')
  box(slate,m,d/2,y+1.28,w,d,3.04)
  for(let j=0;j<27;j++)box(j%5===0?k.tile:brown,m-.08,-.038,y+.044+j*.086,w-.431,.063,.08)
  for(const x of [.062,w-.18])box(dark,x,-.034,y+1.29,x<1?.124:.36,.18,2.58)
  box(red,.012,-.213,y+1.43,.074,.095,2.86)
  for(let i=0;i<7;i++)box(silver,.012,-.223,y+.24+i*.401,.117,.118,.025)
  box(ivory,m,-.154,y+2.67,w+.056,.351,.787)
  surface(m,-.338,y+2.67,w+.05,.778,c=>{
    gradient(c,w+.05,.778,'#cecacf','#eae8e6')
    c.strokeStyle='#9e7741';c.lineWidth=.022
    c.beginPath();c.arc(.227,.388,.161,0,2*Math.PI);c.stroke()
    c.beginPath();c.ellipse(.227,.388,.124,.063,-.22,0,2*Math.PI);c.fillStyle='#e9be66';c.fill()
    lettering(c,'BÁNH MÌ 362',1.343,.387,.281,1.814,'#46464d')
    lettering(c,'프리미엄 반미 샌드위치',1.841,.113,.054,.746,'#333435')
    lettering(c,'TAKE OUT  02-928-0362',1.812,.679,.061,.809,'#2a2627')
  },1,1,244)
  surface(w-.181,-.136,y+1.94,.318,.315,c=>{
    gradient(c,.318,.315,'#386fba','#244175')
    lettering(c,'ADT',.159,.149,.105,.271,'#fffdf9')
  })
  box(slate,m,1.31,y+2.968,w+.11,2.97,.14)
  box(silver,.527,.34,y+3.373,.85,.56,.681)
  for(let j=0;j<16;j++)box(grey,.401,.041,y+3.106+j*.033,.498,.037,.017)
  for(let j=0;j<22;j++)box(dark,m+(random()-.5)*1.17,-.074,y+.71+random()*.152,.015,.011,.011)
  box(k.red,1.74,-.739,y+.18,.166,.162,.265)
  box(ivory,1.74,-.739,y+.316,.143,.143,.064)
  box(k.red,1.74,-.739,y+.41,.096,.091,.131)
}

export function drawFlower(k:RowKit,unit:Unit){
  const {front:{base:y,plan},w}=unit
  const {box,surface,paint,dark,wood,lamp,ivory,silver,grey,lettering,gradient}=k
  const cream=paint('#ede6dc'),oak=paint('#966545'),m=w/2
  shell(k,unit,0)
  const front=facade(k,y,0,0,0)
  upper(k,unit,front,w,1)
  box(cream,m,-.067,y+3.12,w,.219,1.08)
  surface(m,-.193,y+3.083,w,.943,c=>{
    gradient(c,w,.943,'#bebddc','#ddd9ed')
    c.strokeStyle='#4a4358';c.lineWidth=.012
    c.beginPath();c.moveTo(.483,.77);c.lineTo(.389,.368);c.lineTo(.59,.602);c.stroke()
    for(const [x,z] of [[.389,.368],[.59,.602],[.537,.312]]){
      c.beginPath();c.arc(x,z,.072,0,Math.PI*2);c.stroke()
    }
    c.strokeRect(.236,.142,.483,.66)
    lettering(c,'꽃',1.114,.352,.42,.446,'#292539')
    lettering(c,'풀 에',1.824,.398,.277,.77,'#292539')
    lettering(c,'Flower shop',1.517,.71,.127,.946,'#413e59')
    lettering(c,'☎ 921-3064',2.217,.846,.087,.671,'#2b2539')
  },1,1,215)
  box(ivory,.13,-.51,y+3.071,.155,.83,.59)
  for(const dir of [-1,1]){
    const sign=surface(.13+dir*.086,-.51,y+3.071,.83,.59,c=>{
      gradient(c,.83,.59,'#e4dff1','#fffaf4')
      lettering(c,'꽃',.291,.259,.356,.36,'#a62f41')
      lettering(c,'가게',.594,.36,.162,.32,'#383044')
    })
    sign.rotation.y=dir*Math.PI/2
  }
  box(dark,m,-.239,y+2.431,w-.08,.56,.169)
  surface(m,-.526,y+2.429,w-.09,.177,c=>{
    gradient(c,w-.09,.177,'#241f27','#101019')
    lettering(c,'꽃 풀 에 (안암점)',1.952,.091,.092,.931,'#fff6eb')
  })
  const l=plan.doorLeft,r=plan.doorRight
  for(const x of [.16,w-.081])box(cream,x,.027,y+1.27,x<1?.32:.162,.19,2.54)
  front.glass(r,w-.138,.101,2.299,silver)
  openLeaf(k,y,r-.022,.028,0,silver)
  box(cream,m,.029,y+2.44,w,.184,.239)
  for(let j=0;j<=flowerLanding.steps;j++){
    const a=j===0?0:flowerLanding.depth+(j-1)*flowerLanding.tread
    const b=j===0?flowerLanding.depth:a+flowerLanding.tread
    for(let i=0;i<3;i++)box(i===1?oak:wood,(l+r)/2,-a-(i+.5)*(b-a)/3,
      y-j*flowerLanding.riser-.145,r-l+.023,(b-a)/3-.006,.29)
    box(silver,(l+r)/2,-b+.022,y-j*flowerLanding.riser+.003,r-l,.019,.007)
  }
  box(oak,-.134,-.687,y-.146,.834,.917,.291)
  for(let j=0;j<3;j++){
    box(oak,2.061,-1.104+j*.238,y-.348+.067*j,.978,.238,.251)
    box(silver,2.027,-.232,y+.184+.406*j,.92,.337,.049)
  }
  for(const x of [1.61,2.44])box(dark,x,-.249,y+.553,.024,.039,1.096)
  for(const x of [.33,2.13]){
    for(const a of [.453,1.101])box(oak,x,2.777,y+a,.448,2.871,.039)
    for(const z of [1.419,4.14])box(grey,x,z,y+.552,.084,.08,1.105)
  }
  box(wood,m,5.088,y+.452,w-.28,.862,.904)
  box(cream,m,5.088,y+.924,w-.233,.916,.069)
  box(dark,1.91,5.041,y+1.168,.346,.19,.404)
  for(const z of [.8,2.83,4.89])box(lamp,m,z,y+2.606,1.02,.132,.042)
  // The pink OPEN card is on the folded glass, leaving the aisle clear.
  const card=surface(r-.068,.632,y+1.179,.721,.852,c=>{
    gradient(c,.721,.852,'#f5eccd','#f5df67')
    c.fillStyle='#da5771';c.fillRect(.052,.061,.617,.175)
    lettering(c,'OPEN',.36,.151,.137,.511,'#fffbed')
    lettering(c,'꽃',.36,.526,.477,.57,'#d64567')
  },1,1,174)
  card.rotation.y=-Math.PI/2
  for(const a of [1.52,2.08])box(silver,2.07,.036,y+a,1.08,.087,.032)
  box(cream,2.136,-.017,y+2.192,.734,.095,.237)
  for(let i=0;i<9;i++)box(grey,2.026,-.072,y+2.118+i*.018,.411,.026,.009)
  for(const x of [.21,2.38]){
    box(dark,x,-.335,y+2.691,.035,.516,.037)
    box(lamp,x,-.594,y+2.664,.148,.121,.047)
  }
  flowerPots(k,y)
}
