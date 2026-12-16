import { Color } from 'three'
import type { GeometryBatch,Vertex } from './meshes'
import { kuLawGatePoint,hillCenter,hillLift,lawHill,hillReturn } from './ku-law-rear-gate-layout'
import { kuRoadAsphalt,kuRoadPaint,kuSidewalkPavers } from './ku-street-materials'
import { tube } from './traffic-fixtures'
import { drawClippedCrown } from './ku-library-walk'

type Pave=(outline:[number,number][],lift:number|((x:number,z:number)=>number),tint:Color,kind:number)=>void
type Ground=(u:number,v:number)=>number
const stripe=new Color('#ddd9cd'),yellow=new Color('#dbad46'),tar=new Color('#767777')
const brick=new Color('#a1504f'),paving=new Color('#858587'),kerb=new Color('#b4b1ac')
const iron=new Color('#393a38'),aluminium=new Color('#ababaa'),grate=new Color('#494946')

export function drawLawHill(batch:GeometryBatch,ground:Ground,pave:Pave){
  const {start,end,humpStart,humpEnd,rail,guard}=lawHill
  const pos=(s:number,d:number)=>kuLawGatePoint(-s,hillCenter(s)+d)
  const at=(s:number,d:number,lift:number):Vertex=>{
    const [x,z]=pos(s,d)
    return [x,ground(-s,hillCenter(s)+d)+lift,z]
  }
  const quad=(a:number,b:number,l:number,r:number)=>[pos(a,l),pos(b,l),pos(b,r),pos(a,r)]
  const rect=(a:number,b:number,l:number,r:number,h:number,c:Color,k=6)=>pave(quad(a,b,l,r),h,c,k)
  const railTube=(s:number,t:number,d:number,h:number,r:number,c:Color)=>
    tube(batch,at(s,d,h),at(t,d,h),r,c,r,8)

  // Carry the grey approach through the junction, burying the default
  // centreline where the red downhill strip and drain terminate.
  rect(-3.2,start,-3.32,3.3,.186,tar,kuRoadAsphalt)
  rect(-3.2,start,-6.22,-3.32,.264,paving,kuSidewalkPavers)
  const gate=(s:number,v:number)=>kuLawGatePoint(-s,v)
  for(let i=1;i<hillReturn.length;i++){
    const [a,b]=hillReturn[i-1],[c,d]=hillReturn[i]
    pave([gate(a,b),gate(c,d),gate(c,-.90),gate(a,-.90)],.268,paving,kuSidewalkPavers)
    pave([gate(a,b),gate(c,d),pos(c,3.29),pos(a,3.29)],.192,tar,kuRoadAsphalt)
    const arc=(t:number,offset:number)=>gate(a+(c-a)*t+offset*(d-b)/Math.hypot(c-a,d-b),
      b+(d-b)*t-offset*(c-a)/Math.hypot(c-a,d-b))
    for(const [startOffset,endOffset,tint,h] of [[-.14,0,kerb,.28],[.18,.28,yellow,.214]] as const){
      pave([arc(0,startOffset),arc(1,startOffset),arc(1,endOffset),arc(0,endOffset)],h,tint,kuRoadPaint)
    }
  }
  pave([gate(7.9,-.90),pos(7.9,5.66),pos(12.2,5.66),gate(12.2,-5.372)],.268,paving,kuSidewalkPavers)
  rect(start,end,-3.32,3.3,.19,tar,kuRoadAsphalt)
  rect(start,end,3.3,5.66,.268,paving,kuSidewalkPavers)
  rect(start,end,-6.22,-3.32,.264,paving,kuSidewalkPavers)
  rect(start,end,-4.05,-3.32,.276,kerb)
  for(const [a,b] of [[8.27,12.45],[15.78,20.22],[23.13,27.15],[30.1,33.28]]){
    rect(a,b,.099,2.99,.201,brick,kuRoadAsphalt)
  }
  for(const [a,b] of [[start,humpStart],[humpEnd,end]]){
    rect(a,b,-.063,.063,.208,yellow,kuRoadPaint)
    rect(a,b,3.04,3.16,.208,yellow,kuRoadPaint)
    rect(a,b,-3.19,-3.09,.208,yellow,kuRoadPaint)
    rect(a,b,-3.02,-2.93,.208,yellow,kuRoadPaint)
  }
  // White diamond in the descending lane. Clip all four strokes to the grade.
  for(const side of [-1,1])for(const dir of [-1,1]){
    const s=32.59,d=1.57,y=side*.82
    pave([pos(s,d+y),pos(s+dir*2.07,d),pos(s+dir*1.59,d),pos(s,d+y*.73)],.216,stripe,kuRoadPaint)
  }
  // Slightly crowned speed table with a grated channel on the gate side.
  for(let j=0;j<12;j++){
    const a=humpStart+(humpEnd-humpStart)*j/12,b=humpStart+(humpEnd-humpStart)*(j+1)/12
    const level=(x:number,z:number)=>hillLift((-(x+225.42)*.889+(z+168.83)*.458)/(.889**2+.458**2))+.016
    for(let i=0;i<13;i++){
      const d=-3.32+i*6.62/13
      pave(quad(a,b,d,d+6.62/13),level,i%2?stripe:yellow,kuRoadPaint)
    }
  }
  rect(8.81,9.12,-3.31,3.3,.216,grate)
  for(let i=0;i<93;i++)rect(8.82,9.11,-3.29+i*.07,-3.26+i*.07,.221,iron)

  for(let s=start;s<end;s+=1.04){
    const t=Math.min(end,s+1.03)
    for(const d of [-3.49,3.30]){
      rect(s,t,d,d+.166,.286,kerb)
      const edge=d<0?d+.166:d
      batch.quad(at(s,edge,.18),at(t,edge,.18),at(t,edge,.286),at(s,edge,.286),
        kerb,[.458,0,.889],6)
    }
  }
  for(let s=8.74;s<end-.65;s+=2.16){
    rect(s,s+.63,-3.94,-3.59,.281,grate)
    for(let k=0;k<10;k++)rect(s+.025+k*.06,s+.046+k*.06,-3.92,-3.61,.285,iron)
  }

  for(let i=0;i<=25;i++){
    const s=12.16+i*(end-12.16)/25
    tube(batch,at(s,rail,.254),at(s,rail,1.27),.057,iron,.052,9)
    tube(batch,at(s,rail,1.27),at(s,rail,1.313),.063,aluminium,.055,9)
    if(i===25)break
    for(const h of [.46,.65,.84,1.23])railTube(s,s+(end-12.16)/25,rail,h,.022,aluminium)
  }
  for(let i=0;i<=20;i++){
    const s=8.46+i*2.07
    tube(batch,at(s,guard,.24),at(s,guard,.91),.073,aluminium,.067,8)
    if(i===20)break
    const bands=[[.69,-.04],[.75,.06],[.83,-.022],[.92,.06],[.98,-.04]]
    for(let j=1;j<bands.length;j++){
      const [h,d]=bands[j-1],[y,f]=bands[j]
      batch.quad(at(s,guard+d,h),at(s+2.07,guard+d,h),at(s+2.07,guard+f,y),at(s,guard+f,y),
        aluminium,[.458,j%2?.48:-.48,.889],6)
    }
  }
  for(let i=0;i<35;i++){
    const s=13.48+i*1.40
    drawClippedCrown(batch,at(s,6.11,.84),1.13,.93+.23*Math.sin(i*2.4),i+112,true)
    if(i%2===0)drawClippedCrown(batch,at(s,7.54,1.59),1.83,1.86,i+56,true)
  }
}
