import {DoubleSide} from 'three'
import type {RowKit} from './ku-anam138'
import {base as y,lip,cut,span,depth as l,core,atm,fridges,crates,barriers} from './chamsari-town-layout'
import {frontage} from './chamsari-glazing'
const white='#f1f4f5',blue='#54add6',ink='#172335'
function fascia(k:RowKit,a:number,b:number){
  const {box,wall,slate,surface,lettering:t}=k,u=(a+b)/2,w=b-a
  box(wall,u,.045,y+2.819,w,.271,.963)
  for(let j=1;j<7;j++)box(slate,a+j*w/7,-.096,y+2.819,.008,.014,.937)
  box(slate,u,-.157,y+2.823,w-.318,.174,.408)
  surface(u,-.253,y+2.823,w-.334,.427,c=>{
    k.gradient(c,w,.427,'#47444a','#2f2e33')
    for(const x of [.024,w-1.492]){
      c.fillStyle='#78c5e5';c.fillRect(x,0,1.106,.332)
      c.fillStyle=white;c.fillRect(x,.36,1.106,.067)
    }
    t(c,'Lifestyle Platform',.577,.164,.093,1.026,ink,true)
    t(c,'고대타운점',w-.937,.159,.091,.918,ink)
  })
  surface(u,-.279,y+2.831,1.937,.709,c=>{
    for(const [i,v] of [...'GS25'].entries()){
      const x=.267+i*.471
      t(c,v,x+.027,.388,.632,.499,'#181822');t(c,v,x,.343,.632,.494,i<2?white:blue)
    }
  },.999,1,362)
}
function posters(k:RowKit){
  const {surface,box,lettering:t,slate,dark,silver}=k
  frontage(k,core,lip,0,y,y+2.377)
  box(slate,core+.164,.018,y+1.348,.316,.18,2.711)
  box(slate,lip-.287,.039,y+1.327,.574,.211,2.654)
  box(dark,core/2,.241,y+1.273,core,.209,2.546)
  for(const s of [-1,1]){
    const u=core/2+s*.459
    box(k.glass,u,.096,y+1.102,.915,.033,2.204)
    box(silver,u-s*.458,.052,y+1.102,.027,.041,2.204)
    box(silver,u-s*.379,-.021,y+1.106,.043,.058,.219)
  }
  box(k.ivory,core/2,-.367,y+2.838,core+.221,.827,.981)
  box(slate,core/2,-.783,y+2.838,core+.236,.028,.976)
  surface(core/2,-.799,y+2.838,core+.192,.932,c=>k.gradient(c,core+.192,.932,'#cccfdd','#a7b3ca'))
  surface(core+.145,-.084,y+1.677,.219,.265,c=>{
    c.fillStyle=ink;c.fillRect(0,0,.219,.265);t(c,'고려대로24가길',.109,.054,.022,.202,white);t(c,'7',.109,.166,.124,.201,white)
  })
  surface(3.779,-.012,y+1.139,1.751,2.153,c=>{
    k.gradient(c,1.751,2.153,'#dbeaf4','#9ec6d9')
    t(c,'GS Pay.',.472,.461,.165,.721,ink,true);t(c,'결제할 때마다 더 큰 혜택',.472,.683,.059,.798,ink)
    t(c,'나만의 카드 간편 등록하고',1.316,.227,.066,.808,ink)
    t(c,'10%',1.326,.581,.269,.727,'#1969bb')
    t(c,'+ 2%',1.297,1.168,.267,.732,'#176ac1')
    c.fillStyle=ink;c.fillRect(.106,1.181,.707,.323);c.fillStyle=blue;c.fillRect(.106,1.394,.707,.031)
    c.fillRect(0,1.764,1.751,.389);t(c,'GS25',.861,1.961,.123,.652,white)
  })
  surface(5.449,-.014,y+1.274,1.319,.828,c=>{
    c.fillStyle='#e4d8cd';c.fillRect(0,0,1.319,.828);c.fillStyle='#d87f68';c.fillRect(0,0,1.319,.214)
    t(c,'기업·단체 복지 서비스',.667,.109,.104,1.253,white)
    for(let i=0;i<2;i++){
      t(c,i?'SNACKBAR':'MEALBOX',.344+i*.642,.323,.078,.575,ink)
      for(let j=0;j<7;j++){c.fillStyle=['#839a5f','#f0975e','#ad4741'][j%3];c.fillRect(.088+i*.641+j*.071,.438,.065,.193)}
    }
  })
  const plastic=k.paint('#145aa0')
  for(const [i,[u,d,a,b]] of crates.entries())for(let j=0;j<[1,2,5][i];j++){
    const h=y+.069+j*.118
    box(i===1?dark:plastic,u,d,h,a,b,.103)
    for(const sign of [-1,1])box(plastic,u,d+sign*b/2,h+.049,a,.021,.026)
    for(let v=0;v<7;v++)box(dark,u-.29+v*.097,d-b/2-.004,h,.057,.012,.023)
  }
}
function freezer(k:RowKit,door:number){
  const {box,silver,ivory,slate,glass,lamp,lettering:t,surface}=k
  frontage(k,0,span,door,y,y+2.372)
  for(const [i,[a,d,w,b]] of fridges.entries()){
    box(ivory,a,d,y+.438,w,b,.822)
    for(const s of [-1,1])box(silver,a+s*(w/2-.043),d,y+.439,.045,b+.018,.863)
    box(slate,a,d,y+.863,w-.092,b-.041,.031)
    for(const s of [-1,1]){
      box(glass,a+s*w/4,d,y+.903,w/2-.049,b-.086,.046)
      box(silver,a+s*w/4,d-b/2+.164,y+.931,.175,.039,.022)
    }
    box(silver,a,d,y+.898,.034,b,.063)
    surface(a,d-b/2-.014,y+.467,w-.088,.709,c=>{
      k.gradient(c,w,.709,'#d1d3d0','#e9e8dd')
      for(let j=0;j<115;j++){
        c.fillStyle='#705e4c11';c.fillRect(k.random()*w,0,.014,k.random()*.71)
      }
    })
    if(!i)continue
    for(let j=0;j<3;j++){
      const u=a-.428+j*.428
      box(ivory,u,-.218,y+1.217,.417,.352,.648)
      surface(u,-.401,y+1.214,.415,.642,c=>{
        k.gradient(c,.415,.642,white,['#6a5384','#53a6cb','#5c9cbb'][(i+j)%3])
        t(c,['깨끗한나라','잘풀리는집','모나리자'][(i+j)%3],.21,.244,.069,.392,ink)
        t(c,'30',.207,.523,.111,.217,white)
      },1,1,435)
    }
  }
  const cloth=k.surface(span/2,-.741,y+2.237,span+.146,1.531,c=>{
    k.gradient(c,span+.146,1.531,'#686066','#9a8e93')
    for(let j=0;j<8;j++){c.fillStyle='#25182214';c.fillRect(j*.719,0,.013,1.531)}
  })
  cloth.material.side=DoubleSide;cloth.rotation.x=-1.341
  box(silver,span/2,-1.483,y+2.064,span+.143,.039,.055)
  box(k.paint('#796c72'),span/2,-1.465,y+1.961,span+.146,.039,.181)
  for(const u of [.029,span-.029]){
    k.f.box(silver,u,y+2.217,.743,1.527,.041,.051,Math.PI/2,.229)
    box(glass,u,-.514,y+1.042,.036,1.053,2.076)
  }
  for(let j=0;j<4;j++)box(lamp,.719+j*1.189,.18,y+2.324,.685,.064,.039)
  surface(door,.026,y+2.229,1.261,.177,c=>{
    c.fillStyle='#233a49';c.fillRect(0,0,1.261,.177);t(c,'GS25   고대타운점',.632,.089,.085,1.073,white)
  })
}
function atm7(e:RowKit){
  const {box,surface,dark,silver,lettering:t}=e,u=atm[1]-cut,w=l-cut,navy=e.paint('#1a468c')
  frontage(e,0,w,0,y,y+2.364)
  surface(w/2,-.012,y+1.162,w-.293,2.277,c=>{
    e.gradient(c,w,2.277,'#70a4af','#3a899f')
    for(let i=0;i<w;i+=.019){c.fillStyle='#e7ffff28';c.fillRect(i,0,.006,2.277)}
    t(c,'Lifestyle Platform',.823,.642,.149,1.508,'#aed0d3')
    t(c,'GS25',.796,.973,.408,1.382,'#2c788c')
  })
  box(navy,u,-.463,y+.947,.791,.849,1.901)
  box(dark,u,-.894,y+1.182,.714,.047,1.065)
  box(silver,u,-.928,y+1.152,.477,.052,.394)
  surface(u,-.963,y+1.152,.434,.353,c=>{
    e.gradient(c,.434,.353,'#0b2d51','#2580a3')
    t(c,'현금자동지급기',.217,.076,.044,.366,white)
    for(let i=0;i<6;i++){
      c.fillStyle='#eaf5f9';c.fillRect(.018+i%2*.206,.134+Math.floor(i/2)*.067,.191,.053)
    }
  },1,1,493)
  box(dark,u,-.968,y+.836,.648,.191,.138)
  box(silver,u,-1.066,y+.893,.351,.122,.031)
  e.round(e.gold,u-.271,-.667,y+1.948,.068,.093)
  surface(u,-.901,y+1.803,.756,.159,c=>{
    c.fillStyle='#1c609e';c.fillRect(0,0,.756,.159);t(c,'ATM',.378,.084,.125,.461,white)
  })
  for(const s of [-1,1])surface(u+s*.401,-.46,y+1.198,.737,.911,c=>{
    e.gradient(c,.737,.911,'#405188','#223864')
    t(c,'24시간 365일',.368,.161,.088,.662,white)
    t(c,'은행공용 금융서비스',.368,.303,.067,.641,white)
    t(c,'ATM',.368,.529,.183,.665,white);t(c,'현금자동지급기',.368,.739,.086,.661,white)
  }).rotation.y=s*Math.PI/2
  box(silver,w-.203,-.654,y+6.096,.14,1.275,1.881)
  for(const s of [-1,1])surface(w-.203+s*.076,-.654,y+6.096,1.25,1.862,c=>{
    c.fillStyle='#303139';c.fillRect(0,0,1.25,1.862)
    t(c,'GS',.626,.464,.56,1.024,white);t(c,'25',.626,.969,.564,.966,blue)
    t(c,'Lifestyle',.626,1.416,.134,.884,white);t(c,'Platform',.626,1.598,.134,.882,white)
  }).rotation.y=s*Math.PI/2
}
export function townFront(k:RowKit,c:RowKit,e:RowKit,door:number){
  fascia(k,core,lip);fascia(c,0,span);fascia(e,0,l-cut)
  posters(k);freezer(c,door);atm7(e)
  const plastic=k.paint('#dc6146'),h=y-.43
  for(const [u,d] of barriers){
    k.round(plastic,u,d,h+.099,.214,.198)
    k.round(plastic,u,d,h+.327,.069,.302)
    k.box(plastic,u,d,h+.632,.318,.114,.359)
    k.surface(u,d-.063,h+.632,.281,.101,ctx=>{
      ctx.fillStyle=white;ctx.fillRect(0,0,.281,.101);k.lettering(ctx,'주차금지',.141,.054,.051,.241,'#ac3e28')
    })
  }
  k.round(k.slate,.082,-1.572,y+4.621,.083,10.39)
  k.box(k.silver,.082,-1.761,y+3.519,.053,.413,.062)
  k.surface(.082,-1.971,y+3.934,.861,.861,c=>{
    c.beginPath();c.arc(.43,.43,.412,0,7);c.fillStyle='#c51f25';c.fill()
    c.beginPath();c.arc(.43,.43,.326,0,7);c.fillStyle=white;c.fill()
    c.strokeStyle=ink;c.lineWidth=.075;c.beginPath();c.moveTo(.52,.691);c.lineTo(.52,.36);c.lineTo(.248,.36);c.stroke()
    c.fillStyle=ink;c.beginPath();c.moveTo(.193,.36);c.lineTo(.377,.225);c.lineTo(.377,.495);c.fill()
    c.strokeStyle='#c51f25';c.lineWidth=.078;c.beginPath();c.moveTo(.165,.165);c.lineTo(.696,.696);c.stroke()
  },.999)
  k.surface(.082,-1.958,y+3.087,.804,.699,ctx=>{
    ctx.fillStyle=white;ctx.fillRect(0,0,.804,.699)
    k.lettering(ctx,'→',.402,.222,.363,.694,'#214995')
    k.lettering(ctx,'일방통행',.402,.529,.136,.727,ink)
  })
}
