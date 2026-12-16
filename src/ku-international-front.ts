import { Color } from 'three'
import { Wall } from './gwanak-facades'
import type { Geography } from './geo'
import type { GeometryBatch,Vertex } from './meshes'
import { tube } from './traffic-fixtures'
import { anamSign } from './anam-signs'
import { drawClippedCrown } from './ku-library-walk'
import { beds,benches,forecourtPoint,landing,rampY } from './ku-international-layout'

const stone=new Color('#c8bfb4'),ash=new Color('#999790'),steel=new Color('#adb0ae')
const dark=new Color('#1e2327'),frame=new Color('#37414c'),vent=new Color('#080e14')
const blue=new Color('#30567b'),pale=new Color('#43688c'),tinted=new Color('#1e303e')
const tile=new Color('#e3ded2'),oak=new Color('#90684d'),soil=new Color('#5d4b3b')
const bloom=['#b42d45','#c74051','#9c2032','#e25864','#a33736'].map(hex=>new Color(hex))

export function internationalFront(batch:GeometryBatch,wall:Wall,top:number,geo:Geography){
  const mid=wall.width*.47,end=wall.width-mid
  const w=new Wall(batch,at(0,0,0),at(1,0,0),wall.normal,top-landing)
  function at(u:number,y:number,d:number):Vertex{
    const [x,z]=forecourtPoint(u,d)
    return [x,landing+y,z]
  }
  const roof=top-landing
  w.surface(-mid,end,-1.55,roof,stone,0,23,4)
  // Two wide lights meet at each narrow paired vent. Three repeated ribbon courses.
  const cap=roof-1.89,base=3.29,pitch=(cap-base)/3
  const step=wall.width/28
  w.surface(-mid,end,base,cap,frame,.16,6)
  for(let i=0;i<28;i++){
    const l=i*step-mid+.022,r=l+step-.044
    for(let k=0;k<3;k++){
      const y=base+pitch*k,v=y+pitch*.42
      const glass=(k+i*3)%7===0?pale:blue
      w.surface(l,r,y+.022,v-.021,glass,.19,22,4)
      w.surface(l,r,v+.39,y+pitch-.024,glass,.19,22,4)
      const split=i%2===0?r-.67:l+.67
      const [a,b,c,d]=i%2===0?[l,split-.022,split,r]:[split+.022,r,l,split]
      w.surface(a,b,v+.02,v+.35,glass,.19,22,4)
      w.surface(c,d,v+.02,v+.35,(i+k*2)%10<2?tinted:vent,.18,6)
      w.fixture(c,d,v+.02,v+.048,.18,.245,frame)
    }
    w.fixture(l-.039,l,base,cap,.16,.227,frame)
  }
  w.fixture(-mid,end,base-.1,base,0,.29,frame)
  w.fixture(-mid,end,cap-.08,cap+.07,0,.31,steel)
  w.surface(-mid,end,cap,roof-.21,dark,.015,6)
  for(let i=0;i<7;i++){
    const l=i*step*4-mid
    w.fixture(l,l+.42,cap,roof,0,.49,stone,23,4)
    w.surface(l+.45,l+4*step-.04,cap+.02,roof-.26,tinted,.028,22,1.7)
  }
  w.fixture(-mid-.11,end+.11,roof-.24,roof+.03,0,1.18,ash)
  w.fixture(-mid-.11,end+.11,roof-.14,roof+.02,1.18,1.23,frame)
  for(const [l,r] of [[-mid,-3.2],[3.2,end]]){
    const n=Math.round((r-l)/5.65)
    for(let i=0;i<n;i++){
      const x=l+(r-l)*i/n,span=(r-l)/n
      w.fixture(x,x+.55,-1.12,base,0,.21,stone,23,4)
      w.surface(x+.55,x+span,-.58,2.51,dark,.026,6)
      for(let j=0;j<4;j++){
        const u=x+.55+(span-.55)*j/4
        w.surface(u+.03,u+(span-.55)/4-.02,-.54,2.09,tinted,.05,22,3.76)
        w.surface(u+.03,u+(span-.55)/4-.02,2.13,2.47,tinted,.05,22,3.76)
      }
    }
  }
  w.surface(-2.94,2.94,0,4.57,dark,.25,6)
  for(let j=0;j<6;j++){
    const u=-2.91+.97*j
    w.surface(u+.012,u+.958,.03,2.27,j===3?vent:tinted,.275,22,3.76)
    w.surface(u+.012,u+.958,2.45,3.23,tinted,.28,22,4)
    w.surface(u+.012,u+.958,3.51,4.53,tinted,.28,22,4)
    w.fixture(u-.016,u+.016,0,3.36,.28,.33,steel)
  }
  for(const y of [2.27,3.23])w.fixture(-2.93,2.93,y,y+(y>3?.28:.18),.26,.38,steel)
  for(const x of [-1.04,-.9,.9,1.04]){
    tube(batch,at(x,.26,.46),at(x,1.43,.46),.019,steel)
    for(const y of [.31,1.38])tube(batch,at(x,y,.28),at(x,y,.46),.018,steel)
  }
  for(const x of [-3.23,3.23]){
    w.fixture(x-.3,x+.3,-.8,3.33,0,.57,stone,23,4)
    for(const d of [.36,3.94])tube(batch,at(x,4.81,d),at(x,6.61,1.26),.034,steel)
    tube(batch,at(x,6.61,1.26),at(x,6.61,.19),.044,frame)
  }
  w.fixture(-3.76,3.76,4.34,4.86,.19,4.12,frame)
  for(const h of [4.39,4.78])w.fixture(-3.76,3.76,h,h+.03,4.12,4.15,steel)
  for(let i=0;i<12;i++)for(let j=0;j<6;j++){
    const u=-3.6+.6*i,d=.32+.6*j
    w.fixture(u,u+.586,4.313,4.34,d,d+.586,tile)
    if(i%5===3 && j%3===1)w.fixture(u+.19,u+.4,4.29,4.313,d+.19,d+.4,tile,7)
  }
  w.fixture(-3.26,3.26,-1.12,0,0,2.97,stone,23,4)
  for(let i=0;i<4;i++){
    const d=2.97+.345*i
    w.fixture(-3.26,.5,-1.12,-.16*i,d,d+.345,stone,23,4)
    w.fixture(-3.26,.5,-.16*i-.032,-.16*i,d+.321,d+.356,ash)
  }
  const ramp=(u:number,d:number,h=0)=>at(u,rampY(u)-landing+h,d)
  w.fixture(.5,1,-1.1,0,2.97,4.35,stone)
  batch.quad(ramp(1,2.97),ramp(6.48,2.97),ramp(6.48,4.35),ramp(1,4.35),stone,[.084,.992,-.099],8)
  for(const d of [3.02,4.29]){
    const posts=[.5,1,2.8,4.6,6.4]
    for(const [i,u] of posts.entries()){
      tube(batch,ramp(u,d),ramp(u,d,.83),.024,steel)
      if(i)tube(batch,ramp(posts[i-1],d,.83),ramp(u,d,.83),.03,steel)
    }
  }
  w.fixture(.5,6.48,-1.23,.06,4.25,4.39,ash,23,5)
  w.fixture(.5,6.48,.06,.12,4.21,4.43,stone)
  garden()
  function garden(){
    for(const [l,r] of [...beds,[3.26,6.48],...benches.map(c=>[c-1.7,c+1.7])]){
      const x=Number(((l+r)/2).toFixed(3))
      const depth=benches.includes(x)?3.1:l===3.26?2.93:4.23
      const h=geo.meshHeight(...forecourtPoint(x,depth))-landing+1.01
      w.fixture(l,r,-1.42,h,.49,depth,stone,23,5)
      w.fixture(l-.02,r+.02,h,h+.096,.49,depth+.045,tile)
      w.fixture(l+.11,r-.11,h+.096,h+.108,.63,depth-.1,soil)
      const count=Math.round((r-l)/.53)
      for(let i=0;i<count;i++){
        const u=l+(r-l)*i/count
        w.surface(u,u+.018,-1.27,h,ash,depth+.01,6)
        const seed=13*i+Math.round(x+27)
        drawClippedCrown(batch,at(u+.29,h+.29,depth-.43),.49,.29,seed,true,bloom,1.13)
        drawClippedCrown(batch,at(u+.22,h+.21,depth-.99),.61,.33,seed+1)
      }
      if(x<10 && !benches.includes(x)){
        tube(batch,at(x,h,1.58),at(x,h+1.1,1.58),.067,soil)
        for(let i=0;i<4;i++)drawClippedCrown(batch,at(x+.44*Math.cos(i*2),h+1+.053*i,1.58+.39*Math.sin(i*2)),.78,.46,24+i,true)
      }
    }
    for(const x of benches){
      const y=geo.meshHeight(...forecourtPoint(x,3.6))-landing+.16
      for(const u of [x-1.55,x+.04]){
        for(let j=0;j<6;j++){
          const d=3.29+.093*j,h=y+.51+.086*j
          w.fixture(u,u+1.51,y+.399,y+.44,d,d+.084,oak)
          w.fixture(u,u+1.51,h,h+.076,3.27-.022*j,3.31-.022*j,oak)
        }
        for(const b of [u+.16,u+1.35]){
          for(const d of [3.32,3.74])w.fixture(b,b+.049,y-.08,y+.4,d,d+.048,dark)
          tube(batch,at(b,y+.39,3.33),at(b,y+1,3.16),.027,dark)
          w.fixture(b,b+.047,y+.34,y+.402,3.27,3.85,dark)
        }
      }
    }
    // Three-sided litter bin beside the pair of benches nearest the steps.
    w.fixture(-6.45,-5.97,-.54,.23,3.55,4.04,steel)
    w.fixture(-6.47,-5.95,.23,.29,3.53,4.06,ash)
    w.surface(-6.42,-6,-.005,.164,dark,4.046,6)
    for(const x of [-4.4,10.62]){
      tube(batch,at(x,0,3),at(x,3.58,3),.074,dark,.043)
      w.fixture(x-.175,x+.175,3.55,3.97,2.825,3.175,steel)
      for(const dx of [-.18,.18])for(const d of [2.82,3.18])tube(batch,at(x+dx,3.53,d),at(x+dx,4,d),.022,dark)
      tube(batch,at(x,3.97,3),at(x,4.23,3),.35,dark,.04,4)
    }
    w.fixture(8.26,10.18,.05,1.61,3.28,3.65,ash,23,4)
    w.signFace(anamSign('internationalStone',geo.data.storefronts?.length??0),1.74,.55,9.22,1.265,3.67)
  }
}
