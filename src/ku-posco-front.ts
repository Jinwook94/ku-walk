import { Color } from 'three'
import { Wall } from './gwanak-facades'
import type { GeometryBatch, Vertex } from './meshes'
import { tube } from './traffic-fixtures'
import { frontAxis,frontPoint,frontSpan,poscoGate } from './ku-posco-front-layout'

const stone=new Color('#b4afa4'),light=new Color('#d0cac0'),trim=new Color('#bbb7af')
const grey=new Color('#918e85'),shade=new Color('#635f55'),ink=new Color('#252724')
const bronze=new Color('#585450'),pane=new Color('#384450'),blue=new Color('#576b78')
const brass=new Color('#ba9c61'),lamp=new Color('#fff3ca')
const [dx,dz]=frontAxis
function point(a:number,d:number,h:number):Vertex{
  const [x,z]=frontPoint(a,d)
  return [x,h,z]
}

// Two circular segments with offset centres meet at the point of a Gothic arch.
function arch(w:Wall,c:number,r:number,spring:number,rise:number,top:number,depth:number,back:number,open=false){
  const offset=(rise*rise-r*r)/(2*r)
  const theta=Math.atan2(rise,offset),length=r+offset
  const n=open?20:7
  for(const side of [-1,1]){
    function curve(i:number,extra=0):[number,number]{
      const t=theta*i/n
      return [c+side*((length+extra)*Math.cos(t)-offset),spring+(length+extra)*Math.sin(t)]
    }
    for(let i=0;i<n;i++){
      const a=curve(i),b=curve(i+1)
      w.face([a,b,[b[0],top],[a[0],top]],depth,trim,21,8.52)
      if(!open)w.face([[a[0],spring],[b[0],spring],b,a],back,pane,22,.31)
      for(let k=0;k<(open?4:1);k++){
        const delta=k*.113
        w.face([curve(i,delta),curve(i+1,delta),curve(i+1,delta+(open?.112:.109)),curve(i,delta+(open?.112:.109))],
          depth+.026+k*.039,k%2?light:grey,21)
      }
    }
  }
}

function windowPair(w:Wall,c:number,y:number,h:number,r:number,pointed=false,depth=0){
  const top=y+h
  w.fixture(c-r-.13,c+r+.13,y-.115,y+.025,depth-.05,depth+.21,light,21)
  for(const side of [-1,1]){
    const a=c+side*r/2,half=r/2-.095
    const spring=pointed?top-half*1.43:top
    w.surface(a-half,a+half,y,spring,pane,depth+.014,22,.34)
    if(pointed)arch(w,a,half,spring,half*1.39,top+.09,depth+.057,depth+.025)
    for(const j of [-1,1])w.fixture(a+half*j-.04,a+half*j+.04,y,spring,depth+.02,depth+.087,bronze)
    for(let i=1;i<=2;i++){
      const level=y+(spring-y)*i/3
      w.fixture(a-half,a+half,level-.027,level+.027,depth+.024,depth+.082,grey)
    }
  }
  for(const x of [c-r,c,c+r])w.fixture(x-.087,x+.087,y,top,depth,depth+.17,light,21)
}

function entrance(batch:GeometryBatch,w:Wall){
  const {center:c,radius:r,y,glass,back,door}=poscoGate
  const spring=y+4.28,rise=3.87,top=y+10.35
  const l=c-r,b=c+r
  // Portal jambs, voussoirs, deep stone soffit and recessed double doors.
  for(const s of [-1,1]){
    const x=c+s*4.32
    w.fixture(x-1.1,x+1.1,30,top,-.26,.28,stone,21,8.64)
    w.fixture(x-.99*s-.23,x-.99*s+.23,y,top,-.02,.33,light,21,8.52)
    w.fixture(c+s*5.29-.38,c+s*5.29+.38,30,top+.68,-.14,.46,stone,21,8.64)
    w.fixture(c+s*5.29-.43,c+s*5.29+.43,top+.68,top+.85,-.16,.54,light,21)
    for(let i=0;i<4;i++){
      const a=c+s*(r+.056+i*.113)
      w.fixture(a-.056,a+.056,y,spring,.23,.37+i*.039,i%2?light:trim,21,8.52)
    }
    for(let i=0;i<8;i++){
      const a=c+s*(i+.5)*.58
      w.fixture(a-.262,a+.262,top-1.09,top-.53,.29,.38,light,21)
      w.fixture(a-.035,a+.035,top-.53,top-.37,.3,.41,grey,21)
    }
  }
  for(const s of [-1,1]){
    const a=c+s*r
    batch.quad(point(a,.35,y),point(a,.35,spring),point(a,glass,spring),point(a,glass,y),shade,[-s*dx,0,-s*dz],21)
  }
  arch(w,c,r,spring,rise,top,.34,glass,true)
  const offset=(rise*rise-r*r)/(2*r)
  for(const s of [-1,1]){
    for(let i=0;i<20;i++){
      const v=(k:number,d:number)=>{
        const a=Math.atan2(rise,offset)*k/20
        return point(c+s*((r+offset)*Math.cos(a)-offset),d,spring+(r+offset)*Math.sin(a))
      }
      const t=Math.atan2(rise,offset)*(i+.5)/20
      batch.quad(v(i,.36),v(i,glass),v(i+1,glass),v(i+1,.36),shade,[-s*dx*Math.cos(t),-Math.sin(t),-s*dz*Math.cos(t)],21)
    }
  }
  w.fixture(l,b,30,y,back,1.16,trim,21)
  w.fixture(c-5.62,c+5.62,top,top+.28,-.22,.5,light,21)
  w.fixture(c-.21,c+.21,top-.52,top+.98,.27,.51,trim,21)
  w.fixture(c-2.02,c+2.02,y+8.28,y+8.89,.34,.56,light,21)
  for(const h of [8.24,8.9,9.84])w.fixture(c-2.04,c+2.04,y+h,y+h+.046,.34,.57,trim,21)
  for(const side of [-1,1]){
    for(let i=0;i<5;i++){
      const a=c+side*(r+.12)
      w.fixture(a-.107,a+.107,y+i*.88,y+i*.88+.036,.35,.495,grey,21)
    }
  }
  w.surface(l,b,y+2.82,y+8.32,ink,glass,6)
  w.fixture(l,b,y+2.86,y+4.05,glass,glass+.19,grey,21)
  for(let i=0;i<8;i++)w.surface(l,b,y+3.06+.118*i,y+3.09+.118*i,bronze,glass+.195,6)
  w.fixture(c-.47,c+.47,y+3.15,y+3.94,glass+.191,glass+.21,trim,21)
  for(let i=0;i<7;i++){
    const x=l+(b-l)*i/6
    w.fixture(x-.04,x+.04,y+4.05,y+7.62,glass,glass+.085,bronze)
  }
  w.fixture(l,b,y+5.47,y+5.56,glass,glass+.09,bronze)
  for(const s of [-1,1]){
    const a=c+s*r
    batch.quad(point(a,glass,y),point(a,glass,y+2.86),point(a,back,y+2.86),point(a,back,y),shade,[-s*dx,0,-s*dz],21)
  }
  w.surface(l,b,y,y+2.86,shade,back,6)
  w.surface(l+.22,b-.22,y+.18,y+2.62,bronze,back+.06,6)
  w.fixture(l,b,y+2.73,y+2.87,back,glass,shade)
  for(const s of [-1,1]){
    const a=c+s*(door+r)/2
    w.surface(a-.972,a+.972,y,y+2.82,pane,glass+.015,22,.22)
    for(const x of [c+s*door,a,c+s*(r-.07)])w.fixture(x-.048,x+.048,y,y+2.86,glass-.08,glass+.08,ink)
    for(const h of [.15,1.14,2.66])w.fixture(a-.99,a+.99,y+h,y+h+.072,glass-.08,glass+.08,bronze)
    const leaf=c+s*(door-.05)
    for(const h of [.06,2.59])w.fixture(leaf-.045,leaf+.045,y+h,y+h+.085,glass-1.14,glass,bronze)
    w.fixture(leaf-.045,leaf+.045,y,y+2.67,glass-1.14,glass-1.07,bronze)
    w.fixture(leaf-s*.083-.018,leaf-s*.083+.018,y+.8,y+1.47,glass-.99,glass-.94,brass)
    w.fixture(c+s*.88-.28,c+s*.88+.28,y+2.694,y+2.725,back+.85,back+1.18,lamp,14)
  }
  w.fixture(c-1.21,c+1.21,y+.003,y+.014,back+.51,glass-1.19,ink,6)
  for(let i=0;i<20;i++){
    const d=back+.58+i*.093
    w.fixture(c-1.16,c+1.16,y+.014,y+.017,d,d+.019,bronze,6)
  }
  for(const d of [glass+.14,glass-.14])w.fixture(l,b,y,y+.012,d,d+.05,brass)
  for(let i=-4;i<=4;i++)w.fixture(c+i*.61-.022,c+i*.61+.022,y+.16,y+2.64,back+.04,back+.13,grey)
}

// Two flanking parapets and the taller central lantern return around the corner.
function tower(w:Wall,span:number){
  const bay=span/3
  for(let i=0;i<3;i++){
    const l=bay*i,r=l+bay,c=(l+r)/2,mid=i===1
    const top=mid?60.76:58.56
    w.fixture(l,r,37.16,top,-.29,.035,trim,21,8.52)
    w.fixture(l,r,30,33.24,-.29,.035,stone,21,8.64)
    for(const p of [l,r-.77])w.fixture(p,p+.77,33.24,37.16,-.22,.04,stone,21,8.64)
    w.entrance(l+.77,r-.77,33.24,37.16,1.23,shade,stone)
    w.surface(l+.77,r-.77,33.24,37.16,ink,-1.21,6)
    w.fixture(l,r,37.19,37.48,0,.32,light,21)
    for(const [y,h] of [[38.06,3.32],[43.23,3.37],[48.72,3.66]]){
      if(mid){
        for(const s of [-1,1]){
          const a=c+s*1.41
          w.fixture(a-.68,a+.68,y-.09,y+h+.12,.04,.12,grey,21)
          w.surface(a-.56,a+.56,y,y+h,pane,.138,22,.34)
          for(let k=1;k<3;k++)w.surface(a-.56,a+.56,y+k*h/3,y+k*h/3+.063,trim,.154,6)
        }
        w.fixture(c-.33,c+.33,y-1.18,y+h+.19,.05,.28,light,21,8.52)
      }else windowPair(w,c,y,h,1.4,y>48,.094)
    }
    for(const x of [l+.38,r-.38]){
      w.fixture(x-.408,x+.408,30,53.36,0,.37,stone,21,8.64)
      w.fixture(x-.42,x+.42,52.88,top+.36,.02,.49,light,21,8.52)
      for(const d of [-.16,.16])w.fixture(x+d-.042,x+d+.042,53.12,top+.2,.48,.535,grey,21)
    }
    w.fixture(l,r,53.25,53.42,.02,.26,light,21)
    w.surface(l+.89,r-.89,54.11,56.62,ink,.06,6)
    for(let k=0;k<=4;k++){
      const x=l+.86+k*(bay-1.72)/4
      w.fixture(x-.118,x+.118,54.02,56.71,.065,.355,light,21)
    }
    for(const y of [53.94,56.63,top-.25])w.fixture(l+.5,r-.5,y,y+.165,.04,.38,light,21)
    if(mid)windowPair(w,c,57.04,3.06,1.36,true,.118)
    for(let j=0;j<4;j++)w.fixture(l+.36+j*bay/4,l+1.07+j*bay/4,top,top+.38,-.34,.24,trim,21)
  }
}

export function drawPoscoFront(batch:GeometryBatch){
  const w=new Wall(batch,point(0,0,0),point(frontSpan,0,0),[-dz,0,dx],62)
  const c=poscoGate.center,corner=frontSpan-17.28
  const towerWall=(a:number,d:number,b:number,e:number,nx:number,nz:number)=>
    new Wall(batch,point(a,d,0),point(b,e,0),[nx,0,nz],63)
  // The right return occupies the same sixteen metres as the old side wall.
  tower(towerWall(corner,0,frontSpan,0,-dz,dx),17.28)
  tower(towerWall(frontSpan,0,frontSpan,-16.76,dx,dz),16.76)
  for(const face of [towerWall(corner,-16.76,corner,0,-dx,-dz),towerWall(frontSpan,-16.76,corner,-16.76,dz,-dx)]){
    const span=face.width
    face.fixture(0,span,50.86,58.56,-.29,0,stone,21,8.52)
    face.fixture(span/3,span*2/3,58.55,60.76,-.18,0,trim,21,8.52)
    for(let i=0;i<12;i++)face.fixture(.38+span*i/12,1.04+span*i/12,54,56.6,0,.04,shade)
  }
  w.ramp(corner,frontSpan,-16.76,0,58.56,58.56,grey)
  w.fixture(corner+5.78,frontSpan-5.78,58.54,60.76,-16.74,-.05,stone,21,8.52)
  for(const side of [-1,1]){
    const a=corner+8.64+side*2.86
    w.fixture(a-.07,a+.07,58.54,60.78,-16.77,-.11,trim,21)
  }
  const cap=(h:number)=>point(corner+8.64,-2.48,h)
  tube(batch,cap(60.75),cap(62.48),1.72,trim,1.72,8)
  tube(batch,cap(62.48),cap(62.7),1.97,bronze,1.97,8)
  tube(batch,cap(62.7),cap(63.55),1.97,new Color('#426257'),.08,8)
  tube(batch,cap(63.55),cap(67.25),.043,grey,.022)
  // Main range, paired lancets, upper ribbon and setback rooftop plant room.
  const left=c-5.64,right=c+5.64
  for(const [a,b,count] of [[0,left,8],[right,corner,3]]){
    const step=(b-a)/count
    for(let i=0;i<count;i++){
      const x=a+i*step,m=x+step/2
      const base=32.26+.053*Math.max(0,m-45)
      w.fixture(x,x+step,30,base,-.35,0,stone,21,8.64)
      w.fixture(x,x+.79,base,37.33,-.29,.06,stone,21,8.64)
      w.fixture(x+step-.79,x+step,base,37.33,-.29,.06,stone,21,8.64)
      w.entrance(x+.79,x+step-.79,base,36.86,1.14,shade,stone)
      w.surface(x+.8,x+step-.8,base+.06,36.8,ink,-1.13,6)
      w.fixture(x+.79,x+step-.79,36.86,37.33,-.29,.06,stone,21,8.64)
      w.fixture(x,x+step,37.33,46.8,-.26,-.022,stone,21,8.64)
      windowPair(w,m,38.17,3.02,1.59,false,.038)
      windowPair(w,m,42.96,3.12,1.46,true,.038)
      w.fixture(x-.18,x+.24,37.25,46.84,-.04,.24,stone,21,8.64)
      w.fixture(x-.23,x+.29,46.61,47.19,.01,.31,light,21)
    }
  }
  entrance(batch,w)
  w.fixture(left,right,42.94,46.8,-.21,.025,stone,21,8.64)
  for(const s of [-1,1])windowPair(w,c+s*2.77,43.17,2.91,1.44,true,.043)
  w.fixture(0,corner,46.8,51.18,-.4,-.12,trim,21,8.52)
  w.fixture(0,corner,46.79,47.02,-.19,.17,light,21)
  for(let i=0;i<14;i++){
    const x=(i+.5)*corner/14
    windowPair(w,x,47.64,2.18,1.35,false,-.098)
    w.fixture(x-1.42,x+1.42,49.86,50.05,-.1,.17,light,21)
  }
  w.fixture(0,corner,50.88,51.25,-.28,.25,light,21)
  w.fixture(27,corner,50.91,54.71,-11.5,-2.75,trim,21,8.52)
  for(const a of [27.83,32.41,34.66,37.55,50.2,52.4,59,61.25,64.5])
    w.surface(a,a+1.33,52.27,53.31,shade,-2.71,6)
}
