import {drawLibraryBend} from './ku-hall-library-bend'
import {Color} from 'three'
import type {GeometryBatch,Vertex} from './meshes'
import type {Geography} from './geo'
import {campusWorld} from './ku-campus-layout'
import {cluster} from './ku-forest'
import {hallTree,type HallPave} from './ku-hall-garden'
import {tube} from './traffic-fixtures'
import {kuRoadAsphalt,kuRoadPaint,kuSidewalkPavers,kuAnamGranitePavers} from './ku-street-materials'
import {libraryBend,humpHalf,humpLift,humpStart,humpSpan,forkAxis,forkPines,forkTrees} from './ku-hall-junction-layout'

type UV=[number,number]
const tar=new Color('#888380'),patch=new Color('#655f5d'),stripe=new Color('#e9e6df')
const border=new Color('#bdb8a9'),brick=new Color('#a77e6e'),grey=new Color('#a8a59c')
const drain=new Color('#494442'),bark=new Color('#573d2d')
const pine=['#365126','#435c2d','#2e4526','#526535'].map(x=>new Color(x))
const hedge=['#455c28','#304820','#597333','#637833'].map(x=>new Color(x))

export function drawHallJunction(batch:GeometryBatch,geo:Geography,pave:HallPave){
  const point=(u:number,v:number,h=0):Vertex=>{
    const [x,z]=campusWorld(u,v)
    return [x,geo.meshHeight(x,z)+h,z]
  }
  const panel=(ring:UV[],h:number,tint:Color,kind:number)=>
    pave(ring.map(([u,v])=>campusWorld(u,v)),h,tint,kind)
  const road=(x:number,v:number):UV=>[forkAxis(v)+x,v]
  function strip(l:number,r:number,a:number,b:number,h:number,tint:Color,kind=kuRoadPaint){
    panel([road(l,a),road(r,a),road(r,b),road(l,b)],h,tint,kind)
  }
  const half=3.65
  drawLibraryBend(batch,geo,pave)
  strip(-half,half,102,153.37,.187,tar,kuRoadAsphalt)
  strip(half,half+3.26,102,133,.29,brick,kuSidewalkPavers)
  strip(half,half+3.26,133,libraryBend.start,.29,brick,kuRoadAsphalt)
  strip(half-.26,half-.15,102,153.37,.208,stripe)
  for(const [a,b] of [[102,124.35],[139.85,153.37]]){
    strip(-half+.15,-half+.26,a,b,.208,stripe)
    strip(-half-2.78,-half,a,b,.29,a===102?brick:grey,a===102?kuSidewalkPavers:kuAnamGranitePavers)
  }
  function curb(a:UV,b:UV,c:UV,d:UV){
    panel([a,b,c,d],.318,border,20)
    const p=point(...a,.16),q=point(...b,.16),length=Math.hypot(p[0]-q[0],p[2]-q[2])
    batch.quad(p,q,point(...b,.318),point(...a,.318),border,[(p[2]-q[2])/length,0,(q[0]-p[0])/length],20)
  }
  for(const [side,start,end] of [[1,102,libraryBend.start],[-1,102,124.35],[-1,139.85,153.37]]){
    for(let a=start;a<end;a+=1.16){
      const b=Math.min(end,a+1.15),x=half*side,y=x+.21*side
      if(b>a)curb(road(x,a),road(x,b),road(y,b),road(y,a))
    }
  }
  // Two quarter-circle returns meet the transverse road and the sloping
  // walkway. Split each sector before terrain clipping.
  for(const side of [-1,1]){
    const v=132.1+side*7.75,r=4.4,u=forkAxis(v)-half-r
    const tint=side<0?brick:grey,kind=side<0?kuSidewalkPavers:kuAnamGranitePavers
    const arc=(i:number,offset:number):UV=>{
      const a=i*Math.PI/24
      return [u+(r+offset)*Math.sin(a),v-side*(r+offset)*Math.cos(a)]
    }
    const straight=(x:number,d:number):UV=>[x,v-side*(r+d)]
    panel([straight(155,0),straight(u,0),straight(u,-2.78),straight(155,-2.78)],.29,tint,kind)
    curb(straight(155,0),straight(u,0),straight(u,-.21),straight(155,-.21))
    panel([straight(155,.15),straight(u,.15),straight(u,.26),straight(155,.26)],.209,stripe,kuRoadPaint)
    for(let i=0;i<12;i++){
      const band=(a:number,b:number):[UV,UV,UV,UV]=>[arc(i,a),arc(i+1,a),arc(i+1,b),arc(i,b)]
      panel(band(-2.78,0),.29,tint,kind)
      curb(...band(0,-.21))
      panel(band(.15,.26),.209,stripe,kuRoadPaint)
      panel([arc(i,0),arc(i+1,0),[u+r+.55,v-side*r]],.189,tar,kuRoadAsphalt)
    }
  }
  panel([[164.8,128.75],road(-half+.08,128.75),road(-half+.08,135.45),[164.8,135.45]],.19,tar,kuRoadAsphalt)
  // Transverse zebra at the end of the one-way section and two old
  // longitudinal asphalt repairs in front of it.
  for(let i=0;i<10;i++){
    const x=-3.33+i*.69
    strip(x,x+.37,120.48,124.07,.216,stripe)
  }
  for(const x of [-2.39,1.06])strip(x,x+1.23,124.13,136.35,.197,patch,kuRoadAsphalt)
  strip(-3.53,3.53,138.19,139.34,.199,patch,kuRoadAsphalt)
  for(const [v,side] of [[111,1],[120,-1],[133,1],[141.21,1],[148,-1]]){
    const x=side===1?3.19:-3.59
    strip(x,x+.4,v,v+.63,.221,drain,6)
    for(let i=0;i<9;i++)strip(x+.033,x+.366,v+.045+i*.066,v+.064+i*.066,.227,grey,6)
  }
  // Elongated pavement lettering reads 일방통행 from the south.
  strip(-3.38,3.38,144.39,144.56,.216,stripe)
  // A single forward arrow precedes a staggered black/yellow speed table.
  strip(-.097,.097,144.65,146.67,.216,stripe)
  panel([road(-.39,146.62),road(.39,146.62),road(0,147.48)],.218,stripe,kuRoadPaint)
  const yellow=new Color('#e0ad42'),rubber=new Color('#3d3b3d')
  const top=(x:number,v:number,offset=0)=>point(...road(x,v),humpLift(v)+offset)
  for(let row=0;row<2;row++){
    const v=humpStart+row*humpSpan/2
    for(let i=0;i<10;i++){
      const x=-humpHalf+i*.664,black=(i+row)%2===0
      for(let k=0;k<5;k++){
        const a=v+k*.212,b=a+.212
        batch.quad(top(x,a),top(x+.664,a),top(x+.664,b),top(x,b),black?rubber:yellow,[0,1,0],6)
        if(i===0||i===9){
          const edge=i?x+.664:x
          batch.quad(top(edge,a),top(edge,b),point(...road(edge,b),.176),point(...road(edge,a),.176),rubber,[0,1,0],6)
        }
      }
      if(black)for(let j=0;j<3;j++){
        const y=v+.125+j*.298,cx=x+.328
        for(const s of [-1,1])batch.quad(top(cx,y+.115,.005),top(cx+.126*s,y,.005),
          top(cx+.126*s,y+.094,.005),top(cx,y+.209,.005),yellow,[0,1,0],kuRoadPaint)
      }
    }
  }
  strip(-3.58,3.58,153.04,153.37,.214,drain,6)
  for(let i=0;i<78;i++)strip(-3.56+i*.091,-3.53+i*.091,153.05,153.36,.221,grey,6)

  function glyph(i:number){
    const x=(i-2)*1.45+.078
    const mark=(a:number,b:number):UV=>road(x+a*1.29,144.05-b*4.53)
    const bar=(l:number,t:number,r:number,b:number)=>
      panel([mark(l,t),mark(r,t),mark(r,b),mark(l,b)],.223,stripe,kuRoadPaint)
    function oval(cx:number,cy:number,rx:number,ry:number){
      const at=(j:number,d:number)=>mark(cx+(rx-.097*d)*Math.cos(j*Math.PI/10),cy+(ry-.063*d)*Math.sin(j*Math.PI/10))
      for(let j=0;j<20;j++)panel([at(j,0),at(j+1,0),at(j+1,1),at(j,1)],.224,stripe,kuRoadPaint)
    }
    return {bar,oval}
  }
  const il=glyph(0),bang=glyph(1),tong=glyph(2),haeng=glyph(3)
  il.oval(.346,.265,.296,.25)
  il.bar(.803,.01,.916,.539)
  il.bar(.125,.583,.918,.653)
  il.bar(.807,.65,.918,.818)
  il.bar(.124,.757,.814,.823)
  il.bar(.124,.819,.239,.995)
  il.bar(.232,.93,.94,.995)
  for(const x of [.05,.475])bang.bar(x,.01,x+.102,.503)
  for(const y of [.201,.439])bang.bar(.15,y,.479,y+.064)
  bang.bar(.706,.01,.805,.546)
  bang.bar(.802,.21,.995,.274)
  bang.oval(.506,.8,.352,.191)
  for(const y of [.019,.177,.338])tong.bar(.149,y,.877,y+.063)
  tong.bar(.149,.078,.252,.34)
  tong.bar(.46,.394,.567,.515)
  tong.bar(.029,.513,.989,.578)
  tong.oval(.503,.805,.348,.179)
  haeng.bar(.172,.014,.391,.076)
  haeng.bar(.018,.112,.51,.176)
  haeng.oval(.263,.374,.221,.154)
  for(const x of [.584,.84])haeng.bar(x,.01,x+.107,.545)
  haeng.bar(.688,.228,.845,.294)
  haeng.oval(.526,.795,.344,.196)
  // Return the brick paving around the planted corner, leaving both walks open.
  panel([[155,125.97],[161.2,125.97],[161.2,124.29],[155,124.29]],.284,brick,kuSidewalkPavers)
  panel([[161.2,124.3],[162.93,124.3],[162.93,126.08],[161.2,126.08]],.285,brick,kuSidewalkPavers)
  // Grey pavers continue behind the outside of the return to the uphill walk.
  panel([[159.1,135.68],[161.6,135.68],[161.6,138.71],[159.1,138.71]],.282,grey,kuAnamGranitePavers)
  panel([[161.6,137.49],[163.1,137.49],[163.1,140.61],[161.6,140.61]],.28,grey,kuAnamGranitePavers)
  for(const [u,v] of [[161.43,129.57],[157.54,126.87]]){
    const ring=(r:number,h:number,tint:Color)=>panel(Array.from({length:24},(_,j)=>
      [u+r*Math.cos(j*Math.PI/12),v+r*Math.sin(j*Math.PI/12)] as UV),h,tint,6)
    const h=v>128?.222:.31
    ring(.364,h,drain)
    ring(.313,h+.006,new Color('#755d50'))
    ring(.249,h+.012,drain)
    for(let i=-3;i<=3;i++){
      const y=v+i*.061,w=Math.sqrt(.058-(y-v)**2)
      panel([[u-w,y],[u+w,y],[u+w,y+.024],[u-w,y+.024]],h+.018,new Color('#79665b'),6)
    }
  }
  // The low shrub bed ends before the paved north-south footpath.
  for(const [i,[u,v,h]] of forkPines.entries()){
    const [x,y,z]=point(u,v)
    const at=(t:number,a=0,r=0):Vertex=>[x+.42*t*Math.sin(i)+r*Math.cos(a),y+t*h,z+.48*t*Math.cos(i)+r*Math.sin(a)]
    tube(batch,at(-.01),at(.6),.205,bark,.116,9)
    tube(batch,at(.6),at(.99),.119,bark,.024,7)
    for(let j=0;j<10;j++){
      const a=2.4*j+i,t=.53+.047*j,r=2.1-.18*j+.16*Math.sin(i+j)
      const tip=at(t,a,r)
      tube(batch,at(t-.16),tip,.071,bark,.018,6)
      cluster(batch,tip,1.37-j*.04,.58,1.41-j*.04,pine[(i+j)%4],512+i*19+j)
    }
  }
  for(let i=0;i<15;i++){
    const u=146.3+i*1.09
    cluster(batch,point(u,125.09,.64),.89,.69+.11*Math.sin(i),.75,hedge[i%4],345+i)
  }
  for(let i=0;i<10;i++){
    cluster(batch,point(162,122.26-i*1.05,.75),.85,.8,.84,hedge[i%4],422+i)
    cluster(batch,point(158.6+.51*i,137.44+.51*i,1.05),1.37,1.2,1.35,hedge[(i+1)%4],518+i)
    if(i%3===0)hallTree(batch,point(158.1+.48*i,139.2+.52*i),8.6+i*.22,586+i)
  }
  for(let i=0;i<8;i++){
    const u=164.65+.038*i,v=141.75+1.97*i
    cluster(batch,point(u-2.63,v,.91),1.63,1.23,1.87,hedge[i%4],151+i)
    if(i%3===0)hallTree(batch,point(u-2.86,v),11.7+.8*Math.cos(i),136+i)
  }
  for(const [i,[u,v,h]] of forkTrees.entries()){
    hallTree(batch,point(u,v),h,244+i)
    for(let k=0;k<3;k++){
      const a=k*2*Math.PI/3
      tube(batch,point(u+.95*Math.cos(a),v+.95*Math.sin(a)),point(u,v,1.54),.046,bark,.038,6)
    }
  }
}
