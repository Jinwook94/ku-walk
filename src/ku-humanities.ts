import { Color,ShapeUtils,Vector2 } from 'three'
import { Wall } from './gwanak-facades'
import { anamSign } from './anam-signs'
import type { Geography,Ring } from './geo'
import type { GeometryBatch,Vertex,Normal } from './meshes'
import { tube } from './traffic-fixtures'
import { humanitiesDatum as datum,humanitiesPoint as point,humanitiesRoof as roof,humanitiesFence,humanitiesRail } from './ku-humanities-layout'

const concrete=new Color('#918d84'),dark=new Color('#36393b'),steel=new Color('#838485')
const zinc=new Color('#b6b6ad'),glass=new Color('#506475'),burgundy=new Color('#782438')
const cloth=new Color('#962f48'),green=new Color('#05776f'),white=new Color('#e2dfdb')
const up:Normal=[0,1,0]
type P=[number,number]
function vertex(p:P,y:number):Vertex{return [p[0],y,p[1]]}

export function humanitiesMesh(batch:GeometryBatch,geo:Geography,ring:Ring){
  const off=geo.data.storefronts?.length??0
  const corners:Vector2[]=[]
  for(let i=0;i<ring.length;i+=2)corners.push(new Vector2(ring[i],ring[i+1]))
  const v=(i:number):Vertex=>[corners[i].x,roof,corners[i].y]
  for(const [a,b,c] of ShapeUtils.triangulateShape(corners,[]))batch.tri(v(a),v(b),v(c),concrete,up,20)
  const winding=Math.sign(ShapeUtils.area(corners))
  for(const [i,p] of corners.entries()){
    const q=corners[(i+1)%corners.length],len=p.distanceTo(q)
    const normal:Normal=[winding*(q.y-p.y)/len,0,winding*(p.x-q.x)/len]
    const w=new Wall(batch,[p.x,datum,p.y],[q.x,datum,q.y],normal,roof-datum)
    w.surface(0,len,-6.5,roof-datum,concrete,0,20)
    const n=Math.max(1,Math.round(len/3.68)),stride=len/n
    for(let k=0;k<3;k++){
      const h=k*4.24
      w.fixture(0,len,h,h+.32,0,.19,zinc,20)
      for(let j=0;j<n;j++){
        const c=(j+.5)*stride
        w.surface(c-.41*stride,c+.41*stride,h+.55,h+3.89,dark,.041,6)
        for(const side of [-1,1]){
          const x=c+side*stride*.2
          w.surface(x-.18*stride,x+.18*stride,h+.66,h+3.76,glass,.065,22,1.68)
        }
        w.surface(c-.41*stride,c+.41*stride,h+2.99,h+3.09,steel,.08,6)
      }
    }
    w.fixture(0,len,roof-datum-.23,roof-datum+.22,-.19,.21,zinc,20)
  }
  // Each run uses its own tangent so the pitch of the scaffolding follows the setback.
  function run(a:P,b:P){
    const len=Math.hypot(b[0]-a[0],b[1]-a[1])
    const dx=(b[0]-a[0])/len,dz=(b[1]-a[1])/len
    const normal:Normal=[-dz,0,dx]
    const at=(u:number,h:number,d=0):Vertex=>[a[0]+dx*u-dz*d,h,a[1]+dz*u+dx*d]
    const wall=new Wall(batch,vertex(a,0),vertex(b,0),normal,roof+2)
    return {len,at,wall,normal}
  }
  function scaffold(start:P,end:P,open:number,partial=false){
    const {len,at,wall:w}=run(start,end)
    const n=Math.round(len/1.76),step=len/n
    const bottom=Math.min(geo.meshHeight(...start),geo.meshHeight(...end))-.12
    const top=roof+1.01
    for(let i=0;i<=n;i++){
      const x=i*step
      w.fixture(x-.027,x+.027,bottom,top+.31+.61*Math.abs(Math.sin(i*3.72)),-.027,.027,zinc)
      if(i%2===0)w.fixture(x-.027,x+.027,bottom,top,-.76,-.7,steel)
    }
    for(let y=roof+.42;y>bottom;y-=1.86){
      w.fixture(0,len,y-.075,y,-.78,.039,steel)
      w.surface(0,len,y+.48,y+.515,zinc,.046,6)
      w.surface(0,len,y+.94,y+.978,zinc,.046,6)
      for(let i=0;i<n;i+=3){
        const x=i*step
        w.face([[x,y],[x+.061,y],[x+step,y+1.86],[x+step-.061,y+1.86]],.062,zinc)
      }
    }
    for(let i=0;i<n;i++){
      if(i<open || (partial && i%9===6))continue
      const x=i*step
      const strip=!partial && i===Math.floor(n*.422)
      for(let j=0;j<5;j++){
        const h=top-j*3.72
        if(h<bottom)break
        const shade=strip?green:(i+j)%4===0?cloth:burgundy
        w.surface(x,x+step,Math.max(h-3.72,bottom),h,shade,.087,21,8.61)
        w.surface(x,x+.024,Math.max(h-3.72,bottom),h,steel,.1,6)
        w.surface(x,x+step,h-.043,h,dark,.101,6)
      }
    }
    return w
  }
  const east=scaffold(point(-1.03,-.85),point(-1.03,31.45),2)
  scaffold(point(31.72,-.95),point(-1.03,-.95),0,true)
  scaffold(point(57.03,6.54),point(31.72,6.54),0,true)
  scaffold(point(31.72,6.54),point(31.72,-.95),0,true)
  scaffold(point(57.03,29.62),point(57.03,6.54),1,true)
  scaffold(point(-.92,34.63),point(34.78,34.63),0,true)
  scaffold(point(34.78,29.62),point(57.03,29.62),0,true)
  // Split the contractor and campus lettering at the green vertical sheet.
  const h=roof-4.34
  east.signFace(anamSign('humanitiesJeonin',off),8.36,2.05,8.03,h,.139)
  east.signFace(anamSign('humanitiesTitle',off),9.63,2.05,19.12,h,.139)
  east.signFace(anamSign('humanitiesEnd',off),4.8,2.05,26.34,h,.139)
  for(let i=0;i<6;i++){
    const x=i*5.36
    east.face([[x,roof+.95],[x+5.36,roof+.95],[x+5.36,roof+1.6],[x+1.16,roof+1.93]],-.3,white,20)
  }

  const rail=humanitiesRail
  const road=new Color('#585757'),paint=new Color('#d5d3c6')
  function street(u:number,d:number,h:number):Vertex{
    const p=point(u,d)
    return vertex(p,geo.meshHeight(...p)+h)
  }
  for(let d=-6;d<36;d+=.5){
    for(let u=rail.u;u< -3;u+=1){
      batch.quad(street(u,d,.078),street(u+1,d,.078),street(u+1,d+.5,.078),street(u,d+.5,.078),road,up,4)
    }
    for(const u of [-12.45,-3.42]){
      batch.quad(street(u,d,.103),street(u+.11,d,.103),street(u+.11,d+.5,.103),street(u,d+.5,.103),paint,up,6)
    }
  }
  for(let d=rail.start;d<=rail.end;d+=2){
    tube(batch,street(rail.u,d,0),street(rail.u,d,1.04),.043,zinc)
    tube(batch,street(rail.u,d,0),street(rail.u,d,.17),.094,dark)
    if(d<rail.end)for(const h of [.39,.69,1.04]){
      tube(batch,street(rail.u,d,h),street(rail.u,d+2,h),h===1.04?.045:.024,zinc)
    }
  }
  const {left,right,front,back}=humanitiesFence
  function barrier(a:P,b:P,waves=false){
    const {len,at,normal,wall:w}=run(a,b)
    const y=(u:number)=>{const [x,,z]=at(u,0);return geo.meshHeight(x,z)}
    const n=Math.ceil(len/(waves?2.1:1.47))
    for(let i=0;i<n;i++){
      const l=len*i/n,r=len*(i+1)/n,lo=y(l),hi=y(r),mid=(lo+hi)*.5
      const height=waves?1.83:2.26
      batch.quad(at(l,lo-.16),at(r,hi-.16),at(r,hi+height),at(l,lo+height),white,normal,20)
      if(waves)w.signFace(anamSign('humanitiesWave',off),r-l-.04,1.39,(l+r)*.5,mid+.932,.032)
      tube(batch,at(l,lo+.06,.065),at(l,lo+height+.14,.065),.034,steel,.034,6)
      for(const dy of [.11,height])tube(batch,at(l,lo+dy,.059),at(r,hi+dy,.059),.036,steel,.036,6)
      if(waves)w.fixture(l-.155,l+.155,lo+.012,lo+.163,-.2,.23,dark)
    }
  }
  barrier(point(left,front),point(left,back),true)
  barrier(point(right,front),point(left,front))
  barrier(point(left,back),point(right,back))
  barrier(point(right,back),point(right,front))
  const gate=run(point(4.05,front),point(left,front))
  const top=geo.meshHeight(...point(.7,front))+4.36
  for(const u of [.09,gate.len-.09])tube(batch,gate.at(u,top-5,.055),gate.at(u,top+.41,.055),.088,steel)
  for(const y of [top-.27,top+.28])gate.wall.fixture(0,gate.len,y,y+.068,0,.156,steel)
  gate.wall.signFace(anamSign('humanitiesGate',off),5.34,.61,gate.len/2,top,.19)
}
