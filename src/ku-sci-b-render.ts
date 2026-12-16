import {roofPlant} from './ku-natural-08-roofs'
import {ShapeUtils,Vector2} from 'three'
import {tube} from './traffic-fixtures'
import {roofTop,asanSide,balcony,hanaEntry,mediPorch,entryHall,northBeam,northCap,portico,lab,labEntry,labSide,labEnd,compressors,edge,halls,north,tech,science,stairs,posts,type Hall} from './ku-sci-b-layout'
import {kit,sign,tint,white,shadow,limestone,frame,glass,type Kit,type V} from './ku-sci-b-kit'
import type {ScienceContext} from './ku-sci-types'

function hana(k:Kit,h:Hall,i:number){
  const {length:w,face,flat,box,windows,lobby}=k
  const road=h.id==='hana'&&i===6,entry=h.id==='hana'&&i===5
  const south=h.id==='hana'&&i===4
  const start=road?51.8:h.base+(entry||south?4.4:0)
  if(road){
    face(0,9,32,51.85,0,limestone,21)
    face(27,w,32,51.85,0,limestone,21)
    windows(.1,9,49,50.4,.12,6)
    for(const j of [2,4.3,7.1,28,31,34])windows(j,j+.64,43,48.9,.06,1)
    box(8.96,27.04,northBeam,51.8,0,.42,white,21)
    flat(9,27,-13,0,northBeam,'#a6a6a0',20,true)
    box(9,17,36,51.8,-15,-3.4,limestone,21,true)
    box(24,27,36,51.8,-15,-3.4,limestone,21,true)
    windows(9.1,16.8,48.9,50.3,-3.3,5)
    windows(11,11.7,43,48.8,-3.28,1)
    sign(k,'하나과학관',15.55,47.45,-3.26,.53,.54,'#302e27')
    sign(k,'HANA SCIENCE HALL',15.55,46.99,-3.26,.155,.119,'#302e27')
    // L-shaped ribbon around the west return above the low service openings.
    windows(28.27,35.64,49.71,51.29,.21,6,'#6b8192')
    windows(26.94,28.27,49.71,51.29,.08,1,'#394950')
    box(26.94,35.66,49.28,49.71,0,.34,limestone,21)
    box(11.6,17.46,42.2,northCap-.07,-3.4,.63,limestone,21,true)
    box(11.56,17.49,northCap-.09,northCap,-3.4,.68,'#b1b1ae',20,true)
    for(let u=10.5;u<26;u+=1.15)flat(u,u+.024,-9,.4,northBeam-.015,'#767671',20,true)
    for(const x of [10,26])box(x-.5,x+.5,39,51.8,-.95,.32,limestone,21,true)
    for(const u of [17.7,23.2,25.5]){
      for(let y=44.12;y<44.6;y+=.17)box(u-.14,u+.14,y,y+.09,-.21,.08,frame)
    }
    for(const x of [18.5,21,23])flat(x,x+.24,-3,-2.76,northBeam-.03,white,14,true)
  }else if(entry){
    const {level,wall,back}=hanaEntry
    face(wall,w,30,start,0,limestone,21)
    face(0,1,30,start,0,limestone,21)
    face(1,wall,level,start,back,shadow)
    for(const x of [.96,wall])box(x-.04,x,level,start,back,0,limestone,21,true)
    flat(1,wall,back,1.3,start,'#939089',20,true)
    lobby(5.87,5.82,level,-3.42)
    box(0,wall,start,start+1.34,0,1.3,limestone,21,true)
    box(0,wall,start+1.34,start+1.43,-.02,1.35,'#a6a5a0',20,true)
    sign(k,'하나과학관',5.26,start+.88,1.33,.71,.79,'#302f2c')
    sign(k,'HANA SCIENCE HALL',5.26,start+.29,1.33,.207,.157,'#302e27')
    for(let j=0;j<10;j++){
      const x=.4+j
      flat(x,x+.025,back,1.29,start-.01,'#6f706d',20,true)
      if(j%3===1)flat(x+.16,x+.29,.28,.41,start-.02,white,14,true)
    }
    face(11.23,12.46,39.4,41.51,.03,'#333a3c')
    for(let j=0;j<17;j++)face(11.23,12.46,39.43+j*.12,39.48+j*.12,.06,'#81817b')
  }else if(south){
    face(0,w-3.57,30,start,-.42,shadow)
    face(w-3.57,w,30,start,0,limestone,21)
    for(let j=0;j<19;j++)box(w*j/18-.36,w*j/18+.36,37.3,start,-.46,.22,limestone,21)
  }else face(0,w,30,start,0,limestone,21)
  const n=Math.max(1,Math.round(w/2.82)),bay=w/n
  // A continuous stone backing gives the joints a single origin up the wall.
  const wallTop=Math.min(h.base+29.5,start+Math.ceil((h.base+28.6-start)/h.step)*h.step)
  face(0,w,start,wallTop,0,'#b0b1b1',21)
  for(let y=start,f=0;y<h.base+28.6;y+=h.step,f++){
    const top=Math.min(y+h.step,h.base+29.5)
    if(top-y<1)break
    const ribbon=road&&f===2||entry&&f===4
    face(0,w,y+.48,y+.65,.025,shadow)
    box(-.14,w+.14,y,y+.54,-.05,.42,white,21)
    if(h.id==='health'&&i===3){
      // The short return above the loading bay is mostly solid.
      windows(w-1.65,w-.23,y+.63,top-.08,.055,2)
      box(w-2.05,w-1.69,y+.54,top,.01,.21,limestone,21)
    }else if(ribbon)windows(.4,w-.4,y+.6,top-.08,.05,n*2,'#57758c','#8a999f')
    else for(let j=0;j<n;j++){
      const l=j*bay+(road?.55:0)
      windows(l+.52,l+bay-.52,y+(road?1.03:.62),top-.08,.045,2,'#48647d','#9aa7af',.22)
      // Keep the exposed caps at the corners and roof. Interior piers meet
      // the slabs exactly, so extra coplanar end caps only add geometry.
      const post=l-.39>=0&&l+.39<=w&&top<wallTop-.01?k.pier:box
      post(l-.39,l+.39,y+.54,top,.012,.26,limestone,21)
      if(road)face(l+.39,l+bay-.39,y+.54,y+.98,.08,limestone,21)
    }
  }
}

// MedEast0/1. The dark transom runs behind an offset pale rail, with
// deeper metal caps at the ends of the same panes as the upper ribbons.
function mediGlass(k:Kit,l:number,r:number,b:number,h:number,d:number,n:number){
  const width=(r-l)/n
  for(let j=0;j<n;j++){
    const x=l+width*j
    k.face(x,x+width,b,h,d,j%4===1?'#293941':'#162931',22,.65)
    k.face(x-.029,x+.029,b,h,d+.035,'#39464b')
  }
  k.face(r-.029,r+.029,b,h,d+.035,'#39464b')
  k.face(l,r,b,b+.078,d+.041,'#222d31')
  k.face(l,r,h-.055,h,d+.042,'#495055')
  k.box(l,r,b+.29,b+.42,d+.046,d+.245,'#c4c3bf',20,true)
  k.face(l,r,b+.29,b+.327,d+.251,'#6e716f')
}

function med(k:Kit,i:number){
  const {length:w,face,box,windows,lobby}=k
  face(0,w,27,61.4,0,white,21)
  // A09 shows a stone base at the uphill return and a darker two-storey lobby.
  if(i!==1)windows(i===2?8.3:0,w,32.55,35.94,.06,Math.round(w/1.7),'#233e40')
  if(i===1){
    const {start,end,piers}=mediPorch
    // Do not draw a second continuous curtain wall through the doors.
    const l=w/2-3.55,r=w/2+3.55
    const panels=Math.round(w/1.7),step=(w-1.65)/panels
    for(let j=0;j<panels;j++){
      const a=j*step,b=a+step
      if(a<l||b>r){
        const x=a<l?a:Math.max(a,r),z=b>r?b:Math.min(b,l)
        face(x,z,32.55,37.39,.06,j%3?'#17292e':'#263c3f',22,.65)
        face(x,x+.053,32.55,37.39,.086,'#48504f')
        face(x,z,36.74,36.81,.091,'#4a5253')
      }
    }
    lobby(w/2,7.1,34.16,.17)
    for(const x of [l,r])box(x-.06,x+.06,34,37.39,.08,.23,'#42474a',20,true)
    // The solid return continues the lower stone shelf round the corner.
    for(const y of [36.02,36.43,37.19]){
      box(w-1.65,w,y,y+.103,.073,.31,'#c7c4bc',21,true)
      face(w-1.65,w,y,y+.031,.318,'#726e69')
    }
    for(const y of [36.66,36.82,36.98])face(w-.35,w-.2,y,y+.06,.088,'#393b3a')
    face(w-1.65,w,32.55,37.85,.062,'#b7b6ad',21)
    mediGlass(k,w-1.65,w,37.86,39.68,.13,2)
    // Separate the outer columns from the recessed glazed entrance.
    box(start,end,37.4,38,0,2.3,white,21)
    sign(k,'메디힐지구환경관',w/2,37.7,2.34,.44,.55,'#b2995d')
    for(const u of piers)box(u-.37,u+.37,31,40.6,1.29,1.95,white,21,true)
    mediGlass(k,start,end,38.04,39.67,.18,21)
    for(let x=start+1.38;x<end;x+=1.38){
      k.flat(x,x+.026,.12,2.29,37.395,'#969796',20,true)
      face(x,x+.022,39.68,40.61,2.039,'#aaa69e')
    }
    box(start,end,39.68,40.61,.1,2.03,white,21)
    for(let j=0;j<6;j++)k.flat(4+j*4,4.29+j*4,.85,1.18,37.39,white,14,true)
    for(let j=0;j<8;j++){
      const x=2.7+j*3.2
      face(x,x+.14,39.96,40.04,2.045,'#676762')
    }
    for(const y of [37.48,39.77])face(start,end,y,y+.055,y<38?2.315:2.045,'#96928b')
  }
  if(i===3){
    // Sunward return and the low door under the canopy at the recessed court.
    const end=3.4
    windows(end-1.9,end+1.9,32.87,35.17,.18,4,'#223037','#727471')
    for(const u of [end-.09,end+.09])face(u,u+.034,33.7,34.27,.28,white)
    box(end-2.57,end+2.57,35.17,35.6,.07,1.88,limestone,21)
  }
  if(i===2){
    face(0,8.3,32.55,35.94,.06,'#b7b6ad',21)
    // Mechanical grille at the low end of the lane, below the first ribbon.
    face(w-7,w-.41,33.05,35.97,.11,'#3e4c4a')
    for(let j=0;j<15;j++)face(w-7,w-.41,33.16+j*.18,33.235+j*.18,.14,'#a2aaa5')
    for(let x=w-7;x<w;x+=2.18)face(x,x+.08,33.05,35.97,.16,frame)
  }
  // The low panes are taller than the narrow bands seen above the B05 lane.
  // B05 and B06 give similar sill heights from opposite ends of the building.
  const sills=[38.4,41.94,45.83,49.72,53.69,57.56]
  for(const [f,y] of sills.entries()){
    const head=y+[1.28,1.72,1.67,1.6,1.75,1.52][f]
    if(i===1&&f===0)continue
    if((i===1||i===2)&&f<3)mediGlass(k,0,w,y,head,.08,Math.round(w/1.38))
    else windows(0,w,y,head,.08,Math.round(w/1.38),f<3?'#203338':'#314963','#556461',.24)
    box(-.19,w+.19,y-.52,y-.03,.03,.45,'#c5c3be',21)
    face(0,w,y-.52,y-.4,.47,'#696862')
    box(-.23,w+.23,head+.02,head+.34,.03,.51,'#cbc9c2',21)
    face(0,w,head+.075,head+.14,.53,'#6c6e69')
    face(0,w,y-.94,y-.83,.06,'#838480')
    if(i===2){
      // Joints in the stone and the recessed band beneath each ledge.
      if(f<3){
        const bottom=f===0?36.5:sills[f-1]+(f===1?1.28:1.72)+.34
        for(let x=2.07;x<w;x+=2.07)face(x,x+.019,bottom,y-.52,.032,'#aaa9a3')
        face(0,w,y-.62,y-.52,.085,'#aaa79d')
      }
      // A09: short lengths of solid jamb interrupt alternate glazing bands.
      if(f<2){
        const x=f?16.6:8.3
        face(x,x+.32,y-.04,head+.03,.15,'#c8c7bf',21)
      }
      if(f>0)for(let x=1.7;x<w-1;x+=3.55)
        face(x,x+.13,y-.77,y-.69,.095,'#666563')
      for(let x=2.6;x<w-2;x+=4.11)face(x,x+.055,y-.48,y-.035,.46,'#85847d')
      if(f>=2)for(let x=4+f%2*2;x<w-2;x+=8.22)
        box(x,x+.21,y,head,.12,.42,'#384850')
    }
  }
  if(i===1)return
  box(-.23,w+.23,35.92,36.5,.03,.47,'#c5c3be',21)
  face(0,w,36.4,36.5,.49,'#727574')
  face(0,w,37.16,37.32,.06,'#a3a29d')
}

function basicCourt(k:Kit){
  const {box,face,flat}=k
  const {u,w,top,landing}=labEntry
  const metal='#43494b'
  // The service bays have narrow transoms. Only three have doors beneath.
  for(let j=0;j<16;j++){
    const x=14.15+(j-2)*3.14
    if(j!==8&&j!==9){
      face(x-.87,x+.87,39.3,39.93,.02,metal)
      face(x-.77,x+.77,39.35,39.82,.04,'#293c41',22,.21)
      face(x-.42,x-.38,39.35,39.82,.066,frame)
    }
    for(let f=0;f<4;f++){
      const y=41.17+3.34*f
      face(x-.8,x+.8,y,y+1.57,.015,'#363c42')
      face(x-.714,x+.714,y+.045,y+1.45,.028,'#41525a',22,.18)
      const left=(j+f)%3===0
      const a=left?x-.71:x+.31,b=left?x-.31:x+.71
      face(a,b,y+.05,y+1.45,.048,'#2f393d',22,.08)
      face(left?b-.044:a,left?b:a+.044,y+.05,y+1.45,.058,metal)
      if((j*7+f*3)%5<2){
        const start=left?b:a-1.02
        face(start,start+1.02,y+.63,y+1.44,.04,'#768b84')
      }
    }
  }
  for(const x of [17.29,20.43,26.71]){
    face(x-.84,x+.84,36.2,38.94,.026,metal)
    for(const side of [-1,1]){
      const l=side===1?x+.014:x-.78
      face(l,l+.766,36.22,38.74,.05,x>25?'#77736b':'#92979c')
      face(x+side*.095-.019,x+side*.095+.019,37.13,37.39,.072,white)
    }
  }
  // B08 side view. Blue service doors, a rainwater leader and a small
  // condenser between the pairs. Leave the plates unlettered.
  for(const x of [17.29,20.43]){
    face(x+.9,x+1.19,37.72,37.86,.045,'#26487a')
    box(x-.87,x+.87,38.92,38.98,.01,.14,'#717373')
    flat(x-.84,x+.84,.01,.78,36.29,'#c4c4ba')
  }
  box(16.02,16.1,36.18,44.4,.02,.12,'#bd9c5e')
  for(const y of [36.86,38.83,41.25,43.69])box(16,16.12,y,y+.045,.01,.14,metal)
  for(const x of [18.54,19.13])box(x,x+.11,36.13,36.37,.16,.54,'#787b7b')
  box(18.37,19.36,36.37,37.13,.14,.55,'#c7c7bf',20,true)
  const hub=k.p(18.76,36.75,.566)
  for(let j=0;j<16;j++){
    const rim=(i:number)=>k.p(18.76+.309*Math.cos(i*Math.PI/8),36.75+.309*Math.sin(i*Math.PI/8),.566)
    k.batch.tri(hub,rim(j),rim(j+1),tint('#596064'),[-lab.dz,0,lab.dx],20)
  }
  for(let j=-4;j<=4;j++){
    const w=Math.sqrt(.309**2-(j*.064)**2)
    face(18.76-w,18.76+w,36.74+j*.064,36.76+j*.064,.576,'#989e9c')
  }
  for(const x of [11.5,12.5]){
    box(x-.5,x+.5,36.18,37.5,.02,.65,'#a7a9a7',20,true)
    for(let i=0;i<6;i++)face(x-.4,x+.4,36.68+.1*i,36.735+.1*i,.67,frame)
  }
  box(31.29,31.5,36.25,54.3,0,.21,limestone,21)
  box(45.86,45.94,36.25,54.3,0,.15,'#cda963')
  for(const x of [30,41.5]){
    face(x-.33,x+.33,37.91,38.43,.11,'#466a97')
    sign(k,'P',x,38.17,.13,.3,.3,white)
  }
  k.windows(32.62,37.66,top,39.63,.15,6,'#17272b',metal,.83)
  for(const x of [33.74,36.62])box(x-.11,x+.11,top,39.39,.19,.72,'#323638',20,true)
  for(const x of [34.7,35.53,36.22])face(x-.13,x+.13,38.62,38.78,.22,'#c7c1a8')
  for(const x of [34.71,35.56])face(x-.35,x+.35,38.29,38.34,.21,'#abaea8')
  box(32.21,37.79,39.39,40.07,.02,2.05,'#262630',20,true)
  sign(k,'한국기초과학지원연구원',35,39.83,2.08,.31,.433,'#b4aa99')
  sign(k,'서울센터',36.91,39.53,2.08,.147,.233,'#b4aa99')
  for(const x of [32.48,34,35.6,37.52])flat(x,x+.17,1.23,1.4,39.38,white,14,true)
  for(const x of [u-w-labSide,u+w]){
    const stone='#c4bbb0',r=x+labSide
    box(x,r,36.05,38.39,0,landing,stone,21,true)
    box(x,r,36.05,top,landing,labEnd,stone,21,true)
    const a=k.p(x,38.39,landing),b=k.p(r,38.39,landing)
    const c=k.p(r,top,labEnd),d=k.p(x,top,labEnd)
    k.batch.quad(a,d,c,b,tint(limestone),[-lab.dz*.376,.927,lab.dx*.376],21)
    for(const l of [x,r]){
      const side=l===x?-1:1
      const pts:[V,V,V]=[k.p(l,top,landing),k.p(l,38.39,landing),k.p(l,top,labEnd)]
      if(side<0)pts.reverse()
      k.batch.tri(...pts,tint(stone),[lab.dx*side,0,lab.dz*side],21)
    }
    box(x-.025,r+.025,top,top+.07,labEnd-.27,labEnd+.02,limestone,21,true)
  }
}
// Two stacks of punched windows flank the last curtain bays. The long
// stone base ends at the setback, leaving two more storeys of visible glass.
function asanReturn(k:Kit){
  const {length:w,face,box,windows}=k
  const glassEnd=w-7.35
  face(0,w,26,56,0,limestone,21,1)
  windows(0,glassEnd,36.48,55.77,.1,10,'#324e64','#253e58',.48)
  for(let j=0;j<4;j++){
    const x=glassEnd*j/4
    windows(x+.1,x+glassEnd/4-.11,33.38,35.76,.08,2,'#2e4146')
    box(x-.09,x+.09,31.85,36.44,.02,.22,limestone,21)
  }
  box(0,glassEnd,36.01,36.41,.04,.21,white,21)
  for(let j=0;j<=10;j++){
    const x=glassEnd*j/10
    box(x-.048,x+.048,36.48,55.8,.12,.27,'#bac3c4')
  }
  for(const y of [36.48,40.44,44.49,47.76,51.73,55.74])face(0,glassEnd,y,y+.13,.19,frame)
  for(const y of [33.47,37.38,41.25,45.06,48.91,52.76]){
    for(const x of [w-6.12,w-2.55]){
      windows(x-.89,x+.89,y,y+1.73,.08,2,'#354f61','#6f8188',.39)
      face(x-.89,x+.89,y+1.33,y+1.38,.135,frame)
      box(x-.98,x+.98,y-.12,y,.03,.22,white,21)
    }
  }
}

function rear(k:Kit,h:Hall,i:number){
  const {length:w,face,windows,box}=k
  const basic=h.id==='basic',round=!basic&&i>=6&&i<=16
  const front=basic&&i===2
  face(0,w,27,h.base+h.step*h.floors,0,limestone,21,1)
  if(front)return basicCourt(k)
  const n=Math.max(1,Math.round(w/(basic?3.5:2.95)))
  for(let f=0;f<h.floors;f++){
    const y=h.base+h.step*f
    if(h.id==='asan'&&i===asanSide.east){
      const {left:l,right:r,depth:d}=balcony
      face(l,r,y,y+h.step,.06,shadow)
      windows(l+.09,r-.09,y+.24,y+3.55,.12,2,'#253841')
      box(l,r,y,y+.22,.13,d,limestone)
      box(l,r,y+.22,y+1.66,d-.18,d,white,21)
      for(const u of [l,r-.1])box(u,u+.1,y,y+1.66,.12,d,limestone)
      box(l,r,y+1.66,y+1.71,.94,d+.02,frame)
      if(f===h.floors-1)box(l-.08,r+.08,y+2.7,y+2.95,.12,d+.19,white,21)
      continue
    }
    if(h.id==='asan'&&i===asanSide.slot){
      // Both edges of the tall slot in B05 land on the north facet.
      windows(2.29,3.83,y,y+3.85,.08,2,'#1f3943','#314453',.24)
      for(const u of [2.13,3.83])box(u,u+.16,y,y+3.85,.1,.5,limestone,21)
      continue
    }
    if(round){
      // The ribbon stops short of the slot, leaving a solid stone return.
      if(i===11)continue
      const l=i===6?.35:0,r=i===9?w-.39:i===16?w-.35:w
      const bottom=y+(i===9?1.69:1.3)
      windows(l,r,bottom,y+3.06,.06,2,'#344f59','#768087',.37)
      box(l,r,y+3.06,y+3.18,.02,.23,'#b8b5ab')
      box(l,r,bottom-.09,bottom,.02,.23,'#a7a5a2')
      if(i===9||i===12||i===16){
        const a=i===12?l:r-.89
        face(a,a+.89,bottom-.06,bottom+.56,.12,'#83847b')
        for(let j=0;j<6;j++)face(a,a+.89,bottom+j*.09,bottom+.035+j*.09,.14,'#bcbab0')
      }
      if(i===6||i===16)face(i===6?.04:w-.34,i===6?.34:w-.04,y,y+3.85,.12,'#233945')
      continue
    }
    for(let j=0;j<n;j++){
      const u=(j+.5)*w/n
      const s=basic?.99:.65
      if(w<2*s+.3)continue
      windows(u-s,u+s,y+.92,y+2.61,.04,2,'#40545d','#a2a7a4',.94)
      face(u-s-.08,u+s+.08,y+2.61,y+2.76,.07,shadow)
    }
  }
  if(h.id==='asan'&&i===asanSide.court){
    // Service strip at the dead end of the north court.
    box(0,w,35.18,35.54,.02,1.66,'#47605b')
    for(let i=1;i<=7;i++)box(0,w,35.1,35.19,.18*i,.18*i+.036,'#85897c')
    for(const u of compressors){
      box(u-.6,u+.6,32.64,34.23,.18,1.21,'#c5c2b7',20,true)
      for(let n=0;n<7;n++)face(u-.47,u+.47,33.36+n*.1,33.414+n*.1,1.24,frame)
    }
  }
}
function asan(k:Kit){
  const {length:w,face,windows,box,lobby}=k
  face(0,45,26,56,0,limestone,21)
  face(64.2,w,26,56,0,limestone,21)
  face(45,64.2,39.3,56,0,limestone,21)
  face(45,64.2,28,39.4,-1.6,shadow,21)
  for(const x of [45,64.2])box(x-.14,x+.14,31.7,39.12,-1.61,.3,limestone,21,true)
  k.flat(45,64.2,-1.6,0,portico.soffit,shadow,20,true)
  k.flat(45,64.2,-1.6,.07,33.66,'#bcb8b1')
  windows(.55,w,44.56,55.77,.1,54,'#324e64','#253e58',.48)
  for(let j=0;j<=27;j++){
    const u=.55+2.882*j
    box(u-.086,u+.086,44.49,56,.12,.4,'#bac3c4')
  }
  for(const y of [44.49,47.76,51.73,55.74])face(.4,w,y,y+.13,.19,frame)
  // Stone piers lie between the windows. The portal interrupts the two
  // lower rows, while the third row continues over the recessed glazing.
  for(let j=-15;j<=6;j++){
    const x=55.28+j*3.46
    const bay=(bottom:number,top:number)=>{
      windows(x-.88,x+.88,bottom,top,.08,2,glass,'#333d45',.48)
      face(x-.88,x+.88,top-.39,top-.34,.13,frame)
      face(x-1,x+1,bottom-.13,bottom,.175,white)
    }
    if(x<44.8||x>64.2){
      bay(33.47,35.38)
      bay(37.76,39.12)
      face(x-.92,x+.92,35.75,37.49,.09,'#c6c4bb',21)
      for(let i=0;i<12;i++)face(x-.92,x+.92,35.8+i*.14,35.817+i*.14,.115,'#a6a69d')
    }
    bay(41.06,43.08)
    const u=x-1.73
    box(u-.78,u+.78,u>44?39.86:29,43.85,.03,.41,'#c7c4b8',21,false,8.64)
  }
  for(const y of [39.38,43.42])box(0,w,y,y+.43,.02,.53,white,21)
  for(const [l,r] of [[0,45],[64.2,w]])box(l,r,35.6,36,.02,.53,white,21)
  box(.3,w,44.25,44.52,.02,.52,limestone,21)
  windows(45,64.2,32.72,39.48,-1.46,14,'#1b2f38','#283339',.72)
  lobby(55,6,33.68,-1.38)
  box(44,65.1,portico.soffit,39.92,0,.94,white,21)
  const {front,back,half,soffit}=portico
  for(const u of portico.centres){
    box(u-half,u+half,31.7,soffit,back,front,limestone,21,true,u===64.2?8.64:0)
    for(let y=34;y<soffit;y+=u===64.2?.32:.71){
      for(const side of [-1,1]){
        const x=u+side*(half+.005)
        const l=side<0?back:front,r=side<0?front:back
        k.batch.quad(k.p(x,y,l),k.p(x,y,r),k.p(x,y+.022,r),k.p(x,y+.022,l),
          tint('#92928e'),[science.dx*side,0,science.dz*side],20)
      }
      if(u!==64.2)face(u-half,u+half,y,y+.024,front+.012,'#92928e')
    }
  }
  for(const u of [67.39,70.85,74.31,77.77]){
    box(u-.76,u+.76,32.2,39.28,.03,.455,'#c7c4b8',21,false,8.64)
  }
  box(66.16,67.32,31.9,35,.55,2.02,'#78756b',21)
  // Faceted bronze bust, with a flared shoulder and separate neck.
  const levels=[[35,.48,.24],[35.28,.54,.26],[35.42,.18,.15],[35.52,.14,.12],[35.59,.19,.18],[35.87,.2,.21],[35.98,.14,.15],[36.02,.05,.06]]
  for(let i=1;i<levels.length;i++)for(let j=0;j<10;j++){
    const point=(m:number,n:number)=>{
      const [height,w,d]=levels[m],angle=n*Math.PI/5
      return k.p(66.74+w*Math.sin(angle),height,1.47+d*Math.cos(angle))
    }
    const angle=(j+.5)*Math.PI/5
    k.batch.quad(point(i-1,j),point(i-1,j+1),point(i,j+1),point(i,j),tint(i===7?'#364c46':'#516a5b'),
      [Math.sin(angle+.52),0,Math.cos(angle+.52)],20)
  }
  box(71.7,75.1,31.9,33.82,.5,2.4,'#787773',21)
  sign(k,'아산이학관',73.4,33.55,2.42,.24,.31,white)
  for(let u=45.5;u<64.2;u+=1.4)face(u,u+.056,33.65,38.93,-1.397,'#344649')
  box(76.28,77.72,32.4,33.42,0,1,'#bcbebb')
  for(let i=0;i<7;i++)face(76.5,77.5,32.6+i*.09,32.64+i*.09,1.03,frame)
}
function industry(k:Kit,i:number){
  const {length:w,face,windows,box}=k
  face(0,w,28,63.38,-.08,'#435767',21)
  for(let j=0;j<7;j++){
    const y=36.29+j*3.86
    windows(0,w,y,y+3.84,.07,Math.round(w/1.31),'#263e56','#293b48',.61)
    if(i===1&&j>0){
      for(let l=.6;l<w-1.4;l+=3.9){
        face(l,l+1.22,y+2.22,y+2.61,.16,'#162a36')
        face(l+.04,l+1.18,y+2.27,y+2.56,.17,'#4d6266')
      }
      for(let l=0;l<w;l+=3.9)face(l,l+.092,y,y+3.8,.172,'#b0b6b9')
    }
    face(0,w,y+3.04,y+3.21,.11,frame)
    const fin=j===1?3.19:3.51
    box(-.16,w+.16,y+fin,y+fin+.14,.11,.89,'#82939b')
    for(let x=0;x<w;x+=1.52)flatFin(k,x,y+fin)
  }
  for(let x=0;x<=w;x+=w/(i%2?5:2))box(x-.16,x+.16,36.29,63.31,.12,.38,'#7e949e')
  if(i!==1)return
  // Narrow transoms below the opening sashes on the entrance elevation.
  for(let j=0;j<7;j++){
    const y=36.29+j*3.86
    for(const h of [1.28,2.2])face(0,w,y+h,y+h+.049,.18,'#253645')
  }
  const {u,front,half,canopy,soffit}=entryHall
  const jamb='#365458',sill=36.29,head=sill+2.06,lintel=head+.32
  // B09, looking down: fixed light, paired leaves, central light, paired leaves, fixed light.
  const bay=2*half/7
  for(let i=0;i<7;i++){
    const x=u-half+i*bay
    face(x,x+bay,sill,head,front-.19,'#182b33',22,1.92)
    face(x,x+bay,sill+.95,sill+1.04,front-.074,'#737777')
  }
  windows(u-half,u+half,lintel,soffit,front-.32,7,'#283a3d',frame,.96)
  for(const side of [-1,1]){
    const x=u+half*side
    box(x-.09,x+.09,sill,soffit,.3,front-.18,'#273a42',22,true)
    for(const d of [.37,1.54,front-.13])box(x-.14,x+.14,sill,soffit,d,d+.07,jamb,20,true)
    // Stone returns behind the door frame terminate against the curtain wall.
    box(x-.18,x+.18,sill,soffit,.25,.84,'#75695f')
    const post=u+side*1.78
    box(post-.22,post+.22,soffit+.61,40.16,.41,1.51,'#4e5551')
  }
  for(let j=0;j<=7;j++){
    const x=u-half+j*bay
    box(x-.046,x+.046,sill,head,front-.21,front-.065,jamb)
  }
  box(u-half-.055,u+half+.055,head,lintel,front-.31,front,jamb,20,true)
  face(u-half,u+half,sill,sill+.13,front-.05,jamb)
  for(const x of [u-1.5*bay,u+1.5*bay]){
    face(x-.77,x+.77,sill+.955,sill+1.035,front-.04,'#802d44')
    for(let i=-3;i<=3;i++)face(x+i*.18-.046,x+i*.18+.046,sill+.98,sill+1.01,front-.03,'#d2c6b6')
    for(const side of [-1,1])for(let j=0;j<8;j++){
      const offset=(i:number)=>side*(.044+.092*Math.sin(i*Math.PI/8))
      const at=(i:number,w:number)=>k.p(x+offset(i)+w,sill+.55+i*.074,front+.01)
      k.batch.quad(at(j,-.016),at(j,.016),at(j+1,.016),at(j+1,-.016),tint('#d4d3c2'),[-tech.dz,0,tech.dx],20)
    }
  }
  face(u+1.92,u+2.12,head-.24,head-.06,front-.025,'#a44535')
  face(u+1.954,u+2.086,head-.17,head-.13,front-.018,white)
  for(let x=u-7.6;x<u+7.6;x+=2.16)box(x,x+.16,soffit+.59,40.13,.32,canopy-.82,'#33434e')
  box(u-7.8,u+7.8,soffit,soffit+.61,.19,canopy,'#425e61')
  for(const x of [u-5.62,u-2.03,u+2.07,u+5.62])face(x,x+.02,soffit,soffit+.61,canopy+.013,'#29393b')
  face(u-7.8,u+7.8,soffit+.552,soffit+.58,canopy+.014,'#849a9c')
  face(u-7.8,u+7.8,soffit,soffit+.042,canopy+.014,'#29393b')
  sign(k,'産學館',u-.12,soffit+.244,canopy+.032,.448,1.76,'#e8c16d')
  for(let x=u-7.4;x<=u+7.4;x+=1.24){
    box(x,x+.045,soffit-.043,soffit-.004,.22,canopy-.08,'#44575a')
    for(const d of [3.48,5.51])k.flat(x+.5,x+.65,d,d+.15,soffit-.033,white,14,true)
  }
  for(const d of [3.22,4.59,5.97])box(u-7.65,u+7.65,soffit-.049,soffit-.015,d,d+.045,'#25383d')
}
function flatFin(k:Kit,x:number,y:number){
  k.flat(x,x+.05,.14,.85,y-.11,shadow)
}

export function drawHalls(c:ScienceContext){
  for(const h of halls){
    const ring=h.ring,top=roofTop(h)
    const pts:Vector2[]=[]
    for(let j=0;j<ring.length;j+=2){
      const i=j/2,a=edge(ring,i),k=kit(c,a)
      pts.push(new Vector2(a.x,a.z))
      if(h.id==='hana'||h.id==='health')hana(k,h,i)
      else if(h.id==='medi')med(k,i)
      else if(h.id==='industry')industry(k,i)
      else if(h.id==='asan'&&!i)asan(k)
      else if(h.id==='asan'&&i===1)k.face(0,a.length,26,56,0,limestone,21)
      else if(h.id==='asan'&&i===2)asanReturn(k)
      else rear(k,h,i)
      if(h.id==='asan'){
        k.pier(-.04,a.length+.04,55.8,top-.14,-.2,.21,limestone,21)
        k.box(-.06,a.length+.06,top-.14,top,-.21,.25,white,21)
      }else k.box(-.04,a.length+.04,top-.68,top,-.2,.28,limestone,21,true)
    }
    const batch=c.tile(ring[0],ring[1])
    const p=(i:number):V=>[pts[i].x,top-.12,pts[i].y]
    for(const [i,j,k] of ShapeUtils.triangulateShape(pts,[]))batch.tri(p(i),p(k),p(j),tint(h.id==='basic'?'#70877a':'#989d97'),[0,1,0],20)
    if(h.id==='hana'){
      const greenhouse=kit(c,edge(ring,4))
      greenhouse.box(23,48,54.45,62,-8,.46,'#aabfc4',22,true)
      for(let j=23;j<=48;j++)greenhouse.box(j,j+.08,54.45,62,.46,.56,white)
      for(const y of [55,57,59,61])greenhouse.face(23,48,y,y+.13,.62,white)
    }
    roofPlant(c,h.id,ring,top-.12)
  }
  for(const [a,u,v,w] of posts){
    const k=kit(c,a)
    if(a===tech){
      tube(k.batch,k.p(u,36.29,v),k.p(u,entryHall.soffit,v),w,tint('#426165'),w,16)
      tube(k.batch,k.p(u,36.29,v),k.p(u,36.36,v),w+.02,tint('#35494c'),w+.02,16)
    }else k.box(u-w,u+w,39,northBeam,v-w,v+w,limestone,21,true)
  }
  for(const {a,u,w,n,run,top,landing,rise} of stairs){
    const k=kit(c,a),ground=top-n*rise
    k.box(u-w,u+w,ground-.55,top,0,landing,a===tech?'#958f89':limestone)
    if(a===tech){
      for(let x=u-w+.74;x<u+w;x+=.74)k.flat(x,x+.014,0,landing,top+.006,'#645f5b')
      for(let d=.68;d<landing;d+=.68)k.flat(u-w,u+w,d,d+.014,top+.006,'#645f5b')
    }
    for(let i=0;i<n;i++){
      const y=top-rise*i,d=landing+i*run,f=d+run
      if(a!==lab){
        k.box(u-w,u+w,ground-.55,y,d,f,'#c5bcb1')
        continue
      }
      // The side walls enclose the flight. Expose just the seven tread
      // surfaces, their shaded risers and the light projecting edges.
      k.flat(u-w,u+w,d,f-.04,y,'#b3a89c')
      k.flat(u-w,u+w,f-.04,f,y,'#d5c7b8')
      k.face(u-w,u+w,y-.036,y,f,'#cabdac')
      k.face(u-w,u+w,y-rise,y-.036,f,'#796e62')
    }
  }
}
