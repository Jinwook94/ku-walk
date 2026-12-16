import { Color } from 'three'
import { campusWorld } from './ku-campus-layout'
import { entryPoint, groveLamps, groveCurb, groveLevel, groveLink, grovePines, grovePoint, groveRails,
  groveRise, groveStairs, groveWalk, tigerTrail, type GatePoint } from './ku-gate-inner-layout'
import type { Geography } from './geo'
import type { GeometryBatch, Vertex, Normal } from './meshes'
import { kuCampusBlockPavers, kuGateHerringbone, kuGateAsphalt } from './ku-street-materials'
import { drawSpreadingPine } from './pruned-pines'
import { drawClippedCrown } from './ku-library-walk'
import { tube } from './traffic-fixtures'
import { Wall } from './gwanak-facades'

const stone=new Color('#bdb8ae'),brick=new Color('#997970'),steel=new Color('#92989b')
const dark=new Color('#444747'),green=new Color('#284239'),soil=new Color('#62583c')
type Pave=(points:[number,number][],height:number,color:Color,kind:number)=>void
const world=([u,v]:GatePoint)=>campusWorld(u,v)

export function drawGateGrove(batch:GeometryBatch,geo:Geography,pave:Pave){
  const at=(p:GatePoint,h:number):Vertex=>{
    const [x,z]=world(p)
    return [x,geo.meshHeight(x,z)+h,z]
  }
  const paint=(outline:GatePoint[],h:number,c:Color,kind=20)=>pave(outline.map(world),h,c,kind)
  const run=(path:GatePoint[],visit:(a:GatePoint,b:GatePoint,i:number)=>void)=>{
    for(let i=1;i<path.length;i++)visit(path[i-1],path[i],i)
  }
  const ribbon=(path:GatePoint[],width:number,h:number,c:Color,kind:number)=>{
    // Share the two edge vertices at each bend.
    const edge=path.map(([x,z],i)=>{
      const a=path[Math.max(0,i-1)],b=path[Math.min(i+1,path.length-1)]
      const dx=b[0]-a[0],dz=b[1]-a[1],scale=width/Math.hypot(dx,dz)
      return [-1,1].map((s):GatePoint=>[x+s*dz*scale,z-s*dx*scale])
    })
    for(let i=1;i<edge.length;i++)paint([...edge[i-1],edge[i][1],edge[i][0]],h,c,kind)
  }
  run(groveCurb,(a,b,i)=>{
    const inside=(p:GatePoint,j:number):GatePoint=>[2*groveWalk[j][0]-p[0],2*groveWalk[j][1]-p[1]]
    const c=inside(b,i),d=inside(a,i-1)
    paint([a,b,c,d],groveLevel,brick,kuGateHerringbone)
    if(i>=3)paint([a,b,[b[0],20.5],[a[0],20.5]],.202,new Color('#868482'),kuGateAsphalt)
    const [x,,z]=at(a,0),[u,,v]=at(b,0),len=Math.hypot(u-x,v-z)
    batch.quad(at(a,.06),at(b,.06),at(b,.34),at(a,.34),stone,[(v-z)/len,0,(x-u)/len],20)
  })
  ribbon(groveCurb,.105,.344,stone,20)
  ribbon(tigerTrail,1.68,groveLevel-.008,brick,kuCampusBlockPavers)
  ribbon(groveLink,1.68,groveLevel+.004,stone,kuCampusBlockPavers)
  const edges=[5.7,...groveStairs,23.18]
  for(let i=1;i<edges.length;i++){
    const a=edges[i-1],b=edges[i],y=groveLevel+groveRise(a)+.009
    const l=grovePoint(a,-1.53),r=grovePoint(a,1.53)
    paint([l,r,grovePoint(b,1.53),grovePoint(b,-1.53)],y,stone,b-a>1?kuCampusBlockPavers:20)
    const [x,z]=world(l),[u,v]=world(r)
    const normal:Normal=[(v-z)/3.06,0,(x-u)/3.06]
    batch.quad(at(l,.14),at(r,.14),at(r,Math.max(y,groveLevel+groveRise(a-.02))),at(l,Math.max(y,groveLevel+groveRise(a-.02))),steel,normal,20)
    for(const s of [-1,1]){
      const rim=(t:number,k:number)=>grovePoint(t,s*(1.44+k))
      paint([rim(a,0),rim(a,.22),rim(b,.22),rim(b,0)],y+.09,stone)
      batch.quad(at(rim(a,.22),0),at(rim(b,.22),0),at(rim(b,.22),y+.09),at(rim(a,.22),y+.09),stone,
        [s*(u-x)/3.06,0,s*(v-z)/3.06],20)
    }
  }
  for(const path of groveRails)run(path,(a,b,i)=>{
    const n=Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/2.05)
    const pos=(j:number,y:number)=>at([a[0]+(b[0]-a[0])*j/n,a[1]+(b[1]-a[1])*j/n],groveLevel+y)
    for(let j=i===1?0:1;j<=n;j++){
      tube(batch,pos(j,0),pos(j,1.01),.046,steel,.041,8)
      tube(batch,pos(j,.99),pos(j,1.035),.055,stone,.05,8)
      if(j)for(const y of [.26,.56,.9])tube(batch,pos(j-1,y),pos(j,y),.025,steel,.025,7)
    }
  })

  // Zinc-clad kiosk facing across the footway, with glazing under a cloth awning.
  const base=at(entryPoint(-.66,7.87),groveLevel),end=at(entryPoint(1.76,7.87),groveLevel)
  const nx=(end[2]-base[2])/2.42,nz=(base[0]-end[0])/2.42
  const front=new Wall(batch,base,end,[nx,0,nz],2.64)
  const zinc=new Color('#898482'),glass=new Color('#40575b')
  front.fixture(0,2.42,-.26,.97,-1.82,0,zinc,6)
  front.fixture(.04,2.38,.97,2.33,-1.78,-.05,glass,16)
  for(const u of [0,.72,1.5,2.36])front.fixture(u,u+.06,.96,2.35,-1.82,.02,steel,6)
  front.fixture(-.06,2.48,.94,1.01,-.04,.16,stone,6)
  front.fixture(-.14,2.56,2.31,2.53,-1.93,.18,dark,6)
  for(let i=0;i<12;i++){
    const h=2.32-i*.023
    front.fixture(-.13,2.55,h-.056,h,.05+i*.074,.13+i*.074,new Color(i%2?'#77223b':'#882743'),6)
  }
  // Low planting closes the strip between the booth, the steps and the
  // tree line without spilling across either lane of the footpath.
  for(const side of [-1,1])for(let i=0;i<16;i++){
    const t=8.8+i*.86
    drawClippedCrown(batch,at(grovePoint(t,side*(2.39+.13*Math.sin(i))),.52),.82,.64+.19*Math.cos(i),i,true,undefined,1.23)
  }
  for(let i=0;i<32;i++){
    const u=40+i*1.05,v=Math.min(14.9,u-26)+.25*Math.sin(i)
    drawClippedCrown(batch,at([u,v],.58),1.03,.67+.25*Math.cos(i),i,true,undefined,1.23)
  }
  for(const [i,p] of grovePines.entries()){
    const [u,v]=p,h=6.7+3.9*(.5+.5*Math.sin(i*43))
    const ring=Array.from({length:9},(_,k):GatePoint=>[u+1.29*Math.cos(k*.698),v+1.29*Math.sin(k*.698)])
    paint(ring,.201,soil,6)
    drawSpreadingPine(batch,at(p,.19),h,i)
    for(let j=0;j<5;j++){
      const a=i+j*2.4
      drawClippedCrown(batch,at([u+Math.sin(a)*1.63,v+Math.cos(a)*1.63],h*(.63+.15*Math.cos(a))),1.65,.83,i+j,true,undefined,1.41)
    }
    for(let j=0;j<3;j++){
      const a=i*.78+j*2.1
      drawClippedCrown(batch,at([u+.83*Math.sin(a),v+.83*Math.cos(a)],.47),.87,.61,i+j,true,undefined,1.23)
    }
  }
  for(const p of groveLamps){
    tube(batch,at(p,.08),at(p,3.86),.068,green,.044,8)
    tube(batch,at(p,3.86),at(p,4.25),.17,stone,.23,6)
    tube(batch,at(p,4.25),at(p,4.47),.28,green,.04,6)
  }
}
