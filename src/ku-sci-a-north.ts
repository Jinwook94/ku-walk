import {rack} from './ku-sci-cloth'
import type {ScienceContext} from './ku-sci-types'
import {westBank,hedgeRuns,northWalk as p,priorityPost} from './ku-sci-a-layout'
import {frame,panel,pigment} from './ku-sci-a-shapes'
import {letters} from './ku-sci-a-lettering'

export function northLanding({tile,pave,geo}:ScienceContext){
  const [x,z]=priorityPost,b=tile(x,z)
  // A09. Leave the pale paving and bollard line west of -4.5 to B.
  for(const [a,d,v,w] of [[-5,0,-4.94,-4.5],[0,6,-4.5,-4.5],[6,9,-4.5,-4.87],[9,12,-4.87,-5.6]]){
    const strip=(l:number,r:number,L:number,R:number,color:string)=>
      pave(b,[p(a,l),p(d,L),p(d,R),p(a,r)],.19,pigment(color),60)
    strip(-7.34,v-.16,-7.34,w-.16,'#a25e54')
    strip(v-.16,v,w-.16,w,'#d5cfc2')
    if(d>6)strip(v,-4.5,w,-4.5,'#c8c4b9')
  }
  for(let u=-4;u<10;u+=1.6){
    pave(b,[p(u,-6.59),p(u+.24,-6.59),p(u+.24,-6.32),p(u,-6.32)],.214,pigment('#ecc582'),5)
    if(u<8)pave(b,[p(u+.76,-5.68),p(u+1,-5.68),p(u+1,-5.41),p(u+.76,-5.41)],.214,pigment('#dfbb7e'),5)
  }
  // The hedge ends before the diagonal service path to the rear courtyard.
  const edge=(u:number,v:number,h:number):[number,number,number]=>{
    const [a,d]=p(u,v)
    return [a,geo.meshHeight(a,d)+h,d]
  }
  // A09, mounted just inside the existing west bank collision footprint.
  rack(tile(...p(48,-5.6)),edge(44.3,-5.58,.26),edge(52.7,-5.58,.26),
    ['slopeTop','slopeMiddle','slopeContact'])
  // Keep the strip behind the square walk. B owns the shrubs beyond it.
  for(let i=1;i<westBank.length;i++){
    const a=westBank[i-1],d=westBank[i]
    const mesh=tile(...p(a,-6.4))
    const tint=pigment(i%2?'#485f34':'#3f5831')
    const cap=(t:number,v:number)=>edge(t,v,.92+.17*Math.sin(t*2.8)-.55*Math.abs(v+6.38))
    const rim=[-7.31,-6.38,-5.46]
    for(const t of [a,d]){
      if(t!==westBank[0]&&t!==westBank[westBank.length-1])continue
      for(const [l,r] of [[0,1],[1,2]]){
        mesh.quad(edge(t,rim[l],-.14),edge(t,rim[r],-.14),cap(t,rim[r]),cap(t,rim[l]),
          tint,t===a?[-.526,0,-.85]:[.526,0,.85],81,1)
      }
    }
    for(let j=0;j<4;j++){
      const u=a+(d-a)*j/4,U=a+(d-a)*(j+1)/4
      for(const [l,r] of [[0,1],[1,2]]){
        mesh.quad(cap(u,rim[l]),cap(U,rim[l]),cap(U,rim[r]),cap(u,rim[r]),tint,[0,1,0],81,1)
      }
      for(const v of [-7.31,-5.46]){
        const sign=v< -6?-1:1
        mesh.quad(edge(u,v,-.14),edge(U,v,-.14),cap(U,v),cap(u,v),tint,[-.85*sign,0,.526*sign],81,1)
      }
    }
  }
  for(const [start,end] of hedgeRuns){
    for(let j=0;j<4;j++){
      const a=start+j*(end-start)/4,d=start+(j+1)*(end-start)/4,rise=(n:number)=>.83+.1*Math.sin(4*n)
      const A=edge(a,-7.37,rise(j)),D=edge(d,-7.37,rise(j+1))
      panel(b,j%2?'#536737':'#667946',edge(a,-7.37,-.27),edge(d,-7.37,-.27),D,A,81)
      panel(b,'#738454',A,D,edge(d,-8.66,rise(j+1)),edge(a,-8.66,rise(j)),81)
      panel(b,'#495c38',edge(d,-8.66,-.27),edge(a,-8.66,-.27),edge(a,-8.66,rise(j)),edge(d,-8.66,rise(j+1)),81)
      if(j===0||j===3){
        const u=j===0?a:d,H=rise(j===0?j:j+1)
        panel(b,'#536737',edge(u,-7.37,-.27),edge(u,-8.66,-.27),edge(u,-8.66,H),edge(u,-7.37,H),81)
      }
    }
  }
  const f=frame(b,x,z,-.85,.5268),{box,face,at,stroke}=f
  const h=geo.meshHeight(x,z),y=h+5.96
  box('#868c91',0,0,h-.12,.104,.104,6.2)
  box('#62696e',.53,0,y-.034,1.08,.066,.068)
  face('#343537',.49,.055,y-.147,.89,.294)
  face('#dddcd4',.49,.071,y-.127,.85,.254)
  letters(f,'보행자우선도로',.49,.086,y,.101,'#16171a')
  const red='#ac252a',black='#26292c'
  for(const [r,v,tint] of [[.4,.09,red],[.324,.102,'#ece9e4']] as const){
    const rim=(n:number)=>at(1.3+r*Math.cos(n*Math.PI/10),v,y+r*Math.sin(n*Math.PI/10))
    for(let j=0;j<20;j++)b.tri(at(1.3,v,y),rim(j),rim(j+1),pigment(tint),[-.5268,0,-.85],6)
  }
  stroke(red,.114,1.05,y+.22,1.55,y-.22,.063)
  face(black,1.3,.128,y-.061,.45,.103)
  for(const side of [-1,1]){
    stroke(black,.13,1.3+side*.21,y+.04,1.3+side*.131,y+.145,.026)
    face(black,1.3+side*.166,.13,y-.128,.044,.075)
    face('#deded9',1.3+side*.17,.142,y-.017,.043,.031)
  }
  face(black,1.3,.13,y+.134,.27,.02)
  const cell=(u:number,v:number)=>at(u,v,h+4.03-.38*v)
  panel(b,'#49637b',cell(-.18,0),cell(.36,0),cell(.36,.41),cell(-.18,.41))
}
