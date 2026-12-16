import { Color } from 'three'
import type { GeometryBatch,Normal,Vertex } from './meshes'
import type { Geography } from './geo'
import { Wall } from './gwanak-facades'
import { tube } from './traffic-fixtures'
import { anamSign } from './anam-signs'
import { drawPineStand } from './ku-law-pines'
import { drawClippedCrown } from './ku-library-walk'
import { bannerBase,bannerFrames,bannerU,forecourtPoint as point } from './ku-international-layout'

export const internationalAsphalt=new Color('#888783')
const steel=new Color('#757777'),silver=new Color('#aaa9a0'),cord=new Color('#bebdae')
const curb=new Color('#bbb6ae'),earth=new Color('#71593d'),stone=new Color('#b9afa4')
const red=['#b5343a','#cc4553','#ae332d','#c43637'].map(s=>new Color(s))
type Pave=(outline:[number,number][],lift:number,color:Color,kind:number)=>void

export function internationalWalk(batch:GeometryBatch,geo:Geography,pave:Pave){
  const at=(u:number,d:number,y:number):Vertex=>{
    const [x,z]=point(u,d)
    return [x,y,z]
  }
  const terrain=(u:number,d:number)=>geo.meshHeight(...point(u,d))
  const ground=(u:number,d:number,h:number)=>at(u,d,terrain(u,d)+h)
  const [x,z]=point(0,0),[tx,tz]=point(1,0)
  const outward:Normal=[z-tz,0,tx-x]
  const w=new Wall(batch,at(0,0,0),at(1,0,0),outward,45)
  const rect=(l:number,r:number,b:number,f:number,h:number,c:Color,kind:number)=>
    pave([point(l,b),point(r,b),point(r,f),point(l,f)],h,c,kind)
  const road=internationalAsphalt,line=new Color('#e4dfd3')
  rect(-33.6,-19.65,4.29,14.77,.12,road,47)
  rect(-19.65,-12,13.4,14.77,.12,road,47)
  rect(-33.6,-12,14.69,16.05,.145,earth,4)
  rect(-33.6,-12,14.43,14.68,.168,curb,50)
  rect(-33.6,-12,14.14,14.24,.149,line,48)
  rect(-33.3,-20.4,5.96,6.06,.146,line,48)
  // Maintain a flared corner where the two road centre lines meet.
  const [a,b]=point(-33.6,14.77),[c,d]=point(-33.6,5.8)
  pave([[a,b],[c,d],[-430.5,226.7],[-426.4,232.5],[-423.18,229.8]],.113,road,47)
  const trees=[]
  for(let i=0;i<13;i++){
    const u=-32.9+i,top=terrain(u+.5,5.81)+1.03
    w.fixture(u,u+1,top-1.44,top,4.16,5.8,stone,23,5)
    w.fixture(u,u+1,top,top+.084,4.16,5.84,curb)
    for(let j=0;j<2;j++){
      const p=u+.24+.49*j
      drawClippedCrown(batch,at(p,5.13,top+.34),.64,.39,52+i+j,true)
      drawClippedCrown(batch,at(p,5.49,top+.31),.4,.27,11+i+j,true,red,1.13)
    }
    if(i===1||i===4||i===11)trees.push({point:point(u+.46,4.83),height:4.9+i*.12,radius:.112,lean:.26*Math.sin(i),reach:1.51,baseY:top})
  }
  for(let i=0;i<21;i++){
    const u=-33.2+i
    drawClippedCrown(batch,ground(u+.45,15.38,.81),.89,.68,31+i,true)
    if(i===3||i===12||i===18)trees.push({point:point(u,15.67),height:7.7,radius:.156,lean:.44*Math.cos(i),reach:2.42})
    tube(batch,ground(u,14.73,.12),ground(u,14.73,.94),.025,silver)
    tube(batch,ground(u,14.73,.94),ground(u+1,14.73,.94),.034,silver)
    for(let j=1;j<=4;j++){
      const p=u+.2*j
      tube(batch,ground(p,14.73,.18),ground(p,14.73,.92),.012,steel,.012,5)
    }
  }
  drawPineStand(batch,geo,trees,3,'incline')
  for(const depth of bannerFrames){
    const y=terrain(bannerU,depth)
    for(const du of [-.21,.21]){
      const u=bannerU+du
      tube(batch,at(u,depth,y),at(u,depth,bannerBase+3.46),.049,steel)
      tube(batch,at(u,depth,y),at(u,depth,y+.37),.1,silver)
    }
    for(let k=0;k<=16;k++){
      const h=bannerBase+3.38-k*.38
      tube(batch,at(bannerU-.21,depth,h),at(bannerU+.21,depth,h),.022,silver)
    }
  }
  const offset=geo.data.storefronts?.length??0
  const white=new Color(0xffffff)
  const faces=[
    [['contactL','contactR'],['contactL','contactR']],
    [['foodL','foodR'],['cultureL','cultureR']],
    [['paperL','paperR'],['newsL','newsR']],
  ] as const
  for(const [row,sides] of faces.entries()){
    const left=5.71+.24*row,right=14.65-.29*row
    const base=bannerBase+row*1.057,height=row===0?.86:.92
    for(const [side,labels] of sides.entries()){
      const sign=side?1:-1
      const normal:Normal=[sign*(tx-x),0,sign*(tz-z)]
      const sample=(t:number,v:number)=>{
        const sag=.125*Math.sin(Math.PI*t)
        const pinch=(center:number,size:number)=>Math.max(0,1-Math.abs(t-center)/size)
        const fold=row===0?(.24*pinch(.39,.113)+.3*pinch(.594,.04))*(1-v):0
        const wave=.038*Math.sin(29*t+row+v)*Math.sin(Math.PI*t)
        return at(bannerU+sign*.065+wave,left+t*(right-left),base+v*height-sag+fold+.026*Math.sin(18*t+row))
      }
      for(const t of [0,1])for(const v of [0,1]){
        const start=sample(t,v)
        tube(batch,start,at(bannerU+.21*sign,bannerFrames[t],start[1]+(v?.11:-.1)),.011,cord,.011,5)
      }
      for(let i=0;i<32;i++){
        const t=i/32,next=(i+1)/32
        const reverse=side===1
        const index=side===0 && row===0 ? anamSign('contactBack',offset) :
          anamSign(labels[reverse?1-(i>>4):i>>4],offset)
        const divisions=side===0 && row===0?32:16
        const u=(i%divisions)/divisions,u0=reverse?1-u:u,u1=u0+(reverse?-1:1)/divisions
        const p=sample(t,0),q=sample(next,0),r=sample(next,1),s=sample(t,1)
        batch.tri(p,q,r,white,normal,15,index,[[u0,0],[u1,0],[u1,1]])
        batch.tri(p,r,s,white,normal,15,index,[[u0,0],[u1,1],[u0,1]])
      }
    }
  }
}

// Return of the pale stone service core visible behind the pine trees.
export function internationalCorner(w:Wall,front:boolean){
  const {width,height}=w
  w.surface(0,width,-1,height,steel,0,20)
  const count=Math.round(width/1.12)
  for(let i=0;i<count;i++){
    const x=i*width/count
    for(let j=0;j<Math.ceil(height/.64);j++){
      const h=height-.64*j
      w.surface(x+.009,x+width/count-.009,h-.629,h-.009,stone,.045,20)
    }
  }
  w.fixture(0,width,height-.19,height,0,.15,silver)
  if(!front)return
  const frame=new Color('#3b4045'),glass=new Color('#273d52')
  w.fixture(width-.58,width,0,height,0,.105,frame)
  for(let h=0;h<height;h+=1.18)w.surface(width-.54,width-.04,h,Math.min(h+1.14,height),glass,.115,22,4)
  w.surface(1.08,width-1.04,.6,3.24,frame,.06,6)
  for(let i=0;i<7;i++){
    const x=1.1+i*(width-2.2)/7
    w.surface(x+.03,x+(width-2.2)/7-.03,.71,3.14,glass,.084,22,1.74)
  }
}
