import { Color } from 'three'
import { Wall } from './gwanak-facades'
import type { Geography } from './geo'
import type { GeometryBatch, Vertex } from './meshes'
import { tube } from './traffic-fixtures'
import { campusWorld } from './ku-campus-layout'
import { courtBeds,courtCones,courtEdge,courtLamp,courtMarker,courtStart,courtY } from './ku-posco-court-layout'
import { passage } from './ku-business-passage-layout'

export function drawPoscoCourt(batch:GeometryBatch,geo:Geography){
  const ground=(x:number,z:number)=>geo.meshHeight(x,z)
  const pt=(u:number,v:number,y:number):Vertex=>{
    const [x,z]=campusWorld(u,v)
    return [x,y,z]
  }
  const [nx,nz]=campusWorld(-1,0),[ox,oz]=campusWorld(0,0)
  const front=(u:number,v:number,y:number)=>new Wall(batch,pt(u,v,y),pt(u,v+1,y),[nx-ox,0,nz-oz],4)
  const stone=new Color('#989691'),sand=new Color('#b4b1a9'),dark=new Color('#484844')
  const metal=new Color('#90928d'),white=new Color('#f0eee5'),orange=new Color('#c55e31')
  const paver=(u:number,t:number)=>{
    const v=courtEdge(u,t)
    return pt(u,v,courtY(u,v,ground))
  }
  for(let u=courtStart;u<passage.start;u++){
    for(let j=0;j<12;j++){
      const l=j/12,r=(j+1)/12
      const a=paver(u,l),b=paver(u+1,l),c=paver(u+1,r),d=paver(u,r)
      const color=j===0||j===11?stone:sand
      const s=u-courtStart
      batch.tri(a,b,c,color,[0,1,0],49,12,[[s,l],[s+1,l],[s+1,r]])
      batch.tri(a,c,d,color,[0,1,0],49,12,[[s,l],[s+1,r],[s,r]])
    }
    // Narrow border between the lawn and the paved lane.
    const verge=paver(u,1),next=paver(u+1,1)
    const point=(p:Vertex,d:number,h:number):Vertex=>[p[0]-(nz-oz)*d,p[1]+h,p[2]+(nx-ox)*d]
    batch.quad(point(verge,0,.035),point(next,0,.035),point(next,.16,.035),point(verge,.16,.035),stone,[0,1,0],21)
    batch.quad(point(verge,.16,.035),point(next,.16,.035),point(next,.16,-.32),point(verge,.16,-.32),stone,[oz-nz,0,nx-ox],21)
    for(const t of [0,1]){
      const a=paver(u,t),b=paver(u+1,t)
      batch.quad(a,b,[b[0],b[1]-.42,b[2]],[a[0],a[1]-.42,a[2]],stone,
        [(1-2*t)*(nz-oz),0,(2*t-1)*(ox-nx)],21)
    }
  }
  const green=['#31452a','#253823','#405330'].map(c=>new Color(c))
  for(const [a,b] of courtBeds){
    const n=Math.ceil((b-a)/.56)
    for(let i=0;i<n;i++){
      const u=a+(i+.5)*(b-a)/n,v=courtEdge(u,0)-.68
      const y=courtY(u,courtEdge(u,0),ground)
      const wall=front(u,v,y),half=(b-a)/n/2+.004
      wall.fixture(-.92,.51,-.58,.06,-half,half,dark,6)
      wall.fixture(.50,.63,-.44,.13,-half,half,stone,21)
      for(const offset of [-.35,.15]){
        const h=.45+.08*Math.sin(i*7.7+a+offset)
        wall.round(offset,0,.05,h,.37,.34,green[i%3],green[(i+1)%3],29)
        wall.leaves(offset,0,.18,h,.45)
      }
    }
  }
  for(const [u,v] of courtCones){
    const y=courtY(u,v,ground),at=(h:number)=>pt(u,v,y+h)
    front(u,v,y).fixture(-.17,.17,-.025,.043,-.17,.17,dark)
    for(const [a,b,m] of [[.04,.27,orange],[.27,.36,white],[.36,.52,orange]] as const)
      tube(batch,at(a),at(b),.145-.21*a,m,.145-.21*b,12)
  }
  for(const a of [175.36,175.96,176.56]){
    const v=courtEdge(a,0),y=courtY(a,v,ground)
    front(a,v,y).fixture(-1.54,.01,-.49,-.012,-.3,.3,stone,21,8.52)
  }
  const [u,v]=courtLamp,y=ground(...campusWorld(u,v))
  const post=(d:number,h:number)=>pt(u,v+d,y+h)
  tube(batch,post(0,0),post(0,.86),.115,metal,.09,12)
  tube(batch,post(0,.84),post(0,3.75),.047,metal)
  tube(batch,post(0,3.68),post(.29,3.5),.025,metal)
  tube(batch,post(.29,3.5),post(.29,3.41),.033,metal,.08)
  for(let j=0;j<12;j++){
    const a=j*Math.PI/12,b=(j+1)*Math.PI/12
    tube(batch,post(.29,3.19-.23*Math.cos(a)),post(.29,3.19-.23*Math.cos(b)),.23*Math.sin(a),white,.23*Math.sin(b),16)
  }
  const [a,b]=courtMarker
  const sign=front(a,b,ground(...campusWorld(a,b)))
  sign.fixture(-.24,.24,-.04,1.56,-.14,.14,stone,21)
  sign.fixture(-.232,.232,1.53,1.59,-.147,.15,metal)
  for(const [i,w] of [.24,.18,.28,.32,.19,.26].entries()){
    const h=1.21-i*.053-(i>1?.13:0)
    sign.surface(-.17,w-.17,h,h+(i===0?.026:.012),white,.144,6)
  }
}
