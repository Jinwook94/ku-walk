import {Color} from 'three'
import type {ScienceContext} from './ku-sci-types'
import {cluster} from './ku-forest'
import type {Vertex} from './meshes'
import {axes,hall,segment,spanLane,laneTrees,laneFlights,laneLevel,laneGuards,underpass,outdoorSpur,outdoorFloor,spurGuards,link,linkFloor,linkEnd,type Point} from './ku-sci-f-layout'
import {frame,glass,stone,metal,black,joint,silver} from './ku-sci-f-shapes'

export function drawHall({geo,tile,pave}:ScienceContext){
  const [x,z]=hall,batch=tile(x,z),base=geo.meshHeight(x,z)-1.1
  const radius=25,parts=52
  const at=(i:number,r=radius):Point=>[x+r*Math.cos(i*Math.PI*2/parts),z+r*Math.sin(i*Math.PI*2/parts)]
  const f=frame(batch,axes(x,z,0).at,base)
  const shell=new Color('#d6cfc2'),seam=new Color('#aca699')
  for(let i=0;i<parts;i++){
    const edge=segment(at(i+1),at(i)),w=edge.length
    const {front,box}=frame(batch,edge.at,base)
    const entry=i===30||i===31
    front.surface(0,w,-2,14.2,joint,-.09,21)
    for(const [low,high] of [[-2,4.65],[6.7,9.6],[13.12,14.2]]){
      box(0,w,0,.14,low,high,shell,21)
      front.surface(0,w,high-.045,high,seam,.008,6)
      front.surface(w/2-.012,w/2+.012,low,high,seam,.007,6)
      front.surface(.005,.03,low,high,seam,.007,6)
    }
    for(const sill of [4.65,9.6]){
      const head=sill>9?13.12:sill+2.05
      front.surface(0,w,sill,head,black,-.07,6)
      front.glass(.025,w-.025,sill+.08,head-.07,glass,1,-.04,.28)
      box(0,w,-.05,.08,sill,sill+.06,metal)
    }
    if(entry){
      front.glass(.04,w-.04,3.1,6.52,black,1,.035,.36)
      box(0,w,-.7,.03,6.56,6.7,metal)
    }else if(i%3!==1)front.glass(.36,w-.36,1.05,1.86,metal,1,.02)
    const v=(j:number,r:number,h:number)=>{
      const [a,b]=at(j,r)
      return [a,base+h,b] as [number,number,number]
    }
    batch.quad(v(i,25,14.2),v(i+1,25,14.2),v(i+1,.01,14.2),v(i,.01,14.2),joint,[0,1,0],6)
  }
  // Concentric service ring and two dark banks on the aerial view.
  const collector=new Color('#354358')
  for(let i=0;i<parts;i++){
    const edge=segment(at(i,23.7),at(i+1,23.7))
    const rim=frame(batch,edge.at,base)
    rim.box(0,edge.length,-.14,.08,14.18,14.66,shell)
    if((i>=2&&i<=10)||(i>=31&&i<=38)){
      const p=(j:number,r:number,h:number):[number,number,number]=>{
        const [a,b]=at(j,r)
        return [a,base+h,b]
      }
      batch.quad(p(i,17,14.55),p(i+.97,17,14.55),p(i+.97,22,15.43),p(i,22,15.43),collector,[0,1,0],6)
      f.bar(p(i,22,14.2),p(i,22,15.43),.053,silver)
      f.bar(p(i,17,14.55),p(i,22,15.43),.04,silver)
    }
  }
  // Lightweight louvred rooftop canopy and its exposed supports.
  const roof=frame(batch,axes(x,z,.49).at,base)
  roof.box(-12,1,-4,14,14.15,16.35,metal)
  roof.box(-13,1.5,-5,18,17.28,17.5,metal)
  for(let j=0;j<7;j++)roof.box(-12,1,17.54,17.63,15.3+.27*j,15.39+.27*j,metal)
  for(let i=-12;i<=1;i+=2){
    roof.bar(roof.vertex(i,14,14.2),roof.vertex(i,17.8,17.32),.08,stone)
    roof.bar(roof.vertex(i,17.8,17.32),roof.vertex(i+1,14,14.2),.05,stone)
  }
  for(const u of [-10,-4])roof.box(u,u+3,-3,1,16.36,16.92,stone)
  // Photo KU 2148, photos 7–8. Extend the shell into the curved facade,
  // keeping the walkable portion between the two terminal doors.
  const b=frame(batch,link.at,linkFloor),L=linkEnd
  const ivory=new Color('#ded8c9'),teal=new Color('#305550'),tileColor=new Color('#cecac5')
  b.box(-.1,9,-1.65,1.65,-.32,0,tileColor)
  // Dark outer girders are separate from the pale interior roof ribs.
  for(const d of [-1,1]){
    const v=d*1.61
    for(const h of [-.32,-.16,2.64])b.box(0,8.5,v-.066,v+.066,h,h+.132,black)
    for(let j=0;j<=4;j++){
      const u=j*L/4
      b.bar(b.vertex(u,v,-.15),b.vertex(u,v,2.65),.063,teal)
      if(j===4)continue
      for(const sign of [-1,1]){
        const a=sign<0?.08:2.53
        b.bar(b.vertex(u,v,a),b.vertex(u+L/4,v,2.61-a),.071,teal)
      }
    }
  }
  for(let u=.7;u<L;u+=.7)b.box(u,u+.012,-1.45,1.45,0,.004,joint)
  for(const d of [-1,1]){
    const v=d*1.5
    const side=v<0?b.face(0,v,9,v):b.face(9,v,0,v)
    side.glass(0,9,.05,.86,glass,1,0,.24)
    for(const h of [.03,.85,2.53])b.bar(b.vertex(0,v,h),b.vertex(9,v,h),.055,teal)
    b.bar(b.vertex(.2,d*1.26,.99),b.vertex(L,d*1.26,.99),.035,silver)
    for(let i=0;i<4;i++){
      const u=i*L/4,t=(i+1)*L/4
      b.bar(b.vertex(u,v,.14),b.vertex(t,v,2.53),.082,ivory)
      b.bar(b.vertex(t,v,.14),b.vertex(u,v,2.53),.082,ivory)
    }
    const a=b.vertex(0,v,2.66),c=b.vertex(9,v,2.66),ridge=b.vertex(0,0,3.24),end=b.vertex(9,0,3.24)
    const sky=new Color('#b8d9e1')
    batch.quad(a,c,end,ridge,sky,[0,1,0],22,.65)
    batch.quad(ridge,end,c,a,sky,[0,-1,0],22,.65)
    for(let i=0;i<=4;i++){
      const u=i*L/4
      b.bar(b.vertex(u,v,0),b.vertex(u,v,2.62),.108,ivory)
      b.bar(b.vertex(u,v,2.59),b.vertex(u,0,3.16),.09,ivory)
      b.bar(b.vertex(u,v,1),b.vertex(u,d*1.26,1),.026,silver)
      if(d>0)b.bar(b.vertex(u,0,3.16),b.vertex(u,0,2.89),.026,metal)
    }
  }
  for(let i=0;i<=4;i++){
    const u=i*L/4
    b.box(u-.09,u+.09,-.09,.09,2.79,2.94,new Color('#fff2cd'))
  }
  for(const u of [.19,L-.14]){
    b.box(u-.035,u+.035,-1.55,1.55,0,2.61,ivory)
    for(const d of [-1,1])b.bar(b.vertex(u,1.48*d,2.59),b.vertex(u,0,3.13),.07,ivory)
    for(const d of [-.51,.51]){
      b.box(u-.055,u+.055,d-.5,d+.5,.02,2.35,teal)
      b.box(u-.072,u+.072,d-.455,d+.455,.17,2.27,glass)
      b.box(u-.1,u+.1,d-.46,d+.46,.96,1.08,new Color('#842835'))
      const q=Math.sign(d)*.12
      b.bar(b.vertex(u+(u<1?.14:-.14),q,.77),b.vertex(u+(u<1?.14:-.14),q,1.32),.029,silver)
    }
  }
  const lane=spanLane
  const bark=new Color('#887a64'),mottle=new Color('#afa187')
  const leaves=['#4a6737','#58793f','#667e46'].map(c=>new Color(c))
  for(const [i,[u,d]] of laneTrees.entries()){
    const y=geo.meshHeight(...lane.at(u,d)),side=Math.sign(d)
    const v=(along:number,inward:number,h:number):Vertex=>{
      const [px,pz]=lane.at(u+along,d-inward*side)
      return [px,y+h,pz]
    }
    const height=9.2+(i*7%5)*.68
    f.bar(v(0,0,-.16),v(0,.13,3.2),.158,bark)
    f.bar(v(0,.13,3.2),v(.18,.86,height*.76),.119,mottle)
    for(let j=0;j<5;j++){
      const a=j*2.4+i,along=Math.sin(a)*1.32
      const end=v(along,1.64+.38*Math.cos(a),height*(.73+.063*j))
      f.bar(v(.12,.59,height*.54),end,.064,bark)
      cluster(batch,end,1.58,1.54,1.53,leaves[(i+j)%3],411+i*5+j)
    }
  }
  pave(batch,[lane.at(0,-2.3),lane.at(lane.length,-2.3),lane.at(lane.length,2.3),lane.at(0,2.3)],.19,new Color('#b99b8c'),49)
  for(let i=18;i<40;i++){
    pave(batch,[lane.at(i,-2.15),lane.at(i+.035,-2.15),lane.at(i+.035,2.15),lane.at(i,2.15)],.206,joint,6)
  }
  const ground=(a:number,b:number)=>geo.meshHeight(a,b)
  // Lower route 271–272, bulletin case and cycle rack visible on the
  // walk toward the library. No extrapolated text on the notice sheets.
  for(const edge of [underpass,segment([-750,591.9],[-753.8,583.2])]){
    const L=edge.length
    pave(batch,[edge.at(0,-1.6),edge.at(L,-1.6),edge.at(L,1.6),edge.at(0,1.6)],.204,new Color('#b29a8d'),49)
  }
  const rack=frame(batch,underpass.at,ground(...underpass.at(1.5,2.5)))
  const crimson=new Color('#844133')
  for(const t of [.08,3.08])rack.box(t-.05,t+.05,2.72,2.85,-.16,2.24,crimson)
  rack.box(0,3.16,2.72,2.82,.75,2.24,crimson)
  rack.box(-.07,3.23,2.52,2.91,2.24,2.32,crimson)
  for(let j=0;j<6;j++)rack.box(.16+j*.48,.6+j*.48,2.696,2.719,.91,2.06,j%2?ivory:stone)
  for(let j=0;j<8;j++){
    const u=.18+j*.39
    rack.bar(rack.vertex(u,2.62,.12),rack.vertex(u,2.16,.55),.023,silver)
    rack.bar(rack.vertex(u,2.16,.55),rack.vertex(u,2.16,.11),.023,silver)
  }
  for(const d of [2.16,2.62])rack.bar(rack.vertex(0,d,.12),rack.vertex(3.16,d,.12),.036,metal)
  const deck=frame(batch,lane.at,0),walk=new Color('#ac9281')
  deck.box(32,46,-2.25,2.25,outdoorFloor-.32,outdoorFloor,walk,21)
  for(const [start,end,n] of laneFlights){
    for(let j=0;j<n;j++){
      const a=start+(end-start)*j/n,c=start+(end-start)*(j+1)/n
      const top=laneLevel((a+c)/2,ground)
      deck.box(Math.min(a,c),Math.max(a,c),-2.25,2.25,top-.42,top,stone,21)
    }
  }
  // Steel framing above the lower stair. Leave the crosswalk at 43.4 clear.
  for(const u of [32.3,36.4,40.3,45.7]){
    deck.box(u-.085,u+.085,-2.26,2.26,outdoorFloor-.51,outdoorFloor-.31,metal)
    if(u>33&&u<40)continue
    for(const d of [-1.94,1.94]){
      deck.box(u-.11,u+.11,d-.11,d+.11,ground(...lane.at(u,d))-.1,outdoorFloor-.5,metal)
    }
  }
  for(const d of [-1.94,1.94])deck.box(32,46,d-.11,d+.11,outdoorFloor-.48,outdoorFloor-.3,metal)
  // Clip the oblique spur to the edge of the deck. The hall shell closes
  // the far end. Keep the passage below clear of supports.
  const spur=frame(batch,outdoorSpur.at,outdoorFloor)
  // Recessed double doors terminate the outdoor link at the curved shell.
  // Offset the frame to clear the faceted wall at both jambs.
  const threshold=outdoorSpur.length-.32
  spur.box(threshold,threshold+.72,-1.21,1.21,-.27,2.82,teal)
  for(const d of [-1,0]){
    spur.box(threshold-.028,threshold,d+.045,d+.955,.09,2.36,glass)
    spur.box(threshold-.044,threshold-.024,d+.045,d+.955,.86,.96,metal)
    const handle=d<0?-.13:.13
    spur.bar(spur.vertex(threshold-.1,handle,.82),spur.vertex(threshold-.1,handle,1.38),.026,silver)
  }
  spur.box(threshold-.02,threshold,-1,1,2.43,2.7,glass)
  spur.box(threshold-.52,threshold+.62,-1.29,1.29,2.82,2.93,metal)
  const left=spur.vertex(1.72,-1.08,0),right=spur.vertex(3.36,1.08,0)
  const endL=spur.vertex(outdoorSpur.length,-1.08,0),endR=spur.vertex(outdoorSpur.length,1.08,0)
  batch.quad(left,endL,endR,right,walk,[0,1,0],21)
  const down=([x,y,z]:Vertex):Vertex=>[x,y-.26,z]
  batch.quad(down(right),down(endR),down(endL),down(left),metal,[0,-1,0],6)
  function guard(edge:ReturnType<typeof segment>,height:(u:number)=>number){
    const count=Math.ceil(edge.length/1.64)
    const pt=(t:number,h:number):Vertex=>{
      const [a,b]=edge.at(t,0)
      return [a,height(t)+h,b]
    }
    for(let j=0;j<=count;j++){
      const a=j*edge.length/count,c=(j+1)*edge.length/count
      f.bar(pt(a,-.12),pt(a,1.13),.047,metal)
      if(j===count)break
      f.bar(pt(a,-.12),pt(c,-.12),.143,metal)
      for(const h of [.24,.43,.62,.81,1.0,1.13])f.bar(pt(a,h),pt(c,h),h===1.13?.036:.015,silver)
    }
  }
  for(const [a,c,d] of laneGuards){
    guard(segment(lane.at(a,d),lane.at(c,d)),t=>a+t<25?
      ground(...lane.at(a+t,d))+.19:laneLevel(Math.min(a+t,lane.length),ground))
  }
  for(const edge of spurGuards)guard(edge,()=>outdoorFloor)
}
