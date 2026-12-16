import type { Group } from 'three'
import type { Geography } from './geo'
import { createRowKit,type RowKit } from './ku-anam138'
import { exit2Frame } from './ku-anam-exit2-layout'
import { exit2Shops } from './ku-exit2-shops-layout'
import { drawExit2Street } from './ku-exit2-street'

function interior(k:RowKit,i:number){
  const {box,paint,round,glass,grey,dark,slate,silver,lamp,wood,surface,lettering}=k
  const {a,b,d,len,y,door,obstacles}=exit2Shops[i],w=b-a,x=(a+b)/2
  const white=paint('#e9e4dc'),top=paint('#b7aea3'),counter=i===1?wood:white
  box(grey,x,d+len/2,y-.6435,w,len,1.193)
  box(top,x,d+len/2,y-.0235,w,len,.047)
  box(white,x,d+len-.058,y+1.41,w,.116,2.82)
  box(white,x,d+len/2,y+2.825,w,len,.154)
  for(const u of [a+.055,b-.055])box(white,u,d+len/2,y+1.393,.11,len,2.786)
  for(const [l,r] of [[a+.1,door-.734],[door+.734,b-.1]]){
    const n=Math.ceil((r-l)/1.72)
    box(glass,(l+r)/2,d,y+1.371,r-l,.043,2.742)
    for(let j=0;j<=n;j++)box(slate,l+j*(r-l)/n,d-.014,y+1.364,.047,.092,2.728)
    for(const h of [.093,2.36])box(slate,(l+r)/2,d-.012,y+h,r-l,.084,.077)
    box(silver,(l+r)/2,d-.043,y+1.01,r-l,.015,.045)
  }
  box(glass,door-.73,d+.668,y+1.188,.042,1.336,2.376)
  box(silver,door-.73,d+1.334,y+1.18,.047,.053,2.36)
  box(silver,door-.681,d+1.21,y+1.128,.048,.041,.611)
  box(slate,door,d,y+2.55,1.495,.098,.34)
  for(let z=d+.79;z<d+len;z+=2.05)for(let u=a+.93;u<b;u+=1.83){
    box(silver,u,z,y+2.67,1.085,.145,.144)
    box(lamp,u,z,y+2.592,1.066,.126,.016)
  }
  if(i===3){
    box(dark,x,d+4.99,y+1.38,w-.22,6.33,2.76)
    for(let j=0;j<9;j++){
      box(grey,x,d+1.91+j*.256,y+.17*j+.082,w-.24,.256,.172)
      box(silver,x,d+1.806+j*.256,y+.17*j+.168,w-.25,.036,.011)
    }
    return
  }
  for(const {left,right,near,far} of obstacles){
    const u=(left+right)/2,z=d+(near+far)/2,l=right-left,t=far-near
    if(t>3){
      box(white,u,z,y+1.28,l,t,2.56)
      for(let j=0;j<5;j++)box(silver,right,z,y+.42+j*.416,.104,t,.052)
      continue
    }
    box(counter,u,z,y+.448,l,t,.896)
    box(i===1?top:white,u,z,y+.927,l+.023,t+.021,.063)
    if(i===1||near>5){
      box(dark,u,z,y+1.208,.513,.052,.312)
      box(silver,u,z,y+1.027,.081,.078,.175)
      if(i===1)continue
    }
    for(let j=0;j<Math.floor(l/.362);j++){
      const at=left+.219+j*.362
      if(i===0){
        for(const sign of [-1,1])round(slate,at+sign*.036,z,y+.974,.033,.022)
        box(dark,at,z,y+.971,.069,.012,.014)
      }else{
        box(silver,at,z,y+.989,.134,.114,.049)
        box(dark,at,z,y+1.083,.098,.033,.185)
        box(j%3?k.grey:k.red,at,z-.02,y+1.083,.084,.009,.156)
      }
    }
  }
  for(let j=0;j<3;j++){
    const h=1.41+j*.409
    box(white,x,d+len-.235,y+h,w-.26,.229,.046)
    for(let u=a+.33;u<b-.22;u+=.245)box((Math.floor(u*4)+j)%4?silver:slate,u,d+len-.234,y+h+.142,.176,.167,.226)
  }
  if(i===1)return
  for(const [j,u] of (i===4?[6.89,8.18,11.34,13.22,15.83]:i===2?[-9.65,-7.73,-2.49,-.328]:[-19.48,-16.46,-15.02]).entries()){
    const h=i===0?1.92:1.48,w=i===0?1.18:1.127
    surface(u,d-.086,y+1.26,w,h,c=>{
      k.gradient(c,w,h,['#d5e0e4','#f9ecef','#f6f6f6','#dfcee0','#b62f26'][j],['#5592bd','#705472','#dfebf3','#886c86','#e43d38'][j])
      lettering(c,i===0?'OLENS':i===4?['Galaxy','iPhone','AirPods','Galaxy','임대 문의'][j]:['Galaxy','kt','iPhone','5G'][j],w/2,.23,.174,w*.875,j===4?'white':'#24232a')
      if(j===4)return
      for(let n=0;n<3;n++){
        const cx=w*.36+n*.135
        c.beginPath();c.roundRect(cx-.142,.423+n*.073,.32,.713,.051)
        c.fillStyle=['#b9bcbf','#393943','#826076'][n];c.fill()
        for(const delta of [.048,.102,.156]){
          c.beginPath();c.arc(cx-.084,.416+n*.073+delta,.026,0,Math.PI*2);c.fillStyle='#12161a';c.fill()
        }
      }
      if(i===0)lettering(c,'OPEN',w/2,1.54,.271,1.019,'white')
    },.97,1,152)
  }
}

export function addExit2Shops(world:Group,geo:Geography){
  const k=createRowKit(world,exit2Frame)
  const {box,paint,surface,gradient,lettering,grey,slate,dark,silver,ivory,glass,random}=k
  k.g.name='안암역 2번 출구 · 고려대로 북측 점포'
  const cream=paint('#d8d3c9'),tan=paint('#bba999'),stone=paint('#837c74'),blue=paint('#4d636e')
  function sign(x:number,d:number,y:number,w:number,h:number,bg:string,name:string,ink:string,size=h*.63){
    surface(x,d,y,w,h,c=>{
      gradient(c,w,h,bg,bg);lettering(c,name,w/2,h*.526,size,w*.918,ink)
    },1,1,Math.min(223,1700/w))
  }
  function windows(l:number,r:number,d:number,y:number,h:number,n:number){
    const mid=(l+r)/2
    box(dark,mid,d,y,r-l+.124,.094,h+.12)
    box(blue,mid,d-.059,y,r-l,.032,h)
    surface(mid,d-.088,y,r-l,h,c=>{
      gradient(c,r-l,h,'#647f94','#b4b6ae')
      for(let i=0;i<47;i++){
        c.fillStyle=i%2?'#21354377':'#202c3055'
        c.fillRect(random()*(r-l),h*(.518+random()*.347),.138+random()*.656,h*.506)
      }
    },.61,1,84)
    box(glass,mid,d-.111,y,r-l,.022,h)
    for(let i=0;i<=n;i++)box(slate,l+i*(r-l)/n,d-.123,y,.056,.072,h+.054)
    box(silver,mid,d-.127,y-h/2-.034,r-l+.168,.162,.062)
  }
  exit2Shops.forEach((_,i)=>interior(k,i))
  // OLENS and the projecting blue estate-agent signs at the west end.
  const west=exit2Shops[0].y
  box(tan,-15.985,4.595,west+4.58,9.41,2.51,3.52)
  box(cream,-15.76,4.94,west+7.924,8.74,1.95,3.26)
  for(let j=0;j<9;j++)box(stone,-15.99,3.331,west+2.96+j*.391,9.38,.018,.012)
  windows(-19.21,-17.3,3.96,west+7.664,1.387,2)
  windows(-14.06,-12.67,3.96,west+7.664,1.387,2)
  sign(-17.385,3.119,west+3.026,6.588,.85,'#e1dcd3','OLENS','#282526',.48)
  sign(-12.68,3.096,west+3.01,2.831,.774,'#f9f0e5','탑부동산','#602336',.363)
  sign(-18.931,3.227,west+4.526,3.074,1.934,'#292d44','탑 부 동 산','white',.332)
  sign(-15.79,3.226,west+4.532,3.067,1.936,'#f5e9d6','20m  →','#452c1b',.412)
  sign(-12.822,3.212,west+4.532,2.074,1.93,'#242a42','탑부동산','#f7e4ae',.388)
  sign(-12.822,3.182,west+3.846,2.032,.332,'#25293d','02.923.9963','white')
  box(slate,-11.799,2.839,west+4.601,.49,1.24,2.154)
  for(const [j,t] of [...'탑부동산'].entries())sign(-11.799,2.204,west+5.388-j*.529,.494,.54,'#213975',t,j?'#f08c73':'white',.394)
  const y=exit2Shops[2].y
  box(tan,-3.92,8.64,y+5.119,14.72,8.36,4.54)
  box(slate,-3.92,4.314,y+3.154,14.72,.321,.897)
  windows(-10.93,-2.529,4.419,y+4.87,2.134,9)
  for(const u of [-9.14,-7.73,-4.02])for(let j=0;j<26;j++)box(cream,u,4.228,y+3.936+j*.075,1.32,.024,.069)
  sign(-5.01,4.092,y+3.12,1.246,.665,'#424247','kt','white',.481)
  sign(1.935,4.089,y+3.155,2.87,.833,'#313446','kt','white',.568)
  sign(2.116,4.05,y+2.529,2.039,.352,'#e2e1dc','VAPING SHOP','#1c2024')
  sign(1.183,4.031,y+2.156,.426,.269,'#213159','91-1','white')
  sign(-3.92,4.215,y+6.622,14.53,1.097,'#fff9f4','전 자 담 배   VAPING SHOP','#292938',.624)
  sign(-.744,4.198,y+6.246,2.889,.189,'#fff9f4','010-XXXX-XXXX','#3e3232')
  sign(.429,4.267,y+4.886,5.968,2.15,'#eeeade','전자담배   왜   쓰시나요?','#a3544b',.33)
  box(cream,-2.119,10.369,y+10.913,10.985,4.83,7.169)
  box(tan,-9.51,10.34,y+10.422,3.817,4.94,6.335)
  for(let j=0;j<10;j++)box(grey,-2.12,7.951,y+7.505+j*.739,10.99,.023,.015)
  for(let j=0;j<12;j++)box(grey,-7.584+j*.993,7.949,y+10.915,.016,.023,7.157)
  for(const h of [8.72,11.52,13.16]){
    for(const u of [-6.19,-2.67,.95])windows(u-.946,u+.946,7.931,y+h,1.083,2)
    windows(-10.862,-8.094,7.823,y+h,1.16,2)
  }
  box(dark,-3.127,10.34,y+14.691,6.76,4.877,.426)
  sign(-4.995,7.776,y+14.113,4.179,.755,'#a54b45','후문점','#f3dfaf',.42)
  box(tan,1.283,6.37,y+8.397,4.23,3.13,2.2)
  windows(-.521,3.031,4.803,y+8.355,1.718,2)
  const p=exit2Shops[4].y
  box(stone,10.95,8.08,p+4.921,13.54,7.26,4.16)
  for(let j=0;j<32;j++)for(let l=0;l<6;l++)
    box(j%3===0?grey:stone,5.31+l*2.257,4.429,p+3.006+j*.124,2.247,.057,.113)
  windows(6.25,16.49,4.394,p+4.46,.882,7)
  box(silver,11.312,4.058,p+3.387,10.65,.792,1.358)
  surface(11.312,3.648,p+3.387,10.65,1.358,c=>{
    gradient(c,10.65,1.358,'#777773','#c5bfb1')
    lettering(c,'PHONE SSAYU',5.35,.723,.738,8.36,'#f7f2df',true)
  },1,1,145)
  box(ivory,5.096,4.395,p+1.917,1.829,.281,3.835)
  sign(5.056,4.241,p+2.388,1.66,.315,'#f6f3e8','SERVICE','#464139',.132)
  sign(14.147,4.179,p+2.528,4.872,.241,'#eee6d1','휴대폰  ·  인터넷  ·  알뜰폰','#37383b',.147)
  drawExit2Street(k,geo)
  k.f.attach(k.g)
  return {dispose(){world.remove(k.g);for(const r of k.resources)r.dispose()}}
}
