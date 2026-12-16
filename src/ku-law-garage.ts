import { newLawTower } from './ku-new-law-front'
import { Color } from 'three'
import { drawClippedCrown } from './ku-library-walk'
import { drawLawPines } from './ku-law-pines'
import { Wall } from './gwanak-facades'
import type { Geography } from './geo'
import type { GeometryBatch, Vertex, Normal } from './meshes'
import { kuLawCafePoint as point } from './ku-law-cafe-layout'
import { garageBollards, lawGarage, lawGarageY } from './ku-law-garage-layout'
import { kuCrossingPavers, kuRoadAsphalt, kuRoadPaint, kuTactileGuide } from './ku-street-materials'
import { tube } from './traffic-fixtures'

type Pave=(ring:[number,number][],lift:number,pigment:Color,kind:number)=>void
const concrete=new Color('#a5a29d'),kerb=new Color('#aaa9a6'),yellow=new Color('#d9a43c')
const sidewalk=new Color('#727375'),line=new Color('#e3e1d6'),tar=new Color('#858582')
const pale=new Color('#bab8af'),black=new Color('#25272a'),rubber=new Color('#151716')
const orange=new Color('#c75224'),housing=new Color('#d6d7d5'),glass=new Color('#404d58')
const stones=['#9e9c94','#93948e','#9a968b','#a9a59e','#928e85'].map(s=>new Color(s))
const up:Normal=[0,1,0]

export function drawLawGarage(batch:GeometryBatch,geo:Geography,pave:Pave) {
  const {left,right,hinge,face,back,posts,barrier,corner,curb}=lawGarage
  const ground=(x:number,z:number)=>geo.meshHeight(x,z)
  const y=(u:number,d:number)=>lawGarageY(u,d,ground)
  const pos=(u:number,d:number,h:number):Vertex=>{
    const [x,z]=point(u,d)
    return [x,h,z]
  }
  const at=(u:number,d:number,lift:number)=>pos(u,d,y(u,d)+lift)
  const [x,z]=point(0,0),[fx,fz]=point(0,1)
  const out:Normal=[fx-x,0,fz-z]
  const frame=(h:number)=>new Wall(batch,pos(0,0,h),pos(1,0,h),out,8)
  const rect=(a:number,b:number,c:number,d:number,h:number,color:Color,k:number)=>
    pave([point(a,c),point(b,c),point(b,d),point(a,d)],h,color,k)
  // Keep the open apron at the asphalt level and round the sidewalk end.
  rect(right-.48,corner,hinge,curb,.199,tar,kuRoadAsphalt)
  const radius=corner-left, cz=curb-radius
  rect(left,corner,hinge,cz,.263,sidewalk,kuCrossingPavers)
  const arc=(r:number,angle:number)=>point(corner-r*Math.sin(angle),cz+r*Math.cos(angle))
  for(let j=0;j<18;j++){
    const a=Math.PI*j/36,b=Math.PI*(j+1)/36
    const band=(r:number,s:number,h:number,c:Color,k:number)=>
      pave([arc(r,a),arc(s,a),arc(s,b),arc(r,b)],h,c,k)
    pave([point(corner,cz),arc(radius,a),arc(radius,b)],.263,sidewalk,kuCrossingPavers)
    band(radius-.155,radius,.268,kerb,6)
    band(radius,radius+.24,.205,concrete,kuRoadAsphalt)
    if(j>=9 && j<17)band(radius-.47,radius-.17,.276,yellow,kuTactileGuide)
    const edge=(t:number,lift:number):Vertex=>{
      const [px,pz]=arc(radius,t)
      return [px,ground(px,pz)+lift,pz]
    }
    batch.quad(edge(a,.19),edge(b,.19),edge(b,.268),edge(a,.268),kerb,out,6)
  }
  rect(left,left+.15,hinge,cz,.267,kerb,6)
  rect(corner-1.81,corner,curb-1.42,curb-1.12,.277,yellow,kuTactileGuide)
  const patch=(a:number,b:number,c:number,d:number,h:number,tint:Color,kind:number)=>
    batch.quad(at(a,c,h),at(b,c,h),at(b,d,h),at(a,d,h),tint,up,kind,0,b-a,d-c)
  for(let i=0;i<18;i++){
    const l=back+(hinge-back)*i/18,r=back+(hinge-back)*(i+1)/18
    patch(right-.04,left+.04,l,r,0,i<6 ? black : tar,kuRoadAsphalt)
  }
  patch(right,left,face+.08,face+.36,.011,black,6)
  const iron=new Color('#444440')
  for(let u=right+.02;u<left-.05;u+=.069)patch(u,u+.031,face+.09,face+.35,.019,iron,6)
  for(let j=0;j<7;j++){
    const d=garageBollards[j]
    const next=garageBollards[j+1]??back
    patch(right+.26,right+.37,next,d,.012,line,kuRoadPaint)
    batch.quad(at(posts,d,.014),at(posts,d-.108,.014),at(right+.33,d-.696,.014),
      at(right+.33,d-.588,.014),line,up,kuRoadPaint)
    tube(batch,at(posts,d,.004),at(posts,d,.064),.135,orange,.112,10)
    tube(batch,at(posts,d,.054),at(posts,d,.79),.059,orange,.038,10)
    for(const level of [.40,.55,.70])tube(batch,at(posts,d,level),at(posts,d,level+.064),.052,line,.049,9)
  }
  // Below the lintel, the floor and paint follow the same fall as walking.
  const base=y((left+right)/2,face)
  const wall=frame(base)
  wall.fixture(right-.64,left+.62,2.30,2.76,back,face,concrete,21,1)
  wall.deck(right,left,2.30,back,face,black,6,[0,-1,0])
  wall.surface(right,left,-.70,2.31,new Color('#090b0e'),back+.012,6)
  for(const side of [-1,1]){
    const u=side<0?right:left
    wall.fixture(Math.min(u,u+side*.58),Math.max(u,u+side*.58),-.51,2.34,back,face,concrete,21,1)
    for(let i=0;i<8;i++){
      const d=face+(back-face)*i/8
      const shade=concrete.clone().multiplyScalar(.48*(1-i/8)**2+.024)
      wall.side(u-side*.004,-.47,2.30,d+(back-face)/8,d,-side,shade,6)
    }
    for(let j=0;j<4;j++){
      const lo=face+j*(hinge-face)/4,hi=face+(j+1)*(hinge-face)/4
      const tint=stones[j]
      const a=at(u,lo,-.11),b=at(u,hi,-.11)
      batch.quad(a,b,at(u,hi,.96),at(u,lo,.96),tint,[out[2]*side,0,-out[0]*side],21,8.2,hi-lo,1.07)
      const outer=u+side*.41
      batch.quad(at(outer,lo,-.25),at(outer,hi,-.25),at(outer,hi,.96),at(outer,lo,.96),tint,out,21,8.2,hi-lo,1.21)
      wall.fixture(Math.min(u,outer)-.033,Math.max(u,outer)+.033,y(u,lo)-base+.88,y(u,hi)-base+1.00,lo,hi,kerb,21,1)
    }
    wall.fixture(Math.min(u,u+side*.41),Math.max(u,u+side*.41),.30,1.43,hinge-.36,hinge,concrete,21,8.2)
    for(const h of [.18,.81,1.44,2.07])wall.side(u-side*.008,h-.01,h+.012,back,face,-side,black)
  }
  // Rusticated plinth and the pair of dark windows directly above the ramp.
  const start=right-1.20,end=left+1.24
  wall.fixture(start,end,2.74,7.29,-18.56,face-.065,black)
  for(let row=0;row<11;row++){
    const low=2.76+row*.411, high=low+.402
    for(let a=start;a<end;){
      const b=Math.min(end,a+(a===start && row%2 ? .48 : 1.045))
      wall.fixture(a+.005,b-.005,low,high,-18.53,face-.022,stones[(row+Math.round(-a*3))%5],21,8.2)
      a=b
    }
  }
  for(const u of [-30.84,-28.28]){
    wall.fixture(u-.96,u+.96,4.02,6.32,face-.022,face+.013,black)
    wall.glass(u-.88,u+.88,4.09,6.25,glass,1,face+.026,3)
    wall.fixture(u-.90,u+.90,4.61,4.665,face+.023,face+.083,black)
    wall.fixture(u-.04,u+.04,4.09,4.62,face+.025,face+.084,black)
    wall.fixture(u-1.01,u+1.01,3.95,4.05,face-.02,face+.135,pale,21,1)
  }
  wall.fixture(start,end,7.27,7.46,-18.55,face+.13,pale,21,1)
  newLawTower(wall)
  const twig=new Color('#564736')
  for(let i=0;i<13;i++){
    const u=right-.41+i*.51,d=face-.41-.13*Math.sin(i*3.6)
    const tip=base+23.39+.33*Math.sin(i*1.68)
    tube(batch,pos(u,d,base+22.43),pos(u+.17,d,tip+.18),.029,twig,.009,5)
    drawClippedCrown(batch,pos(u,d,tip),.54,.48,111+i,true)
  }
  // The pines frame the lintel but leave the clearance sign visible.
  drawLawPines(batch,geo)
  for(let i=0;i<6;i++){
    const d=hinge-.64-i*.79
    drawClippedCrown(batch,at(left+.91,d,.66),.67,.72,46+i,true)
    if(i>=2)drawClippedCrown(batch,at(right-.96,d,.79),.72,.81,80+i,true)
  }
  for(let i=0;i<4;i++){
    const u=left+.67+i*.44
    const rock=frame(y(u,hinge))
    rock.round(u,hinge-.12,-.16,.31+i%2*.09,.34,.19,stones[i],tar,21)
  }
  // Card reader, beacon and horizontal parking arm.
  const arm=frame(y(left-.34,barrier))
  arm.fixture(left-.63,left,.00,.145,barrier-.44,barrier+.53,rubber)
  for(const d of [-.35,.09,.4])arm.fixture(left-.64,left-.01,.012,.153,barrier+d,barrier+d+.125,yellow)
  arm.fixture(left-.52,left-.128,.14,1.19,barrier-.19,barrier+.19,housing)
  arm.fixture(left-.48,left-.16,.99,1.08,barrier+.19,barrier+.21,black)
  arm.disc(left-.32,.81,barrier+.218,.078,rubber)
  arm.fixture(left-2.88,left-.51,.885,.961,barrier-.046,barrier+.046,new Color('#cb9baf'))
  arm.surface(left-2.88,left-.51,.912,.937,new Color('#f7d2cd'),barrier+.05,6)
  wall.fixture(left+.09,left+.34,1.48,2.29,hinge-.32,hinge-.09,black)
  wall.round(left+.21,hinge-.2,2.29,2.43,.067,.046,new Color('#a12726'))
}
