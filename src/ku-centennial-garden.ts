import { Color } from 'three'
import type { Geography } from './geo'
import type { GeometryBatch, Normal, Vertex } from './meshes'
import { gatePoint as at, gateRoad, gateWalk, gardenRail, gardenLamp,
  gardenCabinet, gardenTrees, gardenPines, gardenRocks } from './ku-centennial-gate-layout'
import { kuTactileDots, kuTactileGuide } from './ku-street-materials'
import { drawClippedCrown } from './ku-library-walk'
import { drawSpreadingPine } from './pruned-pines'
import { tube } from './traffic-fixtures'
import { Wall } from './gwanak-facades'

type Pave=(outline:[number,number][],lift:number,color:Color,kind:number)=>void
const bark=new Color('#695743'),steel=new Color('#a1a4a2'),iron=new Color('#38453e')
const stone=new Color('#a7a395'),yellow=new Color('#e1af3d'),cream=new Color('#eee8d4')
const granite=['#837f72','#656560','#726f64','#8c897e','#73766e'].map(c=>new Color(c))
const canopy=['#314d25','#4d6a30','#44602a','#6d8336','#728e45'].map(c=>new Color(c))
const shrubs=['#4d6629','#576f2f','#647732','#697f38'].map(c=>new Color(c))

export function drawParkingGarden(batch:GeometryBatch,geo:Geography,pave:Pave){
  const pt=(s:number,u:number,h:number):Vertex=>{
    const [x,z]=at(s,u)
    return [x,geo.meshHeight(x,z)+h,z]
  }
  const rect=(a:number,b:number,c:number,d:number,h:number,color:Color,kind:number)=>
    pave([at(a,c),at(b,c),at(b,d),at(a,d)],h,color,kind)

  // Join the brick walk and fence to the existing pine grove. Keep the
  // opening beside the cabinet clear, as in the view down the road.
  rect(-25,-3.53,3.36,3.56,gateWalk+.012,stone,20)
  rect(-5.07,-4.77,4.96,6.82,.276,yellow,kuTactileGuide)
  rect(-5.55,-4.27,4.7,5.03,.285,yellow,kuTactileDots)
  for(let i=0;i<9;i++){
    const base=pt(-4.04-i*1.36,3.65,gateRoad+1.04)
    tube(batch,base,[base[0],base[1]+.045,base[2]],.045,yellow,.04,8)
  }
  const [start,end]=gardenRail,n=Math.ceil((end-start)/1.72)
  const rail=(i:number,h:number)=>pt(start+(end-start)*i/n,3.65,gateWalk+h)
  for(let i=0;i<=n;i++){
    tube(batch,rail(i,-.05),rail(i,.98),.044,iron,.042,8)
    tube(batch,rail(i,.96),rail(i,1),.045,yellow,.041,8)
    if(i)for(const h of [.29,.61,.93])tube(batch,rail(i-1,h),rail(i,h),.025,steel,.025,7)
  }
  // The parking spur curves behind this planting. Stop the bed before
  // its inside wall and leave the lower path on the far side exposed.
  const dirt=new Color('#766549')
  rect(-46.9,-25,9.12,14.8,.157,dirt,0)
  rect(-25,-6,6.85,14.8,.157,dirt,0)
  rect(-46.9,-28,14.8,17,.155,dirt,0)
  for(const [i,[s,u,h]] of gardenPines.entries())
    drawSpreadingPine(batch,pt(s,u,.1),h,i)
  for(const [i,[s,u,h]] of gardenTrees.entries()){
    const stem=(f:number)=>pt(s+.35*Math.cos(i)*f,u-.23*f,.14+f*h)
    tube(batch,stem(0),stem(.91),.139,bark,.039,9)
    for(let j=0;j<21;j++){
      const t=j/21,a=i*1.14+j*2.4,r=(1.49-.95*t)*(.95+.27*Math.sin(i+j*7))
      const base=stem(.29+.54*t)
      const tip:Vertex=[base[0]+r*Math.cos(a),base[1]+h*(.13+.045*Math.sin(a)),base[2]+r*Math.sin(a)]
      tube(batch,base,tip,.046,bark,.012,5)
      drawClippedCrown(batch,tip,.92-.31*t,h*(.098+.026*Math.cos(j)),j+i,true,canopy,1.41)
    }
  }
  const bush=(s:number,u:number,r:number,h:number,seed:number)=>{
    drawClippedCrown(batch,pt(s,u,.14+h*.33),r,h*.7,seed,true,shrubs,1.23)
  }
  for(const [i,[s,u,r,h]] of [[-5.8,8.45,1.09,1.5],[-6.08,7.86,.86,.86],[-9.47,8.43,1.32,1.04],
    [-11,9.11,1.3,.9],[-13.38,9.38,1.6,1.1],[-15.92,9.3,1.65,1.27],[-17.7,8.58,1.28,.97]].entries())
    bush(s,u,r,h,i)
  for(let i=0;i<27;i++){
    bush(-20.4-i,(i<5?8.39:10.46)+.27*Math.sin(i),1.23,1.06+.29*Math.sin(i*.73),i)
    bush(-7.7-1.44*i,13.1+.52*Math.cos(i),1.55,1.48+.41*Math.cos(i*2),i+1)
  }
  for(const [i,[s,u,r,h]] of gardenRocks.entries()){
    const [x,y,z]=pt(s,u,.12)
    const vertex=(j:number,top:boolean):Vertex=>{
      const a=j*Math.PI/4+i,span=r*(top ? .65 : 1)*(1+.14*Math.sin(i+(j%8)*5))
      return [x+span*Math.cos(a)+(top ? .14 : 0),y+(top?h*(.83+.22*Math.cos(a)):-.3),z+span*Math.sin(a)]
    }
    for(let j=0;j<8;j++){
      const a=j*Math.PI/4+i+.393
      const normal:Normal=[.94*Math.cos(a),.34,.94*Math.sin(a)]
      const b=vertex(j,true),c=vertex(j+1,true)
      batch.tri(vertex(j,false),b,c,granite[(i+j)%5],normal,20)
      batch.tri(vertex(j,false),c,vertex(j+1,false),granite[(i+j+2)%5],normal,20)
      batch.tri(b,[x,y+h,z],c,granite[(i+2)%5],[0,1,0],20)
    }
  }
  const lamp=(s:number,h:number)=>pt(gardenLamp[0]+s,gardenLamp[1],gateWalk+h)
  tube(batch,lamp(0,0),lamp(0,.48),.135,iron,.09,8)
  tube(batch,lamp(0,.46),lamp(0,3.85),.078,iron,.047,8)
  for(const s of [-.45,.45]){
    tube(batch,lamp(0,3.31),lamp(s,3.72),.038,iron,.032,7)
    tube(batch,lamp(s,3.72),lamp(s,3.82),.055,iron,.14,6)
    tube(batch,lamp(s,3.82),lamp(s,4.21),.133,cream,.19,6)
    tube(batch,lamp(s,4.21),lamp(s,4.43),.23,iron,.036,6)
  }
  const [s,u]=gardenCabinet,a=pt(s-.45,u,.23),b=pt(s+.45,u,.23)
  const cab=new Wall(batch,a,b,[(b[2]-a[2])/.9,0,(a[0]-b[0])/.9],1.4)
  cab.fixture(0,.9,-.14,1.31,-.21,.21,new Color('#863d43'),6)
  cab.fixture(-.02,.92,1.31,1.36,-.23,.23,iron,6)
  cab.fixture(.71,.74,.62,.79,.21,.24,steel,6)
}
