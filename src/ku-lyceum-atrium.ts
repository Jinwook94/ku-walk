import { Color } from 'three'
import { anamSign } from './anam-signs'
import type { Wall } from './gwanak-facades'
import type { GeometryBatch, Vertex } from './meshes'
import { tube } from './traffic-fixtures'
import { lyceumPorch, lyceumPorchPoint } from './ku-station-court-layout'
import { atrium, atriumColumn, atriumDesks, atriumTables, atriumKiosk, atriumRise, atriumTread } from './ku-lyceum-atrium-layout'

const granite=new Color('#a29d98'),pale=new Color('#d0ccc3'),ivory=new Color('#dedad0')
const trim=new Color('#555350'),black=new Color('#292723'),steel=new Color('#898e8d'),chrome=new Color('#b5b7b5')
const wood=new Color('#8e512e'),oak=new Color('#ab713d'),dark=new Color('#573420'),honey=new Color('#bf9368')
const navy=new Color('#133853'),teal=new Color('#235471'),glass=new Color('#748d8a'),light=new Color('#fffce9')
const scarlet=new Color('#ce2931'),crimson=new Color('#80182c'),gold=new Color('#dbb35c')
const spines=['#ccbc99','#843339','#453f46','#928071','#455b70','#e7dec9','#767d73','#a3886e','#bacbd0','#40525a','#fff6e5'].map(c=>new Color(c))
const {left,right,front,back,entry,stair,near,far,landing,divider,steps}=atrium
const top=4*atriumRise
const at=(u:number,d:number,h:number):Vertex=>{
  const [x,z]=lyceumPorchPoint(u,d)
  return [x,lyceumPorch.floor+h,z]
}

export function drawLyceumAtrium(batch:GeometryBatch,wall:Wall,count:number) {
  const box=(l:number,r:number,a:number,b:number,y:number,h:number,c:Color,kind=6)=>
    wall.fixture(l,r,y,h,-b,-a,c,kind,1)
  const ceiling=top+3.42
  // Double-height reading area in front of the book wall.
  box(left,stair,front,far,-.18,0,granite,20)
  box(stair,right,front,landing,-.18,0,granite,20)
  box(left,stair,front,far,top-.32,top,pale,20)
  box(stair,right,front,landing,top-.32,top,pale,20)
  box(left,right,front,back,ceiling,ceiling+.12,ivory)
  box(left,right,front-.1,front,0,ceiling,ivory,21)
  box(left-.1,left,lyceumPorch.depth,far,lyceumPorch.head,top,granite,21)
  box(left-.1,left,9.52,far,0,ceiling,pale,21)
  box(right,right+.12,front,back,0,ceiling,granite,21)
  box(entry, right,back,back+.12,0,ceiling,pale,21)
  box(left,entry,far-.09,far,0,ceiling,pale,21)
  box(entry-.14,entry,far,back,0,ceiling,pale,21)
  box(entry,stair,far,back,-.17,0,pale,20)
  box(entry,stair,far,back,top-.18,top,pale,20)
  box(entry,stair,far,back,2.8,top-.18,granite,21)
  box(stair,right,front,landing,0,ceiling,granite,21)
  box(stair,stair+.13,front,far,top,ceiling,pale,21)
  box(stair,stair+.13,landing,far,top-.32,top,steel)
  for(let j=0;j<15;j++) for(let i=0;i<10;i++) {
    const l=left+i*.79,d=front+j*.76
    batch.quad(at(l,d,.006),at(l+.782,d,.006),at(l+.782,d+.752,.006),at(l,d+.752,.006),
      (i===1 || i===7) && j%4===1 ? black : (i+j)%3?granite:pale,[0,1,0],6)
  }
  for(const y of [top-.32,ceiling]) {
    const roof=y===ceiling?back:far
    for(let u=left+.87;u<stair;u+=1.84) for(let d=front+.83;d<roof;d+=1.99) {
      wall.round(u,-d,y-.045,y,.111,.114,steel)
      wall.round(u,-d,y-.055,y-.045,.083,.083,light)
    }
  }
  for(const y of [0,top]) {
    const [u,d,r]=atriumColumn
    wall.round(u,-d,y,y+(y===0?top-.32:3.42),r,r,ivory,pale,21)
    wall.round(u,-d,y,y+.11,r+.015,r+.015,black)
    for(let h=.84;h<(y?3.42:top-.32);h+=1.14) wall.round(u,-d,y+h,y+h+.009,r+.003,r+.003,steel)
  }
  // The upper gallery looks through to the landing, with a closed stairwell on its far side.
  for(let level=0;level<=4;level++) {
    const y=level*atriumRise
    if(level%2===0) box(stair,right,far,back,y-.17,y,pale,20)
    else box(stair,right,landing,near,y-.16,y,granite,20)
    if(level===2) box(stair-.12,stair,far,back,y-.18,y+3.5,pale,21)
    if(level===0 || level===4) {
      const l=level?divider:stair,r=level?right:divider
      box(l,r,far-.03,far+.015,y,y+(level?3.42:3.67),granite,21)
    }
    if(level%2===0) {
      const floor=level/2+1
      const sign=17.80
      wall.fixture(sign-.27,sign+.27,y+1.32,y+1.98,-back,-back+.04,navy)
      wall.signFace(anamSign(floor===1?'lyceumOne':floor===2?'lyceumTwo':'lyceumThree',count),.36,.45,sign,y+1.65,-back+.047)
      box(stair,right,back-.47,back-.28,y+3.23,y+3.27,light)
    } else box(stair,right,landing+.14,landing+.3,y+3.23,y+3.27,light)
  }
  const rail=(u:number,a:number,b:number,y:number,h:number)=>{
    const n=4
    for(let i=0;i<=n;i++) {
      const d=a+(b-a)*i/n,l=y+(h-y)*i/n
      tube(batch,at(u,d,l-.05),at(u,d,l+1.03),.025,steel)
      if(i===n || u!==stair+.05) continue
      const q=d+(b-a)/n,t=l+(h-y)/n
      batch.quad(at(u,d,l+.18),at(u,q,t+.18),at(u,q,t+.75),at(u,d,l+.75),
        glass,[-.692,0,.722],22,.22)
    }
    for(const k of [.18,.78,1.03]) tube(batch,at(u,a,y+k),at(u,b,h+k),k===1.03?.038:.018,k===1.03?oak:chrome)
  }
  for(let flight=0;flight<4;flight++) {
    const up=flight%2===1
    const l=up?stair:divider,r=up?divider:right,base=flight*atriumRise
    for(let i=0;i<steps;i++) {
      const d=up?near+i*atriumTread:far-(i+1)*atriumTread,y=base+(i+1)*atriumRise/steps
      box(l,r,d,d+atriumTread,y-.25,y-.024,granite)
      box(l,r,d-.008,d+atriumTread+.008,y-.024,y,ivory)
      const strip=up?d+.02:d+atriumTread-.045
      box(l+.05,r-.05,strip,strip+.025,y,y+.003,trim)
    }
    const a=up?near:far,b=up?far:near
    wall.ramp(l,r,-far,-near,base+(up?atriumRise:0)-.255,base+(up?0:atriumRise)-.255,pale,-1)
    rail(divider+(up?-.045:.045),a,b,base,base+atriumRise)
    rail(up?stair+.05:right-.055,a,b,base,base+atriumRise)
    if(up) {
      const side=wall.segment([stair,-near],[stair,-far])
      side.face([[0,-.22+base],[far-near,base+atriumRise-.22],[far-near,base+atriumRise+.05],[0,base+.05]],.01,chrome)
      rail(stair+.05,landing,near,base,base)
    }
  }
  // Interior glazing separates the return flight above the café from the reading room.
  const windows=wall.segment([stair,-landing],[stair,-far])
  windows.fixture(0,far-landing,4.66,top-.31,-.06,.012,granite,21,1)
  for(let i=0;i<4;i++) {
    const x=.15+i*1.38
    windows.glass(x,x+1.19,4.99,7.26,trim,2,.024,.48)
    for(const u of [x,x+.58,x+1.16]) windows.fixture(u,u+.033,4.99,7.26,.021,.089,steel)
    windows.fixture(x,x+1.19,4.91,4.99,.011,.12,steel)
    windows.fixture(x,x+1.19,5.82,5.86,.02,.12,chrome)
  }
  bookWall(wall)
  cafe(wall,count)
  seats(batch,wall)
}

function bookWall(wall:Wall) {
  const span=(stair-left)/10
  const z=-far+.17
  wall.fixture(left,entry,0,top-.32,z-.08,z,dark)
  wall.fixture(entry,stair,2.75,top-.32,z-.08,z,dark)
  for(let i=0;i<10;i++) {
    const l=left+i*span,r=l+span
    const first=i>=7?7:0
    wall.fixture(l,l+.068,first*.395,top-.32,z,z+.188,wood)
    for(let j=first;j<18;j++) {
      const y=.395*j
      wall.fixture(l+.06,r,y,y+.044,z,z+.18,oak)
      const w=(span-.104)/8
      for(let k=0;k<8;k++) {
        const seed=(i*37+j*19+k*11+i*j*k)%97,x=l+.084+w*k
        const h=.233+(seed%9)*.012
        wall.surface(x,x+w-.008,y+.044,y+h,spines[(seed+k+j)%spines.length],z+.112+(seed%5)*.007,6)
        if(seed%3===0) wall.surface(x+.006,x+w-.013,y+.09,y+.112,ivory,z+.154,6)
        if(seed%2===0) wall.surface(x+.024,x+.042,y+.15,y+h-.017,seed%4?dark:ivory,z+.156,6)
      }
    }
  }
  wall.fixture(left,stair,7.12,top-.32,z,z+.21,wood)
  wall.fixture(entry-.17,stair,2.69,2.79,z,z+.25,oak)
  for(const u of [10.73,13.48,15.94]) {
    wall.fixture(u-.17,u+.17,2.43,4.26,z+.19,z+.205,gold)
    wall.fixture(u-.154,u+.154,2.47,4.26,z+.205,z+.211,crimson)
    wall.disc(u,3.98,z+.214,.1,gold)
    wall.disc(u,3.98,z+.217,.066,crimson)
    for(const dx of [-.066,0,.066]) wall.disc(u+dx,4.01,z+.219,.023,gold)
    wall.disc(u,3.965,z+.22,.042,gold)
  }
}

function cafe(wall:Wall,count:number) {
  const counter=wall.segment([stair,-landing],[stair,-far])
  const w=far-landing
  counter.fixture(0,w,0,1.88,-.065,.04,honey,21,1)
  counter.face([[1.44,1.856],[w,1.856],[w,2.76],[3.49,2.76]],.048,honey)
  counter.fixture(3.48,w,1.86,2.76,-.065,.045,honey)
  for(const [a,b] of [[1.48,2.66],[2.68,w-.11]]) {
    counter.fixture(a,b,.69,1.87,.04,.072,steel)
    counter.fixture(a+.016,b-.016,.705,1.855,.072,.086,a<2?teal:navy)
    counter.signFace(anamSign('lyceumShade',count),a<2?1:1.97,a<2?.38:.72,(a+b)/2,1.28,.092)
  }
  counter.signFace(anamSign('lyceumCafe',count),1.68,.44,4.14,2.28,.063)
  counter.fixture(.1,1.32,.57,1.86,.04,.081,navy)
  counter.signFace(anamSign('lyceumMenu',count),.4,.1,.74,1.76,.087)
  counter.fixture(.15,1.27,.62,1.68,.081,.092,ivory)
  for(let i=0;i<5;i++) {
    const y=.74+.19*i
    counter.disc(.98,y,.097,.078,i%2?wood:honey)
    for(const h of [0,.04]) counter.surface(.23,.69,y+h,y+h+.014,trim,.1,6)
  }
  for(const d of [1.56,1.84,2.08,2.43,3.11,4.16,4.55,5.41]) {
    counter.fixture(d,d+.014,.74,1.85,.086,.09,d<2.6?navy:teal)
  }
  const [u,d]=atriumKiosk
  const kiosk=wall.segment([u,-d+.25],[u,-d-.25])
  kiosk.fixture(0,.5,0,.045,-.16,.21,chrome)
  kiosk.fixture(.14,.36,.045,.96,-.07,.09,ivory)
  kiosk.fixture(.03,.47,.86,1.66,-.085,.105,pale)
  kiosk.fixture(.06,.44,1.11,1.62,.105,.12,black)
  kiosk.fixture(.14,.36,.98,1.03,.105,.15,trim)
}

function seats(batch:GeometryBatch,wall:Wall) {
  const chair=(u:number,d:number,side:number,red:boolean)=>{
    const c=red?scarlet:trim
    wall.round(u,-d,.416,.467,.203,.227,c)
    for(const dx of [-.155,.155]) for(const dz of [-.138,.138]) {
      tube(batch,at(u+dx*1.19,d+dz*1.2,0),at(u+dx,d+dz,.43),.016,chrome,.016,5)
    }
    for(const dx of [-.158,.158]) tube(batch,at(u+dx,d+side*.154,.41),at(u+dx,d+side*.21,.79),.012,steel)
    if(red) {
      for(let k=0;k<7;k++) {
        const t=k/7,w=.118+.117*Math.sin(t*1.78),depth=-d-side*(.175+.054*t)
        wall.fixture(u-w,u+w,.444+t*.434,.506+t*.434,depth-.026,depth+.026,c)
      }
    } else {
      for(let k=-3;k<=3;k++) {
        const x=u+k*.052
        wall.fixture(x-.012,x+.012,.451,.762,-d-side*.21-.013,-d-side*.21+.013,trim)
      }
      wall.fixture(u-.216,u+.216,.74,.82,-d-side*.21-.024,-d-side*.21+.024,c)
    }
  }
  for(const u of atriumDesks) {
    wall.fixture(u-.76,u+.76,.694,.75,-13.09,-12.39,pale)
    for(const s of [-1,1]) {
      wall.fixture(u+s*.67-.022,u+s*.67+.022,0,.70,-13.05,-12.42,steel)
      for(const side of [-1,1]) chair(u+s*.36,12.74+side*.59,side,false)
    }
  }
  for(const u of atriumTables) {
    wall.round(u,-11.57,.70,.756,.518,.518,ivory)
    wall.round(u,-11.57,0,.05,.32,.28,chrome)
    wall.round(u,-11.57,.05,.70,.054,.054,steel)
    for(const side of [-1,1]) chair(u,11.57+side*.75,side,true)
  }
}
