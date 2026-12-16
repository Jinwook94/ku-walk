import { Color } from 'three'
import type { Wall } from './gwanak-facades'
import { northPorch, sangnamNorth } from './ku-politics-hall-layout'

const stone=new Color('#bdb9b0'),pale=new Color('#d1cac0'),shade=new Color('#8f8c85')
const sill=new Color('#989590'),shadow=new Color('#484744'),reveal=new Color('#716d66')
const steel=new Color('#a9aba8'),black=new Color('#242626'),smoke=new Color('#243438')
const sky=new Color('#546d7e'),warm=new Color('#ded7c0'),lamp=new Color('#fff5cc')

// North portico. All heights refer to the landing. The curved soffit spans
// the thickness of the arch so the opening stays open in oblique views.
export function sangnamNorthFacade(wall:Wall,grade:number,index:number){
  const w=wall.raisedBy(grade)
  const {center:c,half}=sangnamNorth
  const {depth,post,clear,band,cap}=northPorch
  const left=c-half,right=c+half,l=left-post,r=right+post
  const back=depth-.58
  for(const [a,b] of [[0,left],[right,wall.width]]){
    w.surface(a,b,-3.6,band,stone,0,21,9.35)
    w.fixture(a,b,-.29,.03,0,.13,sill,20)
    w.fixture(a,b,clear-.19,clear+.02,0,.18,pale,21,3.34)
  }

  // Dark bronze glazed entrance with above-door lights and paired pull bars.
  w.surface(left,right,-.11,clear,black,0,6)
  const pitch=2*half/6
  for(let i=0;i<6;i++){
    const a=left+i*pitch,b=a+pitch
    w.surface(a+.027,b-.027,.09,2.24,i===1||i===4?sky:smoke,.035,22,1.6)
    w.surface(a+.03,b-.03,2.36,clear-.095,i<2?warm:sky,.04,22,1.5)
    w.fixture(a-.026,a+.026,0,clear,.02,.092,black)
    w.fixture(a,b,.015,.091,.03,.075,steel)
  }
  w.fixture(left,right,2.24,2.365,0,.109,black)
  for(const x of [c-pitch,c+pitch]){
    for(const u of [x-.085,x+.085]){
      w.fixture(u-.018,u+.018,.6,1.52,.178,.213,steel)
      for(const y of [.63,1.46])w.fixture(u-.018,u+.018,y,y+.03,.034,.19,steel)
    }
  }
  for(const x of [l,right]){
    w.fixture(x,x+post,-1.14,cap,back,depth,stone,21,3.34)
    w.fixture(x,x+post,-.39,cap,0,.41,stone,21,3.34)
    w.fixture(x-.047,x+post+.047,-.86,.1,back-.04,depth+.04,sill,20)
    for(let h=.56;h<cap;h+=.565)w.surface(x,x+post,h,h+.012,shade,depth+.004,6)
    w.fixture(x,x+post,clear,band,0,back,stone,21,3.34)
  }
  w.fixture(left,right,clear,band,back,depth,pale,21,3.34)
  w.signFace(index,5.06,.79,c,(band+clear)*.5,depth+.032)
  w.fixture(left,right,clear,clear+.19,0,back,shadow,20)
  for(let i=0;i<8;i++)for(let j=0;j<3;j++){
    const a=left+half*i/4,d=back*j/3
    w.ramp(a+.01,a+half/4-.01,d+.009,d+back/3-.009,clear-.013,clear-.013,reveal,-1)
  }
  for(let row=0;row<2;row++)for(let i=-2;i<=2;i++){
    const x=c+1.02*i,d=.52+row*1.1
    w.ceilingRing(x,d,clear-.02,.093,.021,steel,6)
    w.ceilingRing(x,d,clear-.022,.074,.074,lamp,14)
  }

  const spring=band+.045,rise=2.38,archCap=cap-.46
  const arch=(theta:number,r:number)=>[c+(half+r)*Math.sin(theta),spring+(rise+r)*Math.cos(theta)] as [number,number]
  w.fixture(left,right,band,spring,back,depth,stone,20)
  for(let i=0;i<40;i++){
    const a=Math.PI*(i/40-.5),b=a+Math.PI/40
    const p=arch(a,0),q=arch(b,0)
    for(const d of [back,depth])w.face([p,q,[q[0],archCap],[p[0],archCap]],d,stone,21,3.34)
    const tread=w.segment([q[0],depth],[q[0],back])
    tread.ramp(0,depth-back,0,q[0]-p[0],q[1],p[1],shade,-1)
    w.face([p,q,arch(b,.105),arch(a,.105)],depth+.014,i%2?pale:stone,20)
    if(i%2===0)w.face([p,arch(a+.004,0),arch(a+.004,.114),arch(a,.114)],depth+.018,shade)
  }
  w.fixture(l,r,archCap,cap,0,depth,stone,21,3.34)
  w.fixture(l-.13,r+.13,cap-.31,cap-.18,0,depth+.13,shade,20)
  w.fixture(l-.075,r+.075,cap,cap+.12,0,depth+.075,pale,20)
  w.deck(left,right,band,.02,back,shade,20)
}
