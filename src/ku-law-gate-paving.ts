import { Color } from 'three'
import { kuLawGatePoint as point,lawGateProfile,lawHump } from './ku-law-rear-gate-layout'
import { kuRoadAsphalt,kuRoadPaint,kuTactileDots,kuTactileGuide } from './ku-street-materials'

type Point=[number,number]
type Lift=number|((x:number,z:number)=>number)
type Pave=(outline:Point[],lift:Lift,color:Color,kind:number)=>void
const paper=new Color('#e7e3da'),yellow=new Color('#efba43'),repair=new Color('#898484')
const steel=new Color('#95877a'),iron=new Color('#564b47'),tactile=new Color('#d7a540')

export function lawGatePaint(pave:Pave) {
  const patch=(pts:Point[],lift:Lift,c:Color,k:number)=>pave(pts.map(([u,v])=>point(u,v)),lift,c,k)
  const {left,right,near,far,skew}=lawHump
  const at=(u:number,v:number):Point=>[u,v-skew*u]
  const table=(x:number,z:number)=>lawGateProfile(x,z)+.006
  // Match the eight white bars, preserving the diagonal seam and the worn
  // course across the inner half. Both paint and pavement sample the crown.
  const width=(right-left)/17
  for(let row=0;row<12;row++){
    const a=near+(far-near)*row/12,b=near+(far-near)*(row+1)/12
    for(let i=0;i<17;i++){
      const u=left+width*i,v=u+width
      const patched=row>=8 && (i>=4 && i<=10 || i===11 && row>=10)
      patch([at(u,a),at(v,a),at(v,b),at(u,b)],table,patched ? repair : i%2 ? paper : yellow,
        patched ? kuRoadAsphalt : kuRoadPaint)
    }
  }

  // Looking from the campus toward the street, bars 4 and 5 break around
  // two covers. The three short western bars finish at the patched kerb.
  const crossing=(u:number,v:number):Point=>[u-.15*v,-4.93+.15*u+v]
  // Fill the flared mouth up to the Bukaksan-ro lane edge on both sides.
  patch([[-9.04,-9.38],[6.56,-7.47],[4.39,-3.27],[-5.21,-2.59]],.188,repair,kuRoadAsphalt)
  patch([crossing(-5.75,0),crossing(3.96,0),crossing(3.96,3.83),crossing(-5.38,3.83)],.195,repair,kuRoadAsphalt)
  const band=(u:number,a:number,b:number)=>patch([crossing(u,a),crossing(u+.51,a),crossing(u+.51,b),crossing(u,b)],.204,paper,kuRoadPaint)
  for(let i=0;i<8;i++){
    const u=-4.78+i*1.087
    if(i===3||i===4){
      band(u,.14,1.91)
      band(u,2.76,i===3 ? 3.20 : 3.55)
    }else band(u,.14,[2.22,2.53,2.72,0,0,3.53,3.41,3.08][i])
  }
  for(const [u,v,r] of [[-1.22,2.33,.32],[-.10,2.34,.34],[-.61,-.55,.31],[-5.13,1.71,.30],[3.80,3.72,.33]]){
    for(const [scale,h,c] of [[1,.208,iron],[.94,.211,steel],[.84,.214,iron],[.62,.216,steel],[.53,.218,iron],[.19,.22,steel]] as const){
      patch(Array.from({length:24},(_,i)=>crossing(u+r*scale*Math.cos(i*Math.PI/12),
        v+r*scale*Math.sin(i*Math.PI/12))),h,c,6)
    }
    for(let i=0;i<12;i++){
      const angle=i*Math.PI/6
      const a=u+r*.72*Math.cos(angle),b=v+r*.72*Math.sin(angle)
      patch([crossing(a-.02,b),crossing(a,b+.022),crossing(a+.02,b),crossing(a,b-.022)],.223,steel,6)
    }
  }
  // Staggered tactile warning tiles follow the curved ramp.
  for(const side of [-1,1]){
    for(let i=0;i<6;i++){
      const u=side*(5.82-.15*Math.max(0,i-2)),v=-1.85-.30*i
      patch([[u-.29,v],[u+.29,v],[u+.29,v+.294],[u-.29,v+.294]],.288,tactile,kuTactileDots)
    }
    patch([[side*6.10,-2.48],[side*7.55,-2.48],[side*7.55,-2.18],[side*6.10,-2.18]],.29,tactile,kuTactileGuide)
  }
}
