import type {ScienceContext} from './ku-sci-types'
import {bend,bridgePoint,center,divider,islandOffset,median,uphillMedian} from './ku-sci-a-layout'
import {frame,panel,pigment} from './ku-sci-a-shapes'

// A10 faces the underpass. Behind it the entry road bends along a low
// stainless guardrail. The open ends connect to the crossings on either side.
export function junction({geo,tile,pave}:ScienceContext){
  const point=bridgePoint
  // Road 90 shares its centre divider with C01. C supplies the rail,
  // direction arrows and hump. Keep this pavement below the surveyed paint.
  const approach=(t:number,offset:number)=>point(bend[0][0]-t,bend[0][1]-.00710555*t+offset)
  for(let t=0;t<20;t+=10){
    const mesh=tile(...approach(t,0))
    const strip=(a:number,b:number,y:number,hex:string,kind:number)=>
      pave(mesh,[approach(t,a),approach(t+10,a),approach(t+10,b),approach(t,b)],y,pigment(hex),kind)
    strip(-4.5,4.5,.149,'#666566',4)
    strip(-.16,.16,.197,'#b3afa6',6)
    for(const d of [-4.36,-.45,.36,4.26])strip(d,d+.09,.187,'#eeeadd',5)
  }
  for(let i=1;i<bend.length;i++){
    const [u,v]=bend[i-1],[U,V]=bend[i]
    const [x,z]=point(u,v),[X,Z]=point(U,V)
    const mesh=tile(x,z),length=Math.hypot(x-X,z-Z)
    const k=frame(mesh,x,z,(X-x)/length,(Z-z)/length)
    const h=geo.meshHeight(x,z),H=geo.meshHeight(X,Z)
    const offset=(j:number,d:number)=>{
      const [a,b]=bend[j],l=bend[Math.max(j-1,0)],r=bend[Math.min(j+1,bend.length-1)]
      const dx=r[0]-l[0],dz=r[1]-l[1],scale=d/Math.hypot(dx,dz)
      return point(a+dz*scale,b-dx*scale)
    }
    const strip=(l:number,r:number,lift:number,tint:string,kind:number)=>
      pave(mesh,[offset(i-1,l),offset(i,l),offset(i,r),offset(i-1,r)],lift,pigment(tint),kind)
    strip(.16,4.6,.15,'#676668',4)
    strip(-.16,.16,.21,'#b3afa6',6)
    for(const a of [.37,4.36])strip(a,a+.103,.192,'#efece2',5)
    if(i>=divider.length)continue
    for(const y of [.33,.76,1.13]){
      const w=y>1?.064:.034
      panel(mesh,'#a7afb2',k.at(0,0,h+y),k.at(length,0,H+y),k.at(length,0,H+y+w),k.at(0,0,h+y+w))
    }
    k.face('#929b9f',length,0,H+.17,.071,1.04)
    panel(mesh,'#777e81',k.at(length,-.04,H+.18),k.at(length,.04,H+.18),k.at(length,.04,H+1.18),k.at(length,-.04,H+1.18))
  }
  // The convex mirror is attached at the bend, facing incoming traffic.
  const [mx,mz]=point(...divider[divider.length-1]),m=tile(mx,mz),base=geo.meshHeight(mx,mz)
  const mirror=frame(m,mx,mz,.89,.456)
  mirror.box('#985d36',0,0,base,.075,.075,2.49)
  for(const [r,v,tint] of [[.44,0,'#a65c32'],[.397,-.023,'#afbec1']] as const){
    const rim=(j:number)=>mirror.at(r*Math.cos(j*Math.PI/8),v,base+2.61+r*Math.sin(j*Math.PI/8))
    for(let j=0;j<16;j++)m.tri(mirror.at(0,v,base+2.61),rim(j+1),rim(j),pigment(tint),[.456,0,-.89],6)
  }
  const cross=frame(tile(-711,465),center(465),465,.99494,-.10049)
  const paint=(u:number,d:number,w:number,l:number,tint:string)=>pave(tile(-711,465),
    [cross.point(u,d),cross.point(u+w,d),cross.point(u+w,d+l),cross.point(u,d+l)],.211,pigment(tint),5)
  for(let i=0;i<11;i++)paint(-4.02+i*.754,-1.35,.393,2.92,'#e9e6dd')
  paint(-2.17,4.78,.21,2.81,'#eeeae1')
  const patch=(points:[number,number][])=>pave(tile(-711,465),points.map(([u,d])=>cross.point(u,d)),.211,pigment('#eeeae1'),5)
  patch([[-2.85,7.58],[-1.28,7.58],[-2.06,9.03]])
  for(const {start,end} of [uphillMedian,median])for(let z=start;z<=end;z+=2){
    const dx=start===uphillMedian.start?islandOffset:0
    const x=center(z)+dx,h=geo.meshHeight(x,z),m=tile(x,z),k=frame(m,x,z,.10049,.99494)
    k.face('#252a2b',0,0,h+.14,.106,1.04)
    for(const y of [.44,.94])k.face('#e1a733',0,.006,h+y,.111,.081)
    if(z===end)break
    const H=geo.meshHeight(center(z+2)+dx,z+2)
    for(const y of [.47,.76,1.05])panel(m,'#806937',k.at(0,0,h+y),k.at(2.01,0,H+y),k.at(2.01,0,H+y+.052),k.at(0,0,h+y+.052))
  }
}
