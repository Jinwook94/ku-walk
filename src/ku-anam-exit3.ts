import { Color } from 'three'
import type { GeometryBatch,Normal } from './meshes'
import type { entranceFrame } from './stations'
import { tube } from './traffic-fixtures'
import { exitThree } from './ku-anam-exit3-layout'

export function drawExitThree(batch:GeometryBatch,frame:ReturnType<typeof entranceFrame>){
  const {local,fx,fz,width}=frame
  const {depth,postAcross:u,postAlong:v,postHalfWidth:a,postHalfDepth:b,postHeight:h}=exitThree
  const ink=new Color('#25292b'),teal=new Color('#28434a'),silver=new Color('#a8a8a4')
  const up:Normal=[0,1,0],front:Normal=[fx,0,fz],across:Normal=[fz,0,-fx]
  for(const s of [-1,1]){
    const half=width/2*s,face:Normal=[s*fz,0,-s*fx]
    for(let i=0;i<15;i++){
      const l=-depth*i/15,r=-depth*(i+1)/15+.012
      const c=new Color(['#a59f99','#b4aca3','#aaa39b','#b3ada8'][i%4])
      const p=(d:number,y:number)=>local(half+.12*s,y,d)
      batch.quad(p(l,-.22),p(r,-.22),p(r,.692),p(l,.692),c,face,6)
    }
    for(const h of [.756,1.308])tube(batch,local(half,h,.08),local(half,h,-depth),.039,ink)
    for(let i=0;i<=9;i++){
      const d=.08-(depth+.08)*i/9
      tube(batch,local(half,.69,d),local(half,1.356,d),.045,ink)
      if(i===9)break
      for(let j=0;j<6;j++){
        const l=d-(depth+.08)*j/54,r=l-(depth+.08)/54
        for(const t of [-1,1]){
          tube(batch,local(half,1.03+.229*t,l),local(half,1.03,r),.014,ink,.014,5)
          tube(batch,local(half,1.03+.229*t,r),local(half,1.03,l),.014,ink,.014,5)
        }
      }
    }
  }
  batch.quad(local(-1.25,-.24,-depth),local(1.25,-.24,-depth),local(1.25,.72,-depth),local(-1.25,.72,-depth),silver,[-fx,0,-fz],6)
  batch.quad(local(-1.25,-.29,-depth+.02),local(1.25,-.29,-depth+.02),local(1.25,.718,-depth+.02),local(-1.25,.718,-depth+.02),silver,front,6)
  for(const y of [.75,1.306])tube(batch,local(-1.16,y,-depth),local(1.16,y,-depth),.04,ink)
  for(let j=0;j<16;j++){
    const t=-1.12+.146*j
    tube(batch,local(t,.754,-depth),local(t,1.316,-depth),.019,ink)
  }
  const p=(x:number,y:number,z:number)=>local(u+x,y,v+z)
  for(const s of [-1,1]){
    batch.quad(p(-a,0,b*s),p(a,0,b*s),p(a,h,b*s),p(-a,h,b*s),teal,[front[0]*s,0,front[2]*s],6)
    batch.quad(p(a*s,0,-b),p(a*s,0,b),p(a*s,h,b),p(a*s,h,-b),teal,[across[0]*s,0,across[2]*s],6)
  }
  batch.quad(p(-a,h,b),p(a,h,b),p(a,h,-b),p(-a,h,-b),silver,up,6)
}
