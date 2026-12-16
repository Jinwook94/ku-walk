import type {Group} from 'three'
import {createRowKit,type RowKit} from './ku-anam138'
import {slab} from './chamsari-slab'
import {frontage} from './chamsari-glazing'
import {monthlyFrame,monthCorner,monthSouth,monthOutline,storeY,cafeY,riceY,pingY,pingFlight,pingHeight,pingTables,cuShelves,riceTables,cafeFixtures,monthlySigns} from './chamsari-monthliv-layout'

const cornerWidth=3.46*Math.SQRT2

function basement(k:RowKit,s:RowKit,diag:RowKit){
  const {box,dark,ivory,wood,silver,lamp,paint}=k
  const blue=paint('#1b5992'),oak=paint('#90623f')
  slab(k,oak,monthOutline,pingY-.14,pingY)
  for(const u of [.064,13.51])box(ivory,u,u<1?9.54:9.28,22.82,.13,u<1?12.16:18.56,3.67)
  box(ivory,8.52,.076,22.88,10.12,.152,3.87)
  box(ivory,6.79,18.48,22.88,13.58,.16,3.89)
  diag.box(diag.wall,cornerWidth/2,.062,22.88,cornerWidth,.124,3.86)
  box(ivory,3.24,15.62,22.78,6.48,.18,3.75)
  box(wood,9.71,17.08,cafeY-.098,7.74,2.96,.196)
  const {start,run,rise,count}=pingFlight
  box(dark,start/2,17.08,cafeY-.126,start,2.96,.252)
  for(let i=0;i<count;i++){
    const u=start+(i+.5)*run,h=pingHeight(u)
    box(k.slate,u,17.08,h-.127,run,2.78,.254)
    box(silver,u-run/2+.013,17.08,h-.008,.027,2.78,.016)
    if(i%4===0)box(silver,u,18.23,h+.425,.045,.051,.85)
  }
  box(silver,start+count*run/2,18.23,(cafeY+pingY)/2+.81,Math.hypot(run,rise)*count,.053,.052,-Math.atan2(rise,run))
  box(ivory,6.79,18.47,26.43,13.58,.18,3.75)
  box(ivory,5.83,17.08,26.39,.14,2.96,3.86)
  for(const {u,d} of pingTables){
    const h=pingY+.76
    for(const du of [-1.13,1.13])for(const dd of [-.58,.58])
      box(dark,u+du,d+dd,pingY+.34,.052,.052,.685)
    box(blue,u,d,h-.043,2.74,1.525,.086)
    for(const q of [-.75,0,.75])box(ivory,u,d+q,h+.003,2.74,q?.018:.006,.006)
    for(const q of [-1.36,1.36])box(ivory,u+q,d,h+.003,.018,1.525,.006)
    box(dark,u,d,h+.078,.018,1.79,.152)
    box(ivory,u,d,h+.159,.021,1.79,.012)
    box(lamp,u,d,pingY+3.32,1.97,.186,.042)
  }
  const {surface,lettering,gradient}=s
  s.box(s.dark,1.47,.043,27.79,2.94,.23,1.49)
  surface(1.47,-.084,27.81,2.93,1.32,c=>{
    gradient(c,2.93,1.32,'#4d414b','#382e34')
    c.fillStyle='#df3a54';c.beginPath();c.ellipse(.425,.544,.19,.25,.68,0,7);c.fill()
    c.fillStyle='#ede0c9';c.fillRect(.251,.718,.072,.19)
    lettering(c,'프리존 탁구',1.763,.68,.463,2.06,'#fff',true)
  })
  for(const [a,b] of [[0,.61],[2.21,2.94]])s.box(s.ivory,(a+b)/2,.07,25.87,b-a,.15,2.42)
  surface(2.55,-.028,25.84,.615,1.96,c=>{
    gradient(c,.615,1.96,'#f3efdb','#c4bfaf')
    lettering(c,'프리존',.303,.23,.119,.55,'#232331')
    lettering(c,'탁구',.303,.555,.256,.56,'#b13936')
    for(const [i,t] of ['30분','7,000원','60분','11,000원'].entries())
      lettering(c,t,.307,1.01+i*.212,.116,.564,'#25222b')
  })
  s.box(s.green,1.44,-.24,cafeY-.027,2.77,.57,.052)
}

function convenience(k:RowKit,s:RowKit,diag:RowKit){
  const {box,ivory,wall,dark,glass,silver,lamp,random}=k
  slab(k,ivory,[[0,3.46],[3.46,0],[7.55,0],[7.55,10.37],[0,10.37]],storeY-.282,storeY)
  box(wall,3.775,10.37,26.51,7.55,.14,3.77)
  box(ivory,7.55,5.18,26.51,.16,10.36,3.77)
  const packs=[ivory,k.red,k.gold,k.green,k.paint('#337eb1'),k.paint('#db663f')]
  for(const [a,b,n,f] of cuShelves){
    const m=(a+b)/2,d=(n+f)/2,w=b-a,l=f-n
    const fridge=a<1||n>9
    const count=n<1?3:fridge?7:5
    for(let i=0;i<count;i++){
      const y=storeY+.146+i*.294
      box(fridge?silver:wall,m,d,y,w,l,.049)
      const span=Math.max(w,l),items=Math.floor(span/.187)
      for(let t=0;t<items;t++){
        const x=w>l?a+w*(t+.5)/items:m,z=l>w?n+l*(t+.5)/items:d
        const h=.145+.095*random()
        box(packs[Math.floor(random()*packs.length)],x,z,y+.025+h/2,w>l?.158:w-.095,l>w?.156:l-.095,h)
        box(ivory,x,z,y+.123,w>l?.161:w-.091,l>w?.161:l-.091,.042)
      }
    }
    if(fridge){
      box(glass,m,d,storeY+1.176,w,l,2.22)
      box(lamp,m,d,storeY+2.271,w,l,.078)
    }
  }
  for(const u of [1.48,3.56,5.83])for(const d of [4.38,6.21,8.14])box(lamp,u,d,28.32,1.48,.131,.073)
  const purple=k.paint('#502572')
  for(const [kit,l,r,entry] of [[s,8.19,15.1,false],[diag,0,cornerWidth,true],[k,3.46,7.55,false]] as const){
    const {box,surface,gradient,lettering}=kit
    const w=r-l,m=(l+r)/2
    frontage(kit,l,r,entry?2.91:0,storeY,27.435)
    box(purple,m,-.124,27.96,w,.47,1.052)
    surface(m,-.371,27.96,w,1.009,c=>{
      gradient(c,w,1.01,'#382052','#8651aa')
      const x=kit===k?-.46:w*.437
      c.fillStyle='#afd139';c.beginPath();c.roundRect(x+.71,.193,w-x-.78,.611,.24);c.fill()
      if(kit!==k){
        c.fillStyle='#b1d350';c.beginPath();c.roundRect(.142,.193,x-.766,.611,.265);c.fill()
        lettering(c,'Nice to',x/2-.229,.506,.312,x-.97,'#612f83')
        lettering(c,'CU',x,.504,.876,1.273,'#fff')
      }else{
        c.fillStyle='#e6e1eb';c.beginPath();c.roundRect(w-1.43,.106,1.39,.817,.28);c.fill()
        lettering(c,'고대점',w-.756,.514,.164,1.16,'#614373')
      }
    })
    const canvas=kit.paint(entry?'#33343a':'#652059')
    box(canvas,m,-.544,27.37,w,1.08,.072)
    box(canvas,m,-1.037,27.269,w,.085,.171)
    for(const j of [l+.12,r-.12]){
      box(kit.silver,j,.025,26.21,.127,.18,2.69)
      box(kit.silver,j,-.51,27.31,.045,1.05,.061)
    }
    if(!entry)box(kit.paint('#9fc8c2',.7),m,.009,25.72,w,.021,1.46)
  }
  for(const [u,w] of [[1.29,1.41],[4.14,.74]]){
    diag.surface(u,-.035,26.22,w,1.84,c=>{
      diag.gradient(c,w,1.84,'#f2e5cc','#6bacbb')
      diag.lettering(c,'CU',w/2,.333,.272,w*.78,'#653c8a')
      for(let j=0;j<3;j++){
        c.fillStyle=['#6684b3','#cc7773','#e9cf64'][j];c.fillRect((.09+j*.29)*w,.61,w*.231,.72)
      }
      diag.lettering(c,'1 + 1',w/2,1.572,.25,w*.8,'#fff7df')
    })
  }
  const [a,d,w,l]=monthlySigns[0],blue=k.paint('#1c429b')
  box(blue,a,d,25.69,w,l,1.93)
  box(dark,a,d-.403,25.726,.644,.093,.937)
  box(silver,a,d-.509,25.425,.63,.249,.082)
  k.surface(a,d-.399,26.41,.704,.269,c=>{
    k.gradient(c,.704,.269,'#225b98','#23487d')
    k.lettering(c,'은행공동 365',.352,.136,.092,.626,'#fff')
  })
  k.surface(a,d-.457,25.89,.51,.32,c=>{
    k.gradient(c,.51,.32,'#74aec9','#315077')
    for(let i=0;i<4;i++){c.fillStyle='#c2d4d8';c.fillRect(.043,.03+i*.071,.391,.038)}
  })
  k.surface(6.184,-.042,26.83,.3,.34,c=>{
    k.gradient(c,.3,.34,'#2d334d','#1b2944')
    k.lettering(c,'56',.15,.196,.165,.236,'#fff')
  })
}

function dining(k:RowKit){
  const {box,wood,wall,dark,ivory,lamp,silver,lettering,gradient,surface,random}=k
  box(wood,10.565,5.19,riceY-.213,6.03,10.38,.426)
  box(wall,13.51,9.28,26.6,.14,18.56,3.99)
  box(wood,10.57,10.291,26.64,6.02,.158,3.67)
  for(const {u,d} of riceTables){
    box(wood,u,d,riceY+.74,1.43,.94,.076)
    for(const t of [-.51,.51]){
      box(dark,u+t,d,riceY+.368,.071,.64,.736)
      box(wood,u,d+t*1.11,riceY+.22,1.26,.261,.44)
      k.round(ivory,u+t*.71,d,riceY+.816,.15,.075)
      k.round(k.gold,u+t*.71,d,riceY+.861,.126,.022)
    }
    box(lamp,u,d,28.303,.307,.3,.077)
  }
  frontage(k,7.56,13.49,10.06,riceY,27.56)
  box(k.slate,10.565,.01,28.014,6.03,.321,.966)
  surface(10.565,-.16,28.014,6.016,.96,c=>{
    gradient(c,6.02,.96,'#3e465b','#6c7181')
    c.strokeStyle='#dfc480';c.lineWidth=.034;c.strokeRect(.031,.04,5.95,.88)
    lettering(c,'행 복 은',1.527,.487,.545,2.31,'#f5f1e9')
    lettering(c,'간 장 밥',4.456,.487,.54,2.19,'#f5f1e9')
    c.fillStyle='#e7d194';c.beginPath();c.arc(2.995,.363,.342,0,Math.PI);c.fill()
    lettering(c,'福',2.995,.514,.212,.268,'#28252a')
  })
  box(wall,10.55,-.498,27.459,5.92,1.016,.083)
  box(k.green,10.15,-.226,riceY-.042,2.29,.46,.081)
  for(const [u,d,w,h] of [[8.44,-.018,1.52,2.18],[11.957,-.018,1.967,2.18],[7.79,-.52,.56,1.54],[12.99,-.58,.64,1.54]]){
    const board=d<-.1
    if(board){
      box(dark,u,d,25.709,w+.037,.098,1.615)
      box(dark,u,d,24.969,w+.083,.607,.099)
    }
    surface(u,d-.06,board?25.73:26.261,w,h,c=>{
      gradient(c,w,h,board?'#352c2e':'#c7b697',board?'#7f635b':'#dfd9c9')
      const n=board?1:2
      for(let j=0;j<n;j++)for(let i=0;i<3;i++){
        const x=(j+.5)*w/n,y=(i+.5)*h/3,r=Math.min(h/6,w/n*.462)
        c.fillStyle='#322a22';c.beginPath();c.arc(x,y,r*.919,0,7);c.fill()
        for(let t=0;t<75;t++){
          const a=t*1.9,b=r*Math.sqrt(random())*.718
          c.fillStyle=['#f2e3b9','#a25f37','#dbb65a','#648949','#90412c'][Math.floor(random()*5)]
          c.beginPath();c.arc(x+Math.cos(a)*b,y+Math.sin(a)*b,r*.136,0,7);c.fill()
        }
      }
    })
  }
  box(silver,13.42,-.067,26.35,.078,.087,2.43)
}

function coffee(s:RowKit){
  const {box,wood,dark,ivory,slate,lamp,surface,gradient,lettering}=s
  const navy=s.paint('#17284c')
  box(s.tile,5.565,4.41,cafeY-.18,5.13,8.82,.36)
  box(wood,5.565,8.771,26.486,5.13,.15,3.78)
  box(s.wall,4.09,11.19,26.49,8.16,4.77,3.83)
  for(const u of [2.96,8.12])box(ivory,u,4.39,26.542,.151,8.78,3.76)
  for(const [a,b,n,f] of cafeFixtures){
    const u=18.56-(n+f)/2,d=(a+b)/2
    box(wood,u,d,cafeY+.495,f-n,b-a,.99)
    box(dark,u,d,cafeY+1.013,f-n,b-a,.064)
    for(let i=0;i<6;i++){
      const x=f-n>1?18.56-f+(i+.5)*(f-n)/6:u,z=b-a>1.7?a+(i+.5)*(b-a)/6:d
      s.round(i%2?ivory:navy,x,z,cafeY+1.161,.073,.223)
    }
    box(lamp,u,d,28.279,.25,.36,.089)
  }
  frontage(s,3.07,8.073,5.65,cafeY,27.25)
  box(ivory,5.565,-.09,27.879,5.25,.36,1.331)
  surface(5.565,-.282,27.89,5.239,1.3,c=>{
    gradient(c,5.24,1.3,'#dfddd7','#fcfcf5')
    lettering(c,'16oz',2.62,.413,.49,1.47,'#203557',true)
    lettering(c,'CAFE  16oz  COFFEE',2.62,.891,.29,3.52,'#162033')
  })
  box(navy,5.565,-.49,27.199,5.25,1.04,.087)
  surface(5.565,-1.027,27.106,5.238,.234,c=>{
    gradient(c,5.24,.24,'#162546','#2b3f60')
    lettering(c,'SPECIALTY COFFEE',2.62,.124,.158,3.55,'#fff')
  })
  for(const u of [3.68,7.42]){
    box(ivory,u,.088,25.93,.82,.316,2.58)
    surface(u,-.088,25.917,.8,1.828,c=>{
      gradient(c,.8,1.83,'#fff8ee','#e7e7df')
      lettering(c,u<5?'수박주스':'아메리카노',.4,.336,.144,.736,'#3a4a5b')
      lettering(c,u<5?'3500':'1000',.4,.722,.248,.735,'#20212e')
      c.fillStyle=u<5?'#d35343':'#563a2b';c.fillRect(.192,.994,.414,.634)
    })
  }
  for(const u of [4.59,6.76]){
    box(slate,u,.288,25.55,.113,.143,1.82)
    box(dark,u,.261,26.09,.428,.148,.737)
  }
}

function curtain(k:RowKit,l:number,r:number,y:number,h:number,n:number){
  const w=r-l,m=(l+r)/2
  k.surface(m,-.025,y,w,h,c=>{
    k.gradient(c,w,h,y<31?'#293039':'#496077','#181a21')
    for(let i=0;i<n;i++){
      c.fillStyle=i%3===1?'#b2c6cf1f':'#15162229'
      c.fillRect(i*w/n,0,w/n,h)
      const t=h*(.47+.33*k.random())
      c.fillStyle='#afb4b520';c.fillRect(w*i/n,t,w/n,h-t)
      c.fillStyle='#24232a66'
      for(let j=0;j<3;j++)c.fillRect(w*(i+.11+j*.3)/n,t+.13,w/n*.22,h*.155)
    }
    for(let j=0;j<4;j++){
      c.strokeStyle='#17181877';c.lineWidth=.012
      c.beginPath();c.moveTo(0,h*.32+j*.056);c.quadraticCurveTo(w/2,h*.71,w,h*.29+j*.102);c.stroke()
    }
  },1,1,96)
  for(let i=0;i<=n;i++)k.box(k.dark,l+w*i/n,-.079,y,.084,.114,h)
  for(const t of [-.5,-.136,.5])k.box(k.dark,m,-.081,y+h*t,w,.12,.075)
}

function upper(k:RowKit,s:RowKit,diag:RowKit){
  const scarlet=k.paint('#c44440'),white=k.paint('#f4efe6')
  slab(k,k.slate,monthOutline,28.39,28.59)
  slab(k,scarlet,monthOutline,28.59,32.49)
  const upperOutline=[[0,3.46],[3.46,0],[9.59,0],[9.59,18.56],[0,18.56]]
  slab(k,scarlet,upperOutline,32.49,39.35)
  slab(k,white,upperOutline,39.35,39.67)
  for(const [kit,l,r,n] of [[k,3.46,9.59,6],[s,3.01,15.1,10],[diag,0,cornerWidth,4]] as const){
    curtain(kit,l,r,29.94,2.59,n)
    curtain(kit,l,r,33.81,2.29,n)
    curtain(kit,l,r,37.16,2.22,n)
    for(const y of [31.29,32.52,35.04,35.96,38.35])kit.box(k.slate,(l+r)/2,-.053,y,r-l,.127,.054)
    kit.box(white,(l+r)/2,-.24,38.994,r-l,.562,1.232)
    kit.box(k.dark,(l+r)/2,-.56,39.613,r-l,.12,.114)
    if(kit!==diag){
      const w=kit===k?5.65:6.41,m=kit===k?6.42:10.87
      kit.surface(m,-.203,32.01,w,1.17,c=>{
        c.textAlign='center';c.font='bold 1.06px Georgia,serif'
        for(let i=10;i>=0;i--){
          c.fillStyle=i?'#2b1e29':'#f5edf2'
          c.fillText('MONTHLIV',w/2,.799+i*.014,w-.06)
        }
        kit.lettering(c,'by 독립생활',w*.5,1.029,.137,1.46,'#fff')
      },.999)
    }else kit.surface(2.19,-.147,31.91,3.51,.95,c=>kit.lettering(c,'by 독립생활',1.755,.51,.516,3.43,'#fff'),.999)
  }
  curtain(k,9.68,11.69,29.94,2.59,2)
  k.box(white,9.59,-.194,34.03,.682,.428,11.19)
  s.box(white,3.27,-.197,34.02,.639,.437,11.21)
  for(const kit of [k,s])for(const y of [31.91,35.42,38.93])kit.box(k.dark,kit===k?9.59:3.28,-.438,y,.1,.102,.418)
  s.box(white,1.48,-.079,34.14,2.96,.22,11.46)
  for(let i=0;i<62;i++)s.box(k.silver,1.48,-.195,28.56+i*.18,2.93,.012,.013)
  for(let i=0;i<9;i++)k.box(k.dark,9.76+i*.46,.25,32.99,.038,.043,1.01)
  for(const y of [32.76,33.48])k.box(k.silver,11.58,.25,y,3.84,.058,.054)
  k.box(k.slate,11.11,4.12,34.37,3.12,5.7,.11,-.147)
}

function street(k:RowKit,s:RowKit){
  for(const a of [13.57,16.61])k.round(k.silver,a,.29,26.39,.046,2.98)
  k.surface(15.09,.21,27.51,3.11,.713,c=>{
    k.gradient(c,3.11,.713,'#883738','#562b35')
    k.lettering(c,'MONTHLIV',1.33,.267,.347,2.39,'white')
    k.lettering(c,'출입구    2F · 3F · 4F',1.36,.556,.139,2,'#faf3e7')
    k.lettering(c,'↑',2.801,.36,.5,.44,'#fff')
  })
  const [u,d]=monthlySigns[3],a=18.56-d
  s.round(s.silver,a,u,26.079,.065,3.55)
  s.surface(a,u-.088,27.49,.838,.839,c=>{
    c.fillStyle='#dc2533';c.beginPath();c.arc(.419,.419,.414,0,7);c.fill()
    c.fillStyle='#fff';c.fillRect(.105,.35,.628,.139)
    s.lettering(c,'진입금지',.419,.42,.132,.568,'#251a28')
  },.999)
  s.surface(a,u-.091,26.921,1.01,.261,c=>{
    s.gradient(c,1.01,.261,'#fff','#d9dfdb')
    s.lettering(c,'일방통행  →',.505,.13,.174,.905,'#131921')
  })
}

export function addMonthliv(world:Group){
  const k=createRowKit(world,monthlyFrame),s=createRowKit(world,monthSouth),diag=createRowKit(world,monthCorner)
  basement(k,s,diag)
  convenience(k,s,diag)
  dining(k)
  coffee(s)
  upper(k,s,diag)
  street(k,s)
  const kits=[k,s,diag]
  for(const kit of kits){
    kit.g.name='고려대로24길 56 · MONTHLIV'
    kit.f.attach(kit.g)
  }
  return {dispose(){for(const kit of kits){
    world.remove(kit.g)
    for(const r of kit.resources)r.dispose()
  }}}
}
