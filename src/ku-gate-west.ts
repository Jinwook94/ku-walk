import { Color } from 'three'
import type { Geography } from './geo'
import type { GeometryBatch, Vertex } from './meshes'
import { campusWorld } from './ku-campus-layout'
import { eastLaneLift, eastTableLift, gateCourtLift, type GatePoint } from './ku-gate-inner-layout'
import { bankHeight, crossings, inner, interpolate, outer, pines, verge, westTrees, westSurfaces, woodlandPaths } from './ku-gate-west-layout'
import { kuCampusBlockPavers, kuGateAsphalt, kuGateHerringbone, kuGatePaint, kuTactileGuide } from './ku-street-materials'
import { drawClippedCrown } from './ku-library-walk'
import { drawSpreadingPine } from './pruned-pines'

export function drawGateWest(batch:GeometryBatch,geo:Geography,
  pave:(outline:[number,number][],lift:number,tint:Color,kind:number)=>void){
  const at=([u,v]:GatePoint,h:number):Vertex=>{
    const [x,z]=campusWorld(u,v)
    return [x,geo.meshHeight(x,z)+h,z]
  }
  const paint=(ring:GatePoint[],y:number,c:Color,k:number)=>
    pave(ring.map(p=>campusWorld(...p)),y,c,k)
  const chalk=new Color('#e8e3d8'), slate=new Color('#9e9c96'), yellow=new Color('#dfad44')
  const materials={
    road:[eastLaneLift,new Color('#807e7d'),kuGateAsphalt],
    crossing:[eastTableLift,new Color('#b6625b'),kuGateAsphalt],
    walk:[gateCourtLift,slate,kuCampusBlockPavers],
    brick:[gateCourtLift,new Color('#987865'),kuGateHerringbone],
  } as const
  for(const {kind,ring} of westSurfaces){
    const [y,c,k]=materials[kind]
    paint(ring,y,c,k)
  }
  const line=(a:GatePoint,b:GatePoint,width:number,y:number,c=chalk,k=kuGatePaint)=>{
    const dx=b[0]-a[0],dz=b[1]-a[1],r=width/2/Math.hypot(dx,dz)
    const pt=([u,v]:GatePoint,s:number):GatePoint=>[u+s*r*dz,v-s*r*dx]
    paint([pt(a,1),pt(b,1),pt(b,-1),pt(a,-1)],y,c,k)
  }
  for(let i=1;i<outer.length;i++){
    const guide=(j:number)=>interpolate(outer[j],verge[j],.56)
    line(guide(i-1),guide(i),.31,.312,yellow,kuTactileGuide)
    if(i<4)continue
    const lane=(j:number,f:number)=>interpolate(outer[j],inner[j],f)
    for(const f of [.043,.957])line(lane(i-1,f),lane(i,f),.105,.213)
    const a=lane(i-1,.5),b=lane(i,.5)
    const n=Math.max(1,Math.round(Math.hypot(a[0]-b[0],a[1]-b[1])/6))
    for(let j=0;j<n;j++)line(interpolate(a,b,j/n),interpolate(a,b,(j+.53)/n),.103,.214)
  }
  for(const [a,b,c,d] of crossings){
    for(let i=0;i<8;i++){
      const l=interpolate(a,d,(i+.5)/8),r=interpolate(b,c,(i+.5)/8)
      line(interpolate(l,r,.13),interpolate(l,r,.87),.4,eastTableLift+.014)
    }
    line(b,c,.17,eastTableLift+.01)
  }
  for(const path of woodlandPaths)for(let i=1;i<path.length;i++){
    line(path[i-1],path[i],2.35,.24,new Color('#998f7d'),kuCampusBlockPavers)
  }
  const grass=new Color('#748044')
  const bank=(i:number,j:number):Vertex=>{
    const u=-52-i,v=12.4+j*(5.4-3.4*(i/17)**2)/8
    return at([u,v],bankHeight(u,v)+.014)
  }
  for(let i=0;i<17;i++)for(let j=0;j<8;j++){
    batch.quad(bank(i,j),bank(i+1,j),bank(i+1,j+1),bank(i,j+1),grass,[0,1,0],0)
  }
  const autumn=['#a25b2e','#b88131','#898433','#bc7432','#9e9b3a'].map(c=>new Color(c))
  for(const [i,[u,v,h]] of westTrees.entries()){
    if(v<17 || u< -52)continue
    for(let j=0;j<5;j++){
      const a=j*2.4+i
      drawClippedCrown(batch,at([u+1.23*Math.sin(a),v+1.23*Math.cos(a)],h*(.65+j*.045)),
        1.55,1.15,i+Math.floor(j/4),true,autumn,1.41)
    }
  }
  for(const [i,[u,v,h]] of pines.entries())drawSpreadingPine(batch,at([u,v],bankHeight(u,v)+.04),h,i)
  for(const [a,b] of [
    [[-26,2],[-31.6,8]], [[-35,12],[-46,16]], [[-59,15.4],[-61,15]],
    [[-65,14],[-68,13.2]], [[-27,17.5],[-32.6,24.8]], [[-33,25],[-43.5,28.3]],
    [[-74.5,32],[-74.8,48]],
  ] as [GatePoint,GatePoint][]){
    const n=Math.ceil(Math.hypot(a[0]-b[0],a[1]-b[1])/1.14)
    for(let i=0;i<=n;i++){
      const p=interpolate(a,b,i/n)
      drawClippedCrown(batch,at(p,.59+bankHeight(...p)),.88,.56+.13*Math.sin(i*2),i,true,undefined,1.23)
    }
  }
}
