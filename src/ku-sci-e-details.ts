import {tube} from './traffic-fixtures'
import type {ScienceContext} from './ku-sci-types'
import {normal,roadside,world} from './ku-sci-e-layout'
import {black,box,color,ground,steel,stone,trim,vertex} from './ku-sci-e-geometry'

// Small fixtures use the same local tile and grade as the adjacent paving.
export function details(ctx:ScienceContext){
  const [,[hu,hv],[lu,lv]]=roadside
  for(const [mu,mv,nx,nz] of [[...roadside[0],.88,.47],[-50.83,-137.38,.8,-.6]]){
    const mirror=ctx.tile(...world(mu,mv)),my=ground(ctx,mu,mv)
    tube(mirror,vertex(mu,mv,my),vertex(mu,mv,my+3.38),.052,color(steel))
    // Convex mirror at the blind corner. Tilt the disc toward approaching traffic.
    const axis=(d:number)=>vertex(mu+nx*d,mv+nz*d,my+3.28-.09*d)
    tube(mirror,axis(-.06),axis(.07),.62,color('#bd3027'),.62,18)
    for(const side of [-1,1]){
      const origin=axis(side*.07),rim=axis(side*.095)
      const n=normal(nx*side,nz*side)
      n[1]=-.09*side
      const ring=(i:number,r:number,d:number)=>{
        const a=i*Math.PI/9,h=r*Math.sin(a),w=r*Math.cos(a)
        return vertex(mu+nx*(d+h*.09)+nz*w,mv+nz*(d+h*.09)-nx*w,my+3.28-.09*d+h)
      }
      for(let i=0;i<18;i++){
        const j=i+side
        mirror.tri(origin,ring(i,.62,side*.07),ring(j,.62,side*.07),color('#bd3027'),n,6)
        if(side>0)mirror.tri(rim,ring(i,.55,.095),ring(j,.55,.095),color('#899ea8'),n,22,2.9)
      }
    }
  }
  const hydrant=ctx.tile(...world(hu,hv)),hy=ground(ctx,hu,hv),red=color('#ad3b2f')
  tube(hydrant,vertex(hu,hv,hy),vertex(hu,hv,hy+.72),.112,red)
  tube(hydrant,vertex(hu,hv,hy+.72),vertex(hu,hv,hy+.87),.14,red,.04)
  tube(hydrant,vertex(hu,hv-.21,hy+.52),vertex(hu,hv+.21,hy+.52),.066,red)
  const lamp=ctx.tile(...world(lu,lv)),ly=ground(ctx,lu,lv)
  tube(lamp,vertex(lu,lv,ly),vertex(lu,lv,ly+4),.083,color(steel),.04)
  tube(lamp,vertex(lu,lv,ly+3.94),vertex(lu,lv,ly+4.34),.12,color('#e5e1cd'),.25)
  tube(lamp,vertex(lu,lv,ly+4.34),vertex(lu,lv,ly+4.43),.41,color(trim),.13)
  function cone(u:number,v:number){
    const y=ground(ctx,u,v),batch=ctx.tile(...world(u,v))
    box(ctx,[u-.19,u+.19,v-.19,v+.19],y,y+.06,black)
    for(const [a,b] of [[.06,.37],[.37,.48],[.48,.69]]){
      tube(batch,vertex(u,v,y+a),vertex(u,v,y+b),.171-.19*a,color(a===.37?'#ece7da':'#dc521d'),.171-.19*b,6)
    }
  }
  // Leave the entrance axis open between the two runs of cones.
  for(const i of [-4,-3,-2,-1,1,2,3,4,5])cone(-17.6+i*1.42,38.6+i*1.5)
  for(let i=0;i<6;i++)cone(-5+i*3.7,40.56)
  for(let i=0;i<5;i++)cone(22.35,-48+i*2)
  for(let i=0;i<5;i++)cone(-19+i*2.7,-142)
  // Rail returns along the sloping landing; keep both approaches open.
  for(const [u,v,x,z] of [[-25,-141.78,-22.82,-141.78],[-19.4,-143.5,-19.4,-142.38]]){
    const batch=ctx.tile(...world(u,v))
    const p=(t:number,h:number)=>{
      const a=u+(x-u)*t,b=v+(z-v)*t
      return vertex(a,b,ground(ctx,a,b)+h)
    }
    const count=Math.ceil(Math.hypot(x-u,z-v)/.155)
    for(let i=0;i<=count;i++){
      const r=i===0||i===count?.032:.013
      tube(batch,p(i/count,0),p(i/count,.97),r,color(stone),r,4)
    }
    for(const h of [.12,.52,.97])tube(batch,p(0,h),p(1,h),.023,color(stone),.023,5)
  }
  // Shrubs at the rock wall, stair glazing, main entrance and south court.
  for(const [u,v,du,dv,steps] of [[-41,-138,.49,.16,17],[-41,-187.2,0,.59,20],[15,-182,.41,0,45],[15,-176,.45,0,19],
    [-56.9,-201,0,.58,59],[-14,48,.59,0,43],[10.2,-23,0,.53,22],[-18,55,.41,.42,19],[-52,32,0,.6,28],[19.65,9.2,0,.56,17],[-6,41.85,.51,0,43]]){
    // Keep the exact hedge endpoints and ridges; use longer sections
    // on straight runs instead of drawing five faces every 41 cm.
    const len=Math.hypot(du,dv),x=dv/len,z=-du/len
    const count=Math.ceil(steps*len/.78),advance=steps/count
    function section(j:number){
      const a=u+j*advance*du,b=v+j*advance*dv,y=ground(ctx,a,b)
      const h=.95+.22*Math.sin(j*3.7),r=.58+.08*Math.cos(j*1.8)
      const edge=(d:number,t:number)=>vertex(a+d*x,b+d*z,y+t)
      return [edge(-r,-.13),edge(-r,h*.68),edge(.045,h),edge(r,h*.57),edge(r,-.13)]
    }
    for(const j of [0,count]){
      const face=section(j)
      if(j)face.reverse()
      const out=j?1:-1
      const batch=ctx.tile(...world(u+j*advance*du,v+j*advance*dv))
      for(let k=1;k<4;k++)batch.tri(face[0],face[k],face[k+1],color('#47552e'),
        normal(out*du/len,out*dv/len),81,1.41)
    }
    let previous=section(0)
    for(let j=1;j<=count;j++){
      const next=section(j),batch=ctx.tile(...world(u+j*advance*du,v+j*advance*dv))
      const tint=color(['#47552e','#606633','#3c5029','#53592f'][j%4])
      for(let k=0;k<4;k++){
        const angle=(k-1.5)*Math.PI/3
        const n=normal(x*Math.sin(angle),z*Math.sin(angle))
        n[1]=Math.cos(angle)
        batch.quad(previous[k],next[k],next[k+1],previous[k+1],tint,n,81,1.41)
      }
      previous=next
    }
  }
  for(let i=0;i<7;i++){
    const u=i<5?10.5:14.5,v=i<5?6.4+i*2.4:-90+(i-5)*.75,y=ground(ctx,u,v)
    const batch=ctx.tile(...world(u,v))
    const link=(x:number,h:number,x2:number,h2:number,tint:string,r=.026)=>
      tube(batch,vertex(u+x,v,y+h),vertex(u+x2,v,y+h2),r,color(tint),r,5)
    for(const x of [-.54,.54]){
      for(let j=0;j<12;j++){
        const a=j*Math.PI/6,b=a+Math.PI/6
        link(x+.32*Math.sin(a),.34+.32*Math.cos(a),x+.32*Math.sin(b),.34+.32*Math.cos(b),black)
      }
    }
    const paint=i%2?'#923f37':'#384959'
    link(-.54,.34,-.17,.83,paint)
    link(-.54,.34,.03,.32,paint)
    link(-.17,.83,.03,.32,paint)
    link(.03,.32,.36,.86,paint)
    link(-.17,.83,.36,.86,paint)
    link(.54,.34,.31,1.04,steel)
    link(-.28,.89,-.08,.89,black,.05)
    tube(batch,vertex(u+.31,v-.24,y+1.04),vertex(u+.31,v+.24,y+1.04),.028,color(black))
  }
}
