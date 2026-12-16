import type {Group,Material} from 'three'
import {createRowKit,type RowKit} from './ku-anam138'
import {slab} from './chamsari-slab'
import {junctionPosts,alley60,ascent,booths,chickenY,cut60,descent,pubAscent,pubTables,pubY,rearDescent,samsungFrame,singerY,stairHeight,streetY,wingTables} from './chamsari-samsung-layout'

const outline=[[0,0],[18.8,0],[21.2,2.4],[21.2,13.5],[0,13.5]]
function stairs(k:RowKit,u:number,w:number,flight:typeof ascent,target:number,stone:Material){
  const {base,count,start,run}=flight
  for(let j=0;j<count;j++){
    const d=start+(j+.5)*run,y=stairHeight(flight,target,d)
    k.box(stone,u,d,y-.131,w,run,.262)
    k.box(k.silver,u,d-run/2+.018,y+.006,w,.036,.012)
    if(j%4===1)k.box(k.silver,u+w/2-.11,d,y+.43,.042,.045,.86)
  }
  const height=target-base,len=run*count
  k.f.box(k.silver,u+w/2-.11,(target+base)/2+.87,-start-len/2,Math.hypot(len,height),.055,.055,Math.PI/2,Math.atan2(height,len))
}

function interior(k:RowKit,n:RowKit){
  const {box,wood,wall,dark,ivory,silver,lamp,paint}=k
  const rose=paint('#945744'),navy=paint('#1b2851'),claret=paint('#702b36')
  slab(k,k.tile,outline,singerY-.21,singerY)
  box(wall,.07,6.75,25.95,.14,13.5,11.24)
  box(wall,10.6,13.43,25.95,21.2,.14,11.24)
  for(const a of [7.1,10.1])box(wall,a,3,singerY+2.16,.19,6,4.32)
  box(wall,17.97,11.54,singerY+2.16,6.46,.18,4.32)
  for(const [l,r] of [[0,7.1],[12.52,18.8]])k.underFloor(wall,(l+r)/2,.07,r-l,.14,20.38,chickenY,.17)
  box(wall,11.31,.07,22.14,2.42,.14,3.25)
  n.underFloor(n.slate,4.58,.08,9.16,.16,20.42,chickenY,.17)
  n.box(n.slate,10.15,.08,22.31,1.9,.16,3.62)
  // Enclose each stairwell above the headroom of the descending flight.
  box(navy,8.6,1.48,26.34,3,2.96,.17)
  box(navy,8.6,2.95,25.61,3,.11,1.49)
  box(navy,19.65,12.5,26.79,3.1,2,.17)
  box(navy,18.13,12.5,25.92,.14,2,1.83)
  for(const u of [7.1,10.1])box(navy,u,1.48,25.63,.178,2.96,1.57)
  box(navy,19.66,11.56,25.91,3.08,.14,1.77)
  stairs(k,8.6,2.82,descent,singerY,navy)
  stairs(n,10.12,1.78,rearDescent,singerY,n.ivory)
  for(const d of [1.29,3.56,5.61]){
    box(lamp,8.6,d,d<2?26.18:24.74,.6,.1,.065)
    n.box(n.lamp,10.13,d,d<3?26.62:24.74,.59,.124,.063)
  }
  box(navy,8.6,.34,descent.base-.108,2.92,.68,.216)
  n.box(n.slate,10.13,.206,rearDescent.base-.11,1.8,.412,.22)
  for(const a of booths){
    for(const x of [a-1.435,a+1.435])box(navy,x,2.89,singerY+1.51,.125,5.47,3.02)
    box(claret,a,.71,singerY+.44,2.72,1.08,.88)
    box(dark,a,.131,singerY+1.79,1.88,.116,1.08)
    k.surface(a,.202,singerY+1.79,1.76,.97,c=>{
      k.gradient(c,1.76,.97,'#281965','#4a367e')
      k.lettering(c,'GOLDEN SINGER',.88,.47,.203,1.56,'#ffda87')
    }).rotation.y=Math.PI
    box(lamp,a,3.63,singerY+2.93,1.18,.14,.061)
  }
  for(const u of [3.42,8.88,13.57,17.88])box(lamp,u,8.11,24.84,1.12,.22,.06)
  slab(k,wood,[[0,0],[7.1,0],[7.1,2.96],[10.1,2.96],[10.1,9],[12.52,9],[12.52,13.5],[0,13.5]],chickenY-.17,chickenY)
  slab(k,wood,[[12.52,0],[18.8,0],[21.2,2.4],[21.2,11.54],[18.13,11.54],[18.13,13.5],[12.52,13.5]],chickenY-.17,chickenY)
  box(rose,11.31,2.805,chickenY-.17,2.42,1.97,.34)
  box(rose,11.31,.07,streetY-.146,2.42,.14,.292)
  stairs(k,11.31,2.23,ascent,chickenY,rose)
  stairs(k,11.31,2.23,pubAscent,pubY,rose)
  box(wall,10.1,6,26.65,.2,6,5.69)
  box(wall,10.1,1.5,27.99,.194,3,2.99)
  for(const [a,b] of [[0,1.83],[3.74,9]])box(wall,12.52,(a+b)/2,26.65,.19,b-a,5.69)
  box(wall,12.52,2.785,28.49,.19,1.91,2.02)
  box(wall,11.31,6.37,24.46,2.32,5.17,1.16)
  for(const [a,b] of [[0,10.1],[12.52,18.8]])box(wood,(a+b)/2,6.75,pubY-.09,b-a,13.5,.18)
  slab(k,wood,[[18.8,0],[21.2,2.4],[21.2,13.5],[18.8,13.5]],pubY-.18,pubY)
  for(const [a,b] of [[0,4.36],[8.78,13.5]])box(wood,11.31,(a+b)/2,pubY-.09,2.42,b-a,.18)
  for(const u of [10.11,12.51])box(wood,u,6.67,pubY+.51,.145,4.59,1.02)
  box(wood,11.31,4.36,pubY+.51,2.42,.11,1.02)
  for(const [u,z] of [[8.61,1.59],[19.61,12.51]]){
    const rear=u>18
    box(wood,u,z,27.4,rear?3.1:2.89,rear?1.94:3,2.07)
  }
  for(const [tables,y] of [[wingTables,chickenY],[pubTables,pubY]] as const){
    for(const {u,d} of tables){
      box(dark,u,d,y+.38,.38,.32,.76)
      box(wood,u,d,y+.767,1.42,.79,.082)
      for(const a of [-.54,.54]){
        box(claret,u,d+a,y+.24,1.34,.265,.48)
        box(wood,u,d+a*1.19,y+.67,1.34,.06,.49)
      }
      k.round(silver,u,d,y+.82,.199,.032)
      for(const a of [-.46,.46])k.round(ivory,u+a,d,y+.887,.074,.154)
      box(lamp,u,d,y+2.94,.72,.18,.045)
    }
  }
  slab(k,ivory,outline,31.49,36.46)
  box(ivory,10.58,8.47,37.99,19.86,9.84,3.06)
  box(silver,10.58,8.48,39.56,20.29,10.27,.11)
  for(let j=0;j<6;j++){
    const a=2.63+3.16*j
    box(silver,a,3.5,38.14,2.27,.12,1.51)
    for(const t of [-.52,.52])box(k.slate,a+t,3.43,38.14,.97,.06,1.38)
  }
}

function golden(k:RowKit,side:boolean){
  const {box,surface,gradient,lettering}=k
  const blue=k.paint('#162956'),w=side?1.98:3,u=side?10.11:8.6
  const base=side?rearDescent.base:descent.base,top=side?27.21:26.62
  const l=side?9.36:8.14,r=side?10.76:9.88
  for(const [a,b] of [[u-w/2,l],[r,u+w/2]])box(blue,(a+b)/2,.026,(top+base)/2,b-a,.24,top-base+.1)
  box(blue,u,.026,(top+base+2.15)/2,w,.24,top-base-2.15)
  for(const a of [l,r]){
    box(k.silver,a,.13,base+1.12,.065,.09,2.24)
    box(k.glass,a,.48,base+1.11,.025,.87,2.22)
  }
  box(blue,u,-.033,(top+pubY)/2,w,.22,pubY-top)
  surface(u,-.158,(top+pubY)/2,w,pubY-top,c=>{
    const h=pubY-top
    gradient(c,w,h,'#263764','#0c1d42')
    for(let i=0;i<22;i++)for(const y of [.046,h-.046]){
      c.fillStyle='#ffe396';c.beginPath();c.arc(.06+(w-.12)*i/21,y,.029,0,7);c.fill()
    }
    lettering(c,side?'골든싱어':'GOLDEN SINGER',w/2,h*.33,.37,w-.22,'#f9c451')
    lettering(c,'코인노래연습장',w*.46,h*.693,.28,w*.78,'#e6e4dd')
    lettering(c,'B1',w*.887,h*.816,.202,.3,'#fff')
  })
  if(!side){
    surface(u+.35,-.107,26.24,1.35,.31,c=>{
      gradient(c,1.35,.31,'#a27855','#835337')
      lettering(c,'골든싱어',.675,.169,.19,1.28,'#fff')
    })
    for(let i=0;i<9;i++)box(k.slate,7.22+i*.092,-.103,24.97,.023,.034,2.21)
  }
}

function chicken(k:RowKit,l:number,r:number,base:number,north=false){
  const {box,dark,silver,glass,surface,gradient,lettering}=k
  const u=(l+r)/2,w=r-l
  const b=26.83,panel=k.paint(north?'#273342':'#c18c6c')
  box(panel,u,.006,(base+25.33)/2,w,.18,25.33-base)
  box(glass,u,.027,26.08,w,.035,1.5)
  for(const y of [25.33,26.82])box(dark,u,.018,y,w,.133,.098)
  const count=Math.ceil(w/2.6)
  for(let j=0;j<=count;j++)box(dark,l+(j/count)*w,.02,26.06,.114,.17,1.55)
  if(!north)box(k.ivory,u,-.09,25.04,w,.062,.38)
  for(let i=0;i<(w>7?2:1);i++){
    const q=w>7?l+w*(.28+i*.46):u
    surface(q,-.074,26.03,Math.min(2.61,w-.1),.84,c=>{
      const a=Math.min(2.61,w-.1)
      lettering(c,'삼성통닭',a/2,.461,.567,a-.11,'#fff',true)
      lettering(c,'삼성통닭',a/2,.452,.516,a-.154,'#211c1d',true)
      c.fillStyle='#b72a28';c.beginPath();c.arc(a*.68,.104,.082,0,7);c.fill()
    },.99)
  }
  if(!north)surface(u,-.133,25.02,w-.26,.34,c=>{
    lettering(c,l<1?'since 1981':'922-0077',(w-.26)/2,.183,.201,w-.45,'#30231d')
  },.99)
  box(panel,u,-.074,(b+pubY)/2,w,.31,pubY-b)
  surface(u,-.24,(b+pubY)/2,w,pubY-b,c=>{
    const h=pubY-b
    gradient(c,w,h,'#eeae3e','#c58732')
    c.fillStyle='#ac3129';c.fillRect(0,h-.31,w,.31)
    if(w>4){
      c.fillStyle='#eee3c8';c.beginPath();c.arc(w*.12,.65,.436,0,7);c.fill()
      lettering(c,'호 프',w*.863,.47,.321,1.17,'#a33229')
      lettering(c,'치킨전문점',w*.86,.912,.25,1.44,'#932b27')
      lettering(c,'SAMSUNG FRIED CHICKEN   배달환영  T. 922-0077 · 0075',w/2,h-.155,.18,w-.19,'#f6e9db')
    }
    lettering(c,'삼 성 통 닭',w*.48,.672,.75,w>4?w*.55:w*.92,'#204787')
  })
  box(silver,u,-.21,pubY,w,.23,.05)
}

function upper(k:RowKit,w:number,front=false){
  const {box,silver,glass,dark,wall,surface,lettering,gradient,random}=k
  const m=w/2
  box(wall,m,.025,28.78,w,.21,.64)
  box(glass,m,.095,30.21,w,.021,2.28)
  box(dark,m,.05,31.54,w,.24,.36)
  const n=Math.ceil(w/2.55)
  for(let j=0;j<=n;j++)box(dark,w*j/n,.039,30.21,.14,.19,2.36)
  for(const y of [29.13,31.29])box(silver,m,.038,y,w,.18,.07)
  if(front){
    const red=k.paint('#78433a')
    for(let j=0;j<15;j++)box(red,.16+j*.471,-.067,30.39,.054,.086,1.87)
    for(let j=0;j<5;j++)box(red,3.48,-.064,29.56+j*.436,6.92,.09,.047)
    box(k.slate,8.34,-.025,30.19,2.66,.13,2.36)
  }
  surface(m,-.019,34.47,w,3.98,c=>{
    gradient(c,w,3.98,'#c1b7ac','#dbd3c9')
    for(let j=0;j<37;j++)for(let i=0;i<w/.24+1;i++){
      c.fillStyle=random()<.5?'#3c312315':'#fffbeb33'
      c.fillRect(i*.24-j%2*.12,j*.11,.23,.101)
    }
  },1,1,78)
  for(let j=0;j<n;j++){
    const step=w/n,a=(j+.5)*step
    box(silver,a,-.074,34.19,step-.115,.1,1.59)
    for(const t of [-1,1])box(k.slate,a+t*.234*step,-.137,34.19,step*.436,.05,1.46)
  }
  for(const [l,r] of front?[[0,9.61],[9.61,w]]:[[0,w]]){
    const beer=front&&l===0,q=r-l
    box(wall,(l+r)/2,-.134,32.28,q,.315,1.47)
    surface((l+r)/2,-.301,32.28,q,1.46,c=>{
      gradient(c,q,1.46,beer?'#f7d34e':'#e5ded3',beer?'#cda73f':'#bcb9ae')
      lettering(c,beer?'오거리맥주':'오거리술집',q/2,.747,.908,q*.69,beer?'#29334a':'#231f26')
      if(!beer && q>5){
        lettering(c,'포차&선술집',q*.137,.791,.283,q*.226,'#33292a')
        lettering(c,'소주 · 호프 · 식사',q*.854,.53,.234,q*.234,'#33292a')
        lettering(c,'02.6013.2739',q*.854,1.03,.197,q*.233,'#33292a')
      }
    })
  }
  surface(m,-.112,36.02,w,.64,c=>{
    gradient(c,w,.64,'#d3cbc2','#faf1e3')
    lettering(c,'고대원룸텔    GUEST HOUSE',w/2,.33,.371,w*.89,'#292832')
  })
}

export function addSamsung(world:Group){
  const east=createRowKit(world,samsungFrame),north=createRowKit(world,alley60),angle=createRowKit(world,cut60)
  interior(east,north)
  golden(east,false)
  golden(north,true)
  chicken(east,0,7.1,23.02)
  chicken(east,12.52,18.8,23.73)
  chicken(angle,0,2.4*Math.SQRT2,23.79)
  chicken(north,0,9.12,23.78,true)
  angle.box(angle.wall,1.695,.07,22.29,3.4,.14,5.17)
  upper(east,18.8,true)
  upper(angle,2.4*Math.SQRT2)
  upper(north,11.1)
  const {box,wall,surface,lettering,gradient}=east
  box(wall,11.31,.032,27.72,2.42,.23,1.48)
  surface(11.31,-.093,27.72,2.39,1.46,c=>{
    gradient(c,2.39,1.46,'#f1e8d8','#b8ab99')
    c.fillStyle='#daa438';c.fillRect(0,0,2.39,.72)
    lettering(c,'오거리맥주',1.19,.37,.413,2.23,'#252120')
    lettering(c,'GUEST HOUSE',1.19,1.08,.286,2.13,'#282321')
  })
  box(east.paint('#293856'),12.77,-.158,25.78,.38,.057,.42)
  surface(12.77,-.193,25.78,.38,.42,c=>{
    gradient(c,.38,.42,'#2a406b','#20284a')
    lettering(c,'60',.19,.23,.234,.31,'#f1ede6')
  })
  const orange=east.paint('#d38a2c')
  for(const [i,[x,z]] of junctionPosts.entries()){
    const u=samsungFrame.z-z,d=samsungFrame.x-x
    const y=i===2?24.16:24.03
    east.round(i===2?east.silver:orange,u,d,y+3.13,i===2?.152:.098,6.53)
    if(i===2){
      for(let j=0;j<7;j++)box(j%2?east.gold:east.dark,u,d,y+.254+j*.143,.274,.274,.141)
      for(let j=0;j<4;j++)box(east.dark,u+2.6,d,29.19+j*.14,19.1,.024,.027,.029)
    }else{
      box(east.dark,u,d,y+1.97,.49,.149,.85)
      surface(u,d-.084,y+1.97,.475,.829,c=>{
        gradient(c,.475,.829,'#185a9a','#edf1f3')
        lettering(c,'CCTV',.24,.22,.124,.447,'#fff')
        lettering(c,'주정차단속',.24,.66,.092,.459,'#142437')
      })
    }
  }
  const kits=[east,north,angle]
  for(const k of kits){k.g.name='고려대로24길 60 · 삼성통닭과 골든싱어';k.f.attach(k.g)}
  return {dispose(){for(const k of kits){world.remove(k.g);for(const r of k.resources)r.dispose()}}}
}
