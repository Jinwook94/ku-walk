import { Color } from 'three'
import { anamSign } from './anam-signs'
import { Wall } from './gwanak-facades'
import type { Geography } from './geo'
import type { GeometryBatch,Vertex } from './meshes'
import { tube } from './traffic-fixtures'
import { cafeEntrance,cafeFloor,cafeLobby,cafePatio,cafeStair as s,cafeTables,cafeTread,
  tigerBase,tigerFront,tigerBack,tigerPlazaPoint } from './ku-tiger-plaza-layout'

const oak=new Color('#bc8652'),maple=new Color('#d4a36d'),walnut=new Color('#694633')
const black=new Color('#292928'),silver=new Color('#acb0ab'),glass=new Color('#64868c')
const ivory=new Color('#dfdace'),tile=new Color('#adaba3'),grain=new Color('#997047')
const navy=new Color('#162c51'),light=new Color('#fff4d8'),stone=new Color('#80817a')
const timber=8.55
const floor=cafeFloor-tigerBase,low=cafeLobby-tigerBase
const at=(u:number,d:number,h:number):Vertex=>{
  const [x,z]=tigerPlazaPoint(u,d)
  return [x,h+tigerBase,z]
}
export function plazaDisk(batch:GeometryBatch,u:number,d:number,y:number,radius:number,paint:Color,n=14,down=false){
  const center=at(u,d,y)
  const edge=(i:number):Vertex=>[center[0]+radius*Math.cos(i*2*Math.PI/n),center[1],center[2]-radius*Math.sin(i*2*Math.PI/n)]
  for(let i=0;i<n;i++)batch.tri(center,edge(i),edge(i+1),paint,[0,down?-1:1,0],6)
}

function stair(batch:GeometryBatch,w:Wall,g:Wall,geo:Geography,offset:number){
  const a=cafeEntrance-.82,b=cafeEntrance+.82
  const toe=(u:number)=>at(u,1.28,geo.meshHeight(...tigerPlazaPoint(u,1.28))+.227-tigerBase)
  batch.quad(at(a,0,low),at(b,0,low),toe(b),toe(a),tile,[0,1,0],20)
  w.deck(a,s.foot,low,s.outer,0,tile,20)
  w.side(a,low,floor,s.outer,0,1,ivory,20)
  w.side(s.foot,low,floor,s.divider,0,-1,ivory,20)
  w.surface(a,s.foot,low,floor,stone,s.outer,20)
  w.deck(a,s.foot,floor-.1,s.inner,0,ivory,20,[0,-1,0])
  w.deck(a,s.landing,floor-.1,s.outer,s.inner,ivory,20,[0,-1,0])
  w.surface(a,b,low+2.34,floor,glass,.014,22,3.1)
  w.surface(b,s.foot,low,low+2.35,glass,-.043,22,1.68)
  for(const side of [-1,1]){
    const u=cafeEntrance+side*.737
    w.fixture(u-.058,u+.058,low,low+2.39,-.078,.062,silver)
    g.side(u,low+.08,low+2.27,-.71,0,-side,glass,38,.21)
    w.fixture(u-.037,u+.037,low,low+2.32,-.76,-.7,silver)
    w.fixture(u-.055,u+.055,low+.87,low+1.32,-.63,-.57,black)
  }
  w.fixture(a,b,low+2.31,low+2.41,-.071,.072,silver)
  w.signFace(anamSign('tigerEdiya',offset),1.56,.252,cafeEntrance,low+2.63,.088)
  w.signFace(anamSign('tigerEdiya',offset),1.22,.221,15.01,low+1.59,s.outer+.022)
  w.fixture(a+.3,b-.3,floor-.17,floor-.11,-2.44,-2.27,light)
  // Two opposing flights. Keep the central rail clear of the half landing.
  const y=(n:number)=>cafeTread(n)-tigerBase
  const run=(s.turn-s.foot)/s.steps
  for(const upper of [false,true]){
    const d=upper?s.divider:s.outer,f=upper?s.inner:s.divider
    for(let i=0;i<s.steps;i++){
      const h=y(upper?2*s.steps-i-1:i+1),u=s.foot+i*run
      w.fixture(u,u+run,h-.21,h,d,f,tile,20)
      const nose=upper?u+run-.045:u
      w.deck(nose,nose+.045,h+.004,d,f,black,6)
    }
    const x0=upper?s.turn:s.foot,x1=upper?s.foot:s.turn
    const start=upper?s.steps:0
    const rail=(t:number,height:number)=>at(x0+(x1-x0)*t,s.divider,y(start+s.steps*t)+height)
    tube(batch,rail(0,.95),rail(1,.95),.042,black)
    for(let i=0;i<=s.steps;i++)tube(batch,rail(i/s.steps,-.03),rail(i/s.steps,.95),.018,silver)
  }
  w.fixture(s.turn,s.end,y(s.steps)-.17,y(s.steps),s.outer,s.inner,tile,20)
  w.side(s.end,y(s.steps)-.17,7.2,s.outer,s.inner,-1,ivory,20)
  w.surface(s.foot,s.end,low,7.2,ivory,s.outer,20)
  w.surface(s.foot,s.end,low,floor,ivory,s.inner,20)
  w.deck(s.landing,s.foot,floor,-7.39,s.inner,tile,20)
  w.deck(16.62,21.9,floor,-7.39,s.outer,tile,20)
  w.side(s.landing,floor,7.2,-6.12,s.inner,1,ivory,20)
  w.side(16.62,floor,7.2,-7.39,-6.12,1,ivory,20)
  w.surface(16.62,21.9,floor,7.2,ivory,-7.39,20)
  w.deck(16.12,21.9,7.2,-7.39,s.inner,ivory,20,[0,-1,0])
  for(const d of [-6.75,-5.5,-4.11])w.fixture(17.1,20.88,7.12,7.18,d-.057,d+.057,light)
  for(const u of [16.24,17.46])w.fixture(u-.045,u+.045,floor,6.65,-3.51,-3.34,silver)
  w.surface(16.21,17.49,6.53,7.22,navy,-3.41,6)
  w.signFace(anamSign('tigerEdiya',offset),.83,.15,17.22,5.78,-7.36)
  for(const [u,y,d] of [[15.87,low+1.59,s.outer+.024],[17.89,5.78,-7.356]]){
    w.surface(u-.139,u+.108,y-.02,y+.02,navy,d,6)
    w.face([[u+.05,y-.09],[u+.16,y],[u+.05,y+.09],[u+.05,y]],d+.005,navy)
  }
  for(const [x,d] of [[s.end,-4.82],[s.landing,-4.75]]){
    const sign=x===s.end?-1:1
    const h=x===s.end?y(s.steps):floor
    w.side(x+.012*sign,h+.09,h+.154,d-.65,d+.65,sign,stone,20)
  }
}

function seating(w:Wall,u:number,d:number,y:number,outside=false){
  const metal=outside?black:walnut
  w.fixture(u-.38,u+.38,y+.705,y+.76,d-.355,d+.355,maple,21,timber)
  w.fixture(u-.055,u+.055,y,y+.71,d-.055,d+.055,black)
  w.fixture(u-.244,u+.244,y,y+.041,d-.224,d+.224,black)
  for(const side of [-1,1]){
    const x=u+side*.676
    w.fixture(x-.207,x+.207,y+.425,y+.476,d-.215,d+.215,oak,21,timber)
    for(const k of [-1,1])for(const j of [-1,1]){
      const l=x+k*.176,m=d+j*.187
      w.fixture(l-.018,l+.018,y,y+(k===side?.859:.425),m-.018,m+.018,metal)
    }
    const c=x+side*.182
    w.fixture(c-.029,c+.029,y+.685,y+.87,d-.217,d+.217,oak,21,timber)
  }
}

export function tigerCafe(batch:GeometryBatch,w:Wall,g:Wall,geo:Geography,offset:number){
  stair(batch,w,g,geo,offset)
  for(const u of cafePatio)seating(w,u,-1.13,floor,true)
  const room=w.raisedBy(floor),window=g.raisedBy(floor)
  const left=21.9,right=34.87,back=tigerBack,front=tigerFront
  batch.quad(at(left,front,floor),at(right,front,floor),at(right,back,floor),at(left,back,floor),
    new Color('#bda999'),[0,1,0],21,8.57,right-left,front-back)
  for(let i=0;i<19;i++){
    const d=back+i*.25
    room.deck(left,right,.006,d,d+.009,stone,6)
  }
  room.surface(left,right,0,3.08,ivory,back,20)
  room.side(right,0,3.08,back,front,-1,ivory,20)
  room.side(right-.014,0,.119,back,front,-1,walnut)
  // The review photo shows a horizontal framed print. Only its broad colours are legible.
  room.side(right-.034,1.38,2.23,-5.79,-4.06,-1,walnut)
  room.side(right-.041,1.41,2.20,-5.76,-4.09,-1,ivory)
  const pigments=['#96aeab','#aea68b','#d1b388','#a98472','#819491'].map(c=>new Color(c))
  for(let j=0;j<4;j++)for(let i=0;i<12;i++){
    const x=-5.675+i*.125,y=1.49+j*.156
    room.side(right-.053,y,y+.156,x,x+.125,-1,pigments[(Math.floor(2*Math.sin(i*.69+j))+7+j)%5])
  }
  for(let i=0;i<3;i++){
    const d=-3.34-i*1.73
    room.fixture(left,right,2.976,3.064,d-.05,d+.05,ivory)
  }
  room.side(left,0,3.08,back,-7.29,1,ivory,20)
  room.side(left,0,3.08,-6.21,front,1,ivory,20)
  room.side(left,2.35,3.08,-7.29,-6.21,1,ivory,20)
  room.deck(left,right,3.065,back,front,stone,20,[0,-1,0])
  for(const d of [-6.77,-4.94,-3.43]){
    room.fixture(left,right,2.86,2.93,d-.036,d+.036,black)
    for(let u=22.55;u<right;u+=1.38){
      tube(batch,at(u,d,floor+2.85),at(u,d,floor+2.66),.069,black)
      plazaDisk(batch,u,d,floor+2.658,.069,light,10,true)
    }
  }
  window.surface(left,right,.17,2.8,glass,front,38,.24)
  for(let j=0;j<=10;j++){
    const u=left+(right-left)*j/10
    room.fixture(u-.043,u+.043,.16,2.81,front-.09,front+.05,silver)
  }
  room.fixture(left,right,.22,.31,front-.141,front,silver)
  for(const u of cafeTables)seating(room,u,-3.76,0)
  room.fixture(29.1,34.64,0,.945,-6.62,-5.91,oak,21,timber)
  room.fixture(29.06,34.69,.94,1.017,-6.66,-5.88,maple,21,timber)
  for(let i=0;i<44;i++)room.surface(29.12+i*.125,29.134+i*.125,.04,.928,grain,-5.901,6)
  for(const u of [29.63,31.37,33.47]){
    room.fixture(u-.064,u+.064,1.01,1.17,-6.52,-6.39,silver)
    room.fixture(u-.232,u+.232,1.03,1.34,-6.42,-6.32,black)
    room.surface(u-.19,u+.19,1.08,1.31,navy,-6.314,6)
  }
  // Espresso equipment and stacks of takeaway cups along the service counter.
  room.fixture(32.08,32.92,1.018,1.108,-6.51,-6.04,silver)
  room.fixture(32.08,32.92,1.10,1.55,-6.52,-6.37,black)
  room.fixture(32.08,32.92,1.39,1.56,-6.47,-6.05,silver)
  for(const u of [32.31,32.68]){
    tube(batch,at(u,-6.21,floor+1.394),at(u,-6.21,floor+1.29),.037,black)
    tube(batch,at(u,-6.21,floor+1.31),at(u,-6.01,floor+1.31),.017,black)
  }
  for(let i=0;i<4;i++){
    const u=30.16+.13*i
    for(let j=0;j<5+i;j++){
      const y=floor+1.016+j*.023
      tube(batch,at(u,-6.31,y),at(u,-6.31,y+.11),.035,ivory,.052)
    }
  }
  room.surface(29.01,34.77,.06,2.88,navy,back+.026,6)
  room.signFace(anamSign('tigerEdiya',offset),2.98,.428,31.86,2.3,back+.049)
  const packaging=['#2d496e','#b8855c','#409989','#c2727c'].map(c=>new Color(c))
  for(let j=0;j<2;j++){
    const y=1.16+j*.411
    room.fixture(29.1,34.68,y,y+.057,back+.046,back+.29,black)
    for(let i=0;i<24;i++){
      const u=29.18+i*.221
      room.fixture(u,u+.16,y+.06,y+.323,back+.062,back+.194,packaging[(Math.floor(i/3)+j)%4])
      room.surface(u+.02,u+.14,y+.16,y+.203,ivory,back+.201,6)
    }
  }
  for(const [i,u] of cafeTables.entries()){
    const d=-3.74
    tube(batch,at(u,d,floor+.76),at(u,d,floor+.91),.043,i%2?walnut:ivory,.058,14)
    plazaDisk(batch,u,d,floor+.909,.053,walnut)
    if(i%2===0){
      const grip=(a:number)=>at(u+.048+.049*Math.sin(a),d,floor+.836+.045*Math.cos(a))
      for(let k=0;k<9;k++)tube(batch,grip(k*Math.PI/9),grip((k+1)*Math.PI/9),.009,ivory,.009,6)
    }
    if(i%2)tube(batch,at(u,d,floor+.885),at(u+.033,d,floor+1.04),.007,black)
  }
}
