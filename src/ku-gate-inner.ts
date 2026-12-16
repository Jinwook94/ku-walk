import { drawGateWest } from './ku-gate-west'
import { drawGateGrove } from './ku-gate-grove'
import { Color } from 'three'
import type { Geography } from './geo'
import type { GeometryBatch, Vertex } from './meshes'
import { campusWorld } from './ku-campus-layout'
import { brickAprons, eastLaneLift, eastTableLift, entryCones, entryLane, entryPoint, entryPots,
  gateCourtLift, gateRails, gateUrns, portalBowls, shadePost, type GatePoint } from './ku-gate-inner-layout'
import { kuEvergreenFoliage, kuGateAsphalt, kuGatePaint, kuGateHerringbone } from './ku-street-materials'
import { drawClippedCrown } from './ku-library-walk'
import { tube } from './traffic-fixtures'

type Pave=(outline:[number,number][],lift:number,tint:Color,kind:number)=>void
const world=([u,v]:GatePoint)=>campusWorld(u,v)
const stone=new Color('#aaa49a'), iron=new Color('#393c3d'), nickel=new Color('#969999')
const yellow=new Color('#d3ac49'), clay=new Color('#a66247'), white=new Color('#dfdacf')
const foliage=['#556321','#566520','#657328','#586823'].map(c=>new Color(c))
const bowl=new Color('#44382e'), lip=new Color('#50463a'), soil=new Color('#211d17')
const newGrowth=['#606d27','#68772b','#57642a','#4e5b1c'].map(c=>new Color(c))
const fabric=['#954459','#a55163','#914153','#a24c60'].map(c=>new Color(c))
const mix=([a,b]:GatePoint,[c,d]:GatePoint,f:number):GatePoint=>[a+(c-a)*f,b+(d-b)*f]

export function drawGateInner(batch:GeometryBatch,geo:Geography,pave:Pave){
  drawGateGrove(batch,geo,pave)
  drawGateWest(batch,geo,pave)
  const at=(point:GatePoint,h:number):Vertex=>{
    const [x,z]=world(point)
    return [x,geo.meshHeight(x,z)+h,z]
  }
  const paint=(points:GatePoint[],lift:number,tint:Color,kind:number)=>pave(points.map(world),lift,tint,kind)
  for(const p of entryLane)paint(p,eastLaneLift,new Color('#96938f'),kuGateAsphalt)
  for(const p of brickAprons)paint(p,gateCourtLift,new Color('#927464'),kuGateHerringbone)
  // Pale granite bands cross the staggered clay blocks behind the portals.
  for(const u of [-8.04,-.46,7.12]){
    paint([[u,1.06],[u+.88,1.06],[u+.88,14.04],[u,14.04]],.31,stone,6)
  }
  for(const v of [5.75,12.92]){
    paint([[-15,v],[15,v],[15,v+.83],[-15,v+.83]],.312,stone,6)
  }
  const box=(s:number,t:number,w:number,h:number,y:number,c:Color,kind=kuGatePaint)=>{
    paint([entryPoint(s,t),entryPoint(s+w,t),entryPoint(s+w,t+h),entryPoint(s,t+h)],y,c,kind)
  }
  const marking=eastLaneLift+.025
  box(-1.68,-4.10,3.36,8.28,eastTableLift,new Color('#bb6b62'),kuGateAsphalt)
  for(let i=0;i<9;i++)box(-1.19,-3.89+i*.91,2.38,.44,eastTableLift+.012,white)
  box(-2.36,-4.10,.28,8.24,marking,white)
  box(-12.81,-.047,10.43,.094,marking,white)
  box(-12.93,-4.04,10.52,.083,marking,white)
  for(const side of [-1,1]){
    const t=2.08*side
    box(-5.21,t-.086,2.05,.172,marking,white)
    paint([entryPoint(-3.76,t-.375),entryPoint(-2.69,t),entryPoint(-3.76,t+.375)],marking+.002,white,kuGatePaint)
    oneWay(t,(a,b,c,d,width)=>{
      const len=Math.hypot(a-c,b-d),s=(b-d)*width/(2*len),q=(c-a)*width/(2*len)
      paint([entryPoint(a+s,b+q),entryPoint(c+s,d+q),entryPoint(c-s,d-q),entryPoint(a-s,b-q)],marking,white,kuGatePaint)
    })
  }
  // Split metal plates in the threshold, with a bare patch in the middle.
  for(const [a,b] of [[12.26,16.91],[18.84,21.96]]){
    for(const [v,d,c] of [[.10,.81,new Color('#887665')],[.10,.034,iron],[.875,.035,iron]] as const){
      paint([[a,v],[b,v],[b,v+d],[a,v+d]],.216+(c===iron ? .005 : 0),c,6)
    }
  }
  for(const path of gateRails){
    for(let i=1;i<path.length;i++){
      const a=path[i-1],b=path[i],dx=b[0]-a[0],dz=b[1]-a[1],len=Math.hypot(dx,dz)
      const count=Math.ceil(len/1.94)
      const offset=([u,v]:GatePoint,s:number):GatePoint=>[u+s*dz/len,v-s*dx/len]
      for(let j=0;j<=count;j++){
        if(i>1 && j===0)continue
        const p=mix(a,b,j/count)
        tube(batch,at(p,.258),at(p,1.219),.043,iron,.043,9)
        tube(batch,at(p,1.147),at(p,1.19),.046,yellow,.046,9)
        tube(batch,at(p,1.19),at(p,1.234),.046,nickel,.014,9)
      }
      for(const h of [.54,.83,1.10])tube(batch,at(a,h),at(b,h),.021,nickel,.021,7)
      const stones=Math.ceil(len/.79)
      for(let j=0;j<stones;j++){
        const p=mix(a,b,j/stones),q=mix(a,b,(j+.984)/stones)
        const front=Math.sign(a[0])*.136
        const l=offset(p,front),r=offset(q,front)
        paint([l,r,offset(q,-front),offset(p,-front)],.327,stone,6)
        const [x,z]=world(l),[ox,oz]=world(p)
        batch.quad(at(l,.16),at(r,.16),at(r,.327),at(l,.327),stone,[(x-ox)/.136,0,(z-oz)/.136],6)
      }
    }
  }

  for(const [i,p] of [...entryPots,...gateUrns].entries()){
    const small=i<entryPots.length, bottom=small?eastLaneLift:gateCourtLift
    if(portalBowls.includes(p)){
      // The four dark, low bowls have a foot, sloping belly and rolled rim.
      const bands=[
        [0,.28,.046,.31,bowl],[.046,.31,.128,.445,bowl],
        [.128,.445,.294,.561,bowl],[.294,.561,.329,.585,lip],
        [.329,.585,.371,.575,bowl],[.37,.561,.378,0,soil],
      ] as const
      for(const [y,r,h,top,tint] of bands)tube(batch,at(p,bottom+y),at(p,bottom+h),r,tint,top,24)
      const [x,y,z]=at(p,bottom)
      const rise=[1.01,.98,1.04,.94][i-entryPots.length]
      drawClippedCrown(batch,[x,y+.845,z],.64,.672*rise,i,false,foliage,1.23)
      // Stagger the sprays on a tapered ovoid and retain the darker core
      // between them when the outer leaves are cut out in the shader.
      for(let j=0;j<94;j++){
        const angle=j*2.39996+i+.127*Math.sin(86*j+i)
        const f=(j+.5)/94, dy=f*1.64-.69
        const r=(.567+.03*Math.sin(j*53+i))*Math.sqrt(1-dy*dy)*(1-.136*dy)
        const cx=x+Math.cos(angle)*r,cz=z+Math.sin(angle)*r
        const cy=y+(.907+.561*dy+.035*Math.cos(31*j+i))*rise
        const tip:Vertex=[cx+.027*Math.cos(angle),cy+.17+.037*Math.cos(j),cz+.027*Math.sin(angle)]
        const foot:Vertex=[cx,cy-.113,cz]
        const tint=(f<.32 ? foliage : newGrowth)[(i+j)%4]
        const ring=(k:number):Vertex=>[cx+.104*Math.cos(k),cy,cz+.101*Math.sin(k)]
        for(let k=0;k<5;k++){
          const a=angle+k*2*Math.PI/5,b=a+2*Math.PI/5
          const nx=.87*Math.cos((a+b)*.5),nz=.87*Math.sin((a+b)*.5)
          batch.tri(ring(a),tip,ring(b),tint,[nx,.49,nz],kuEvergreenFoliage,1)
          batch.tri(ring(a),ring(b),foot,tint,[nx,-.49,nz],kuEvergreenFoliage,1.23)
        }
      }
      continue
    }
    const radius=small ? .365 : .535, body=small ? clay : iron
    tube(batch,at(p,bottom),at(p,bottom+.367),radius*.74,body,radius,16)
    tube(batch,at(p,bottom+.361),at(p,bottom+.425),radius+.03,body,radius+.03,16)
    tube(batch,at(p,bottom+.425),at(p,bottom+.43),radius,iron,0,16)
    drawClippedCrown(batch,at(p,bottom+(small ? .72 : .965)),radius*1.25,small ? .458 : .664,i,false,foliage,1.23)
  }
  for(const p of entryCones){
    const orange=new Color('#e25433')
    tube(batch,at(p,.206),at(p,.253),.278,orange,.278,4)
    tube(batch,at(p,.253),at(p,.954),.181,orange,.031,12)
    tube(batch,at(p,.621),at(p,.753),.106,white,.078,12)
  }
  // Offset cantilever parasol beside the eastern gate pier.
  const [px,py,pz]=at(shadePost,gateCourtLift)
  const pole=(h:number):Vertex=>[px,py+h,pz]
  tube(batch,pole(-.055),pole(2.42),.047,iron,.036)
  tube(batch,pole(-.02),pole(.07),.13,iron,.12)
  const [cx,cz]=campusWorld(12.54,.52)
  const tip:Vertex=[cx,py+2.63,cz]
  let prev=pole(2.42)
  for(let i=1;i<=12;i++){
    const f=i/12,next:Vertex=[px+(cx-px)*f,py+2.42+.21*f+.34*Math.sin(f*Math.PI),pz+(cz-pz)*f]
    tube(batch,prev,next,.031,iron,.031,7)
    prev=next
  }
  const rim=(i:number,drop=0):Vertex=>{
    const a=Math.PI*i/10,r=i%2?1.30:1.38
    return [cx+Math.cos(a)*r,py+2.18-(i%2)*.044-drop,cz+Math.sin(a)*r]
  }
  for(let i=0;i<20;i++){
    const a=(i+.5)*Math.PI/10
    const tint=fabric[Math.floor(i/2)%4]
    batch.tri(tip,rim(i+1),rim(i),tint,[.3*Math.cos(a),.954,.3*Math.sin(a)],6)
    batch.quad(rim(i),rim(i+1),rim(i+1,.041),rim(i,.041),tint,[Math.cos(a),0,Math.sin(a)],6)
    if(i%2===0)tube(batch,tip,rim(i),.012,iron,.009,5)
  }
}

// Stretched road lettering, baseline perpendicular to the one-way lane.
function oneWay(t:number,stroke:(a:number,b:number,c:number,d:number,w:number)=>void){
  const line=(a:number,b:number,c:number,d:number)=>stroke(-8.76+b*1.47,t-1.51+a,-8.76+d*1.47,t-1.51+c,.112)
  const ring=(x:number,y:number,w:number,h:number)=>{
    for(let i=0;i<16;i++){
      const a=i*Math.PI/8,b=a+Math.PI/8
      line(x+w*Math.cos(a),y+h*Math.sin(a),x+w*Math.cos(b),y+h*Math.sin(b))
    }
  }
  ring(.24,1.11,.18,.252)
  line(.59,.82,.59,1.41)
  line(.11,.69,.59,.69); line(.59,.69,.59,.39); line(.59,.39,.11,.39)
  line(.11,.39,.11,.09); line(.11,.09,.59,.09)
  for(const x of [.84,1.16])line(x,.8,x,1.39)
  for(const y of [.82,1.1])line(.84,y,1.16,y)
  line(1.34,.72,1.34,1.42); line(1.34,1.09,1.50,1.09)
  ring(1.14,.38,.241,.27)
  for(const y of [.94,1.15,1.36])line(1.68,y,2.18,y)
  line(1.68,.94,1.68,1.36); line(1.93,.70,1.93,.94); line(1.60,.70,2.26,.70)
  ring(1.93,.346,.202,.214)
  line(2.46,1.41,2.66,1.41); line(2.36,1.23,2.76,1.23)
  ring(2.56,.926,.145,.194)
  for(const x of [2.83,3.02])line(x,.71,x,1.42)
  line(2.83,1.06,3.02,1.06)
  ring(2.72,.348,.216,.234)
}
