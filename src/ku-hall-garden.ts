import {drawHallBeds} from './ku-hall-beds'
import {drawHallFigure} from './ku-hall-figure'
import {Color} from 'three'
import {hallApron,hallThreshold,mainHallStepHeight,mainHallTowerU} from './ku-main-hall-layout'
import {Wall} from './gwanak-facades'
import type {Geography} from './geo'
import type {GeometryBatch,Vertex} from './meshes'
import {campusWorld,campusYaw} from './ku-campus-layout'
import {cluster} from './ku-forest'
import {hallSeats,hallShade,hallWalkV} from './ku-main-hall-lawn-layout'
import {tube} from './traffic-fixtures'
import {kuRoadAsphalt,kuRoadPaint} from './ku-street-materials'

export type HallPave=(ring:[number,number][],lift:number,color:Color,kind:number)=>void
const granite=new Color('#c9c4b7'),base=new Color('#918e84'),white=new Color('#e4e0d1')
const trimLight=new Color('#ccc6a4')
const bark=new Color('#594737'),steel=new Color('#888981'),tar=new Color('#928b80')
const leaves=['#526c32','#617936','#3d5829','#758537'].map(c=>new Color(c))
export function hallTree(batch:GeometryBatch,p:Vertex,h:number,seed:number){
  const at=(x:number,y:number,z:number):Vertex=>[p[0]+x,p[1]+y,p[2]+z]
  const fork=at(.09,h*.31,-.12)
  tube(batch,at(0,-.15,0),fork,.024*h,bark,.016*h)
  for(let i=0;i<9;i++){
    const a=seed+i*2.4,r=h*(.19-i*.016),x=r*Math.cos(a),z=r*Math.sin(a)
    const tip=at(x,h*(.49+i*.045),z)
    tube(batch,fork,tip,.095,bark,.025,6)
    cluster(batch,tip,h*.16,h*.19,h*.157,leaves[(i+seed)%4],seed*19+i)
  }
}
export function drawHallGarden(batch:GeometryBatch,geo:Geography,pave:HallPave){
  const at=(u:number,v:number,h:number):Vertex=>{
    const [x,z]=campusWorld(u,v)
    return [x,geo.meshHeight(x,z)+h,z]
  }
  // Continuous asphalt under the forks. Lay out kerbs from the lawn boundaries
  // rather than carrying a straight road edge across a junction.
  const patch=(outline:number[][],lift:number,tint:Color,kind:number)=>
    pave(outline.map(([u,v])=>campusWorld(u,v)),lift,tint,kind)
  // Generic pedestrian ribbons finish at terrain + .175 m. Keep the fork
  // above them and below the painted edging so both arms share one finish.
  patch([[-45.1,203.4],[-25,134.7],[21.9,134.7],[38.6,200.6]],.184,tar,kuRoadAsphalt)
  const turf=new Color('#89975d')
  type Point=[number,number]
  function island(corners:[number,number,number][],roped:boolean){
    // The corners are ordered counterclockwise in the survey grid.
    const ring:Point[]=[]
    for(const [i,[x,y,r]] of corners.entries()){
      const tangent=([u,v]:number[]):Point=>{
        const t=r/Math.hypot(u-x,v-y)
        return [x+(u-x)*t,y+(v-y)*t]
      }
      const a=tangent(corners.at(i-1)!),b=tangent(corners[(i+1)%corners.length])
      const n=r>.8?8:3
      for(let j=0;j<=n;j++){
        const t=j/n,k=1-t
        ring.push([a[0]*k*k+2*x*k*t+b[0]*t*t,a[1]*k*k+2*y*k*t+b[1]*t*t])
      }
    }
    patch(ring,.212,turf,.24)
    const shifted=ring.map(([x,y],i)=>{
      const prev=ring.at(i-1)!,next=ring[(i+1)%ring.length]
      const a=Math.atan2(y-prev[1],x-prev[0]),b=Math.atan2(next[1]-y,next[0]-x)
      const k=1/(1+Math.cos(a-b))
      return (d:number):Point=>[x+d*(Math.sin(a)+Math.sin(b))*k,y-d*(Math.cos(a)+Math.cos(b))*k]
    })
    let last:Vertex|undefined,first:Vertex|undefined
    function stake(p:Point){
      const top=at(...p,.54)
      tube(batch,at(...p,.19),top,.016,steel,.016,6)
      if(last){
        const a=last
        const sample=(t:number):Vertex=>[a[0]+(top[0]-a[0])*t,a[1]+(top[1]-a[1])*t-.19*t*(1-t),a[2]+(top[2]-a[2])*t]
        for(let j=0;j<4;j++)tube(batch,sample(j/4),sample((j+1)/4),.009,white,.009,4)
      }
      first??=top
      last=top
    }
    for(const [i,a] of shifted.entries()){
      const b=shifted[(i+1)%ring.length]
      patch([a(0),b(0),b(.16),a(.16)],.258,granite,20)
      patch([a(.21),b(.21),b(.296),a(.296)],.202,white,kuRoadPaint)
      const [x,y]=a(.16),[u,v]=b(.16),length=Math.hypot(u-x,v-y)
      const count=Math.ceil(length/1.05)
      const face=(t:number,h:number)=>at(x+t*(u-x),y+t*(v-y),h)
      for(let j=0;j<count;j++){
        const l=j/count,r=(j+1)/count
        const dx=(v-y)/length,dz=(x-u)/length
        const normal:[number,number,number]=[dx*Math.cos(campusYaw)-dz*Math.sin(campusYaw),0,-dx*Math.sin(campusYaw)-dz*Math.cos(campusYaw)]
        batch.quad(face(l,.13),face(r,.13),face(r,.258),face(l,.258),base,normal,20)
      }
      if(roped && length>2){
        const start=a(-.25),end=b(-.25),n=Math.ceil(length/4)
        for(let j=0;j<=n;j++)stake([start[0]+(end[0]-start[0])*j/n,start[1]+(end[1]-start[1])*j/n])
      }
    }
    if(last && first)tube(batch,last,first,.009,white,.009,4)
  }
  island([[-30.6,167.94,.32],[-22,135.8,3.3],[18.2,135.8,3.3],[26.6,167.94,.32]],true)
  island([[-28.25,172.66,.34],[24.35,172.66,.34],[1.4,197.62,1.78],[-2.5,197.78,1.85]],true)
  island([[-32.1,174.46,.47],[-7.04,198.26,.37],[-39.78,199.26,.63]],false)
  island([[28.1,174.62,.47],[33.86,196.48,.61],[5.79,197.36,.38]],false)
  // The sides of the upper lawn are enclosed by mature trees, with a break
  // on the west for the cross path and clear views at the two fork ends.
  for(const sign of [-1,1]){
    for(let i=0;i<13;i++){
      const v=142+i*4.77
      if(sign<0 && v>174 && v<184)continue
      const u=sign*(32.7+(v-142)*.24+1.8*Math.sin(i*1.72))-1.9
      // Leave the stone tower visible through the low planting on the east.
      const low=sign>0 && v>178 && v<197
      const h=low?4.6+Math.sin(i):10.2+2.69*Math.sin(i*2.15)+1.22*Math.cos(i)
      hallTree(batch,at(u,v,0),h,104+i+sign)
      for(let j=0;j<6;j++){
        const a=j*2.4+i
        cluster(batch,at(u+2.4*Math.sin(a),v+2.5*Math.cos(a),h*(.39+.048*j)),2.3,2.13,2.42,leaves[(i+j)%4],362+i*21+j)
      }
      for(let j=0;j<5;j++){
        const x=sign*(28.43+(v-142)*.258+.26*Math.cos(i+j))-1.84
        cluster(batch,at(x,v+j-.8,.85+.24*Math.sin(i+j)),1.32,1.37,1.43,leaves[(i+j)%4],572+i*11+j)
      }
    }
  }
  // Cast-iron grate at the west fork, perpendicular slots in a concrete frame.
  const drain=new Color('#414139')
  for(const [x,z] of [[-29.84,171.05],[28.07,171.85]]){
    const inset=(w:number,d:number,y:number,tint:Color)=>
      patch([[x-w,z-d],[x+w,z-d],[x+w,z+d],[x-w,z+d]],y,tint,20)
    inset(.46,.29,.195,base)
    inset(.395,.231,.202,drain)
    for(let j=0;j<14;j++){
      const a=x-.38+.056*j
      patch([[a,z-.22],[a+.017,z-.22],[a+.017,z+.22],[a,z+.22]],.211,steel,6)
    }
    inset(.4,.014,.215,steel)
  }
  drawHallFigure(batch,geo)
  drawHallBeds(batch,geo,pave)
  for(const u of hallSeats){
    const v=hallWalkV,p=at(u,v,.16)
    const wall=new Wall(batch,p,at(u+1,v,.16),[Math.sin(campusYaw),0,Math.cos(campusYaw)],1)
    if(u===hallSeats[1] || u===hallSeats[2]){
      const iron=new Color('#333731'),timber=new Color('#694834')
      for(const leg of [-.77,.77]){
        for(const x of [leg-.111,leg+.111])wall.fixture(x-.024,x+.024,0,.397,-.21,.21,iron)
        wall.fixture(leg-.17,leg+.17,.365,.403,-.28,.28,iron)
      }
      for(let k=0;k<5;k++)wall.fixture(-1.12,1.12,.402,.468,-.278+k*.113,-.177+k*.113,timber,21,2.2)
    }else{
      for(const x of [-.86,.86]){
        wall.fixture(x-.16,x+.16,-.125,.355,-.25,.25,base,21)
        wall.fixture(x-.19,x+.19,-.09,.086,-.27,.27,granite,20)
      }
      wall.fixture(-1.12,1.12,.355,.475,-.3,.3,granite,21)
      wall.fixture(-1.1,1.1,.475,.49,-.28,.28,white,20)
    }
  }
  for(const u of hallShade){
    const v=hallWalkV
    patch([[u-1.32,v-1.11],[u+1.32,v-1.11],[u+1.32,v+1.11],[u-1.32,v+1.11]],.201,bark,0)
    for(const [x,z,w,d] of [[-1.42,-1.21,.1,2.42],[1.32,-1.21,.1,2.42],[-1.32,-1.21,2.64,.1],[-1.32,1.11,2.64,.1]]){
      patch([[u+x,v+z],[u+x+w,v+z],[u+x+w,v+z+d],[u+x,v+z+d]],.241,granite,20)
    }
    const origin=at(u,v,.16)
    const p=(x:number,y:number,z:number):Vertex=>[origin[0]+x,origin[1]+y,origin[2]+z]
    tube(batch,p(0,-.1,0),p(.06,3.45,.04),.39,bark,.26,11)
    tube(batch,p(.06,3.45,.04),p(0,9.7,-.11),.26,bark,.09,9)
    for(let j=0;j<27;j++){
      const angle=j*2.4+u,t=j/26,r=1.1+1.91*Math.sin(Math.PI*(.24+.75*t))
      const x=r*Math.sin(angle),z=r*Math.cos(angle),y=3.45+t*7.38
      const elbow=p(x*.48,y-1.12,z*.48)
      tube(batch,p(0,y-1.74,0),elbow,.135-.07*t,bark,.08,7)
      tube(batch,elbow,p(x,y,z),.078,bark,.025,6)
      cluster(batch,p(x,y,z),1.72,1.9,1.73,leaves[j%4],103+j)
      cluster(batch,p(x*.61,y+.68,z*.61),1.55,1.82,1.56,leaves[(j+2)%4],419+j)
    }
  }
  for(const sign of [-1,1]){
    const u=mainHallTowerU+sign*hallApron.pot,v=hallThreshold-.3,p=at(u,v,0)
    const baseY=mainHallStepHeight(0,(x,z)=>geo.meshHeight(x,z))
    const q=(h:number):Vertex=>[p[0],baseY+h,p[2]]
    // The flood lights tilt toward the tower from either side of the apron.
    const edge=mainHallTowerU+sign*(hallApron.half+.68)
    const metal=new Color('#353631')
    const lamp=new Wall(batch,at(edge,203.17,.07),at(edge+1,203.17,.07),
      [-Math.sin(campusYaw),0,-Math.cos(campusYaw)],1)
    lamp.fixture(-.14,.14,0,.16,-.09,.09,metal)
    lamp.fixture(-.216,.216,.14,.46,-.13,.09,metal)
    lamp.ramp(-.18,.18,-.11,.09,.47,.305,trimLight)
    for(let i=0;i<15;i++){
      const x=mainHallTowerU+sign*(4.65+i*1.14)
      const v=203.54-i*.035+.23*Math.sin(i*.86)
      cluster(batch,at(x,v,.58),.91,.51+.15*Math.cos(i),.84,leaves[(i+2)%4],301+i)
      if(i%3===1)cluster(batch,at(x,v-.37,.36),.52,.37,.46,new Color('#844e3f'),510+i)
    }
    const clay=new Color('#945f43')
    tube(batch,q(0),q(.39),.17,clay,.25)
    tube(batch,q(.36),q(.43),.28,clay,.28)
    for(let i=0;i<5;i++)cluster(batch,q(.56+.23*i),.26-.031*i,.26,.26-.031*i,leaves[i%4],50+i)
  }
}

// Trained pines beside the portal: exposed leaders, lateral arms and flat needle pads.
export function hallTopiary(batch:GeometryBatch,origin:Vertex,h:number,seed:number){
  const cos=Math.cos(campusYaw),sin=Math.sin(campusYaw)
  const at=(u:number,v:number,y:number):Vertex=>[origin[0]+cos*u-sin*v,origin[1]+y*h,origin[2]-sin*u-cos*v]
  const trunk=(t:number)=>at(.21*Math.sin(6*t+seed)-.16*Math.sin(seed),.09*Math.sin(t*7),t)
  const needles=['#2f481e','#435823','#526728','#627431'].map(c=>new Color(c))
  for(let k=0;k<8;k++)tube(batch,trunk(k*.12),trunk((k+1)*.12),.14-k*.013,bark,.127-k*.013,8)
  for(let i=0;i<9;i++){
    const a=seed+i*2.4,reach=i===8?.13:(1.27-.056*i)
    const t=.34+.077*i,u=reach*Math.cos(a),v=reach*.61*Math.sin(a)
    const elbow=at(u*.57,v*.72,t-.089),tip=at(u,v,t)
    tube(batch,trunk(t-.16),elbow,.056,bark,.039,6)
    tube(batch,elbow,tip,.041,bark,.018,5)
    for(let j=0;j<6;j++){
      const angle=j*2.4+i,r=j===0?0:.31+.14*Math.cos(j+seed)
      const point=at(u+r*Math.cos(angle),v+.8*r*Math.sin(angle),t+.022+.014*Math.sin(angle*2))
      tube(batch,tip,point,.017,bark,.009,4)
      cluster(batch,point,.45+.08*Math.cos(angle),.23,.4,needles[(i+seed+j)%4],seed*270+i*6+j)
    }
  }
}
