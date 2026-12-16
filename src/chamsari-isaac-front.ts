import type {RowKit} from './ku-anam138'
import {slab} from './chamsari-slab'
import {base as y,upper} from './chamsari-isaac-layout'

const white='#f6f1ea',ink='#27272a',wine='#a32b34',pink='#c84265'
const cut=2.6*Math.SQRT2
function board(k:RowKit,x:number,h:number,w:number,t:number,bg:string,label:string,color:string,size:number,d=-.25){
  k.box(k.grey,x,d+.127,y+h,w,.244,t)
  k.surface(x,d,y+h,w,t,c=>{
    k.gradient(c,w,t,bg,bg)
    if(label)k.lettering(c,label,w/2,t/2,size,w-.08,color)
  })
}
function brick(k:RowKit,x:number,w:number,windows:number[][],north=false){
  const {box,dark,slate,grey}=k
  const h=north?10.43:6.91,top=y+13.83
  box(k.paint('#763e32'),x+w/2,.115,top-h/2,w,.216,h)
  k.surface(x+w/2,-.009,top-h/2,w,h,c=>{
    k.gradient(c,w,h,'#ac7163','#623d32')
    for(let i=0;i<h/.092;i++)for(let j=-(i%2)*.117;j<w;j+=.234){
      c.fillStyle=['#844d43','#965748','#8c544a','#764133','#875146'][Math.floor(k.random()*5)]
      c.fillRect(j,i*.092,.226,.083)
    }
  },1,1,116)
  for(const [a,l] of windows)for(const n of [0,1]){
    const v=y+8.427+n*3.396,wnd=Math.ceil(l/1.116)
    box(dark,a,-.036,v,l+.168,.087,1.716)
    k.surface(a,-.088,v,l,1.579,c=>{
      k.gradient(c,l,1.58,'#192129',n?'#6e6762':'#4f4c4a')
      for(let j=0;j<wnd;j++){
        c.fillStyle=j===0?'#0f121985':'#efe5d113'
        c.fillRect(l*j/wnd,0,l/wnd,1.58)
      }
      if(n)for(let j=.039;j<l;j+=.039){
        c.fillStyle='#e0caba21';c.fillRect(j,0,.012,1.58)
      }
    })
    for(let i=0;i<=wnd;i++)box(slate,a-l/2+l*i/wnd,-.11,v,.042,.054,1.648)
    box(grey,a,-.113,v-.837,l+.189,.179,.055)
  }
  box(k.slate,x+w/2,-.052,top,w,.17,.09)
}
function food(k:RowKit,x:number,w:number){
  k.surface(x,-.18,upper+1.168,w,2.2,c=>{
    k.gradient(c,w,2.2,'#231c18','#51433c')
    for(const [a,b,r] of [[.19,.17,.33],[.71,.25,.413],[.214,.52,.31],[.717,.732,.379],[.243,.9,.364]]){
      const u=a*w,v=b*2.2
      for(const [j,t] of ['#ded3b9','#2c2727','#a46339'].entries()){
        c.fillStyle=t;c.beginPath();c.arc(u,v,r*(1-j*.105),0,Math.PI*2);c.fill()
      }
      for(let n=0;n<87;n++){
        const t=k.random()*6.283,s=k.random()*r*.68
        c.fillStyle=['#f5e0b5','#dfa263','#913729','#66813a','#30281d'][n%5]
        c.fillRect(u+Math.cos(t)*s,v+Math.sin(t)*s,.021+k.random()*.061,.042)
      }
    }
  })
}
function vertical(k:RowKit,x:number,label:string,w:number){
  k.surface(x,-.186,upper+1.168,w,2.2,c=>{
    k.gradient(c,w,2.2,white,'#e3dfd3')
    for(const [i,s] of [...label].entries())k.lettering(c,s,w/2,(i+.5)*2.2/label.length,.256,w*.8,ink)
  })
}
function dining(k:RowKit,x:number,w:number,side=false){
  const {box,dark,glass,lettering:text}=k
  box(glass,x+w/2,.083,upper+1.144,w,.04,2.288)
  for(const h of [.072,2.268])box(dark,x+w/2,.043,upper+h,w,.148,.111)
  const count=Math.ceil(w/.777)
  for(let i=0;i<=count;i++)box(dark,x+w*i/count,.039,upper+1.15,.068,.134,2.3)
  box(k.ivory,x+w/2,.046,upper+2.837,w,.147,1.109)
  box(k.silver,x+w/2,-.164,upper+2.899,w,.381,1.108)
  k.surface(x+w/2,-.363,upper+2.899,w-.079,.976,c=>{
    k.gradient(c,w,1,'#f2eee8','#cdc7b9')
    if(!side){
      c.fillStyle=ink;c.beginPath();c.arc(w*.144,.49,.374,0,Math.PI*2);c.fill()
      text(c,'麵',w*.144,.49,.466,.642,white)
      text(c,'면 식 당',w*(x?.422:.595),.487,.511,w*.456,ink)
      if(x){
        text(c,'돈가스 · 라멘 · 덮밥',w*.809,.337,.21,2.131,ink)
        text(c,'쌀국수 · 소바 · 우동',w*.809,.64,.21,2.131,ink)
      }
    }else text(c,'돈가스 라멘 덮밥 쌀국수 소바 우동',w*.49,.572,.39,w-.25,ink)
  })
  for(let i=.48;i<w;i+=1.15){
    box(dark,x+i,-.447,upper+3.456,.035,.644,.042)
    box(k.silver,x+i,-.783,upper+3.445,.25,.17,.071)
    box(k.lamp,x+i,-.784,upper+3.403,.217,.144,.019)
  }
}
function canopy(k:RowKit,x:number,w:number,bg:string,s:string,striped=false){
  const cloth=k.paint(bg)
  for(let i=0;i<14;i++)k.box(cloth,x,-.193-i*.058,y+2.456-i*.021,w,.064,.048)
  k.box(cloth,x,-.977,y+2.081,w,.058,.184)
  k.surface(x,-1.011,y+2.081,w,.183,c=>{
    k.gradient(c,w,.184,bg,bg)
    if(striped){
      c.fillStyle='#eeafa8'
      for(let j=0;j<w;j+=.104)c.fillRect(j,0,.017,.19)
    }
    k.lettering(c,s,w/2,.099,.113,w-.11,white)
  })
}
function toast(k:RowKit,x:number,w:number){
  k.box(k.ivory,x,-.103,y+2.99,w,.251,1.042)
  k.surface(x,-.237,y+2.99,w,1.018,c=>{
    k.gradient(c,w,1.02,'#faf6ed','#e2ddd9')
    c.fillStyle=wine;c.beginPath();c.arc(w*.544,.498,.262,0,Math.PI);c.fill()
    c.fillRect(w*.544-.262,.323,.524,.18)
    k.lettering(c,'TOAST&',w*.544,.426,.071,.42,white)
    k.lettering(c,'COFFEE',w*.544,.54,.068,.42,white)
    c.font='bold .63px Georgia';c.textAlign='center'
    c.fillStyle='#8c7c73';c.fillText('Isaac',w*.289,.721,1.286)
    c.fillStyle=wine;c.fillText('Isaac',w*.274,.677,1.286)
    k.lettering(c,'이삭토스트 & 커피',w*.825,.641,.097,1.051,ink)
    k.lettering(c,'고려대점 | 921-2248',w*.825,.791,.094,1.051,ink)
  })
  canopy(k,x,w,'#90867f','warm      sweet      fresh      toast      coffee      fruit juice      beverage')
}
function menu(k:RowKit,x:number,d:number,w:number,iced=false){
  k.surface(x,d,y+1.021,w,1.974,c=>{
    k.gradient(c,w,1.98,iced?'#5db8d3':'#f9eee4','#fff4ed')
    k.lettering(c,iced?'생과일 주스':'Isaac Toast',w/2,.163,.103,w*.885,wine)
    for(let i=0;i<3;i++)for(let j=0;j<7;j++){
      const a=w*(.17+i*.33),b=.343+j*.232
      c.fillStyle=iced?['#dd4938','#e49625','#6b923a'][i]:'#b97b42'
      c.fillRect(a-.067,b,.134,.105)
      c.fillStyle=iced?'#ffffff99':'#ecc986';c.fillRect(a-.066,b+.007,.123,.066)
      c.fillStyle='#565045';c.fillRect(a-.072,b+.136,.144,.011)
    }
  })
}
function street(k:RowKit){
  board(k,7.147,2.997,4.194,1.063,pink,'',white,0)
  k.surface(7.147,-.259,y+2.997,4.178,1.02,c=>{
    k.gradient(c,4.178,1.02,'#d8496e','#bb395a')
    k.lettering(c,'고:',1.689,.507,.436,.612,'#ffc052')
    k.lettering(c,'지트',2.412,.507,.436,.866,white)
  })
  k.box(k.paint(pink),8.718,-.015,y+1.14,.916,.146,2.28)
  k.box(k.dark,8.702,-.176,y+1.57,.791,.215,.448)
  k.surface(8.697,-.112,y+1.963,.856,.154,c=>k.lettering(c,'Go:zit News',.43,.071,.08,.77,white),.995)
  canopy(k,7.147,4.194,'#903045','',true)
  k.surface(9.01,-.264,y+3.735,.65,.65,c=>{
    c.fillStyle=pink;c.beginPath();c.arc(.325,.325,.31,0,Math.PI*2);c.fill()
    k.lettering(c,'24',.325,.252,.219,.46,'#ffdb8e')
    k.lettering(c,'Hours',.325,.45,.084,.47,white)
  },.995)
  board(k,3.895,2.774,2.881,.812,white,'♨  면 식 당',ink,.399,-.456)
  board(k,2.838,2.137,.322,.204,'#24243b','39',white,.124)
  board(k,1.34,2.942,2.746,1.143,'#b36e77','',white,0)
  board(k,1.337,2.513,2.762,.301,'#f4c352','로데오   노래연습장   로데오',ink,.145,-.291)
  board(k,1.345,3.618,2.766,.994,'#39383a','노래 연습장','#d75250',.459,-.289)
  for(let i=0;i<11;i++)k.box(k.silver,.082+i*.253,-.255,y+3.618,.019,.019,1.031)
  k.surface(.53,-.026,y+1.32,.868,1.88,c=>{
    k.gradient(c,.868,1.89,white,'#ef8ab2')
    for(const [i,s] of [...'노래연습장'].entries())k.lettering(c,s,.453,.235+i*.319,.236,.613,ink)
    k.lettering(c,'B1',.491,1.741,.143,.66,wine)
  })
  k.box(k.slate,3.417,-.064,y+8.61,1.296,.16,10.192)
  for(let i=0;i<8;i++){
    k.box(k.dark,3.416,-.161,y+4.202+i*1.244,1.165,.045,1.17)
    k.box(k.grey,3.416,-.206,y+3.619+i*1.244,1.312,.083,.049)
  }
  for(const x of [2.805,4.039])k.box(k.silver,x,-.2,y+8.61,.058,.069,10.192)
}
export function isaacFront(k:RowKit,s:RowKit,b:RowKit,n:RowKit){
  const core=[[2.75,0],[9.24,0],[11.84,2.6],[11.84,9.66],[2.75,9.66]]
  slab(k,k.slate,core,y+13.779,y+13.917)
  k.box(k.tile,7.29,9.57,y+10.24,9.096,.18,7.099)
  brick(k,2.75,6.49,[[6.808,3.591]])
  brick(s,2.6,7.06,[[4.498,2.432],[8.103,1.727]])
  brick(b,0,cut,[[1.837,1.41]])
  brick(n,0,9.66,[[1.89,.75],[4.36,.73]],true)
  street(k)
  dining(k,4.078,5.162);dining(b,0,cut);dining(s,2.6,7.06,true)
  food(k,4.818,1.428);food(k,8.506,1.423);food(s,7.48,3.053)
  vertical(b,3.345,'갓성비맛집',.602);vertical(s,2.922,'안암동맛집',.6)
  vertical(s,9.337,'고려대맛집',.61)
  toast(b,cut/2,cut);toast(s,4.495,3.79)
  menu(s,3.023,-.026,.695);menu(s,6.061,-.301,.587,true)
  s.box(s.red,4.958,1.008,y+2.431,2.403,.121,.522)
  s.surface(4.958,.944,y+2.431,2.401,.517,c=>{
    s.gradient(c,2.401,.517,wine,'#73222b')
    s.lettering(c,'Isaac Toast',1.202,.258,.302,2.024,white)
  })
  b.box(b.ivory,1.831,.209,y+1.786,.642,.039,.401)
  for(const a of [1.61,2.05])b.box(b.slate,a,.21,y+2.247,.009,.009,.548)
  b.surface(1.831,.187,y+1.786,.639,.399,c=>{
    b.gradient(c,.639,.399,'#fcf7e9','#dcd7d3')
    b.lettering(c,'주문 · 픽업',.319,.114,.087,.596,wine)
    b.lettering(c,'ORDER HERE',.319,.262,.067,.589,ink)
  })
  for(let i=0;i<3;i++){
    b.box(b.silver,.527+i*1.33,-.061,y+.471,.023,.057,.911)
    b.box(b.silver,.297+i*1.523,-.098,y+2.447,.043,.248,.07)
  }
  s.surface(8.032,3.308,y+1.867,2.916,1.112,c=>{
    s.gradient(c,2.916,1.112,'#473327','#2b211d')
    for(let i=0;i<5;i++){
      const x=.276+i*.584
      c.fillStyle=['#dd6744','#dc9133','#a5a04c','#c25957','#e5b630'][i]
      c.fillRect(x-.132,.194,.264,.481)
      c.fillStyle='#efe3b7';c.fillRect(x-.161,.167,.322,.049)
      s.lettering(c,['딸기','오렌지','키위','수박','망고'][i],x,.86,.099,.429,white)
    }
  })
  board(s,8.024,2.987,3.248,1.033,white,'',ink,0)
  s.surface(8.024,-.258,y+2.987,3.226,1.017,c=>{
    s.gradient(c,3.226,1.017,white,'#d9d6cb')
    s.lettering(c,'Fruta',1.336,.404,.579,2.038,'#ac481d',true)
    c.fillStyle='#eea42a';c.beginPath();c.arc(2.357,.375,.205,0,Math.PI*2);c.fill()
    s.lettering(c,'과일에 반하다, 프루타',1.565,.814,.158,2.312,'#8f4119')
  })
  canopy(s,8.024,3.247,'#876444','CAFE FRUTA')
  board(s,10.606,2.662,1.889,1.252,'#efd9ca','노래연습장 B1',pink,.274)
  board(b,.285,8.64,.62,2.697,'#2f2222','',ink,0,-.509)
  b.surface(.284,-.523,y+8.646,.606,2.67,c=>{
    b.gradient(c,.606,2.67,'#181619','#242022')
    for(const [i,t] of [...'노래연습장'].entries())b.lettering(c,t,.303,.267+i*.531,.408,.51,'#e06d61')
  })
}
