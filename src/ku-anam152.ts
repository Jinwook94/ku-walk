import type { Material } from 'three'
import type { RowKit } from './ku-anam138'

export function drawValuePlace(kit:RowKit,glass:Material){
  const {box,surface,gradient,lettering,paint,slate,dark,silver,random}=kit
  const paintCurtain=paint('#96c3b6'),shadowCurtain=paint('#79aa9c')
  const trim=paint('#ded9cf'),brick=paint('#75453e')
  // The stair drum projects into the lane above the GS25 canopy.
  const drum=surface(-39.29,0,9.54,4.47,12.4,c=>{
    c.fillStyle='#745856';c.fillRect(0,0,4.47,12.4)
    for(let j=0;j<160;j++)for(let i=-1;i<20;i++){
      c.fillStyle=['#6f423c','#70463e','#64413d','#774741'][Math.floor(random()*4)]
      c.fillRect((i+.5*(j%2))*.233,j*.078,.225,.07)
    }
    for(const y of [10.82,7.62]){
      c.fillStyle='#332d2a';c.beginPath();c.arc(2.56,y,.433,0,2*Math.PI);c.fill()
      c.fillStyle='#535353';c.beginPath();c.arc(2.56,y,.361,0,2*Math.PI);c.fill()
      c.fillStyle='#221f20';c.fillRect(2.54,y-.37,.04,.74);c.fillRect(2.19,y-.02,.74,.04)
    }
    const shade=c.createLinearGradient(0,0,4.47,0)
    shade.addColorStop(0,'#130e0b99');shade.addColorStop(.47,'#ffffff0d');shade.addColorStop(1,'#12090888')
    c.fillStyle=shade;c.fillRect(0,0,4.47,12.4)
  },1,36)
  const pos=drum.geometry.attributes.position
  for(let i=0;i<pos.count;i++){
    const t=pos.getX(i)*Math.PI/4.47
    pos.setXYZ(i,1.42*Math.sin(t),pos.getY(i),1.42*Math.cos(t)-.49)
  }
  drum.geometry.computeVertexNormals()
  kit.round(brick,-39.29,.49,15.7,1.414,.12)
  box(brick,-37.81,-.24,9.49,.21,.51,12.31)
  // Stepped wing behind the copy shop. Its balcony clears the low parapet.
  box(brick,-31.07,5.39,6.79,4.12,3.14,5.39)
  box(slate,-31.07,5.39,9.54,4.27,3.21,.13)
  for(const y of [5.52,8.19]){
    box(trim,-31.79,3.76,y,1.73,.19,1.77)
    box(dark,-31.79,3.63,y,1.49,.11,1.49)
    box(glass,-31.79,3.56,y,1.46,.027,1.45)
    box(trim,-31.79,3.52,y,.055,.067,1.49)
  }
  box(trim,-31.79,3.41,4.69,2.06,.94,.125)
  for(let j=0;j<4;j++)box(slate,-31.79,2.96,4.84+j*.19,2.06,.046,.036)
  for(const u of [-32.78,-30.8])box(slate,u,2.96,5.08,.061,.064,.69)
  // Cream stone reveals and recessed pleats behind the second-floor glass.
  const x=-35.53
  box(trim,x,-.17,6.39,4.42,.235,6.05)
  for(let i=0;i<40;i++){
    box(i%2?paintCurtain:shadowCurtain,x-1.88+i*.096,-.311,4.65,.097,.05,2.39)
  }
  box(glass,x,-.351,4.65,3.87,.023,2.39)
  box(slate,x,-.38,4.65,.071,.068,2.39)
  for(const u of [x-1.94,x+1.94])box(trim,u,-.32,4.65,.131,.2,2.53)
  box(dark,x,-.31,8.04,3.93,.075,2.31)
  box(glass,x,-.36,8.04,3.91,.02,2.31)
  for(const offset of [-1.95,.02,.81,1.95])box(silver,x+offset,-.39,8.04,.055,.078,2.34)
  for(const y of [6.87,9.19])box(trim,x,-.34,y,4.44,.195,.11)
  surface(x,-.41,9.66,4.4,.76,c=>lettering(c,'VALUE PLACE',2.2,.4,.65,4.29,'#dfdfdc'),.99)
  for(const u of [x-.89,x+.89]){
    box(trim,u,-.19,11.54,1.64,.31,2.86)
    box(glass,u,-.38,11.29,1.33,.045,2.03)
    box(trim,u,-.43,11.29,.048,.071,2.03)
    surface(u,-.388,12.53,1.39,.43,c=>{
      c.fillStyle='#2b3238';c.beginPath();c.ellipse(.695,.43,.69,.41,0,Math.PI,2*Math.PI);c.fill()
      c.strokeStyle='#958a7b';c.lineWidth=.032
      for(const t of [-.78,0,.78]){
        c.beginPath();c.moveTo(.695,.43);c.lineTo(.695+Math.sin(t)*.69,.43-.41*Math.cos(t));c.stroke()
      }
    },.99)
  }
  surface(x,-.415,6.337,4.42,.81,c=>{
    gradient(c,4.42,.81,'#e0e0e2','#c4bdb3')
    lettering(c,'WU',.566,.404,.383,.74,'#863132')
    lettering(c,'WOORIMOBILE',3.095,.408,.391,2.49,'#194783')
    for(const [i,color] of ['#863132','#194783'].entries()){
      c.fillStyle=color;c.beginPath();c.arc(.154+i*1.482,.381,.146,0,Math.PI*2);c.fill()
      c.fillStyle='#f6efe3';c.beginPath();c.arc(.154+i*1.482,.391,.093,0,Math.PI*2);c.fill()
    }
    c.fillStyle='#743336';c.fillRect(3.42,.63,.87,.126)
  })
  box(trim,-38.23,-1.01,8.04,.29,.68,3.22)
  surface(-38.23,-1.362,8.04,.294,3.22,c=>{
    gradient(c,.294,3.22,'#fff7bc','#b79254')
    lettering(c,'6F',.147,.24,.207,.264,'#842828')
    Array.from('노래연습장').forEach((char,i)=>lettering(c,char,.147,.711+i*.412,.271,.27,'#30281f'))
  })
  box(dark,-40.15,-.113,1.1,.78,.29,2.2)
  surface(-40.15,-.267,1.1,.75,2.15,c=>{
    gradient(c,.75,2.15,'#3d6a9a','#1d2e49')
    lettering(c,'ATM',.375,.19,.19,.66,'#f1f2ef')
    c.fillStyle='#959692';c.fillRect(.065,.39,.62,1.6)
    c.fillStyle='#182029';c.fillRect(.147,.52,.46,.382);c.fillRect(.19,1.22,.38,.063)
  })
  // Return along Anam-ro 22-gil, visible from the crossing.
  for(const y of [4.73,8.02,11.39])for(const d of [3.14,6.68,10.22]){
    box(trim,-40.68,d,y,.15,2.44,1.95)
    box(dark,-40.77,d,y,.045,2.23,1.72)
    box(glass,-40.81,d,y,.02,2.21,1.69)
    for(const s of [-.55,.55])box(silver,-40.83,d+s,y,.055,.054,1.74)
    box(trim,-40.81,d,y-.94,.31,2.53,.089)
  }
}

export function drawPrintSign(kit:RowKit,a:number,b:number,closed:boolean){
  const {surface,box,lettering,gradient,dark,slate,silver}=kit
  const x=(a+b)/2,w=b-a-.41
  const edge=closed?'#517155':'#386585'
  box(dark,x,-.15,3.15,b-a,.2,1.51)
  for(let u=a+.08;u<b;u+=.34)box(slate,u,-.257,3.15,.027,.042,1.51)
  surface(x,-.307,3.06,w,.99,c=>{
    c.beginPath()
    c.moveTo(.22,0);c.lineTo(w-.22,0);c.lineTo(w,.21);c.lineTo(w,.72)
    c.lineTo(w-.22,.93);c.lineTo(.22,.93);c.lineTo(0,.72);c.lineTo(0,.21);c.closePath()
    c.clip()
    gradient(c,w,.94,'#c7b78d','#f2ebc8')
    c.strokeStyle=edge;c.lineWidth=.127;c.stroke()
    lettering(c,closed?'대 일 문 구':'고명문화사',w/2,.48,.487,w*.75,closed?'#a44f37':'#1c3983')
    c.fillStyle=edge;c.fillRect(w*.21,.775,w*.58,.16)
    lettering(c,closed?'문구용품 · 사무용품':'복사 · 제본',w/2,.847,.095,w*.54,'#f4f3de')
  },.999)
  if(closed){
    // Rightmost bay is a recessed passage beside the paired shutters.
    box(dark,b-.52,-.177,1.18,.98,.2,2.36)
    box(slate,b-.48,-.3,1.12,.69,.08,1.89)
    for(const u of [a+.12,x-.47,b-1.04])box(silver,u,-.14,1.21,.255,.21,2.42)
  }
}

export function drawAnamRoadSign({surface,lettering,box,silver}:RowKit){
  box(silver,-27.3,-4.97,4.04,1.7,.1,.32)
  surface(-27.3,-5.04,4.04,2.21,.95,c=>{
    c.beginPath()
    c.moveTo(0,.475);c.lineTo(.23,0);c.lineTo(1.98,0);c.lineTo(2.21,.475)
    c.lineTo(1.98,.95);c.lineTo(.23,.95);c.closePath()
    c.clip()
    c.fillStyle='#184592';c.fillRect(0,0,2.21,.95)
    c.strokeStyle='#eeeef4';c.lineWidth=.103;c.stroke()
    lettering(c,'안암로',1.105,.275,.27,.87,'#fff')
    lettering(c,'Anam-ro',1.105,.56,.16,.82,'#fff')
    lettering(c,'安岩路 | アナムロ',1.105,.783,.104,.91,'#eeeef4')
    lettering(c,'152',.405,.486,.212,.37,'#fff')
    lettering(c,'148',1.805,.486,.212,.37,'#fff')
  },.999)
}
