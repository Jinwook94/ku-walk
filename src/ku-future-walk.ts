import { oldLawSignIndex } from './anam-signs'
import { drawSpreadingPine } from './pruned-pines'
import { Color } from 'three'
import type { Geography } from './geo'
import type { GeometryBatch, Normal, Vertex } from './meshes'
import { tube } from './traffic-fixtures'
import { kuCampusBlockPavers, kuRoadAsphalt, kuRoadPaint, kuTactileDots, kuTactileGuide } from './ku-street-materials'
import {
  futureGinkgos, futurePines, futureShrubs, kuFuturePlanters, futureFrontLocal, futureRails, futureRoadLift as road, futureWalkLift as walk, futureTableLift,
  futureCrossing as crossing, kuFutureFrontPoint as p, kuFutureFrontNormal,
} from './ku-future-front-layout'

type Lift=number|((x:number,z:number)=>number)
type Pave=(outline:[number,number][],lift:Lift,tint:Color,kind:number)=>void
const stone=new Color('#c7c3b9'), blocks=new Color('#aaa9a5'), charcoal=new Color('#666662')
const yellow=new Color('#f1b733'), white=new Color('#f4f2eb'), red=new Color('#b85c51')
const asphalt=new Color('#807d7c'), steel=new Color('#a2a6a3'), post=new Color('#575e5c')

export function drawFutureWalk(batch:GeometryBatch,geo:Geography,pave:Pave) {
  const at=(u:number,d:number,h:number):Vertex=>{
    const [x,z]=p(u,d)
    return [x,geo.meshHeight(x,z)+h,z]
  }
  const rect=(a:number,b:number,c:number,d:number,y:Lift,color:Color,kind=6)=>
    pave([p(a,c),p(b,c),p(b,d),p(a,d)],y,color,kind)
  rect(36,40.6,6.4,14.24,road,asphalt,kuRoadAsphalt)
  rect(40.6,88,6.4,14.4,road,asphalt,kuRoadAsphalt)
  rect(40.6,47,14.4,25,road,asphalt,kuRoadAsphalt)
  // Raised crossings. Separate the sloped ends so each terrain facet
  // interpolates to the same landing height as the pedestrian controller.
  for(const side of [false,true]) {
    const band=(a:number,b:number,c:number,d:number,y:Lift,color:Color,kind:number)=>
      side ? rect(40.6+c*.8,40.6+d*.8,Math.max(14.4,15.9+a/2),15.9+b/2,y,color,kind)
           : rect(crossing+a,crossing+b,6.4+c,6.4+d,y,color,kind)
    const slope=(x:number,z:number)=>{
      const [u,d]=futureFrontLocal(x,z)
      return futureTableLift(side?(d-15.9)*2:u-crossing)+.004
    }
    band(-3.4,-2.4,0,8,slope,red,6)
    band(-2.4,2.4,0,8,walk+.004,red,6)
    band(2.4,3.4,0,8,slope,red,6)
    for(let i=0;i<10;i++) band(-1.77,1.77,.19+i*.8,.61+i*.8,walk+.015,white,kuRoadPaint)
  }
  const paint=(a:number,b:number,c:number,d:number)=>rect(a,b,c,d,road+.014,white,kuRoadPaint)
  for(const [a,b] of [[36,69.7],[76.7,88]]) {
    paint(a,b,6.62,6.73)
    paint(Math.max(47,a),b,14.07,14.18)
    for(let u=a+1;u+2<b;u+=5) paint(u,u+2,10.34,10.46)
  }
  paint(68.7,69.02,6.74,14.06)
  for(const d of [8.48,12.32]) {
    paint(62,65,d-.09,d+.09)
    pave([p(65,d-.49),p(66.5,d),p(65,d+.49)],road+.014,white,kuRoadPaint)
  }

  // Read the existing four-glyph road stencil in traffic order.
  const stencil=oldLawSignIndex(geo.data.storefronts?.length ?? 0)+2
  for(let i=0;i<4;i++) {
    const u=59.3-i*2.73,x=i/4,r=x+.25
    const a=at(u,11.84,road+.023),b=at(u,12.8,road+.023)
    const c=at(u+2.28,12.8,road+.023),d=at(u+2.28,11.84,road+.023)
    batch.tri(a,b,c,white,[0,1,0],15,stencil,[[x,0],[r,0],[r,1]])
    batch.tri(a,c,d,white,[0,1,0],15,stencil,[[x,0],[r,1],[x,1]])
  }
  const iron=new Color('#353936'),glass=new Color('#ede2bf')
  const lamp=(u:number,h:number)=>at(u,5.92,walk+h)
  tube(batch,lamp(70,0),lamp(70,.56),.16,iron,.1,10)
  tube(batch,lamp(70,.56),lamp(70,4.33),.085,iron,.056,10)
  for(const u of [69.51,70.49]) {
    tube(batch,lamp(70,3.78),lamp(u,4.15),.038,iron,.036,8)
    tube(batch,lamp(u,4.15),lamp(u,4.26),.075,iron,.14,6)
    tube(batch,lamp(u,4.26),lamp(u,4.64),.127,glass,.2,6)
    tube(batch,lamp(u,4.64),lamp(u,4.88),.25,iron,.035,6)
  }

  const [nx,,nz]=kuFutureFrontNormal
  for(const far of [false,true]) {
    const a=far?47:23, edge=far?14.4:6.4, sign=far?1:-1, guide=far?15.9:4.57
    rect(a,88,far?edge:2.2,far?17.4:edge,walk,blocks,kuCampusBlockPavers)
    for(let i=0;i<88-a;i++) {
      const u=a+i, d=edge+sign*(.48+((i*17)%11)*.207)
      rect(u+.19,u+.38,d,d+.17,walk+.005,charcoal,6)
      rect(u,u+.987,Math.min(edge,edge+sign*.2),Math.max(edge,edge+sign*.2),walk+.006,stone,20)
      batch.quad(at(u,edge,.05),at(u+1,edge,.05),at(u+1,edge,walk),at(u,edge,walk),stone,[-sign*nx,0,-sign*nz],20)
    }
    rect(a,88,guide-.15,guide+.15,walk+.011,yellow,kuTactileGuide)
    for(const u of far?[crossing]:[45.55,crossing]) {
      const target=u===crossing?edge+sign*.25:2.2
      rect(u-.15,u+.15,Math.min(target,guide),Math.max(target,guide),walk+.012,yellow,kuTactileGuide)
      rect(u-.3,u+.3,guide-.3,guide+.3,walk+.02,yellow,kuTactileDots)
      if(u===crossing) rect(u-1.65,u+1.65,target-.15,target+.15,walk+.023,yellow,kuTactileDots)
    }
  }
  rect(47,47.6,14.66,17.16,walk+.022,yellow,kuTactileDots)
  for(const [a,b] of futureRails) {
    const bays=Math.round((b-a)/2)
    for(let i=0;i<=bays;i++) {
      const u=a+(b-a)*i/bays
      const rail=(y:number)=>at(u,14.62,walk+y)
      tube(batch,rail(0),rail(.96),.045,post,.04,8)
      tube(batch,rail(0),rail(.055),.088,post,.068,8)
      tube(batch,rail(.94),rail(.99),.05,steel,.041,8)
      if(i) for(const y of [.27,.59,.9])
        tube(batch,at(u-(b-a)/bays,14.62,walk+y),rail(y),.025,steel,.025,8)
    }
  }

  rect(47,85,17.4,24.5,.32,new Color('#736641'),0)
  rect(47,85,17.4,17.55,.374,stone,20)
  rect(47,85,24,24.5,1.66,stone,20)
  const shade=new Color('#857f70'), joint=new Color('#716e61')
  for(let u=47;u<85;u++) {
    for(const [a,b,tint] of [[u,u+.98,shade],[u+.98,u+1,joint]] as const)
      batch.quad(at(a,23.99,.31),at(b,23.99,.31),at(b,23.99,1.57),at(a,23.99,1.57),tint,[-nx,0,-nz],20)
    bush(batch,at(u,23.83,1.8+.08*Math.sin(u)),.74,.51,.48,u+2,true)
    for(const [d,height] of [[17.4,.374],[24,1.66],[24.5,1.66]]) {
      const sign=d===24.5?1:-1
      batch.quad(at(u,d,0),at(u+1,d,0),at(u+1,d,height),at(u,d,height),stone,[nx*sign,0,nz*sign],20)
    }
    bush(batch,at(u+.5,24.25,1.97),.87,.48,.59,u)
  }
  for(const u of [47,85]) {
    const sign=u===47?-1:1
    batch.quad(at(u,24,0),at(u,24.5,0),at(u,24.5,1.66),at(u,24,1.66),stone,[nz*sign,0,-nx*sign],20)
  }
  for(const [a,b] of futureShrubs)
    for(let u=a+.28;u<b;u+=.44) bush(batch,at(u,17.97,.55),.51,.38,.43,u)
  for(const [a,b] of kuFuturePlanters)
    for(let u=a+.43;u<b-.2;u+=.54) bush(batch,at(u,1.36,.63),.6,.31+.11*Math.sin(u*4),.52,u)
  const mulch=new Color('#57462f')
  for(const [u,d] of [...futureGinkgos,...futurePines]) {
    const rim=(k:number)=>{
      const a=k*Math.PI/6,r=.78+.21*Math.sin(k*5+u)
      return p(u+r*Math.cos(a),d+r*Math.sin(a))
    }
    for(let k=0;k<12;k++) pave([p(u,d),rim(k),rim(k+1)],.329,mulch,6)
  }
  for(const [i,[u,d,h]] of futurePines.entries()) {
    drawSpreadingPine(batch,at(u,d,.32),h,i)
    for(let j=0;j<14;j++) {
      const a=j*2.4+i,r=1.15+.65*Math.cos(j)
      bush(batch,at(u+r*Math.sin(a),d+r*Math.cos(a),h*(.64+.21*Math.sin(a*3))),1.1,.68,1.08,i+j,false)
    }
  }
  const bark=new Color('#65523c'), stake=new Color('#99805c')
  for(const [i,[u,d,h]] of futureGinkgos.entries()) {
    const stem=(t:number)=>at(u+.18*t,d-.12*t,.32+h*t)
    tube(batch,stem(0),stem(.94),.13,bark,.027,9)
    for(let j=0;j<3;j++) {
      const a=i+2.094*j
      tube(batch,at(u+.84*Math.cos(a),d+.84*Math.sin(a),.32),stem(.24),.038,stake,.032,6)
    }
    for(let j=0;j<38;j++) {
      const a=j*2.4+i,t=j/38,r=(1.42-t*.93)*(.87+.29*Math.sin(j*7+i))
      const pos=at(u+.14+r*Math.cos(a),d+r*Math.sin(a),.32+h*(.31+.61*t+.035*Math.sin(j)))
      tube(batch,stem(.23+.61*t),pos,.043,bark,.012,5)
      bush(batch,pos,.76-.31*t,h*.098,.71-.22*t,j+i,true)
    }
  }
}

const leaves=['#425321','#60722b','#778534','#8b9c39','#a1ad4d'].map(x=>new Color(x))
function bush(batch:GeometryBatch,[x,y,z]:Vertex,w:number,h:number,d:number,seed:number,crown=false) {
  const ring=(level:number)=>Array.from({length:7},(_,k):[Vertex,Normal]=>{
    const a=k*Math.PI*2/7+seed,b=level*Math.PI/4
    const dx=Math.cos(a)*Math.cos(b),dz=Math.sin(a)*Math.cos(b),dy=Math.sin(b)
    const radius=1+.17*Math.sin(seed*12+k*4+level)
    return [[x+dx*w*radius,y+dy*h,z+dz*d*radius],[dx,dy,dz]]
  })
  let lower=ring(-2)
  for(let level=-1;level<=2;level++) {
    const upper=ring(level)
    for(let k=0;k<7;k++) {
      const l=(k+1)%7
      const [a,n]=lower[k],[b,m]=upper[k],[c,o]=upper[l],[e,q]=lower[l]
      const shade=level+1+Number(Math.sin(k+seed*3)>.25)
      batch.quad(a,b,c,e,leaves[shade],[n,m,o,q],81,crown?1.41:1.23)
    }
    lower=upper
  }
}
