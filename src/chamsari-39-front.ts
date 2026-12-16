import type {RowKit} from './ku-anam138'
import {floor39} from './chamsari-39-layout'

const y=floor39(0)
const diagonal=3.48*Math.SQRT2

function upstairs(k:RowKit,w:number,side:'west'|'cut'|'south'){
  const {box,dark,grey,wall,silver,surface,gradient,lettering}=k
  const rose=k.paint('#b2877b'),blue=k.paint('#78959d'),glass=k.paint('#365263',.61)
  const west=side==='west',south=side==='south'
  for(let n=1;n<=4;n++){
    const b=floor39(n),low=n===1?.557:.956,high=n===1?2.759:2.536
    const windows=west?[[.483,2.52],[3.136,w-.473]]:south?[[.787,w-.726]]:[[.293,w-.283]]
    box(rose,w/2,.083,b+low/2,w,.166,low)
    box(rose,w/2,.083,b+(high+3.28)/2,w,.166,3.28-high)
    let x=0
    for(const [l,r] of [...windows,[w,w]]){
      box(rose,(x+l)/2,.083,b+(low+high)/2,l-x,.166,high-low)
      x=r
    }
    surface(w/2,-.008,b+1.64,w,3.28,c=>{
      gradient(c,w,3.29,west?'#886766':'#c49a89',west?'#775558':'#ad8277')
      c.fillStyle='#483b3b91'
      for(let j=0;j<w;j+=.105)c.fillRect(j,0,.006,3.28)
      for(let j=0;j<3.28;j+=.106)c.fillRect(0,j,w,.006)
      c.fillStyle='#f9e5d455'
      for(let j=0;j<w;j+=.105)c.fillRect(j+.006,0,.003,3.28)
      for(const [l,r] of windows)c.clearRect(l,3.28-high,r-l,high-low)
    },.998,1,135)
    for(const [l,r] of windows){
      const mid=(l+r)/2,h=high-low,t=b+(low+high)/2
      const cnt=west?2:(south?3:5)
      for(let j=0;j<cnt;j++){
        const a=l+(r-l)*(j+.5)/cnt,len=(r-l)/cnt
        box(n===1?glass:(j+n)%3===0?blue:k.slate,a,.095,t,len,.026,h)
        if(n>1&&(j+n)%3!==0)box((j+n)%2===0?wall:grey,a,.066,t+.122,len-.048,.027,h-.244)
        if(n===1&&south)box(k.ivory,a,.137,t+.058,len-.035,.039,h-.116)
      }
      for(let j=0;j<=cnt;j++)box(west?dark:silver,l+j*(r-l)/cnt,.039,t,.054,.159,h)
      for(const v of [low,high])box(n>2?dark:grey,mid,-.034,b+v,r-l+.071,.237,.073)
    }
  }
  box(wall,w/2,-.053,floor39(5)+.207,w+.114,.325,.181)
  if(west){
    surface(4.616,-.067,y+4.846,1.275,1.583,c=>{
      gradient(c,1.28,1.59,'#bd356e','#872956')
      lettering(c,'고파슈',.641,.239,.211,1.135,'#fff')
      lettering(c,'헤',.585,.673,.492,.94,'#fff')
      lettering(c,'어',.585,1.18,.492,.94,'#fff')
      lettering(c,'2F',1.102,1.387,.163,.24,'#fff')
    })
    return
  }
  const sign=w-.247
  box(wall,w/2,-.156,y+6.612,sign,.411,1.342)
  surface(w/2,-.369,y+6.612,sign,1.331,c=>{
    gradient(c,sign,1.34,'#eeeae8','#fffcf8')
    c.strokeStyle='#342e38';c.lineWidth=.041
    for(const s of [-1,1]){
      c.beginPath();c.arc(.639+s*.129,.438,.124,0,7);c.stroke()
      c.beginPath();c.moveTo(.639+s*.094,.554);c.lineTo(.639-s*.24,1.014);c.stroke()
    }
    lettering(c,'고 파 슈 헤 어',sign*.606,.494,.421,sign*.713,'#29242e')
    c.fillStyle='#25202d';c.fillRect(sign*.251,.809,sign*.697,.251)
    lettering(c,'H A I R     S A L O N',sign*.606,.936,.157,sign*.552,'#fff')
  })
  if(!south)surface(w/2,-.073,y+4.589,w-.69,1.547,c=>{
    gradient(c,w-.68,1.55,'#1d1c2a','#36313a')
    lettering(c,'고파슈헤어',.907,.54,.267,1.521,'#eacd92')
    lettering(c,'OPEN 10시',.904,.947,.125,1.207,'#ede3cd')
    lettering(c,'CLOSE 21시',.904,1.129,.125,1.207,'#ede3cd')
    c.fillStyle='#313963';c.fillRect(2.856,.364,1.137,1.059)
    lettering(c,'남성컷',3.433,.741,.289,1.062,'#ffde86')
  },.81)
}

function dish(c:CanvasRenderingContext2D,x:number,t:number,r:number,seed:number){
  const oval=(a:number,b:number,m:number,n:number,v:number,color:string)=>{
    c.fillStyle=color;c.beginPath();c.ellipse(a,b,m,n,v,0,Math.PI*2);c.fill()
  }
  oval(x,t,r,r*.881,0,'#c6babb')
  oval(x,t,r*.951,r*.827,0,'#2e2524')
  for(let j=0;j<62;j++){
    const a=j*2.398+seed,d=r*.806*Math.sqrt(j/61)
    const u=x+d*Math.cos(a),v=t+d*.852*Math.sin(a)
    const color=['#8e462c','#e09252','#b86945','#e4af7b','#6f973f','#ab3931'][(seed+j*5)%6]
    oval(u,v,r*.161,r*.084,a,color)
    if((j+seed)%3===1)oval(u,v,r*.085,r*.037,a,'#643c27')
  }
}

function grill(k:RowKit,w:number,cut:boolean){
  const {box,surface,gradient,lettering,ivory,dark,silver}=k
  const crimson=k.paint('#952526'),pink=k.paint('#cd8481'),amber=k.paint('#ffc724')
  const door=cut?1.153:1.54,left=door-.73,right=door+.73
  const glass=k.paint('#242029',.52)
  for(const [a,b] of [[0,left],[right,w]]){
    const count=Math.max(1,Math.round((b-a)/.856)),size=(b-a)/count
    box(glass,(a+b)/2,.068,y+1.511,b-a,.043,1.634)
    box(ivory,(a+b)/2,.066,y+.416,b-a,.126,.832)
    for(let j=0;j<=count;j++)box(crimson,a+j*size,.032,y+1.169,.079,.156,2.338)
    for(let j=0;j<count;j++){
      const l=size-.09
      surface(a+(j+.5)*size,-.013,y+.466,l,.683,c=>{
        gradient(c,l,.69,'#f4ede4','#dacebd')
        dish(c,l/2,.323,Math.min(.341,l*.49),j+1)
      })
    }
  }
  for(const s of [-1,1]){
    const x=door+s*.674
    box(glass,x,.404,y+1.127,.03,.782,2.213)
    for(const d of [.053,.772])box(crimson,x,d,y+1.123,.067,.068,2.246)
    box(silver,x-s*.054,.621,y+1.082,.049,.034,.531)
  }
  box(crimson,w/2,.033,y+2.386,w,.165,.257)
  box(dark,w/2,-.052,y+2.581,w,.196,.132)
  surface(w/2,-.063,y+2.387,w,.231,c=>{
    gradient(c,w,.24,'#68262b','#49181c')
    for(let j=0;j<5;j++)lettering(c,'이가네',w*(j+.5)/5,.116,.152,w*.152,'#eee2d1')
  })
  box(amber,w/2,-.194,y+3.212,w+.264,.532,1.195)
  surface(w/2,-.469,y+3.212,w+.263,1.189,c=>{
    gradient(c,w+.28,1.2,'#ffdf40','#ffcb19')
    const x=cut?.793:.167
    if(cut)dish(c,.446,.586,.415,8)
    const l=w+.18-x
    const word=(s:string,a:number,t:number,h:number,m:number,v:string)=>{
      lettering(c,s,x+a*l,t,h+.036,m+.024,'#fff8e5')
      lettering(c,s,x+a*l,t,h,m,v)
    }
    word('이가네',.135,.553,.473,l*.261,'#cb2721')
    word('황',.326,.393,.267,l*.079,'#201b21')
    word('소',.326,.691,.267,l*.079,'#201b21')
    word('곱창',.493,.572,.588,l*.227,'#d1281b')
    word('갈비살',.799,.571,.559,l*.366,'#201b21')
  })
  k.f.box(pink,w/2,y+2.693,.503,.88,.054,w-.111,Math.PI/2,.257)
  box(pink,w/2,-.921,y+2.527,w-.117,.053,.133)
  box(silver,w/2,-.939,y+2.612,w-.061,.056,.039)
  const panel=right+.247
  surface(panel,-.094,y+1.488,.482,1.257,c=>{
    gradient(c,.49,1.26,'#281b20','#623027')
    for(const [i,a] of [...'곱창'].entries()){
      lettering(c,a,.24,.324+i*.415,.406,.458,'#fff')
      lettering(c,a,.24,.324+i*.415,.362,.419,'#cb2721')
    }
    lettering(c,'927-5386',.24,1.094,.106,.472,'#fff')
  },.948)
}

function west(k:RowKit){
  const {box,dark,grey,ivory,silver,glass,surface,gradient,lettering}=k
  const granite=k.paint('#785249')
  box(granite,3.026,.024,y+2.919,6.052,.264,.722)
  for(const x of [.324,2.847,5.918])box(granite,x,.073,y+1.296,x<1?.648:.249,.225,2.592)
  box(glass,4.422,.062,y+1.628,2.932,.038,1.981)
  for(const x of [3.13,4.069,4.981,5.704])box(silver,x,.021,y+1.274,.069,.136,2.548)
  box(ivory,4.423,.067,y+.416,2.923,.146,.831)
  surface(4.402,-.076,y+.447,2.836,.718,c=>{
    gradient(c,2.84,.72,'#e5d2b6','#f3f1e4')
    for(let i=0;i<3;i++)dish(c,.47+i*.945,.366,.379,i)
  })
  surface(3.646,-.092,y+1.554,1.271,1.867,c=>{
    gradient(c,1.28,1.87,'#d0c1b9','#fffcf3')
    lettering(c,'곱 창 의 효 능',.641,.214,.169,1.126,'#291f1d')
    c.fillStyle='#6e635e'
    for(let i=0;i<8;i++)c.fillRect(.103,.428+i*.071,1.036-.051*(i%3),.013)
    dish(c,.642,1.386,.439,5)
  })
  box(k.slate,.791,1.201,y+1.459,1.302,.038,2.911)
  surface(.807,1.162,y+1.394,1.06,1.538,c=>{
    gradient(c,1.07,1.54,'#212025','#45313a')
    lettering(c,'고파슈헤어',.531,.278,.171,.97,'#f7dec8')
    lettering(c,'HAIR SALON',.531,.492,.082,.814,'#f5eedb')
    lettering(c,'2F  ↗',.531,1.083,.312,.903,'#f2ecdf')
  })
  surface(3.025,-.115,y+2.918,6.04,.694,c=>{
    gradient(c,6.05,.7,'#76534b','#493837')
    for(let i=0;i<5200;i++){
      c.fillStyle=i%2?'#e5c3a842':'#170d1859'
      c.fillRect((i*.72831)%6.04,(i*.20517)%.69,.009,.012)
    }
    for(let i=0;i<7;i++)c.fillRect(i*.907,0,.014,.7)
  })
  box(ivory,1.61,.037,y+2.387,2.29,.174,.341)
  surface(1.61,-.061,y+2.387,2.285,.338,c=>{
    gradient(c,2.29,.34,'#dbd0c2','#f1e6db')
    for(const [i,v] of [...'고파슈헤어'].entries())lettering(c,v,.302+i*.289,.177,.227,.25,['#a6443c','#766c25','#278283'][i%3])
    lettering(c,'2층',1.944,.172,.221,.461,'#211f1d')
  })
  box(ivory,.191,-.493,y+4.914,.142,1.058,2.51)
  for(const s of [-1,1])surface(.191+s*.079,-.493,y+4.914,1.047,2.495,c=>{
    gradient(c,1.05,2.5,'#f6ece1','#e8d7d5')
    for(const [i,v] of [...'고파슈헤어'].entries())lettering(c,v,.534,.284+i*.474,.423,.727,'#292126')
  }).rotation.y=s*Math.PI/2
  box(dark,5.321,-.512,y+.764,.494,.069,1.654)
  surface(5.321,-.554,y+.764,.493,1.647,c=>{
    gradient(c,.5,1.65,'#343235','#4b4542')
    for(const [i,s] of ['고파슈헤어','남성컷','15,000','여성컷','17,000','2F'].entries())
      lettering(c,s,.249,.157+i*.241,.141,.456,'#fff')
  })
  box(grey,5.901,-.562,y+.776,.453,.117,1.744)
  surface(5.901,-.631,y+.776,.451,1.728,c=>{
    gradient(c,.46,1.74,'#348ac3','#202228')
    lettering(c,'리얼탄산',.224,.419,.118,.411,'#fff')
    lettering(c,'TERRA',.224,1.491,.112,.404,'#fff')
  })
  const coats=[k.paint('#283446'),k.gold,ivory,grey,dark]
  for(const x of [.393,2.994]){
    const d=x<1?-.362:-.71
    box(dark,x,d,y-.025,.602,.751,.071)
    box(silver,x,d,y+1.833,.027,.771,.027)
    for(const s of [-1,1])box(silver,x,d+s*.371,y+.904,.035,.035,1.86)
    for(let i=0;i<6;i++){
      const z=d-.301+i*.118,m=coats[(i+(x<1?0:2))%5]
      box(m,x,z,y+1.088,.369,.097,.895+i*.051)
      box(m,x,z,y+1.57,.483,.099,.172)
      for(const s of [-1,1])box(m,x+s*.239,z,y+1.292,.093,.1,.579,s*.103)
    }
  }
  for(let j=0;j<4;j++)for(let i=0;i<14;i++){
    const x=.19+i*.386,h=(t:number)=>3.56+1.591*t*t+.04*j+.105*Math.sin(j+t*7)
    const a=h(i/14),b=h((i+1)/14)
    box(j%2?grey:ivory,x,-.172-j*.014,y+(a+b)/2,Math.hypot(.386,b-a),.018,.022,Math.atan2(b-a,.386))
  }
}

export function front39(main:RowKit,cut:RowKit,south:RowKit){
  upstairs(main,6.05,'west')
  upstairs(cut,diagonal,'cut')
  upstairs(south,5.2,'south')
  grill(cut,diagonal,true)
  grill(south,5.2,false)
  west(main)
}
