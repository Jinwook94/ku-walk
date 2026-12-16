import { goraeRight } from './ku-gorae-layout'
import type { Material } from 'three'
import type { RowKit } from './ku-anam138'
import type { roadUnits } from './ku-anam-station-road-layout'

type Unit=typeof roadUnits[number]

// Two different parapet heights above one continuous billiards hall.
export function drawHall(kit:RowKit,opaque:Material,a:number,b:number,h:number){
  const {box,paint,surface,lettering,silver,grey,slate,ivory,dark}=kit
  const left=b===goraeRight,n=left?4:6,w=b-a,step=(w-.48)/n
  const steel=paint('#a4abb4'),trim=paint('#d5d3c9')
  box(trim,(a+b)/2,-.084,4.84,w,.047,2.86)
  for(let j=0;j<=n;j++){
    const x=a+.24+j*step
    box(grey,x,-.117,4.87,.013,.03,2.92)
    if(j===n)break
    const u=x+step/2,p=step*.68
    for(const y of left?[4.71,8.02]:[4.71]){
      const t=y>6?1.42:1.69
      box(silver,u,-.128,y,p+.145,.12,t+.137)
      box(opaque,u,-.207,y,p,.05,t)
      box(trim,u,-.254,y-t*.194,p+.063,.065,.075)
      box(trim,u,-.254,y-t*.35,.045,.065,t*.31)
      box(trim,u,-.252,y-t/2,p+.168,.135,.065)
      if(y>6)continue
      surface(u,-.27,y+.186,.605,.605,c=>{
        c.fillStyle='#ebe3cf';c.beginPath();c.arc(.302,.302,.301,0,Math.PI*2);c.fill()
        c.fillStyle=j%2?'#234a93':'#9e2f43';c.beginPath();c.arc(.302,.302,.277,0,Math.PI*2);c.fill()
      },.98)
    }
  }
  for(let y=6.08;y<h;y+=.86)box(grey,(a+b)/2,-.103,y,w,.036,.027)
  for(let x=a+.46;x<b;x+=1.12)box(grey,x,-.105,(h+6.1)/2,.023,.04,h-6.1)
  for(const u of [a+.105,b-.105])box(steel,u,-.164,(h+3.31)/2,.205,.21,h-3.31)
  if(left){
    box(steel,(a+b)/2,-.18,h-.49,w+.08,.414,.96)
    for(let j=0;j<=5;j++)box(slate,a+w*j/5,-.396,h-.49,.016,.034,.96)
    // Two-sided projecting pork cutlet sign.
    box(ivory,b-.19,-.63,5.32,.219,1.11,3.51)
    for(const s of [-1,1]){
      const blade=surface(b-.19+s*.114,-.63,5.32,1.107,3.48,c=>{
        c.fillStyle='#deded9';c.fillRect(0,0,1.11,3.48)
        c.fillStyle='#20335e';c.fillRect(0,0,1.11,.714)
        lettering(c,'돈까스',.554,.36,.287,1.01,'#fff')
        Array.from('고래돈까스').forEach((ch,i)=>lettering(c,ch,.554,1.12+i*.48,.39,.82,'#202531'))
      })
      blade.rotation.y=s*Math.PI/2
    }
    return
  }
  const cx=a+w*.501
  box(dark,cx,-.24,6.152,5.39,.152,.22)
  surface(cx,-.332,6.163,5.41,.658,c=>{
    lettering(c,'학사당구장',1.963,.35,.565,2.933,'#eac64d')
    for(const [j,color] of ['#1a56bc','#ae2735','#236d43'].entries()){
      const u=3.601+j*.462
      const g=c.createRadialGradient(u-.067,.24,.011,u,.334,.228)
      g.addColorStop(0,'#fff');g.addColorStop(.25,color);g.addColorStop(1,'#18202c')
      c.fillStyle=g;c.beginPath();c.arc(u,.334,.228,0,Math.PI*2);c.fill()
    }
    c.fillStyle='#812938';c.fillRect(4.84,.169,.452,.327)
    lettering(c,'2F',5.066,.338,.233,.411,'#fff')
  },.998)
  for(const [u,y] of [[a+2.13,3.76],[a+2.97,3.94]]){
    box(trim,u,-.363,y,.859,.497,.694)
    surface(u,-.618,y,.786,.627,c=>{
      c.fillStyle='#555960';c.beginPath();c.arc(.316,.311,.279,0,Math.PI*2);c.fill()
      c.strokeStyle='#acadb1';c.lineWidth=.012
      for(let j=1;j<10;j++){
        c.beginPath();c.arc(.316,.311,.029*j,0,Math.PI*2);c.stroke()
      }
      for(let i=0;i<10;i++){
        c.beginPath();c.moveTo(.316,.311);c.lineTo(.316+.279*Math.cos(.628*i),.311+.279*Math.sin(.628*i));c.stroke()
      }
    },.998)
  }
  for(const u of [b-.41,b-.048])box(slate,u,-.266,6.66,.041,.055,5.89)
  for(let j=0;j<18;j++)box(slate,b-.229,-.28,3.91+j*.323,.402,.06,.029)
  box(trim,b-.04,-.698,5.405,.175,1.218,3.57)
  for(const s of [-1,1]){
    const blade=surface(b-.04+s*.093,-.698,5.405,1.213,3.57,c=>{
      c.fillStyle='#e4e2dd';c.fillRect(0,0,1.213,3.57)
      lettering(c,'학 사',.602,.36,.38,1.11,'#282833')
      for(let j=0;j<3;j++){
        c.fillStyle=j%2?'#284583':'#9a2332';c.beginPath();c.arc(.607,.989+j*.827,.346,0,2*Math.PI);c.fill()
      }
      lettering(c,'당구장',.608,3.217,.322,1.072,'#282833')
    })
    blade.rotation.y=s*Math.PI/2
  }
}

export function draw154Front(kit:RowKit,{a,b,title,door}:Unit){
  const {box,paint,surface,lettering,gradient,grey,ivory,silver,dark,slate,random}=kit
  const w=b-a,x=(a+b)/2
  const cutlet=title==='고래돈까스',office=title==='호박부동산'
  box(slate,x,-.146,2.946,w,.201,1.053)
  surface(x,-.257,2.946,w-.023,1.04,c=>{
    if(office){
      gradient(c,w,1.04,'#c66752','#ae4737')
      c.fillStyle='#314569';c.fillRect(.215,.38,.421,.362)
      c.strokeStyle='#fff';c.lineWidth=.039;c.beginPath()
      c.moveTo(.152,.433);c.lineTo(.427,.214);c.lineTo(.707,.433);c.stroke()
      for(let j=0;j<4;j++){
        c.fillStyle='#ddd';c.fillRect(.359+(j%2)*.086,.459+Math.floor(j/2)*.086,.056,.056)
      }
      lettering(c,title,1.691,.533,.433,1.948,'#edf1ed')
      c.fillStyle='#32599b';c.fillRect(2.709,.274,.757,.464)
      lettering(c,'중개사무소',3.085,.403,.125,.69,'#fff')
      lettering(c,'924-9600',3.085,.602,.14,.71,'#eef1fe')
    }else if(cutlet){
      gradient(c,w,1.04,'#252528','#413d3d')
      for(let j=0;j<w;j+=.114){c.fillStyle='#201f2466';c.fillRect(j,0,.019,1.04)}
      for(const u of [1.02,4.531]){c.fillStyle='#d2ac41';c.fillRect(u,.44,1.24,.207)}
      lettering(c,'PORK CUTLET',1.64,.545,.177,1.164,'#24252a')
      lettering(c,title,3.399,.539,.475,2.153,'#eaeaf0')
      lettering(c,'고대점 953-6592',5.151,.544,.131,1.164,'#292327')
    }else{
      gradient(c,w,1.04,'#9c9482','#c5bda6')
      c.fillStyle='#312f3199'
      for(let j=0;j<w;j+=.056)c.fillRect(j,0,.012,1.04)
      for(let j=0;j<1.04;j+=.056)c.fillRect(0,j,w,.012)
      c.fillStyle='#29282a'
      for(let j=.106;j<w;j+=1.785)c.fillRect(j,0,.067,1.04)
      c.fillRect(w*.318,.44,w*.547,.203)
      lettering(c,'투 투 식 당',w*.644,.575,.48,2.336,'#f2d7b7')
      lettering(c,'투 투 식 당',w*.644,.568,.461,2.326,'#ad4d35')
      c.strokeStyle='#ffdcb9';c.lineWidth=.019;c.fillStyle='#b75b43'
      c.fillRect(2.931,.423,.558,.261)
      for(const y of [.667,.419]){
        c.beginPath();c.ellipse(3.21,y,.298,.085,0,0,2*Math.PI);c.fill();c.stroke()
      }
      c.beginPath();c.moveTo(3.28,.43);c.lineTo(3.446,.222);c.stroke()
    }
  })
  if(office){
    surface((a+door-.64)/2,-.079,.588,door-.64-a-.081,.714,c=>{
      const width=door-.64-a-.081
      gradient(c,width,.714,'#ddb530','#c79c22')
      lettering(c,'924-9600',width/2,.375,.359,width*.86,'#191926')
    })
    return
  }
  const shade=cutlet?dark:grey
  kit.f.box(shade,x,2.373,.692,1.037,.038,w-.086,-Math.PI/2,-.14)
  box(shade,x,-1.195,2.212,w-.081,.039,.186)
  box(silver,x,-1.223,2.312,w-.057,.038,.029)
  if(cutlet){
    const width=door-.64-a-.294
    box(paint("#a06f59"),a+3.29,-.094,1.205,.449,.225,2.41)
    surface(a+width/2+.127,-.221,1.33,width,.466,c=>{
      lettering(c,'고래돈까스 고대점',width*.31,.19,.128,width*.51,'#faf5df')
      lettering(c,'고래돈까스',width*.847,.19,.131,width*.241,'#f3efe3')
    },.92)
    box(dark,a+3.29,-.249,.571,.447,.064,1.032)
    surface(a+3.29,-.291,.576,.399,.931,c=>{
      lettering(c,'MENU',.2,.093,.075,.372,'#fff')
      for(let j=0;j<13;j++){c.fillStyle='#d1cba3';c.fillRect(.032,.18+j*.054,.326-random()*.086,.012)}
    },.96)
    return
  }
  for(let u=a+.35;u<door-.84;u+=.508)box(dark,u,-.074,1.176,.063,.087,2.34)
  const start=door+.645,span=b-start-.13
  box(ivory,start+span/2,-.104,1.202,span,.19,2.414)
  box(dark,b-.339,-.218,1.93,.411,.06,.27)
  surface(b-.339,-.257,1.93,.398,.247,c=>lettering(c,'154',.199,.136,.169,.373,'#fff'),.999)
  const u=start+1.038
  box(slate,u,-.228,1.176,2.02,.082,.554)
  for(let i=0;i<5;i++)box(silver,u-1+i*.5,-.284,1.176,.046,.063,.551)
  for(const y of [.892,1.461])box(silver,u,-.272,y,2.09,.102,.056)
  for(const upper of [true,false]){
    const n=upper?5:4,h=upper?.504:.801
    surface(u,-.232,upper?1.782:.476,2.054,h,c=>{
      gradient(c,2.054,h,'#f7f0df','#d7d4c8')
      for(let j=0;j<n;j++){
        const x=(j+.5)*2.054/n,y=h*.43,r=upper?.152:.184
        c.fillStyle='#ce8265';c.fillRect(x-r-.025,y-r-.026,2*r+.05,2*r+.05)
        for(const [radius,color] of [[r,'#fff3e8'],[r*.84,'#804227']] as const){
          c.fillStyle=color;c.beginPath();c.arc(x,y,radius,0,Math.PI*2);c.fill()
        }
        for(let k=0;k<65;k++){
          const t=random()*6.28,l=Math.sqrt(random())*r*.762
          c.fillStyle=['#d19053','#9c472e','#edc079','#729043','#f6d9a6'][(k+j*2)%5]
          c.beginPath();c.arc(x+Math.sin(t)*l,y+Math.cos(t)*l,.018,0,Math.PI*2);c.fill()
        }
        c.fillStyle='#604537';c.fillRect(x-.089,y+r+.064,.178,.017)
      }
    })
  }
}
