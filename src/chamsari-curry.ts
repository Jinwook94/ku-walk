import {alleyShell} from './chamsari-alley-shell'
import type {Group} from 'three'
import {createRowKit,type RowKit} from './ku-anam138'
import {curryFloor as floor,curryRow,curryShop,curryY as y,flight,dining} from './chamsari-curry-layout'

function upstairs(k:RowKit){
  const {box,surface,gradient,lettering,wall,silver,dark,ivory,glass}=k
  const blue=k.paint('#404d61')
  for(let n=1;n<=3;n++){
    const b=floor(n),sill=n===1?.61:.93
    box(wall,3.84,.068,b+sill/2,7.68,.136,sill)
    box(wall,3.84,.068,b+3.075,7.68,.136,.69)
    for(const u of [.216,7.46])box(wall,u,.068,b+1.71,.432,.136,flight)
    for(const u of [7.83,10.211])box(ivory,u,.032,b+1.71,.318,.228,flight)
    box(blue,9.02,.04,b+1.71,2.065,.16,flight)
    for(const t of [.46,2.58])box(silver,9.02,-.065,b+t,2.08,.098,.076)
    const h=2.73-sill
    box(glass,3.84,.097,b+sill+h/2,6.83,.023,h)
    for(let i=0;i<=10;i++){
      const u=.427+i*.682
      box(i===5&&n>1?wall:silver,u,.012,b+sill+h/2,i===5&&n>1?.28:.058,.154,h)
      if(i<10&&i%3===0)box(dark,u+.34,.074,b+2.37,.681,.068,.036)
    }
    for(const t of [sill,2.73])box(silver,3.84,.015,b+t,6.89,.165,.074)
    surface(3.84,-.09,b+1.71,7.68,flight,c=>{
      c.fillStyle='#857e72'
      for(let i=0;i<64;i++)c.fillRect(i*.12,0,.005,flight)
      for(let i=0;i<15;i++)c.fillRect(0,i*.24,7.68,.008)
      c.clearRect(.425,.69,6.83,h)
    },.58,1,110)
    if(n>1)for(let i=0;i<10;i++)box(i%3===1?blue:k.grey,.77+i*.682,.194,b+2.21,.661,.033,1.06)
  }
  box(wall,3.84,-.146,floor(2)+.08,7.61,.289,1.23)
  surface(3.84,-.299,floor(2)+.08,7.59,1.22,c=>{
    gradient(c,7.6,1.23,'#ada4a3','#d1c8bf')
    c.fillStyle='#534b4b';c.fillRect(5.75,0,1.85,1.23)
    c.font='.51px Georgia,serif';c.fillStyle='#272127';c.fillText('Signature kitchen',.4,.786,5.04)
    lettering(c,'鶯鶯',6.66,.424,.51,1.27,'#eee',true)
    lettering(c,'made by',6.66,.931,.192,1.17,'#fff',true)
  })
}

function patio(k:RowKit){
  const {box,surface,gradient,lettering,ivory,dark,silver,wood,lamp}=k
  const coffee=k.paint('#593e33'),cream=k.paint('#e7d5ba')
  box(coffee,3.745,-1.09,y-.121,7.49,2.18,.24)
  for(let i=0;i<17;i++)box(i%4?coffee:wood,3.745,-.066-i*.128,y-.013,7.48,.122,.026)
  box(cream,3.745,-.104,y+3.279,7.49,.411,1.413)
  for(const h of [2.615,3.981])box(dark,3.745,-.138,y+h,7.57,.48,.078)
  const logo=(c:CanvasRenderingContext2D,x:number,t:number)=>{
    lettering(c,'MAKE YOUR OWN CURRY',x,t-.391,.091,1.41,'#31261d')
    lettering(c,'BAKAUMA',x,t-.092,.424,2.18,'#191616')
    lettering(c,'C U R R Y',x,t+.202,.179,1.09,'#191616')
    lettering(c,'〈 Build your perfect curry 〉',x,t+.418,.136,1.91,'#a31f18',true)
  }
  surface(3.745,-.316,y+3.29,7.47,1.312,c=>{
    gradient(c,7.48,1.32,'#b8a084','#ecdbc2');logo(c,3.735,.641)
  })
  for(const u of [.1,3.08,7.351])box(ivory,u,.012,y+1.33,.241,.316,2.66)
  box(cream,6.12,.027,y+.541,2.517,.298,1.082)
  box(silver,6.12,-.013,y+1.101,2.54,.44,.056)
  surface(6.12,-.131,y+.544,2.49,1.056,c=>{
    gradient(c,2.51,1.06,'#bfaa94','#f8e8cb');c.translate(.174,.538);c.scale(.86,.86);logo(c,1.245,.11)
  })
  for(const u of [3.42,4.802]){
    box(k.glass,u,.514,y+1.206,.025,.948,2.412)
    for(const d of [.056,.974])box(dark,u,d,y+1.206,.049,.05,2.412)
    box(silver,u,.811,y+1.082,.096,.036,.417)
  }
  for(let i=0;i<13;i++){
    const d=-.404-i*.151
    box(coffee,3.74,d,y+2.69+i*.151*-.207,7.61,.164,.044)
  }
  box(silver,3.74,-2.287,y+2.304,7.65,.061,.057)
  box(coffee,3.74,-2.27,y+2.21,7.62,.035,.158)
  for(const u of [.134,7.328]){
    k.f.box(silver,u,y+2.46,1.31,1.94,.046,.052,Math.PI/2,.208)
    box(dark,u,-.194,y+1.986,.124,.091,.177)
    box(lamp,u,-.194,y+1.88,.104,.085,.038)
  }
  for(const u of [.94,2.36]){
    box(dark,u,-1.31,y+.733,.89,.66,.068)
    for(const s of [-1,1]){
      box(dark,u,-1.31+s*.53,y+.437,.491,.381,.054)
      for(const a of [-1,1]){
        box(dark,u+a*.339,-1.31+s*.237,y+.351,.047,.047,.702)
        box(dark,u+a*.201,-1.31+s*.69,y+.413,.033,.033,.826)
      }
      box(dark,u,-1.31+s*.69,y+.774,.446,.042,.136)
    }
  }
  box(dark,6.05,-.64,y+.452,2,.514,.068)
  box(dark,6.05,-.399,y+.668,2,.068,.235)
  for(const u of [5.24,6.86])box(dark,u,-.4,y+.42,.063,.079,.84)
  surface(3.08,-.183,y+1.146,.503,1.26,c=>{
    gradient(c,.51,1.27,'#fbefd9','#d4c3aa')
    lettering(c,'BAKAUMA',.25,.086,.066,.429,'#342712')
    for(let i=0;i<12;i++){
      const x=.117+i%2*.261,t=.212+Math.floor(i/2)*.187
      c.fillStyle='#894e24';c.beginPath();c.ellipse(x,t,.073,.057,0,0,7);c.fill()
      lettering(c,['카레','돈카츠','치킨','토핑'][i%4],x,t+.085,.032,.19,'#382121')
    }
  })
}

function pubSigns(k:RowKit){
  const {box,surface,gradient,lettering,ivory}=k
  const sign=(c:CanvasRenderingContext2D)=>{
    gradient(c,2.89,1.53,'#bcbac3','#ede9e0')
    lettering(c,'since 2008',2.33,.124,.129,.926,'#a45257')
    for(const [i,a] of [...'안암골'].entries())lettering(c,a,.28,.32+i*.217,.199,.27,'#414146',true)
    lettering(c,'주 당',1.65,.507,.76,2.21,'#302935',true)
    lettering(c,'포 차',1.69,1.052,.392,1.74,'#211f28',true)
    lettering(c,'T.927-0951',1.5,1.384,.196,2,'#272330')
    c.fillStyle='#e1b528';c.beginPath();c.arc(.361,1.081,.197,0,6.29);c.fill()
  }
  box(ivory,8.93,-.182,y+3.313,2.88,.406,1.53)
  surface(8.93,-.392,y+3.313,2.877,1.526,sign)
  box(ivory,.075,-1.451,y+4.046,.163,1.023,3.42)
  for(const s of [-1,1])surface(.075+s*.086,-1.451,y+4.046,1.021,3.418,c=>{
    gradient(c,1.03,3.42,'#bcbac3','#ede9e0')
    lettering(c,'안암골',.51,.24,.202,.86,'#201d22')
    for(const [i,a] of [...'주당포차'].entries())lettering(c,a,.51,.756+i*.649,.618,.84,'#2b242b',true)
    lettering(c,'927-0951',.51,3.176,.177,.91,'#252029')
  }).rotation.y=s*Math.PI/2
  surface(10.231,-.21,y+1.187,.438,2.28,c=>{
    gradient(c,.44,2.29,'#eee','#b8afa8')
    for(const [i,s] of ['Signature','kitchen','OPEN','CLOSE','LAST ORDER'].entries())
      lettering(c,s,.219,.233+i*.271,.096,.416,'#302620')
  })
}

function diningRooms(k:RowKit){
  const {box,dark,wood,ivory,lamp,gold,wall,surface,gradient,lettering}=k
  for(const u of [.64,6.84])box(wood,u,8.607,y+1.61,1.28,.166,3.22)
  for(const h of [.49,2.86])box(wood,3.74,8.607,y+h,5,.166,.94)
  box(dark,3.74,8.508,y+2.39,5.12,.19,.126)
  box(lamp,3.74,8.54,y+2.311,4.79,.169,.032)
  box(k.tile,3.74,10.202,y+1.53,5.32,.092,3.04)
  for(const t of [1.187,1.796]){
    box(k.silver,3.74,9.892,y+t,5.24,.578,.046)
    for(let i=0;i<7;i++)for(let j=0;j<3+i%3;j++)
      k.round(i%2?ivory:wall,1.73+i*.67,9.823,y+t+.054+j*.052,.167,.051)
  }
  for(const u of [1.59,3.87,5.92]){
    box(k.silver,u,8.4,y+1.378,.043,.04,.627)
    box(dark,u,8.4,y+1.71,.51,.071,.326)
    surface(u,8.358,y+1.71,.47,.282,c=>{
      gradient(c,.48,.29,'#29211c','#4a291a')
      lettering(c,'BAKAUMA',.235,.093,.068,.42,'#fff1ca')
      lettering(c,'CURRY',.235,.194,.054,.291,'#e7b381')
    })
  }
  for(const u of [.162,7.39]){
    for(const t of [.64,1.089,2.64])box(dark,u,4.22,y+t,.088,8.44,.054)
    for(let i=0;i<12;i++)box(wood,u,.34+i*.72,y+.317,.075,.674,.612)
  }
  box(wood,3.74,8.39,y+.971,5.32,.36,.14)
  for(const n of [-1,0,1]){
    const b=floor(n)
    for(const {u,d} of dining){
      box(n===0?wood:dark,u,d,b+.752,1.47,.877,.079)
      box(dark,u,d,b+.378,.147,.144,.756)
      box(dark,u,d,b+.043,.667,.46,.059)
      for(const a of [-1,1])for(const s of [-1,1]){
        box(dark,u+a*.409,d+s*.666,b+.419,.424,.412,.068)
        box(wood,u+a*.409,d+s*.839,b+.62,.411,.05,.406)
        for(const t of [-.163,.163])box(dark,u+a*.409+t,d+s*.666,b+.204,.05,.308,.408)
      }
      box(dark,u,d,b+2.779,.021,.021,.771)
      box(gold,u,d,b+2.386,.298,.298,.144)
      box(lamp,u,d,b+2.301,.281,.281,.038)
      box(ivory,u+.46,d,b+.899,.117,.117,.216)
      box(k.red,u+.46,d,b+1.017,.12,.12,.037)
      if(n===0){
        const side=u<3?-1:1,x=side===1?7.384:.176
        box(dark,x,d,b+1.917,.064,1.342,1.011)
        surface(x-side*.04,d,b+1.917,1.22,.888,c=>{
          gradient(c,1.23,.89,'#f0d3a1','#a66839')
          c.fillStyle='#eee0c0';c.beginPath();c.ellipse(.61,.394,.48,.289,0,0,7);c.fill()
          c.fillStyle='#924214';c.beginPath();c.ellipse(.72,.414,.33,.218,0,0,7);c.fill()
          lettering(c,'BAKAUMA CURRY',.61,.789,.081,.99,'#2b1613')
        }).rotation.y=-side*Math.PI/2
      }
    }
  }
}

export function addCurry(world:Group){
  const k=createRowKit(world,curryRow)
  alleyShell(k,floor,false)
  upstairs(k)
  patio(k)
  pubSigns(k)
  diningRooms(k)
  k.g.name=curryShop.name
  k.f.attach(k.g)
  return {dispose(){world.remove(k.g);for(const r of k.resources)r.dispose()}}
}
