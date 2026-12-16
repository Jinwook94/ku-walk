import {service} from './chamsari-50-interior'
import type {Group} from 'three'
import {createRowKit,type RowKit} from './ku-anam138'
import {front50} from './chamsari-50-front'
import {yard} from './chamsari-yard'
import {base51} from './chamsari-51-layout'
import {shop50,soupShop,row50,rear51,span,mid,wide,depth,start,end,count,run,floor50 as floor,
  step50,grill50,soupTables} from './chamsari-50-layout'

const y=floor(0)
function shell(k:RowKit){
  const {box,grey,dark,wall,ivory,lamp,wood,silver}=k
  const top=floor(4)
  box(wall,wide/2,depth-.079,(top+y)/2,wide,.158,top-y)
  box(grey,wide/2,depth/2,top+.136,wide,depth,.272)
  box(wall,wide-.074,depth/2,y+1.595,.148,depth,3.19)
  box(wood,span/2,6.34,y+.508,span,.844,1.016)
  box(grey,span/2,6.34,y+1.037,span,.884,.042)
  for(let n=0;n<4;n++){
    const b=floor(n),up=n%2===0
    box(n===0?wood:ivory,span/2,depth/2,b-(n===0?.237:.09),span,depth,n===0?.474:.18)
    const a=up?0:end,l=up?start:depth
    box(grey,mid,(a+l)/2,b-.088,wide-span,l-a,.176)
    const left=n===2?start-.093:0,right=up?depth:end+.151
    box(wall,span,(right+left)/2,b+1.582,.159,right-left,3.164)
    for(const u of [1.735,4.856,7.741])for(const d of [1.452,3.702,5.944])
      box(lamp,u,d,b+2.848,.153,.781,.046)
    if(n===3)break
    box(wall,mid,(start+end)/2,b+1.582,.148,end-start+.303,3.164)
    const x=mid+(up?-.764:.764),rail=mid+(up?-1.341:1.341)
    for(let i=0;i<count;i++){
      const d=start+(i+.5)*run,t=step50(n,d)
      box(grey,x,d,t-.102,1.367,run,.204)
      box(dark,x,d+(up?-.116:.116),t-.011,1.367,.023,.022)
      if(i%3===0)box(silver,rail,d,t+.412,.031,.031,.824)
    }
    k.f.box(silver,rail,b+2.414,-(start+end)/2,Math.hypot(end-start,3.164),.041,.041,Math.PI/2,Math.atan2(up?3.164:-3.164,end-start))
  }
  box(wall,mid+.764,end-.07,floor(3)+1.565,1.378,.14,3.13)
  box(dark,mid+.764,start-.081,y+1.54,1.378,.142,3.08)
  box(grey,span/2,-.316,y-.329,span,.632,.345)
  box(wall,-.407,3.761,y+.357,.184,7.387,1.224)
  box(ivory,-.407,3.761,y+.978,.219,7.387,.087)
}
function dining(k:RowKit,soup=false){
  const b=soup?base51:y
  const {box,round,silver,dark,wood,ivory,red,leaf,green}=k
  const leather=k.paint(soup?'#462b20':'#6e2521'),pot=k.paint('#292622')
  for(const [u,d] of soup?soupTables:grill50){
    const w=soup?1.514:1.242
    box(dark,u,d,b+.366,.171,.39,.732)
    box(wood,u,d,b+.743,w,.744,.078)
    for(const s of [-1,1]){
      const z=d+s*(soup?.71:.631)
      box(dark,u,z,b+.233,w,.423,.414)
      box(leather,u,z,b+.451,w,.427,.091)
      box(leather,u,z+s*.198,b+.691,w,.053,.662)
      const x=u+s*w*.347
      round(ivory,x,d,b+.823,.102,.078)
      round(s>0?leaf:red,x,d,b+.867,.079,.019)
      round(green,x,d+.215,b+.889,.047,.214)
      round(green,x,d+.215,b+1.04,.027,.106)
      round(ivory,x,d+.215,b+.894,.049,.104)
      for(const dz of [-.236,-.262])box(silver,x,d+dz,b+.794,.232,.008,.009)
    }
    if(soup){
      round(silver,u,d,b+.813,.296,.063)
      round(pot,u,d,b+.932,.233,.185)
      round(red,u,d,b+1.026,.203,.011)
      for(const s of [-1,1])box(pot,u+s*.247,d,b+.985,.119,.062,.042)
      for(let i=0;i<8;i++)box(i%3?leaf:ivory,u+.085*Math.sin(i),d+.112*Math.cos(i),b+1.042,.106,.049,.048,i*.443)
    }else{
      round(ivory,u,d,b+.806,.26,.054)
      for(let i=0;i<11;i++)box(i%2?red:wood,u+.119*Math.sin(i),d+.137*Math.cos(i),b+.867,.112,.094,.086,i*.31)
    }
  }
}
function utility(k:RowKit){
  const {round,box,grey,dark,silver,ivory,lamp,surface,lettering}=k
  const u=-.93
  round(grey,u,-.023,y+5.584,.194,11.8)
  for(const h of [1.31,2.99,3.47,6.48,7.08,8.76,10.82])round(silver,u,-.023,y+h,.209,.069)
  for(const x of [u-.465,u+.465]){
    round(silver,x,.166,y+9.018,.238,.969)
    round(grey,x,.166,y+9.518,.261,.074)
    box(dark,x,.166,y+9.67,.071,.073,.328)
  }
  box(dark,u,.104,y+10.856,2.86,.129,.114)
  for(let i=-2;i<=2;i++)round(ivory,u+i*.604,.104,y+11.04,.081,.254)
  const blue=k.paint('#31569d')
  box(blue,u-1.342,-.076,y+3.763,2.781,.069,.644)
  surface(u-1.342,-.124,y+3.763,2.76,.627,c=>{
    k.gradient(c,2.76,.63,'#254788','#3c61a5')
    c.strokeStyle='#eee';c.lineWidth=.018;c.strokeRect(.029,.03,2.705,.57)
    lettering(c,'고려대로26길',1.362,.194,.186,1.937,'white')
    lettering(c,'Goryeodae-ro 26-gil',1.354,.401,.117,1.88,'white')
    lettering(c,'54',.209,.307,.193,.299,'white');lettering(c,'50',2.528,.307,.193,.297,'white')
  })
  box(dark,-1.373,.316,y+.731,.695,.077,1.766)
  surface(-1.373,.263,y+.731,.683,1.746,c=>{
    k.gradient(c,.685,1.75,'#992f40','#70252a')
    lettering(c,'GRAND',.341,.144,.119,.591,'white')
    lettering(c,'OPEN',.341,.285,.108,.582,'white')
    for(let j=0;j<6;j++){
      c.fillStyle='#eddddd88';c.fillRect(.055,.479+j*.196,.576,.006)
      c.fillRect(.066,.543+j*.196,.243,.026);c.fillRect(.426,.538+j*.196,.153,.042)
    }
  })
  // Overhead utility bundle and light string over the parking apron.
  for(const h of [6.46,6.54,7.11,10.94])box(dark,2.35,-.132,y+h,18.32,.032,.032,.018)
  for(let i=0;i<12;i++){
    const x=-10.16+i*.829,b=y+6.487-.445*Math.sin(i*Math.PI/11)
    box(dark,x,-.672,b,.847,.024,.022,-.153*Math.cos(i*Math.PI/11))
    round(dark,x,-.672,b-.119,.037,.237)
    round(lamp,x,-.672,b-.258,.068,.092)
  }
}
export function add50(world:Group){
  const k=createRowKit(world,row50),rear=createRowKit(world,rear51)
  const side=createRowKit(world,{x:row50.x-depth,z:row50.z,ax:1,az:0,width:1})
  const north=createRowKit(world,{x:row50.x,z:row50.z-wide,ax:-1,az:0,width:1})
  shell(k)
  front50(k,side,north)
  utility(k)
  dining(k)
  service(k,y,span,5.918,false)
  yard(rear)
  dining(rear,true)
  service(rear,base51,14.223,12.326,true)
  const kits=[k,side,north,rear]
  for(const m of kits){m.g.name=m===rear?soupShop.name:shop50.name;m.f.attach(m.g)}
  return {dispose(){for(const m of kits){world.remove(m.g);for(const r of m.resources)r.dispose()}}}
}
