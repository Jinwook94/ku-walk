import {tube} from './traffic-fixtures'
import {Color} from 'three'
import type {Vertex} from './meshes'
import type {ScienceContext} from './ku-sci-types'
import {inCourt,stairAt,stairXY,us,vs,flights,floor,tread,world} from './ku-sci-d-layout'

const pave=new Color('#bfbab0'),grass=new Color('#728350'),granite=new Color('#aea99f'),edge=new Color('#88847c')
export function drawCourt({tile,geo}:ScienceContext){
  const ground=(x:number,z:number)=>geo.meshHeight(x,z)
  const point=(u:number,v:number,y=floor(u,v,ground)):Vertex=>{
    const [x,z]=world(u,v)
    return [x,y,z]
  }
  for(let i=1;i<us.length;i++)for(let j=1;j<vs.length;j++){
    const a=us[i-1],b=us[i],d=vs[j-1],e=vs[j],u=(a+b)/2,v=(d+e)/2
    if(!inCourt(u,v)||stairAt(u,v))continue
    const plant=(v>1&&v<16&&u<5&&u> -3)||(u> -3&&u<3&&v>24&&v<31)||(u>5&&u<16&&v< -9&&v> -20)
    const A=point(a,d),B=point(a,e),C=point(b,e),D=point(b,d)
    const batch=tile(...world(u,v)),color=plant?grass:pave
    batch.tri(A,B,D,color,[0,1,0],plant?0:20,0,[[a,d],[a,e],[b,d]])
    batch.tri(B,C,D,color,[0,1,0],plant?0:20,0,[[a,e],[b,e],[b,d]])
  }
  for(const f of flights){
    const {left:l,right:r,u,end,n}=f,batch=tile(...world(...stairXY(f,u,l)))
    const step=(a:number,b:number,h:number)=>point(...stairXY(f,a,b),h)
    for(const v of [l-.08,r+.08]){
      const a=step(u,v,f.base),b=step(end,v,f.top)
      if(f.left===39||f.u===13){
        for(let j=0;j<=4;j++){
          const p=step(u+(end-u)*j/4,v,f.base+(f.top-f.base)*j/4)
          tube(batch,p,[p[0],p[1]+.93,p[2]],.029,edge)
        }
        for(const h of [.42,.94])tube(batch,[a[0],a[1]+h,a[2]],[b[0],b[1]+h,b[2]],.035,edge)
      }
    }
    for(let i=0;i<n;i++){
      const a=u+(end-u)*i/n,b=u+(end-u)*(i+1)/n,y=tread(f,(a+b)/2)
      batch.quad(step(a,l,y),step(a,r,y),step(b,r,y),step(b,l,y),granite,[0,1,0],20,0,r-l,b-a)
      const low=i===0?f.base:tread(f,a-.001)
      batch.quad(step(a,l,low),step(a,r,low),step(a,r,y),step(a,l,y),edge,f.north?[.543,0,.84]:[-.84,0,.543],6)
      for(const v of [l,r])batch.tri(step(a,v,low),step(a,v,y),step(b,v,y),edge,[.543,0,.84],6)
    }
  }
}
