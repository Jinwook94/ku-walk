import { Color } from 'three'
import type { GeometryBatch, Vertex } from './meshes'
import { kuCampusBlockPavers } from './ku-street-materials'
import { tube } from './traffic-fixtures'
import { drawClippedCrown } from './ku-library-walk'
import { Wall } from './gwanak-facades'
import { futurePlazaPoint as p, futureBikeCourt as court, futureParkedBikes, futureTreeBed as bed, futureRail, futureSunken } from './ku-future-front-layout'

const steel=new Color('#888e8d'),black=new Color('#242628'),panel=new Color('#484a49')
const silver=new Color('#b9bab6'),white=new Color('#e7e5dc')

// Naver qES_J1lObpJ0cRgGznWzKw, 33° and 41°. The mapped rectangle
// includes a planted strip beside the open-sided rack.
export function drawFutureBikes(batch:GeometryBatch,terrain:(x:number,z:number)=>number) {
  const {left,right,near,far,divider,roof}=court
  const base=terrain(...p(divider,far))+.16
  const at=(u:number,d:number,h:number):Vertex=>{
    const [x,z]=p(u,d)
    return [x,base+h,z]
  }
  const [x,,z]=at(0,0,0),[a,,b]=at(0,1,0)
  const wall=new Wall(batch,at(0,0,0),at(36,0,0),[a-x,0,b-z],roof)
  const paving=new Color('#9c9a96')
  const tile=(u:number,d:number):Vertex=>{
    const [x,z]=p(u,d)
    return [x,terrain(x,z)+.16,z]
  }
  const spans=[futureRail.left,22,24,futureRail.right,26,28,30,32,34,36]
  const rows=[0,futureRail.back,4,6,futureRail.front,8,10,12]
  for(let i=1;i<spans.length;i++) for(let j=1;j<rows.length;j++) {
    const l=spans[i-1],r=spans[i],n=rows[j-1],f=rows[j]
    if(l<futureRail.right && n>=futureRail.back && f<=futureRail.front) continue
    batch.quad(tile(l,n),tile(l,f),tile(r,f),tile(r,n),paving,[0,1,0],kuCampusBlockPavers,0,r-l,f-n)
  }
  wall.fixture(left,right,-.26,.05,near,far,steel,8)
  wall.fixture(left+.09,divider-.08,.05,.16,near+.1,far-.1,new Color('#777b49'))
  const curb=new Color('#c2bcb2')
  wall.fixture(bed.left,bed.right,-.24,.18,bed.near,bed.far,curb,21)
  wall.fixture(bed.left+.1,bed.right-.1,.18,.2,bed.near+.1,bed.far-.08,new Color('#8a9151'),0)
  for(const u of [bed.left,bed.right-.28]) {
    wall.fixture(u,u+.28,.18,.48,bed.near,bed.far,curb,21)
    wall.fixture(u-.022,u+.302,.48,.54,bed.near,bed.far,silver,21)
  }
  for(let i=0;i<4;i++) drawClippedCrown(batch,at(22.35+i*1.16,7.49,.34),.59,.27,i)
  drawParkedBikes(batch,terrain)
  for(const d of [near+.06,(near+far)/2,far-.06])
    for(const u of [divider+.05,right-.05]) wall.fixture(u-.036,u+.036,.05,roof-.02,d-.036,d+.036,steel)
  wall.fixture(divider-.09,right+.09,roof-.066,roof,near-.1,far+.1,silver)
  wall.deck(divider-.09,right+.09,roof-.066,near-.1,far+.1,panel,6,[0,-1,0])
  wall.fixture(right-.085,right-.03,.36,roof-.12,near+.09,far-.09,panel)
  wall.fixture(right-.58,right-.02,.07,roof-.08,far-.1,far,steel)
  wall.surface(right-.55,right-.05,1.64,roof-.10,panel,far+.005,6)
  wall.surface(right-.55,right-.05,1.23,1.62,new Color('#6c4379'),far+.005,6)
  const line=(a:Vertex,b:Vertex,r:number,color:Color)=>tube(batch,a,b,r,color,r,5)
  const ring=(u:number,d:number,h:number,r:number,t:number,color:Color,sign=false)=>{
    const pt=(i:number)=>{
      const angle=i*Math.PI/8
      return at(u+r*Math.cos(angle),d,h+r*Math.sin(angle))
    }
    for(let i=0;i<16;i++) {
      line(pt(i),pt(i+1),t,color)
      if(!sign && i%2===0) line(at(u,d,h),pt(i),.004,steel)
    }
  }
  for(const u of [right-.43,right-.17]) ring(u,far+.018,1.82,.084,.012,white,true)
  line(at(right-.43,far+.018,1.82),at(right-.34,far+.018,1.96),.013,white)
  line(at(right-.34,far+.018,1.96),at(right-.17,far+.018,1.82),.013,white)
  line(at(right-.43,far+.018,1.82),at(right-.25,far+.018,1.82),.012,white)
  for(let i=0;i<8;i++) {
    const d=near+.4+i*.62
    for(const s of [-.055,.055])
      line(at(right-.18,d+s,.08),at(right-.44,d+s,.53),.021,steel)
    if(i===1 || i===5) continue
    const bike=(u:number,h:number)=>at(divider+u,d,.05+h)
    const frame=[black,silver,black,new Color('#77312c')][i%4]
    for(const u of [.46,1.55]) ring(divider+u,d,.38,.316,.025,black)
    for(const [u,h,v,k] of [[.46,.33,.78,.81],[.46,.33,.99,.32],[.99,.32,.74,.96],
      [.99,.32,1.37,.77],[.78,.81,1.37,.77],[1.55,.33,1.29,1.02]])
      line(bike(u,h),bike(v,k),.022,frame)
    line(bike(.61,.97),bike(.87,.97),.041,black)
    line(at(divider+1.29,d-.22,1.07),at(divider+1.29,d+.22,1.07),.018,black)
  }
}

// Small-wheel bikes in front of the grass bed, looking from the crossing at 15°.
function drawParkedBikes(batch:GeometryBatch,terrain:(x:number,z:number)=>number) {
  for(const [u,d,angle,paint] of futureParkedBikes) {
    const base=terrain(...p(u,d))+.16
    const c=Math.cos(angle),s=Math.sin(angle),frame=new Color(paint)
    const point=(x:number,h:number,offset=0):Vertex=>{
      const [px,pz]=p(u+x*c-offset*s,d+x*s+offset*c)
      return [px,base+h,pz]
    }
    const bar=(a:Vertex,b:Vertex,r=.019,tint=black)=>tube(batch,a,b,r,tint,r,6)
    for(const x of [-.455,.455]) {
      const rim=(i:number)=>point(x+.194*Math.cos(i*Math.PI/9),.224+.194*Math.sin(i*Math.PI/9))
      for(let i=0;i<18;i++) {
        bar(rim(i),rim(i+1),.031)
        if(i%3===0) bar(point(x,.224),rim(i),.006,steel)
      }
      bar(point(x,.224,-.062),point(x,.224,.062),.057)
    }
    bar(point(-.455,.224),point(-.04,.235),.043)
    bar(point(-.455,.224),point(-.18,.51))
    bar(point(-.04,.235),point(-.22,.816),.026)
    bar(point(-.31,.82),point(-.125,.82),.048)
    bar(point(-.105,.235),point(.365,.41),.057,frame)
    bar(point(.455,.224),point(.287,1.02),.028)
    bar(point(.359,.47),point(.308,.9),.045,frame)
    bar(point(.287,1.02,-.278),point(.287,1.02,.278))
    for(const side of [-1,1]) {
      bar(point(.287,1.02,side*.168),point(.287,1.02,side*.278),.029)
      bar(point(-.04,.235),point(-.04+side*.11,.235,side*.108),.017,steel)
    }
    bar(point(-.1,.23),point(-.18,.013,.16),.012)
  }
}

export function drawFutureRail(batch:GeometryBatch,glass:GeometryBatch,terrain:(x:number,z:number)=>number) {
  const {left,right,back,front}=futureRail
  const tint=new Color('#95aaa2'),stone=new Color('#afa99f')
  const anchor=(u:number,d:number):Vertex=>{
    const [x,z]=p(u,d)
    return [x,terrain(x,z)+.16,z]
  }
  for(const [from,to,count] of [[anchor(left,front),anchor(right,front),6],
    [anchor(right,front),anchor(right,back),4],
    [anchor(right,back),anchor(futureSunken.left,back),7],
    [anchor(left,futureSunken.top),anchor(left,front),2]] as const) {
    const dx=to[0]-from[0],dz=to[2]-from[2],span=Math.hypot(dx,dz)
    const wall=new Wall(batch,from,to,[-dz/span,0,dx/span],1.12)
    const step=span/count
    for(let i=0;i<count;i++) {
      const l=i*step,r=l+step,h=(to[1]-from[1])*(i+.5)/count
      wall.fixture(l,r,h-.18,h+.16,-.1,.1,stone,21)
      wall.fixture(l,r,h+.16,h+.21,-.04,.04,steel)
      wall.translucentPane(glass,l+.006,r-.006,h+.21,h+1.1,tint,0,.29)
      wall.fixture(l,r,h+1.1,h+1.12,-.012,.012,steel)
      for(const x of [l+.12,r-.12]) wall.fixture(x-.025,x+.025,h+.2,h+.34,-.04,.04,steel)
    }
  }
}
