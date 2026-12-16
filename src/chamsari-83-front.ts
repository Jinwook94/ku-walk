import {stone} from './chamsari-stone'
import type {RowKit} from './ku-anam138'
import {width,depth,core,mid,floor83 as floor} from './chamsari-83-layout'

const y=floor(0)
function windows(k:RowKit,x:number,w:number,n:number,seed:number){
  const {box,ivory,dark,surface}=k
  const t=floor(n)+1.623,h=n===4?1.471:1.781
  box(dark,x,-.049,t,w+.123,.08,h+.127)
  surface(x,-.098,t,w,h,c=>{
    k.gradient(c,w,h,'#263944','#648488')
    for(let i=0;i<8;i++){
      const a=i*w/8
      c.fillStyle=['#425356','#45717d','#287685','#a8a9a5','#848886','#486a78','#2d4854','#758a8e'][(i+seed)%8]
      c.fillRect(a,0,w/8,h)
      c.fillStyle='#d6e9f421';c.beginPath()
      c.moveTo(a,.41);c.lineTo(a+w/8,.19);c.lineTo(a+w/8,1.1);c.lineTo(a,1.32);c.fill()
      if((i+seed)%5===0)for(let j=0;j<h;j+=.038){
        c.fillStyle='#e5e2dd61';c.fillRect(a,j,w/8,.009)
      }
      c.fillStyle='#15192544';c.fillRect(a,0,w/8,.062)
    }
  },1,1,116)
  for(let i=0;i<=8;i++)box(ivory,x-w/2+i*w/8,-.136,t,i%4?.044:.082,.082,h+.069)
  for(const s of [-1,1])box(ivory,x,-.14,t+s*h/2,w+.157,.124,.062)
  box(k.silver,x,-.132,t-h/2-.074,w+.243,.327,.085)
  for(const j of [1,4,7]){
    if((j+n+seed)%4===0)continue
    const a=x-w/2+(j+.5)*w/8
    box(ivory,a,-.18,t-h/2+.031,w/8,.063,.046)
    box(k.silver,a,-.18,t+h/2-.031,w/8,.063,.046)
  }
}
function stairGlass(k:RowKit){
  const {box,dark,surface,silver}=k
  const w=1.852
  for(let n=1;n<=5;n++){
    const h=n===5?1.419:3.241,t=floor(n)+h/2
    surface(mid,-.081,t,w,h,c=>{
      k.gradient(c,w,h,'#2b4851','#89acaa')
      c.fillStyle='#233541';c.fillRect(0,0,w,.095);c.fillRect(0,h-.132,w,.131)
      c.fillStyle='#abbab8';c.fillRect(.11,0,.053,h)
      for(let j=0;j<9;j++){
        c.fillStyle='#bdd2da35';c.fillRect(j*.213,.288,.036,1.249)
      }
    },.71,1,96)
    for(const s of [-1,1])box(dark,mid+s*w/2,-.132,t,.052,.086,h)
    box(dark,mid,-.106,floor(n),w,.126,.107)
    if(n===5)continue
    for(const s of [-1,1]){
      const a=mid+s*.459
      const vent=surface(a,-.261,floor(n)+.399,.876,.541,c=>{
        k.gradient(c,.88,.55,'#62858a','#9baeb1')
      },.76)
      vent.rotation.x=-.649
      box(dark,a,-.428,floor(n)+.181,.921,.051,.049)
      for(const side of [-1,1])k.f.box(silver,a+side*.443,floor(n)+.399,.261,.541,.038,.043,Math.PI/2,.922)
    }
  }
}
function lobby(k:RowKit){
  const {box,glass,surface,lettering,dark,silver}=k
  const brass=k.paint('#b69047'),blue=k.paint('#153aaf')
  stone(k,0,.593,y,y+3.241,true);stone(k,5.744,6.226,y,y+3.241,true)
  stone(k,width-.401,width,y,y+3.241,true)
  stone(k,.593,5.744,y+2.636,y+3.241,true)
  box(dark,3.168,.056,y+1.329,5.146,.096,2.659)
  box(blue,3.168,-.024,y+2.281,5.146,.043,.653)
  box(blue,5.327,-.024,y+.989,.841,.046,1.978)
  surface(2.753,-.054,y+.983,4.312,1.964,c=>{
    k.gradient(c,4.32,1.97,'#a0b1b6','#e7eceb')
    c.fillStyle='#232630';c.fillRect(2.386,0,1.932,1.974)
    c.fillStyle='#69797f60';c.fillRect(2.386,.633,1.932,.434)
    c.fillStyle='#f9f4e8';c.fillRect(3.233,.257,1.029,.392)
    lettering(c,'2층18평',3.749,.455,.205,.989,'#302e39')
    c.fillStyle='#d2577a';c.fillRect(2.439,.146,.912,1.105)
    c.fillStyle='#262230';c.fillRect(2.477,.227,.835,.739)
    lettering(c,'임대',2.896,.591,.437,.826,'#fb7394')
    lettering(c,'상가 임대',2.89,1.091,.113,.79,'#fff1d7')
  })
  for(const x of [.602,2.989,4.897,5.716])box(silver,x,-.084,y+1.319,.052,.067,2.638)
  for(const a of [.042,1.958,2.613])box(silver,3.161,-.089,y+a,5.17,.064,.064)
  box(silver,5.043,-.113,y+1.086,.033,.061,.647)
  for(const s of [-1,1]){
    const a=mid+s*.819
    box(brass,a,.045,y+1.196,.097,.182,2.392)
    k.f.box(glass,a-s*.068,y+1.152,-.431,.787,2.254,.038,s*1.464)
    for(const h of [.081,2.276])k.f.box(brass,a-s*.068,y+h,-.431,.792,.058,.062,s*1.464)
    box(brass,a-s*.108,.819,y+1.16,.044,.044,2.235)
    box(brass,a-s*.149,.694,y+1.124,.033,.05,.528)
  }
  box(silver,mid,-.092,y+2.567,1.979,.32,.442)
  surface(mid,-.264,y+2.569,1.962,.432,c=>{
    k.gradient(c,1.97,.44,'#c9c2b2','#908a82')
    lettering(c,'혜     정',.982,.232,.276,1.584,'#5b4422')
    lettering(c,'혜     정',.967,.213,.274,1.584,'#e4bd66')
  })
  box(glass,mid,.05,y+3,1.842,.056,.472)
  surface(8.162,-.051,y+1.959,.27,.313,c=>{
    k.gradient(c,.27,.32,'#172747','#303b5a')
    lettering(c,'안암로',.135,.074,.04,.21,'white')
    lettering(c,'83',.135,.19,.119,.21,'white')
  })
}
function garage(left:RowKit){
  const {box,ivory,dark,silver,grey}=left
  // Recessed store room doors behind the cars and the folded shutter jambs.
  left.surface(depth/2,core-.082,y+1.499,depth-.17,2.994,c=>{
    left.gradient(c,depth,3,'#383841','#6d6868')
    for(const x of [.43,4.283,5.428]){
      c.fillStyle='#99958e';c.fillRect(x,.624,1.156,2.379)
      c.fillStyle=x<1?'#494646':'#3f4246';c.fillRect(x+.057,.682,1.047,2.32)
      c.fillStyle='#c0b9ac';c.fillRect(x+.934,1.824,.092,.047)
    }
    c.fillStyle='#2b2a2f';c.fillRect(0,.071,depth,.098)
    c.fillStyle='#494349';c.fillRect(2.841,1.321,1.13,1.678)
    c.fillStyle='#5d5151';c.fillRect(3.009,.992,.693,.329)
  },1,1,96)
  for(const a of [.93,depth-.768]){
    for(let j=0;j<7;j++)box(j%2?dark:grey,a,.081+j*.082,y+1.139,.164,.051,2.275)
  }
  stone(left,0,.871,y,y+3.241,true)
  stone(left,depth-.683,depth,y,y+3.241,true)
  stone(left,.871,depth-.683,y+2.447,y+3.241,true)
  box(ivory,depth/2+.094,.027,y+2.35,depth-1.533,.183,.193)
  for(const s of [-1,1]){
    const x=s===1?depth-.664:.868
    for(let i=0;i<6;i++)box(i%2?grey:silver,x+s*i*.033,.254,y+1.134,.031,.507,2.269)
    box(grey,x,-.138,y+2.821,.146,.401,.109)
    box(ivory,x,-.339,y+2.763,.132,.237,.123)
    box(dark,x,-.468,y+2.739,.083,.035,.072)
  }
  for(const x of [1.227,3.842,6.515]){
    box(dark,x,-.511,y+3.263,.036,1.064,.033)
    box(grey,x,-1.01,y+3.238,.272,.198,.094)
    box(ivory,x,-1.01,y+3.178,.261,.175,.038)
  }
  for(let i=0;i<3;i++)box(grey,depth-.244-i*.076,-.07,y+6.367,.041,.063,6.17)
}
function blade(k:RowKit,left:RowKit){
  const {box,ivory,dark,lettering}=k
  box(dark,3.112,-.144,y+9.785,5.278,.234,.293)
  k.surface(3.112,-.274,y+9.8,5.259,.374,c=>{
    lettering(c,'셀프스튜디오 꿈',2.119,.196,.309,3.98,'#faf9ee')
    lettering(c,'촬영 · 대관',4.659,.23,.131,1.074,'#fdf9ee')
  },.998)
  left.box(ivory,depth-.351,-.682,y+9.412,.195,1.305,2.594)
  for(const h of [8.354,10.416])left.box(dark,depth-.348,-.441,y+h,.236,.952,.086)
  for(const front of [true,false]){
    const sign=k.surface(-.683,front?.238:.462,y+9.412,1.294,2.582,c=>{
      k.gradient(c,1.3,2.59,'#fafbff','#dcdbe2')
      c.fillStyle='#736878';c.fillRect(0,1.768,1.305,.825)
      c.font='bold .884px AppleMyungjo,serif';c.fillStyle='#221e2b'
      c.textAlign='center';c.fillText('꿈',.647,1.424)
      lettering(c,'STUDIO',.647,.222,.106,.866,'#85808a')
      lettering(c,'셀프 촬영',.647,2.018,.145,1.019,'white')
      lettering(c,'모임장소 제공',.647,2.273,.145,1.101,'white')
    })
    if(!front)sign.rotation.y=Math.PI
  }
}
export function draw83(k:RowKit,left:RowKit,right:RowKit,rear:RowKit){
  lobby(k);garage(left);stairGlass(k)
  stone(k,0,6.171,floor(1),floor(5)+.396)
  stone(k,8.047,width,floor(1),floor(5)+2.413)
  stone(k,6.171,8.047,floor(5)+1.419,floor(5)+2.413)
  stone(left,0,depth,floor(1),floor(5)+.396)
  stone(right,0,depth,y,floor(5)+2.413)
  stone(rear,0,width,y,floor(5)+.396)
  for(const [m,w] of [[left,depth],[k,6.163]] as const){
    m.box(m.slate,w/2,-.074,floor(1),w,.349,.132)
    m.box(m.slate,w/2,-.074,floor(5)+.42,w+.067,.302,.113)
  }
  for(let n=1;n<=4;n++){
    windows(k,3.137,5.307,n,3*n)
    windows(left,depth/2,5.781,n,2*n+1)
    windows(rear,4.898,4.773,n,2*n)
  }
  for(const x of [.229,5.91]){
    k.box(k.grey,x,-.144,y+2.585,.068,.318,.068)
    k.box(k.ivory,x,-.324,y+2.547,.138,.243,.111)
    k.box(k.dark,x,-.454,y+2.532,.092,.039,.078)
  }
  for(let i=0;i<17;i++){
    const t=i/17,next=(i+1)/17
    const height=(p:number)=>y+3.339-.586*Math.sin(Math.PI*p)
    k.box(k.dark,.133+5.696*(t+next)/2,-.237,(height(t)+height(next))/2,.351,.022,.021,
      Math.atan2(height(next)-height(t),5.696/17))
  }
  blade(k,left)
}
