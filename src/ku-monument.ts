import { Color, ShapeUtils, Vector2, Vector3 } from 'three'
import type { Geography } from './geo'
import type { GeometryBatch, Normal, Vertex } from './meshes'
import {
  kuMonumentCourt, kuMonumentDepth, kuMonumentHeight, kuMonumentWidth, kuMonumentLevel,
  kuMonumentTread, monumentInscription, monumentPoint,
} from './ku-monument-layout'

const stone=new Color('#aaa9a1')
const joint=new Color('#7f8079')
const treadStone=new Color('#b9b9ae')
const riser=new Color('#91928d')
const nosingShadow=new Color('#72736c')
const bronze=new Color('#35423e')
const darkBronze=new Color('#222b29')
const patina=new Color('#637f72')
const blackStone=new Color('#303635')
const up:Normal=[0,1,0]
const face=-kuMonumentDepth/2
const [cx,cz]=monumentPoint(0,0),[rx,rz]=monumentPoint(1,0),[bx,bz]=monumentPoint(0,1)
const outward:Normal=[cx-bx,0,cz-bz]
const right:Normal=[rx-cx,0,rz-cz]

export function drawKuMonument(batch:GeometryBatch,geo:Geography) {
  const {half,front,landing,back,count,edge}=kuMonumentCourt
  const ground=(x:number,z:number)=>geo.meshHeight(x,z)
  const base=kuMonumentLevel(count,ground)
  const at=(u:number,v:number,y:number):Vertex=>{const [x,z]=monumentPoint(u,v);return [x,y,z]}
  const reverse=(n:Normal):Normal=>[-n[0],-n[1],-n[2]]
  const quad=(a:Vertex,b:Vertex,c:Vertex,d:Vertex,color:Color,normal:Normal,kind:number,u:number,v:number,style=0)=>
    batch.quad(a,b,c,d,color,normal,kind,style,u,v)
  const floor=(left:number,right:number,start:number,end:number,y:number,color:Color,kind:number)=>
    quad(at(left,start,y),at(right,start,y),at(right,end,y),at(left,end,y),color,up,kind,right-left,end-start)
  const vertical=(left:number,right:number,v:number,low:number,high:number,color:Color,normal:Normal,kind=6)=>
    quad(at(left,v,low),at(right,v,low),at(right,v,high),at(left,v,high),color,normal,kind,right-left,high-low,kind===21 ? 2.9 : 0)
  for (let step=1;step<=count+1;step++) {
    const start=kuMonumentTread(step-1),end=step<=count ? kuMonumentTread(step) : back
    const y=kuMonumentLevel(Math.min(step,count),ground),previous=kuMonumentLevel(step-1,ground)
    floor(-half,half,start,end,y,treadStone,8)
    if (step<=count) {
      vertical(-half,half,start,step===1 ? previous-.45 : previous-.025,y,riser,outward,21)
      floor(-half+edge,half-edge,start-.023,start+.042,y+.003,treadStone,6)
      vertical(-half+edge,half-edge,start-.023,y-.034,y+.003,nosingShadow,outward)
    }
    for (const sign of [-1,1]) {
      const u=sign*half,inner=u-sign*edge
      const a=Math.max(ground(...monumentPoint(u,start))+.09,y+.16)
      const b=Math.max(ground(...monumentPoint(u,end))+.09,y+.16)
      const n=sign===1 ? right : reverse(right)
      const low=Math.min(y-.12,ground(...monumentPoint(u,start))-.13)
      quad(at(u,start,low),at(u,end,low),at(u,end,b),at(u,start,a),stone,n,21,end-start,a-low)
      quad(at(inner,start,low),at(inner,end,low),at(inner,end,b),at(inner,start,a),stone,reverse(n),21,end-start,a-low)
      quad(at(inner,start,a),at(u,start,a),at(u,end,b),at(inner,end,b),treadStone,up,8,edge,end-start)
      quad(at(inner,start,low),at(u,start,low),at(u,start,a),at(inner,start,a),stone,outward,21,edge,a-low)
    }
  }
  const rearLeft=ground(...monumentPoint(-half,back)),rearRight=ground(...monumentPoint(half,back))
  quad(at(-half,back,base-.17),at(half,back,base-.17),at(half,back,Math.max(base,rearRight)),at(-half,back,Math.max(base,rearLeft)),
    stone,outward,21,half*2,1.7)
  const width=kuMonumentWidth*.5
  vertical(-width,width,face,base,base+kuMonumentHeight,joint,outward)
  vertical(-width,width,-face,base,base+kuMonumentHeight,stone,reverse(outward),21)
  floor(-width,width,face,-face,base+kuMonumentHeight,stone,21)
  for (const sign of [-1,1]) {
    quad(at(sign*width,face,base),at(sign*width,-face,base),at(sign*width,-face,base+kuMonumentHeight),at(sign*width,face,base+kuMonumentHeight),
      stone,sign===1 ? right : reverse(right),21,kuMonumentDepth,kuMonumentHeight)
  }
  const course=[0,.33,.78,1.23,1.69,2.14,2.59,3]
  for(let j=1;j<course.length;j++) for(let i=0;i<6;i++) {
    const a=-width+i*kuMonumentWidth/6,b=-width+(i+1)*kuMonumentWidth/6
    vertical(a+(i===0 ? 0 : .007),b-(i===5 ? 0 : .007),face-.013,base+course[j-1]+.005,base+course[j]-(j===course.length-1 ? 0 : .005),
      stone.clone().multiplyScalar(.96+.012*((j*5+i*11)%7)),outward,21)
  }
  const relief={left:-2.30,right:.28,bottom:1.10,top:2.70}
  vertical(relief.left,relief.right,face-.026,base+relief.bottom,base+relief.top,darkBronze,outward)
  const ins=monumentInscription
  vertical(ins.u-ins.w/2,ins.u+ins.w/2,face-.027,base+ins.y-ins.h/2,base+ins.y+ins.h/2,blackStone,outward)
  floor(1.152,2.04,face-.86,face-.38,base+.014,patina.clone().multiplyScalar(.61),6)

  // Profile vertices are (horizontal, height, relief depth) on the bronze panel.
  const facet=(outline:Vertex[],color:Color)=>{
    const vertices=outline.map(([u,y,depth])=>at(u,face-depth,base+y))
    const contour=outline.map(([u,y])=>new Vector2(u,y))
    for (const [i,j,k] of ShapeUtils.triangulateShape(contour,[])) {
      const a=vertices[i],b=vertices[j],c=vertices[k]
      const origin=new Vector3(...a)
      const n=new Vector3(...b).sub(origin).cross(new Vector3(...c).sub(origin)).normalize()
      const facesOut=n.x*outward[0]+n.z*outward[2]>=0
      if (!facesOut) n.negate()
      batch.tri(a,facesOut ? b : c,facesOut ? c : b,color,[n.x,n.y,n.z],6)
    }
  }
  const figure=(x:number,y:number,width:number,height:number,lean:number,depth:number,frontRow:boolean)=>{
    const shape=(nodes:Vertex[],shade:number)=>facet(nodes.map(([u,v,r])=>[x+width*(u+v*lean),y+v*height,depth+r*.044]),bronze.clone().multiplyScalar(shade*1.18))
    shape([[-.31,.07,0],[-.47,.32,.32],[-.37,.62,.62],[-.48,.79,.35],[-.23,.87,.59],[.27,.87,.53],
      [.46,.75,.43],[.33,.55,.68],[.43,.26,.24],[.29,.02,.39],[.09,.03,.64],[.015,.48,.57],[-.08,.46,.47],[-.14,.025,.36]],.92)
    shape([[-.21,.88,.59],[-.23,.966,.67],[-.13,1.013,.62],[.12,1.017,.69],[.23,.955,.72],[.19,.891,.60],[.06,.856,.87],[-.11,.868,1]],1.21)
    shape([[-.17,.958,.86],[.09,.975,.86],[.16,.946,.92],[-.13,.936,1]],.74)
    shape([[-.042,.94,.86],[.075,.949,.91],[.094,.902,.88],[-.021,.894,1.14]],1.32)
    if (!frontRow) return
    shape([[-.31,.795,.55],[-.19,.852,.65],[-.03,.667,1.05],[-.13,.566,.77]],1.59)
    shape([[.01,.667,1.11],[.14,.844,.56],[.28,.811,.57],[.18,.704,.75]],1.21)
    shape([[-.40,.767,.44],[-.44,.685,.53],[-.65,.598,.58],[-.55,.546,.97],[-.23,.618,1.2],[-.11,.68,1.13]],1.12)
    shape([[.30,.812,.55],[.49,.757,.78],[.55,.669,.83],[.37,.568,1.09],[.11,.596,1.19],[.19,.661,.86]],1.02)
    shape([[-.27,.50,.77],[-.07,.49,.91],[-.04,.44,.65],[-.30,.40,.52]],1.18)
    shape([[-.25,.44,.88],[-.16,.38,.78],[-.23,.091,.57],[-.36,.04,.81]],1.15)
    shape([[.12,.46,.83],[.24,.41,.70],[.35,.05,.71],[.21,.022,.62]],.77)
  }
  for (const [x,y,w,h,l] of [[-1.82,1.40,.42,1.12,.11],[-1.49,1.37,.36,1.09,-.16],[-1.17,1.45,.35,1.03,.14],[-.78,1.4,.39,1.1,.05],[-.23,1.43,.4,1.07,-.12]]) {
    figure(x,y,w,h,l,.030,false)
  }
  for (const [i,[x,w,h,l]] of [[-2.08,.45,1.46,.22],[-1.62,.44,1.40,.13],[-1.23,.52,1.44,-.07],[-.76,.51,1.46,.04],[-.35,.45,1.52,.07],[.048,.43,1.48,-.10]].entries()) {
    figure(x,1.139,w,h,l,.047+i*.001,true)
  }
  facet([[-2.28,2.62,.062],[-1.7,2.61,.058],[-1.03,2.67,.059],[-.48,2.62,.046],[.18,2.56,.041],
    [.22,2.46,.054],[-.37,2.54,.084],[-1.00,2.56,.082],[-1.74,2.52,.062],[-2.10,2.49,.09]],bronze)
  facet([[-2.27,2.62,.088],[-2.21,2.61,.10],[-1.91,1.84,.105],[-1.96,1.83,.114]],patina.clone().multiplyScalar(.8))
  facet([[.27,2.42,.08],[.20,2.41,.089],[-.04,2.63,.10],[.006,2.65,.076]],bronze)
  const wreath=(angle:number,radius:number,depth:number):Vertex=>
    [ins.u+radius*.407*Math.cos(angle),.418+radius*.372*Math.sin(angle),depth]
  for (let i=0;i<32;i++) {
    const a=i*Math.PI/16,b=(i+1)*Math.PI/16
    const taper=.95+.045*Math.sin(i*2.1)
    facet([wreath(a,.83,.046),wreath(b,.83,.047),wreath(b,taper,.083),wreath(a,taper,.081)],
      patina.clone().multiplyScalar(.63+(i%4)*.065))
  }
  for (let i=0;i<20;i++) {
    const angle=i*Math.PI/10
    const leaf=angle+(i%2 ? .17 : -.04)
    const stem=[ins.u+.397*Math.cos(angle),.418+.365*Math.sin(angle)]
    const tip=[ins.u+.459*Math.cos(leaf),.418+.422*Math.sin(leaf)]
    const tangent=[-.067*Math.sin(angle),.060*Math.cos(angle)]
    const center=[(stem[0]+tip[0])/2,(stem[1]+tip[1])/2]
    facet([[stem[0],stem[1],.046],[center[0]+tangent[0],center[1]+tangent[1],.072],
      [tip[0],tip[1],.081],[center[0],center[1],.108]],patina.clone().multiplyScalar(.76+(i%5)*.075))
    facet([[stem[0],stem[1],.046],[center[0],center[1],.108],[tip[0],tip[1],.081],
      [center[0]-tangent[0],center[1]-tangent[1],.056]],bronze.clone().multiplyScalar(1.18))
  }
  for(let i=0;i<5;i++) {
    const a=(i+.1)*2*Math.PI/5
    const dx=Math.cos(a),dy=Math.sin(a)
    facet([[ins.u,.072,.09],[ins.u+.075*dx-.045*dy,.072+.075*dy+.033*dx,.087],
      [ins.u+.112*dx,.072+.097*dy,.12],[ins.u+.065*dx+.057*dy,.072+.065*dy-.037*dx,.083]],
      patina.clone().multiplyScalar(.78+i*.055))
  }
}
